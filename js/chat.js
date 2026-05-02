/**
 * chat.js — Conversational AI engine for ElectBot
 */
'use strict';

var _chatLevel = 'beginner';
var _onboardingDone = false;
var _onboardingStep = 0;
var _conversationHistory = [];
var _chatMessageCount = 0;
var _chatInitialized = false;

var ONBOARDING_FLOW = [
  {
    ask: "👋 Welcome! I'm **ElectBot** — your personal guide to the Indian election process.\n\nBefore we start, have you voted in an election before?",
    options: ['Yes, I have voted before', 'No, first-time voter', 'Not yet eligible (under 18)'],
    handle: function(ans) {
      if (ans.indexOf('Yes') !== -1) { _onboardingStep = 2; }
      else if (ans.indexOf('18)') !== -1) { _onboardingStep = 99; }
    }
  },
  {
    ask: "Great! How familiar are you with the Indian election process?",
    options: ['I know the basics', 'I know a fair amount', 'I am quite knowledgeable'],
    handle: function(ans) {
      if (ans.indexOf('basics') !== -1) _chatLevel = 'beginner';
      else if (ans.indexOf('fair') !== -1) _chatLevel = 'intermediate';
      else if (ans.indexOf('knowledgeable') !== -1) _chatLevel = 'advanced';
    }
  },
  {
    ask: "Perfect! What would you like to learn about today?",
    options: ['Voter registration', 'How to vote (EVM/VVPAT)', 'Election bodies', 'Rural voting guide 🌾', 'Take a quiz 🧠'],
    handle: function(ans) {}
  }
];

function initChat() {
  _chatLevel = lsGet('user_level', 'beginner');
  _onboardingDone = lsGet('onboarding_done', false);
  _conversationHistory = [];
  _chatMessageCount = 0;

  var input = $id('chat-input');
  var sendBtn = $id('chat-send');
  var clearBtn = $id('chat-clear');

  if (_chatInitialized) return;
  _chatInitialized = true;

  if (sendBtn) sendBtn.addEventListener('click', _handleSend);
  if (clearBtn) clearBtn.addEventListener('click', _clearChat);
  if (input) input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); _handleSend(); }
  });

  _renderWelcome();
}

function _renderWelcome() {
  var history = $id('chat-history');
  if (history) history.innerHTML = '';
  if (_onboardingDone) {
    _addBotMessage("Welcome back! 👋 I'm **ElectBot**. Your level is set to **" + _chatLevel + "**.\n\nAsk me anything about Indian elections, or try:\n- `/quiz` — take a quiz\n- `/checklist` — voting checklist\n- `/map` — find your polling booth\n- `/faq` — browse FAQs\n- `/reset` — reset your profile");
  } else {
    _onboardingStep = 0;
    _askOnboardingStep();
  }
}

function _askOnboardingStep() {
  if (_onboardingStep >= ONBOARDING_FLOW.length) { _completeOnboarding(); return; }
  var step = ONBOARDING_FLOW[_onboardingStep];
  _addBotMessage(step.ask, step.options);
}

function _completeOnboarding() {
  _onboardingDone = true;
  lsSet('onboarding_done', true);
  lsSet('user_level', _chatLevel);
  var lvlNames = { beginner: '🌱 Beginner', intermediate: '📘 Intermediate', advanced: '🎓 Advanced' };
  _addBotMessage("✅ Profile set! You're at **" + (lvlNames[_chatLevel] || '🌱 Beginner') + "** level.\n\nI'll tailor all my explanations accordingly. Feel free to ask any question!\n\n💡 Type `/help` to see all commands.");
  _updateLevelBadge();
}

function _handleSend() {
  var input = $id('chat-input');
  if (!input) return;
  var raw = input.value.trim();
  if (!raw) {
    _addBotMessage("⚠️ Please type a question or choose an option above.");
    return;
  }
  input.value = '';
  var userText = sanitize(raw);
  _addUserMessage(userText);
  _chatMessageCount++;

  if (!_onboardingDone && _onboardingStep < ONBOARDING_FLOW.length) {
    _handleOnboardingAnswer(raw);
    return;
  }

  var typingId = _showTyping();
  setTimeout(function() {
    _removeTyping(typingId);
    _processMessage(raw).then(function(response) {
      _addBotMessage(response.text, response.options);
      _conversationHistory.push({ role: 'user', parts: [{ text: raw }] });
      _conversationHistory.push({ role: 'model', parts: [{ text: response.text }] });
      if (_conversationHistory.length > 20) _conversationHistory = _conversationHistory.slice(-20);
    });
  }, 600 + Math.random() * 600);
}

function _handleOnboardingAnswer(answer) {
  var step = ONBOARDING_FLOW[_onboardingStep];
  step.handle(answer);
  if (_onboardingStep === 99) {
    _addBotMessage("No worries! 🌱 You can still learn about elections now, and you can **pre-register at age 17**!\n\nI'll set your level to **Beginner**.");
    _chatLevel = 'beginner';
    _completeOnboarding();
    return;
  }
  if (_onboardingStep === 2) {
    var topicMap = { 'registration': 'registration', 'how to vote': 'voting', 'evm': 'voting', 'election bodies': 'bodies', 'rural': 'rural', 'quiz': null };
    var keys = Object.keys(topicMap);
    for (var i = 0; i < keys.length; i++) {
      if (answer.toLowerCase().indexOf(keys[i]) !== -1) {
        if (keys[i] === 'quiz') {
          _onboardingStep++;
          _completeOnboarding();
          setTimeout(function() { switchView('quiz'); }, 300);
          return;
        }
        if (topicMap[keys[i]]) {
          var topic = topicMap[keys[i]];
          _onboardingStep++;
          _completeOnboarding();
          setTimeout(function() { _addBotMessage(getResponse(topic, _chatLevel)); }, 400);
          return;
        }
      }
    }
  }
  _onboardingStep++;
  _askOnboardingStep();
}

function _processMessage(msg) {
  var lower = msg.toLowerCase().trim();
  if (lower === '/quiz' || lower === 'quiz') { switchView('quiz'); return Promise.resolve({ text: "🧠 Opening the Quiz!" }); }
  if (lower === '/checklist' || lower === 'checklist') { switchView('resources'); return Promise.resolve({ text: "✅ Opening the Checklist!" }); }
  if (lower === '/map' || lower === 'map' || lower === 'find booth' || lower === '/location') { switchView('map'); return Promise.resolve({ text: "🗺️ Opening the Polling Station Finder!" }); }
  if (lower === '/faq' || lower === 'faq') { switchView('resources'); return Promise.resolve({ text: "📖 Opening the FAQ section!" }); }
  if (lower === '/reset' || lower === 'reset') {
    _onboardingDone = false; _onboardingStep = 0;
    lsSet('onboarding_done', false); lsSet('user_level', 'beginner');
    setTimeout(function() { _clearChat(); _renderWelcome(); }, 200);
    return Promise.resolve({ text: "🔄 Resetting your profile..." });
  }
  if (lower === '/help' || lower === 'help') {
    return Promise.resolve({ text: "**Available Commands:**\n\n- `/quiz` — Start the election quiz\n- `/checklist` — View the first-voter checklist\n- `/map` — Find your polling station\n- `/faq` — Browse FAQs\n- `/reset` — Reset your profile\n- `/location` — Open polling station finder\n\n**You can also ask questions like:**\n- \"How do I register to vote?\"\n- \"What is NOTA?\"\n- \"How do village voters find their booth?\"\n- \"What to do on polling day?\"" });
  }
  if (/^(hi|hello|hey|namaste|hola|howdy|good (morning|evening|afternoon))/i.test(lower)) {
    return Promise.resolve({ text: randomFrom(QUICK_RESPONSES.greet) });
  }
  if (/\b(thanks|thank you|thx|ty|dhanyavad)\b/i.test(lower)) {
    return Promise.resolve({ text: QUICK_RESPONSES.thanks });
  }
  if (/\b(bye|goodbye|see you|exit|quit)\b/i.test(lower)) {
    return Promise.resolve({ text: QUICK_RESPONSES.bye });
  }
  var intent = detectIntent(msg);
  if (intent) { return Promise.resolve({ text: getResponse(intent, _chatLevel) }); }

  return _callGeminiAPI(msg).then(function(geminiResponse) {
    if (geminiResponse) return { text: geminiResponse };
    return { text: QUICK_RESPONSES.unclear, options: ['How to register to vote?', 'What is EVM?', 'What is NOTA?', 'Rural voting guide 🌾', 'Take a quiz 🧠'] };
  });
}

function _callGeminiAPI(userMessage) {
  var apiKey = lsGet('gemini_api_key', null);
  if (!apiKey) return Promise.resolve(null);
  var systemPrompt = 'You are ElectBot, an AI assistant for Indian election process education. User level: ' + _chatLevel + '. Provide unbiased, factual, educational responses about Indian elections only. Keep responses concise. NEVER give political opinions.';

  return fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=' + apiKey, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemPrompt }] },
      contents: _conversationHistory.slice(-6).concat([{ role: 'user', parts: [{ text: userMessage }] }]),
      generationConfig: { temperature: 0.7, maxOutputTokens: 512 }
    })
  }).then(function(res) {
    if (!res.ok) return null;
    return res.json();
  }).then(function(data) {
    if (!data) return null;
    return data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0] ? data.candidates[0].content.parts[0].text : null;
  }).catch(function() { return null; });
}

function _addBotMessage(text, options) {
  options = options || [];
  var history = $id('chat-history');
  if (!history) return;
  var wrap = document.createElement('div');
  wrap.className = 'chat-message bot';
  var optionsHtml = '';
  if (options.length) {
    optionsHtml = '<div class="msg-options">' + options.map(function(o) { return '<button class="msg-opt-btn btn-ripple" data-opt="' + sanitize(o) + '">' + o + '</button>'; }).join('') + '</div>';
  }
  wrap.innerHTML = '<div class="msg-avatar bot-avatar">🤖</div><div class="msg-bubble bot-bubble"><div class="msg-content">' + renderMarkdown(text) + '</div>' + optionsHtml + '</div>';

  wrap.querySelectorAll('.msg-opt-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var opt = btn.dataset.opt;
      _addUserMessage(opt);
      wrap.querySelectorAll('.msg-opt-btn').forEach(function(b) { b.disabled = true; });
      setTimeout(function() {
        var typingId = _showTyping();
        setTimeout(function() {
          _removeTyping(typingId);
          if (!_onboardingDone) { _handleOnboardingAnswer(opt); return; }
          _processMessage(opt).then(function(resp) { _addBotMessage(resp.text, resp.options || []); });
        }, 500);
      }, 100);
    });
  });
  history.appendChild(wrap);
  scrollToBottom(history);
}

function _addUserMessage(text) {
  var history = $id('chat-history');
  if (!history) return;
  var wrap = document.createElement('div');
  wrap.className = 'chat-message user';
  wrap.innerHTML = '<div class="msg-bubble user-bubble"><div class="msg-content">' + sanitize(text) + '</div></div><div class="msg-avatar user-avatar">👤</div>';
  history.appendChild(wrap);
  scrollToBottom(history);
}

function _showTyping() {
  var history = $id('chat-history');
  if (!history) return null;
  var id = 'typing-' + Date.now();
  var el = document.createElement('div');
  el.className = 'chat-message bot';
  el.id = id;
  el.innerHTML = '<div class="msg-avatar bot-avatar">🤖</div><div class="msg-bubble bot-bubble"><div class="typing-indicator"><span></span><span></span><span></span></div></div>';
  history.appendChild(el);
  scrollToBottom(history);
  return id;
}

function _removeTyping(id) { if (id) { var el = document.getElementById(id); if (el) el.remove(); } }

function _clearChat() {
  var history = $id('chat-history');
  if (history) history.innerHTML = '';
  _conversationHistory = [];
  _chatMessageCount = 0;
  _chatInitialized = false;
}

function _updateLevelBadge() {
  var badge = $id('sidebar-level');
  if (!badge) return;
  var map = { beginner: '🌱 Beginner', intermediate: '📘 Intermediate', advanced: '🎓 Advanced' };
  badge.textContent = map[_chatLevel] || '🌱 Beginner';
}
