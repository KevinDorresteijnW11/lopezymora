/**
 * Sectie-eyebrows en koppen die in dienst- en situatiepagina-templates zitten.
 * Per taal apart. Niet pagina-specifiek — generiek over alle dienst-/situatiepagina's.
 */
import type { Lang } from './i18n';

export const SERVICE_PAGE_STRINGS: Record<Lang, {
  // D2
  d2Eyebrow: string;
  // D3
  d3Heading: string;
  // D4
  d4Eyebrow: string;
  d4Heading: string;
  // D5
  d5Eyebrow: string;
  d5Heading: string;
  // D6
  d6Eyebrow: string;
  // D7
  d7Eyebrow: string;
  d7Heading: string;
  // D9 / Slot
  d9Eyebrow: string;
  // D10
  d10Eyebrow: string;
  d10Heading: string;
  // Profile-eyebrows
  profileInvestor: string;
  profileBusiness: string;
  profileResident: string;
}> = {
  nl: {
    d2Eyebrow: 'Het directe antwoord',
    d3Heading: 'Wat dekt deze dienst?',
    d4Eyebrow: 'Voor wie typisch',
    d4Heading: 'Drie profielen die wij regelmatig zien.',
    d5Eyebrow: 'Onze werkwijze',
    d5Heading: 'Zo werken wij.',
    d6Eyebrow: 'Casuïstiek · zonder namen',
    d7Eyebrow: 'Veelgestelde vragen',
    d7Heading: 'Wat onze cliënten vaak vragen.',
    d9Eyebrow: 'Uw consult',
    d10Eyebrow: 'Verwante disciplines',
    d10Heading: 'Wat hier vaak bij komt.',
    profileInvestor: 'Investeerder',
    profileBusiness: 'Onderneming',
    profileResident: 'Resident',
  },
  es: {
    d2Eyebrow: 'La respuesta directa',
    d3Heading: '¿Qué cubre este servicio?',
    d4Eyebrow: 'Para quién, normalmente',
    d4Heading: 'Tres perfiles que vemos con frecuencia.',
    d5Eyebrow: 'Nuestro método',
    d5Heading: 'Así trabajamos.',
    d6Eyebrow: 'Casuística · sin nombres',
    d7Eyebrow: 'Preguntas frecuentes',
    d7Heading: 'Lo que nuestros clientes preguntan a menudo.',
    d9Eyebrow: 'Su consulta',
    d10Eyebrow: 'Disciplinas relacionadas',
    d10Heading: 'Lo que suele acompañar.',
    profileInvestor: 'Inversor',
    profileBusiness: 'Empresa',
    profileResident: 'Residente',
  },
  ca: {
    d2Eyebrow: 'La resposta directa',
    d3Heading: 'Què cobreix aquest servei?',
    d4Eyebrow: 'Per a qui, normalment',
    d4Heading: 'Tres perfils que veiem amb freqüència.',
    d5Eyebrow: 'El nostre mètode',
    d5Heading: 'Així treballem.',
    d6Eyebrow: 'Casuística · sense noms',
    d7Eyebrow: 'Preguntes freqüents',
    d7Heading: 'El que els nostres clients pregunten sovint.',
    d9Eyebrow: 'La seva consulta',
    d10Eyebrow: 'Disciplines relacionades',
    d10Heading: 'El que sol acompanyar.',
    profileInvestor: 'Inversor',
    profileBusiness: 'Empresa',
    profileResident: 'Resident',
  },
  en: {
    d2Eyebrow: 'The direct answer',
    d3Heading: 'What does this service cover?',
    d4Eyebrow: 'For whom typically',
    d4Heading: 'Three profiles we see regularly.',
    d5Eyebrow: 'Our method',
    d5Heading: 'How we work.',
    d6Eyebrow: 'Cases · without names',
    d7Eyebrow: 'Frequently asked questions',
    d7Heading: 'What our clients often ask.',
    d9Eyebrow: 'Your consultation',
    d10Eyebrow: 'Related disciplines',
    d10Heading: 'What often comes with this.',
    profileInvestor: 'Investor',
    profileBusiness: 'Business',
    profileResident: 'Resident',
  },
};

export const SITUATION_PAGE_STRINGS: Record<Lang, {
  s2Eyebrow: string;
  s2Heading: string;
  s2Center: string;
  s3Eyebrow: string;
  s3Heading: string;
  s4Eyebrow: string;
  s4Heading: string;
  s5EyebrowAvailable: string;
  s5EyebrowUpcoming: string;
  s5HeadingAvailable: string;
  s5CtaAvailable: string;
  s5CtaUpcoming: string;
  s5UpcomingPlaceholder: string;
  s6Eyebrow: string;
  s7Eyebrow: string;
  s8Eyebrow: string;
}> = {
  nl: {
    s2Eyebrow: 'Het complete dossier',
    s2Heading: 'Wat allemaal samenkomt onder één regie.',
    s2Center: 'Uw dossier',
    s3Eyebrow: 'De disciplines die uw dossier raakt',
    s3Heading: 'Welke specialismen wij hier inzetten.',
    s4Eyebrow: 'Wat onze cliënten vragen',
    s4Heading: 'Wat bezoekers ons vaak vragen.',
    s5EyebrowAvailable: 'Gids · 2026',
    s5EyebrowUpcoming: 'Aankomend · Najaar 2026',
    s5HeadingAvailable: 'Een complete gids voor buitenlandse investeerders.',
    s5CtaAvailable: 'Naar de gids',
    s5CtaUpcoming: 'Bericht mij',
    s5UpcomingPlaceholder: 'naam@voorbeeld.nl',
    s6Eyebrow: 'Casuïstiek · zonder namen',
    s7Eyebrow: 'Uw adviseur spreekt uw taal',
    s8Eyebrow: 'Uw consult',
  },
  es: {
    s2Eyebrow: 'El expediente completo',
    s2Heading: 'Lo que confluye bajo una sola dirección.',
    s2Center: 'Su expediente',
    s3Eyebrow: 'Las disciplinas que toca su expediente',
    s3Heading: 'Qué especialidades aplicamos aquí.',
    s4Eyebrow: 'Lo que nos preguntan',
    s4Heading: 'Lo que nos preguntan los visitantes a menudo.',
    s5EyebrowAvailable: 'Guía · 2026',
    s5EyebrowUpcoming: 'Próximamente · Otoño 2026',
    s5HeadingAvailable: 'Una guía completa para inversores extranjeros.',
    s5CtaAvailable: 'Ir a la guía',
    s5CtaUpcoming: 'Avíseme',
    s5UpcomingPlaceholder: 'nombre@ejemplo.es',
    s6Eyebrow: 'Casuística · sin nombres',
    s7Eyebrow: 'Su asesor habla su idioma',
    s8Eyebrow: 'Su consulta',
  },
  ca: {
    s2Eyebrow: 'L’expedient complet',
    s2Heading: 'El que conflueix sota una sola direcció.',
    s2Center: 'El seu expedient',
    s3Eyebrow: 'Les disciplines que toca el vostre expedient',
    s3Heading: 'Quines especialitats apliquem aquí.',
    s4Eyebrow: 'El que ens pregunten',
    s4Heading: 'El que ens pregunten els visitants sovint.',
    s5EyebrowAvailable: 'Guia · 2026',
    s5EyebrowUpcoming: 'Pròximament · Tardor 2026',
    s5HeadingAvailable: 'Una guia completa per a inversors estrangers.',
    s5CtaAvailable: 'A la guia',
    s5CtaUpcoming: 'Aviseu-me',
    s5UpcomingPlaceholder: 'nom@exemple.cat',
    s6Eyebrow: 'Casuística · sense noms',
    s7Eyebrow: 'El seu assessor parla el seu idioma',
    s8Eyebrow: 'La seva consulta',
  },
  en: {
    s2Eyebrow: 'The full file',
    s2Heading: 'What converges under a single direction.',
    s2Center: 'Your file',
    s3Eyebrow: 'The disciplines your file touches',
    s3Heading: 'Which specialisms we deploy here.',
    s4Eyebrow: 'What clients ask us',
    s4Heading: 'What our visitors often ask.',
    s5EyebrowAvailable: 'Guide · 2026',
    s5EyebrowUpcoming: 'Upcoming · Autumn 2026',
    s5HeadingAvailable: 'A complete guide for foreign investors.',
    s5CtaAvailable: 'To the guide',
    s5CtaUpcoming: 'Notify me',
    s5UpcomingPlaceholder: 'name@example.com',
    s6Eyebrow: 'Cases · without names',
    s7Eyebrow: 'Your adviser speaks your language',
    s8Eyebrow: 'Your consultation',
  },
};
