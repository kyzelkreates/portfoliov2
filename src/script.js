/* ═══════════════════════════════════════════════════════
   4P3X VERSE PORTFOLIO — script.js
   Project data, rendering, filtering, modal, nav, reveal
══════════════════════════════════════════════════════ */

'use strict';

/* ────────────────────────────────────────────────────
   PROJECT DATA
──────────────────────────────────────────────────── */
const projects = [
  {
    id: 'verse',
    category: 'ecosystem',
    name: '4P3X Verse',
    status: 'Ecosystem Brand',
    type: 'Umbrella Identity',
    summary: 'The parent ecosystem that connects all 4P3X and Kyzel Kreates products into one coherent AI-driven software universe.',
    problem: 'Multiple strong ideas and software products can look disconnected unless they are presented under a clear ecosystem identity.',
    use: 'Acts as the master identity and product universe for branding, positioning, portfolio storytelling, and future product expansion.',
    structure: 'Brand layer, product families, identity rules, visual language, and ecosystem hierarchy.',
    architecture: 'Umbrella architecture with product-level sub-brands attached to a common narrative, identity, design language, and intelligence core.',
    audience: 'Clients, users, investors, portfolio reviewers, collaborators.',
    features: [
      'Umbrella brand structure',
      'Shared visual language across all products',
      'Cross-product storytelling',
      'Future extensibility for new verticals'
    ],
    notes: 'This is the top-level narrative wrapper that makes all individual projects feel part of a bigger strategic vision.'
  },
  {
    id: 'intelligent-ai',
    category: 'ecosystem',
    name: '4P3X Intelligent AI',
    status: 'Core Intelligence Layer',
    type: 'AI Platform',
    summary: 'A central intelligence layer for project reasoning, knowledge systems, memory, prompt control, and agent coordination across the 4P3X ecosystem.',
    problem: 'Complex systems become harder to manage when there is no shared reasoning layer or reusable AI intelligence core.',
    use: 'Provides the thinking layer behind the 4P3X ecosystem — helping products analyse, organise, route knowledge, and coordinate agents.',
    structure: 'Knowledge ingestion, memory vault, project brain, model router, validation layer, tool orchestration.',
    architecture: 'Modular AI operating layer designed to plug into multiple products while preserving clear role boundaries and safety rules.',
    audience: 'Internal ecosystem use, future users needing an AI command centre.',
    features: [
      'Knowledge ingestion pipeline',
      'Memory vault',
      'Project brain module',
      'Model routing layer',
      'Agent coordination & orchestration',
      'Validation layer'
    ],
    notes: 'This functions as both a standalone product idea and a reusable AI core for the wider ecosystem. It must not become an uncontrolled autonomous agent.'
  },
  {
    id: 'rescue',
    category: 'rescue',
    name: '4P3X Project Rescue OS™',
    status: 'Flagship Product',
    type: 'Project Recovery / Operating System',
    summary: 'An AI-assisted system for finding, classifying, understanding, and rescuing unfinished, broken, scattered, or duplicated digital projects.',
    problem: 'Builders often lose track of repos, deployments, prompts, versions, and unfinished work — causing wasted effort and abandoned products.',
    use: 'Discovers projects across GitHub, Vercel, email, exports, and local files; classifies state; prioritises repair; and creates a clear finish-path.',
    structure: 'Project registry, repo/deployment discovery, working-broken classifier, prompt vault, repair queue, status dashboard, export/reporting.',
    architecture: 'Local-first control centre with AI-assisted classification and structured state management. SSOT-friendly, modular, and suited to phased upgrades.',
    audience: 'Solo founders, indie hackers, AI builders, agencies, product teams with fragmented project portfolios.',
    features: [
      'Repo and deployment discovery',
      'Working / broken / stale classification',
      'Prompt and build history mapping',
      'Structured repair queue',
      'Project health dashboard'
    ],
    notes: 'One of the most commercially compelling products in the ecosystem — directly solves a painful, common operational problem.'
  },
  {
    id: 'extractor',
    category: 'rescue',
    name: '4P3X App Architecture Extractor',
    status: 'Active Product Build',
    type: 'Architecture Intelligence Tool',
    summary: 'A system for analysing apps and websites to extract architecture, workflows, UX patterns, data models, and reusable product logic without cloning proprietary assets.',
    problem: 'Teams often struggle to understand how existing apps are structured when planning their own original products.',
    use: 'Analyses app/site structure and generates original architecture blueprints, design logic, and implementation direction.',
    structure: 'Analysis engine, pattern extraction layer, workflow mapper, UX analyser, architecture output builder, export system.',
    architecture: 'Read/analyse/transform pipeline focused on architecture understanding. Safety boundaries prevent copying of protected materials.',
    audience: 'Founders, builders, agencies, product strategists, AI-assisted developers.',
    features: [
      'Workflow extraction',
      'Architecture mapping',
      'Data model insights',
      'Original blueprint generation',
      'Safe non-cloning rules enforced'
    ],
    notes: 'Sits at the boundary between product strategy, reverse architecture understanding, and original product generation.'
  },
  {
    id: 'build-control',
    category: 'rescue',
    name: 'AP3X Build Control OS™',
    status: 'Control Platform',
    type: 'Build Command Centre',
    summary: 'A structured build command centre for managing complex AI-assisted projects — controlling runs, prompts, errors, agents, and deployment state.',
    problem: 'Complex AI-assisted builds need a structured, run-isolated command system to prevent drift, errors, and uncontrolled changes.',
    use: 'Controls projects, tracks build runs, manages prompt vaults, classifies errors, coordinates agents, and forms the foundation for future SaaS generation.',
    structure: 'Dashboard, project registry, prompt vault, error centre, classifier, agent board, SaaS factory foundation.',
    architecture: 'Run-based SSOT-led local-first control system. Non-breaking upgrade discipline. Clear run boundaries.',
    audience: 'AI builders, product architects, development teams using structured AI-assisted workflows.',
    features: [
      'Build run tracking',
      'Prompt vault management',
      'Error classification & triage',
      'Agent coordination board',
      'SaaS factory foundation'
    ],
    notes: 'Acts as the operating system layer for all build and deployment activity in the 4P3X ecosystem.'
  },
  {
    id: 'bigv',
    category: 'industry',
    name: "Big V's Best Routes™",
    status: 'Industry Product',
    type: 'Safety / Route Intelligence PWA',
    summary: "Route intelligence for drivers who need legally suitable, vehicle-aware, safety-conscious routing — powered by 4P3X Intelligent AI.",
    problem: 'Standard route apps do not properly handle vehicle dimensions, road restrictions, legal suitability, route safety, or driver-specific constraints.',
    use: 'Helps drivers plan safer, more legally suitable routes based on vehicle type, route restrictions, and compliance guidance.',
    structure: 'Driver PWA, navigation dashboard, vehicle profile system, route intelligence layer, GraphHopper routing, MapLibre/OSM mapping, compliance AI, advisory specialist agents.',
    architecture: 'OSM + MapLibre + GraphHopper route stack with local-first fallback, modular vehicle config, and advisory safety/compliance intelligence.',
    audience: 'Commercial drivers, HGV operators, fleet managers, safety-conscious drivers.',
    features: [
      'Vehicle-aware routing',
      'Road restriction intelligence',
      'GraphHopper + OSM routing engine',
      'MapLibre mapping',
      'Advisory AI compliance agents',
      'Local-first fallback capability'
    ],
    notes: 'The AI is strictly advisory and explainable. It does not guarantee legal certainty. Human override is always available for safety-critical decisions.'
  },
  {
    id: 'federation',
    category: 'industry',
    name: "Big V's Best Routes Federation Control OS",
    status: 'Deployment Control Layer',
    type: 'Admin / Deployment Platform',
    summary: 'A control-plane system for deploying, monitoring, and managing Big V\'s Best Routes installations across devices and environments.',
    problem: 'A route intelligence product needs a structured way to install, monitor, and manage deployments across systems and devices.',
    use: 'Deploys, tracks, monitors, and manages Big V\'s Best Routes installations from a central control point.',
    structure: 'Install manager, deployment registry, monitoring dashboard, remote config, backend attachment logic.',
    architecture: 'Control-plane architecture that sits above individual product instances — manages lifecycle without affecting product operation.',
    audience: 'Fleet operators, deployment managers, administrators of Big V\'s Best Routes.',
    features: [
      'Install manager',
      'Deployment registry',
      'Monitoring dashboard',
      'Remote configuration',
      'Backend attachment control'
    ],
    notes: 'Designed to manage the Big V\'s Routes product family at scale without interfering with active driver sessions.'
  },
  {
    id: 'fourpaws',
    category: 'industry',
    name: 'Four Paws Training & Enrichment Academy',
    status: 'LMS / Training Product',
    type: 'Training / Learning Management System',
    summary: 'A clean digital learning product for dog-training businesses — delivering courses, lessons, quizzes, certificates, and payment-gated content.',
    problem: 'Training businesses need a clean, functional digital learning product without heavy LMS complexity or expensive third-party platforms.',
    use: 'Delivers dog-training courses, lessons, quizzes, progress tracking, certificates, and payment-gated learning.',
    structure: 'Course engine, Puppy Masterclass module, lesson structure, quiz system, certificate generation, admin importer, future CMS path.',
    architecture: 'Local-first static-compatible LMS with storage.js-style SSOT logic. Deployable without backend dependency.',
    audience: 'Dog owners, trainers, pet-training businesses, education product operators.',
    features: [
      'Puppy Masterclass MVP',
      'Quiz-gated progression',
      'Certificate generation',
      'Stripe link payment integration',
      'Future CMS builder path'
    ],
    notes: 'Strong proof point that the same SSOT + local-first discipline scales into education and training verticals.'
  },
  {
    id: 'quantum',
    category: 'industry',
    name: 'Quantum Compliance OS™',
    status: 'Specialist Compliance Product',
    type: 'Defensive Security / Compliance Platform',
    summary: 'A defensive platform for assessing security implementation quality, quantum-readiness, preventative controls, and compliance posture for organisations.',
    problem: 'Organisations need understandable, commercial-grade ways to assess future quantum-readiness and present security posture clearly.',
    use: 'Supports assessment, scoring, evidence packs, reporting, and client-facing outputs for defensive security and compliance work.',
    structure: 'Assessment engine, risk scoring, evidence packs, reporting, dashboard metrics, onboarding flow, consultant outputs.',
    architecture: 'Defensive-only architecture with strict safety boundaries, structured scoring layers, and report-generation logic.',
    audience: 'Security consultants, SME clients, compliance teams, security advisers.',
    features: [
      'Security implementation assessment',
      'Quantum-readiness scoring',
      'Client-ready report generation',
      'Evidence packs',
      'Demo-mode polish for presentations'
    ],
    notes: 'Must remain strictly defensive and compliance-oriented. No offensive tooling — ever.'
  },
  {
    id: 'anxiety-core',
    category: 'industry',
    name: 'Anxiety Core',
    status: 'Content / Wellbeing Project',
    type: 'Support / Wellbeing Product',
    summary: 'A mental wellbeing and anxiety support-oriented project with a digital presence, consistent publishing identity, and future AI-assisted support capability.',
    problem: 'People seeking anxiety support need clear, accessible, non-overwhelming digital guidance and content.',
    use: 'Supports content publishing, digital identity, and potential supportive AI-assisted experiences for anxiety and mental health.',
    structure: 'Landing pages, content system, posting framework, branding, and future support tooling.',
    architecture: 'Lightweight content/product architecture that can expand into a fuller wellbeing support product over time.',
    audience: 'People seeking anxiety-related support or content.',
    features: [
      'Consistent publishing identity',
      'Website presence',
      'Mental wellbeing content focus',
      'Foundation for future support product'
    ],
    notes: 'Sits slightly outside the heavy systems category and shows the broader range of the ecosystem beyond pure tech products.'
  },
  {
    id: 'onspace',
    category: 'factory',
    name: 'OnSpace Autonomous SaaS Factory Engine',
    status: 'Factory Foundation',
    type: 'SaaS Generation System',
    summary: 'A local-first frontend-only SaaS generation system designed to create deployable application foundations from structured, repeatable logic patterns.',
    problem: 'Many builders need repeatable ways to produce structured SaaS foundations quickly without losing architecture discipline.',
    use: 'Acts as a factory engine for generating structured app shells, onboarding flows, course/payment systems, and deployable frontends.',
    structure: 'storage.js SSOT, onboarding simulation, route logic, paywall system, content hierarchy, deployment-friendly frontend outputs.',
    architecture: 'Strict SSOT-led, no-backend-assumption frontend architecture designed for repeatability, clarity, and controlled generation.',
    audience: 'Builders, founders, white-label product developers, internal ecosystem projects.',
    features: [
      'Frontend-only SaaS generation',
      'SSOT-disciplined architecture',
      'Structured onboarding flows',
      'Paywall logic system',
      'White-label product potential'
    ],
    notes: 'Core foundation system for transforming repeatable patterns into future deployable products at scale.'
  },
  {
    id: 'ezsupabase',
    category: 'rescue',
    name: 'EZSUPABASE',
    status: 'Backend Planning Utility',
    type: 'Supabase / Backend Helper',
    summary: 'A structured helper for Supabase schema setup, migration planning, RLS clarity, and safe ordered SQL execution to remove backend confusion.',
    problem: 'Database and backend setup becomes confusing without ordered schema design, RLS clarity, and migration discipline.',
    use: 'Helps structure Supabase thinking, schema setup, migration planning, and backend management in a safe, ordered way.',
    structure: 'Schema planner, migration helper, RLS status logic, verification query patterns.',
    architecture: 'Backend planning utility focused on safe, ordered SQL and Supabase-aware product setup. No frontend dependency.',
    audience: 'Builders using Supabase, developers planning database schemas, anyone struggling with migration order.',
    features: [
      'Schema planning tool',
      'Safe migration order helper',
      'RLS status logic',
      'Verification query patterns',
      'Supabase-aware architecture guidance'
    ],
    notes: 'Designed to remove the friction and confusion from Supabase setup without replacing proper database discipline.'
  }
];

/* ────────────────────────────────────────────────────
   DOM REFS
──────────────────────────────────────────────────── */
const grid          = document.getElementById('projectGrid');
const modal         = document.getElementById('projectModal');
const modalContent  = document.getElementById('modalContent');
const filterButtons = document.querySelectorAll('.filter-btn');
const navToggle     = document.getElementById('navToggle');
const mainNav       = document.getElementById('mainNav');
const copyBtn       = document.getElementById('copyEmailBtn');
const copyConfirm   = document.getElementById('copyConfirm');

/* ────────────────────────────────────────────────────
   PROJECT RENDERING
──────────────────────────────────────────────────── */
function getPillClass(category) {
  const map = { ecosystem: '', rescue: 'green-pill', industry: 'purple-pill', factory: '' };
  return map[category] || '';
}

function renderProjects(filter = 'all') {
  const filtered = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter);

  if (filtered.length === 0) {
    grid.innerHTML = '<p style="color:var(--muted);padding:20px 0;">No projects found for this filter.</p>';
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <article class="project-card" data-category="${p.category}" role="listitem" tabindex="0"
             aria-label="${p.name} — click to view full specification">
      <div class="project-top">
        <span class="project-type-tag">${p.type}</span>
        <h3>${p.name}</h3>
      </div>
      <div class="project-meta">
        <span class="meta-pill ${getPillClass(p.category)}">${p.status}</span>
        <span class="meta-pill">${p.category}</span>
      </div>
      <p class="project-summary">${p.summary}</p>
      <div class="project-actions">
        <button class="btn btn-primary" data-project="${p.id}" aria-label="View full specification for ${p.name}">
          View Full Spec
        </button>
      </div>
    </article>
  `).join('');

  // Card click (anywhere on card)
  grid.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', e => {
      if (!e.target.closest('button')) {
        const btn = card.querySelector('[data-project]');
        if (btn) openModal(btn.dataset.project);
      }
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const btn = card.querySelector('[data-project]');
        if (btn) openModal(btn.dataset.project);
      }
    });
  });

  // Button clicks
  grid.querySelectorAll('[data-project]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openModal(btn.dataset.project);
    });
  });
}

/* ────────────────────────────────────────────────────
   MODAL
──────────────────────────────────────────────────── */
function openModal(projectId) {
  const p = projects.find(proj => proj.id === projectId);
  if (!p) return;

  modalContent.innerHTML = `
    <button class="modal-close" data-close="true" aria-label="Close full specification">✕</button>
    <p class="eyebrow gold">${p.type}</p>
    <h2>${p.name}</h2>
    <div class="modal-meta">
      <span class="meta-pill ${getPillClass(p.category)}">${p.status}</span>
      <span class="meta-pill">${p.category}</span>
    </div>
    <div class="modal-summary">${p.summary}</div>
    <div class="spec-grid">
      <div class="spec-box">
        <h4>Problem</h4>
        <p>${p.problem}</p>
      </div>
      <div class="spec-box">
        <h4>Primary Use</h4>
        <p>${p.use}</p>
      </div>
      <div class="spec-box">
        <h4>Structure</h4>
        <p>${p.structure}</p>
      </div>
      <div class="spec-box">
        <h4>Architecture</h4>
        <p>${p.architecture}</p>
      </div>
      <div class="spec-box">
        <h4>Audience</h4>
        <p>${p.audience}</p>
      </div>
      <div class="spec-box">
        <h4>Key Features</h4>
        <ul>
          ${p.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
      </div>
    </div>
    <div class="modal-note">
      <h4>Product Notes</h4>
      <p>${p.notes}</p>
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  // Re-bind close on dynamic close button
  modalContent.querySelector('.modal-close').addEventListener('click', closeModal);

  // Focus trap: focus first interactive element
  setTimeout(() => {
    const focusable = modal.querySelector('[data-close], button');
    if (focusable) focusable.focus();
  }, 50);
}

function closeModal() {
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// Overlay click
modal.addEventListener('click', e => {
  if (e.target.dataset.close === 'true') closeModal();
});

// ESC key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
});

/* ────────────────────────────────────────────────────
   FILTER
──────────────────────────────────────────────────── */
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

/* ────────────────────────────────────────────────────
   MOBILE NAV TOGGLE
──────────────────────────────────────────────────── */
if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close nav on link click
  mainNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ────────────────────────────────────────────────────
   COPY EMAIL
──────────────────────────────────────────────────── */
if (copyBtn && copyConfirm) {
  copyBtn.addEventListener('click', () => {
    const email = 'contact@kyzelkreates.co.uk';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(showCopyConfirm).catch(() => fallbackCopy(email));
    } else {
      fallbackCopy(email);
    }
  });
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.focus(); ta.select();
  try { document.execCommand('copy'); showCopyConfirm(); } catch(_) {}
  document.body.removeChild(ta);
}

function showCopyConfirm() {
  copyConfirm.classList.add('show');
  setTimeout(() => copyConfirm.classList.remove('show'), 3000);
}

/* ────────────────────────────────────────────────────
   SCROLL REVEAL
──────────────────────────────────────────────────── */
function initReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
}

/* ────────────────────────────────────────────────────
   ACTIVE NAV LINK (scroll spy, lightweight)
──────────────────────────────────────────────────── */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}` ? 'var(--text)' : '';
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => spy.observe(s));
}

/* ────────────────────────────────────────────────────
   INIT
──────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  initReveal();
  initScrollSpy();
});
