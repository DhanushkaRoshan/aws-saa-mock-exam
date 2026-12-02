#!/usr/bin/env node
// Validates the question bank: node tools/validate.js
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const qdir = path.join(root, 'js', 'questions');
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'js', 'bank.js'), 'utf8'), ctx);
ctx.QB = ctx.window.QB;

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const files = fs.readdirSync(qdir).filter(f => f.endsWith('.js')).sort();
const errors = [];

for (const f of files) {
  if (!html.includes('js/questions/' + f)) errors.push(`${f}: not referenced in index.html`);
  try {
    vm.runInContext(fs.readFileSync(path.join(qdir, f), 'utf8'), ctx, { filename: f });
  } catch (e) {
    errors.push(`${f}: ${e.message}`);
  }
}
const missing = [...html.matchAll(/js\/questions\/([\w-]+\.js)/g)].map(m => m[1]).filter(f => !files.includes(f));
missing.forEach(f => errors.push(`${f}: referenced in index.html but missing`));

const qs = ctx.window.QB.questions;
const ids = new Set();
const texts = new Map();
const domains = {};
let multi = 0;

for (const q of qs) {
  const where = q.id;
  if (ids.has(q.id)) errors.push(`${where}: duplicate id`);
  ids.add(q.id);
  domains[q.domain] = (domains[q.domain] || 0) + 1;
  if (!['Secure', 'Resilient', 'Performance', 'Cost'].includes(q.domain)) errors.push(`${where}: bad domain ${q.domain}`);
  if (typeof q.q !== 'string' || q.q.length < 20) errors.push(`${where}: question text too short`);
  if (!Array.isArray(q.options) || q.options.length < 4) errors.push(`${where}: needs at least 4 options`);
  else {
    if (new Set(q.options).size !== q.options.length) errors.push(`${where}: duplicate options`);
    q.options.forEach((o, i) => { if (typeof o !== 'string' || !o.trim()) errors.push(`${where}: empty option ${i}`); });
  }
  if (!q.answer.length || new Set(q.answer).size !== q.answer.length) errors.push(`${where}: bad answer list`);
  q.answer.forEach(a => {
    if (!Number.isInteger(a) || a < 0 || a >= (q.options || []).length) errors.push(`${where}: answer index ${a} out of range`);
  });
  if (q.multi) {
    multi++;
    if (q.answer.length < 2) errors.push(`${where}: multi question needs 2+ answers`);
    if (q.options.length < q.answer.length + 2) errors.push(`${where}: multi question needs more distractors`);
  }
  if (!q.explanation || q.explanation.length < 20) errors.push(`${where}: missing explanation`);
  const key = q.q.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  if (texts.has(key)) errors.push(`${where}: same question text as ${texts.get(key)}`);
  else texts.set(key, q.id);
}

console.log(`Files: ${files.length}`);
console.log(`Questions: ${qs.length} (multiple response: ${multi})`);
console.log('By domain:', domains);
if (errors.length) {
  console.log(`\n${errors.length} problem(s):`);
  errors.forEach(e => console.log('  - ' + e));
  process.exit(1);
}
console.log('\nAll questions valid.');
