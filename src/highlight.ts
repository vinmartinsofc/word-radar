// Draws boxes over the matches without touching the page text.
function isClipped(range: Range, rect: DOMRect) {
  for (let el = range.startContainer.parentElement; el && el !== document.body; el = el.parentElement) {
    if (getComputedStyle(el).overflow === "visible") continue;
    const box = el.getBoundingClientRect();
    if (rect.bottom <= box.top || rect.top >= box.bottom || rect.right <= box.left || rect.left >= box.right) return true;
  }
  return false;
}

export function drawMarks(layer: HTMLElement, matches: Range[], current: number) {
  let used = 0;
  matches.forEach((range, index) => {
    for (const rect of range.getClientRects()) {
      if (rect.bottom < 0 || rect.top > innerHeight || isClipped(range, rect)) continue;
      const mark = (layer.children[used++] ?? layer.appendChild(document.createElement("div"))) as HTMLElement;
      const name = index === current ? "mark current" : "mark";
      if (mark.className !== name) mark.className = name;
      Object.assign(mark.style, { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px` });
    }
  });
  while (layer.children.length > used) layer.lastElementChild!.remove();
}
