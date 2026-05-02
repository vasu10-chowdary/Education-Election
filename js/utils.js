/**
 * utils.js — Shared utility helpers for ElectBot
 * Covers: DOM helpers, localStorage wrappers, text formatting, sanitization
 */
'use strict';

// Global namespace
var ElectBot = window.ElectBot || {};
window.ElectBot = ElectBot;

// ─── DOM Helpers ─────────────────────────────────────────────────────────────
function $id(id) { return document.getElementById(id); }
function $qs(sel) { return document.querySelector(sel); }
function $qsa(sel) { return document.querySelectorAll(sel); }

function createElement(tag, opts) {
  opts = opts || {};
  var el = document.createElement(tag);
  if (opts.cls) el.className = opts.cls;
  if (opts.id) el.id = opts.id;
  if (opts.html) el.innerHTML = opts.html;
  if (opts.attrs) { Object.keys(opts.attrs).forEach(function(k) { el.setAttribute(k, opts.attrs[k]); }); }
  return el;
}

function scrollToBottom(el) { el.scrollTop = el.scrollHeight; }

// ─── LocalStorage Helpers ─────────────────────────────────────────────────────
function lsSet(key, value) {
  try { localStorage.setItem('electbot_' + key, JSON.stringify(value)); } catch (e) { }
}
function lsGet(key, defaultVal) {
  if (defaultVal === undefined) defaultVal = null;
  try { var raw = localStorage.getItem('electbot_' + key); return raw !== null ? JSON.parse(raw) : defaultVal; } catch (e) { return defaultVal; }
}
function lsRemove(key) {
  try { localStorage.removeItem('electbot_' + key); } catch (e) { }
}

// ─── Text & Formatting Helpers ────────────────────────────────────────────────
function renderMarkdown(text) {
  if (!text) return '';
  var html = text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/^\d+\.\s(.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/gs, function(match) { return '<ul>' + match + '</ul>'; })
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>');
  return '<p>' + html + '</p>';
}

function sanitize(str) {
  var div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function truncate(text, maxLen) {
  maxLen = maxLen || 100;
  return text.length > maxLen ? text.slice(0, maxLen) + '...' : text;
}

function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ─── Timing Utilities ─────────────────────────────────────────────────────────
function debounce(fn, delay) {
  var timer;
  return function() {
    var args = arguments;
    clearTimeout(timer);
    timer = setTimeout(function() { fn.apply(null, args); }, delay);
  };
}

function sleep(ms) {
  return new Promise(function(resolve) { setTimeout(resolve, ms); });
}

// ─── Array Utilities ──────────────────────────────────────────────────────────
function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

// ─── Misc ─────────────────────────────────────────────────────────────────────
function scoreBadge(pct) {
  if (pct >= 90) return { label: '🏆 Election Expert', cls: 'badge-gold' };
  if (pct >= 70) return { label: '🥈 Informed Citizen', cls: 'badge-silver' };
  if (pct >= 50) return { label: '🥉 Civic Learner', cls: 'badge-bronze' };
  return { label: '📚 Beginner Voter', cls: 'badge-basic' };
}

function levelDisplay(level) {
  var map = { beginner: '🌱 Beginner', intermediate: '📘 Intermediate', advanced: '🎓 Advanced' };
  return map[level] || '🌱 Beginner';
}
