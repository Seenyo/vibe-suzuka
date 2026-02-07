import { hydrateMarkdown } from './markdown-page.js';

document.querySelectorAll('[data-markdown]').forEach((container) => {
  hydrateMarkdown(container);
});
