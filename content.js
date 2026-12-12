(() => {
  const ID = "ninety-ify-style";
  const CSS = `
html,body{background:#c0c0c0!important;color:#000!important}
body *:not(img):not(video):not(canvas):not(svg):not(svg *):not(picture):not(iframe):not(option){
  background-color:transparent!important;background-image:none!important;color:#000!important;
  border-radius:0!important;box-shadow:none!important;text-shadow:none!important;
  backdrop-filter:none!important;filter:none!important;transition:none!important}
body *:not(i):not(code):not(pre):not(kbd):not(samp):not(svg *):not([class*="icon" i]):not([class*="fa-" i]):not([class*="material" i]):not([class*="glyph" i]):not([class*="symbol" i]):not([class*="emoji" i]){
  font-family:"Times New Roman",Times,serif!important}
body{font-size:16px!important;line-height:1.35!important}
code,pre,kbd,samp{font-family:"Courier New",monospace!important}
h1,h2,h3,h4,h5,h6{font-weight:bold!important;letter-spacing:0!important}
a:link,a:link *{color:#0000ee!important;text-decoration:underline!important}
a:visited,a:visited *{color:#551a8b!important}
a:active,a:active *{color:#ff0000!important}
body button,body input[type=button],body input[type=submit],body input[type=reset],body select,body [role=button]{
  background-color:#c0c0c0!important;background-image:none!important;color:#000!important;
  border:2px outset #fff!important;font:13px Arial,Helvetica,sans-serif!important;
  padding:2px 8px!important;cursor:pointer}
button:active,input[type=button]:active,input[type=submit]:active,[role=button]:active{border-style:inset!important}
input:not([type=button]):not([type=submit]):not([type=reset]):not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=image]):not([type=file]),textarea{
  background-color:#fff!important;color:#000!important;border:2px inset #808080!important;
  font:13px "Courier New",monospace!important;padding:2px!important}
hr{border:2px groove #808080!important;background:none!important;height:auto!important}
td,th{border:1px solid #808080!important}
::selection{background:#000080!important;color:#fff!important}
::-webkit-scrollbar{width:16px;height:16px;background:#dfdfdf}
::-webkit-scrollbar-thumb{background:#c0c0c0;border:2px outset #fff}
::-webkit-scrollbar-button{background:#c0c0c0;border:2px outset #fff;width:16px;height:16px}
`;
  const on = () => {
    if (document.getElementById(ID)) return;
    const s = document.createElement("style");
    s.id = ID;
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  };
  const off = () => document.getElementById(ID)?.remove();
  chrome.storage.local.get("off").then(r => (r.off ? off() : on()));
  chrome.storage.onChanged.addListener(c => {
    if (c.off) (c.off.newValue ? off() : on());
  });
})();
