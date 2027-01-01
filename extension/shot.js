// Zeigt das Foto einer Seite, auf der Erweiterungen nichts einblenden dürfen, und
// startet darauf die normale Auswahl. Danach geht es zurück zum alten Tab.
(async () => {
  const self = await chrome.tabs.getCurrent();
  const snap = await chrome.runtime.sendMessage({ type: "snapshot", key: location.hash.slice(1) });
  const end = async () => {
    if (snap) await chrome.tabs.update(snap.from, { active: true }).catch(() => {});
    chrome.tabs.remove(self.id);
  };
  // nach einem Neuladen ist das Foto weg
  if (!snap) return end();
  document.title = snap.title || "NASTY";
  const img = new Image();
  img.src = snap.url;
  await img.decode();
  document.body.append(img);
  window.focus();
  globalThis.nastySnap = { img, end };
  const script = document.createElement("script");
  script.src = "picker.js";
  document.body.append(script);
})();
