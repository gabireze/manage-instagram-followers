(function exposeManageInstagramFollowersCore(root, factory) {
  const core = factory();
  if (typeof module === "object" && module.exports) module.exports = core;
  if (root) root.ManageInstagramFollowersCore = core;
})(typeof window !== "undefined" ? window : globalThis, function createCore() {
  function normalizeConnectionUser(user, type, connectionOrder = 0) {
    const friendship = user.friendship_status || {};
    // pk_id and pk are account IDs. Some responses use a composite id.
    const id = [user.pk_id, user.pk, user.id].find((value) =>
      typeof value === "number"
        ? Number.isSafeInteger(value) && value > 0
        : typeof value === "string" && /^[1-9]\d*$/.test(value)
    );
    return {
      ...user,
      id: id === undefined ? null : String(id),
      _connection_order: Number.isFinite(connectionOrder)
        ? connectionOrder
        : 0,
      followed_by_viewer:
        user.followed_by_viewer ?? friendship.following ?? type === "Following",
      follows_viewer:
        user.follows_viewer ?? friendship.followed_by ?? type === "Followers",
      requested_by_viewer:
        user.requested_by_viewer ?? friendship.outgoing_request ?? false,
    };
  }

  function getRelationshipState(user) {
    if (user.requested_by_viewer) {
      return {
        infoKey: "requestSent",
        labelKey: "cancelRequest",
        action: "unfollow",
        tone: "requested",
      };
    }
    if (user.followed_by_viewer && user.follows_viewer) {
      return {
        infoKey: "mutual",
        labelKey: "unfollow",
        action: "unfollow",
        tone: "mutual",
      };
    }
    if (user.followed_by_viewer && !user.follows_viewer) {
      return {
        infoKey: "notFollowingYou",
        labelKey: "unfollow",
        action: "unfollow",
        tone: "nonFollower",
      };
    }
    if (!user.followed_by_viewer && user.follows_viewer) {
      return {
        infoKey: "youDontFollow",
        labelKey: "followBack",
        action: "follow",
        tone: "notFollowedBack",
      };
    }
    return {
      infoKey: "neither",
      labelKey: "follow",
      action: "follow",
      tone: "none",
    };
  }

  function filterUsers(users, filter) {
    if (filter === "notFollowingBack") {
      return users.filter(
        (user) => getRelationshipState(user).tone === "nonFollower"
      );
    }
    if (filter === "mutual") {
      return users.filter(
        (user) => getRelationshipState(user).tone === "mutual"
      );
    }
    if (filter === "notFollowedBack") {
      return users.filter(
        (user) => getRelationshipState(user).tone === "notFollowedBack"
      );
    }
    if (filter === "requested") {
      return users.filter((user) => user.requested_by_viewer);
    }
    return [...users];
  }

  function searchUsers(users, query) {
    const normalize = (value) => value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
    const term = normalize(query.trim());
    if (!term) return users;
    const usernameOnly = term.startsWith("@");
    const username = usernameOnly ? term.slice(1) : term;
    return users.filter((user) =>
      (username && user.username.toLowerCase().includes(username)) ||
      (!usernameOnly && normalize(user.full_name || "").includes(term))
    );
  }

  function getBatchAction(caller, filter, user) {
    const { tone, action } = getRelationshipState(user);
    if (filter === "unfollowed") return action === "follow" ? action : null;
    if (caller === "Following" && tone === "nonFollower") return "unfollow";
    if (caller === "Followers" && tone === "notFollowedBack") return "follow";
    return null;
  }

  function sortUsers(users, sort, locale = "en") {
    const collator = new Intl.Collator(locale, { sensitivity: "base" });
    const result = [...users];
    if (sort === "username") {
      return result.sort((a, b) => collator.compare(a.username, b.username));
    }
    if (sort === "name") {
      return result.sort((a, b) =>
        collator.compare(a.full_name || a.username, b.full_name || b.username)
      );
    }
    if (sort === "newest") {
      return result.sort(
        (a, b) =>
          (a._connection_order ?? 0) - (b._connection_order ?? 0)
      );
    }
    if (sort === "oldest") {
      return result.sort(
        (a, b) =>
          (b._connection_order ?? 0) - (a._connection_order ?? 0)
      );
    }
    if (sort === "relationship") {
      const order = {
        nonFollower: 0,
        notFollowedBack: 1,
        requested: 2,
        mutual: 3,
        none: 4,
      };
      return result.sort((a, b) => {
        const difference =
          order[getRelationshipState(a).tone] -
          order[getRelationshipState(b).tone];
        return difference || collator.compare(a.username, b.username);
      });
    }
    return result;
  }

  function countRelationships(users) {
    return users.reduce(
      (counts, user) => {
        counts.all += 1;
        const tone = getRelationshipState(user).tone;
        if (tone === "nonFollower") counts.notFollowingBack += 1;
        if (tone === "mutual") counts.mutual += 1;
        if (tone === "notFollowedBack") counts.notFollowedBack += 1;
        if (tone === "requested") counts.requested += 1;
        return counts;
      },
      {
        all: 0,
        notFollowingBack: 0,
        mutual: 0,
        notFollowedBack: 0,
        requested: 0,
      }
    );
  }

  function reconcileConnectionMaps(following, followers) {
    [following, followers].forEach((connections) => {
      connections?.forEach((user) => {
        if (following) {
          const entry = following.get(user.id);
          user.requested_by_viewer =
            entry?.requested_by_viewer ?? user.requested_by_viewer;
          user.followed_by_viewer = Boolean(entry && !entry.requested_by_viewer);
        }
        if (followers) user.follows_viewer = followers.has(user.id);
      });
    });
    return { following, followers };
  }

  function addConfirmedFollowing(following, followers, statuses) {
    let order = following.size;
    for (const [id, status] of Object.entries(statuses)) {
      const follower = followers.get(id);
      if (!follower || following.has(id) ||
          (status?.following !== true && status?.outgoing_request !== true)) continue;
      following.set(id, {
        ...follower,
        followed_by_viewer: status.following === true,
        requested_by_viewer: status.outgoing_request === true,
        _connection_order: order++,
      });
    }
  }

  function getFriendshipStatus(data) {
    if (!data || (data.status && data.status !== "ok")) return null;
    return data.friendship_status ?? data;
  }

  function responseMatchesFriendshipAction(data, action) {
    const relationship = getFriendshipStatus(data);
    const following = relationship?.following;
    const outgoingRequest = relationship?.outgoing_request;
    return action === "follow"
      ? following === true || outgoingRequest === true
      : following === false && outgoingRequest === false;
  }

  return {
    addConfirmedFollowing,
    countRelationships,
    filterUsers,
    getFriendshipStatus,
    getBatchAction,
    getRelationshipState,
    normalizeConnectionUser,
    reconcileConnectionMaps,
    responseMatchesFriendshipAction,
    searchUsers,
    sortUsers,
  };
});
