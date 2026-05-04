# López & Mora Asesores — website

Multidisciplinair adviesbureau in Comunidad Valenciana. Sinds 2000.

Deze repo bevat de Astro-bron voor de website van López & Mora.

## Stack

- **Framework:** [Astro 6](https://astro.build) (static)
- **Styling:** Tailwind v4 met design tokens via `@theme` + CSS custom properties
- **Fonts:** Fraunces (display) + Inter (body), variable woff2, self-hosted (SIL OFL)
- **Hosting:** Vercel (Frankfurt-region voor RGPD)
- **Formulieren:** Formspree (form-IDs nog te configureren — zie OPLEVERING-CHECKLIST.md §10.1)
- **Talen:** ES · CA · EN · NL (NL = brontekst, andere = concept-vertaling)

## Lokaal draaien

```bash
cd site
npm install
npm run dev
# http://127.0.0.1:4321/
```

## Build

```bash
cd site
npm run build       # → site/dist/
npm run preview     # serve dist/ op poort 4321
```

## Beschikbare scripts

```bash
npm run dev          # dev server
npm run build        # productie-build naar dist/
npm run preview      # preview lokaal van dist/
npm run llms         # genereer public/llms-full.txt op basis van content
npm run check-todos  # toon alle openstaande TODO-OPDRACHTGEVER markeringen
```

## Omgevingen

De site kent twee omgevingen:

| Omgeving | URL | Indexatie | Env-var |
|---|---|---|---|
| **Staging** | `https://lopezymora.w11.dev` | `noindex` op alles, `Disallow: /` in robots.txt | `STAGING=true` (default) |
| **Productie** | `https://lopezymora.es` | NL indexeerbaar, ES/CA/EN concept-banner + `noindex` tot R2 | `STAGING=false` |

De omgevingsschakelaar zit op één plek: `site/src/data/site.ts` leest `import.meta.env.STAGING`. Dat propageert naar:
- Site-URL in `astro.config.mjs`
- Canonical / hreflang / OG-URL's
- `<meta robots>` op elke pagina
- Schema.org JSON-LD

### Switchen van staging naar productie

Bij productie-switch (na native vertaal-revisie):

1. **Vercel-config:** zet env-var `STAGING=false` in Vercel project-settings
2. **vercel.json:** vervang `vercel.json` door `production-vercel.json` (verwijdert de `X-Robots-Tag` header die anders permanent noindex geeft)
3. **robots.txt:** vervang `site/public/robots.txt` door `site/public/production-robots.txt` (geeft AI-crawlers expliciet toegang volgens projectfundament §8)
4. **Domein:** koppel `lopezymora.es` aan dezelfde Vercel-project; routeer DNS naar Vercel
5. **Re-deploy** — de site is dan productie-klaar

## Mappenstructuur

```
.
├── site/                          # Astro-project (deze map deploy je)
│   ├── public/
│   │   ├── assets/                # afbeeldingen (architectuur, logo, og, team, covers)
│   │   ├── fonts/                 # Fraunces + Inter variable woff2
│   │   ├── robots.txt             # staging-versie (Disallow: /)
│   │   ├── production-robots.txt  # SJABLOON voor productie
│   │   ├── llms.txt               # AI-overzicht
│   │   └── llms-full.txt          # AI-volledige content
│   ├── src/
│   │   ├── components/            # Header, Footer, FaqList, SlotCta, etc.
│   │   ├── data/                  # i18n-strings, content per taal, services-data
│   │   ├── layouts/Layout.astro   # hoofd-layout met head/meta/JSON-LD
│   │   ├── pages/[lang]/          # alle pagina's, dynamic per taal
│   │   ├── styles/global.css      # design tokens via @theme + base styles
│   │   └── data/services-content/ # 11 dienstpagina's per taal (nl/es/ca/en)
│   ├── scripts/
│   │   ├── generate-llms-full.mjs # genereert llms-full.txt
│   │   └── check-todos.mjs        # toont openstaande TODO's
│   ├── astro.config.mjs           # Astro config (site URL, i18n, sitemap)
│   ├── vercel.json                # staging Vercel-config
│   └── production-vercel.json     # SJABLOON voor productie
├── OPLEVERING-CHECKLIST.md        # alle TODO-OPDRACHTGEVER + handover-info
└── README.md                      # dit bestand
```

## TODO's voor livegang

Zie `OPLEVERING-CHECKLIST.md` in de project-root voor de complete checklist:

- LSSI-CE bedrijfsgegevens (adres, NIF, KvK, Cooperativa-nr)
- Teamportretten (fotoshoot vereist vóór livegang — concept B6.1)
- Vervang redactionele cases door echte geanonimiseerde dossiers
- Bevestig FAQ-vragen + valideer antwoorden op actualiteit
- Bedrijfsgeschiedenis-jaartallen 2008/2015/2020 bevestigen
- Whitepaper-pdf
- Formspree-IDs voor 5 formulieren
- Booking-tool (Microsoft Bookings of Calendly + Stripe)
- Native vertaalrevisie ES/CA/EN (R2)
- Compliance-agent legal-stub teksten

Run `npm run check-todos` voor een live overzicht.

## Vercel-deployment

### Eerste keer deployen

1. Push deze repo naar GitHub (privé)
2. In Vercel: "Add New Project" → kies de repo
3. **Configuratie:**
   - **Root Directory:** `site`
   - **Framework Preset:** Astro (auto-detected)
   - **Region:** Frankfurt (`fra1`)
   - **Build command:** `npm run build` (default)
   - **Output directory:** `dist` (default)
4. Eerste deploy → `xyz.vercel.app`-URL beschikbaar
5. Project Settings → Domains → voeg `lopezymora.w11.dev` toe
6. Configureer DNS bij GoDaddy (CNAME `lopezymora` → `cname.vercel-dns.com`)
7. SSL-cert wordt automatisch uitgegeven door Vercel/Let's Encrypt

### Update-deploys

Vercel deployt automatisch bij elke `git push` naar de `main`-branch.
Pull-requests krijgen automatisch een preview-URL.

## Design

Design tokens in `site/src/styles/global.css` via `@theme`. Alle kleuren, typografie en spacing centraal te beheren.

| Token | Waarde | Toepassing |
|---|---|---|
| `--color-ink` | `#0E1E3A` | hoofdkleur — koppen, dark sections, primaire CTA |
| `--color-logo` | `#1F4E8C` | links, accent, beweging |
| `--color-ocre` | `#B8893E` | trust/curated, alleen ≥24px display |
| `--color-limestone` | `#F5F1EA` | hoofd-bg |
| `--color-paper` | `#FBF8F2` | secundaire bg, cards |

## Licenties

- **Fraunces** — SIL Open Font License
- **Inter** — SIL Open Font License
- Architectonische beelden — eigendom L&M (Beeldset v2, 2026)
- Code — eigendom L&M
