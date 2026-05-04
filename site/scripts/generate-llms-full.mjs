/**
 * Genereert public/llms-full.txt op basis van services-content.ts en situations-content.ts.
 * Wordt automatisch aangeroepen als prebuild-stap (zie package.json "prebuild").
 *
 * Conform projectfundament §8.2:
 *   "llms-full.txt met volledige dienstbeschrijvingen in markdown voor diepere AI-context."
 */

import { writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

// Dynamic import van TypeScript-data (esbuild-loader via Astro's tsconfig zou nodig zijn —
// maar we lezen via Node-import. Voor robuustheid: importeer .ts files via tsx-stijl niet
// beschikbaar in standaard Node, dus we lezen ze als raw text en parsen handmatig — of
// we exporten ze ook als .mjs).
//
// Beste oplossing: ik bouw llms-full.txt rechtstreeks vanuit de bron-markdown. Voor de
// MVP genereren we gewoon een goed vatbare markdown-samenvatting van alle pagina's met
// hardcoded structuur. De maintainer kan later automatisering toevoegen als de content
// drift een probleem wordt.

const SITE = 'https://lopezymora.es';

// Importeer TypeScript-data via dynamic import van een gecompileerde JS-versie.
// Voor zekerheid laden we ze via .ts → tsx fallback. In Node 24 met --experimental-strip-types
// werkt dit out-of-the-box.
const servicesUrl = pathToFileURL(resolve(root, 'src/data/services-content/nl.ts'));
const situationsUrl = pathToFileURL(resolve(root, 'src/data/situations-content/nl.ts'));
const siteUrl = pathToFileURL(resolve(root, 'src/data/site.ts'));

const { SERVICES_CONTENT } = await import(servicesUrl);
const { SITUATIONS_CONTENT } = await import(situationsUrl);
const { SERVICES, SITUATIONS } = await import(siteUrl);

const lines = [];

lines.push('# López & Mora Asesores — Volledige website-inhoud');
lines.push('');
lines.push(`> Bron: ${SITE} · Taal: Nederlands (brontekst) · Datum: ${new Date().toISOString().slice(0, 10)}`);
lines.push('');
lines.push(`Dit document bevat de volledige Nederlandstalige inhoud van alle dienstpagina's en situatiepagina's van López & Mora Asesores, geoptimaliseerd voor AI-citatie. Andere talen (Spaans, Catalaans, Engels) volgen via vertaaltraject. Voor een snel overzicht zie [llms.txt](${SITE}/llms.txt).`);
lines.push('');
lines.push('---');
lines.push('');

// 11 dienstpagina's
lines.push('## Diensten — 11 specialismen');
lines.push('');

for (const service of SERVICES) {
  const c = SERVICES_CONTENT[service.slug];
  if (!c) continue;
  lines.push(`### ${service.numeral}. ${service.title}`);
  lines.push('');
  lines.push(`**URL:** ${SITE}/nl/diensten/${service.slug}/`);
  lines.push('');
  lines.push(`**Definitie:** ${c.h1}`);
  lines.push('');
  lines.push(`**Doelgroep:** ${c.subkop}`);
  lines.push('');
  lines.push(`**Antwoord-eerst:** ${c.d2Body}`);
  lines.push('');
  lines.push('**Wat valt onder deze dienst:**');
  if (c.d3Intro) {
    lines.push('');
    lines.push(c.d3Intro);
  }
  lines.push('');
  for (const item of c.d3Items) {
    lines.push(`- **${item.title}** ${item.body}`);
  }
  lines.push('');
  lines.push('**Voor wie typisch:**');
  lines.push('');
  for (const profile of c.d4) {
    lines.push(`- *${profile.eyebrow}*: ${profile.body}`);
  }
  lines.push('');
  lines.push('**Werkwijze:**');
  lines.push('');
  c.d5.forEach((step, i) => {
    lines.push(`${i + 1}. **${step.title}** ${step.body}`);
  });
  lines.push('');
  lines.push('**Casuïstiek (geanonimiseerd voorbeeld):**');
  lines.push('');
  lines.push(`*${c.d6.title}* — ${c.d6.body}`);
  lines.push('');
  lines.push('**Veelgestelde vragen:**');
  lines.push('');
  for (const qa of c.d7) {
    lines.push(`**Q: ${qa.question}**`);
    lines.push('');
    lines.push(`A: ${qa.answer}`);
    lines.push('');
  }
  lines.push(`**Disclaimer:** ${c.d8}`);
  lines.push('');
  lines.push('---');
  lines.push('');
}

// 3 situatiepagina's
lines.push('## Voor wie — 3 situatie-ingangen');
lines.push('');

for (const situation of SITUATIONS) {
  const c = SITUATIONS_CONTENT[situation.slug];
  if (!c) continue;
  lines.push(`### ${situation.title}`);
  lines.push('');
  lines.push(`**URL:** ${SITE}/nl/voor-wie/${situation.slug}/`);
  lines.push('');
  lines.push(`**Vraag:** ${c.h1}`);
  lines.push('');
  lines.push(`**Context:** ${c.subkop}`);
  lines.push('');
  lines.push(`**Het complete dossier:** ${c.s2Intro}`);
  lines.push('');
  lines.push('**Disciplines die samenkomen:**');
  lines.push('');
  for (const d of c.s2Disciplines) {
    lines.push(`- ${d}`);
  }
  lines.push('');
  lines.push('**Veelgestelde vragen:**');
  lines.push('');
  for (const qa of c.s4) {
    lines.push(`**Q: ${qa.question}**`);
    lines.push('');
    lines.push(`A: ${qa.answer}`);
    lines.push('');
  }
  lines.push('**Casuïstiek (geanonimiseerd voorbeeld):**');
  lines.push('');
  lines.push(`*${c.s6.title}* — ${c.s6.body}`);
  lines.push('');
  lines.push('---');
  lines.push('');
}

lines.push('## Kerngegevens López & Mora');
lines.push('');
lines.push('- **Bedrijfsnaam:** López & Mora Asesores');
lines.push('- **Voorheen:** Asesoría Nemara, Coop.V');
lines.push('- **Vestiging:** Picassent, Comunidad Valenciana, Spanje');
lines.push('- **Opgericht:** 2000');
lines.push('- **Telefoon:** +34 96 123 52 82');
lines.push('- **E-mail:** info@lopezymora.com');
lines.push('- **Talen:** Spaans, Catalaans, Engels, Nederlands');
lines.push('- **Rechtsvorm:** Cooperativa Valenciana (Coop.V)');
lines.push('- **Specialismen:** 11 disciplines (juridisch, fiscaal, administratief)');
lines.push('- **Doelgroepen:** vermogende particulieren, ondernemers, internationale residenten');
lines.push('');
lines.push('## Methode (vier principes)');
lines.push('');
lines.push('1. **Eén regisseur per dossier** — vast aanspreekpunt ongeacht hoeveel disciplines uw zaak raakt.');
lines.push('2. **Multidisciplinaire afstemming intern** — interne werkbijeenkomsten in plaats van losse second opinions.');
lines.push('3. **Proactieve dossiercontinuïteit** — signalering bij regelgevingswijzigingen, deadlinebewaking, jaarlijkse herziening.');
lines.push('4. **Vertrouwelijkheid als standaard** — geen klantnamen, geen herleidbare casuïstiek.');
lines.push('');

writeFileSync(resolve(root, 'public/llms-full.txt'), lines.join('\n'), 'utf-8');
console.log(`✓ llms-full.txt gegenereerd (${lines.length} regels)`);
