import { animate, createTimeline, stagger, utils } from 'animejs';

document.documentElement.classList.add('heroes-js');

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// Pause looping heroes when scrolled off-screen (battery + CPU)
function whenVisible(el, onEnter, onLeave) {
  if (!el) return onEnter();
  new IntersectionObserver(([e]) => e.isIntersecting ? onEnter() : onLeave())
    .observe(el);
}

// ─────────────────────────────────────────────────────────
// 1. APPEAL — Speedometer
// ─────────────────────────────────────────────────────────
function appeal() {
  const arc = $('.speedo-arc');
  const needle = $('.speedo-needle');
  const num = $('.speedo-value');
  if (!arc) return;

  // semicircle arc: circumference of half-circle r=80
  const len = Math.PI * 80;
  arc.style.strokeDasharray = len;
  arc.style.strokeDashoffset = len;

  if (reduced) {
    arc.style.strokeDashoffset = 0;
    needle.style.transform = 'rotate(90deg)';
    num.textContent = '350';
    return;
  }

  const state = { v: 0 };
  animate(state, {
    v: 350,
    duration: 2400,
    ease: 'outExpo',
    onUpdate: () => { num.textContent = Math.round(state.v); },
  });
  animate(arc, { strokeDashoffset: 0, duration: 2400, ease: 'outExpo' });
  animate(needle, {
    rotate: [-90, 96, 90],
    duration: 2600,
    ease: 'outBack(1.4)',
  });
}

// ─────────────────────────────────────────────────────────
// 2. HISTORY — Year odometer  1950 → 2026
// ─────────────────────────────────────────────────────────
function history() {
  const reels = $$('.odo-reel');
  if (!reels.length) return;

  const start = [1, 9, 5, 0];
  const end   = [2, 0, 2, 6];

  reels.forEach((reel, i) => {
    // Build a strip: start digit, then count up through wrap-around to end digit
    const from = start[i];
    const to = end[i];
    const steps = (to - from + 10) % 10 || 10; // at least one full spin if same
    const strip = [];
    for (let s = 0; s <= steps; s++) strip.push((from + s) % 10);
    reel.innerHTML = strip.map(d => `<span class="odo-digit">${d}</span>`).join('');

    const h = reel.firstElementChild.offsetHeight;
    const travel = -(strip.length - 1) * h;

    if (reduced) {
      reel.style.transform = `translateY(${travel}px)`;
      return;
    }
    animate(reel, {
      translateY: [0, travel],
      duration: 1800 + i * 200,
      delay: i * 150,
      ease: 'outBack(1.2)',
    });
  });
}

// ─────────────────────────────────────────────────────────
// 3. RULES — Flag fan
// ─────────────────────────────────────────────────────────
function rules() {
  const flags = $$('.flag');
  if (!flags.length) return;

  const angles = [-44, -22, 0, 22, 44];

  if (reduced) {
    flags.forEach((f, i) => { f.style.transform = `rotate(${angles[i]}deg)`; });
    return;
  }
  flags.forEach((f, i) => {
    animate(f, {
      rotate: [0, angles[i]],
      translateY: [20, 0],
      opacity: [0, 1],
      duration: 900,
      delay: 200 + i * 120,
      ease: 'outBack(1.6)',
    });
  });
}

// ─────────────────────────────────────────────────────────
// 4. REGULATIONS-2026 — Power split ring (ICE ⇄ Electric, 85/15 → 50/50)
// ─────────────────────────────────────────────────────────
function regulations() {
  const ring = $('.power-ring');
  const arcs = $$('.power-arc');
  const ice = $('[data-power-ice]');
  const elec = $('[data-power-elec]');
  const caption = $('.power-caption');
  if (!ring) return;

  // semicircle length: π × r = π × 85
  const len = Math.PI * 85;
  arcs.forEach(a => {
    a.style.strokeDasharray = len;
    a.style.strokeDashoffset = len;
  });

  if (reduced) {
    ring.style.opacity = 1;
    ring.style.transform = 'rotate(0deg)';
    arcs.forEach(a => { a.style.strokeDashoffset = 0; });
    ice.textContent = '50';
    elec.textContent = '50';
    caption.style.opacity = 1;
    return;
  }

  // ring: fade + settle rotation
  animate(ring, {
    opacity: [0, 1],
    rotate: [-12, 0],
    duration: 1600,
    ease: 'outQuart',
  });

  // arcs: both draw from top, meeting at bottom
  animate(arcs, {
    strokeDashoffset: 0,
    duration: 2000,
    delay: 300,
    ease: 'inOutQuart',
  });

  // counters: race from old era (85/15) to new equilibrium (50/50)
  const state = { ice: 85, elec: 15 };
  animate(state, {
    ice: 50,
    elec: 50,
    duration: 2200,
    delay: 500,
    ease: 'outExpo',
    onUpdate: () => {
      ice.textContent = Math.round(state.ice);
      elec.textContent = Math.round(state.elec);
    },
  });

  animate(caption, {
    opacity: [0, 1],
    translateY: [8, 0],
    duration: 800,
    delay: 2000,
    ease: 'outQuad',
  });
}

// ─────────────────────────────────────────────────────────
// 5. STRATEGY — Tire compound drop
// ─────────────────────────────────────────────────────────
function strategy() {
  const tires = $$('.tire');
  if (!tires.length) return;

  if (reduced) {
    tires.forEach(t => { t.style.opacity = 1; t.style.transform = 'translateY(0)'; });
    return;
  }
  animate(tires, {
    translateY: [-180, 0],
    opacity: [0, 1],
    duration: 1100,
    delay: stagger(140),
    ease: 'outBounce',
    onComplete: () => {
      animate(tires, {
        scale: [1, 1.12, 1],
        duration: 500,
        delay: stagger(100),
        ease: 'inOutQuad',
      });
    },
  });
}

// ─────────────────────────────────────────────────────────
// 6. OPERATIONS — Start light sequence
// ─────────────────────────────────────────────────────────
function operations() {
  const cols = $$('.light-col');
  if (!cols.length) return;

  const lights = cols.map(c => $$('.light', c));

  if (reduced) {
    lights.flat().forEach(l => l.classList.add('is-on'));
    return;
  }

  const tl = createTimeline({ loop: true, autoplay: false });
  // illuminate columns one by one
  cols.forEach((_, i) => {
    tl.call(() => lights[i].forEach(l => l.classList.add('is-on')), i * 900);
  });
  // hold with all on
  tl.call(() => {}, cols.length * 900 + 900);
  // lights out
  tl.call(() => lights.flat().forEach(l => l.classList.remove('is-on')), cols.length * 900 + 900);
  // pause before loop
  tl.call(() => {}, cols.length * 900 + 3400);

  whenVisible($('.page-hero-block'), () => tl.play(), () => tl.pause());
}

// ─────────────────────────────────────────────────────────
// 7. TIMING — Live sector tower
// ─────────────────────────────────────────────────────────
function timing() {
  const rows = $$('.tower-row');
  if (!rows.length) return;

  const sectorColors = ['sector-p', 'sector-g', 'sector-y'];
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  if (reduced) return; // static state is fine

  function tick() {
    rows.forEach((row, ri) => {
      setTimeout(() => {
        // flicker one random sector
        const sectors = $$('.tower-sector', row);
        const s = pick(sectors);
        s.className = 'tower-sector ' + pick(sectorColors);
        // nudge the ms digits
        const ms = $('.tower-ms', row);
        if (ms) {
          const state = { v: parseInt(ms.textContent, 10) };
          animate(state, {
            v: utils.random(100, 999),
            duration: 400,
            ease: 'outQuad',
            onUpdate: () => { ms.textContent = String(Math.round(state.v)).padStart(3, '0'); },
          });
        }
      }, ri * 180);
    });
  }
  let timer = null;
  whenVisible($('.page-hero-block'),
    () => { if (!timer) { tick(); timer = setInterval(tick, 2200); } },
    () => { clearInterval(timer); timer = null; }
  );
}

// ─────────────────────────────────────────────────────────
// 8. TRIVIA — Slot machine
// ─────────────────────────────────────────────────────────
function trivia() {
  const reels = $$('.slot-reel');
  if (!reels.length) return;

  const pools = [
    ['5G', '350', '22台', '0.01秒', '11チーム', '1000馬力', '2.0秒', '53周'],
    ['km/h', 'の横G', 'ピット', '差', '参戦', '出力', '停止', 'レース'],
    ['世界最速', '肉体限界', '勝負所', '写真判定', '新規参入', 'パワー', '神業', '鈴鹿'],
  ];

  reels.forEach((reel, i) => {
    const items = pools[i % pools.length];
    const target = Math.floor(Math.random() * items.length);
    // strip: 3 full cycles + land on target (spins feel long)
    const strip = [...items, ...items, ...items, ...items.slice(0, target + 1)];
    reel.innerHTML = strip.map(t => `<span class="slot-item">${t}</span>`).join('');

    const h = reel.firstElementChild.offsetHeight;
    const travel = -(strip.length - 1) * h;

    if (reduced) {
      reel.style.transform = `translateY(${travel}px)`;
      return;
    }
    animate(reel, {
      translateY: [0, travel],
      duration: 2200 + i * 500,
      delay: i * 200,
      ease: 'outQuint',
    });
  });
}

// ─────────────────────────────────────────────────────────
// 9. TEAMS — Grid formation
// ─────────────────────────────────────────────────────────
function teams() {
  const bars = $$('.grid-bar');
  if (!bars.length) return;

  if (reduced) {
    bars.forEach(b => { b.style.opacity = 1; b.style.transform = 'translateX(0)'; });
    return;
  }
  animate(bars, {
    translateX: ['-110%', '0%'],
    opacity: [0, 1],
    duration: 700,
    delay: stagger(90),
    ease: 'outQuart',
  });
}

// ─────────────────────────────────────────────────────────
// Dispatch
// ─────────────────────────────────────────────────────────
const heroes = {
  appeal, history, rules,
  'regulations-2026': regulations,
  strategy, operations, timing, trivia, teams,
};

const page = document.body.dataset.page;
heroes[page]?.();
