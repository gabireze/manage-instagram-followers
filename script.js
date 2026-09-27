(() => {
window.__manageInstagramFollowersDispose?.();
const lifecycle = new AbortController();
window.__manageInstagramFollowersDispose = () => lifecycle.abort();
const core = window.ManageInstagramFollowersCore;
if (!core) throw new Error("Manage Instagram Followers core failed to load.");

const translations = {
  en: {
    appTitle: "Manage Instagram Followers",
    introTitle: "See who doesn’t follow you back.",
    introEyebrow: "Connection checkup",
    introBody:
      "Compare your connections, find non-followers, and clean up your following list.",
    howItWorks: "How it works",
    stepCompare: "Compare",
    stepCompareDetail: "Followers and following",
    stepReview: "Review",
    stepReviewDetail: "See the relationship status",
    stepDecide: "Decide",
    stepDecideDetail: "Choose who to unfollow",
    privacyNote: "Your connection data stays in this browser.",
    backHome: "Back to start",
    followingTab: "Following",
    followersTab: "Followers",
    listsLabel: "Connection lists",
    close: "Close",
    dismiss: "Dismiss message",
    searchLabel: "Search accounts",
    searchPlaceholder: "Username or name",
    findNonFollowers: "Find non-followers",
    allFilter: "All",
    nonFollowersFilter: "Not following you",
    mutualFilter: "Mutual",
    notFollowedBackFilter: "You don’t follow",
    requestedFilter: "Requested",
    sortLabel: "Sort",
    sortRelationship: "Relationship",
    sortNewest: "Newest first",
    sortOldest: "Oldest first",
    sortUsername: "Username",
    sortName: "Name",
    refresh: "Refresh",
    updatedNow: "Updated just now",
    updatedMinutes: "Updated {count} min ago",
    loadingConnections: "Comparing your connections…",
    loadingPage: "Comparing your connections… {count} loaded",
    selectedCount: "{count} selected",
    selectAccount: "Select @{username}",
    selectShown: "Select shown",
    clearSelection: "Clear",
    stopBatch: "Stop",
    unfollowSelected: "Unfollow selected",
    batchProgress: "Unfollowing {current} of {total}…",
    batchComplete: "Finished: {success} unfollowed, {failed} failed.",
    batchStopped: "Stopped after {success} completed actions.",
    batchLimitStopped:
      "Paused at the safety limit after {success} actions. {remaining} remain selected.",
    confirmTitle: "Confirm unfollow",
    confirmBody: "Unfollow @{username}? This account {relationship}.",
    confirmNonFollower: "doesn’t follow you back",
    confirmMutual: "currently follows you",
    confirmBatchTitle: "Unfollow selected accounts?",
    confirmBatchBody:
      "{count} accounts will be processed one at a time using your current safety settings.",
    cancel: "Cancel",
    confirmUnfollow: "Unfollow",
    copyDiagnostics: "Copy diagnostic report",
    diagnosticsCopied: "Diagnostic report copied. It contains no usernames, IDs, cookies, or tokens.",
    advancedTitle: "Advanced mode",
    advancedSummary: "Extension limits",
    advancedLabel: "Disable extension safety limits",
    advancedHelp:
      "Instagram’s own limits still apply. Advanced mode turns off after 15 minutes.",
    advancedExpired: "Advanced mode was turned off automatically after 15 minutes.",
    footerNote:
      "Actions are verified with Instagram before the interface changes.",
    followingTitle: "Following",
    followersTitle: "Followers",
    resultCount: "{count} account",
    resultCountPlural: "{count} accounts",
    filteredCount: "{count} of {total} accounts",
    noUsersTitle: "No accounts here",
    noUsersBody: "Instagram returned an empty list for this view.",
    noSearchTitle: "No matching accounts",
    noSearchBody: "Try another username or name.",
    noFilterTitle: "You’re all caught up",
    noFilterBody: "No accounts match this filter.",
    loginRequired:
      "Log in to Instagram, then reopen the extension to manage your connections.",
    loadError:
      "Instagram couldn’t load this list. Wait a moment and try again.",
    mutual: "You follow each other",
    notFollowingYou: "Doesn’t follow you back",
    youDontFollow: "You don’t follow back",
    neither: "You don’t follow each other",
    requestSent: "Follow request sent",
    follow: "Follow",
    followBack: "Follow back",
    unfollow: "Unfollow",
    cancelRequest: "Cancel request",
    followingLoading: "Following…",
    unfollowingLoading: "Unfollowing…",
    cancellingLoading: "Cancelling…",
    minuteLimit:
      "You reached the extension’s {action} limit for one minute. Wait before trying again.",
    hourLimit:
      "You reached the extension’s {action} limit for one hour. Wait before trying again.",
    actionFollow: "follow",
    actionUnfollow: "unfollow",
    instagramBlocked:
      "Instagram blocked the {action} request: {reason}. Advanced mode only disables this extension’s limits.",
    instagramRejected: "Instagram rejected the {action} request: {reason}.",
    relationshipUnchanged:
      "Instagram answered the {action} request, but the relationship didn’t change.",
    actionFailed: "Instagram couldn’t complete the {action} request.",
  },
  pt: {
    appTitle: "Manage Instagram Followers",
    introTitle: "Veja quem não segue você de volta.",
    introEyebrow: "Análise de conexões",
    introBody:
      "Compare suas conexões, encontre quem não segue você e organize a lista de perfis seguidos.",
    howItWorks: "Como funciona",
    stepCompare: "Compare",
    stepCompareDetail: "Seguidores e seguindo",
    stepReview: "Revise",
    stepReviewDetail: "Veja o status da relação",
    stepDecide: "Decida",
    stepDecideDetail: "Escolha quem deixar de seguir",
    privacyNote: "Seus dados de conexão permanecem neste navegador.",
    backHome: "Voltar ao início",
    followingTab: "Seguindo",
    followersTab: "Seguidores",
    listsLabel: "Listas de conexões",
    close: "Fechar",
    dismiss: "Dispensar mensagem",
    searchLabel: "Buscar contas",
    searchPlaceholder: "Nome de usuário ou nome",
    findNonFollowers: "Encontrar quem não me segue",
    allFilter: "Todos",
    nonFollowersFilter: "Não seguem você",
    mutualFilter: "Mútuos",
    notFollowedBackFilter: "Você não segue",
    requestedFilter: "Solicitados",
    sortLabel: "Ordenar",
    sortRelationship: "Relação",
    sortNewest: "Mais recentes primeiro",
    sortOldest: "Mais antigos primeiro",
    sortUsername: "Usuário",
    sortName: "Nome",
    refresh: "Atualizar",
    updatedNow: "Atualizado agora",
    updatedMinutes: "Atualizado há {count} min",
    loadingConnections: "Comparando suas conexões…",
    loadingPage: "Comparando suas conexões… {count} carregadas",
    selectedCount: "{count} selecionados",
    selectAccount: "Selecionar @{username}",
    selectShown: "Selecionar exibidos",
    clearSelection: "Limpar",
    stopBatch: "Parar",
    unfollowSelected: "Deixar de seguir selecionados",
    batchProgress: "Processando {current} de {total}…",
    batchComplete: "Concluído: {success} removidos, {failed} falharam.",
    batchStopped: "Processamento interrompido após {success} ações concluídas.",
    batchLimitStopped:
      "Pausado no limite de segurança após {success} ações. {remaining} continuam selecionadas.",
    confirmTitle: "Confirmar unfollow",
    confirmBody: "Deixar de seguir @{username}? Esta conta {relationship}.",
    confirmNonFollower: "não segue você de volta",
    confirmMutual: "segue você atualmente",
    confirmBatchTitle: "Deixar de seguir as contas selecionadas?",
    confirmBatchBody:
      "{count} contas serão processadas uma por vez com as configurações de segurança atuais.",
    cancel: "Cancelar",
    confirmUnfollow: "Deixar de seguir",
    copyDiagnostics: "Copiar relatório de diagnóstico",
    diagnosticsCopied: "Relatório copiado sem nomes, IDs, cookies ou tokens.",
    advancedTitle: "Modo avançado",
    advancedSummary: "Limites da extensão",
    advancedLabel: "Desativar limites de segurança da extensão",
    advancedHelp:
      "Os limites do Instagram continuam valendo. O modo avançado desliga após 15 minutos.",
    advancedExpired: "O modo avançado foi desativado automaticamente após 15 minutos.",
    footerNote:
      "As ações são confirmadas com o Instagram antes de atualizar a interface.",
    followingTitle: "Seguindo",
    followersTitle: "Seguidores",
    resultCount: "{count} conta",
    resultCountPlural: "{count} contas",
    filteredCount: "{count} de {total} contas",
    noUsersTitle: "Nenhuma conta nesta lista",
    noUsersBody: "O Instagram retornou uma lista vazia para esta visualização.",
    noSearchTitle: "Nenhuma conta encontrada",
    noSearchBody: "Tente outro nome de usuário ou nome.",
    noFilterTitle: "Tudo certo por aqui",
    noFilterBody: "Nenhuma conta corresponde a este filtro.",
    loginRequired:
      "Entre no Instagram e abra a extensão novamente para gerenciar suas conexões.",
    loadError:
      "O Instagram não conseguiu carregar esta lista. Aguarde um momento e tente novamente.",
    mutual: "Vocês se seguem",
    notFollowingYou: "Não segue você de volta",
    youDontFollow: "Você não segue de volta",
    neither: "Vocês não se seguem",
    requestSent: "Solicitação enviada",
    follow: "Seguir",
    followBack: "Seguir de volta",
    unfollow: "Deixar de seguir",
    cancelRequest: "Cancelar solicitação",
    followingLoading: "Seguindo…",
    unfollowingLoading: "Deixando de seguir…",
    cancellingLoading: "Cancelando…",
    minuteLimit:
      "Você atingiu o limite de ações de {action} por minuto da extensão. Aguarde antes de tentar novamente.",
    hourLimit:
      "Você atingiu o limite de ações de {action} por hora da extensão. Aguarde antes de tentar novamente.",
    actionFollow: "seguir",
    actionUnfollow: "deixar de seguir",
    instagramBlocked:
      "O Instagram bloqueou a ação de {action}: {reason}. O modo avançado desativa apenas os limites da extensão.",
    instagramRejected: "O Instagram recusou a ação de {action}: {reason}.",
    relationshipUnchanged:
      "O Instagram respondeu à ação de {action}, mas a relação entre as contas não mudou.",
    actionFailed: "O Instagram não conseguiu concluir a ação de {action}.",
  },
};

let currentLocale = "en";

function t(key, values = {}) {
  const template = translations[currentLocale]?.[key] || translations.en[key] || key;
  return Object.entries(values).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
    template
  );
}

function getPreferredLocale() {
  return navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
}

const loadFollowersButton = document.getElementById("loadFollowersButton");
const loadFollowingButton = document.getElementById("loadFollowingButton");
const advancedToggleGroup = document.getElementById("advancedToggleGroup");
const searchGroup = document.getElementById("searchGroup");
const titleAndFilter = document.getElementById("titleAndFilter");
let advancedModeEnabled = false;
let advancedModeTimer = null;
const filterNotFollowingBackButton = document.getElementById(
  "filterNotFollowingBackButton"
);
const filterNotFollowedBackButton = document.getElementById(
  "filterNotFollowedBackButton"
);
const overlay = document.getElementById("overlay");
const infoText = document.getElementById("info-text");
const title = document.getElementById("title");
const workspace = document.getElementById("workspace");
const listTabs = document.getElementById("listTabs");
const introBlock = document.querySelector(".intro-block");
const userList = document.getElementById("userList");
const resultsSummary = document.getElementById("resultsSummary");
const notice = document.getElementById("notice");
const noticeText = document.getElementById("noticeText");
const filterAllButton = document.getElementById("filterAllButton");
const filterMutualButton = document.getElementById("filterMutualButton");
const filterRequestedButton = document.getElementById("filterRequestedButton");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const updatedAt = document.getElementById("updatedAt");
const batchBar = document.getElementById("batchBar");
const selectionSummary = document.getElementById("selectionSummary");
const confirmDialog = document.getElementById("confirmDialog");
const confirmTitle = document.getElementById("confirmTitle");
const confirmBody = document.getElementById("confirmBody");
const acceptConfirmButton = document.getElementById("acceptConfirmButton");
let confirmResolver = null;
let confirmPreviousFocus = null;

function setLocale(locale, persist = true) {
  currentLocale = locale === "pt" ? "pt" : "en";
  if (persist) {
    window.postMessage(
      { mifStorage: true, action: "setLocale", payload: currentLocale },
      window.location.origin
    );
  }

  document
    .getElementById("manage-instagram-followers-root")
    ?.setAttribute("lang", currentLocale === "pt" ? "pt-BR" : "en");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll(".language-button").forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.locale === currentLocale)
    );
  });

  if (caller) {
    if (searchInput.value.trim()) {
      searchInput.dispatchEvent(new Event("input", { bubbles: true }));
    } else {
      renderCurrentUsers();
    }
    updateUpdatedAt();
  }
}

function showNotice(message, tone = "error") {
  noticeText.textContent = message;
  notice.dataset.tone = tone;
  notice.hidden = false;
}

function dismissNotice() {
  notice.hidden = true;
  noticeText.textContent = "";
  delete notice.dataset.tone;
}

function closeExtension() {
  batchCancelled = true;
  document.getElementById("manage-instagram-followers-root")?.remove();
  clearTimeout(advancedModeTimer);
  lifecycle.abort();
}

document.querySelectorAll(".language-button").forEach((button) => {
  button.addEventListener("click", () => setLocale(button.dataset.locale));
});
document
  .getElementById("closeExtensionButton")
  .addEventListener("click", closeExtension);
document
  .getElementById("dismissNoticeButton")
  .addEventListener("click", dismissNotice);
document.addEventListener(
  "keydown",
  (event) => {
    if (event.key === "Escape") {
      if (!confirmDialog.hidden) resolveConfirmation(false);
      else closeExtension();
    }
  },
  { signal: lifecycle.signal }
);

function resetUI() {
  loadedUsers.clear();
  selectedUserIds.clear();
  currentFilter = "all";
  document.getElementById("userList").innerHTML = "";
  searchInput.value = "";
  sortSelect.value = "relationship";
  title.textContent =
    caller === "Followers" ? t("followersTitle") : t("followingTitle");
  title.style.display = "flex";
  document
    .querySelectorAll(".filter")
    .forEach((element) => {
      element.classList.remove("filter-active");
      if (element.dataset.filter) element.setAttribute("aria-pressed", "false");
    });
  filterAllButton.classList.add("filter-active");
  filterAllButton.setAttribute("aria-pressed", "true");
  infoText.style.display = "none";
  advancedToggleGroup.style.display = "flex";
  searchGroup.style.display = "grid";
  titleAndFilter.style.display = "flex";
  workspace.hidden = false;
  introBlock.hidden = true;
  listTabs.hidden = false;
  dismissNotice();
  updateBatchBar();
}

function showHome() {
  viewGeneration += 1;
  batchCancelled = true;
  caller = null;
  currentFilter = "all";
  selectedUserIds.clear();
  userList.innerHTML = "";
  workspace.hidden = true;
  listTabs.hidden = true;
  introBlock.hidden = false;
  loadFollowingButton.classList.remove("is-active");
  loadFollowersButton.classList.remove("is-active");
  loadFollowingButton.removeAttribute("aria-current");
  loadFollowersButton.removeAttribute("aria-current");
  dismissNotice();
  document
    .getElementById("findNonFollowersButton")
    .focus({ preventScroll: true });
}

function toggleFilterButtons(type) {
  filterAllButton.style.display = "flex";
  filterMutualButton.style.display = "flex";
  filterNotFollowingBackButton.style.display =
    type === "Following" ? "flex" : "none";
  filterRequestedButton.style.display =
    type === "Following" ? "flex" : "none";
  filterNotFollowedBackButton.style.display =
    type === "Followers" ? "flex" : "none";
}

document
  .getElementById("advancedModeToggle")
  .addEventListener("change", function (e) {
    advancedModeEnabled = e.target.checked;
    clearTimeout(advancedModeTimer);
    if (advancedModeEnabled) {
      advancedModeTimer = setTimeout(() => {
        advancedModeEnabled = false;
        e.target.checked = false;
        showNotice(t("advancedExpired"), "warning");
      }, 15 * 60 * 1000);
    }
  });

async function openList(type, initialFilter = "all") {
  if (!viewerId) {
    showNotice(t("loginRequired"));
    return;
  }
  const generation = ++viewGeneration;
  caller = type;
  resetUI();
  currentFilter = initialFilter;
  setActiveListTab(type);
  toggleFilterButtons(type);
  await fetchConnections(type, generation);
  if (generation !== viewGeneration) return;
  setFilter(initialFilter);
}

loadFollowersButton.addEventListener("click", () => openList("Followers"));
loadFollowingButton.addEventListener("click", () => openList("Following"));
document
  .getElementById("findNonFollowersButton")
  .addEventListener("click", () => openList("Following", "notFollowingBack"));
document.getElementById("backHomeButton").addEventListener("click", showHome);

function setActiveListTab(type) {
  loadFollowingButton.classList.toggle("is-active", type === "Following");
  loadFollowersButton.classList.toggle("is-active", type === "Followers");
  loadFollowingButton.setAttribute(
    "aria-current",
    type === "Following" ? "page" : "false"
  );
  loadFollowersButton.setAttribute(
    "aria-current",
    type === "Followers" ? "page" : "false"
  );
}

overlay.addEventListener("click", function (event) {
  if (event.target === this) {
    closeExtension();
  }
});

const loadedUsers = new Map();
const connectionCache = {
  Following: null,
  Followers: null,
};
const connectionRequests = {
  Following: null,
  Followers: null,
};
const connectionCacheUpdatedAt = {
  Following: 0,
  Followers: 0,
};
const connectionCacheTtl = 2 * 60 * 1000;
let caller = null;
let currentFilter = "all";
let lastUpdatedAt = null;
let searchTimer = null;
let renderGeneration = 0;
let viewGeneration = 0;
let visibleUserIds = [];
const selectedUserIds = new Set();
let batchCancelled = false;
const diagnostics = { lastError: null, lastEndpoint: null, lastStatus: null };
let followUnfollowAttempts = { follow: [], unfollow: [] };

function persistRateLimitState() {
  window.postMessage(
    {
      mifStorage: true,
      action: "setRateLimits",
      payload: followUnfollowAttempts,
    },
    window.location.origin
  );
}

searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(renderCurrentUsers, 150);
});
sortSelect.addEventListener("change", renderCurrentUsers);

function normalizeConnectionUser(user, type, connectionOrder) {
  return core.normalizeConnectionUser(user, type, connectionOrder);
}

function setLoading(isLoading) {
  const loader = document.getElementById("loader");
  if (isLoading) {
    document.getElementById("loadingProgress").textContent = t(
      "loadingConnections"
    );
  }
  loader.style.display = isLoading ? "flex" : "none";
  userList.style.display = isLoading ? "none" : caller ? "flex" : "none";
  document
    .querySelector(".my-component")
    ?.setAttribute("aria-busy", String(isLoading));
  document.querySelectorAll(".data-action-control").forEach((element) => {
    element.disabled = isLoading;
    element.setAttribute("aria-disabled", String(isLoading));
  });
}

function updateResultsMeta(users) {
  const total = loadedUsers.size;
  const count = users.length;
  resultsSummary.textContent =
    currentFilter !== "all" || count !== total
      ? t("filteredCount", { count, total })
      : t(count === 1 ? "resultCount" : "resultCountPlural", { count });
}

function renderEmptyState(reason = "empty") {
  const titleKey =
    reason === "search"
      ? "noSearchTitle"
      : reason === "filter"
      ? "noFilterTitle"
      : "noUsersTitle";
  const bodyKey =
    reason === "search"
      ? "noSearchBody"
      : reason === "filter"
      ? "noFilterBody"
      : "noUsersBody";

  userList.innerHTML = `
    <div class="empty-state">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <circle cx="10" cy="9" r="3.5" stroke="currentColor" stroke-width="1.7" />
        <path d="M3.5 19c.7-3.1 2.8-4.8 6.5-4.8 2.2 0 3.9.6 5 1.8m2-7 4 4m0-4-4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
      </svg>
      <strong>${t(titleKey)}</strong>
      <span>${t(bodyKey)}</span>
    </div>
  `;
  userList.style.display = "flex";
}

async function requestConnections(type) {
  const users = [];
  let nextMaxId = null;

  do {
    const params = new URLSearchParams({ count: "100" });
    if (nextMaxId) params.set("max_id", nextMaxId);

    const response = await fetch(
      `/api/v1/friendships/${viewerId}/${type.toLowerCase()}/?${params}`,
      {
        credentials: "include",
        headers,
      }
    );

    diagnostics.lastEndpoint = `${type.toLowerCase()} list`;
    diagnostics.lastStatus = response.status;

    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

    const data = await response.json();
    if (data.status && data.status !== "ok") {
      throw new Error(data.message || `Instagram returned ${data.status}`);
    }

    if (Array.isArray(data.users)) {
      // Keep Instagram's paginated sequence so chronological sorting survives
      // filtering, searching, and cache reconciliation.
      const pageStartIndex = users.length;
      users.push(
        ...data.users.map((user, index) =>
          normalizeConnectionUser(user, type, pageStartIndex + index)
        )
      );
    }

    document.getElementById("loadingProgress").textContent = t("loadingPage", {
      count: users.length,
    });

    nextMaxId = data.next_max_id || null;
  } while (nextMaxId);

  return users;
}

function refreshRelationshipFlags() {
  core.reconcileConnectionMaps(
    connectionCache.Following,
    connectionCache.Followers
  );
}

async function ensureConnections(type) {
  const cacheIsFresh =
    connectionCache[type] &&
    Date.now() - connectionCacheUpdatedAt[type] < connectionCacheTtl;
  if (cacheIsFresh) return connectionCache[type];
  connectionCache[type] = null;

  if (!connectionRequests[type]) {
    connectionRequests[type] = requestConnections(type)
      .then((users) => {
        const connections = new Map(users.map((user) => [user.id, user]));
        connectionCache[type] = connections;
        connectionCacheUpdatedAt[type] = Date.now();
        return connections;
      })
      .finally(() => {
        connectionRequests[type] = null;
      });
  }

  const connections = await connectionRequests[type];
  refreshRelationshipFlags();
  return connections;
}

async function fetchConnections(type, generation) {
  caller = type;
  title.textContent =
    type === "Followers" ? t("followersTitle") : t("followingTitle");
  setLoading(true);

  try {
    const companionType = type === "Following" ? "Followers" : "Following";
    const [selectedConnections] = await Promise.all([
      ensureConnections(type),
      ensureConnections(companionType),
    ]);
    if (generation !== viewGeneration) return;
    refreshRelationshipFlags();
    const users = [...selectedConnections.values()];
    loadedUsers.clear();
    updateUIWithData(users, type);
    lastUpdatedAt = Date.now();
    updateUpdatedAt();
  } catch (error) {
    if (generation !== viewGeneration) return;
    diagnostics.lastError = error?.message || String(error);
    console.error("Error when fetching data from Instagram:", error);
    showNotice(t("loadError"));
    renderEmptyState();
  } finally {
    if (generation === viewGeneration) setLoading(false);
  }
}

function updateUIWithData(edges, functionCalled) {
  searchInput.style.display = "block";
  populateLoadedUser(edges, functionCalled);
  updateFilterCounts();
  renderCurrentUsers();
}

function populateLoadedUser(users, functionCalled) {
  if (caller !== functionCalled) {
    caller = functionCalled;
  }
  users.forEach((edge) => {
    const user = edge.node ?? edge;
    if (!loadedUsers.has(user.id)) {
      loadedUsers.set(user.id, user);
    }
  });
}

function getRelationshipState(user) {
  return core.getRelationshipState(user);
}

function updateFilterCounts() {
  const counts = core.countRelationships([...loadedUsers.values()]);
  document.querySelectorAll("[data-count]").forEach((element) => {
    element.textContent = String(counts[element.dataset.count] || 0);
  });
  if (caller === "Following") {
    filterRequestedButton.style.display = counts.requested ? "flex" : "none";
  }
}

function setFilter(filter) {
  currentFilter = filter || "all";
  document.querySelectorAll(".filter[data-filter]").forEach((button) => {
    const isActive = button.dataset.filter === currentFilter;
    button.classList.toggle("filter-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  renderCurrentUsers();
}

function renderCurrentUsers() {
  let users = core.filterUsers([...loadedUsers.values()], currentFilter);
  const searchTerm = searchInput.value.trim().toLocaleLowerCase(currentLocale);
  if (searchTerm) {
    users = users.filter(
      (user) =>
        user.username.toLocaleLowerCase(currentLocale).includes(searchTerm) ||
        (user.full_name || "")
          .toLocaleLowerCase(currentLocale)
          .includes(searchTerm)
    );
  }
  const filteredUsers = core.sortUsers(users, sortSelect.value, currentLocale);
  visibleUserIds = filteredUsers.map((user) => user.id);
  document.getElementById("selectVisibleButton").style.display =
    caller === "Following" && currentFilter === "notFollowingBack"
      ? "flex"
      : "none";
  addUsersToDom(
    filteredUsers,
    filteredUsers.length === 0
      ? searchTerm
        ? "search"
        : currentFilter !== "all"
        ? "filter"
        : "empty"
      : null
  );
}

function updateUpdatedAt() {
  if (!lastUpdatedAt) {
    updatedAt.textContent = "";
    return;
  }
  const minutes = Math.floor((Date.now() - lastUpdatedAt) / 60000);
  updatedAt.textContent =
    minutes < 1 ? t("updatedNow") : t("updatedMinutes", { count: minutes });
}

function addUsersToDom(users, emptyReason = null) {
  const generation = ++renderGeneration;
  userList.innerHTML = "";
  userList.style.display = "flex";
  title.textContent =
    caller === "Followers" ? t("followersTitle") : t("followingTitle");
  updateResultsMeta(users);

  if (users.length === 0) {
    renderEmptyState(emptyReason || (currentFilter ? "filter" : "empty"));
    return;
  }

  const renderChunk = (startIndex) => {
    if (generation !== renderGeneration) return;
    const fragment = document.createDocumentFragment();
    users.slice(startIndex, startIndex + 80).forEach((user) => {
    const relationState = getRelationshipState(user);
    const profileUrl = `https://www.instagram.com/${encodeURIComponent(
      user.username
    )}/`;
    const userDiv = document.createElement("article");
    userDiv.className = "user";
    userDiv.dataset.id = user.id;

    const select = document.createElement("input");
    select.type = "checkbox";
    select.className = "user-select";
    select.dataset.id = user.id;
    select.checked = selectedUserIds.has(user.id);
    select.setAttribute("aria-label", t("selectAccount", { username: user.username }));
    select.hidden =
      caller !== "Following" || relationState.tone !== "nonFollower";

    const photoLink = document.createElement("a");
    photoLink.className = "user-photo-link";
    photoLink.href = profileUrl;
    photoLink.target = "_blank";
    photoLink.rel = "noreferrer";
    photoLink.setAttribute("aria-label", `@${user.username}`);

    const photo = document.createElement("img");
    photo.className = "user-photo";
    photo.src = user.profile_pic_url;
    photo.alt = "";
    photo.width = 44;
    photo.height = 44;
    photo.loading = "lazy";
    photoLink.appendChild(photo);

    const details = document.createElement("div");
    details.className = "user-details";

    const username = document.createElement("a");
    username.className = "username";
    username.href = profileUrl;
    username.target = "_blank";
    username.rel = "noreferrer";
    username.textContent = `@${user.username}`;

    const fullName = document.createElement("span");
    fullName.className = "full-name";
    fullName.textContent = user.full_name || "";

    const relationshipInfo = document.createElement("span");
    relationshipInfo.className = "relationship-info";
    relationshipInfo.dataset.relationship = relationState.tone;
    relationshipInfo.textContent = t(relationState.infoKey);

    details.append(username, fullName, relationshipInfo);

    const actionButton = document.createElement("button");
    actionButton.type = "button";
    actionButton.className = "action-button data-action-control";
    actionButton.dataset.id = user.id;
    actionButton.dataset.action = relationState.action;
    actionButton.textContent = t(relationState.labelKey);

    userDiv.append(select, photoLink, details, actionButton);
      fragment.appendChild(userDiv);
    });
    userList.appendChild(fragment);
    if (startIndex + 80 < users.length) {
      requestAnimationFrame(() => renderChunk(startIndex + 80));
    }
  };
  renderChunk(0);
}

userList.addEventListener("click", (event) => {
  const button = event.target.closest(".action-button");
  if (button) handleActionButtonClick({ target: button });
});
userList.addEventListener("change", (event) => {
  const checkbox = event.target.closest(".user-select");
  if (!checkbox) return;
  if (checkbox.checked) selectedUserIds.add(checkbox.dataset.id);
  else selectedUserIds.delete(checkbox.dataset.id);
  updateBatchBar();
});

const viewerIdMatch = document.body.innerHTML.match(/"viewerId":"(\w+)"/i);
const appScopedIdentityMatch = document.body.innerHTML.match(
  /"appScopedIdentity":"(\w+)"/i
);
const csrfTokenMatch = document.body.innerHTML.match(
  /(?<="csrf_token":").+?(?=")/i
);
const csrfCookieMatch = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/i);
const appIdMatch = document.body.innerHTML.match(
  /(?<="X-IG-App-ID":").+?(?=")/i
);
const rolloutHashMatch = document.body.innerHTML.match(
  /(?<="rollout_hash":").+?(?=")/i
);

let viewerId = viewerIdMatch ? viewerIdMatch[1] : null;
viewerId =
  viewerId || (appScopedIdentityMatch ? appScopedIdentityMatch[1] : null);

const headers = {
  "Content-Type": "application/x-www-form-urlencoded",
  "X-Requested-With": "XMLHttpRequest",
  "X-Asbd-Id": "129477",
  "X-Ig-Www-Claim": sessionStorage.getItem("www-claim-v2") || "",
};

if (csrfTokenMatch || csrfCookieMatch) {
  headers["X-Csrftoken"] = csrfTokenMatch
    ? csrfTokenMatch[0]
    : decodeURIComponent(csrfCookieMatch[1]);
}
headers["X-Ig-App-Id"] = appIdMatch
  ? appIdMatch[0]
  : "936619743392459";
if (rolloutHashMatch) {
  headers["X-Instagram-Ajax"] = rolloutHashMatch[0];
}

function isWithinLimit(actionType) {
  if (advancedModeEnabled) return true;

  const now = Date.now();
  const oneMinuteAgo = now - 60000;
  const oneHourAgo = now - 3600000;

  followUnfollowAttempts[actionType] = followUnfollowAttempts[
    actionType
  ].filter((timestamp) => timestamp >= oneHourAgo);

  const attemptsLastMinute = followUnfollowAttempts[actionType].filter(
    (timestamp) => timestamp >= oneMinuteAgo
  ).length;
  const attemptsLastHour = followUnfollowAttempts[actionType].length;

  if (attemptsLastMinute >= 5) {
    showNotice(
      t("minuteLimit", {
        action: t(actionType === "follow" ? "actionFollow" : "actionUnfollow"),
      }),
      "warning"
    );
    return false;
  } else if (attemptsLastHour >= 60) {
    showNotice(
      t("hourLimit", {
        action: t(actionType === "follow" ? "actionFollow" : "actionUnfollow"),
      }),
      "warning"
    );
    return false;
  }

  followUnfollowAttempts[actionType].push(now);
  persistRateLimitState();
  return true;
}

const handleActionButtonClick = async (event) => {
  const userId = event.target.getAttribute("data-id");
  const action = event.target.getAttribute("data-action");

  if (action === "follow") {
    if (!isWithinLimit(action)) return;
    await followUser(userId, event.target);
  } else if (action === "unfollow") {
    const user = loadedUsers.get(userId);
    const confirmed = await requestConfirmation(
      t("confirmTitle"),
      t("confirmBody", {
        username: user?.username || "",
        relationship: t(
          user?.follows_viewer ? "confirmMutual" : "confirmNonFollower"
        ),
      })
    );
    if (!confirmed || !isWithinLimit(action)) return;
    await unfollowUser(userId, event.target);
  }
};

function requestConfirmation(titleText, bodyText) {
  if (confirmResolver) confirmResolver(false);
  confirmPreviousFocus = document.activeElement;
  confirmTitle.textContent = titleText;
  confirmBody.textContent = bodyText;
  confirmDialog.hidden = false;
  acceptConfirmButton.focus({ preventScroll: true });
  return new Promise((resolve) => {
    confirmResolver = resolve;
  });
}

function resolveConfirmation(value) {
  confirmDialog.hidden = true;
  const resolver = confirmResolver;
  confirmResolver = null;
  resolver?.(value);
  confirmPreviousFocus?.focus?.({ preventScroll: true });
  confirmPreviousFocus = null;
}

document
  .getElementById("cancelConfirmButton")
  .addEventListener("click", () => resolveConfirmation(false));
acceptConfirmButton.addEventListener("click", () => resolveConfirmation(true));
confirmDialog.addEventListener("click", (event) => {
  if (event.target === confirmDialog) resolveConfirmation(false);
});

function updateRelationshipInfo(userId) {
  const userDiv = document.querySelector(`.user[data-id="${userId}"]`);
  if (!userDiv) return;

  const relationshipInfoDiv = userDiv.querySelector(".relationship-info");
  const userActionButton = userDiv.querySelector(".action-button");
  const user = loadedUsers.get(userId);
  if (!user) return;

  const relationState = getRelationshipState(user);
  relationshipInfoDiv.textContent = t(relationState.infoKey);
  relationshipInfoDiv.dataset.relationship = relationState.tone;
  userActionButton.textContent = t(relationState.labelKey);
  userActionButton.setAttribute("data-action", relationState.action);
  delete userActionButton.dataset.state;
}

function getInstagramErrorMessage(action, response, data) {
  const actionLabel = t(action === "follow" ? "actionFollow" : "actionUnfollow");
  const reason =
    data?.feedback_message ||
    data?.message ||
    data?.error_type ||
    `HTTP ${response.status}`;
  const wasBlocked =
    response.status === 401 ||
    response.status === 403 ||
    response.status === 429 ||
    data?.feedback_required ||
    data?.spam ||
    data?.require_login ||
    data?.checkpoint_required ||
    /feedback_required|checkpoint_required|challenge_required|login_required/i.test(
      reason
    );

  if (wasBlocked) {
    return t("instagramBlocked", { action: actionLabel, reason });
  }

  return t("instagramRejected", { action: actionLabel, reason });
}

const responseMatchesFriendshipAction =
  core.responseMatchesFriendshipAction;

function getInstagramModule(moduleName) {
  try {
    const moduleRequire =
      typeof require === "function" ? require : window.require;
    return typeof moduleRequire === "function"
      ? moduleRequire(moduleName)
      : null;
  } catch (error) {
    console.warn(`Instagram module ${moduleName} is unavailable:`, error);
    return null;
  }
}

function getInstagramNavigationContext() {
  const navChain = getInstagramModule("IGNavChain")?.getInstance?.();
  const containerUtils = getInstagramModule("PolarisContainerModuleUtils");
  const pageId = navChain?.last?.()?.pageID;

  return {
    container_module:
      containerUtils?.getContainerModule?.(pageId) || "profile",
    nav_chain:
      navChain?.getNavChainForSend?.() ||
      "PolarisFeedRoot:feedPage:1:via_cold_start",
  };
}

async function performNativeInstagramFollow(userId) {
  const instapi = getInstagramModule("PolarisInstapi");
  if (!instapi?.apiPost) return { handled: false, data: null };

  const navigation = getInstagramNavigationContext();
  const response = await instapi.apiPost(
    "/api/v1/friendships/create/{target_user_id}/",
    {
      body: {
        container_module: navigation.container_module,
        include_follow_friction_check: true,
        nav_chain: navigation.nav_chain,
        user_id: userId,
      },
      path: { target_user_id: userId },
    }
  );

  return { handled: true, data: response?.data || response };
}

async function verifyFriendshipAction(userId, action) {
  for (let attempt = 0; attempt < 8; attempt += 1) {
    if (attempt > 0) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    const response = await fetch(
      `/api/v1/friendships/show/${userId}/`,
      {
        credentials: "include",
        headers,
      }
    );

    diagnostics.lastEndpoint = "friendship verification";
    diagnostics.lastStatus = response.status;

    if (!response.ok) continue;

    const data = await response.json();
    if (responseMatchesFriendshipAction(data, action)) return true;
  }

  return false;
}

async function performFriendshipAction(userId, action) {
  if (action === "follow") {
    try {
      const nativeResult = await performNativeInstagramFollow(userId);
      if (nativeResult.handled) {
        if (
          responseMatchesFriendshipAction(nativeResult.data, action) ||
          (await verifyFriendshipAction(userId, action))
        ) {
          return nativeResult.data;
        }

        throw new Error(
          t("relationshipUnchanged", { action: t("actionFollow") })
        );
      }
    } catch (error) {
      const reason =
        error?.response?.data?.feedback_message ||
        error?.response?.data?.message ||
        error?.message ||
        "unknown error";
      throw new Error(
        t("instagramRejected", { action: t("actionFollow"), reason })
      );
    }
  }

  const requests =
    action === "unfollow"
      ? [
          {
            endpoint: `https://i.instagram.com/api/v1/web/friendships/${userId}/unfollow/`,
          },
          { endpoint: `/api/v1/friendships/destroy/${userId}/` },
        ]
      : [
          {
            endpoint: `/api/v1/friendships/create/${userId}/`,
            body: new URLSearchParams({
              container_module: "profile",
              include_follow_friction_check: "true",
              nav_chain: "PolarisFeedRoot:feedPage:1:via_cold_start",
              user_id: userId,
            }),
          },
        ];
  let lastError = null;

  for (const request of requests) {
    diagnostics.lastEndpoint = request.endpoint.includes("unfollow")
      ? "unfollow action"
      : request.endpoint.includes("destroy")
      ? "unfollow fallback"
      : "follow action";
    const response = await fetch(request.endpoint, {
      method: "POST",
      headers,
      credentials: "include",
      body: request.body,
    });
    diagnostics.lastStatus = response.status;

    let data = null;
    try {
      data = await response.json();
    } catch (error) {
      console.warn("Instagram returned a non-JSON response:", error);
    }

    if (!response.ok || data?.status === "fail") {
      lastError = new Error(getInstagramErrorMessage(action, response, data));
      if (
        response.status === 401 ||
        response.status === 403 ||
        response.status === 429 ||
        data?.feedback_required ||
        data?.checkpoint_required
      ) {
        throw lastError;
      }
      continue;
    }

    if (
      responseMatchesFriendshipAction(data, action) ||
      (await verifyFriendshipAction(userId, action))
    ) {
      return data;
    }

    lastError = new Error(
      t("relationshipUnchanged", {
        action: t(action === "follow" ? "actionFollow" : "actionUnfollow"),
      })
    );
  }

  throw (
    lastError ||
    new Error(
      t("actionFailed", {
        action: t(action === "follow" ? "actionFollow" : "actionUnfollow"),
      })
    )
  );
}

const followUser = async (userId, button) => {
  button.disabled = true;
  button.dataset.state = "loading";
  button.textContent = t("followingLoading");
  dismissNotice();
  try {
    await performFriendshipAction(userId, "follow");
    console.log("User followed successfully.");
    button.setAttribute("data-action", "unfollow");
    const user = loadedUsers.get(userId);
    user.followed_by_viewer = true;
    user.requested_by_viewer = false;
    connectionCache.Following?.set(userId, user);
    connectionCacheUpdatedAt.Following = Date.now();
    updateRelationshipInfo(userId, "follow");
    updateFilterCounts();
    renderCurrentUsers();
    return true;
  } catch (error) {
    diagnostics.lastError = error?.message || String(error);
    const user = loadedUsers.get(userId);
    if (user) button.textContent = t(getRelationshipState(user).labelKey);
    showNotice(error.message || t("actionFailed", { action: t("actionFollow") }));
    console.error("Error in the follow request:", error);
    return false;
  } finally {
    delete button.dataset.state;
    button.disabled = false;
  }
};

const unfollowUser = async (userId, button) => {
  button.disabled = true;
  const userBeforeAction = loadedUsers.get(userId);
  button.dataset.state = "loading";
  button.textContent = t(
    userBeforeAction?.requested_by_viewer
      ? "cancellingLoading"
      : "unfollowingLoading"
  );
  dismissNotice();
  try {
    await performFriendshipAction(userId, "unfollow");
    console.log("User unfollowed successfully.");
    button.setAttribute("data-action", "follow");
    const user = loadedUsers.get(userId);
    user.followed_by_viewer = false;
    user.requested_by_viewer = false;
    connectionCache.Following?.delete(userId);
    connectionCacheUpdatedAt.Following = Date.now();
    if (caller === "Following") loadedUsers.delete(userId);
    updateRelationshipInfo(userId, "unfollow");
    selectedUserIds.delete(userId);
    updateFilterCounts();
    renderCurrentUsers();
    updateBatchBar();
    return true;
  } catch (error) {
    diagnostics.lastError = error?.message || String(error);
    const user = loadedUsers.get(userId);
    if (user) button.textContent = t(getRelationshipState(user).labelKey);
    showNotice(
      error.message || t("actionFailed", { action: t("actionUnfollow") })
    );
    console.error("Error in the unfollow request:", error);
    return false;
  } finally {
    delete button.dataset.state;
    button.disabled = false;
  }
};

document.querySelectorAll(".filter[data-filter]").forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

document.getElementById("refreshButton").addEventListener("click", async () => {
  if (!caller) return;
  connectionCache.Following = null;
  connectionCache.Followers = null;
  connectionCacheUpdatedAt.Following = 0;
  connectionCacheUpdatedAt.Followers = 0;
  selectedUserIds.clear();
  updateBatchBar();
  await fetchConnections(caller);
});

function updateBatchBar() {
  const count = selectedUserIds.size;
  batchBar.hidden = count === 0;
  selectionSummary.textContent = t("selectedCount", { count });
}

document.getElementById("clearSelectionButton").addEventListener("click", () => {
  selectedUserIds.clear();
  document
    .querySelectorAll(".user-select")
    .forEach((checkbox) => (checkbox.checked = false));
  updateBatchBar();
});

document.getElementById("selectVisibleButton").addEventListener("click", () => {
  visibleUserIds.forEach((id) => {
    const user = loadedUsers.get(id);
    if (user && getRelationshipState(user).tone === "nonFollower") {
      selectedUserIds.add(id);
    }
  });
  renderCurrentUsers();
  updateBatchBar();
});

document
  .getElementById("unfollowSelectedButton")
  .addEventListener("click", async () => {
    const ids = [...selectedUserIds].filter((id) =>
      loadedUsers.get(id)?.followed_by_viewer
    );
    if (!ids.length) return;
    const confirmed = await requestConfirmation(
      t("confirmBatchTitle"),
      t("confirmBatchBody", { count: ids.length })
    );
    if (!confirmed) return;

    batchCancelled = false;
    const stopButton = document.getElementById("stopBatchButton");
    const batchButton = document.getElementById("unfollowSelectedButton");
    stopButton.hidden = false;
    batchButton.disabled = true;
    let success = 0;
    let failed = 0;
    let stoppedByLimit = false;
    for (let index = 0; index < ids.length; index += 1) {
      if (batchCancelled) break;
      if (!isWithinLimit("unfollow")) {
        stoppedByLimit = true;
        break;
      }
      showNotice(
        t("batchProgress", { current: index + 1, total: ids.length }),
        "warning"
      );
      const button = document.querySelector(
        `.action-button[data-id="${ids[index]}"]`
      );
      if (!button) {
        failed += 1;
        continue;
      }
      if (await unfollowUser(ids[index], button)) success += 1;
      else failed += 1;
      if (index < ids.length - 1) {
        await new Promise((resolve) => setTimeout(resolve, 1500));
      }
    }
    stopButton.hidden = true;
    batchButton.disabled = false;
    showNotice(
      stoppedByLimit
        ? t("batchLimitStopped", {
            success,
            remaining: selectedUserIds.size,
          })
        : batchCancelled
        ? t("batchStopped", { success })
        : t("batchComplete", { success, failed }),
      failed || batchCancelled || stoppedByLimit ? "warning" : "success"
    );
  });

document.getElementById("stopBatchButton").addEventListener("click", () => {
  batchCancelled = true;
});

const storageRequestId = crypto.randomUUID();
window.addEventListener(
  "message",
  (event) => {
    if (
      event.source !== window ||
      !event.data?.mifStorage ||
      event.data.action !== "state" ||
      event.data.requestId !== storageRequestId
    ) {
      return;
    }
    const storedLocale = event.data.payload?.locale;
    if (storedLocale === "en" || storedLocale === "pt") {
      setLocale(storedLocale, false);
    }
    const storedLimits = event.data.payload?.rateLimits;
    followUnfollowAttempts = {
      follow: Array.isArray(storedLimits?.follow) ? storedLimits.follow : [],
      unfollow: Array.isArray(storedLimits?.unfollow)
        ? storedLimits.unfollow
        : [],
    };
  },
  { signal: lifecycle.signal }
);
window.postMessage(
  { mifStorage: true, action: "get", requestId: storageRequestId },
  window.location.origin
);

document
  .getElementById("copyDiagnosticsButton")
  .addEventListener("click", async () => {
    const counts = core.countRelationships([...loadedUsers.values()]);
    const report = {
      extension: "Manage Instagram Followers",
      version: "1.2.1",
      locale: currentLocale,
      view: caller || "home",
      filter: currentFilter,
      counts,
      lastEndpoint: diagnostics.lastEndpoint,
      lastStatus: diagnostics.lastStatus,
      lastFailure: Boolean(diagnostics.lastError),
      generatedAt: new Date().toISOString(),
    };
    await navigator.clipboard.writeText(JSON.stringify(report, null, 2));
    showNotice(t("diagnosticsCopied"), "success");
  });

setLocale(getPreferredLocale(), false);
document
  .getElementById("findNonFollowersButton")
  .focus({ preventScroll: true });
})();
