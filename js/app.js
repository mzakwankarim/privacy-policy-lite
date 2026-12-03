const state = {
  category: 'all',
  query: '',
};

const groups = Array.from(document.querySelectorAll('.policy-group'));
const tabs = Array.from(document.querySelectorAll('.cat-tab'));
const resultCount = document.getElementById('result-count');
const emptyState = document.getElementById('empty-state');
const resetFiltersBtn = document.getElementById('reset-filters-btn');
const backToTopBtn = document.getElementById('back-to-top-btn');
const toastEl = document.getElementById('toast');

const desktopInput = document.getElementById('search-input-desktop');
const desktopClear = document.getElementById('search-clear-desktop');
const mobileInput = document.getElementById('search-input-mobile');
const mobileClear = document.getElementById('search-clear-mobile');
const mobileSearchBtn = document.getElementById('mobile-search-btn');
const mobileDrawer = document.getElementById('mobile-search-drawer');

let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('visible');
  }, 2000);
}

function syncSearchInputs(value) {
  if (desktopInput && desktopInput.value !== value) desktopInput.value = value;
  if (mobileInput && mobileInput.value !== value) mobileInput.value = value;
  const hasValue = value.length > 0;
  desktopClear?.classList.toggle('hidden', !hasValue);
  mobileClear?.classList.toggle('hidden', !hasValue);
}

function applyFilters() {
  const normalizedQuery = state.query.trim().toLowerCase();
  let visibleCount = 0;

  for (const group of groups) {
    const groupCategory = group.dataset.category || '';
    const matchesCategory =
      state.category === 'all' || groupCategory === state.category;
    const text = (group.textContent || '').toLowerCase();
    const matchesQuery =
      normalizedQuery.length === 0 || text.includes(normalizedQuery);

    const visible = matchesCategory && matchesQuery;
    group.classList.toggle('hidden', !visible);
    group.classList.remove('is-first-visible');

    if (visible) {
      if (visibleCount === 0) {
        group.classList.add('is-first-visible');
      }
      visibleCount++;
    }
  }

  if (resultCount) {
    resultCount.textContent =
      visibleCount === 1 ? '1 section' : `${visibleCount} sections`;
  }
  emptyState?.classList.toggle('hidden', visibleCount > 0);
}

for (const tab of tabs) {
  tab.addEventListener('click', () => {
    state.category = tab.dataset.category || 'all';
    for (const t of tabs) {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    }
    applyFilters();
  });
}

function handleSearchInput(value) {
  state.query = value;
  syncSearchInputs(value);
  applyFilters();
}

desktopInput?.addEventListener('input', (e) => handleSearchInput(e.target.value));
mobileInput?.addEventListener('input', (e) => handleSearchInput(e.target.value));

desktopClear?.addEventListener('click', () => {
  handleSearchInput('');
  desktopInput?.focus();
});

mobileClear?.addEventListener('click', () => {
  handleSearchInput('');
  mobileInput?.focus();
});

mobileSearchBtn?.addEventListener('click', () => {
  const isOpen = mobileDrawer?.classList.toggle('is-open') ?? false;
  mobileSearchBtn.setAttribute('aria-expanded', String(isOpen));
  if (isOpen) {
    mobileInput?.focus();
  }
});

resetFiltersBtn?.addEventListener('click', () => {
  state.category = 'all';
  state.query = '';
  syncSearchInputs('');
  for (const tab of tabs) {
    const active = tab.dataset.category === 'all';
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  }
  applyFilters();
});

document.addEventListener('click', async (event) => {
  const btn = event.target.closest('.copy-link-btn');
  if (!btn) return;
  const targetId = btn.dataset.sectionId;
  if (!targetId) return;

  const url = `${window.location.origin}${window.location.pathname}#${targetId}`;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url);
    } else {
      window.location.hash = targetId;
    }
    showToast('Section link copied');
  } catch {
    window.location.hash = targetId;
    showToast('Section link copied');
  }
});

window.addEventListener(
  'scroll',
  () => {
    backToTopBtn?.classList.toggle('visible', window.scrollY > 320);
  },
  { passive: true },
);

backToTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

applyFilters();
