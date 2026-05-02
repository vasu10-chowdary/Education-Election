/**
 * checklist.js — First-voter checklist and eligibility wizard
 */
'use strict';

var CHECKLIST_ITEMS = [
  { id: 'cl_reg', text: 'Check that my name is on the electoral roll', tip: 'Visit voters.eci.gov.in or call 1950' },
  { id: 'cl_id', text: 'Carry Voter ID card or an alternative photo ID', tip: '12 IDs accepted: Aadhaar, Passport, PAN, DL, etc.' },
  { id: 'cl_booth', text: 'Know the location of my polling booth', tip: 'Check your Voter ID card or the ECI portal' },
  { id: 'cl_time', text: 'Check polling hours (usually 7 AM – 6 PM)', tip: 'Hours can vary by constituency — verify on ECI site' },
  { id: 'cl_holiday', text: 'Confirm election day is a public holiday at work', tip: 'Election day is a declared holiday for most employees' },
  { id: 'cl_ink', text: 'Remember — indelible ink will be applied to my finger', tip: 'Left index finger is marked to prevent double voting' },
  { id: 'cl_evm', text: "Know which candidate's symbol to look for on the EVM", tip: 'Symbols are unique per candidate — check the sample ballot' },
  { id: 'cl_vvpat', text: 'Know about VVPAT — it will show my vote for 7 seconds', tip: 'The paper slip confirms your vote — normal behaviour' },
  { id: 'cl_quiet', text: 'Understand the Silent Period — no campaigning 48h before poll', tip: 'Discussing politics is fine; public rallies are prohibited' },
  { id: 'cl_rights', text: 'Know I can report violations via cVIGIL app or call 1950', tip: 'Real-time election violation reporting tool by ECI' }
];

var WIZARD_STEPS = [
  { id: 'w_citizen', question: 'Are you an Indian citizen?', options: ['Yes', 'No'], failOn: 'No', failMsg: "❌ Only Indian citizens can vote in Indian elections. NRIs with Indian passports who haven't taken foreign citizenship can register as Overseas Voters." },
  { id: 'w_age', question: 'Are you 18 years of age or older?', options: ['Yes, I am 18+', 'No, I am below 18'], failOn: 'No, I am below 18', failMsg: '⏳ You must be at least 18 years old to vote. You can pre-register at 17!' },
  { id: 'w_registered', question: 'Is your name on the electoral roll in your area?', options: ['Yes', 'No / Not sure'], failOn: 'No / Not sure', failMsg: '📝 You need to register first! Visit <a href="https://voters.eci.gov.in" target="_blank">voters.eci.gov.in</a> and fill Form 6.' },
  { id: 'w_disqualified', question: 'Have you been declared of unsound mind by a court, or disqualified for electoral offences?', options: ['No (I am eligible)', 'Yes'], failOn: 'Yes', failMsg: '⚖️ Persons declared of unsound mind or disqualified under election laws are not eligible to vote.' }
];

var _wizardStep = 0;
var _checklistState = {};

function initChecklist() {
  _checklistState = lsGet('checklist', {});
  var container = $id('checklist-content');
  if (!container) return;

  container.innerHTML =
    '<div class="checklist-view">' +
      '<div class="checklist-tabs">' +
        '<button class="tab-btn active" id="tab-checklist" data-tab="checklist">✅ Voting Checklist</button>' +
        '<button class="tab-btn" id="tab-wizard" data-tab="wizard">🧩 Am I Eligible?</button>' +
      '</div>' +
      '<div id="tab-panel-checklist" class="tab-panel">' + _renderChecklistPanel() + '</div>' +
      '<div id="tab-panel-wizard" class="tab-panel hidden"><div id="wizard-content"></div></div>' +
    '</div>';

  _attachChecklistHandlers();

  document.querySelectorAll('.tab-btn').forEach(function(btn) {
    btn.addEventListener('click', function() { _switchTab(btn.dataset.tab); });
  });
}

function _renderChecklistPanel() {
  var completed = Object.values(_checklistState).filter(Boolean).length;
  var total = CHECKLIST_ITEMS.length;
  var pct = Math.round((completed / total) * 100);

  return '<div class="checklist-panel">' +
    '<div class="checklist-header">' +
      '<h2 class="section-title">📋 First-Voter Checklist</h2>' +
      '<p class="section-subtitle">Check off each item before heading to vote!</p>' +
      '<div class="checklist-progress-wrap">' +
        '<div class="checklist-pct">' + pct + '% ready</div>' +
        '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '</div>' +
    '</div>' +
    '<ul class="checklist-list" id="checklist-list">' +
      CHECKLIST_ITEMS.map(function(item) {
        return '<li class="checklist-item ' + (_checklistState[item.id] ? 'checked' : '') + '" id="item-' + item.id + '">' +
          '<label class="checklist-label">' +
            '<input type="checkbox" class="checklist-cb" data-id="' + item.id + '"' + (_checklistState[item.id] ? ' checked' : '') + ' />' +
            '<span class="checkmark"></span>' +
            '<div class="item-content"><span class="item-text">' + item.text + '</span><span class="item-tip">💡 ' + item.tip + '</span></div>' +
          '</label>' +
        '</li>';
      }).join('') +
    '</ul>' +
    '<div class="checklist-actions">' +
      '<button class="btn btn-outline btn-ripple" id="reset-checklist">🔄 Reset All</button>' +
      (completed === total ? '<div class="ready-badge">🎉 You\'re ready to vote!</div>' : '') +
    '</div>' +
  '</div>';
}

function _attachChecklistHandlers() {
  document.querySelectorAll('.checklist-cb').forEach(function(cb) {
    cb.addEventListener('change', function() {
      var id = cb.dataset.id;
      _checklistState[id] = cb.checked;
      lsSet('checklist', _checklistState);
      var item = document.getElementById('item-' + id);
      if (item) item.classList.toggle('checked', cb.checked);
      _updateChecklistProgress();
    });
  });

  var resetBtn = $id('reset-checklist');
  if (resetBtn) {
    resetBtn.addEventListener('click', function() {
      _checklistState = {};
      lsSet('checklist', {});
      document.querySelectorAll('.checklist-cb').forEach(function(cb) { cb.checked = false; });
      document.querySelectorAll('.checklist-item').forEach(function(el) { el.classList.remove('checked'); });
      _updateChecklistProgress();
    });
  }
}

function _updateChecklistProgress() {
  var completed = Object.values(_checklistState).filter(Boolean).length;
  var total = CHECKLIST_ITEMS.length;
  var pct = Math.round((completed / total) * 100);
  var fill = document.querySelector('#tab-panel-checklist .progress-fill');
  var pctEl = document.querySelector('#tab-panel-checklist .checklist-pct');
  if (fill) fill.style.width = pct + '%';
  if (pctEl) pctEl.textContent = pct + '% ready';
}

function _startWizard() {
  _wizardStep = 0;
  _renderWizardStep();
}

function _renderWizardStep() {
  var container = $id('wizard-content');
  if (!container) return;

  if (_wizardStep >= WIZARD_STEPS.length) {
    container.innerHTML =
      '<div class="wizard-success">' +
        '<div class="wizard-icon">🎉</div>' +
        '<h3>You are Eligible to Vote!</h3>' +
        '<p>Congratulations! Based on your answers, you meet all eligibility criteria.</p>' +
        '<p>Make sure your name is on the electoral roll at <a href="https://voters.eci.gov.in" target="_blank">voters.eci.gov.in</a></p>' +
        '<button class="btn btn-accent btn-ripple" id="wizard-restart">🔄 Start Over</button>' +
      '</div>';
    $id('wizard-restart').addEventListener('click', _startWizard);
    return;
  }

  var step = WIZARD_STEPS[_wizardStep];
  var totalSteps = WIZARD_STEPS.length;
  container.innerHTML =
    '<div class="wizard-step">' +
      '<div class="wizard-meta"><span>Step ' + (_wizardStep + 1) + ' of ' + totalSteps + '</span>' +
        '<div class="progress-bar" style="width:180px;display:inline-block;margin-left:12px"><div class="progress-fill" style="width:' + ((_wizardStep / totalSteps) * 100) + '%"></div></div>' +
      '</div>' +
      '<div class="wizard-card card">' +
        '<p class="wizard-question">' + step.question + '</p>' +
        '<div class="wizard-options">' +
          step.options.map(function(opt) {
            return '<button class="wizard-opt btn btn-outline btn-ripple" data-opt="' + opt + '">' + opt + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</div>';

  container.querySelectorAll('.wizard-opt').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var answer = btn.dataset.opt;
      if (answer === step.failOn) {
        container.innerHTML =
          '<div class="wizard-fail">' +
            '<div class="wizard-icon">⚠️</div>' +
            '<p class="wizard-fail-msg">' + step.failMsg + '</p>' +
            '<button class="btn btn-outline btn-ripple" id="wizard-restart">🔄 Try Again</button>' +
          '</div>';
        $id('wizard-restart').addEventListener('click', _startWizard);
      } else {
        _wizardStep++;
        _renderWizardStep();
      }
    });
  });
}

function _switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(function(b) { b.classList.toggle('active', b.dataset.tab === tab); });
  document.querySelectorAll('.tab-panel').forEach(function(p) { p.classList.toggle('hidden', !p.id.endsWith(tab)); });
  if (tab === 'wizard') {
    var wc = $id('wizard-content');
    if (wc && !wc.innerHTML.trim()) _startWizard();
  }
}
