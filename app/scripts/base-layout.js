const resolvedBase = new URL(import.meta.env.BASE_URL, window.location.origin);
const withBase = (path) => new URL(path, resolvedBase).pathname;

const tabs = [
  { key: 'home', label: 'ホーム', href: withBase('index.html') },
  { key: 'suzuka', label: '鈴鹿サーキット', href: withBase('pages/suzuka.html') },
  { key: 'appeal', label: 'F1の魅力', href: withBase('pages/appeal.html') },
  { key: 'history', label: 'F1年代記', href: withBase('pages/history.html') },
  { key: 'rules', label: 'ルール解剖', href: withBase('pages/rules.html') },
  { key: 'regulations-2026', label: '2026レギュレーション', href: withBase('pages/regulations-2026.html') },
  { key: 'strategy', label: '戦略の教科書', href: withBase('pages/strategy.html') },
  { key: 'operations', label: 'レース運営', href: withBase('pages/operations.html') },
  { key: 'timing', label: 'タイミング画面解剖', href: withBase('pages/timing.html') },
  { key: 'trivia', label: 'トリビア・アーカイブ', href: withBase('pages/trivia.html') },
  { key: 'teams', label: '11チーム図鑑', href: withBase('pages/teams.html') },
  { key: 'results', label: '2026リザルト', href: withBase('pages/results.html') },
  { key: 'oshi', label: '推し診断', href: withBase('pages/oshi.html') },
  { key: 'corner-map', label: 'Corner Map', href: withBase('pages/corner-map.html'), hidden: true }
];

const current = document.body.dataset.page;

const nav = document.getElementById('site-tabs');
if (nav) {
  nav.classList.add('hamburger-nav');
  nav.innerHTML = `
    <button class="hamburger-trigger" type="button" aria-label="メニューを開く" aria-expanded="false">
      <span class="hamburger-bar"></span>
      <span class="hamburger-bar"></span>
      <span class="hamburger-bar"></span>
    </button>
    <div class="hamburger-panel" aria-hidden="true">
      <div class="hamburger-panel-inner">
        <div class="hamburger-header">
          <span class="hamburger-brand">F1 2026</span>
          <button class="hamburger-close" type="button" aria-label="メニューを閉じる">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <nav class="hamburger-links">
          ${tabs.filter(tab => !tab.hidden).map((tab, i) => {
            const isActive = tab.key === current ? 'is-active' : '';
            return `<a class="hamburger-link ${isActive}" href="${tab.href}" style="--i: ${i}">${tab.label}</a>`;
          }).join('')}
        </nav>
        <div class="hamburger-footer">
          <span class="hamburger-footer-text">Formula 1 Season 2026</span>
        </div>
      </div>
    </div>
  `;

  const trigger = nav.querySelector('.hamburger-trigger');
  const panel = nav.querySelector('.hamburger-panel');
  const closeBtn = nav.querySelector('.hamburger-close');
  const links = nav.querySelectorAll('.hamburger-link');

  function openMenu() {
    trigger.setAttribute('aria-expanded', 'true');
    panel.setAttribute('aria-hidden', 'false');
    nav.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    trigger.setAttribute('aria-expanded', 'false');
    panel.setAttribute('aria-hidden', 'true');
    nav.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  trigger.addEventListener('click', () => {
    const isOpen = trigger.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu() : openMenu();
  });

  closeBtn.addEventListener('click', closeMenu);

  panel.addEventListener('click', (e) => {
    if (e.target === panel) closeMenu();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
    }
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });
}

const footer = document.getElementById('site-footer');
if (footer) {
  footer.classList.add('site-footer');
  const isStatic = footer.dataset.static === 'true';
  if (!isStatic) {
    const year = new Date().getFullYear();
    footer.innerHTML = `
      <div>Data Sources: Formula1.com / TUMFTM Racetrack Database</div>
      <div>Anime.js v4 / F1 2026 Project · ${year}</div>
    `;
  }
}
