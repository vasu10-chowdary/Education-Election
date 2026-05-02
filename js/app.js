/**
 * app.js — Main application bootstrap, view routing, and sidebar
 * All data is embedded inline so the app works from file:/// without a server.
 */
'use strict';

// ─── State ────────────────────────────────────────────────────────────────────

var currentView = 'home';
var dykIndex = 0;

// ─── Bootstrap ───────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function() {
  // Expose global API for inline handlers
  window.APP = { switchView: switchView, startChat: startChat };
  window.QUIZ = { startQuiz: function(level) { startQuiz(level); } };

  applyTheme();
  setupNav();
  setupDarkModeToggle();
  setupSidebarToggle();
  setupApiKeyModal();
  initEducationModule();

  // Initialize modules with embedded data
  initQuiz(QUESTIONS_DATA);

  // Set default view
  var savedView = lsGet('last_view', 'home');
  switchView(savedView === 'home' ? 'home' : savedView);

  // Start DYK rotation
  rotateDYK();
  setInterval(rotateDYK, 12000);

  // Update sidebar info
  updateSidebarLevel();
});

// ─── View Routing ─────────────────────────────────────────────────────────────

/**
 * Switch to a named view panel
 * @param {string} name — 'home' | 'chat' | 'quiz' | 'map' | 'resources'
 */
function switchView(name) {
  currentView = name;
  lsSet('last_view', name);

  // Toggle view panels
  document.querySelectorAll('.view-panel').forEach(function(panel) {
    panel.classList.toggle('active', panel.id === 'view-' + name);
  });

  // Toggle nav active state
  document.querySelectorAll('.nav-item').forEach(function(item) {
    item.classList.toggle('active', item.dataset.view === name);
  });

  // Initialize view-specific modules
  if (name === 'chat') initChat();
  if (name === 'quiz') renderQuizLevelSelect();
  if (name === 'map') initMap();
  if (name === 'resources') { initChecklist(); renderFAQs(); }

  // Close mobile sidebar
  if (window.innerWidth < 768) {
    var sb = $id('sidebar');
    if (sb) sb.classList.remove('open');
  }
}

function startChat() {
  switchView('chat');
}

// ─── Navigation ───────────────────────────────────────────────────────────────

function setupNav() {
  document.querySelectorAll('.nav-item').forEach(function(item) {
    item.addEventListener('click', function() {
      var view = item.dataset.view;
      if (view) switchView(view);
    });
  });

  // Quick action buttons on home
  document.querySelectorAll('[data-action]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var action = btn.dataset.action;
      if (action === 'chat') switchView('chat');
      else if (action === 'quiz') switchView('quiz');
      else if (action === 'map') switchView('map');
      else if (action === 'checklist') switchView('resources');
    });
  });
}

// ─── Dark Mode ────────────────────────────────────────────────────────────────

function applyTheme() {
  var dark = lsGet('dark_mode', true);
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.classList.toggle('light', !dark);
}

function setupDarkModeToggle() {
  var toggle = $id('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function() {
      var isDark = document.documentElement.classList.toggle('dark');
      document.documentElement.classList.toggle('light', !isDark);
      lsSet('dark_mode', isDark);
      toggle.textContent = isDark ? '☀️' : '🌙';
    });
    // Set initial icon
    var isDark = lsGet('dark_mode', true);
    toggle.textContent = isDark ? '☀️' : '🌙';
  }
}

// ─── Sidebar Toggle (Mobile) ──────────────────────────────────────────────────

function setupSidebarToggle() {
  var menuBtn = $id('menu-toggle');
  var sidebar = $id('sidebar');
  var overlay = $id('sidebar-overlay');

  if (menuBtn) {
    menuBtn.addEventListener('click', function() {
      if (sidebar) sidebar.classList.toggle('open');
      if (overlay) overlay.classList.toggle('visible');
    });
  }
  if (overlay) {
    overlay.addEventListener('click', function() {
      if (sidebar) sidebar.classList.remove('open');
      overlay.classList.remove('visible');
    });
  }
}

// ─── Education Module (Home Page) ─────────────────────────────────────────────

function initEducationModule() {
  document.querySelectorAll('.edu-step-header').forEach(function(header) {
    header.addEventListener('click', function() {
      var step = header.closest('.edu-step');
      var content = step.querySelector('.edu-step-content');
      var icon = step.querySelector('.edu-step-icon');
      
      var isExpanded = step.classList.contains('expanded');
      
      // Close all other steps
      document.querySelectorAll('.edu-step').forEach(function(otherStep) {
        otherStep.classList.remove('expanded');
        var otherContent = otherStep.querySelector('.edu-step-content');
        var otherIcon = otherStep.querySelector('.edu-step-icon');
        if (otherContent) otherContent.style.maxHeight = null;
        if (otherIcon) otherIcon.textContent = '+';
      });

      // Toggle current step
      if (!isExpanded) {
        step.classList.add('expanded');
        if (content) content.style.maxHeight = content.scrollHeight + "px";
        if (icon) icon.textContent = '−';
      }
    });
  });
}

// ─── Did You Know ─────────────────────────────────────────────────────────────

function rotateDYK() {
  var el = $id('dyk-text');
  if (!el || typeof DYK_FACTS === 'undefined' || !DYK_FACTS.length) return;
  dykIndex = (dykIndex + 1) % DYK_FACTS.length;
  el.classList.remove('dyk-fact');
  void el.offsetWidth; // force reflow for animation restart
  el.classList.add('dyk-fact');
  el.textContent = DYK_FACTS[dykIndex].fact;
}

// ─── FAQs ─────────────────────────────────────────────────────────────────────

function renderFAQs() {
  var container = $id('faq-list');
  if (!container || typeof FAQ_DATA === 'undefined' || !FAQ_DATA.length) return;
  if (container.children.length > 0) return; // already rendered

  // Get unique categories
  var categories = [];
  FAQ_DATA.forEach(function(f) {
    if (categories.indexOf(f.category) === -1) categories.push(f.category);
  });

  container.innerHTML = categories.map(function(cat) {
    var faqsHtml = FAQ_DATA.filter(function(f) { return f.category === cat; }).map(function(faq) {
      return '<div class="faq-item" id="faq-' + faq.id + '">' +
               '<button class="faq-question" aria-expanded="false">' +
                 '<span>' + faq.question + '</span>' +
                 '<span class="faq-chevron">▾</span>' +
               '</button>' +
               '<div class="faq-answer hidden">' + faq.answer + '</div>' +
             '</div>';
    }).join('');
    
    return '<div class="faq-category">' +
             '<h3 class="faq-cat-title">' + cat + '</h3>' +
             faqsHtml +
           '</div>';
  }).join('');

  // Accordion behaviour
  container.querySelectorAll('.faq-question').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var item = btn.closest('.faq-item');
      var answer = item.querySelector('.faq-answer');
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      // Collapse all
      container.querySelectorAll('.faq-answer').forEach(function(a) { a.classList.add('hidden'); });
      container.querySelectorAll('.faq-question').forEach(function(b) { b.setAttribute('aria-expanded', 'false'); });
      // Expand clicked if was collapsed
      if (!expanded) {
        answer.classList.remove('hidden');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

// ─── Gemini API Key Modal ─────────────────────────────────────────────────────

function setupApiKeyModal() {
  var openBtn = $id('set-api-key-btn');
  var modal = $id('api-key-modal');
  var closeBtn = $id('modal-close');
  var saveBtn = $id('save-api-key');
  var input = $id('api-key-input');
  var clearBtn = $id('clear-api-key');

  // Pre-fill if already set
  var existing = lsGet('gemini_api_key', '');
  if (input && existing) {
    input.value = existing;
  }

  if (openBtn) openBtn.addEventListener('click', function() { if (modal) modal.classList.remove('hidden'); });
  if (closeBtn) closeBtn.addEventListener('click', function() { if (modal) modal.classList.add('hidden'); });
  if (modal) modal.addEventListener('click', function(e) { if (e.target === modal) modal.classList.add('hidden'); });

  if (saveBtn) {
    saveBtn.addEventListener('click', function() {
      var key = input ? input.value.trim() : '';
      if (key) {
        lsSet('gemini_api_key', key);
        showToast('✅ Gemini API key saved! AI responses are now enhanced.', 'success');
      } else {
        showToast('⚠️ Please enter a valid API key.', 'warn');
      }
      if (modal) modal.classList.add('hidden');
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', function() {
      lsSet('gemini_api_key', null);
      if (input) input.value = '';
      showToast('🗑️ API key cleared. Using offline knowledge base.', 'info');
      if (modal) modal.classList.add('hidden');
    });
  }
}

// ─── Toast Notifications ──────────────────────────────────────────────────────

function showToast(msg, type) {
  type = type || 'info';
  var container = $id('toast-container');
  if (!container) return;
  var toast = document.createElement('div');
  toast.className = 'toast toast-' + type;
  toast.innerHTML = msg;
  container.appendChild(toast);
  setTimeout(function() { toast.remove(); }, 3200);
}
window.showToast = showToast; // Export globally for chat/map

// ─── Sidebar Level Badge ──────────────────────────────────────────────────────

function updateSidebarLevel() {
  var level = lsGet('user_level', 'beginner');
  var badge = $id('sidebar-level');
  var map = { beginner: '🌱 Beginner', intermediate: '📘 Intermediate', advanced: '🎓 Advanced' };
  if (badge) badge.textContent = map[level] || '🌱 Beginner';
}
