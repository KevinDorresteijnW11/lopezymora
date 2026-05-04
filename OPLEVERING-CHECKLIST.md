# Opleveringschecklist — López & Mora Asesores

**Datum:** 01-05-2026
**Stand site:** 26 pagina's gebouwd · Nederlands volledig · ES/CA/EN volgen via vertaaltraject (R2)
**Build:** `cd site && npm run build` slaagt zonder errors
**Dev:** `cd site && npm run dev` op poort 4321

Dit document bundelt alle openstaande punten die ingevuld moeten worden voordat de site live kan. De punten zijn geordend op urgentie. Elk punt verwijst naar het bestand en de regel waar de aanpassing nodig is.

> Tip: gebruik `npm run check-todos` (zie onderaan) om in één commando alle resterende `TODO-OPDRACHTGEVER`-markeringen op te sporen.

---

## 0. Architectonische beeldset — voltooid ✓

**Stand 03-05-2026:** alle 19 architectonische beelden zijn aangeleverd door opdrachtgever (Beeldset v2, gegenereerd via Gemini, watermerken verwijderd, juiste ratio's, JPG + WebP). De zes hero-placeholders zijn in de site vervangen door echte `<picture>`-elementen met WebP-eerst + JPG-fallback. De whitepaper-achtergrond (sec-02) verschijnt nu subtiel achter de uitlichtingen op homepage en Conocimiento.

| Beeld-ID | Toegepast op |
|---|---|
| hero-01-homepage | Homepage hero (eager + fetchpriority=high) |
| hero-02-inversores | `/nl/voor-wie/buitenlandse-investeerders/` |
| hero-03-empresas | `/nl/voor-wie/ondernemingen/` |
| hero-04-residentes | `/nl/voor-wie/internationale-residenten/` |
| hero-05-overons | `/nl/over-ons/` |
| hero-06-conocimiento | `/nl/kennis/` (subtiel, met overlay) |
| sec-02-whitepaper-bg | Homepage H7 + Conocimiento K2 (achtergrond, opacity 0.18) |
| art-01 t/m art-12 | klaar in `/assets/architectuur/`, mapping in `src/data/article-tile-images.ts` voor CMS-fase |

### Aandachtspunt — art-12-rgpd.jpg

Bevat een AI-gegenereerd onbestaand wapenschild op een wassegel. Voor een advocatenkantoor dat geen heraldisch wapen voert, kan dit verkeerd lezen. **Aanbeveling Beeldbriefing v2:** niet als hoofdtegel gebruiken voor RGPD-content. `art-11-rgpd.jpg` (slot+sleutel) is veiliger.

In `src/data/article-tile-images.ts` is `art-12-rgpd` gemarkeerd met `primary: false` en een waarschuwing voor de toekomstige redactie.

### Resolutie

Alle beelden zijn ~1200-1450px breed — ruim voldoende voor mobiel/tablet. Voor 4K-desktop hero's is upscaling aanbevolen (sharp/imgproxy met Lanczos) of geaccepteerd dat het beeld op 4K iets zachter rendert. Op Full HD-monitoren onzichtbaar.

---

## 1. Wettelijk verplicht (LSSI-CE) — blokkeert livegang

Deze gegevens zijn verplicht volgens de Spaanse e-commerce/dienstenwet en moeten op de site verschijnen vóór publicatie. Eén centrale bron: `site/src/data/site.ts`.

| Item | Locatie | Te leveren |
|---|---|---|
| Volledig straatadres + huisnummer | `site/src/data/site.ts:25` | `streetAddress` veld invullen |
| NIF / CIF-nummer | `site/src/data/site.ts:33` | `cif` veld invullen |
| KvK / handelsregisternummer | `site/src/data/site.ts:34` | `handelsregister` veld invullen |
| Registratienummer Cooperativa Valenciana | `site/src/data/site.ts:35` | `cooperativaNumber` veld invullen |
| LinkedIn-bedrijfspagina-URL | `site/src/data/site.ts:48` | `socials.linkedin` veld invullen |

**Effect zodra ingevuld:** alle 26 pagina's tonen automatisch de juiste gegevens in footer, contactpagina, JSON-LD en Schema.org `LocalBusiness`-markup.

---

## 2. Team — vereist vóór livegang (concept-aanname B6.1)

Concept B6.1 is uitgesproken: **livegang zonder echte teamfoto's is niet toegestaan.** Placeholders staan nu klaar — vervangen zodra de fotoshoot heeft plaatsgevonden.

### 2.1 Fotoshoot organiseren

Specificaties uit designrichting §5 Laag 3:
- Stijl: semi-formeel, neutrale lichtgrijze of warm-witte achtergrond, 3/4-portret of borst-en-schouders
- Geen kantoor-context, geen lachenden-met-armen-over-elkaar, klassieke retouchering
- Achtergrond ~`#F5F1EA` (kalksteen-wit) — past in palet
- Kleding: gedekte tinten, geen felle kleuren of logo's
- Eindformaat: rechthoekig 4:5 portrait
- Volume: 4–7 personen (concept §2.4)

### 2.2 Per teamlid aanleveren

Voor elk teamlid: naam, functie, specialisme, talen, one-liner (één regel, niet zelf-promotioneel, gewogen toon).

| Locatie | Aantal portretten | Doel |
|---|---|---|
| `site/src/pages/nl/index.astro` (homepage H8) | 3 senior-adviseurs | drie naast elkaar in glimpse |
| `site/src/pages/nl/over-ons.astro` (O4) | 4–7 (volledige team) | grid 3-koloms desktop |
| `site/src/pages/nl/voor-wie/[slug].astro` (S7) | 1–2 per situatie | NL/EN/DE-sprekende adviseurs voor Inversores, Empresas, Residentes |

Vervang in code de `<img src="/assets/team/team-i.svg" .../>` placeholders door `<img src="/assets/team/{naam}.jpg" />` met juiste alt-tekst, en de `[TODO-OPDRACHTGEVER]` strings in `team-name`/`team-role`/`team-langs` velden.

---

## 3. Casuïstiek — vervang redactionele cases door echte

Concept B5 verplicht **echte geanonimiseerde dossiers**. Mijn redactionele voorbeelden dienen als template-met-juiste-stijl. Vervangen door reële cases zonder herleidbare details (geen namen, geen bedragen, geen herleidbare locaties).

| Pagina | Locatie | Aantal |
|---|---|---|
| Homepage H6 | `site/src/pages/nl/index.astro:20-36` (`cases` array) | 3 cases |
| 11 dienstpagina's D6 | `site/src/data/services-content.ts` (`d6` veld per dienst) | 11 cases |
| 3 situatiepagina's S6 | `site/src/data/situations-content.ts` (`s6` veld per situatie) | 3 cases |

**Format per case:** korte declaratieve titel (één zin) + body van ~60–80 woorden met situatie, doorlooptijd, betrokken disciplines.

---

## 4. FAQ-validatie — goedgekeurd ✓

**Stand 03-05-2026:** opdrachtgever heeft de 92 redactioneel ingevulde vragen + antwoorden expliciet goedgekeurd. Inhoud mag zichtbaar blijven op livegang. Geen actie meer nodig.

> *Bij toekomstige wijzigingen in fiscale of juridische regelgeving (tarieven, termijnen, regelingen) blijven de antwoorden L&M's eindverantwoordelijkheid. Schema.org `dateModified` (R6-mitigatie) is per dienstpagina ingebouwd; bij elke inhoudswijziging wordt deze automatisch bijgewerkt.*

---

## 5. Bedrijfsgeschiedenis — tijdlijn Over ons

Drie jaartallen zijn werkvoorstellen die L&M moet bevestigen of corrigeren.

| Jaar | Mijlpaal | Locatie |
|---|---|---|
| 2008 | Specialisatie coöperatief recht | `site/src/pages/nl/over-ons.astro:31` |
| 2015 | Internationalisering | `site/src/pages/nl/over-ons.astro:36` |
| 2020 | Naamswijziging Asesoría Nemara → López & Mora | `site/src/pages/nl/over-ons.astro:41` |

Per mijlpaal: bevestig jaartal én aanleiding, of vervang door correcte historische gebeurtenissen.

---

## 6. Whitepaper — Vastgoed verwerven in Valencia

| Item | Locatie | Te leveren |
|---|---|---|
| Daadwerkelijke pdf van de gids | `site/public/downloads/` (nog aan te maken) | 35-pagina pdf in 4 talen |
| Publicatiedatum | `site/src/pages/nl/kennis/gids-investeren-valencia.astro:105` | datum vervangen |
| Volgende herzieningsdatum | idem regel 106 | datum vervangen (R6-mitigatie) |

---

## 7. Operationele bedrijfsgegevens

| Item | Locatie | Status |
|---|---|---|
| Telefoonnummer +34 96 123 52 82 | `site/src/data/site.ts:21-22` | uit projectfundament — verifiëren |
| E-mail info@lopezymora.com | `site/src/data/site.ts:20` | uit projectfundament — verifiëren |
| WhatsApp Business-nummer | `site/src/data/site.ts:23` | nu zelfde als hoofdtelefoon — bevestigen of apart nummer |
| Openingstijden (Ma–Do met *jornada partida*) | `site/src/data/site.ts:38-42` | aanname Spaanse adviseurspraktijk — bevestigen |

---

## 8. Maatschappelijke verankering (Over ons O7)

| Item | Locatie | Te leveren |
|---|---|---|
| NextGenerationEU-deelname (concrete aard + omvang) | `site/src/pages/nl/over-ons.astro:267-274` | 1–2 zinnen toelichting |
| Beroepsverenigingen waar L&M lid van is | `site/src/pages/nl/over-ons.astro:277-283` | 3–5 verenigingen invullen |

---

## 9. Compliance-agent — utility-pagina's

Concept §3.9 wijst deze pagina's aan voor de Compliance-agent. Op de site staan nu legal-stubs met expliciete TODO-blokken die per onderwerp aangeven wat het document moet bevatten.

| Pagina | Locatie | Status |
|---|---|---|
| Aviso legal (LSSI-CE) | `site/src/pages/nl/aviso-legal.astro` | stub met onderwerpenlijst |
| Privacybeleid (RGPD/LOPDGDD) | `site/src/pages/nl/privacybeleid.astro` | stub met onderwerpenlijst |
| Cookiebeleid (AEPD) | `site/src/pages/nl/cookiebeleid.astro` | stub met onderwerpenlijst |
| Verwerkersovereenkomst (DPA) | `site/src/pages/nl/dpa.astro` | stub met onderwerpenlijst |

Vervangen door volledige teksten zodra Compliance-agent ze levert.

---

## 10. Technisch — bouw-fase keuzes

### 10.1 Formspree-formulier-ID's

Alle vier formulieren wijzen naar `https://formspree.io/f/YOUR_FORM_ID`. Vervangen door echte form-ID(s) zodra Formspree-account is ingericht (Frankfurt-EU-region voor RGPD).

| Formulier | Locatie |
|---|---|
| Whitepaper-download (homepage H7) | `site/src/pages/nl/index.astro:263` |
| Whitepaper-download (landing W4) | `site/src/pages/nl/kennis/gids-investeren-valencia.astro:123` |
| Contactformulier | `site/src/pages/nl/contact.astro:136` |
| Whitepaper-aankondiging (situatiepagina's) | `site/src/pages/nl/voor-wie/[slug].astro:232` |
| Kennis-nieuwsbrief | `site/src/pages/nl/kennis/index.astro:170` |

Aanbeveling: één Formspree-account met meerdere formulieren (per type één), of één algemeen formulier dat per `_subject` differentieert.

### 10.2 Booking-tool keuze

Op de contactpagina staat de "Bekijk de agenda"-knop nu disabled, met een placeholder-anker `#booking-tba`. Definitieve keuze:
- **Microsoft Bookings + Stripe** indien L&M reeds Microsoft 365 gebruikt (concept-aanname A5 default)
- **Calendly + Stripe** als alternatief

Locatie om aan te passen: `site/src/pages/nl/contact.astro:90-100` (Kaart 1) en `site/src/pages/nl/index.astro` (CTA's).

### 10.3 Locatiekaart

Concept B10 vereist een privacy-vriendelijke kaart (OpenStreetMap met click-to-load). Op `/nl/contact/` staat nu een placeholder met externe link. Fase-2 implementatie: Leaflet-kaart met custom kalksteen-styling.

Locatie: `site/src/pages/nl/contact.astro:255-275`.

### 10.4 Coördinaten van het kantoor

In `contact.astro:267` staan placeholder-coördinaten voor Picassent (`39.3669, -0.4544`). Vervangen door exacte kantoorcoördinaten zodra adres definitief is.

---

## 11. Vertaaltraject (R2 — projectfundament §9.2) — concept-versies LIVE voor beoordeling

**Stand 03-05-2026:** alle 4 talen (ES/CA/EN/NL) zijn nu **als concept-vertaling beschikbaar** op de site, voor beoordeling door L&M. Nederlands is brontekst (volledig productie-klaar). Spaans, Catalaans en Engels zijn machinevertalingen door AI, **vereisen native revisie** vóór livegang conform R2.

### Wat L&M nu kan beoordelen

- Layout, typografie, lengtes, structuur en knopplaatsing in alle 4 talen
- Hoe de site voelt in elke taal — UX, navigatie, formulieren
- Specifieke vertaalcorrecties aanwijzen per pagina

### Mitigaties tegen per ongeluk publiek live gaan met concept-vertaling

1. **`<meta name="robots" content="noindex, nofollow">` op elke ES/CA/EN-pagina** — geen indexatie door Google/Bing/AI-crawlers tot revisie
2. **`Disallow: /es/, /ca/, /en/` in robots.txt** — extra verdedigingslaag
3. **Prominente goud-oker waarschuwingsbanner bovenaan elke ES/CA/EN-pagina** — *"Concept-vertaling — vereist native revisie vóór livegang"* in de juiste taal
4. **NL volledig open en indexeerbaar** zoals voorheen

### Vertaalkwaliteit per taal (concept-status)

| Taal | Status | Aanvulling vereist |
|---|---|---|
| **NL** | Productie-klaar | — |
| **ES** | Goede AI-machinevertaling, juridische termen Spaans-correct | Native specialist-revisie volgens R2 |
| **CA** | AI-machinevertaling met ES-residue (concept-niveau) | Native Catalaans-sprekende L&M-medewerker (R2) — substantiële correcties verwacht |
| **EN** | Goede AI-machinevertaling, professionele toon | Native specialist-revisie (R2) — kleinere stijlcorrecties |

### Hoe livegang per taal te activeren

Per taal, zodra native revisie klaar is:

1. Update tekst in `site/src/data/services-content/{lang}.ts`, `situations-content/{lang}.ts`, `page-content.ts`, `page-content-extra.ts`
2. Verwijder `Disallow: /{lang}/` regel uit `site/public/robots.txt`
3. Voor de NoticeBanner: in `site/src/layouts/Layout.astro` is de logica `isConceptLang = lang !== 'nl'`. Na revisie kan deze worden geüpdatet naar bv. `const reviewedLangs = ['nl', 'es']; const isConceptLang = !reviewedLangs.includes(lang);`
4. Re-build en deploy

### Volume vertaalwerk dat nu klaar is voor revisie

- 11 dienstpagina's × 3 talen = 33 dienstpagina's vertaald
- 3 situatiepagina's × 3 talen = 9 situatiepagina's vertaald
- Homepage, Diensten-overzicht, Voor-wie-overzicht, Over ons, Contact, Kennis-hub, Whitepaper-landing, Aviso legal, Privacybeleid, Cookiebeleid, DPA — allemaal × 3 talen
- 96 FAQ-vragen + antwoorden × 3 talen = 288 vertalingen
- UI-strings (menu, formulieren, foutmeldingen, eyebrows, knoplabels) × 3 talen

**Totaal: ~55.000 woorden machinevertaling klaar voor native review.**

---

## 12. Logo en favicon

Huidige favicon: `/assets/logo/logo-03-inktblauw.png` (afgeleid van bestaand logo). Voor scherpere weergave: SVG-versie van het logo aanleveren als `favicon.svg`.

---

## 13. Hosting

| Item | Status |
|---|---|
| Productie-domein lopezymora.es | bevestigd in `astro.config.mjs` |
| Vercel-deploy | nog te configureren — push naar GitHub-repo en koppel aan Vercel |
| EU-hosting (RGPD-eis projectfundament §9.1) | Vercel Frankfurt-region instellen |
| TLS 1.3, HSTS, CSP-headers | Vercel doet TLS+HSTS automatisch; CSP via `vercel.json` toevoegen indien gewenst |

---

## Snel TODO-overzicht opvragen

Vanuit de site-directory:

```bash
cd site
grep -rn "TODO-OPDRACHTGEVER\|YOUR_FORM_ID" src/
```

Of installeer de check-todos npm-script (zie suggestie hieronder).

---

## Workflow-aanbeveling voor opdrachtgever

1. **Vandaag:** plan teamfotoshoot (langste doorlooptijd — vereist vóór livegang).
2. **Deze week:** lever LSSI-CE-gegevens en operationele bedrijfsgegevens (sectie 1 + 7).
3. **Komende 2 weken:** vervang 17 redactionele cases door echte geanonimiseerde dossiers (sectie 3).
4. **Komende 4 weken:** valideer 96 FAQ-vragen en -antwoorden (sectie 4).
5. **Wanneer beschikbaar:** lever whitepaper-pdf en publicatiedatums (sectie 6).
6. **Parallel via Compliance-agent:** legal-stubs vervangen door definitieve teksten (sectie 9).
7. **Parallel via Bouw-agent:** Formspree, booking-tool, kaart (sectie 10).
8. **Pas na sectie 1–7:** vertaaltraject starten (sectie 11).

Per oplevering kan de site opnieuw gebuild worden — alle teksten zitten in `data/`-bestanden of pagina-secties die zonder rebuild-impact gewijzigd kunnen worden.
