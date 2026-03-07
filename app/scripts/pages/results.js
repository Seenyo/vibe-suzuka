const API = 'https://api.jolpi.ca/ergast/f1';
const SEASON = 2026;
const CACHE_PREFIX = `f1results:${SEASON}:`;

// Jolpica constructorId -> local CSS var + display tweaks
const TEAM_META = {
  red_bull:     { color: 'var(--team-redbull)' },
  ferrari:      { color: 'var(--team-ferrari)' },
  mercedes:     { color: 'var(--team-mercedes)' },
  mclaren:      { color: 'var(--team-mclaren)' },
  aston_martin: { color: 'var(--team-aston)' },
  alpine:       { color: 'var(--team-alpine)' },
  williams:     { color: 'var(--team-williams)' },
  haas:         { color: 'var(--team-haas)' },
  rb:           { color: 'var(--team-rb)' },
  sauber:       { color: 'var(--team-sauber)' },
  audi:         { color: 'var(--team-sauber)' },
  cadillac:     { color: 'var(--team-cadillac)' },
};
const teamColor = (id) => TEAM_META[id]?.color ?? 'var(--text-dim)';

// ---------- fetch + cache ----------

async function fetchJson(path) {
  const key = CACHE_PREFIX + path;
  const cached = sessionStorage.getItem(key);
  if (cached) return JSON.parse(cached);

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(`${API}/${path}`, {
      headers: { Accept: 'application/json' },
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
    const json = await res.json();
    sessionStorage.setItem(key, JSON.stringify(json));
    return json;
  } catch (e) {
    if (e.name === 'AbortError') throw new Error('接続がタイムアウトしました（8秒）');
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

const getSchedule = () =>
  fetchJson(`${SEASON}.json`).then(d => d.MRData.RaceTable.Races ?? []);

const getResults = () =>
  fetchJson(`${SEASON}/results.json?limit=500`).then(d => d.MRData.RaceTable.Races ?? []);

const getDriverStandings = () =>
  fetchJson(`${SEASON}/driverStandings.json`).then(d =>
    d.MRData.StandingsTable.StandingsLists[0]?.DriverStandings ?? []
  );

const getConstructorStandings = () =>
  fetchJson(`${SEASON}/constructorStandings.json`).then(d =>
    d.MRData.StandingsTable.StandingsLists[0]?.ConstructorStandings ?? []
  );

// ---------- render helpers ----------

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
);

const fmtDate = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  return `${d.getMonth() + 1}/${d.getDate()}`;
};

const empty = (msg) =>
  `<div class="results-state results-state--empty">${esc(msg)}</div>`;

const errorBox = (msg) => `
  <div class="results-state results-state--error">
    <p>${esc(msg)}</p>
    <button class="btn btn--primary" type="button" data-retry>再試行</button>
  </div>`;

// ---------- renderers ----------

function renderCalendar(schedule, completedRounds) {
  if (!schedule.length) return empty('カレンダーはまだ公開されていません');

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const nextRound = schedule.find(r =>
    !completedRounds.has(r.round) && new Date(r.date) >= today
  )?.round;

  return `<ol class="calendar-list">${schedule.map(race => {
    const done = completedRounds.has(race.round);
    const isNext = race.round === nextRound;
    const isSuzuka = race.Circuit?.circuitId === 'suzuka';
    const cls = [
      'calendar-item',
      done && 'is-done',
      isNext && 'is-next',
      isSuzuka && 'is-suzuka',
    ].filter(Boolean).join(' ');
    const status = done ? 'DONE' : isNext ? 'NEXT' : '';
    return `
      <li class="${cls}">
        <span class="calendar-round">R${esc(race.round)}</span>
        <span class="calendar-main">
          <span class="calendar-name">${esc(race.raceName)}</span>
          <span class="calendar-loc">${esc(race.Circuit?.Location?.country ?? '')}${isSuzuka ? ' — ここに行く！' : ''}</span>
        </span>
        <span class="calendar-side">
          <span class="calendar-date">${fmtDate(race.date)}</span>
          ${status ? `<span class="calendar-status">${status}</span>` : ''}
        </span>
      </li>`;
  }).join('')}</ol>`;
}

function renderRaces(results) {
  if (!results.length) return empty('まだ完走したレースはありません。開幕戦をお楽しみに！');

  // newest first
  const races = [...results].reverse();
  return races.map(race => {
    const rows = (race.Results ?? []).slice(0, 10).map(r => {
      const pos = r.positionText;
      const pts = r.points;
      const cid = r.Constructor?.constructorId;
      const medal = pos === '1' ? 'is-p1' : pos === '2' ? 'is-p2' : pos === '3' ? 'is-p3' : '';
      return `
        <li class="race-row ${medal}" style="--team-c:${teamColor(cid)}">
          <span class="race-pos">${esc(pos)}</span>
          <span class="race-driver">
            <span class="race-driver-name">${esc(r.Driver?.familyName)}</span>
            <span class="race-driver-team">${esc(r.Constructor?.name)}</span>
          </span>
          <span class="race-pts">${pts !== '0' ? `+${esc(pts)}` : '—'}</span>
        </li>`;
    }).join('');

    return `
      <details class="race-card">
        <summary class="race-summary">
          <span class="race-round">R${esc(race.round)}</span>
          <span class="race-title">${esc(race.raceName)}</span>
          <span class="race-date">${fmtDate(race.date)}</span>
        </summary>
        <ol class="race-list">${rows}</ol>
      </details>`;
  }).join('');
}

function renderDrivers(standings) {
  if (!standings.length) return empty('シーズン開幕前です');

  const max = Number(standings[0]?.points) || 1;
  return `<ol class="standings-list">${standings.map(s => {
    const cid = s.Constructors?.[0]?.constructorId;
    const pts = Number(s.points);
    const pct = Math.max(2, (pts / max) * 100);
    return `
      <li class="standings-row" style="--team-c:${teamColor(cid)};--pct:${pct}%">
        <span class="standings-pos">${esc(s.position)}</span>
        <span class="standings-main">
          <span class="standings-name">${esc(s.Driver?.givenName)} ${esc(s.Driver?.familyName)}</span>
          <span class="standings-sub">${esc(s.Constructors?.[0]?.name)} · ${esc(s.wins)}勝</span>
        </span>
        <span class="standings-pts">${esc(s.points)}</span>
      </li>`;
  }).join('')}</ol>`;
}

function renderConstructors(standings) {
  if (!standings.length) return empty('シーズン開幕前です');

  const max = Number(standings[0]?.points) || 1;
  return `<ol class="standings-list">${standings.map(s => {
    const cid = s.Constructor?.constructorId;
    const pts = Number(s.points);
    const pct = Math.max(2, (pts / max) * 100);
    return `
      <li class="standings-row" style="--team-c:${teamColor(cid)};--pct:${pct}%">
        <span class="standings-pos">${esc(s.position)}</span>
        <span class="standings-main">
          <span class="standings-name">${esc(s.Constructor?.name)}</span>
          <span class="standings-sub">${esc(s.wins)}勝</span>
        </span>
        <span class="standings-pts">${esc(s.points)}</span>
      </li>`;
  }).join('')}</ol>`;
}

// ---------- wiring ----------

const views = {
  calendar:     document.querySelector('.results-view[data-view="calendar"]'),
  races:        document.querySelector('.results-view[data-view="races"]'),
  drivers:      document.querySelector('.results-view[data-view="drivers"]'),
  constructors: document.querySelector('.results-view[data-view="constructors"]'),
};

const tabs = document.querySelectorAll('.results-tab');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.view;
    tabs.forEach(t => {
      const active = t.dataset.view === target;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active);
    });
    Object.entries(views).forEach(([k, el]) => {
      const active = k === target;
      el.classList.toggle('is-active', active);
      el.hidden = !active;
    });
  });
});

async function load() {
  try {
    const [schedule, results] = await Promise.all([
      getSchedule().catch(() => []),
      getResults().catch(() => []),
    ]);
    const completedRounds = new Set(results.map(r => r.round));

    views.calendar.innerHTML = renderCalendar(schedule, completedRounds);
    views.races.innerHTML = renderRaces(results);

    // open the newest race by default
    views.races.querySelector('.race-card')?.setAttribute('open', '');

    // standings — fetch independently, tolerate empty
    getDriverStandings()
      .then(s => { views.drivers.innerHTML = renderDrivers(s); })
      .catch(e => { views.drivers.innerHTML = errorBox(e.message); });

    getConstructorStandings()
      .then(s => { views.constructors.innerHTML = renderConstructors(s); })
      .catch(e => { views.constructors.innerHTML = errorBox(e.message); });

  } catch (e) {
    const box = errorBox(`データを取得できませんでした: ${e.message}`);
    Object.values(views).forEach(el => { el.innerHTML = box; });
  }
}

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-retry]')) {
    Object.keys(views).forEach(k => sessionStorage.removeItem(CACHE_PREFIX + k));
    // blow away all session cache for this season and reload
    for (let i = sessionStorage.length - 1; i >= 0; i--) {
      const key = sessionStorage.key(i);
      if (key?.startsWith(CACHE_PREFIX)) sessionStorage.removeItem(key);
    }
    location.reload();
  }
});

load();
