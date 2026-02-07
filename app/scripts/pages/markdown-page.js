import { loadMarkdownByPath } from '@scripts/data/loader.js';
import { renderMarkdown } from '@scripts/data/markdown.js';

export async function hydrateMarkdown(container) {
  if (!container) return;
  const path = container.dataset.md;
  if (!path) return;
  const raw = await loadMarkdownByPath(path);
  container.innerHTML = renderMarkdown(raw);
}
