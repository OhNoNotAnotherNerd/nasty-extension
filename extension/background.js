chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({ id: "shot", title: chrome.i18n.getMessage("menu"), contexts: ["all"] });
  try {
    chrome.contextMenus.create({ id: "reopen", title: chrome.i18n.getMessage("reopen"), contexts: ["tab"] });
  } catch {
    // Das Tab-Menü ist erst ab Chrome 150 für Erweiterungen offen
  }
});

async function start(tab) {
  try {
    await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ["picker.js"] });
  } catch {
    // Auf Fehlerseiten, Chrome-eigenen Seiten und im Web Store darf nichts eingeblendet werden
    await snapshot(tab).catch(() => chrome.action.setBadgeText({ text: "X", tabId: tab.id }).catch(() => {}));
  }
}

// Fotografieren darf man sie aber: Bild machen und in einem eigenen Tab daneben auswählen lassen
const snaps = new Map();
async function snapshot(tab) {
  if (tab.url?.startsWith(chrome.runtime.getURL(""))) return;
  const key = crypto.randomUUID();
  snaps.set(key, { url: await capture(tab), title: tab.title, from: tab.id });
  try {
    await chrome.tabs.create({ url: `shot.html#${key}`, index: tab.index + 1, openerTabId: tab.id, windowId: tab.windowId });
  } catch (e) {
    snaps.delete(key);
    throw e;
  }
}
chrome.contextMenus.onClicked.addListener((info, tab) => {
  // Ohne Angabe holt Chrome das zuletzt Geschlossene zurück; gibt es nichts, passiert nichts
  if (info.menuItemId === "reopen") chrome.sessions.restore().catch(() => {});
  else start(tab);
});
chrome.action.onClicked.addListener(start);

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let last = 0;

// Chrome erlaubt höchstens zwei Aufnahmen pro Sekunde
async function capture(tab) {
  const active = async () => {
    if (!(await chrome.tabs.get(tab.id)).active) throw new Error("tab switched");
  };
  for (let i = 0; ; i++) {
    const pause = last + 520 - Date.now();
    if (pause > 0) await wait(pause);
    await active();
    last = Date.now();
    try {
      const url = await chrome.tabs.captureVisibleTab(tab.windowId, { format: "png" });
      await active();
      return url;
    } catch (e) {
      if (i >= 3 || !/quota|MAX_CAPTURE/i.test(String(e))) throw e;
      await wait(600);
    }
  }
}

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (!sender.tab) return;
  if (msg.type === "snapshot") {
    reply(snaps.get(msg.key));
    snaps.delete(msg.key);
    return;
  }
  const job =
    msg.type === "capture" ? capture(sender.tab)
    : msg.type === "download" ? chrome.downloads.download({ url: msg.url, filename: msg.filename, saveAs: false })
    : null;
  if (!job) return;
  job.then((value) => reply({ ok: true, value }), (e) => reply({ ok: false, error: String(e) }));
  return true;
});
