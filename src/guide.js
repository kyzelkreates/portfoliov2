/* ═══════════════════════════════════════════════════════
   4P3X SMART PORTFOLIO GUIDE™ — guide.js
   Static interactive tour. Not a chatbot.
   No backend. No AI API. No data collection.
   localStorage key: 4p3x_guide_state
══════════════════════════════════════════════════════ */

'use strict';

/* ── Storage key ─────────────────────────────────── */
const STORAGE_KEY = '4p3x_guide_state';

/* ── Tour steps ──────────────────────────────────── */
const TOUR_STEPS = [
  {
    step: 1,
    label: 'Step 1 of 6',
    progress: '16.6%',
    sectionId: 'hero',
    highlight: 'section',
    message:
      'This is the entry point to the <strong>4P3X Verse</strong> — a connected AI product ecosystem powered by 4P3X Intelligent AI and created by Kyzel Kreates.',
  },
  {
    step: 2,
    label: 'Step 2 of 6',
    progress: '33.3%',
    sectionId: 'bio',
    highlight: 'section',
    message:
      'Here you can see the founder profile for <strong>Ciaran Matthew Kelly / Kyzel Kreates</strong>, focused on AI systems, product architecture, local-first PWAs, and build control.',
  },
  {
    step: 3,
    label: 'Step 3 of 6',
    progress: '50%',
    sectionId: 'skills',
    highlight: 'section',
    message:
      'This section shows the multidisciplinary skill stack: AI product architecture, prompt engineering, SSOT systems, PWA design, Supabase-aware planning, UX logic, and AI agent systems.',
  },
  {
    step: 4,
    label: 'Step 4 of 6',
    progress: '66.6%',
    sectionId: 'projects',
    highlight: 'section',
    message:
      'This is the main project universe. It includes <strong>4P3X Intelligent AI</strong>, Project Rescue OS, App Architecture Extractor, Big V\'s Best Routes, Four Paws Academy, Quantum Compliance OS, and more.',
  },
  {
    step: 5,
    label: 'Step 5 of 6',
    progress: '83.3%',
    sectionId: 'architecture',
    highlight: 'section',
    message:
      'This section explains how the ecosystem is layered: brand universe, intelligence core, builder/control tools, vertical products, and SaaS/factory systems.',
  },
  {
    step: 6,
    label: 'Step 6 of 6',
    progress: '100%',
    sectionId: 'contact',
    highlight: 'section',
    message:
      'This is where visitors can find <strong>Ciaran / Kyzel Kreates\'</strong> identity and contact details.',
  },
];

/* ── Quick explore action map ────────────────────── */
const EXPLORE_ACTIONS = {
  ecosystem:    { sectionId: 'hero',         projectId: null },
  projects:     { sectionId: 'projects',     projectId: null },
  skills:       { sectionId: 'skills',       projectId: null },
  architecture: { sectionId: 'architecture', projectId: null },
  contact:      { sectionId: 'contact',      projectId: null },
  rescue:       { sectionId: 'projects',     projectId: 'rescue' },
  bigv:         { sectionId: 'projects',     projectId: 'bigv' },
  quantum:      { sectionId: 'projects',     projectId: 'quantum' },
  fourpaws:     { sectionId: 'projects',     projectId: 'fourpaws' },
};

/* ── State ───────────────────────────────────────── */
let state = {
  isClosed:     false,
  isMinimized:  false,
  currentStep:  0,  // 0 = welcome, 1-6 = tour steps
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Validate shape before merging
      if (typeof parsed === 'object' && parsed !== null) {
        state = { ...state, ...parsed };
      }
    }
  } catch (_) {
    // Corrupted storage — ignore and use defaults
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {
    // Storage unavailable — degrade gracefully
  }
}

function resetState() {
  state = { isClosed: false, isMinimized: false, currentStep: 0 };
  try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
}

/* ── DOM refs ────────────────────────────────────── */
let guidePanel, guidePill;
let stateWelcome, stateTour, stateTourEnd, stateExplore;
let tourStepLabel, tourMessage, tourProgressFill;
let tourBackBtn, tourNextBtn, tourSkipBtn;
let guideMinimizeBtn, guideCloseBtn, guideResetBtn;
let startTourBtn, showExploreBtn;
let endExploreBtn, endResetBtn, exploreBackBtn;
let exploreButtons;

let highlightTimer = null;
let currentTourStep = 0; // 0-based index into TOUR_STEPS

/* ── Utility: scroll + highlight ────────────────── */
function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  highlightEl(el, 'guide-highlight');
}

function highlightEl(el, cls) {
  if (!el) return;
  if (highlightTimer) clearTimeout(highlightTimer);
  el.classList.add(cls);
  highlightTimer = setTimeout(() => el.classList.remove(cls), 2400);
}

function removeAllHighlights() {
  document.querySelectorAll('.guide-highlight, .guide-highlight-card')
    .forEach(el => {
      el.classList.remove('guide-highlight', 'guide-highlight-card');
    });
}

/* Find project card by project id (data-category or h3 text match) */
function findProjectCard(projectId) {
  // Cards rendered by script.js have data-category and a button with data-project
  const btn = document.querySelector(`button[data-project="${projectId}"]`);
  if (btn) return btn.closest('.project-card');

  // Fallback: text search
  const cards = document.querySelectorAll('.project-card');
  const idMap = {
    rescue:   'rescue',
    bigv:     "big v",
    quantum:  'quantum',
    fourpaws: 'four paws',
  };
  const term = idMap[projectId] || projectId;
  for (const card of cards) {
    if (card.textContent.toLowerCase().includes(term)) return card;
  }
  return null;
}

function scrollToProject(projectId) {
  const card = findProjectCard(projectId);
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    highlightEl(card, 'guide-highlight-card');
    // Optionally open the modal — only if the openModal function is exposed globally
    setTimeout(() => {
      if (typeof window.openProjectModal === 'function') {
        window.openProjectModal(projectId);
      } else {
        // Try to click the "View Full Spec" button safely
        const specBtn = card.querySelector('button[data-project]');
        if (specBtn) specBtn.click();
      }
    }, 700);
  } else {
    // Fallback: scroll to projects section
    scrollToSection('projects');
  }
}

/* ── Show / hide states ──────────────────────────── */
function showState(stateEl) {
  [stateWelcome, stateTour, stateTourEnd, stateExplore].forEach(el => {
    if (el) el.classList.add('hidden');
  });
  if (stateEl) stateEl.classList.remove('hidden');
}

/* ── Panel visibility ────────────────────────────── */
function openPanel() {
  guidePanel.classList.remove('hidden');
  guidePill.classList.add('hidden');
  guidePanel.classList.add('guide-entering');
  setTimeout(() => guidePanel.classList.remove('guide-entering'), 400);
  state.isMinimized = false;
  state.isClosed = false;
  saveState();
  renderCurrentState();
}

function minimizePanel() {
  guidePanel.classList.add('hidden');
  guidePill.classList.remove('hidden');
  state.isMinimized = true;
  saveState();
}

function closePanel() {
  guidePanel.classList.add('hidden');
  guidePill.classList.add('hidden');
  state.isClosed = true;
  saveState();
}

function resetGuide() {
  resetState();
  currentTourStep = 0;
  removeAllHighlights();
  openPanel();
  showState(stateWelcome);
}

/* ── Tour logic ──────────────────────────────────── */
function startTour() {
  currentTourStep = 0;
  showState(stateTour);
  renderTourStep(currentTourStep);
}

function renderTourStep(index) {
  const step = TOUR_STEPS[index];
  if (!step) return;

  tourStepLabel.textContent = step.label;
  tourProgressFill.style.width = step.progress;
  tourMessage.innerHTML = step.message;

  tourBackBtn.disabled = index === 0;
  tourNextBtn.textContent = index === TOUR_STEPS.length - 1 ? 'Finish ✓' : 'Next →';

  state.currentStep = index + 1;
  saveState();

  // Scroll + highlight
  scrollToSection(step.sectionId);
}

function tourNext() {
  if (currentTourStep < TOUR_STEPS.length - 1) {
    currentTourStep++;
    renderTourStep(currentTourStep);
  } else {
    // End of tour
    showState(stateTourEnd);
    removeAllHighlights();
  }
}

function tourBack() {
  if (currentTourStep > 0) {
    currentTourStep--;
    renderTourStep(currentTourStep);
  }
}

/* ── Render based on saved state ─────────────────── */
function renderCurrentState() {
  if (state.currentStep > 0 && state.currentStep <= TOUR_STEPS.length) {
    currentTourStep = state.currentStep - 1;
    showState(stateTour);
    renderTourStep(currentTourStep);
  } else {
    showState(stateWelcome);
  }
}

/* ── Initialise ──────────────────────────────────── */
function initGuide() {
  // Grab DOM refs
  guidePanel      = document.getElementById('guidePanel');
  guidePill       = document.getElementById('guidePill');
  stateWelcome    = document.getElementById('stateWelcome');
  stateTour       = document.getElementById('stateTour');
  stateTourEnd    = document.getElementById('stateTourEnd');
  stateExplore    = document.getElementById('stateExplore');
  tourStepLabel   = document.getElementById('tourStepLabel');
  tourMessage     = document.getElementById('tourMessage');
  tourProgressFill= document.getElementById('tourProgressFill');
  tourBackBtn     = document.getElementById('tourBackBtn');
  tourNextBtn     = document.getElementById('tourNextBtn');
  tourSkipBtn     = document.getElementById('tourSkipBtn');
  guideMinimizeBtn= document.getElementById('guideMinimizeBtn');
  guideCloseBtn   = document.getElementById('guideCloseBtn');
  guideResetBtn   = document.getElementById('guideResetBtn');
  startTourBtn    = document.getElementById('startTourBtn');
  showExploreBtn  = document.getElementById('showExploreBtn');
  endExploreBtn   = document.getElementById('endExploreBtn');
  endResetBtn     = document.getElementById('endResetBtn');
  exploreBackBtn  = document.getElementById('exploreBackBtn');
  exploreButtons  = document.querySelectorAll('[data-action]');

  // Guard — if key elements missing, abort silently
  if (!guidePanel || !guidePill) return;

  // Load persisted state
  loadState();

  // Apply initial visibility
  if (state.isClosed) {
    guidePanel.classList.add('hidden');
    guidePill.classList.add('hidden');
    return; // guide is off — user must reload/reset to bring back
  }

  if (state.isMinimized) {
    guidePanel.classList.add('hidden');
    guidePill.classList.remove('hidden');
  } else {
    guidePanel.classList.remove('hidden');
    guidePill.classList.add('hidden');
    guidePanel.classList.add('guide-entering');
    setTimeout(() => guidePanel.classList.remove('guide-entering'), 400);
    renderCurrentState();
  }

  /* ── Event listeners ── */

  guideMinimizeBtn.addEventListener('click', minimizePanel);
  guideCloseBtn.addEventListener('click',    closePanel);
  guideResetBtn.addEventListener('click',    resetGuide);
  guidePill.addEventListener('click',        openPanel);

  startTourBtn.addEventListener('click',  startTour);
  showExploreBtn.addEventListener('click', () => showState(stateExplore));

  tourBackBtn.addEventListener('click',  tourBack);
  tourNextBtn.addEventListener('click',  tourNext);
  tourSkipBtn.addEventListener('click', () => {
    showState(stateExplore);
    removeAllHighlights();
  });

  endExploreBtn.addEventListener('click', () => showState(stateExplore));
  endResetBtn.addEventListener('click',   resetGuide);
  exploreBackBtn.addEventListener('click', () => showState(stateWelcome));

  // Explore quick-nav buttons
  exploreButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      const map = EXPLORE_ACTIONS[action];
      if (!map) return;

      if (map.projectId) {
        scrollToProject(map.projectId);
      } else {
        scrollToSection(map.sectionId);
      }
    });
  });

  // Keyboard: Escape closes panel (does not trap focus)
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !guidePanel.classList.contains('hidden')) {
      minimizePanel();
    }
  });
}

/* ── Boot on DOMContentLoaded ────────────────────── */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initGuide);
} else {
  initGuide();
}
