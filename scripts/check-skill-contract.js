#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const skillPath = 'skills/best-effort-delivery/SKILL.md';
const skillDir = path.dirname(path.join(root, skillPath));
let failed = false;

function fail(message) {
  console.error(message);
  failed = true;
}

function read(relativePath) {
  try {
    return fs.readFileSync(path.join(root, relativePath), 'utf8');
  } catch (error) {
    fail(`${relativePath}: ${error.message}`);
    return '';
  }
}

const skill = read(skillPath);
const samplePath = 'skills/best-effort-delivery/references/sample.html';
const sample = read(samplePath);

const requiredFiles = [
  '.claude-plugin/plugin.json',
  '.claude-plugin/marketplace.json',
  'README.md',
  'README-zh.md',
  'CONTRIBUTING.md',
  'LICENSE',
  samplePath,
  'skills/best-effort-delivery/references/langgraph-hitl-pattern-notes.md'
];

for (const relativePath of requiredFiles) {
  if (!fs.existsSync(path.join(root, relativePath))) fail(`Required file is missing: ${relativePath}`);
}

for (const match of skill.matchAll(/\]\((references\/[^)#]+)(?:#[^)]+)?\)/g)) {
  const absolutePath = path.join(skillDir, match[1]);
  if (!fs.existsSync(absolutePath)) fail(`SKILL.md links to missing reference: ${match[1]}`);
}

const publicMarkdown = [
  'README.md',
  'README-zh.md',
  'CONTRIBUTING.md',
  'docs/en/examples.md',
  'docs/en/design-philosophy.md',
  'docs/en/agent-portability.md',
  'docs/en/platform-native.md',
  'docs/en/skill-progressive-loading.md',
  'docs/zh/examples.md',
  'docs/zh/design-philosophy.md'
];

for (const relativePath of publicMarkdown) {
  const content = read(relativePath);
  const base = path.dirname(path.join(root, relativePath));
  for (const match of content.matchAll(/\]\((?!https?:|mailto:|#)([^)#]+)(?:#[^)]+)?\)/g)) {
    const target = path.resolve(base, decodeURIComponent(match[1]));
    if (!fs.existsSync(target)) fail(`${relativePath} links to missing file: ${match[1]}`);
  }
}

const englishSections = (read('README.md').match(/^## /gm) || []).length;
const chineseSections = (read('README-zh.md').match(/^## /gm) || []).length;
if (englishSections !== chineseSections) {
  fail(`README section counts differ: English=${englishSections}, Chinese=${chineseSections}`);
}

const skillContracts = [
  ['exactly two tiers', /exactly one of two tiers/i],
  ['high-confidence direct landing', /High confidence[\s\S]{0,180}source-of-truth/i],
  ['low-confidence HTML routing', /Low confidence[\s\S]{0,180}interactive HTML/i],
  ['uncertainty defaults low', /Default uncertain work to low confidence/i],
  ['temporary directory', /operating system's temporary directory/i],
  ['artifact outside repository', /never in the repository/i],
  ['concrete option count', /two to four concrete options/i],
  ['recommended default', /first option as recommended and preselect it/i],
  ['evidence per question', /evidence excerpt for every question/i],
  ['JSON schema', /`id`, `target`, `choice`, `choiceLabel`, and `other`/],
  ['idempotent resume', /Resume Idempotently/i],
  ['stale evidence check', /evidence still match the current files/i],
  ['authorization boundary', /does not authorize destructive or externally consequential actions/i]
];

for (const [label, pattern] of skillContracts) {
  if (!pattern.test(skill)) fail(`Skill contract is missing: ${label}`);
}

const sampleContracts = [
  ['doctype', /<!doctype html>/i],
  ['responsive viewport', /name="viewport"/i],
  ['single-choice controls', /type="radio"/i],
  ['recommended default', /value="recommended" checked/i],
  ['other write-in', /data-other="q1"/],
  ['evidence disclosure', /<summary>Evidence<\/summary>/],
  ['progress status', /Decided \$\{decided\} \/ \$\{items\.length\}/],
  ['copy action', /navigator\.clipboard\.writeText/],
  ['id field', /\bid,\s*\n/],
  ['target field', /target: meta\.target/],
  ['choice field', /\bchoice,\s*\n/],
  ['choiceLabel field', /choiceLabel:/],
  ['other field', /\bother:/],
  ['desktop width bound', /width: min\(1120px,/],
  ['mobile layout', /@media \(max-width: 760px\)/]
];

for (const [label, pattern] of sampleContracts) {
  if (!pattern.test(sample)) fail(`HTML template contract is missing: ${label}`);
}

if (/<script[^>]+src=|<link[^>]+href=["']https?:/i.test(sample)) {
  fail('HTML template must be self-contained and cannot load remote scripts or styles.');
}

for (const relativePath of ['.claude-plugin/plugin.json', '.claude-plugin/marketplace.json', 'package.json']) {
  try {
    JSON.parse(read(relativePath));
  } catch (error) {
    fail(`${relativePath}: invalid JSON: ${error.message}`);
  }
}

if (failed) process.exit(1);
console.log('Best-Effort Delivery skill and review artifact contracts: valid.');
