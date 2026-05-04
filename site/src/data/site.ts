/**
 * Centrale site-data — bedrijfsgegevens, navigatie, taal-strings, dienst- en
 * situatie-routes. Eén bron van waarheid voor footer, header, breadcrumbs,
 * Schema.org JSON-LD en sitemap-generatie.
 *
 * Plaatsen waar de opdrachtgever bedrijfsfeiten moet bevestigen (LSSI-CE,
 * Cooperativa-registratie, openingstijden) zijn met TODO-OPDRACHTGEVER gemarkeerd
 * — exact volgens de lijst in Websitecopy hoofdstuk 16.
 */

// Staging vs productie — schakelaar via Vercel env-var (STAGING=false voor productie).
// Default: staging (test-domein). Bij productie-deploy zet je STAGING=false in Vercel.
export const IS_STAGING = (import.meta.env.STAGING ?? 'true') !== 'false';

export const SITE = {
  name: 'López & Mora Asesores',
  shortName: 'López & Mora',
  tagline: 'Multidisciplinair adviesbureau · Picassent · Sinds 2000',
  url: IS_STAGING ? 'https://lopezymora.w11.dev' : 'https://lopezymora.es',
  defaultLocale: 'nl' as const,
  buildLocales: ['nl'] as const, // Bij livegang volgens stand: alleen NL is gevuld; ES/CA/EN volgen via vertaaltraject (R2)
  hreflangLocales: ['es', 'ca', 'en', 'nl'] as const,

  email: 'info@lopezymora.com',
  phone: '+34 96 123 52 82',
  phoneHref: 'tel:+34961235282',
  whatsappNumber: '34961235282', // Zelfde nummer als hoofdtelefoon — bevestigen of L&M apart WhatsApp Business-nummer hanteert
  address: {
    streetAddress: '[TODO-OPDRACHTGEVER: volledig straatadres en huisnummer]',
    postalCode: '46220',
    addressLocality: 'Picassent',
    addressRegion: 'Comunidad Valenciana',
    addressCountry: 'ES',
  },
  // LSSI-CE-verplichtingen — moeten ingevuld vóór livegang (Websitecopy §5 wettelijk verplicht)
  legal: {
    cif: '[TODO-OPDRACHTGEVER: NIF/CIF-nummer]',
    handelsregister: '[TODO-OPDRACHTGEVER: KvK-/handelsregisternummer]',
    cooperativaNumber: '[TODO-OPDRACHTGEVER: registratienummer Cooperativa Valenciana]',
  },
  foundingDate: '2000-01-01',
  founderNames: ['López', 'Mora'],
  // Openingstijden — Websitecopy §5 markeert dit als opdrachtgever-bevestiging.
  // Onderstaand is de in Spanje gangbare jornada partida; te bevestigen.
  openingHours: [
    { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '09:00', closes: '14:00' },
    { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '16:00', closes: '19:00' },
    { dayOfWeek: 'Friday', opens: '09:00', closes: '14:00' },
  ],
  // Sociale aanwezigheid — alleen LinkedIn relevant volgens projectfundament
  socials: {
    linkedin: '[TODO-OPDRACHTGEVER: LinkedIn-bedrijfspagina-URL]',
  },
  consultPrice: '75', // EUR — Websitecopy hoofdstuk 14 conflict 2: prijs uit designrichting C2 overgenomen
  consultDuration: 30, // minuten
} as const;

/**
 * Talen — voor switcher in header en footer.
 * Op livegang is alleen NL daadwerkelijk vertaald; de andere drie linken naar de NL-versie
 * met visuele indicatie "binnenkort" totdat het vertaaltraject ze oplevert (R2).
 */
export const LANGUAGES = [
  // Sinds beoordelingsfase: alle 4 talen beschikbaar (concept-vertaling).
  // ES/CA/EN vereisen native revisie vóór livegang (R2).
  { code: 'es', label: 'Español', shortLabel: 'ES', available: true },
  { code: 'ca', label: 'Català', shortLabel: 'CA', available: true },
  { code: 'en', label: 'English', shortLabel: 'EN', available: true },
  { code: 'nl', label: 'Nederlands', shortLabel: 'NL', available: true },
] as const;

/**
 * Hoofdmenu per taal — concept §1 sitemap.
 * URL-segments blijven Nederlands voor de beoordelingsfase. Bij productie kunnen
 * per taal eigen segments worden ingericht (zie PATH_SEGMENTS in i18n.ts).
 */
import type { Lang } from './i18n';
import { I18N } from './i18n';

export function getMainNav(lang: Lang) {
  const t = I18N[lang];
  return [
    { label: t.diensten, href: `/${lang}/diensten/` },
    { label: t.voorWie, href: `/${lang}/voor-wie/` },
    { label: t.kennis, href: `/${lang}/kennis/` },
    { label: t.overOns, href: `/${lang}/over-ons/` },
    { label: t.contactPage, href: `/${lang}/contact/` },
  ];
}

// Backwards-compat — niet meer gebruiken; werkt alleen voor NL
export const MAIN_NAV = getMainNav('nl');

/**
 * Cliëntenportaal — externe link, opent in zelfde tab (designrichting Algemene componenten).
 * Concept B8: visuele aansluiting via gedeelde header-styling, geen iframe.
 */
export const CLIENT_PORTAL = {
  label: 'Cliëntenportaal',
  href: 'https://clientes.lopezymora.es',
  description: 'Toegang voor bestaande cliënten — opent op clientes.lopezymora.es',
};

/**
 * 11 dienstpagina's — Romeinse cijfers I–XI conform designrichting H5 (geen iconen).
 * Slug-conventie: kebab-case Nederlands. Vertalingen krijgen eigen slug per taalboom.
 */
export type Service = {
  slug: string;
  numeral: string; // Romeinse markering — Fraunces Light, goud-oker
  title: string;
  shortDesc: string;
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
};

export const SERVICES: Service[] = [
  {
    slug: 'bedrijfsoprichting',
    numeral: 'I',
    title: 'Bedrijfsoprichting',
    shortDesc: 'Uw S.L., S.L.U. of coöperatie volledig opgezet in Spanje — voor residenten en buitenlanders.',
    metaTitle: 'Bedrijfsoprichting in Spanje · López & Mora',
    metaDescription:
      'Volledige begeleiding bij het oprichten van uw S.L., S.L.U. of coöperatie in Spanje. Voor residenten en buitenlanders. Structuur, fiscaliteit, registratie.',
    focusKeyword: 'bedrijf oprichten Spanje buitenlander',
  },
  {
    slug: 'fiscaal-advies',
    numeral: 'II',
    title: 'Fiscaal advies',
    shortDesc:
      'Aangiften en strategie voor particulieren, ondernemingen en internationale residenten. IRPF, vennootschap, Modelo 720, btw.',
    metaTitle: 'Fiscaal advies · Valencia · López & Mora',
    metaDescription:
      'Fiscale strategie en aangiften voor particulieren, ondernemingen en internationale residenten. IRPF, vennootschapsbelasting, Modelo 720, btw.',
    focusKeyword: 'fiscaal advies Valencia buitenlanders',
  },
  {
    slug: 'boekhouding',
    numeral: 'III',
    title: 'Boekhouding',
    shortDesc:
      'Boekhouding en jaarrekening volgens Spaanse en internationale norm. Sluitingen, aangiften, bankreconciliaties.',
    metaTitle: 'Boekhouding voor ondernemingen · López & Mora',
    metaDescription:
      'Boekhouding en jaarrekening volgens Spaanse en internationale norm. Sluitingen, btw-aangiften, bankreconciliaties en geconsolideerde rapportage.',
    focusKeyword: 'boekhouding onderneming Valencia',
  },
  {
    slug: 'arbeidsrecht',
    numeral: 'IV',
    title: 'Arbeidsrecht',
    shortDesc: 'Contracten, loonadministratie, ontslag, dossiers en vertegenwoordiging bij de arbeidsinspectie.',
    metaTitle: 'Arbeidsrecht voor ondernemingen · López & Mora',
    metaDescription:
      'Contracten, loonadministratie, ontslag en vertegenwoordiging bij de arbeidsinspectie. Voor ondernemingen in Comunidad Valenciana.',
    focusKeyword: 'arbeidsrecht advies Valencia',
  },
  {
    slug: 'juridisch-advies',
    numeral: 'V',
    title: 'Juridisch advies',
    shortDesc: 'Civiel-, contract- en handelsrecht voor particulieren, ondernemingen en internationale residenten.',
    metaTitle: 'Juridisch advies · López & Mora Valencia',
    metaDescription:
      'Civiel-, contract- en handelsrecht voor particulieren, ondernemingen en internationale residenten in Comunidad Valenciana.',
    focusKeyword: 'juridisch advies Valencia',
  },
  {
    slug: 'financieel-advies',
    numeral: 'VI',
    title: 'Financieel advies',
    shortDesc:
      'Financiële planning, levensvatbaarheidsanalyse en investeringsstructuren voor ondernemingen en particulieren.',
    metaTitle: 'Financieel advies voor ondernemingen · López & Mora',
    metaDescription:
      'Financiële planning, levensvatbaarheidsanalyse en investeringsstructuur voor ondernemingen en particulieren in Comunidad Valenciana.',
    focusKeyword: 'financieel advies onderneming Valencia',
  },
  {
    slug: 'cooperaties',
    numeral: 'VII',
    title: 'Coöperaties',
    shortDesc:
      'Specialisme sinds onze oprichting. Constitutie, fiscaal regime, governance en specifieke subsidies voor Coop.V.',
    metaTitle: 'Coöperaties · López & Mora · Coop.V Valencia',
    metaDescription:
      'Specialisten in Valenciaanse coöperaties: oprichting, fiscaal regime, governance en specifieke subsidies. Eigen historie als Coop.V sinds 2000.',
    focusKeyword: 'advies coöperaties Valencia',
  },
  {
    slug: 'subsidies',
    numeral: 'VIII',
    title: 'Subsidies',
    shortDesc:
      'Identificatie, aanvraag en verantwoording van regionale, nationale en Europese subsidies voor uw onderneming.',
    metaTitle: 'Subsidies en steunregelingen · López & Mora',
    metaDescription:
      'Identificatie, aanvraag en verantwoording van regionale, nationale en Europese subsidies voor uw onderneming in Comunidad Valenciana.',
    focusKeyword: 'subsidieaanvraag onderneming Valencia',
  },
  {
    slug: 'arbo-prl',
    numeral: 'IX',
    title: 'Arbo (PRL)',
    shortDesc: 'Volledige naleving van de arbo-regelgeving voor mkb en autónomos. Risicobeoordeling, plan, opleiding.',
    metaTitle: 'Arbo (PRL) voor mkb · López & Mora',
    metaDescription:
      'Volledige naleving van de arbo-regelgeving voor mkb en autónomos. Risicobeoordeling, preventieplan, opleiding en periodieke audits.',
    focusKeyword: 'arbo PRL mkb Valencia',
  },
  {
    slug: 'gegevensbescherming',
    numeral: 'X',
    title: 'Gegevensbescherming',
    shortDesc: 'RGPD/LOPDGDD-implementatie, externe DPO, audits en opleiding. Praktisch, gedocumenteerd, onderhouden.',
    metaTitle: 'Gegevensbescherming · DPO extern · López & Mora',
    metaDescription:
      'RGPD/LOPDGDD-implementatie, externe DPO, audits en opleiding. Voor ondernemingen die hun gegevensbescherming praktisch willen invullen.',
    focusKeyword: 'gegevensbescherming RGPD Valencia',
  },
  {
    slug: 'vergunningen',
    numeral: 'XI',
    title: 'Vergunningen',
    shortDesc:
      'Activiteits- en installatievergunningen, verantwoordelijkheidsverklaringen en titelwijzigingen in Valenciaanse gemeenten.',
    metaTitle: 'Openings- en activiteitsvergunningen · López & Mora',
    metaDescription:
      'Activiteits- en installatievergunningen, declaraties responsable en titelwijzigingen voor bedrijfslocaties in Valenciaanse gemeenten.',
    focusKeyword: 'openingsvergunning Valencia',
  },
];

export type Situation = {
  slug: string;
  numeral: string;
  title: string;
  shortDesc: string;
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
};

export const SITUATIONS: Situation[] = [
  {
    slug: 'buitenlandse-investeerders',
    numeral: 'I',
    title: 'Buitenlandse investeerders',
    shortDesc:
      'U koopt vastgoed of een tweede woning in Valencia. Wij regelen wat erbij hoort — van NIE en fiscale structuur tot erfrechtelijke clausule en verhuurvergunning. Eén dossier, één aanspreekpunt.',
    metaTitle: 'Investeren in Valencia als buitenlander · López & Mora',
    metaDescription:
      'Vastgoed verwerven in Comunidad Valenciana? Wij regelen NIE, structuur, fiscaliteit, erfrecht en vergunningen onder één regie.',
    focusKeyword: 'vastgoed kopen Spanje als buitenlander',
  },
  {
    slug: 'ondernemingen',
    numeral: 'II',
    title: 'Ondernemingen in oprichting of expansie',
    shortDesc:
      'U richt een S.L. op, breidt uw Nederlandse onderneming uit naar Spanje, of professionaliseert uw structuur als autónomo. Wij dekken oprichting, fiscaal regime, arbeidsrecht en vergunning — onder één dak.',
    metaTitle: 'Onderneming opzetten in Spanje · López & Mora',
    metaDescription:
      'Buitenlandse onderneming oprichten of uitbreiden naar Spanje? Eén kantoor voor oprichting, fiscaal regime, arbeidsrecht en vergunning.',
    focusKeyword: 'onderneming opzetten Spanje als buitenlander',
  },
  {
    slug: 'internationale-residenten',
    numeral: 'III',
    title: 'Internationale residenten',
    shortDesc:
      'U woont in Spanje en loopt vast op de aangifte, het erfrecht of een arbeidsconflict. Wij begeleiden u in uw eigen taal, met grondige kennis van het Spaanse systeem én de internationale context.',
    metaTitle: 'Wonen in Spanje als buitenlander · López & Mora',
    metaDescription:
      'Erfbelasting, Modelo 720, IRPF, autónomo-structuur of arbeidsconflict? Wij begeleiden u in uw eigen taal, vanuit Spaanse expertise.',
    focusKeyword: 'belastingadvies wonen in Spanje als Nederlander',
  },
];

/**
 * WhatsApp deep-link generator — voorgedefinieerd intro-bericht per pagina-context.
 * Designrichting + Websitecopy §microcopy: contextuele variant per pagina.
 */
export function whatsappLink(intro: string = 'Goedendag. Ik heb een vraag over uw dienstverlening.'): string {
  const text = encodeURIComponent(intro);
  return `https://wa.me/${SITE.whatsappNumber}?text=${text}`;
}
