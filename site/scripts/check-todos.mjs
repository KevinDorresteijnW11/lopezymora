/**
 * check-todos.mjs — toont alle resterende TODO-OPDRACHTGEVER, TODO-BOUW en
 * YOUR_FORM_ID-markeringen in de codebase. Gegroepeerd per categorie.
 *
 * Gebruik:  npm run check-todos
 */

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { resolve, join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const PATTERNS = [
  { name: 'TODO-OPDRACHTGEVER', re: /TODO-OPDRACHTGEVER[^"`'<>]{0,200}/g, severity: 'opdrachtgever' },
  { name: 'OPDRACHTGEVER BEVESTIGEN', re: /\[OPDRACHTGEVER BEVESTIGEN[^\]]{0,200}\]/g, severity: 'opdrachtgever' },
  { name: 'TODO-BOUW', re: /TODO-BOUW[^"`'<>]{0,200}/g, severity: 'bouw' },
  { name: 'YOUR_FORM_ID', re: /YOUR_FORM_ID/g, severity: 'bouw' },
];

const SCAN_DIRS = ['src', 'public'];
const SKIP = new Set(['node_modules', 'dist', '.astro', '.git']);

function* walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (SKIP.has(entry)) continue;
    const full = join(dir, entry);
    const s = statSync(full);
    if (s.isDirectory()) yield* walk(full);
    else if (/\.(astro|ts|tsx|js|mjs|md|html|txt)$/.test(entry)) yield full;
  }
}

const findings = [];

for (const dir of SCAN_DIRS) {
  const abs = join(root, dir);
  for (const file of walk(abs)) {
    const content = readFileSync(file, 'utf-8');
    const lines = content.split('\n');
    for (const pattern of PATTERNS) {
      lines.forEach((line, i) => {
        const matches = line.match(pattern.re);
        if (matches) {
          for (const match of matches) {
            findings.push({
              category: pattern.name,
              severity: pattern.severity,
              file: relative(root, file).replace(/\\/g, '/'),
              line: i + 1,
              snippet: match.trim().slice(0, 140),
            });
          }
        }
      });
    }
  }
}

// Sorteer per categorie
const byCategory = {};
for (const f of findings) {
  if (!byCategory[f.category]) byCategory[f.category] = [];
  byCategory[f.category].push(f);
}

const COLORS = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
};

console.log('');
console.log(`${COLORS.bold}López & Mora — TODO-overzicht${COLORS.reset}`);
console.log(`${COLORS.dim}Stand: ${new Date().toLocaleDateString('nl-NL')} · scan van src/ en public/${COLORS.reset}`);
console.log('');

if (findings.length === 0) {
  console.log(`${COLORS.green}✓ Geen openstaande TODO's gevonden.${COLORS.reset}`);
  console.log('');
  process.exit(0);
}

const order = ['TODO-OPDRACHTGEVER', 'OPDRACHTGEVER BEVESTIGEN', 'YOUR_FORM_ID', 'TODO-BOUW'];
for (const cat of order) {
  const items = byCategory[cat];
  if (!items || items.length === 0) continue;
  const color = items[0].severity === 'opdrachtgever' ? COLORS.yellow : COLORS.cyan;
  console.log(`${color}${COLORS.bold}${cat}${COLORS.reset} ${COLORS.dim}(${items.length})${COLORS.reset}`);
  for (const item of items) {
    console.log(`  ${COLORS.dim}${item.file}:${item.line}${COLORS.reset}  ${item.snippet}`);
  }
  console.log('');
}

console.log(`${COLORS.bold}Totaal:${COLORS.reset} ${findings.length} openstaande punten`);
console.log(`  ${COLORS.yellow}${byCategory['TODO-OPDRACHTGEVER']?.length || 0} TODO-OPDRACHTGEVER${COLORS.reset} (door L&M aan te leveren)`);
console.log(`  ${COLORS.yellow}${byCategory['OPDRACHTGEVER BEVESTIGEN']?.length || 0} OPDRACHTGEVER BEVESTIGEN${COLORS.reset} (idem, oude markering)`);
console.log(`  ${COLORS.cyan}${byCategory['YOUR_FORM_ID']?.length || 0} YOUR_FORM_ID${COLORS.reset} (Formspree-IDs door bouw-agent)`);
console.log(`  ${COLORS.cyan}${byCategory['TODO-BOUW']?.length || 0} TODO-BOUW${COLORS.reset} (technische fase-2 punten)`);
console.log('');
console.log(`${COLORS.dim}Volledige checklist met context: OPLEVERING-CHECKLIST.md in project-root${COLORS.reset}`);
console.log('');
