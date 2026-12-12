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
