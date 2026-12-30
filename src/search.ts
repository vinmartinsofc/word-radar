const MAX_MATCHES = 500;

// Lowercases and strips accents, remembering where each folded character came from.
export function fold(text: string) {
  let folded = "";
  const starts: number[] = [];
  const ends: number[] = [];
  let offset = 0;
  for (const char of text) {
    const plain = char.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
    if (!plain && ends.length) ends[ends.length - 1] = offset + char.length;
    for (let i = 0; i < plain.length; i++) {
      starts.push(offset);
      ends.push(offset + char.length);
    }
    folded += plain;
    offset += char.length;
  }
  return { folded, starts, ends };
}

export function findMatches(root: Node, term: string, isVisible: (element: Element) => boolean): Range[] {
  const needle = fold(term.trim()).folded;
  const matches: Range[] = [];
  if (!needle) return matches;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent || parent.closest("script,style,noscript,textarea") || !isVisible(parent)) continue;
    const { folded, starts, ends } = fold((node as Text).data);
    for (let at = folded.indexOf(needle); at !== -1; at = folded.indexOf(needle, at + needle.length)) {
      const range = document.createRange();
      range.setStart(node, starts[at]!);
      range.setEnd(node, ends[at + needle.length - 1]!);
      if (matches.push(range) === MAX_MATCHES) return matches;
    }
  }
  return matches;
}
