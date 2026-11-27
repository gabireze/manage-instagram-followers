chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!message?.mifStorage) return false;

  (async () => {
    if (message.action === "get") {
      const [localState, sessionState] = await Promise.all([
        chrome.storage.local.get("locale"),
        chrome.storage.session.get("rateLimits"),
      ]);
      sendResponse({
        locale: localState.locale,
        rateLimits: sessionState.rateLimits,
      });
      return;
    }

    if (message.action === "setLocale" && ["en", "pt"].includes(message.payload)) {
      await chrome.storage.local.set({ locale: message.payload });
      sendResponse({ ok: true });
      return;
    }

    if (message.action === "setRateLimits") {
      const sanitized = {
        follow: Array.isArray(message.payload?.follow)
          ? message.payload.follow.filter(Number.isFinite)
          : [],
        unfollow: Array.isArray(message.payload?.unfollow)
          ? message.payload.unfollow.filter(Number.isFinite)
          : [],
      };
      await chrome.storage.session.set({ rateLimits: sanitized });
      sendResponse({ ok: true });
    }
  })().catch((error) => sendResponse({ error: error.message }));

  return true;
});

chrome.action.onClicked.addListener(async (activeTab) => {
  try {
    const targetTab = /^https:\/\/www\.instagram\.com\/(?!accounts\/)/.test(activeTab.url || "")
      ? activeTab
      : await chrome.tabs.create({ url: "https://www.instagram.com/" });
    await waitForTab(targetTab.id);
    await injectExtension(targetTab.id);
  } catch (error) {
    console.error("Could not open Manage Instagram Followers:", error);
  }
});

async function waitForTab(tabId) {
  return new Promise((resolve, reject) => {
    function finish(error) {
      clearTimeout(timeout);
      chrome.tabs.onUpdated.removeListener(onUpdated);
      chrome.tabs.onRemoved.removeListener(onRemoved);
      if (error) reject(error);
      else resolve();
    }
    const timeout = setTimeout(() => {
      finish(new Error("Instagram took too long to load."));
    }, 30000);

    function onUpdated(updatedTabId, changeInfo) {
      if (updatedTabId !== tabId || changeInfo.status !== "complete") return;
      finish();
    }

    function onRemoved(removedTabId) {
      if (removedTabId === tabId) finish(new Error("Instagram tab closed."));
    }

    chrome.tabs.onUpdated.addListener(onUpdated);
    chrome.tabs.onRemoved.addListener(onRemoved);
    chrome.tabs.get(tabId).then((tab) => {
      if (tab.status === "complete") finish();
    }, finish);
  });
}

async function injectExtension(tabId) {
  await chrome.scripting.insertCSS({
    files: ["tokens.css", "style.css"],
    target: { tabId },
  });
  await chrome.scripting.executeScript({
    target: { tabId },
    files: ["html.js"],
  });
  await chrome.scripting.executeScript({
    target: { tabId },
    world: "MAIN",
    files: ["core.js", "script.js"],
  });
}
