const STYLE = `
  #panel{position:fixed;top:12px;right:12px;width:320px;max-height:80vh;display:flex;flex-direction:column;gap:8px;
    padding:12px;background:#14213d;color:#fff;font:14px system-ui,sans-serif;border:3px solid #ffe600;z-index:2147483647}
  input{font:inherit;padding:6px}
  #list{overflow:auto;min-height:0}
  #list button{display:block;width:100%;padding:6px;text-align:left;font:inherit;background:none;color:#fff;border:0;border-top:1px solid #456;cursor:pointer}
  #list button.current{background:#b0004f}
  b{color:#ffe600}
  .mark{position:fixed;pointer-events:none;background:rgba(255,230,0,.5);outline:3px solid #ff006e;z-index:2147483646}
  .mark.current{background:rgba(255,0,110,.45);outline-width:6px;box-shadow:0 0 0 12px #ffe600,0 0 30px 18px #ff006e;animation:pulse .5s 4 alternate}
  @keyframes pulse{to{outline-offset:12px}}
  @media (prefers-reduced-motion:reduce){.mark.current{animation:none}}
`;

export function createPanel() {
  const host = document.createElement("div");
  const root = host.attachShadow({ mode: "open" });
  const add = <K extends keyof HTMLElementTagNameMap>(tag: K, parent: Node, id = "") => {
    const element = parent.appendChild(document.createElement(tag));
    if (id) element.id = id;
    return element;
  };
  add("style", root).textContent = STYLE;
  const layer = add("div", root);
  const panel = add("div", root, "panel");
  const input = add("input", panel);
  input.placeholder = "Find a word";
  const status = add("div", panel);
  const list = add("div", panel, "list");
  document.documentElement.append(host);
  return { host, layer, panel, input, status, list };
}

export function renderList(list: HTMLElement, matches: Range[], onSelect: (index: number) => void) {
  list.replaceChildren(
    ...matches.map((range, index) => {
      const text = (range.startContainer as Text).data;
      const item = document.createElement("button");
      const hit = document.createElement("b");
      hit.textContent = range.toString();
      item.append(
        `…${text.slice(Math.max(0, range.startOffset - 40), range.startOffset)}`,
        hit,
        `${text.slice(range.endOffset, range.endOffset + 40)}…`,
      );
      item.onclick = () => onSelect(index);
      return item;
    }),
  );
}
