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

// ---- effects.yaml: a tiny YAML reader (nested keys, `key: value`, `{a: 1, b: 2}`, # comments) ----
const scalar = v => {
  if (v[0] === "{" && v.endsWith("}")) {
    const o = {};
    v.slice(1, -1).split(",").forEach(p => { const [k, ...r] = p.split(":"); if (k.trim()) o[k.trim()] = scalar(r.join(":").trim()); });
    return o;
  }
  if (/^(on|true|yes)$/i.test(v)) return true;
  if (/^(off|false|no)$/i.test(v)) return false;
  if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
  return v.replace(/^["']|["']$/g, "");
};
const parseYaml = text => {
  const root = {}, stack = [{ indent: -1, obj: root }];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/(^|\s)#.*$/, "");
    if (!line.trim()) continue;
    const indent = line.match(/^ */)[0].length;
    const m = line.trim().match(/^([^:]+):\s*(.*)$/);
    if (!m) continue;
    while (stack.length > 1 && indent <= stack[stack.length - 1].indent) stack.pop();
    const parent = stack[stack.length - 1].obj, key = m[1].trim(), val = m[2].trim();
    if (val === "") { parent[key] = {}; stack.push({ indent, obj: parent[key] }); }
    else parent[key] = scalar(val);
  }
  return root;
};
let cfgPromise = null;
const loadConfig = () => cfgPromise || (cfgPromise = fetch(chrome.runtime.getURL("effects.yaml"))
  .then(r => r.text()).then(parseYaml).catch(() => null));

chrome.runtime.onMessage.addListener((m, _sender, reply) => {
  if (!m) return;
  if (m.type === "config") {
    loadConfig().then(reply);
    return true;
  }
  // Keeps the random picks per domain until the browser closes.
  // First page on a domain stores its picks; every other page on that domain gets the same ones.
  if (m.type === "picks" && typeof m.domain === "string" && Array.isArray(m.picks)) {
    (async () => {
      const key = "picks:" + m.domain;
      const got = (await chrome.storage.session.get(key))[key];
      if (Array.isArray(got) && got.length) return reply(got);
      await chrome.storage.session.set({ [key]: m.picks });
      reply(m.picks);
    })().catch(() => reply(null));
    return true;
  }
});
