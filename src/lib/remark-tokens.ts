import { site } from '../site.config';
import { fillTokens } from './tokens';

type Node = {
  type?: string;
  value?: unknown;
  url?: unknown;
  title?: unknown;
  data?: { hProperties?: Record<string, string> };
  children?: Node[];
};

// Replaces %TOKENS% in Markdown text, raw HTML, link targets and link titles.
// Discord links open in a new tab (with a note for screen readers), like the ones in the page templates.
function walk(node: Node) {
  if (typeof node.value === 'string') node.value = fillTokens(node.value);
  if (typeof node.url === 'string') node.url = fillTokens(node.url);
  if (typeof node.title === 'string') node.title = fillTokens(node.title);
  node.children?.forEach(walk);
  if (node.type === 'link' && node.url === site.links.discord) {
    node.data = { ...node.data, hProperties: { target: '_blank', rel: 'noopener' } };
    node.children?.push({ type: 'html', value: '<span class="visually-hidden"> (opens in a new tab)</span>' });
  }
}

export default function remarkTokens() {
  return (tree: object) => walk(tree as Node);
}
