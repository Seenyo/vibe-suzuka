import { loadAllJsonInDir } from '@scripts/data/loader.js';
import { labelValue } from '../oshi/labels.js';

const elements = {
  filterGroups: document.querySelector('[data-filter-groups]'),
  driverGrid: document.querySelector('[data-driver-grid]'),
  search: document.querySelector('[data-search]'),
  clear: document.querySelector('[data-clear]'),
  count: document.querySelector('[data-count]')
};

const state = {
  drivers: [],
  filters: {
    team: new Set(),
    role: new Set(),
    driving_style: new Set(),
    persona_archetype: new Set(),
    nationality: new Set(),
    career_stage: new Set()
  },
  searchText: ''
};

const filterConfig = [
  { key: 'team', label: 'チーム' },
  { key: 'driving_style', label: '走行スタイル' },
  { key: 'persona_archetype', label: '主役タイプ' },
  { key: 'nationality', label: '国籍' },
  { key: 'career_stage', label: '年代' }
];

const loadDrivers = async () => {
  const entries = await loadAllJsonInDir('drivers-2026');
  return entries
    .flatMap(({ data }) => data.drivers || [])
    .filter((driver) => driver.role === 'driver');
};

const uniqueValues = (drivers, key) => {
  const set = new Set();
  drivers.forEach((driver) => {
    const value = driver[key];
    if (value !== undefined && value !== null && value !== '') {
      set.add(value);
    }
  });
  return Array.from(set);
};

const sortByLabel = (key, values) => {
  if (key === 'career_stage') {
    const order = ['rookie', 'early', 'prime', 'veteran'];
    return values.sort((a, b) => order.indexOf(a) - order.indexOf(b));
  }
  return values.sort((a, b) => labelValue(key, a).localeCompare(labelValue(key, b), 'ja'));
};

const buildFilters = () => {
  if (!elements.filterGroups) return;
  elements.filterGroups.innerHTML = '';
  filterConfig.forEach(({ key, label }) => {
    const group = document.createElement('div');
    group.className = 'filter-group';

    const title = document.createElement('div');
    title.className = 'filter-title';
    title.textContent = label;
    group.appendChild(title);

    const chips = document.createElement('div');
    chips.className = 'filter-chips';

    const values = sortByLabel(key, uniqueValues(state.drivers, key));
    values.forEach((value) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'filter-chip';
      button.textContent = labelValue(key, value);
      button.dataset.filter = key;
      button.dataset.value = value;
      button.addEventListener('click', () => toggleFilter(key, value, button));
      chips.appendChild(button);
    });

    group.appendChild(chips);
    elements.filterGroups.appendChild(group);
  });
};

const toggleFilter = (key, value, button) => {
  const set = state.filters[key];
  if (set.has(value)) {
    set.delete(value);
    button.classList.remove('is-active');
  } else {
    set.add(value);
    button.classList.add('is-active');
  }
  renderDrivers();
};

const matchesFilters = (driver) => {
  const query = state.searchText.trim().toLowerCase();
  if (query) {
    const nameJa = driver.name?.ja?.toLowerCase() || '';
    const nameEn = driver.name?.en?.toLowerCase() || '';
    if (!nameJa.includes(query) && !nameEn.includes(query)) return false;
  }

  return filterConfig.every(({ key }) => {
    const set = state.filters[key];
    if (!set || set.size === 0) return true;
    return set.has(driver[key]);
  });
};

const renderDrivers = () => {
  if (!elements.driverGrid) return;
  elements.driverGrid.innerHTML = '';
  const filtered = state.drivers.filter(matchesFilters);

  if (elements.count) {
    elements.count.textContent = `${filtered.length} / ${state.drivers.length}`;
  }

  if (!filtered.length) {
    const empty = document.createElement('p');
    empty.className = 'oshi-empty';
    empty.textContent = '条件に一致するドライバーがいません。';
    elements.driverGrid.appendChild(empty);
    return;
  }

  filtered.forEach((driver) => {
    const card = document.createElement('article');
    card.className = 'oshi-driver-card';
    card.innerHTML = `
      <div class="oshi-driver-head">
        <div>
          <h3 class="oshi-driver-name">${driver.name?.ja || driver.name?.en}</h3>
          <div class="oshi-driver-sub">${driver.team}</div>
        </div>
        <div class="oshi-driver-flag">${labelValue('nationality', driver.nationality)}</div>
      </div>
      <p class="oshi-driver-traits">${driver.notable_traits || ''}</p>
      <div class="oshi-driver-tags">
        <span class="chip">${labelValue('driving_style', driver.driving_style)}</span>
        <span class="chip">${labelValue('persona_archetype', driver.persona_archetype)}</span>
        <span class="chip">${labelValue('career_stage', driver.career_stage)}</span>
      </div>
    `;
    elements.driverGrid.appendChild(card);
  });
};

const bindEvents = () => {
  if (elements.search) {
    elements.search.addEventListener('input', (event) => {
      state.searchText = event.target.value;
      renderDrivers();
    });
  }
  if (elements.clear) {
    elements.clear.addEventListener('click', () => {
      Object.values(state.filters).forEach((set) => set.clear());
      document.querySelectorAll('.filter-chip.is-active').forEach((chip) => chip.classList.remove('is-active'));
      state.searchText = '';
      if (elements.search) elements.search.value = '';
      renderDrivers();
    });
  }
};

const init = async () => {
  state.drivers = await loadDrivers();
  buildFilters();
  bindEvents();
  renderDrivers();
};

init();
