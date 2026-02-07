const markdownFiles = import.meta.glob('../../../src/data/**/*.md', { query: '?raw', import: 'default' });
const jsonFiles = import.meta.glob('../../../src/data/**/*.json', { query: '?raw', import: 'default' });

const stripBom = (text) => text.replace(/^\uFEFF/, '');

export async function loadMarkdownByPath(pathSuffix) {
  const entry = Object.entries(markdownFiles).find(([path]) => path.endsWith(pathSuffix));
  if (!entry) {
    throw new Error(`Markdown not found: ${pathSuffix}`);
  }
  return entry[1]();
}

export async function loadJsonByPath(pathSuffix) {
  const entry = Object.entries(jsonFiles).find(([path]) => path.endsWith(pathSuffix));
  if (!entry) {
    throw new Error(`JSON not found: ${pathSuffix}`);
  }
  const raw = await entry[1]();
  return JSON.parse(stripBom(raw));
}

export async function loadAllJsonInDir(dirSuffix) {
  const entries = Object.entries(jsonFiles).filter(([path]) => path.includes(dirSuffix));
  const results = [];
  for (const [path, loader] of entries) {
    const raw = await loader();
    results.push({ path, data: JSON.parse(stripBom(raw)) });
  }
  return results;
}
