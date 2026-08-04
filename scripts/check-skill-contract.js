#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

const root = path.join(__dirname, '..');
const skillPath = 'skills/best-effort-delivery/SKILL.md';
const skillDir = path.dirname(path.join(root, skillPath));
const referencesDir = path.join(skillDir, 'references');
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

function walkMarkdown(directory) {
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walkMarkdown(absolutePath));
    if (entry.isFile() && entry.name.endsWith('.md')) files.push(path.relative(root, absolutePath));
  }
  return files;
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

const linkedReferences = new Set();
for (const match of skill.matchAll(/\]\((references\/[^)#]+)(?:#[^)]+)?\)/g)) {
  const normalized = path.posix.normalize(match[1]);
  if (!/^references\/[^/]+$/.test(normalized)) {
    fail(`SKILL.md reference must be one level deep under references/: ${match[1]}`);
    continue;
  }
  const absolutePath = path.resolve(skillDir, normalized);
  if (!absolutePath.startsWith(`${referencesDir}${path.sep}`) || !fs.existsSync(absolutePath) || !fs.statSync(absolutePath).isFile()) {
    fail(`SKILL.md links to missing or unreadable reference: ${match[1]}`);
    continue;
  }
  linkedReferences.add(absolutePath);
}

for (const entry of fs.readdirSync(referencesDir, { withFileTypes: true })) {
  const absolutePath = path.join(referencesDir, entry.name);
  if (!entry.isFile()) {
    fail(`references/ must remain one level deep: ${entry.name}`);
  } else if (!linkedReferences.has(absolutePath)) {
    fail(`Reference is not linked directly from SKILL.md: references/${entry.name}`);
  }
}

const publicMarkdown = walkMarkdown(root);

for (const relativePath of publicMarkdown) {
  const content = read(relativePath);
  const base = path.dirname(path.join(root, relativePath));
  for (const match of content.matchAll(/\]\((?!https?:|mailto:|#)([^)#]+)(?:#[^)]+)?\)/g)) {
    const target = path.resolve(base, decodeURIComponent(match[1]));
    if (target !== root && !target.startsWith(`${root}${path.sep}`)) {
      fail(`${relativePath} links outside the repository: ${match[1]}`);
      continue;
    }
    if (!fs.existsSync(target)) fail(`${relativePath} links to missing file: ${match[1]}`);
  }
}

const cjk = /[\u3400-\u4dbf\u4e00-\u9fff]/;
for (const relativePath of ['README.md', ...publicMarkdown.filter((file) => file.startsWith('docs/en/'))]) {
  if (cjk.test(read(relativePath))) fail(`${relativePath} must contain English user documentation only`);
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
  ['collision-safe artifact creation', /Never overwrite an existing review artifact/i],
  ['concrete option count', /two to four concrete options/i],
  ['recommended default', /first option as recommended and preselect it/i],
  ['top review controls', /top of the page/i],
  ['evidence per question', /evidence excerpt for every question/i],
  ['safe content rendering', /Render all task-derived strings through `textContent`/i],
  ['safe JSON embedding', /escape `<`, `>`, and `&` as Unicode escapes/i],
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
  ['structured review data', /type="application\/json" id="review-data"/],
  ['structured data parsing', /JSON\.parse\(document\.getElementById\("review-data"\)\.textContent\)/],
  ['single-choice controls', /radio\.type = "radio"/i],
  ['recommended default', /radio\.checked = optionIndex === 0/i],
  ['other write-in', /otherInput\.dataset\.other = question\.id/],
  ['evidence disclosure', /summary\.textContent = "Evidence"/],
  ['progress status', /Decided \$\{decided\} \/ \$\{items\.length\}/],
  ['copy action', /navigator\.clipboard\.writeText/],
  ['id field', /\bid,\s*\n/],
  ['target field', /target: meta\.target/],
  ['choice field', /\bchoice,\s*\n/],
  ['choiceLabel field', /choiceLabel:/],
  ['other field', /\bother:\s*other/],
  ['desktop width bound', /width: min\(1120px,/],
  ['mobile layout', /@media \(max-width: 760px\)/],
  ['safe DOM rendering', /\.textContent =/],
  ['no empty Other decisions', /selected\.value !== "other" \|\| other/],
  ['top copy control', /data-copy="top"/]
];

for (const [label, pattern] of sampleContracts) {
  if (!pattern.test(sample)) fail(`HTML template contract is missing: ${label}`);
}

if (/<script[^>]+src=|<link[^>]+href=["']https?:/i.test(sample)) {
  fail('HTML template must be self-contained and cannot load remote scripts or styles.');
}

if (/\.innerHTML\s*=|insertAdjacentHTML|document\.write/.test(sample)) {
  fail('HTML template must not inject task-derived content through HTML parsing sinks.');
}

const dataMatch = sample.match(/<script type="application\/json" id="review-data">\s*([\s\S]*?)\s*<\/script>/);
if (!dataMatch) {
  fail('HTML template is missing its structured review data block.');
} else {
  try {
    JSON.parse(dataMatch[1]);
  } catch (error) {
    fail(`HTML template review data is invalid JSON: ${error.message}`);
  }
  const outsideDataBlock = sample.replace(dataMatch[0], '');
  if (/\{\{[^}]+\}\}/.test(outsideDataBlock)) {
    fail('HTML template placeholders must live only in the structured review data block.');
  }
}

for (const relativePath of ['.claude-plugin/plugin.json', '.claude-plugin/marketplace.json', 'package.json']) {
  try {
    JSON.parse(read(relativePath));
  } catch (error) {
    fail(`${relativePath}: invalid JSON: ${error.message}`);
  }
}

for (const relativePath of ['.github/workflows/test.yml', '.github/workflows/publish.yml']) {
  try {
    yaml.load(read(relativePath));
  } catch (error) {
    fail(`${relativePath}: invalid YAML: ${error.message}`);
  }
}

try {
  const packageManifest = JSON.parse(read('package.json'));
  if ('main' in packageManifest) fail('package.json must not declare a JavaScript entry point for this data-only package.');
  if (packageManifest.scripts?.prepublishOnly !== 'npm test') fail('package.json must run repository checks before manual publication.');
} catch {
  // The manifest parser above already reports malformed JSON.
}

try {
  const packageLock = JSON.parse(read('package-lock.json'));
  for (const [dependencyPath, metadata] of Object.entries(packageLock.packages || {})) {
    if (!metadata.resolved) continue;
    const registry = new URL(metadata.resolved).hostname;
    if (registry !== 'registry.npmjs.org') {
      fail(`package-lock.json uses a non-public registry for ${dependencyPath}: ${registry}`);
    }
  }
} catch (error) {
  fail(`package-lock.json: invalid lock data: ${error.message}`);
}

if (failed) process.exit(1);
console.log('Best-Effort Delivery skill and review artifact contracts: valid.');
