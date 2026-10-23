import { fillTokens } from './tokens';

type Node = { value?: unknown; url?: unknown; title?: unknown; children?: Node[] };

// Replaces %TOKENS% in Markdown text, raw HTML, link targets and link titles.
function walk(node: Node) {
  if (typeof node.value === 'string') node.value = fillTokens(node.value);
  if (typeof node.url === 'string') node.url = fillTokens(node.url);
  if (typeof node.title === 'string') node.title = fillTokens(node.title);
  node.children?.forEach(walk);
}

export default function remarkTokens() {
  return (tree: object) => walk(tree as Node);
}
