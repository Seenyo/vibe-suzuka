import { animate, splitText, stagger } from 'animejs';
import { hydrateMarkdown } from './markdown-page.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

hydrateMarkdown(document.querySelector('[data-markdown]'));

if (!prefersReducedMotion) {
  const quote = document.querySelector('[data-split]');
  if (quote) {
    const split = splitText(quote, { chars: true, words: true });
    animate(split.chars, {
      opacity: [0, 1],
      translateY: [18, 0],
      duration: 900,
      delay: stagger(22),
      ease: 'outExpo'
    });
  }

  const meterFill = document.querySelector('[data-meter]');
  if (meterFill) {
    animate(meterFill, {
      scaleX: [0, 1],
      duration: 1800,
      delay: 400,
      ease: 'outExpo'
    });
  }

}
