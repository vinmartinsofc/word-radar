import { drawMarks } from "./highlight";
import { createPanel, renderList } from "./panel";
import { findMatches } from "./search";

let ui: ReturnType<typeof createPanel> | null = null;
let matches: Range[] = [];
let current = -1;
let frame = 0;
let timer: number | undefined;
const observer = new MutationObserver(() => schedule(500));

const isVisible = (element: Element) =>
  element.getClientRects().length > 0 && element.checkVisibility({ visibilityProperty: true });

// Does not restart a pending timer, so constantly changing pages still get updated.
function schedule(delay: number) {
  timer ??= window.setTimeout(refresh, delay);
}

function refresh() {
  clearTimeout(timer);
  timer = undefined;
  if (!ui) return;
  const selected = matches[current];
  matches = findMatches(document.body, ui.input.value, isVisible);
  current = matches.findIndex(
    (range) => range.startContainer === selected?.startContainer && range.startOffset === selected.startOffset,
  );
  const scroll = ui.list.scrollTop;
  renderList(ui.list, matches, select);
  ui.list.scrollTop = scroll;
  showStatus();
}

function showStatus() {
  if (!ui) return;
  ui.list.children[current]?.classList.add("current");
  ui.status.textContent = current < 0 ? `${matches.length} match(es)` : `${current + 1} of ${matches.length}`;
}

// Centers the word itself, since its element can be much taller than the screen.
function scrollToMatch(range: Range) {
  const parent = range.startContainer.parentElement!;
  parent.scrollIntoView({ block: "center" });
  const offset = () => {
    const rect = range.getBoundingClientRect();
    return rect.top + rect.height / 2 - innerHeight / 2;
  };
  for (let el: Element | null = parent; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
    const scrollable = /auto|scroll/.test(getComputedStyle(el).overflowY) && el.scrollHeight > el.clientHeight;
    if (scrollable) el.scrollBy({ top: offset(), behavior: "instant" });
  }
  window.scrollBy({ top: offset(), behavior: "instant" });
}

function select(index: number) {
  if (!ui || !matches.length) return;
  ui.list.children[current]?.classList.remove("current");
  current = (index + matches.length) % matches.length;
  scrollToMatch(matches[current]!);
  ui.list.children[current]?.scrollIntoView({ block: "nearest" });
  ui.layer.replaceChildren(); // restarts the pulse animation
  showStatus();
}

function draw() {
  if (!ui) return;
  drawMarks(ui.layer, matches, current);
  frame = requestAnimationFrame(draw);
}

function open() {
  if (!document.body) return;
  if (ui) return ui.input.select();
  ui = createPanel();
  ui.input.oninput = () => {
    clearTimeout(timer);
    timer = undefined;
    schedule(200);
  };
  ui.panel.onkeydown = (event) => {
    event.stopPropagation();
    if (event.key === "Escape") close();
    if (event.key === "Enter" && event.target === ui?.input) {
      event.preventDefault();
      if (timer !== undefined) refresh();
      select(current < 0 && event.shiftKey ? -1 : current + (event.shiftKey ? -1 : 1));
    }
  };
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  ui.input.focus();
  draw();
}

function close() {
  observer.disconnect();
  clearTimeout(timer);
  timer = undefined;
  cancelAnimationFrame(frame);
  ui?.host.remove();
  ui = null;
  matches = [];
  current = -1;
}

window.addEventListener(
  "keydown",
  (event) => {
    if (event.ctrlKey && event.shiftKey && event.code === "KeyF") {
      event.preventDefault();
      open();
    } else if (event.key === "Escape" && ui) {
      close();
    }
  },
  true,
);
