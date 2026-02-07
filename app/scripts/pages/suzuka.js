import { animate, svg, stagger } from 'animejs';
import opentype from 'opentype.js';
import { hydrateMarkdown } from './markdown-page.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

hydrateMarkdown(document.querySelector('[data-markdown]'));

const svgEl = document.querySelector('.suzuka-svg');
const outlineGroup = svgEl?.querySelector('.suzuka-outline-group');

async function buildSuzukaGlyph() {
  if (!svgEl || !outlineGroup) return;

  const fontUrl = new URL('../../assets/fonts/ZenOldMincho-Regular.ttf', import.meta.url).href;
  const buffer = await fetch(fontUrl).then((res) => res.arrayBuffer());
  const font = opentype.parse(buffer);

  const viewBox = svgEl.viewBox.baseVal;
  const targetHeight = viewBox.height * 0.6;
  const paths = font.getPaths('鈴鹿', 0, 0, targetHeight, { kerning: true });

  let x1 = Infinity;
  let y1 = Infinity;
  let x2 = -Infinity;
  let y2 = -Infinity;

  paths.forEach((path) => {
    const box = path.getBoundingBox();
    x1 = Math.min(x1, box.x1);
    y1 = Math.min(y1, box.y1);
    x2 = Math.max(x2, box.x2);
    y2 = Math.max(y2, box.y2);
  });

  const width = x2 - x1;
  const height = y2 - y1;
  const offsetX = (viewBox.width - width) / 2 - x1;
  const offsetY = (viewBox.height - height) / 2 - y1 + 6;
  const transform = `translate(${offsetX.toFixed(2)} ${offsetY.toFixed(2)})`;

  outlineGroup.innerHTML = '';

  paths.forEach((path) => {
    const d = path.toPathData(2);
    const linePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    linePath.setAttribute('d', d);
    linePath.setAttribute('transform', transform);
    linePath.classList.add('suzuka-outline', 'line');
    outlineGroup.appendChild(linePath);
  });
}

buildSuzukaGlyph().then(() => {
  if (!prefersReducedMotion) {
    animate(svg.createDrawable('.line'), {
      draw: ['0 0', '0 1', '1 1'],
      ease: 'inOutQuad',
      duration: 7200,
      delay: stagger(220),
      loop: true
    });
  }
});
