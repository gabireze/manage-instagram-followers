const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../core.js");

const users = [
  { id: "1", username: "zoe", full_name: "Zoe", followed_by_viewer: true, follows_viewer: false, requested_by_viewer: false },
  { id: "2", username: "ana", full_name: "Ana", followed_by_viewer: true, follows_viewer: true, requested_by_viewer: false },
  { id: "3", username: "bia", full_name: "Bia", followed_by_viewer: false, follows_viewer: true, requested_by_viewer: false },
  { id: "4", username: "cai", full_name: "Caio", followed_by_viewer: false, follows_viewer: false, requested_by_viewer: true },
];

test("normalizes both Instagram connection payload shapes", () => {
  const normalized = core.normalizeConnectionUser(
    { pk: 42, friendship_status: { following: true, followed_by: false } },
    "Following",
    7
  );
  assert.equal(normalized.id, "42");
  assert.equal(normalized.followed_by_viewer, true);
  assert.equal(normalized.follows_viewer, false);
  assert.equal(normalized._connection_order, 7);
});

test("uses the account primary key without rounding large IDs", () => {
  const input = { id: "123_456", pk: 9007199254740992, pk_id: "9007199254740993" };
  assert.equal(core.normalizeConnectionUser(input, "Following").id, input.pk_id);
  assert.equal(core.normalizeConnectionUser({ id: "123_456" }, "Followers").id, null);
});

test("keeps a pending request out of reciprocal and non-follower filters", () => {
  const following = new Map([["1", { id: "1", requested_by_viewer: true }]]);
  const followers = new Map([["1", { id: "1" }]]);
  core.reconcileConnectionMaps(following, followers);
  assert.equal(followers.get("1").requested_by_viewer, true);
  assert.equal(followers.get("1").followed_by_viewer, false);
  assert.equal(core.filterUsers([...following.values()], "mutual").length, 0);
  assert.equal(core.filterUsers([...following.values()], "notFollowingBack").length, 0);
});

test("unfollow requires explicit confirmation of both relationship flags", () => {
  for (const data of [
    { status: "ok" },
    { following: false },
    { following: false, outgoing_request: true },
    { status: "fail", friendship_status: { following: false, outgoing_request: false } },
  ]) {
    assert.equal(core.responseMatchesFriendshipAction(data, "unfollow"), false);
  }
  assert.equal(core.responseMatchesFriendshipAction({
    status: "ok",
    friendship_status: { following: false, outgoing_request: false },
  }, "unfollow"), true);
});

test("filters non-followers without including unrelated accounts", () => {
  assert.deepEqual(
    core.filterUsers(users, "notFollowingBack").map((user) => user.id),
    ["1"]
  );
});

test("reconciles both lists before the first render", () => {
  const following = new Map([
    ["1", { id: "1", username: "one" }],
    ["2", { id: "2", username: "two" }],
  ]);
  const followers = new Map([["2", { id: "2", username: "two" }]]);
  core.reconcileConnectionMaps(following, followers);
  assert.equal(following.get("1").follows_viewer, false);
  assert.equal(following.get("2").follows_viewer, true);
  assert.deepEqual(
    core
      .filterUsers([...following.values()], "notFollowingBack")
      .map((user) => user.id),
    ["1"]
  );
});

test("counts every relationship state", () => {
  assert.deepEqual(core.countRelationships(users), {
    all: 4,
    notFollowingBack: 1,
    mutual: 1,
    notFollowedBack: 1,
    requested: 1,
  });
});

test("search combines accent-insensitive names and username-only @ queries with filters", () => {
  const accounts = [
    ...users,
    { id: "5", username: "joaos", full_name: "João da Silva", followed_by_viewer: true, follows_viewer: true },
    { id: "6", username: "example", full_name: "João Santos", followed_by_viewer: true, follows_viewer: false },
  ];
  assert.deepEqual(core.searchUsers(accounts, " joao ").map(({ id }) => id), ["5", "6"]);
  assert.deepEqual(core.searchUsers(accounts, "@JOAO").map(({ id }) => id), ["5"]);
  assert.deepEqual(core.searchUsers(core.filterUsers(accounts, "mutual"), "joao").map(({ id }) => id), ["5"]);
});

test("keeps bulk follow, unfollow and reconnection selections distinct", () => {
  assert.equal(core.getBatchAction("Following", "notFollowingBack", users[0]), "unfollow");
  assert.equal(core.getBatchAction("Following", "mutual", users[1]), null);
  assert.equal(core.getBatchAction("Followers", "notFollowedBack", users[2]), "follow");
  assert.equal(core.getBatchAction("Following", "unfollowed", { ...users[0], followed_by_viewer: false }), "follow");
  assert.equal(core.getBatchAction("Following", "unfollowed", users[3]), null);
});

test("recovers a mutual account missing from a page only when Instagram confirms it", () => {
  const followers = new Map([["1", { id: "1", follows_viewer: true }], ["2", { id: "2", follows_viewer: true }]]);
  const following = new Map();
  core.addConfirmedFollowing(following, followers, {
    "1": { following: true },
    "2": { following: false, outgoing_request: false },
    "3": { following: true },
  });
  core.reconcileConnectionMaps(following, followers);
  assert.deepEqual([...following.keys()], ["1"]);
  assert.equal(core.getRelationshipState(followers.get("1")).tone, "mutual");
  assert.equal(core.getRelationshipState(followers.get("2")).tone, "notFollowedBack");
});

test("sorts by relationship priority and username", () => {
  assert.deepEqual(
    core.sortUsers(users, "relationship").map((user) => user.id),
    ["1", "3", "4", "2"]
  );
});

test("sorts connection order from newest to oldest and back", () => {
  const orderedUsers = [
    { ...users[0], _connection_order: 0 },
    { ...users[1], _connection_order: 1 },
    { ...users[2], _connection_order: 2 },
  ];
  assert.deepEqual(
    core.sortUsers(orderedUsers, "newest").map((user) => user.id),
    ["1", "2", "3"]
  );
  assert.deepEqual(
    core.sortUsers(orderedUsers, "oldest").map((user) => user.id),
    ["3", "2", "1"]
  );
});

test("accepts a completed follow or private-account request", () => {
  assert.equal(
    core.responseMatchesFriendshipAction({ following: true }, "follow"),
    true
  );
  assert.equal(
    core.responseMatchesFriendshipAction({ outgoing_request: true }, "follow"),
    true
  );
  assert.equal(
    core.responseMatchesFriendshipAction(
      { following: false, outgoing_request: false },
      "unfollow"
    ),
    true
  );
});
