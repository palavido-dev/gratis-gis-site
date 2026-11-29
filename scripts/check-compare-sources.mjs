#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Checks src/data/compare.json: every cell about a product other than
// GratisGIS must carry at least one https source link, or be marked
// unverified. Also rejects em dashes and double hyphens in the text.
import { readFileSync } from 'node:fs';

const file = new URL('../src/data/compare.json', import.meta.url);
const data = JSON.parse(readFileSync(file, 'utf8'));
const ids = data.platforms.map((p) => p.id);
const errors = [];
const isUrl = (s) => typeof s === 'string' && /^https:\/\/[^\s]+$/.test(s);
const badText = (s) => /—|--/.test(s);

function checkCell(where, cell, needsSource) {
  if (!cell || typeof cell.text !== 'string' || !cell.text) {
    errors.push(`${where}: missing text`);
    return;
  }
  if (badText(cell.text)) errors.push(`${where}: em dash or double hyphen in text`);
  const src = cell.src ?? [];
  if (!src.every(isUrl)) errors.push(`${where}: a source is not an https URL`);
  if (needsSource && !cell.unverified && src.length === 0) {
    errors.push(`${where}: no source link and not marked unverified`);
  }
  if (cell.unverified && !/^Unverified/.test(cell.lead ?? '')) {
    errors.push(`${where}: unverified cell must lead with "Unverified"`);
  }
}

for (const id of ids) checkCell(`bestFit.${id}`, data.bestFit[id], id !== 'gratis');
for (const group of data.groups) {
  for (const row of group.rows) {
    for (const id of ids) {
      checkCell(`${group.title} / ${row.topic} / ${id}`, row.cells[id], id !== 'gratis');
    }
  }
}
for (const b of data.behind) {
  if (badText(b.text)) errors.push(`behind: em dash or double hyphen: ${b.text}`);
  if (!isUrl(b.src)) errors.push(`behind: missing source: ${b.text}`);
}

if (errors.length) {
  console.error(`compare.json: ${errors.length} problem(s)\n` + errors.map((e) => `  ${e}`).join('\n'));
  process.exit(1);
}
console.log('compare.json: every cell about another product has a source or is marked unverified.');
