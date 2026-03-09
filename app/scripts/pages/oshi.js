import { animate, onScroll, stagger } from 'animejs';
import { loadAllJsonInDir } from '@scripts/data/loader.js';
import { QUESTIONS, CATEGORY_LABELS } from '../oshi/questions.js';
import { scoreDrivers } from '../oshi/engine.js';
import { labelAttribute, labelPreferenceAxis, labelValue } from '../oshi/labels.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const elements = {
  railPhase: document.querySelector('[data-rail-phase]'),
  railCount: document.querySelector('[data-rail-count]'),
  railPercent: document.querySelector('[data-rail-percent]'),
  railProgress: document.querySelector('[data-rail-progress]'),
  quiz: document.querySelector('[data-quiz]'),
  questionIndex: document.querySelector('[data-question-index]'),
  questionText: document.querySelector('[data-question-text]'),
  options: document.querySelector('[data-options]'),
  prev: document.querySelector('[data-prev]'),
  results: document.querySelector('[data-results]'),
  resultGrid: document.querySelector('[data-result-grid]'),
  reset: document.querySelector('[data-reset]')
};

const state = {
  drivers: [],
  currentIndex: 0,
  answers: Array(QUESTIONS.length).fill(null)
};

let scrollObserver = null;

const loadDrivers = async () => {
  const entries = await loadAllJsonInDir('drivers-2026');
  return entries
    .flatMap(({ data }) => data.drivers || [])
    .filter((driver) => driver.role === 'driver');
};

const setProgress = (index) => {
  const total = QUESTIONS.length;
  const progress = total > 1 ? index / (total - 1) : 0;
  const percent = Math.round(((index + 1) / total) * 100);
  if (elements.railProgress) {
    elements.railProgress.style.setProperty('--progress', progress.toFixed(3));
  }
  if (elements.railCount) {
    elements.railCount.textContent = `Q${index + 1} / ${total}`;
  }
  if (elements.railPercent) {
    elements.railPercent.textContent = `${percent}%`;
  }
  if (elements.railPhase) {
    const category = QUESTIONS[index]?.category;
    elements.railPhase.textContent = CATEGORY_LABELS[category] || '';
  }
};

const renderOptions = (question, selectedIndex) => {
  if (!elements.options) return;
  elements.options.innerHTML = '';
  question.options.forEach((option, optionIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'oshi-option';
    button.textContent = option.label;
    button.dataset.optionIndex = optionIndex;
    button.setAttribute('aria-pressed', optionIndex === selectedIndex ? 'true' : 'false');
    if (optionIndex === selectedIndex) {
      button.classList.add('is-selected');
    }
    button.addEventListener('click', () => selectOption(optionIndex));
    elements.options.appendChild(button);
  });

  if (!prefersReducedMotion) {
    animate('.oshi-option', {
      opacity: [0, 1],
      translateY: [12, 0],
      duration: 520,
      delay: stagger(40),
      ease: 'outQuad'
    });
  }
};

const renderQuestion = (index) => {
  const question = QUESTIONS[index];
  if (!question) return;
  if (elements.questionIndex) {
    elements.questionIndex.textContent = `Q${String(index + 1).padStart(2, '0')}`;
  }
  if (elements.questionText) {
    elements.questionText.textContent = question.text;
  }
  renderOptions(question, state.answers[index]);
  setProgress(index);
  if (elements.prev) {
    elements.prev.hidden = index === 0;
    elements.prev.disabled = index === 0;
  }
  if (elements.results) {
    elements.results.hidden = true;
  }
  if (elements.quiz) {
    elements.quiz.hidden = false;
  }
};

const selectOption = (optionIndex) => {
  state.answers[state.currentIndex] = optionIndex;
  const isLast = state.currentIndex >= QUESTIONS.length - 1;
  if (isLast) {
    showResults();
    return;
  }
  state.currentIndex += 1;
  renderQuestion(state.currentIndex);
  elements.quiz?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const formatPreferenceAxes = (axes) => {
  if (!axes) return '';
  const parts = [
    `スタイル: ${labelPreferenceAxis('style', axes.style)}`,
    `思考: ${labelPreferenceAxis('mindset', axes.mindset)}`,
    `イメージ: ${labelPreferenceAxis('image', axes.image)}`,
    `物語: ${labelPreferenceAxis('story', axes.story)}`,
    `価値観: ${labelPreferenceAxis('values', axes.values)}`
  ];
  return parts.join(' / ');
};

const renderAttributeItem = (label, value, field) => {
  const item = document.createElement('div');
  item.className = 'oshi-attr-item';
  const title = document.createElement('div');
  title.className = 'oshi-attr-label';
  title.textContent = label;
  const content = document.createElement('div');
  content.className = 'oshi-attr-value';

  if (Array.isArray(value)) {
    if (field === 'career_highlights' || field === 'trivia') {
      const list = document.createElement('ul');
      list.className = 'oshi-attr-list';
      value.forEach((entry) => {
        const li = document.createElement('li');
        li.textContent = entry;
        list.appendChild(li);
      });
      content.appendChild(list);
    } else {
      content.textContent = labelValue(field, value);
    }
  } else {
    content.textContent = labelValue(field, value);
  }

  item.appendChild(title);
  item.appendChild(content);
  return item;
};

const carouselState = { index: 0, total: 0 };

const goToSlide = (index) => {
  const cards = elements.resultGrid?.querySelectorAll('.expanding-card');
  const dots = document.querySelectorAll('.oshi-carousel-dot');
  if (!cards?.length) return;
  carouselState.index = Math.max(0, Math.min(index, cards.length - 1));

  cards.forEach((card, i) => {
    card.classList.toggle('is-active', i === carouselState.index);
  });
  dots.forEach((dot, i) => {
    dot.classList.toggle('is-active', i === carouselState.index);
  });

  const prevBtn = document.querySelector('[data-carousel-prev]');
  const nextBtn = document.querySelector('[data-carousel-next]');
  if (prevBtn) prevBtn.disabled = carouselState.index === 0;
  if (nextBtn) nextBtn.disabled = carouselState.index >= cards.length - 1;
};

const buildCarouselNav = (count) => {
  const nav = document.querySelector('[data-carousel-nav]');
  if (!nav) return;
  nav.innerHTML = '';

  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'oshi-carousel-arrow';
  prevBtn.dataset.carouselPrev = '';
  prevBtn.setAttribute('aria-label', '前へ');
  prevBtn.innerHTML = '‹';
  prevBtn.addEventListener('click', () => goToSlide(carouselState.index - 1));

  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'oshi-carousel-arrow';
  nextBtn.dataset.carouselNext = '';
  nextBtn.setAttribute('aria-label', '次へ');
  nextBtn.innerHTML = '›';
  nextBtn.addEventListener('click', () => goToSlide(carouselState.index + 1));

  const dotsContainer = document.createElement('div');
  dotsContainer.className = 'oshi-carousel-dots';
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'oshi-carousel-dot';
    dot.setAttribute('aria-label', `結果 ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }

  nav.appendChild(prevBtn);
  nav.appendChild(dotsContainer);
  nav.appendChild(nextBtn);
};

const setupSwipe = () => {
  const grid = elements.resultGrid;
  if (!grid) return;
  let startX = 0;
  let startY = 0;
  let tracking = false;

  grid.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    tracking = true;
  }, { passive: true });

  grid.addEventListener('touchend', (e) => {
    if (!tracking) return;
    tracking = false;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) < 40 || Math.abs(dy) > Math.abs(dx)) return;
    if (dx < 0) {
      goToSlide(carouselState.index + 1);
    } else {
      goToSlide(carouselState.index - 1);
    }
  }, { passive: true });
};

const renderResults = (results) => {
  if (!elements.resultGrid) return;
  elements.resultGrid.innerHTML = '';

  if (!results.length) {
    const empty = document.createElement('p');
    empty.className = 'oshi-empty';
    empty.textContent = '該当ドライバーが見つかりませんでした。';
    elements.resultGrid.appendChild(empty);
    return;
  }

  const accents = ['#b3131b', '#7f1016', '#53090d'];
  const top = results.slice(0, 3);
  carouselState.total = top.length;
  carouselState.index = 0;

  top.forEach((result, index) => {
    const { driver, rawScore } = result;
    const card = document.createElement('article');
    card.className = 'expanding-card';
    card.style.setProperty('--card-accent', accents[index % accents.length]);

    card.innerHTML = `
      <div class="expanding-card-summary">
        <div class="expanding-rank">${index + 1}</div>
        <h3 class="expanding-name">${driver.name?.ja || driver.name?.en || driver.id}</h3>
        <div class="expanding-sub">${driver.team}</div>
        <div class="expanding-score">スコア ${rawScore}</div>
        <p class="expanding-traits">${driver.notable_traits || ''}</p>
        <div class="expanding-tags">
          <span class="chip chip--accent">${labelValue('driving_style', driver.driving_style)}</span>
          <span class="chip">${labelValue('persona_archetype', driver.persona_archetype)}</span>
          <span class="chip">${labelValue('career_stage', driver.career_stage)}</span>
        </div>
        <button class="expanding-detail-toggle" type="button">
          詳細を見る <span class="toggle-arrow">▾</span>
        </button>
      </div>
    `;

    const body = document.createElement('div');
    body.className = 'expanding-body';
    const attrs = document.createElement('div');
    attrs.className = 'expanding-attr-grid';
    attrs.appendChild(renderAttributeItem(labelAttribute('nationality'), driver.nationality, 'nationality'));
    attrs.appendChild(renderAttributeItem(labelAttribute('age'), `${driver.age}歳`, 'age'));
    attrs.appendChild(renderAttributeItem(labelAttribute('debut_year'), driver.debut_year, 'debut_year'));
    attrs.appendChild(renderAttributeItem(labelAttribute('career_stage'), driver.career_stage, 'career_stage'));
    attrs.appendChild(renderAttributeItem(labelAttribute('driving_style'), driver.driving_style, 'driving_style'));
    attrs.appendChild(renderAttributeItem(labelAttribute('race_strengths'), driver.race_strengths, 'race_strengths'));
    attrs.appendChild(renderAttributeItem(labelAttribute('risk_profile'), driver.risk_profile, 'risk_profile'));
    attrs.appendChild(renderAttributeItem(labelAttribute('personality_keywords'), driver.personality_keywords, 'personality_keywords'));
    attrs.appendChild(renderAttributeItem(labelAttribute('communication_tone'), driver.communication_tone, 'communication_tone'));
    attrs.appendChild(renderAttributeItem(labelAttribute('persona_archetype'), driver.persona_archetype, 'persona_archetype'));
    attrs.appendChild(renderAttributeItem(labelAttribute('social_presence'), driver.social_presence, 'social_presence'));
    attrs.appendChild(renderAttributeItem(labelAttribute('offtrack_identity'), driver.offtrack_identity, 'offtrack_identity'));
    attrs.appendChild(renderAttributeItem(labelAttribute('consistency_profile'), driver.consistency_profile, 'consistency_profile'));
    attrs.appendChild(renderAttributeItem(labelAttribute('pressure_performance'), driver.pressure_performance, 'pressure_performance'));
    attrs.appendChild(renderAttributeItem('好み軸', formatPreferenceAxes(driver.preference_axes), 'preference_axes'));
    attrs.appendChild(renderAttributeItem(labelAttribute('fan_appeal'), driver.fan_appeal, 'fan_appeal'));
    attrs.appendChild(renderAttributeItem(labelAttribute('match_tags'), driver.match_tags, 'match_tags'));
    attrs.appendChild(renderAttributeItem(labelAttribute('career_highlights'), driver.career_highlights, 'career_highlights'));
    attrs.appendChild(renderAttributeItem(labelAttribute('trivia'), driver.trivia, 'trivia'));
    body.appendChild(attrs);
    card.appendChild(body);

    // Toggle detail accordion
    const toggleBtn = card.querySelector('.expanding-detail-toggle');
    toggleBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = card.classList.toggle('is-open');
      const label = toggleBtn.childNodes[0];
      if (label) label.textContent = isOpen ? '閉じる ' : '詳細を見る ';
    });

    elements.resultGrid.appendChild(card);
  });

  buildCarouselNav(top.length);
  setupSwipe();
  goToSlide(0);

  if (!prefersReducedMotion) {
    animate('.expanding-card.is-active', {
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 600,
      ease: 'outQuad'
    });
  }
};

const showResults = () => {
  const ranked = scoreDrivers(state.drivers, state.answers);
  ranked.sort((a, b) => {
    if (b.rawScore !== a.rawScore) {
      return b.rawScore - a.rawScore;
    }
    const nameA = a.driver.name?.ja || a.driver.name?.en || '';
    const nameB = b.driver.name?.ja || b.driver.name?.en || '';
    return nameA.localeCompare(nameB, 'ja');
  });

  if (elements.quiz) elements.quiz.hidden = true;
  if (elements.results) elements.results.hidden = false;
  renderResults(ranked);
  scrollObserver?.refresh();
};

const resetQuiz = () => {
  state.answers = Array(QUESTIONS.length).fill(null);
  state.currentIndex = 0;
  if (elements.results) elements.results.hidden = true;
  if (elements.quiz) elements.quiz.hidden = false;
  renderQuestion(state.currentIndex);
};

const bindEvents = () => {
  if (elements.prev) {
    elements.prev.addEventListener('click', () => {
      if (state.currentIndex === 0) return;
      state.currentIndex -= 1;
      renderQuestion(state.currentIndex);
    });
  }
  if (elements.reset) {
    elements.reset.addEventListener('click', resetQuiz);
  }
};

const setupScrollEffect = () => {
  if (prefersReducedMotion) return;
  const rail = document.querySelector('.oshi-rail');
  const target = document.querySelector('.oshi-results') || document.body;
  if (!rail || !onScroll) return;
  scrollObserver = onScroll({
    target,
    onUpdate: (self) => {
      rail.style.setProperty('--scroll-progress', self.progress.toFixed(3));
    }
  });
};

const init = async () => {
  state.drivers = await loadDrivers();
  if (!state.drivers.length) {
    if (elements.quiz) {
      elements.quiz.innerHTML = '<p class="oshi-empty">該当ドライバーが見つかりませんでした。</p>';
    }
    return;
  }
  bindEvents();
  renderQuestion(state.currentIndex);
  setupScrollEffect();
};

init();
