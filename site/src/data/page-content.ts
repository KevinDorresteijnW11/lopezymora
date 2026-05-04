/**
 * Pagina-content per taal — alle pagina-specifieke teksten voor de 8 niet-template-pagina's.
 *
 * Talen: ES (default canonical), CA, EN, NL.
 * Niet-NL = machinevertaling, vereist native revisie vóór livegang (R2).
 */

import type { Lang } from './i18n';

// Per pagina-sectie bevat dit object alle copy-strings.
// Lange strings (alinea's) gebruiken `\n\n` om alinea's te scheiden.

export interface HomepageContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; h1: string[]; subkop: string };
  trustband: { display: string; label: string }[];
  definitionLead: { eyebrow: string; h2: string; alineas: string[] };
  situations: { eyebrow: string; heading: string };
  servicesGrid: { eyebrow: string; heading: string; intro: string };
  cases: { eyebrow: string; heading: string; items: { nr: string; title: string; body: string }[] };
  whitepaper: {
    eyebrow: string;
    heading: string;
    body: string;
    coverAlt: string;
    formLabel: string;
    formPlaceholder: string;
    langQuestion: string;
    consent: string;
    consentLink: string;
    submit: string;
    privacyText: string;
  };
  team: { eyebrow: string; heading: string; linkText: string };
  slotCta: { eyebrow: string; heading: string; body: string; whatsappMsg: string };
}

export interface DienstenOverviewContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; h1: string; subkop: string };
  intro: string[];
  slotCta: { eyebrow: string; heading: string; body: string; whatsappMsg: string };
}

export interface VoorWieOverviewContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; h1: string; subkop: string };
  slotCta: { eyebrow: string; heading: string; body: string; whatsappMsg: string };
}

export interface AboutContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; h1: string[]; subkop: string };
  timeline: { heading: string; eyebrow: string; items: { year: string; title: string; body: string }[] };
  office: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    linkText: string;
    imageAlt: string;
  };
  team: { eyebrow: string; heading: string; intro: string };
  method: {
    eyebrow: string;
    heading: string;
    intro: string;
    principles: { numeral: string; title: string; body: string }[];
  };
  coop: { eyebrow: string; heading: string; paragraphs: string[]; linkText: string };
  anchoring: {
    eyebrow: string;
    heading: string;
    eu: { title: string; body: string; todo: string };
    associations: { title: string; todo: string };
  };
  slotCta: { eyebrow: string; heading: string; body: string; whatsappMsg: string };
}

export interface ContactContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; h1: string; subkop: string };
  cards: {
    primary: {
      eyebrow: string;
      title: string;
      body: string;
      meta: string;
      cta: string;
      todo: string;
    };
    whatsapp: { eyebrow: string; title: string; body: string };
    form: {
      eyebrow: string;
      title: string;
      body: string;
      toggleShow: string;
      toggleHide: string;
    };
  };
  direct: {
    classicEyebrow: string;
    classicHeading: string;
    hoursEyebrow: string;
    hoursHeading: string;
    hoursTodo: string;
    hoursMonThu: string;
    hoursFri: string;
    hoursWeekend: string;
    hoursNote: string;
  };
  location: {
    eyebrow: string;
    heading: string;
    byCar: string;
    byCarBody: string;
    byTransit: string;
    byTransitBody: string;
    note: string;
    mapText: string;
    mapButton: string;
    mapTodo: string;
  };
}

export interface KennisContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; h1: string; subkop: string };
  whitepaper: { eyebrow: string; heading: string; body: string; cta: string };
  articles: {
    eyebrow: string;
    heading: string;
    filterTopic: string;
    filterLang: string;
    emptyHeading: string;
    emptyBody: string;
    emptyCta: string;
  };
  topics: {
    eyebrow: string;
    heading: string;
    intro: string;
    columns: { title: string; items: string[] }[];
  };
}

export interface WhitepaperContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; h1: string[]; subkop: string };
  content: {
    heading: string;
    body: string;
    specsTitle: string;
    specs: { label: string; value: string }[];
  };
  form: {
    heading: string;
    firstName: string;
    firstNamePlaceholder: string;
    lastName: string;
    lastNamePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    langQuestion: string;
    background: string;
    backgroundOptions: { value: string; label: string }[];
    consent: string;
    submit: string;
    privacy: string;
  };
  faq: { heading: string; items: { question: string; answer: string }[] };
  slotCta: { eyebrow: string; heading: string; body: string; whatsappMsg: string };
}

export interface UtilityContent {
  conceptBanner: { title: string; body: string };
}

// =====================================================================
// HOMEPAGE
// =====================================================================
export const HOMEPAGE: Record<Lang, HomepageContent> = {
  nl: {
    meta: {
      title: 'Multidisciplinair adviesbureau in Valencia · López & Mora',
      description:
        'Juridisch, fiscaal en administratief advies onder één regie. Voor investeerders, ondernemers en internationale residenten in Comunidad Valenciana. Sinds 2000.',
    },
    hero: {
      eyebrow: 'Multidisciplinair adviesbureau · Picassent · Sinds 2000',
      h1: ['Eén kantoor.', 'Elf disciplines.', 'Vijfentwintig jaar.'],
      subkop:
        'Juridisch, fiscaal en administratief advies onder één regie. Voor residenten, ondernemers en internationale investeerders in Comunidad Valenciana.',
    },
    trustband: [
      { display: 'Sinds 2000', label: 'Continuïteit' },
      { display: '11 disciplines', label: 'Specialismen' },
      { display: '4 talen', label: 'ES · CA · EN · NL' },
      { display: 'Comunidad Valenciana', label: 'Regio' },
    ],
    definitionLead: {
      eyebrow: 'Onze positie',
      h2: 'Eén kantoor. Elf disciplines. Vijfentwintig jaar.',
      alineas: [
        'López & Mora is het multidisciplinaire adviesbureau in Comunidad Valenciana dat juridisch, fiscaal en administratief advies onder één regie levert. Wij voeren één dossier per cliënt — niet drie losse adviseurs naast elkaar.',
        'Daar waar makelaars, gestorías en advocaten ieder bij hun eigen grens stoppen, dragen wij de samenhang. De aankoopstructuur, de fiscale gevolgen, de erfrechtelijke clausule en de openingsvergunning zijn voor uw zaak één geheel. Bij ons zijn ze dat ook.',
        'Vijfentwintig jaar bouwden wij dit kantoor. In die tijd verschoof onze cliëntèle van regionaal naar internationaal, van Spaans naar viertalig. De methode bleef dezelfde: gewogen, discreet, op tijd.',
      ],
    },
    situations: { eyebrow: 'Voor wie', heading: 'Drie wegen naar één dossier.' },
    servicesGrid: {
      eyebrow: 'Specialismen',
      heading: 'Elf disciplines. Eén kantoor.',
      intro:
        'Bedrijfsoprichting, fiscaal beleid, boekhouding, arbeidsrecht, civiel- en mercantielrecht, financiële planning, coöperatief recht, subsidies, arbo, gegevensbescherming en vergunningen. Elk specialisme telt op zichzelf — maar de meeste cliëntdossiers raken er drie of meer tegelijk. Daarom ze onder één regie.',
    },
    cases: {
      eyebrow: 'Casuïstiek · zonder namen',
      heading: 'Wat wij doen, in werkelijkheid.',
      items: [
        {
          nr: '01',
          title: 'Een Nederlandse investeerder verwerft een tweede woning aan de kust.',
          body: 'Investeerder uit Amsterdam koopt een vakantiewoning in de provincie Valencia. Wij regelden de NIE, de aankoopstructuur via een fiscaal optimale route, de erfrechtelijke clausule voor de twee kinderen, en de verhuurvergunning voor toeristisch gebruik. Doorlooptijd: zes weken vanaf eerste consult tot ondertekening notariële akte. Disciplines betrokken: juridisch, fiscaal, vergunningen.',
        },
        {
          nr: '02',
          title: 'Een Duitse ondernemer breidt zijn GmbH uit naar Spanje.',
          body: 'Maakindustrie-ondernemer richt een Spaanse S.L. op als dochter van zijn Duitse GmbH. Wij begeleidden de constitutie, het fiscale regime tussen beide vennootschappen, de eerste vier arbeidscontracten, en de openingsvergunning voor het magazijn in Castellón. Doorlooptijd: tien weken vanaf NIE-aanvraag tot operationele opening. Disciplines betrokken: bedrijfsoprichting, fiscaal, arbeidsrecht, vergunningen.',
        },
        {
          nr: '03',
          title: 'Een Britse gepensioneerde lost een erfrechtelijk vraagstuk op.',
          body: 'Rentenier in Alicante erft van een familielid in het Verenigd Koninkrijk en moet de Spaanse fiscale gevolgen regelen. Wij beoordeelden de Britse erfenis op Spaanse fiscaliteit, voerden de aangifte erfbelasting uit, en pasten zijn Modelo 720-vermogensaangifte aan. Doorlooptijd: vier weken. Disciplines betrokken: fiscaal, juridisch.',
        },
      ],
    },
    whitepaper: {
      eyebrow: 'Gids · 2026',
      heading: 'Een complete gids voor buitenlandse investeerders.',
      body: 'Vastgoed verwerven in Comunidad Valenciana als buitenlandse investeerder vraagt om meer dan een goede makelaar. Onze gids loopt door de juridische structuur, fiscale gevolgen, erfrechtelijke implicaties en praktische stappen — van NIE tot verhuurvergunning. Vijfendertig pagina’s, opgesteld door onze adviseurs, kosteloos beschikbaar.',
      coverAlt: 'Whitepaper-cover: Vastgoed verwerven in Comunidad Valenciana als buitenlandse investeerder',
      formLabel: 'Uw e-mailadres',
      formPlaceholder: 'naam@voorbeeld.nl',
      langQuestion: 'In welke taal wenst u de gids?',
      consent:
        'Ik heb het privacybeleid gelezen en geef toestemming om mijn e-mailadres te gebruiken voor het toezenden van de gids.',
      consentLink: 'privacybeleid',
      submit: 'Download de gids',
      privacyText:
        'Uw e-mailadres blijft bij ons. Wij voldoen volledig aan de RGPD. U kunt zich op elk moment uitschrijven.',
    },
    team: {
      eyebrow: 'Team · uw aanspreekpunten',
      heading: 'Het team. In vier talen.',
      linkText: 'Maak kennis met het volledige team',
    },
    slotCta: {
      eyebrow: 'Uw consult',
      heading: 'Uw dossier verdient regie.',
      body: 'Reserveer een eerste consult van dertig minuten. Wij brengen uw situatie in kaart, geven een eerlijke inschatting van wat speelt, en wijzen u — als wij niet de juiste partij zijn — door naar wie dat wel is.',
      whatsappMsg: 'Goedendag. Ik wil graag een eerste consult bespreken.',
    },
  },

  es: {
    meta: {
      title: 'Asesoría multidisciplinar en Valencia · López & Mora',
      description:
        'Asesoramiento jurídico, fiscal y administrativo bajo una sola dirección. Para inversores, empresas y residentes internacionales en la Comunidad Valenciana. Desde 2000.',
    },
    hero: {
      eyebrow: 'Asesoría multidisciplinar · Picassent · Desde 2000',
      h1: ['Un solo despacho.', 'Once disciplinas.', 'Veinticinco años.'],
      subkop:
        'Asesoramiento jurídico, fiscal y administrativo bajo una sola dirección. Para residentes, empresas e inversores internacionales en la Comunidad Valenciana.',
    },
    trustband: [
      { display: 'Desde 2000', label: 'Continuidad' },
      { display: '11 disciplinas', label: 'Especialidades' },
      { display: '4 idiomas', label: 'ES · CA · EN · NL' },
      { display: 'Comunidad Valenciana', label: 'Región' },
    ],
    definitionLead: {
      eyebrow: 'Nuestra posición',
      h2: 'Un solo despacho. Once disciplinas. Veinticinco años.',
      alineas: [
        'López & Mora es la asesoría multidisciplinar en la Comunidad Valenciana que ofrece asesoramiento jurídico, fiscal y administrativo bajo una única dirección. Llevamos un solo expediente por cliente — no tres asesores independientes en paralelo.',
        'Allí donde agentes inmobiliarios, gestorías y abogados se detienen cada uno en su frontera, nosotros sostenemos la coherencia. La estructura de compra, las consecuencias fiscales, la cláusula sucesoria y la licencia de apertura forman para su asunto un único conjunto. Para nosotros también.',
        'Veinticinco años hemos construido este despacho. En ese tiempo nuestra clientela se desplazó de regional a internacional, del español al cuatrilingüe. El método siguió siendo el mismo: ponderado, discreto, puntual.',
      ],
    },
    situations: { eyebrow: 'Para quién', heading: 'Tres caminos hacia un solo expediente.' },
    servicesGrid: {
      eyebrow: 'Especialidades',
      heading: 'Once disciplinas. Un único despacho.',
      intro:
        'Constitución de empresas, asesoramiento fiscal, contable, laboral, jurídico, financiero, cooperativas, subvenciones, prevención de riesgos laborales, protección de datos y licencias. Cada especialidad cuenta por sí misma — pero la mayoría de expedientes tocan tres o más a la vez. Por eso bajo una sola dirección.',
    },
    cases: {
      eyebrow: 'Casuística · sin nombres',
      heading: 'Lo que hacemos, en realidad.',
      items: [
        {
          nr: '01',
          title: 'Un inversor neerlandés adquiere una segunda vivienda en la costa.',
          body: 'Inversor de Ámsterdam compra una vivienda vacacional en la provincia de Valencia. Tramitamos el NIE, la estructura de compra por una vía fiscalmente óptima, la cláusula sucesoria para los dos hijos y la licencia de alquiler turístico. Plazo: seis semanas desde la primera consulta hasta la firma notarial. Disciplinas implicadas: jurídica, fiscal, licencias.',
        },
        {
          nr: '02',
          title: 'Un empresario alemán amplía su GmbH a España.',
          body: 'Empresario industrial constituye una S.L. española como filial de su GmbH alemana. Acompañamos la constitución, el régimen fiscal entre ambas sociedades, los primeros cuatro contratos laborales y la licencia de apertura para la nave de Castellón. Plazo: diez semanas desde la solicitud del NIE hasta la apertura operativa. Disciplinas implicadas: constitución, fiscal, laboral, licencias.',
        },
        {
          nr: '03',
          title: 'Un jubilado británico resuelve una cuestión sucesoria.',
          body: 'Rentista en Alicante hereda de un familiar en el Reino Unido y debe regularizar las consecuencias fiscales españolas. Evaluamos la herencia británica en clave fiscal española, presentamos el impuesto de sucesiones y actualizamos su declaración Modelo 720. Plazo: cuatro semanas. Disciplinas implicadas: fiscal, jurídica.',
        },
      ],
    },
    whitepaper: {
      eyebrow: 'Guía · 2026',
      heading: 'Una guía completa para inversores extranjeros.',
      body: 'Adquirir un inmueble en la Comunidad Valenciana como inversor extranjero exige más que un buen agente inmobiliario. Nuestra guía recorre la estructura jurídica, las consecuencias fiscales, las implicaciones sucesorias y los pasos prácticos — del NIE a la licencia de alquiler. Treinta y cinco páginas, redactadas por nuestros asesores, gratuita.',
      coverAlt: 'Portada de la guía: Adquirir inmuebles en la Comunidad Valenciana como inversor extranjero',
      formLabel: 'Su correo electrónico',
      formPlaceholder: 'nombre@ejemplo.es',
      langQuestion: '¿En qué idioma desea la guía?',
      consent:
        'He leído la política de privacidad y consiento el uso de mi correo electrónico para recibir la guía.',
      consentLink: 'política de privacidad',
      submit: 'Descargar la guía',
      privacyText:
        'Su correo electrónico permanece en nuestras manos. Cumplimos plenamente con el RGPD. Puede darse de baja en cualquier momento.',
    },
    team: {
      eyebrow: 'Equipo · sus interlocutores',
      heading: 'El equipo. En cuatro idiomas.',
      linkText: 'Conozca a todo el equipo',
    },
    slotCta: {
      eyebrow: 'Su consulta',
      heading: 'Su expediente merece dirección.',
      body: 'Reserve una primera consulta de treinta minutos. Trazamos su situación, le damos una valoración honesta de lo que está en juego y, si no somos la firma adecuada, le orientamos hacia quien sí lo es.',
      whatsappMsg: 'Buenos días. Me gustaría hablar de una primera consulta.',
    },
  },

  ca: {
    meta: {
      title: 'Assessoria multidisciplinària a València · López & Mora',
      description:
        'Assessorament jurídic, fiscal i administratiu sota una única direcció. Per a inversors, empreses i residents internacionals a la Comunitat Valenciana. Des del 2000.',
    },
    hero: {
      eyebrow: 'Assessoria multidisciplinària · Picassent · Des del 2000',
      h1: ['Un sol despatx.', 'Onze disciplines.', 'Vint-i-cinc anys.'],
      subkop:
        'Assessorament jurídic, fiscal i administratiu sota una única direcció. Per a residents, empreses i inversors internacionals a la Comunitat Valenciana.',
    },
    trustband: [
      { display: 'Des del 2000', label: 'Continuïtat' },
      { display: '11 disciplines', label: 'Especialitats' },
      { display: '4 idiomes', label: 'ES · CA · EN · NL' },
      { display: 'Comunitat Valenciana', label: 'Regió' },
    ],
    definitionLead: {
      eyebrow: 'La nostra posició',
      h2: 'Un sol despatx. Onze disciplines. Vint-i-cinc anys.',
      alineas: [
        'López & Mora és l’assessoria multidisciplinària a la Comunitat Valenciana que ofereix assessorament jurídic, fiscal i administratiu sota una única direcció. Portem un sol expedient per client — no tres assessors independents en paral·lel.',
        'Allà on agents immobiliaris, gestories i advocats s’aturen cadascú a la seva frontera, nosaltres mantenim la coherència. L’estructura de compra, les conseqüències fiscals, la clàusula successòria i la llicència d’obertura formen per al vostre cas un sol conjunt. Per a nosaltres també.',
        'Vint-i-cinc anys hem construït aquest despatx. En aquest temps la nostra clientela s’ha desplaçat de regional a internacional, del castellà al quatrilingüe. El mètode s’ha mantingut: ponderat, discret, puntual.',
      ],
    },
    situations: { eyebrow: 'Per a qui', heading: 'Tres camins cap a un sol expedient.' },
    servicesGrid: {
      eyebrow: 'Especialitats',
      heading: 'Onze disciplines. Un sol despatx.',
      intro:
        'Constitució d’empreses, assessorament fiscal, comptable, laboral, jurídic, financer, cooperatives, subvencions, prevenció de riscos laborals, protecció de dades i llicències. Cada especialitat compta per ella mateixa — però la majoria d’expedients en toquen tres o més alhora. Per això sota una sola direcció.',
    },
    cases: {
      eyebrow: 'Casuística · sense noms',
      heading: 'El que fem, realment.',
      items: [
        {
          nr: '01',
          title: 'Un inversor neerlandès adquireix una segona residència a la costa.',
          body: 'Inversor d’Amsterdam compra un habitatge vacacional a la província de València. Tramitàrem el NIE, l’estructura de compra per una via fiscalment òptima, la clàusula successòria per als dos fills i la llicència de lloguer turístic. Termini: sis setmanes des de la primera consulta fins a la signatura notarial. Disciplines implicades: jurídica, fiscal, llicències.',
        },
        {
          nr: '02',
          title: 'Un empresari alemany amplia la seva GmbH a Espanya.',
          body: 'Empresari industrial constitueix una S.L. espanyola com a filial de la seva GmbH alemanya. Acompanyàrem la constitució, el règim fiscal entre les dues societats, els primers quatre contractes laborals i la llicència d’obertura per a la nau de Castelló. Termini: deu setmanes des de la sol·licitud del NIE fins a l’obertura operativa. Disciplines implicades: constitució, fiscal, laboral, llicències.',
        },
        {
          nr: '03',
          title: 'Un jubilat britànic resol una qüestió successòria.',
          body: 'Rendista a Alacant hereta d’un familiar al Regne Unit i ha de regularitzar les conseqüències fiscals espanyoles. Avaluàrem l’herència britànica en clau fiscal espanyola, presentàrem l’impost de successions i actualitzàrem la seva declaració Model 720. Termini: quatre setmanes. Disciplines implicades: fiscal, jurídica.',
        },
      ],
    },
    whitepaper: {
      eyebrow: 'Guia · 2026',
      heading: 'Una guia completa per a inversors estrangers.',
      body: 'Adquirir un immoble a la Comunitat Valenciana com a inversor estranger exigeix més que un bon agent immobiliari. La nostra guia recorre l’estructura jurídica, les conseqüències fiscals, les implicacions successòries i els passos pràctics — del NIE a la llicència de lloguer. Trenta-cinc pàgines, redactades pels nostres assessors, gratuïtes.',
      coverAlt: 'Portada de la guia: Adquirir immobles a la Comunitat Valenciana com a inversor estranger',
      formLabel: 'El seu correu electrònic',
      formPlaceholder: 'nom@exemple.cat',
      langQuestion: 'En quin idioma vol la guia?',
      consent:
        'He llegit la política de privacitat i consento l’ús del meu correu electrònic per rebre la guia.',
      consentLink: 'política de privacitat',
      submit: 'Descarregar la guia',
      privacyText:
        'El seu correu electrònic queda a les nostres mans. Complim plenament amb el RGPD. Pot donar-se de baixa en qualsevol moment.',
    },
    team: {
      eyebrow: 'Equip · els seus interlocutors',
      heading: 'L’equip. En quatre idiomes.',
      linkText: 'Coneixeu tot l’equip',
    },
    slotCta: {
      eyebrow: 'La seva consulta',
      heading: 'El seu expedient mereix direcció.',
      body: 'Reserveu una primera consulta de trenta minuts. Tracem la vostra situació, us oferim una valoració honesta del que està en joc i, si no som el despatx adequat, us orientem cap a qui sí ho és.',
      whatsappMsg: 'Bon dia. Vull parlar d’una primera consulta.',
    },
  },

  en: {
    meta: {
      title: 'Multidisciplinary advisory firm in Valencia · López & Mora',
      description:
        'Legal, tax and administrative advice under a single direction. For investors, businesses and international residents in the Valencia region. Since 2000.',
    },
    hero: {
      eyebrow: 'Multidisciplinary advisory firm · Picassent · Since 2000',
      h1: ['One firm.', 'Eleven disciplines.', 'Twenty-five years.'],
      subkop:
        'Legal, tax and administrative advice under a single direction. For residents, businesses and international investors in the Valencia region.',
    },
    trustband: [
      { display: 'Since 2000', label: 'Continuity' },
      { display: '11 disciplines', label: 'Specialisms' },
      { display: '4 languages', label: 'ES · CA · EN · NL' },
      { display: 'Valencia region', label: 'Area' },
    ],
    definitionLead: {
      eyebrow: 'Our position',
      h2: 'One firm. Eleven disciplines. Twenty-five years.',
      alineas: [
        'López & Mora is the multidisciplinary advisory firm in the Valencia region that delivers legal, tax and administrative advice under a single direction. We carry one file per client — not three separate advisers running in parallel.',
        'Where estate agents, gestorías and lawyers each stop at their own boundary, we hold the coherence. The acquisition structure, the tax consequences, the inheritance clause and the opening licence form one whole for your matter. They do for us as well.',
        'Twenty-five years we have built this practice. In that time our clientele has shifted from regional to international, from Spanish to four languages. The method has remained the same: weighed, discreet, on time.',
      ],
    },
    situations: { eyebrow: 'For whom', heading: 'Three paths to one file.' },
    servicesGrid: {
      eyebrow: 'Specialisms',
      heading: 'Eleven disciplines. One firm.',
      intro:
        'Company formation, tax advisory, accounting, employment law, civil and commercial law, financial planning, cooperative law, subsidies, occupational safety, data protection and licences. Each specialism stands on its own — but most client files touch three or more at the same time. That is why under one direction.',
    },
    cases: {
      eyebrow: 'Cases · without names',
      heading: 'What we do, in practice.',
      items: [
        {
          nr: '01',
          title: 'A Dutch investor acquires a second home on the coast.',
          body: 'An investor from Amsterdam buys a holiday home in the province of Valencia. We arranged the NIE, structured the acquisition along a tax-efficient route, drafted the inheritance clause for the two children and obtained the tourist rental licence. Lead time: six weeks from first consultation to notarial deed. Disciplines involved: legal, tax, licences.',
        },
        {
          nr: '02',
          title: 'A German entrepreneur expands his GmbH into Spain.',
          body: 'A manufacturing entrepreneur establishes a Spanish S.L. as a subsidiary of his German GmbH. We supported the incorporation, the tax regime between the two entities, the first four employment contracts and the opening licence for the warehouse in Castellón. Lead time: ten weeks from NIE application to operational opening. Disciplines involved: company formation, tax, employment, licences.',
        },
        {
          nr: '03',
          title: 'A British retiree resolves an inheritance matter.',
          body: 'A retiree in Alicante inherits from a relative in the United Kingdom and needs to regularise the Spanish tax consequences. We assessed the British estate against Spanish tax rules, filed the inheritance tax return and updated his Modelo 720 wealth declaration. Lead time: four weeks. Disciplines involved: tax, legal.',
        },
      ],
    },
    whitepaper: {
      eyebrow: 'Guide · 2026',
      heading: 'A complete guide for foreign investors.',
      body: 'Acquiring property in the Valencia region as a foreign investor takes more than a good estate agent. Our guide walks through the legal structure, tax consequences, inheritance implications and practical steps — from NIE to rental licence. Thirty-five pages, drafted by our advisers, free of charge.',
      coverAlt: 'Whitepaper cover: Acquiring property in the Valencia region as a foreign investor',
      formLabel: 'Your email address',
      formPlaceholder: 'name@example.com',
      langQuestion: 'In which language would you like to receive the guide?',
      consent:
        'I have read the privacy policy and consent to my email address being used to send me the guide.',
      consentLink: 'privacy policy',
      submit: 'Download the guide',
      privacyText:
        'Your email address stays with us. We fully comply with the GDPR. You can unsubscribe at any time.',
    },
    team: {
      eyebrow: 'Team · your contacts',
      heading: 'The team. In four languages.',
      linkText: 'Meet the full team',
    },
    slotCta: {
      eyebrow: 'Your consultation',
      heading: 'Your file deserves direction.',
      body: 'Book a first consultation of thirty minutes. We map your situation, give you an honest read of what is at stake and — if we are not the right firm — point you to who is.',
      whatsappMsg: 'Good day. I would like to discuss a first consultation.',
    },
  },
};

// =====================================================================
// DIENSTEN-OVERVIEW
// =====================================================================
export const DIENSTEN_OVERVIEW: Record<Lang, DienstenOverviewContent> = {
  nl: {
    meta: {
      title: 'Diensten · López & Mora Asesores Valencia',
      description:
        'Elf disciplines onder één dak: fiscaal, juridisch, arbeid, boekhouding, RGPD, vergunningen en meer. Eén kantoor, één dossier per cliënt.',
    },
    hero: {
      eyebrow: 'Diensten',
      h1: 'Elf disciplines. Eén dossier.',
      subkop:
        'Bij López & Mora behandelt één regisseur uw dossier — ook als uw situatie drie of vier specialismen tegelijk raakt. Hieronder het volledige overzicht. Per discipline werken wij voor particulieren, ondernemingen en internationale residenten in Comunidad Valenciana.',
    },
    intro: [
      'Een fiscaal vraagstuk staat zelden alleen. Wie als buitenlander vastgoed koopt, krijgt te maken met juridische structuur, fiscale aangifte én een verhuurvergunning. Wie een onderneming opricht, raakt bedrijfsoprichting, arbeidsrecht en gegevensbescherming in één beweging. Wie als gepensioneerde een Spaanse erfenis ontvangt, ziet erfbelasting, vermogensaangifte en juridische beoordeling samenkomen.',
      'Onze elf disciplines zijn daarom niet elf losse winkels. Ze zijn elf gespecialiseerde adviseurs die intern afstemmen, één regisseur per cliënt benoemen, en samen één samenhangend dossier voeren. Voor u betekent dat: één aanspreekpunt, één mailbox, één vaste lijn. Voor ons betekent het: dat de fiscale strategie en de juridische clausule elkaar nooit tegenspreken, omdat ze in hetzelfde overleg worden bepaald.',
      'Hieronder het overzicht van onze elf specialismen. Elke pagina opent met een directe definitie van de dienst, gevolgd door wat eronder valt, voor wie het relevant is, hoe wij werken en welke vragen wij vaak krijgen. Per dienst kunt u een eerste consult van dertig minuten reserveren — gericht op precies dat specialisme, met een adviseur die het dagelijks behandelt.',
    ],
    slotCta: {
      eyebrow: 'Niet zeker welke dienst past?',
      heading: 'Eén consult. Wij wijzen het juiste pad.',
      body: 'Veel cliënten weten alleen dat ze "iets met fiscaliteit en erfrecht" willen regelen. Reserveer een eerste consult van dertig minuten — wij bepalen samen welke disciplines uw situatie raakt en wie het regie-aanspreekpunt wordt.',
      whatsappMsg: 'Goedendag. Ik weet nog niet welke dienst ik nodig heb.',
    },
  },
  es: {
    meta: {
      title: 'Servicios · Asesoría López & Mora Valencia',
      description:
        'Once disciplinas bajo un único despacho: fiscal, jurídico, laboral, contable, RGPD, licencias y más. Una sola firma, un solo expediente.',
    },
    hero: {
      eyebrow: 'Servicios',
      h1: 'Once disciplinas. Un solo expediente.',
      subkop:
        'En López & Mora un solo regente lleva su expediente — aun cuando su situación toca tres o cuatro especialidades a la vez. A continuación, el listado completo. Por disciplina trabajamos para particulares, empresas y residentes internacionales en la Comunidad Valenciana.',
    },
    intro: [
      'Una cuestión fiscal rara vez viene sola. Quien compra inmuebles como extranjero se enfrenta a estructura jurídica, declaración fiscal y licencia de alquiler. Quien constituye una empresa toca constitución, derecho laboral y protección de datos en un solo movimiento. Quien recibe una herencia española como jubilado ve confluir impuesto de sucesiones, declaración patrimonial y revisión jurídica.',
      'Nuestras once disciplinas no son, por tanto, once tiendas independientes. Son once asesores especializados que se coordinan internamente, designan un regente por cliente y llevan juntos un único expediente coherente. Para usted significa: un solo interlocutor, una bandeja, una línea fija. Para nosotros significa: que la estrategia fiscal y la cláusula jurídica nunca se contradicen, porque se deciden en la misma reunión.',
      'A continuación, el resumen de nuestras once especialidades. Cada página abre con una definición directa del servicio, seguida de qué cubre, para quién es relevante, cómo trabajamos y qué preguntas recibimos a menudo. Por servicio puede reservar una primera consulta de treinta minutos — centrada precisamente en esa especialidad, con un asesor que la trabaja a diario.',
    ],
    slotCta: {
      eyebrow: '¿No sabe qué servicio le encaja?',
      heading: 'Una consulta. Le indicamos el camino.',
      body: 'Muchos clientes solo saben que quieren regular "algo con fiscalidad y herencias". Reserve una primera consulta de treinta minutos — determinamos juntos qué disciplinas toca su situación y quién será el interlocutor regente.',
      whatsappMsg: 'Buenos días. Aún no sé qué servicio necesito.',
    },
  },
  ca: {
    meta: {
      title: 'Serveis · Assessoria López & Mora València',
      description:
        'Onze disciplines sota un sol despatx: fiscal, jurídic, laboral, comptable, RGPD, llicències i més. Un sol despatx, un sol expedient.',
    },
    hero: {
      eyebrow: 'Serveis',
      h1: 'Onze disciplines. Un sol expedient.',
      subkop:
        'A López & Mora un sol regent porta el vostre expedient — fins i tot quan la vostra situació toca tres o quatre especialitats alhora. A continuació, el llistat complet. Per disciplina treballem per a particulars, empreses i residents internacionals a la Comunitat Valenciana.',
    },
    intro: [
      'Una qüestió fiscal rarament ve sola. Qui compra immobles com a estranger s’enfronta a estructura jurídica, declaració fiscal i llicència de lloguer. Qui constitueix una empresa toca constitució, dret laboral i protecció de dades en un sol moviment. Qui rep una herència espanyola com a jubilat veu confluir impost de successions, declaració patrimonial i revisió jurídica.',
      'Les nostres onze disciplines no són, per tant, onze botigues independents. Són onze assessors especialitzats que es coordinen internament, designen un regent per client i porten junts un únic expedient coherent. Per a vós significa: un sol interlocutor, una bústia, una línia fixa. Per a nosaltres significa: que l’estratègia fiscal i la clàusula jurídica mai es contradiuen, perquè es decideixen a la mateixa reunió.',
      'A continuació, el resum de les nostres onze especialitats. Cada pàgina obre amb una definició directa del servei, seguida del que cobreix, per a qui és rellevant, com treballem i quines preguntes rebem sovint. Per servei podeu reservar una primera consulta de trenta minuts — centrada precisament en aquesta especialitat, amb un assessor que la treballa diàriament.',
    ],
    slotCta: {
      eyebrow: 'No sabeu quin servei us encaixa?',
      heading: 'Una consulta. Us indiquem el camí.',
      body: 'Molts clients només saben que volen regular "alguna cosa amb fiscalitat i herències". Reserveu una primera consulta de trenta minuts — determinem junts quines disciplines toca la vostra situació i qui serà l’interlocutor regent.',
      whatsappMsg: 'Bon dia. Encara no sé quin servei necessito.',
    },
  },
  en: {
    meta: {
      title: 'Services · López & Mora Asesores Valencia',
      description:
        'Eleven disciplines under one roof: tax, legal, employment, accounting, GDPR, licences and more. One firm, one file per client.',
    },
    hero: {
      eyebrow: 'Services',
      h1: 'Eleven disciplines. One file.',
      subkop:
        'At López & Mora a single director carries your file — even when your situation touches three or four specialisms at once. The full overview is below. Per discipline we work for individuals, businesses and international residents in the Valencia region.',
    },
    intro: [
      'A tax question rarely stands alone. A foreigner buying property faces legal structure, tax return and rental licence. Someone setting up a business touches incorporation, employment law and data protection in one motion. A retiree receiving a Spanish inheritance sees inheritance tax, wealth declaration and legal assessment converge.',
      'Our eleven disciplines are therefore not eleven separate shops. They are eleven specialised advisers who coordinate internally, designate one director per client and together carry a single coherent file. For you that means: one contact, one inbox, one direct line. For us it means: that the tax strategy and the legal clause never contradict each other, because they are decided in the same meeting.',
      'Below the overview of our eleven specialisms. Each page opens with a direct definition of the service, followed by what it covers, who it is relevant for, how we work and which questions we often receive. Per service you can book a first consultation of thirty minutes — focused precisely on that specialism, with an adviser who handles it daily.',
    ],
    slotCta: {
      eyebrow: 'Not sure which service fits?',
      heading: 'One consultation. We point the right path.',
      body: 'Many clients only know they want to arrange "something to do with tax and inheritance". Book a first consultation of thirty minutes — together we determine which disciplines your situation touches and who becomes your director.',
      whatsappMsg: 'Good day. I am not yet sure which service I need.',
    },
  },
};

// =====================================================================
// VOOR-WIE-OVERVIEW
// =====================================================================
export const VOOR_WIE_OVERVIEW: Record<Lang, VoorWieOverviewContent> = {
  nl: {
    meta: {
      title: 'Voor wie · López & Mora Asesores Valencia',
      description:
        'Drie wegen naar één dossier. Voor buitenlandse investeerders, ondernemingen in oprichting of expansie, en internationale residenten in Comunidad Valenciana.',
    },
    hero: {
      eyebrow: 'Voor wie',
      h1: 'Drie wegen naar één dossier.',
      subkop:
        'Een fiscaal vraagstuk staat zelden alleen. Wij groeperen onze cliëntèle naar drie situaties die we het vaakst zien — buitenlandse investeerders, ondernemingen in oprichting of expansie, en internationale residenten. Per situatie tonen we welke disciplines uw dossier raakt, en welke senior-adviseur uw taal spreekt.',
    },
    slotCta: {
      eyebrow: 'Past geen van deze drie?',
      heading: 'Geen herkenning? Dan rechtstreeks via consult.',
      body: 'Niet elke situatie past in een hokje. Reserveer een eerste consult van dertig minuten — wij brengen uw situatie in kaart en bepalen welke disciplines uw dossier raakt.',
      whatsappMsg: 'Goedendag. Mijn situatie past niet duidelijk in een van de drie categorieën.',
    },
  },
  es: {
    meta: {
      title: 'Para quién · López & Mora Asesores Valencia',
      description:
        'Tres caminos hacia un solo expediente. Para inversores extranjeros, empresas en constitución o expansión y residentes internacionales en la Comunidad Valenciana.',
    },
    hero: {
      eyebrow: 'Para quién',
      h1: 'Tres caminos hacia un solo expediente.',
      subkop:
        'Una cuestión fiscal rara vez viene sola. Agrupamos nuestra clientela en tres situaciones que vemos con mayor frecuencia — inversores extranjeros, empresas en constitución o expansión y residentes internacionales. Por situación mostramos qué disciplinas toca su expediente y qué asesor senior habla su idioma.',
    },
    slotCta: {
      eyebrow: '¿No encaja en ninguna de las tres?',
      heading: '¿No se reconoce? Entonces directamente vía consulta.',
      body: 'No todas las situaciones encajan en una casilla. Reserve una primera consulta de treinta minutos — trazamos su situación y determinamos qué disciplinas toca su expediente.',
      whatsappMsg: 'Buenos días. Mi situación no encaja claramente en ninguna de las tres categorías.',
    },
  },
  ca: {
    meta: {
      title: 'Per a qui · López & Mora Assessoria València',
      description:
        'Tres camins cap a un sol expedient. Per a inversors estrangers, empreses en constitució o expansió i residents internacionals a la Comunitat Valenciana.',
    },
    hero: {
      eyebrow: 'Per a qui',
      h1: 'Tres camins cap a un sol expedient.',
      subkop:
        'Una qüestió fiscal rarament ve sola. Agrupem la nostra clientela en tres situacions que veiem amb més freqüència — inversors estrangers, empreses en constitució o expansió i residents internacionals. Per situació mostrem quines disciplines toca el vostre expedient i quin assessor sènior parla el vostre idioma.',
    },
    slotCta: {
      eyebrow: 'No us encaixa en cap de les tres?',
      heading: 'No us hi reconeixeu? Aleshores directament via consulta.',
      body: 'No totes les situacions encaixen en una casella. Reserveu una primera consulta de trenta minuts — tracem la vostra situació i determinem quines disciplines toca el vostre expedient.',
      whatsappMsg: 'Bon dia. La meva situació no encaixa clarament en cap de les tres categories.',
    },
  },
  en: {
    meta: {
      title: 'For whom · López & Mora Asesores Valencia',
      description:
        'Three paths to one file. For foreign investors, businesses being formed or expanding, and international residents in the Valencia region.',
    },
    hero: {
      eyebrow: 'For whom',
      h1: 'Three paths to one file.',
      subkop:
        'A tax question rarely stands alone. We group our clientele into three situations we see most often — foreign investors, businesses being formed or expanding, and international residents. Per situation we show which disciplines your file touches and which senior adviser speaks your language.',
    },
    slotCta: {
      eyebrow: 'None of these three apply?',
      heading: 'No match? Then directly via consultation.',
      body: 'Not every situation fits a box. Book a first consultation of thirty minutes — we map your situation and determine which disciplines your file touches.',
      whatsappMsg: 'Good day. My situation does not clearly fit one of the three categories.',
    },
  },
};

// =====================================================================
// UTILITY (concept-banner per taal)
// =====================================================================
export const UTILITY: Record<Lang, UtilityContent> = {
  nl: {
    conceptBanner: {
      title: 'Concept-vertaling',
      body: 'Deze taalversie is een concept dat nog door een native specialist gevalideerd moet worden vóór livegang.',
    },
  },
  es: {
    conceptBanner: {
      title: 'Traducción provisional',
      body: 'Esta versión lingüística es un borrador que debe ser revisado por un especialista nativo antes de su publicación.',
    },
  },
  ca: {
    conceptBanner: {
      title: 'Traducció provisional',
      body: 'Aquesta versió lingüística és un esborrany que ha de ser revisat per un especialista natiu abans de la publicació.',
    },
  },
  en: {
    conceptBanner: {
      title: 'Draft translation',
      body: 'This language version is a draft that must be reviewed by a native specialist before going live.',
    },
  },
};
