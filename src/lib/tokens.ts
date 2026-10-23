import { site, wikiHref } from '../site.config';

// Content files never type the network's name or links; they use these tokens instead
// (see content/README.md). fillTokens() swaps them for the values in site.config.ts.
const tokens: Record<string, string> = {
  '%NETWORK_NAME%': site.name,
  '%DISCORD_URL%': site.links.discord,
  '%CORESCOPE_URL%': site.links.coreScope,
  '%WIKI_URL%': wikiHref,
};

const pattern = new RegExp(Object.keys(tokens).join('|'), 'g');

export function fillTokens(text: string): string {
  return text.replace(pattern, (token) => tokens[token]);
}
