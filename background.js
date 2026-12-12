const paint = off => {
  chrome.action.setBadgeText({ text: off ? "off" : "90s" });
  chrome.action.setBadgeBackgroundColor({ color: off ? "#808080" : "#000080" });
  chrome.action.setTitle({ title: off ? "Dial Up Surfer is OFF: click to turn on" : "Dial Up Surfer is ON: click to turn off" });
};
chrome.storage.local.get("off").then(r => paint(!!r.off));
chrome.runtime.onInstalled.addListener(() => paint(false));
chrome.action.onClicked.addListener(async () => {
  const { off } = await chrome.storage.local.get("off");
  await chrome.storage.local.set({ off: !off });
  paint(!off);
});

// Keeps the random kitsch picks per domain until the browser closes.
// First page on a domain stores its picks; every other page on that domain gets the same ones.
chrome.runtime.onMessage.addListener((m, _sender, reply) => {
  if (!m || m.type !== "picks" || typeof m.domain !== "string" || !Array.isArray(m.picks)) return;
  (async () => {
    const key = "picks:" + m.domain;
    const got = (await chrome.storage.session.get(key))[key];
    if (Array.isArray(got) && got.length) return reply(got);
    await chrome.storage.session.set({ [key]: m.picks });
    reply(m.picks);
  })().catch(() => reply(null));
  return true;
});
