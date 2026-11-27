(() => {
window.__manageInstagramFollowersDispose?.();
const lifecycle = new AbortController();
window.__manageInstagramFollowersDispose = () => closeExtension();
const core = window.ManageInstagramFollowersCore;
if (!core) throw new Error("Manage Instagram Followers core failed to load.");

const translations = {
  en: {
    appTitle: "Manage Instagram Followers",
    introTitle: "See who doesn’t follow you back.",
    introBody:
      "Compare the accounts you follow with the accounts that follow you.",
    privacyNote: "Your browser communicates directly with Instagram.",
    backHome: "Back to start",
    followingTab: "Following",
    followersTab: "Followers",
    listsLabel: "Connection lists",
    languageLabel: "Language",
    close: "Close",
    dismiss: "Dismiss message",
    searchLabel: "Search accounts",
    searchPlaceholder: "Name or @username",
    lookupUsername: "Check Instagram",
    lookupShort: "Check",
    unfollowedFilter: "Unfollowed this session",
    seeUnfollowed: "View accounts you unfollowed",
    followAgain: "Follow again",
    followedNotice: "You now follow @{username}.",
    requestedNotice: "Follow request sent to @{username}.",
    unfollowedNotice: "You unfollowed @{username}.",
    canceledRequestNotice: "Follow request to @{username} canceled.",
    followSelected: "Follow selected",
    batchFollowTitle: "Follow selected accounts?",
    lookupProgress: "Checking @{username} on Instagram…",
    lookupError: "Instagram couldn’t check this username. Try again.",
    lookupNotFound: "Instagram didn’t find @{username} among the accounts you follow.",
    findNonFollowers: "Find who doesn’t follow you back",
    allFilter: "All",
    nonFollowersFilter: "Don’t follow back",
    mutualFilter: "Mutual",
    notFollowedBackFilter: "You don’t follow",
    requestedFilter: "Pending requests",
    sortLabel: "Sort",
    sortRelationship: "Connection type",
    sortNewest: "Newest",
    sortOldest: "Oldest",
    sortUsername: "Username",
    sortName: "Name",
    refresh: "Refresh",
    updatedNow: "Updated just now",
    updatedMinutes: "Updated {count} min ago",
    loadingConnections: "Comparing your connections…",
    loadingPage: "Comparing your connections… {count} loaded",
    selectedCount: "{count} selected",
    selectedCountOne: "{count} selected",
    selectAccount: "Select @{username}",
    selectShown: "Select results",
    clearSelection: "Clear selection",
    stopBatch: "Stop batch",
    unfollowSelected: "Unfollow selected",
    batchProgress: "Processing {current} of {total}…",
    batchComplete: "Actions confirmed by Instagram: {success}.",
    batchFailed: "Batch stopped. Confirmed actions: {success}. {reason}",
    batchStopped: "Batch stopped. Confirmed actions: {success}.",
    batchLimitStopped:
      "Batch paused at the extension’s safety limit. Confirmed actions: {success}. Accounts still selected: {remaining}.",
    confirmTitle: "Confirm unfollow",
    confirmCancelTitle: "Cancel follow request?",
    confirmBody: "Unfollow @{username}? This account {relationship}.",
    confirmCancelRequest: "Cancel your request to follow @{username}?",
    confirmNonFollower: "doesn’t follow you back",
    confirmMutual: "currently follows you",
    confirmBatchTitle: "Unfollow selected accounts?",
    confirmBatchBody:
      "Accounts selected: {count}. Each action is sent separately and follows your current safety settings.",
    cancel: "Cancel",
    confirmUnfollow: "Unfollow",
    copyDiagnostics: "Copy diagnostic report",
    diagnosticsCopied: "Diagnostic report copied. It contains no usernames, IDs, cookies, or tokens.",
    diagnosticsCopyFailed: "Couldn’t copy the diagnostic report. Try again.",
    advancedTitle: "Advanced mode",
    advancedLabel: "Disable extension safety limits",
    advancedHelp:
      "Instagram’s own limits still apply. Advanced mode turns off after 15 minutes.",
    advancedExpired: "Advanced mode was turned off automatically after 15 minutes.",
    followingTitle: "Following",
    followersTitle: "Followers",
    resultCount: "{count} accounts",
    resultCountOne: "{count} account",
    filteredCount: "{count} of {total} accounts",
    noUsersTitle: "No accounts here",
    noUsersBody: "Instagram hasn’t returned any accounts for this list.",
    noUnfollowedTitle: "No accounts to follow again",
    noUnfollowedBody: "Accounts you unfollow with the extension appear here while it’s open.",
    noSearchTitle: "No matching accounts",
    noSearchBody: "Try another username or name.",
    noFilterTitle: "No accounts match this filter",
    noFilterBody: "Choose a different filter to see other accounts.",
    loginRequired:
      "Log in to Instagram, then reopen the extension to manage your connections.",
    loadError:
      "Instagram couldn’t load this list. Wait a moment and try again.",
    mutual: "You follow each other",
    notFollowingYou: "Doesn’t follow you back",
    youDontFollow: "You don’t follow this account",
    neither: "You don’t follow each other",
    requestSent: "Follow request sent",
    follow: "Follow",
    followBack: "Follow back",
    unfollow: "Unfollow",
    cancelRequest: "Cancel request",
    followingLoading: "Following…",
    unfollowingLoading: "Unfollowing…",
    cancellingLoading: "Canceling…",
    minuteLimit:
      "You reached the extension’s per-minute limit. Wait before trying again.",
    hourLimit:
      "You reached the extension’s hourly limit. Wait before trying again.",
    instagramBlocked:
      "Instagram temporarily restricted this action. Wait before trying again.",
    instagramRateLimited: "Instagram received too many requests. Wait before trying again.",
    instagramVerificationRequired: "Open Instagram and complete the account verification before trying again.",
    relationshipUnchanged:
      "Instagram didn’t confirm the change. Refresh the list to check the current status.",
    actionFailed: "Instagram couldn’t complete this action. Try again.",
  },
  pt: {
    appTitle: "Manage Instagram Followers",
    introTitle: "Veja quem não segue você de volta.",
    introBody:
      "Compare as contas que você segue com as contas que seguem você.",
    privacyNote: "Seu navegador se comunica diretamente com o Instagram.",
    backHome: "Voltar ao início",
    followingTab: "Seguindo",
    followersTab: "Seguidores",
    listsLabel: "Listas de conexões",
    languageLabel: "Idioma",
    close: "Fechar",
    dismiss: "Dispensar mensagem",
    searchLabel: "Buscar contas",
    searchPlaceholder: "Nome ou @usuário",
    lookupUsername: "Consultar Instagram",
    lookupShort: "Consultar",
    unfollowedFilter: "Deixou de seguir nesta sessão",
    seeUnfollowed: "Ver quem deixou de seguir",
    followAgain: "Seguir de novo",
    followedNotice: "Agora você segue @{username}.",
    requestedNotice: "Solicitação enviada para @{username}.",
    unfollowedNotice: "Você deixou de seguir @{username}.",
    canceledRequestNotice: "Solicitação para @{username} cancelada.",
    followSelected: "Seguir contas selecionadas",
    batchFollowTitle: "Seguir as contas selecionadas?",
    lookupProgress: "Consultando @{username} no Instagram…",
    lookupError: "Não foi possível consultar esse nome de usuário no Instagram. Tente novamente.",
    lookupNotFound: "O Instagram não encontrou @{username} entre as contas que você segue.",
    findNonFollowers: "Ver quem não me segue de volta",
    allFilter: "Todas",
    nonFollowersFilter: "Não seguem de volta",
    mutualFilter: "Mútuos",
    notFollowedBackFilter: "Você não segue",
    requestedFilter: "Solicitações pendentes",
    sortLabel: "Ordenar",
    sortRelationship: "Tipo de conexão",
    sortNewest: "Mais recentes",
    sortOldest: "Mais antigos",
    sortUsername: "Nome de usuário",
    sortName: "Nome",
    refresh: "Atualizar",
    updatedNow: "Atualizado agora",
    updatedMinutes: "Atualizado há {count} min",
    loadingConnections: "Comparando suas conexões…",
    loadingPage: "Comparando suas conexões… {count} carregadas",
    selectedCount: "{count} selecionadas",
    selectedCountOne: "{count} selecionada",
    selectAccount: "Selecionar @{username}",
    selectShown: "Selecionar resultados",
    clearSelection: "Limpar seleção",
    stopBatch: "Parar lote",
    unfollowSelected: "Deixar de seguir contas selecionadas",
    batchProgress: "Processando {current} de {total}…",
    batchComplete: "Ações confirmadas pelo Instagram: {success}.",
    batchFailed: "Lote interrompido. Ações confirmadas: {success}. {reason}",
    batchStopped: "Lote interrompido. Ações confirmadas: {success}.",
    batchLimitStopped:
      "Lote pausado no limite de segurança da extensão. Ações confirmadas: {success}. Contas ainda selecionadas: {remaining}.",
    confirmTitle: "Deixar de seguir?",
    confirmCancelTitle: "Cancelar solicitação para seguir?",
    confirmBody: "Deixar de seguir @{username}? Esta conta {relationship}.",
    confirmCancelRequest: "Cancelar a solicitação para seguir @{username}?",
    confirmNonFollower: "não segue você de volta",
    confirmMutual: "segue você atualmente",
    confirmBatchTitle: "Deixar de seguir as contas selecionadas?",
    confirmBatchBody:
      "Contas selecionadas: {count}. Cada ação é enviada separadamente, de acordo com suas configurações de segurança.",
    cancel: "Cancelar",
    confirmUnfollow: "Deixar de seguir",
    copyDiagnostics: "Copiar relatório de diagnóstico",
    diagnosticsCopied: "Relatório copiado. Ele não contém nomes de usuário, IDs, cookies ou tokens.",
    diagnosticsCopyFailed: "Não foi possível copiar o relatório de diagnóstico. Tente novamente.",
    advancedTitle: "Modo avançado",
    advancedLabel: "Desativar limites de segurança da extensão",
    advancedHelp:
      "Os limites do Instagram continuam valendo. O modo avançado desliga após 15 minutos.",
    advancedExpired: "O modo avançado foi desativado automaticamente após 15 minutos.",
    followingTitle: "Seguindo",
    followersTitle: "Seguidores",
    resultCount: "{count} contas",
    resultCountOne: "{count} conta",
    filteredCount: "{count} de {total} contas",
    noUsersTitle: "Nenhuma conta nesta lista",
    noUsersBody: "O Instagram não retornou nenhuma conta para esta lista.",
    noUnfollowedTitle: "Nenhuma conta para seguir de novo",
    noUnfollowedBody: "As contas que você deixar de seguir aparecem aqui enquanto a extensão estiver aberta.",
    noSearchTitle: "Nenhuma conta encontrada",
    noSearchBody: "Tente outro nome de usuário ou nome.",
    noFilterTitle: "Nenhuma conta neste filtro",
    noFilterBody: "Escolha outro filtro para ver as demais contas.",
    loginRequired:
      "Entre no Instagram e abra a extensão novamente para gerenciar suas conexões.",
    loadError:
      "O Instagram não conseguiu carregar esta lista. Aguarde um momento e tente novamente.",
    mutual: "Vocês se seguem",
    notFollowingYou: "Não segue você de volta",
    youDontFollow: "Você não segue esta conta",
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
      "Você atingiu o limite por minuto da extensão. Aguarde antes de tentar de novo.",
    hourLimit:
      "Você atingiu o limite por hora da extensão. Aguarde antes de tentar de novo.",
    instagramBlocked:
      "O Instagram restringiu esta ação temporariamente. Aguarde antes de tentar de novo.",
    instagramRateLimited: "O Instagram recebeu muitas solicitações. Aguarde antes de tentar de novo.",
    instagramVerificationRequired: "Abra o Instagram e conclua a verificação da conta antes de tentar de novo.",
    relationshipUnchanged:
      "O Instagram não confirmou a mudança. Atualize a lista para conferir o estado atual.",
    actionFailed: "O Instagram não conseguiu concluir esta ação. Tente novamente.",
  },
};

let currentLocale = "en";
let numberFormat = new Intl.NumberFormat("en-US");
let activeNotice = null;
let loadingProgressCount = null;

function t(key, values = {}) {
  const messages = translations[currentLocale];
  const singular = values.count === 1 ? messages[key + "One"] : undefined;
  const template = singular ?? messages[key] ?? translations.en[key] ?? key;
  return template.replace(/\{(\w+)\}/g, (placeholder, name) => {
    if (!Object.hasOwn(values, name)) return placeholder;
    const value = values[name];
    return typeof value === "number" ? numberFormat.format(value) : String(value);
  });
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
const title = document.getElementById("title");
const workspace = document.getElementById("workspace");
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
const confirmAccounts = document.getElementById("confirmAccounts");
const showUnfollowedButton = document.getElementById("showUnfollowedButton");
const selectVisibleButton = document.getElementById("selectVisibleButton");
const batchActionButton = document.getElementById("batchActionButton");
const lookupUsernameButton = document.getElementById("lookupUsernameButton");
const filterUnfollowedButton = document.getElementById("filterUnfollowedButton");
let confirmResolver = null;
let confirmPreviousFocus = null;

function setLocale(locale, persist = true) {
  currentLocale = locale === "pt" ? "pt" : "en";
  const languageTag = currentLocale === "pt" ? "pt-BR" : "en-US";
  numberFormat = new Intl.NumberFormat(languageTag);
  if (persist) {
    window.postMessage(
      { mifStorage: true, action: "setLocale", payload: currentLocale },
      window.location.origin
    );
  }

  document
    .getElementById("manage-instagram-followers-root")
    ?.setAttribute("lang", languageTag);

  overlay.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  overlay.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  overlay.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  overlay.querySelectorAll(".language-button").forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.locale === currentLocale)
    );
  });

  renderNotice();
  if (listsLoading) renderLoadingProgress();
  if (caller) {
    title.textContent = t(caller === "Followers" ? "followersTitle" : "followingTitle");
    updateFilterCounts();
    if (!actionRunning) renderCurrentUsers();
    updateUpdatedAt();
    updateBatchBar();
  }
}

function renderNotice() {
  if (!activeNotice) return;
  const { key, values } = activeNotice;
  noticeText.textContent = t(key, {
    ...values,
    ...(values.reasonKey && { reason: t(values.reasonKey) }),
  });
}

function showNotice(key, values = {}, tone = "error", showUnfollowed = false) {
  delete notice.dataset.lookup;
  showUnfollowedButton.hidden = !showUnfollowed;
  activeNotice = { key, values };
  renderNotice();
  notice.dataset.tone = tone;
  notice.hidden = false;
}

function dismissNotice() {
  notice.hidden = true;
  activeNotice = null;
  noticeText.textContent = "";
  delete notice.dataset.tone;
  delete notice.dataset.lookup;
}

function closeExtension() {
  batchCancelled = true;
  viewGeneration += 1;
  renderGeneration += 1;
  resolveConfirmation(false);
  overlay.parentElement?.remove();
  clearTimeout(advancedModeTimer);
  clearTimeout(searchTimer);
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
  renderGeneration += 1;
  clearTimeout(searchTimer);
  lookupRequest?.abort();
  lookupRequest = null;
  workspace.scrollTop = 0;
  loadedUsers.clear();
  selectedUserIds.clear();
  currentFilter = "all";
  document.getElementById("userList").innerHTML = "";
  searchInput.value = "";
  sortSelect.value = "relationship";
  title.textContent =
    caller === "Followers" ? t("followersTitle") : t("followingTitle");
  document
    .querySelectorAll(".filter")
    .forEach((element) => {
      element.classList.remove("filter-active");
      if (element.dataset.filter) element.setAttribute("aria-pressed", "false");
    });
  filterAllButton.classList.add("filter-active");
  filterAllButton.setAttribute("aria-pressed", "true");
  advancedToggleGroup.style.display = "flex";
  searchGroup.style.display = "grid";
  titleAndFilter.style.display = "flex";
  workspace.hidden = false;
  introBlock.hidden = true;
  dismissNotice();
  updateBatchBar();
}

function showHome() {
  if (actionRunning) return;
  viewGeneration += 1;
  renderGeneration += 1;
  clearTimeout(searchTimer);
  lookupRequest?.abort();
  lookupRequest = null;
  batchCancelled = true;
  caller = null;
  currentFilter = "all";
  selectedUserIds.clear();
  userList.innerHTML = "";
  workspace.hidden = true;
  introBlock.hidden = false;
  setLoading(false);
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
        showNotice("advancedExpired", {}, "warning");
      }, 15 * 60 * 1000);
    }
  });

async function openList(type, initialFilter = "all") {
  if (actionRunning) return;
  if (!viewerId || !isSameAccount()) {
    showNotice("loginRequired");
    return;
  }
  const generation = ++viewGeneration;
  caller = type;
  resetUI();
  setFilter(initialFilter, false);
  setActiveListTab(type);
  toggleFilterButtons(type);
  await fetchConnections(type, generation);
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
let lookupRequest = null;
let comparedConnections = null;
let renderGeneration = 0;
let viewGeneration = 0;
let listsLoading = false;
let listsReady = false;
let actionRunning = false;
let visibleUserIds = [];
const selectedUserIds = new Set();
const recentlyUnfollowed = new Map();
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
  lookupRequest?.abort();
  lookupRequest = null;
  if (notice.dataset.lookup === "true") dismissNotice();
  clearSelection();
  syncLookupButton();
  searchTimer = setTimeout(() => {
    workspace.scrollTop = 0;
    renderCurrentUsers();
  }, 150);
});
searchInput.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || event.isComposing) return;
  event.preventDefault();
  lookupFollowingUsername();
});
lookupUsernameButton.addEventListener("click", () => {
  searchInput.focus({ preventScroll: true });
  lookupFollowingUsername();
});
sortSelect.addEventListener("change", renderCurrentUsers);

function normalizeConnectionUser(user, type, connectionOrder) {
  return core.normalizeConnectionUser(user, type, connectionOrder);
}

function setLoading(isLoading) {
  listsLoading = isLoading;
  searchInput.disabled = isLoading || actionRunning;
  const loader = document.getElementById("loader");
  if (isLoading) {
    loadingProgressCount = null;
    renderLoadingProgress();
  }
  loader.style.display = isLoading ? "flex" : "none";
  userList.style.display = isLoading ? "none" : caller ? "flex" : "none";
  document
    .querySelector(".my-component")
    ?.setAttribute("aria-busy", String(isLoading));
  overlay.querySelectorAll(".data-action-control").forEach((element) => {
    element.disabled = isLoading || actionRunning ||
      (!listsReady && (element.dataset.filter || element.classList.contains("sort-select")));
  });
  syncLookupButton();
}

function renderLoadingProgress() {
  document.getElementById("loadingProgress").textContent = loadingProgressCount === null
    ? t("loadingConnections")
    : t("loadingPage", { count: loadingProgressCount });
}

function updateResultsMeta(users) {
  const total = currentFilter === "unfollowed" ? recentlyUnfollowed.size : loadedUsers.size;
  const count = users.length;
  resultsSummary.textContent =
    (currentFilter !== "all" && currentFilter !== "unfollowed") || count !== total
      ? t("filteredCount", { count, total })
      : t("resultCount", { count });
}

function renderEmptyState(reason = "empty") {
  const emptyStates = {
    search: ["noSearchTitle", "noSearchBody"],
    filter: ["noFilterTitle", "noFilterBody"],
    unfollowed: ["noUnfollowedTitle", "noUnfollowedBody"],
    empty: ["noUsersTitle", "noUsersBody"],
  };
  const [titleKey, bodyKey] = emptyStates[reason];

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

async function fetchConnectionPage(type, params, signal = lifecycle.signal) {
  if (!isSameAccount()) throw new Error(t("loginRequired"));
  const response = await fetch(
    `/api/v1/friendships/${viewerId}/${type.toLowerCase()}/?${params}`,
    {
      credentials: "same-origin",
      cache: "no-store",
      signal: AbortSignal.any([signal, lifecycle.signal, AbortSignal.timeout(20000)]),
      headers: getInstagramHeaders(),
    }
  );
  diagnostics.lastEndpoint = `${type.toLowerCase()} list`;
  diagnostics.lastStatus = response.status;
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const data = await response.json();
  if (data.status && data.status !== "ok") {
    throw new Error(data.message || `Instagram returned ${data.status}`);
  }
  if (!Array.isArray(data.users) || !isSameAccount()) {
    throw new Error("Instagram returned an invalid list.");
  }
  return data;
}

async function requestConnections(type) {
  const users = new Map();
  const visitedCursors = new Set();
  let nextMaxId = null;

  do {
    // Larger pages can return a different set of accounts from the web list.
    const params = new URLSearchParams({ count: "12" });
    if (type === "Followers") params.set("search_surface", "follow_list_page");
    if (nextMaxId) params.set("max_id", nextMaxId);

    const data = await fetchConnectionPage(type, params);
    for (const entry of data.users) {
      const user = normalizeConnectionUser(entry, type, users.size);
      if (!user.id || typeof user.username !== "string" || !user.username) {
        throw new Error("Instagram returned an invalid account.");
      }
      if (!users.has(user.id)) users.set(user.id, user);
    }

    if (caller === type && listsLoading) {
      loadingProgressCount = users.size;
      renderLoadingProgress();
    }

    nextMaxId = data.next_max_id ?? null;
    if (nextMaxId !== null && nextMaxId !== "") {
      nextMaxId = String(nextMaxId);
      if (visitedCursors.has(nextMaxId)) {
        throw new Error("Instagram repeated a pagination cursor.");
      }
      visitedCursors.add(nextMaxId);
    } else if (data.has_more === true || data.more_available === true) {
      throw new Error("Instagram returned an incomplete list.");
    }
  } while (nextMaxId);

  return users;
}

function refreshRelationshipFlags() {
  core.reconcileConnectionMaps(
    connectionCache.Following,
    connectionCache.Followers
  );
}

async function verifyMissingFollowing(following, followers, generation) {
  if (comparedConnections?.following === following &&
      comparedConnections.followers === followers) return;
  const instapi = getInstagramModule("PolarisInstapi");
  if (typeof instapi?.apiPost !== "function") return;

  // Instagram's own list checks outgoing friendship for the IDs it displays.
  // Here only followers missing from the paginated Following list need the check.
  const missing = [...followers.keys()].filter((id) => !following.has(id));
  const deadline = performance.now() + 2200;
  for (let offset = 0; offset < missing.length; offset += 12) {
    if (generation !== viewGeneration || lifecycle.signal.aborted || !isSameAccount()) return;
    const remaining = deadline - performance.now();
    if (remaining <= 0) break;
    let timeout;
    try {
      const result = await Promise.race([
        instapi.apiPost("/api/v1/friendships/show_many/", {
          body: { user_ids: missing.slice(offset, offset + 12).join(",") },
        }),
        new Promise((resolve) => { timeout = setTimeout(resolve, remaining); }),
      ]);
      if (!result) break;
      const data = result?.data ?? result;
      if (generation !== viewGeneration || !isSameAccount()) return;
      if (!data?.friendship_statuses || (data.status && data.status !== "ok")) return;
      core.addConfirmedFollowing(following, followers, data.friendship_statuses);
    } catch {
      // The separately paginated lists are still available if this read fails.
      return;
    } finally {
      clearTimeout(timeout);
    }
  }
  comparedConnections = { following, followers };
}

async function ensureConnections(type) {
  const cacheIsFresh =
    connectionCache[type] &&
    Date.now() - connectionCacheUpdatedAt[type] < connectionCacheTtl;
  if (cacheIsFresh) return connectionCache[type];
  connectionCache[type] = null;

  if (!connectionRequests[type]) {
    connectionRequests[type] = requestConnections(type)
      .then((connections) => {
        connectionCache[type] = connections;
        connectionCacheUpdatedAt[type] = Date.now();
        return connections;
      })
      .finally(() => {
        connectionRequests[type] = null;
      });
  }

  return connectionRequests[type];
}

async function fetchConnections(type, generation = ++viewGeneration) {
  lookupRequest?.abort();
  lookupRequest = null;
  caller = type;
  title.textContent =
    type === "Followers" ? t("followersTitle") : t("followingTitle");
  setLoading(true);
  listsReady = false;
  renderGeneration += 1;
  loadedUsers.clear();
  resultsSummary.textContent = "";
  lastUpdatedAt = null;
  updateUpdatedAt();
  updateFilterCounts();
  dismissNotice();

  try {
    const companionType = type === "Following" ? "Followers" : "Following";
    const [selectedConnections] = await Promise.all([
      ensureConnections(type),
      ensureConnections(companionType),
    ]);
    if (generation !== viewGeneration) return;
    if (!isSameAccount()) throw new Error(t("loginRequired"));
    await verifyMissingFollowing(connectionCache.Following, connectionCache.Followers, generation);
    if (generation !== viewGeneration) return;
    if (!isSameAccount()) throw new Error(t("loginRequired"));
    refreshRelationshipFlags();
    for (const id of recentlyUnfollowed.keys()) {
      if (connectionCache.Following.has(id)) recentlyUnfollowed.delete(id);
    }
    for (const [id, user] of selectedConnections) loadedUsers.set(id, user);
    listsReady = true;
    updateFilterCounts();
    lastUpdatedAt = Math.min(
      connectionCacheUpdatedAt.Following, connectionCacheUpdatedAt.Followers
    );
    updateUpdatedAt();
    renderCurrentUsers();
  } catch (error) {
    if (generation !== viewGeneration) return;
    diagnostics.lastError = error?.message || String(error);
    console.error("Error when fetching data from Instagram:", error);
    showNotice(isSameAccount() ? "loadError" : "loginRequired");
    userList.replaceChildren();
  } finally {
    if (generation === viewGeneration) setLoading(false);
  }
}

function getRelationshipState(user) {
  return core.getRelationshipState(user);
}

function updateFilterCounts() {
  const counts = core.countRelationships([...loadedUsers.values()]);
  counts.unfollowed = recentlyUnfollowed.size;
  filterUnfollowedButton.hidden = caller !== "Following" ||
    (!counts.unfollowed && currentFilter !== "unfollowed");
  filterUnfollowedButton.style.display = "flex";
  document.querySelectorAll("[data-count]").forEach((element) => {
    element.textContent = numberFormat.format(counts[element.dataset.count] ?? 0);
  });
  if (caller === "Following") {
    filterRequestedButton.style.display = counts.requested ? "flex" : "none";
  }
}

function setFilter(filter, render = true) {
  if (filter !== currentFilter) selectedUserIds.clear();
  currentFilter = filter || "all";
  document.querySelectorAll(".filter[data-filter]").forEach((button) => {
    const isActive = button.dataset.filter === currentFilter;
    button.classList.toggle("filter-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  if (render) {
    workspace.scrollTop = 0;
    renderCurrentUsers();
  }
}

function renderCurrentUsers() {
  if (!caller || !listsReady) return;
  const users = currentFilter === "unfollowed" ? [...recentlyUnfollowed.values()] :
    core.filterUsers([...loadedUsers.values()], currentFilter);
  const searchTerm = searchInput.value.trim();
  const matches = core.searchUsers(users, searchTerm);
  const filteredUsers = core.sortUsers(matches, sortSelect.value, currentLocale);
  visibleUserIds = filteredUsers
    .filter((user) => core.getBatchAction(caller, currentFilter, user))
    .map((user) => user.id);
  const visibleIds = new Set(visibleUserIds);
  for (const id of selectedUserIds) {
    if (!visibleIds.has(id)) selectedUserIds.delete(id);
  }
  selectVisibleButton.hidden = !visibleUserIds.length ||
    !["notFollowingBack", "notFollowedBack", "unfollowed"].includes(currentFilter);
  selectVisibleButton.style.display = "inline-flex";
  syncLookupButton();
  updateBatchBar();
  addUsersToDom(
    filteredUsers,
    filteredUsers.length === 0
      ? searchTerm
        ? "search"
        : currentFilter === "unfollowed"
        ? "unfollowed"
        : currentFilter !== "all"
        ? "filter"
        : "empty"
      : null
  );
}

function syncLookupButton() {
  lookupUsernameButton.hidden = caller !== "Following" ||
    currentFilter === "unfollowed" || !/^@?[a-z0-9_.]{1,30}$/i.test(searchInput.value.trim());
  lookupUsernameButton.disabled = listsLoading || actionRunning || !listsReady || Boolean(lookupRequest);
}

async function lookupFollowingUsername() {
  if (lookupUsernameButton.hidden || lookupUsernameButton.disabled) return;
  const query = searchInput.value.trim();
  const username = query.replace(/^@/, "").toLowerCase();
  const existing = [...loadedUsers.values()].find((user) => user.username.toLowerCase() === username);
  if (existing) {
    if (!core.filterUsers([existing], currentFilter).length) setFilter("all");
    return;
  }

  const request = new AbortController();
  lookupRequest = request;
  syncLookupButton();
  const generation = viewGeneration;
  const stillCurrent = () => generation === viewGeneration &&
    !request.signal.aborted && !lifecycle.signal.aborted &&
    searchInput.value.trim() === query;
  showNotice("lookupProgress", { username }, "warning");
  notice.dataset.lookup = "true";
  try {
    const data = await fetchConnectionPage(
      "Following", new URLSearchParams({ query: username }), request.signal
    );
    if (!stillCurrent()) return;
    const entry = data.users.find((user) => user.username?.toLowerCase() === username);
    if (!entry) {
      showNotice("lookupNotFound", { username }, "warning");
      notice.dataset.lookup = "true";
      return;
    }
    const user = normalizeConnectionUser(entry, "Following", loadedUsers.size);
    if (!user.id) throw new Error("Instagram returned an invalid account.");
    connectionCache.Following.set(user.id, user);
    recentlyUnfollowed.delete(user.id);
    refreshRelationshipFlags();
    loadedUsers.set(user.id, user);
    updateFilterCounts();
    if (!core.filterUsers([user], currentFilter).length) setFilter("all");
    else renderCurrentUsers();
    dismissNotice();
  } catch {
    if (stillCurrent()) {
      showNotice(isSameAccount() ? "lookupError" : "loginRequired");
      notice.dataset.lookup = "true";
    }
  } finally {
    if (lookupRequest === request) {
      lookupRequest = null;
      syncLookupButton();
    }
  }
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
      select.hidden = !core.getBatchAction(caller, currentFilter, user);
      select.disabled = actionRunning;
      const selectionCell = document.createElement("label");
      selectionCell.className = "selection-cell";
      selectionCell.hidden = select.hidden;
      selectionCell.appendChild(select);

      const photo = document.createElement("img");
      photo.className = "user-photo";
      if (user.profile_pic_url) photo.src = user.profile_pic_url;
      photo.alt = "";
      photo.width = 36;
      photo.height = 36;
      photo.loading = "lazy";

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

      details.append(username, fullName);

      const actionButton = document.createElement("button");
      actionButton.type = "button";
      actionButton.className = "action-button data-action-control";
      actionButton.dataset.id = user.id;
      actionButton.dataset.action = relationState.action;
      actionButton.disabled = actionRunning;
      actionButton.textContent = t(currentFilter === "unfollowed" ? "followAgain" : relationState.labelKey);

      userDiv.append(selectionCell, photo, details, relationshipInfo, actionButton);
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

function getCookie(name) {
  const value = document.cookie.split("; ").find((entry) =>
    entry.startsWith(name + "=")
  );
  return value ? value.slice(name.length + 1) : "";
}

function getViewerId() {
  const cookieId = getCookie("ds_user_id");
  if (/^[1-9]\d*$/.test(cookieId)) return cookieId;
  const session = getInstagramModule("PolarisViewer")?.getViewerId?.();
  if (/^[1-9]\d*$/.test(session ?? "")) return String(session);
  for (const script of document.scripts) {
    const match = script.textContent.match(/"viewerId"\s*:\s*"([1-9]\d*)"/);
    if (match) return match[1];
  }
  return null;
}

const viewerId = getViewerId();

function isSameAccount() {
  return Boolean(viewerId && getViewerId() === viewerId);
}

function getInstagramHeaders() {
  const headers = {
    "X-Requested-With": "XMLHttpRequest",
    "X-Asbd-Id": "359341",
    "X-Ig-App-Id": String(
      getInstagramModule("IGWebAppId")?.appID || "936619743392459"
    ),
  };
  const csrfToken = getCookie("csrftoken");
  const claim = sessionStorage.getItem("www-claim-v2");
  const config = getInstagramModule("PolarisConfig");
  const rollout = typeof config?.get === "function" ? config.get("rollout_hash") : null;
  if (csrfToken) headers["X-Csrftoken"] = csrfToken;
  if (claim) headers["X-Ig-Www-Claim"] = claim;
  if (rollout) headers["X-Instagram-Ajax"] = rollout;
  headers["X-Ig-Max-Touch-Points"] = String(navigator.maxTouchPoints);
  return headers;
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
      "minuteLimit",
      {},
      "warning"
    );
    return false;
  } else if (attemptsLastHour >= 60) {
    showNotice(
      "hourLimit",
      {},
      "warning"
    );
    return false;
  }

  followUnfollowAttempts[actionType].push(now);
  persistRateLimitState();
  return true;
}

const handleActionButtonClick = async (event) => {
  const { id: userId, action } = event.target.dataset;
  const user = getActionUser(userId);
  if (actionRunning || listsLoading || !listsReady || !user || confirmResolver ||
      action !== getRelationshipState(user).action) return;
  const generation = viewGeneration;
  const wasRequested = user.requested_by_viewer;
  if (action === "unfollow") {
    const confirmed = await requestConfirmation(
      t(wasRequested ? "confirmCancelTitle" : "confirmTitle"),
      t(wasRequested ? "confirmCancelRequest" : "confirmBody", {
        username: user?.username || "",
        relationship: t(
          user?.follows_viewer ? "confirmMutual" : "confirmNonFollower"
        ),
      }),
      wasRequested ? "cancelRequest" : "unfollow"
    );
    if (!confirmed || generation !== viewGeneration) return;
  }
  if (lifecycle.signal.aborted || !isWithinLimit(action)) return;
  setActionRunning(true);
  dismissNotice();
  try {
    if (await changeRelationship(userId, action)) {
      renderCurrentUsers();
      const noticeKey = action === "follow"
        ? user.requested_by_viewer ? "requestedNotice" : "followedNotice"
        : wasRequested ? "canceledRequestNotice" : "unfollowedNotice";
      showNotice(noticeKey, { username: user.username }, "success", action === "unfollow");
    }
  } finally {
    setActionRunning(false);
  }
};

function requestConfirmation(titleText, bodyText, action = "unfollow", users = []) {
  if (confirmResolver) confirmResolver(false);
  confirmPreviousFocus = document.activeElement;
  confirmTitle.textContent = titleText;
  confirmBody.textContent = bodyText;
  confirmAccounts.replaceChildren(...users.map((user) => {
    const item = document.createElement("li");
    item.textContent = `@${user.username}`;
    return item;
  }));
  confirmAccounts.hidden = users.length === 0;
  acceptConfirmButton.removeAttribute("data-i18n");
  acceptConfirmButton.textContent = t(action === "unfollow" ? "confirmUnfollow" : action);
  acceptConfirmButton.classList.toggle("danger-button", action !== "follow");
  acceptConfirmButton.classList.toggle("text-button", action === "follow");
  for (const sibling of confirmDialog.parentElement.children) {
    if (sibling !== confirmDialog) sibling.inert = true;
  }
  confirmDialog.hidden = false;
  acceptConfirmButton.focus({ preventScroll: true });
  return new Promise((resolve) => {
    confirmResolver = resolve;
  });
}

function resolveConfirmation(value) {
  confirmDialog.hidden = true;
  for (const sibling of confirmDialog.parentElement.children) sibling.inert = false;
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

function getInstagramErrorKey(status, data) {
  const reason = [data?.error_type, data?.message, data?.feedback_message].join(" ");
  if (status === 401 || data?.require_login || /login_required/i.test(reason)) {
    return "loginRequired";
  }
  if (data?.checkpoint_required || data?.challenge_required ||
      /checkpoint_required|challenge_required/i.test(reason)) {
    return "instagramVerificationRequired";
  }
  if (status === 429) return "instagramRateLimited";
  if (status === 403 || data?.feedback_required || data?.spam || /feedback_required/i.test(reason)) {
    return "instagramBlocked";
  }
  return "actionFailed";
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

async function verifyFriendshipAction(userId, action) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    if (attempt) await new Promise((resolve) => setTimeout(resolve, 500));
    if (!isSameAccount() || lifecycle.signal.aborted) return null;
    const response = await fetch(
      `/api/v1/friendships/show/${userId}/`,
      {
        credentials: "same-origin",
        cache: "no-store",
        headers: getInstagramHeaders(),
        signal: AbortSignal.any([lifecycle.signal, AbortSignal.timeout(5000)]),
      }
    );
    diagnostics.lastEndpoint = "friendship verification";
    diagnostics.lastStatus = response.status;
    if (!response.ok) return null;
    const data = await response.json().catch(() => null);
    if (responseMatchesFriendshipAction(data, action)) return data;
    if (!core.getFriendshipStatus(data)) return null;
  }
  return null;
}

async function performFriendshipAction(userId, action) {
  if (!isSameAccount()) throw new Error("loginRequired");
  const operation = action === "follow" ? "create" : "destroy";
  const body = { ...getInstagramNavigationContext(), user_id: userId };
  if (action === "follow") body.include_follow_friction_check = true;

  diagnostics.lastEndpoint = operation + " friendship action";
  diagnostics.lastStatus = null;
  const instapi = getInstagramModule("PolarisInstapi");
  let data;
  let response = null;
  try {
    if (typeof instapi?.apiPost === "function") {
      const result = await instapi.apiPost(
        `/api/v1/friendships/${operation}/{target_user_id}/`,
        { body, path: { target_user_id: userId } }
      );
      data = result?.data ?? result;
      diagnostics.lastStatus = result?.status ?? 200;
    } else {
      response = await fetch(`/api/v1/friendships/${operation}/${userId}/`, {
        method: "POST",
        headers: {
          ...getInstagramHeaders(),
          "Content-Type": "application/x-www-form-urlencoded",
        },
        credentials: "same-origin",
        body: new URLSearchParams(body),
        signal: AbortSignal.any([lifecycle.signal, AbortSignal.timeout(15000)]),
      });
      diagnostics.lastStatus = response.status;
      data = await response.json().catch(() => null);
    }
  } catch (error) {
    if (lifecycle.signal.aborted) throw error;
    if (error?.response) {
      data = error.response.data;
      const status = error.response.status;
      diagnostics.lastStatus = Number.isInteger(status) ? status : null;
      if (data || Number.isInteger(status)) {
        throw new Error(getInstagramErrorKey(status, data));
      }
    }
  }

  if ((response && !response.ok) || (data?.status && data.status !== "ok") ||
      data?.feedback_required || data?.checkpoint_required || data?.require_login) {
    throw new Error(getInstagramErrorKey(response?.status ?? diagnostics.lastStatus, data));
  }

  if (isSameAccount() && responseMatchesFriendshipAction(data, action)) {
    return core.getFriendshipStatus(data);
  }
  // An uncertain outcome is checked with reads only.
  const verified = await verifyFriendshipAction(userId, action).catch(() => null);
  if (verified && isSameAccount()) return core.getFriendshipStatus(verified);
  throw new Error(isSameAccount() ? "relationshipUnchanged" : "loginRequired");
}

function setActionRunning(running) {
  actionRunning = running;
  if (running) lookupRequest?.abort();
  setLoading(listsLoading);
  overlay.querySelectorAll(".language-button").forEach((button) => {
    button.disabled = running;
  });
  userList.querySelectorAll(".user-select").forEach((checkbox) => {
    checkbox.disabled = running;
  });
}

function getActionUser(userId) {
  return (currentFilter === "unfollowed" ? recentlyUnfollowed : loadedUsers).get(userId);
}

async function changeRelationship(userId, action) {
  const user = getActionUser(userId);
  if (!user || !listsReady || lifecycle.signal.aborted ||
      getRelationshipState(user).action !== action) return false;
  const button = userList.querySelector(`.action-button[data-id="${userId}"]`);
  if (button) {
    button.dataset.state = "loading";
    button.textContent = t(action === "follow" ? "followingLoading"
      : user.requested_by_viewer ? "cancellingLoading" : "unfollowingLoading");
  }
  try {
    const status = await performFriendshipAction(userId, action);
    if (lifecycle.signal.aborted || !isSameAccount()) return false;
    const isFollowing = status.following === true;
    const isRequested = status.outgoing_request === true;
    const following = connectionCache.Following;
    const follower = connectionCache.Followers?.get(userId);
    for (const entry of new Set([user, following?.get(userId), follower])) {
      if (!entry) continue;
      entry.followed_by_viewer = isFollowing;
      entry.requested_by_viewer = isRequested;
    }
    if (isFollowing || isRequested) {
      recentlyUnfollowed.delete(userId);
      if (following && !following.has(userId)) {
        let newestOrder = 0;
        for (const entry of following.values()) {
          newestOrder = Math.min(newestOrder, entry._connection_order);
        }
        following.set(userId, { ...user, _connection_order: newestOrder - 1 });
      }
      if (caller === "Following" && following?.has(userId)) {
        loadedUsers.set(userId, following.get(userId));
      }
    } else {
      recentlyUnfollowed.set(userId, { ...user });
      following?.delete(userId);
      if (caller === "Following") loadedUsers.delete(userId);
    }
    selectedUserIds.delete(userId);
    updateBatchBar();
    updateFilterCounts();
    return true;
  } catch (error) {
    if (!lifecycle.signal.aborted) {
      diagnostics.lastError = error?.message || String(error);
      showNotice(Object.hasOwn(translations.en, error?.message) ? error.message : "actionFailed");
    }
    return false;
  } finally {
    if (button) {
      delete button.dataset.state;
      button.textContent = t(
        currentFilter === "unfollowed" ? "followAgain" : getRelationshipState(user).labelKey
      );
    }
  }
}

document.querySelectorAll(".filter[data-filter]").forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

document.getElementById("refreshButton").addEventListener("click", async () => {
  if (!caller || listsLoading || actionRunning) return;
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
  batchBar.hidden = count === 0 && !batchRunning;
  selectionSummary.textContent = t("selectedCount", { count });
  const first = getActionUser(selectedUserIds.values().next().value);
  const action = first && core.getBatchAction(caller, currentFilter, first);
  batchActionButton.hidden = !action;
  batchActionButton.textContent = t(action === "follow" ? "followSelected" : "unfollowSelected");
  batchActionButton.classList.toggle("danger-button", action === "unfollow");
}

function clearSelection() {
  selectedUserIds.clear();
  userList
    .querySelectorAll(".user-select")
    .forEach((checkbox) => (checkbox.checked = false));
  updateBatchBar();
}
document.getElementById("clearSelectionButton").addEventListener("click", clearSelection);

selectVisibleButton.addEventListener("click", () => {
  visibleUserIds.forEach((id) => selectedUserIds.add(id));
  renderCurrentUsers();
});

showUnfollowedButton.addEventListener("click", () => {
  if (actionRunning || listsLoading || !recentlyUnfollowed.size) return;
  dismissNotice();
  if (caller !== "Following") {
    openList("Following", "unfollowed");
    return;
  }
  searchInput.value = "";
  setFilter("unfollowed");
});

let batchRunning = false;
batchActionButton.addEventListener("click", async () => {
    if (listsLoading || !listsReady || actionRunning || confirmResolver) return;
    const generation = viewGeneration;
    const filter = currentFilter;
    const query = searchInput.value;
    const users = [...selectedUserIds].map(getActionUser).filter(Boolean);
    if (!users.length) return;
    const action = core.getBatchAction(caller, filter, users[0]);
    if (!action || users.some((user) => core.getBatchAction(caller, filter, user) !== action)) return;
    const confirmed = await requestConfirmation(
      t(action === "follow" ? "batchFollowTitle" : "confirmBatchTitle"),
      t("confirmBatchBody", { count: users.length }),
      action,
      users
    );
    if (!confirmed || generation !== viewGeneration || filter !== currentFilter ||
        query !== searchInput.value || lifecycle.signal.aborted) return;

    batchCancelled = false;
    batchRunning = true;
    setActionRunning(true);
    const stopButton = document.getElementById("stopBatchButton");
    stopButton.hidden = false;
    let success = 0;
    let failed = 0;
    let stoppedByLimit = false;
    for (let index = 0; index < users.length; index += 1) {
      if (batchCancelled) break;
      if (!isWithinLimit(action)) {
        stoppedByLimit = true;
        break;
      }
      showNotice(
        "batchProgress",
        { current: index + 1, total: users.length },
        "warning"
      );
      if (await changeRelationship(users[index].id, action)) {
        success += 1;
        renderCurrentUsers();
      } else {
        failed += 1;
        break;
      }
      if (index < users.length - 1) {
        await new Promise((resolve) => setTimeout(resolve, 1500));
      }
    }
    stopButton.hidden = true;
    batchRunning = false;
    setActionRunning(false);
    if (lifecycle.signal.aborted) return;
    renderCurrentUsers();
    const reviewUnfollowed = action === "unfollow" && success > 0;
    if (failed) {
      const reasonKey = notice.dataset.tone === "error" ? activeNotice?.key : "actionFailed";
      showNotice("batchFailed", { success, reasonKey }, "error", reviewUnfollowed);
      return;
    }
    showNotice(
      stoppedByLimit ? "batchLimitStopped" : batchCancelled ? "batchStopped" : "batchComplete",
      { success, remaining: selectedUserIds.size },
      batchCancelled || stoppedByLimit ? "warning" : "success",
      reviewUnfollowed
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
      version: "1.2.2",
      locale: currentLocale,
      view: caller || "home",
      filter: currentFilter,
      counts,
      lastEndpoint: diagnostics.lastEndpoint,
      lastStatus: diagnostics.lastStatus,
      lastFailure: Boolean(diagnostics.lastError),
      generatedAt: new Date().toISOString(),
    };
    try {
      await navigator.clipboard.writeText(JSON.stringify(report, null, 2));
      showNotice("diagnosticsCopied", {}, "success");
    } catch {
      showNotice("diagnosticsCopyFailed");
    }
  });

setLocale(getPreferredLocale(), false);
document
  .getElementById("findNonFollowersButton")
  .focus({ preventScroll: true });
})();
