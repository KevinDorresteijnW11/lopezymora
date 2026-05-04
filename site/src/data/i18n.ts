/**
 * i18n-strings — UI-labels die op meerdere pagina's terugkomen.
 * Vier talen: ES (default canonical), CA, EN, NL.
 *
 * BELANGRIJK: ES/CA/EN zijn machinevertaling voor BEOORDELING door L&M.
 * Vóór livegang moet R2-traject (native specialist-revisie) doorlopen worden.
 * Tot dan: noindex op niet-NL pagina's.
 */

export type Lang = 'es' | 'ca' | 'en' | 'nl';
export const LANGS: Lang[] = ['es', 'ca', 'en', 'nl'];

export const LANG_LABELS: Record<Lang, { full: string; short: string; htmlLang: string }> = {
  es: { full: 'Español', short: 'ES', htmlLang: 'es' },
  ca: { full: 'Català', short: 'CA', htmlLang: 'ca' },
  en: { full: 'English', short: 'EN', htmlLang: 'en' },
  nl: { full: 'Nederlands', short: 'NL', htmlLang: 'nl' },
};

/**
 * Alle UI-strings per taal. Pagina-specifieke teksten staan in eigen content-bestanden.
 */
export const I18N: Record<Lang, {
  // Algemene componenten
  skipLink: string;
  hoofdmenu: string;
  taalkeuze: string;
  taalSwitcher: string;
  reserveerCta: string;
  reserveerCtaShort: string;
  whatsappCta: string;
  whatsappLiever: string;
  whatsappPraat: string;
  meerInfo: string;
  bekijkTraject: string;
  naarDienstpagina: string;
  zonderNamen: string;
  // Footer
  navigatie: string;
  talen: string;
  verankering: string;
  sinds2000: string;
  contact: string;
  cooperativaNaam: string;
  // WhatsApp default
  whatsappAriaLabel: string;
  whatsappDefaultMessage: string;
  // Cookie banner
  cookieInstellingen: string;
  cookieText: string;
  cookieLeesBeleid: string;
  cookieAccepteer: string;
  cookieWeiger: string;
  cookieVoorkeuren: string;
  cookieAanpassen: string;
  // Concept-banner
  conceptBannerTitle: string;
  conceptBannerBody: string;
  // Breadcrumb
  home: string;
  // Diensten / Voor wie
  diensten: string;
  voorWie: string;
  kennis: string;
  overOns: string;
  contactPage: string;
  // FAQ
  faqHeading: string;
  // Disclaimer
  disclaimerVigente: string;
  disclaimerVolg: string;
  // Form labels
  formNaam: string;
  formNaamPlaceholder: string;
  formEmail: string;
  formEmailPlaceholder: string;
  formTelefoon: string;
  formTelefoonPlaceholder: string;
  formTelefoonHelper: string;
  formTaalvoorkeur: string;
  formOnderwerp: string;
  formOnderwerpPlaceholder: string;
  formBericht: string;
  formBerichtPlaceholder: string;
  formBerichtHelper: string;
  formConsent: string;
  formConsentLink: string;
  formVerzend: string;
  // Cliëntenportaal
  clientPortal: string;
  clientPortalDesc: string;
  // Errors
  page404Title: string;
  page404Body: string;
  page404OptionHome: string;
  page404OptionHomeDesc: string;
  page404OptionDiensten: string;
  page404OptionDienstenDesc: string;
  page404OptionContact: string;
  page404OptionContactDesc: string;
}> = {
  /* ============================================================
   * NEDERLANDS — brontekst
   * ============================================================ */
  nl: {
    skipLink: 'Naar hoofdinhoud springen',
    hoofdmenu: 'Hoofdmenu',
    taalkeuze: 'Taalkeuze',
    taalSwitcher: 'Taalkeuze',
    reserveerCta: 'Reserveer een consult',
    reserveerCtaShort: 'Reserveer consult',
    whatsappCta: 'Praat via WhatsApp',
    whatsappLiever: 'Liever via WhatsApp',
    whatsappPraat: 'Praat via WhatsApp',
    meerInfo: 'Meer informatie',
    bekijkTraject: 'Bekijk dit traject',
    naarDienstpagina: 'Naar dienstpagina',
    zonderNamen: 'Casuïstiek · zonder namen',
    navigatie: 'Navigatie',
    talen: 'Talen',
    verankering: 'Verankering',
    sinds2000: 'Sinds 2000',
    contact: 'Contact',
    cooperativaNaam: 'Cooperativa Valenciana',
    whatsappAriaLabel: 'Praat met ons via WhatsApp',
    whatsappDefaultMessage: 'Goedendag. Ik heb een vraag over uw dienstverlening.',
    cookieInstellingen: 'Cookie-instellingen',
    cookieText:
      'Wij gebruiken alleen strikt noodzakelijke cookies om de site te laten werken. Voor functionele en analytische cookies vragen wij uw toestemming.',
    cookieLeesBeleid: 'Lees ons cookiebeleid.',
    cookieAccepteer: 'Accepteer alle',
    cookieWeiger: 'Weiger niet-noodzakelijke',
    cookieVoorkeuren: 'Stel voorkeuren in',
    cookieAanpassen: 'Aanpassen',
    conceptBannerTitle: 'Concept-vertaling',
    conceptBannerBody: 'Deze taalversie is een concept dat nog door een native specialist gevalideerd moet worden vóór livegang.',
    home: 'Home',
    diensten: 'Diensten',
    voorWie: 'Voor wie',
    kennis: 'Kennis',
    overOns: 'Over ons',
    contactPage: 'Contact',
    faqHeading: 'Veelgestelde vragen',
    disclaimerVigente: 'Geldig per 01.05.2026.',
    disclaimerVolg: 'Raadpleeg López & Mora voor uw actuele situatie.',
    formNaam: 'Naam',
    formNaamPlaceholder: 'Uw naam',
    formEmail: 'E-mailadres',
    formEmailPlaceholder: 'naam@voorbeeld.nl',
    formTelefoon: 'Telefoonnummer (optioneel)',
    formTelefoonPlaceholder: '+31 6 ...',
    formTelefoonHelper: 'Optioneel. Vul in als u liever telefonisch wordt teruggebeld.',
    formTaalvoorkeur: 'Taalvoorkeur',
    formOnderwerp: 'Onderwerp',
    formOnderwerpPlaceholder: 'Waarover wilt u contact?',
    formBericht: 'Bericht',
    formBerichtPlaceholder: 'Beschrijf uw situatie in een paar zinnen.',
    formBerichtHelper: 'Een korte beschrijving volstaat. Wij vragen verdere details in onze reactie.',
    formConsent: 'Ik heb het privacybeleid gelezen en geef toestemming om mijn gegevens te gebruiken voor reactie op deze aanvraag.',
    formConsentLink: 'privacybeleid',
    formVerzend: 'Verzend bericht',
    clientPortal: 'Cliëntenportaal',
    clientPortalDesc: 'Toegang voor bestaande cliënten — opent op clientes.lopezymora.es',
    page404Title: 'Deze pagina bestaat niet — of niet meer.',
    page404Body: 'U volgt een link die naar een verplaatste of verwijderde pagina wijst. Drie wegen verder:',
    page404OptionHome: 'Naar de homepage',
    page404OptionHomeDesc: 'Zie wat López & Mora doet, in vier talen.',
    page404OptionDiensten: 'Naar de diensten',
    page404OptionDienstenDesc: 'Elf disciplines, één kantoor.',
    page404OptionContact: 'Naar contact',
    page404OptionContactDesc: 'Wij wijzen u snel naar de juiste pagina of persoon.',
  },

  /* ============================================================
   * ESPAÑOL — concept-vertaling, vereist native revisie
   * ============================================================ */
  es: {
    skipLink: 'Saltar al contenido principal',
    hoofdmenu: 'Menú principal',
    taalkeuze: 'Selección de idioma',
    taalSwitcher: 'Selección de idioma',
    reserveerCta: 'Reservar una consulta',
    reserveerCtaShort: 'Reservar consulta',
    whatsappCta: 'Hablar por WhatsApp',
    whatsappLiever: 'Prefiero por WhatsApp',
    whatsappPraat: 'Hablar por WhatsApp',
    meerInfo: 'Más información',
    bekijkTraject: 'Ver este recorrido',
    naarDienstpagina: 'A la página del servicio',
    zonderNamen: 'Casuística · sin nombres',
    navigatie: 'Navegación',
    talen: 'Idiomas',
    verankering: 'Anclaje',
    sinds2000: 'Desde 2000',
    contact: 'Contacto',
    cooperativaNaam: 'Cooperativa Valenciana',
    whatsappAriaLabel: 'Hablar con nosotros por WhatsApp',
    whatsappDefaultMessage: 'Buenos días. Tengo una consulta sobre sus servicios.',
    cookieInstellingen: 'Configuración de cookies',
    cookieText:
      'Utilizamos únicamente cookies estrictamente necesarias para el funcionamiento del sitio. Para cookies funcionales y analíticas le pedimos su consentimiento.',
    cookieLeesBeleid: 'Lea nuestra política de cookies.',
    cookieAccepteer: 'Aceptar todas',
    cookieWeiger: 'Rechazar las no necesarias',
    cookieVoorkeuren: 'Ajustar preferencias',
    cookieAanpassen: 'Ajustar',
    conceptBannerTitle: 'Traducción provisional',
    conceptBannerBody: 'Esta versión lingüística es un borrador que debe ser revisado por un especialista nativo antes de su publicación.',
    home: 'Inicio',
    diensten: 'Servicios',
    voorWie: 'Para quién',
    kennis: 'Conocimiento',
    overOns: 'Sobre nosotros',
    contactPage: 'Contacto',
    faqHeading: 'Preguntas frecuentes',
    disclaimerVigente: 'Vigente a 01.05.2026.',
    disclaimerVolg: 'Consulte a López & Mora para su situación actual.',
    formNaam: 'Nombre',
    formNaamPlaceholder: 'Su nombre',
    formEmail: 'Correo electrónico',
    formEmailPlaceholder: 'nombre@ejemplo.es',
    formTelefoon: 'Teléfono (opcional)',
    formTelefoonPlaceholder: '+34 6 ...',
    formTelefoonHelper: 'Opcional. Indíquelo si prefiere que le devolvamos la llamada.',
    formTaalvoorkeur: 'Idioma preferido',
    formOnderwerp: 'Asunto',
    formOnderwerpPlaceholder: '¿Sobre qué desea contactar?',
    formBericht: 'Mensaje',
    formBerichtPlaceholder: 'Describa su situación en unas pocas líneas.',
    formBerichtHelper: 'Una descripción breve es suficiente. Pediremos más detalles en nuestra respuesta.',
    formConsent: 'He leído la política de privacidad y consiento el uso de mis datos para responder a esta consulta.',
    formConsentLink: 'política de privacidad',
    formVerzend: 'Enviar mensaje',
    clientPortal: 'Área de clientes',
    clientPortalDesc: 'Acceso para clientes existentes — abre en clientes.lopezymora.es',
    page404Title: 'Esta página no existe — o ya no existe.',
    page404Body: 'Está siguiendo un enlace a una página trasladada o eliminada. Tres caminos:',
    page404OptionHome: 'Ir al inicio',
    page404OptionHomeDesc: 'Vea lo que hace López & Mora, en cuatro idiomas.',
    page404OptionDiensten: 'Ir a los servicios',
    page404OptionDienstenDesc: 'Once disciplinas, un solo despacho.',
    page404OptionContact: 'Ir a contacto',
    page404OptionContactDesc: 'Le indicaremos rápidamente la página o persona adecuada.',
  },

  /* ============================================================
   * CATALÀ — concept-vertaling, vereist native revisie
   * ============================================================ */
  ca: {
    skipLink: 'Saltar al contingut principal',
    hoofdmenu: 'Menú principal',
    taalkeuze: 'Selecció d’idioma',
    taalSwitcher: 'Selecció d’idioma',
    reserveerCta: 'Reservar una consulta',
    reserveerCtaShort: 'Reservar consulta',
    whatsappCta: 'Parlar per WhatsApp',
    whatsappLiever: 'Prefereixo per WhatsApp',
    whatsappPraat: 'Parlar per WhatsApp',
    meerInfo: 'Més informació',
    bekijkTraject: 'Veure aquest recorregut',
    naarDienstpagina: 'A la pàgina del servei',
    zonderNamen: 'Casuística · sense noms',
    navigatie: 'Navegació',
    talen: 'Idiomes',
    verankering: 'Ancoratge',
    sinds2000: 'Des del 2000',
    contact: 'Contacte',
    cooperativaNaam: 'Cooperativa Valenciana',
    whatsappAriaLabel: 'Parlar amb nosaltres per WhatsApp',
    whatsappDefaultMessage: 'Bon dia. Tinc una consulta sobre els seus serveis.',
    cookieInstellingen: 'Configuració de galetes',
    cookieText:
      'Utilitzem únicament galetes estrictament necessàries per al funcionament del lloc. Per a galetes funcionals i analítiques us demanem el vostre consentiment.',
    cookieLeesBeleid: 'Llegiu la nostra política de galetes.',
    cookieAccepteer: 'Acceptar totes',
    cookieWeiger: 'Rebutjar les no necessàries',
    cookieVoorkeuren: 'Ajustar preferències',
    cookieAanpassen: 'Ajustar',
    conceptBannerTitle: 'Traducció provisional',
    conceptBannerBody: 'Aquesta versió lingüística és un esborrany que ha de ser revisat per un especialista natiu abans de la publicació.',
    home: 'Inici',
    diensten: 'Serveis',
    voorWie: 'Per a qui',
    kennis: 'Coneixement',
    overOns: 'Sobre nosaltres',
    contactPage: 'Contacte',
    faqHeading: 'Preguntes freqüents',
    disclaimerVigente: 'Vigent a 01.05.2026.',
    disclaimerVolg: 'Consulteu López & Mora per a la vostra situació actual.',
    formNaam: 'Nom',
    formNaamPlaceholder: 'El seu nom',
    formEmail: 'Correu electrònic',
    formEmailPlaceholder: 'nom@exemple.cat',
    formTelefoon: 'Telèfon (opcional)',
    formTelefoonPlaceholder: '+34 6 ...',
    formTelefoonHelper: 'Opcional. Indiqueu-lo si preferiu que us tornem la trucada.',
    formTaalvoorkeur: 'Idioma preferit',
    formOnderwerp: 'Assumpte',
    formOnderwerpPlaceholder: 'Sobre què voleu contactar?',
    formBericht: 'Missatge',
    formBerichtPlaceholder: 'Descriviu la vostra situació en unes línies.',
    formBerichtHelper: 'Una descripció breu és suficient. Demanarem més detalls en la nostra resposta.',
    formConsent: 'He llegit la política de privacitat i consento l’ús de les meves dades per respondre a aquesta consulta.',
    formConsentLink: 'política de privacitat',
    formVerzend: 'Enviar missatge',
    clientPortal: 'Àrea de clients',
    clientPortalDesc: 'Accés per a clients existents — obre a clientes.lopezymora.es',
    page404Title: 'Aquesta pàgina no existeix — o ja no existeix.',
    page404Body: 'Esteu seguint un enllaç a una pàgina traslladada o eliminada. Tres camins:',
    page404OptionHome: 'Anar a l’inici',
    page404OptionHomeDesc: 'Vegeu què fa López & Mora, en quatre idiomes.',
    page404OptionDiensten: 'Anar als serveis',
    page404OptionDienstenDesc: 'Onze disciplines, un sol despatx.',
    page404OptionContact: 'Anar a contacte',
    page404OptionContactDesc: 'Us indicarem ràpidament la pàgina o persona adequada.',
  },

  /* ============================================================
   * ENGLISH — concept-vertaling, vereist native revisie
   * ============================================================ */
  en: {
    skipLink: 'Skip to main content',
    hoofdmenu: 'Main menu',
    taalkeuze: 'Language selection',
    taalSwitcher: 'Language selection',
    reserveerCta: 'Book a consultation',
    reserveerCtaShort: 'Book consultation',
    whatsappCta: 'Talk on WhatsApp',
    whatsappLiever: 'Prefer WhatsApp',
    whatsappPraat: 'Talk on WhatsApp',
    meerInfo: 'More information',
    bekijkTraject: 'See this path',
    naarDienstpagina: 'To the service page',
    zonderNamen: 'Cases · without names',
    navigatie: 'Navigation',
    talen: 'Languages',
    verankering: 'Anchoring',
    sinds2000: 'Since 2000',
    contact: 'Contact',
    cooperativaNaam: 'Cooperativa Valenciana',
    whatsappAriaLabel: 'Talk to us on WhatsApp',
    whatsappDefaultMessage: 'Good day. I have a question about your services.',
    cookieInstellingen: 'Cookie settings',
    cookieText:
      'We use only strictly necessary cookies for the site to function. For functional and analytical cookies we ask for your consent.',
    cookieLeesBeleid: 'Read our cookie policy.',
    cookieAccepteer: 'Accept all',
    cookieWeiger: 'Reject non-essential',
    cookieVoorkeuren: 'Set preferences',
    cookieAanpassen: 'Adjust',
    conceptBannerTitle: 'Draft translation',
    conceptBannerBody: 'This language version is a draft that must be reviewed by a native specialist before going live.',
    home: 'Home',
    diensten: 'Services',
    voorWie: 'For whom',
    kennis: 'Knowledge',
    overOns: 'About us',
    contactPage: 'Contact',
    faqHeading: 'Frequently asked questions',
    disclaimerVigente: 'Valid as of 01.05.2026.',
    disclaimerVolg: 'Consult López & Mora for your current situation.',
    formNaam: 'Name',
    formNaamPlaceholder: 'Your name',
    formEmail: 'Email address',
    formEmailPlaceholder: 'name@example.com',
    formTelefoon: 'Phone number (optional)',
    formTelefoonPlaceholder: '+44 20 ...',
    formTelefoonHelper: 'Optional. Provide if you prefer a phone call back.',
    formTaalvoorkeur: 'Preferred language',
    formOnderwerp: 'Subject',
    formOnderwerpPlaceholder: 'What would you like to contact us about?',
    formBericht: 'Message',
    formBerichtPlaceholder: 'Describe your situation in a few sentences.',
    formBerichtHelper: 'A brief description is enough. We will ask for further details in our response.',
    formConsent: 'I have read the privacy policy and consent to my data being used to respond to this enquiry.',
    formConsentLink: 'privacy policy',
    formVerzend: 'Send message',
    clientPortal: 'Client area',
    clientPortalDesc: 'Access for existing clients — opens at clientes.lopezymora.es',
    page404Title: 'This page does not exist — or no longer does.',
    page404Body: 'You are following a link to a page that has been moved or removed. Three paths forward:',
    page404OptionHome: 'Go to homepage',
    page404OptionHomeDesc: 'See what López & Mora does, in four languages.',
    page404OptionDiensten: 'Go to services',
    page404OptionDienstenDesc: 'Eleven disciplines, one practice.',
    page404OptionContact: 'Go to contact',
    page404OptionContactDesc: 'We will quickly point you to the right page or person.',
  },
};

/**
 * Slug-conventie per taal — URL-paden voor diensten en situaties.
 * NL gebruikt huidige slugs, andere talen krijgen taal-eigen slugs voor hreflang-correctheid.
 *
 * Format: SLUGS[lang][englishKey] = url-segment in die taal
 * De keys (englishKey) zijn taal-onafhankelijk en matchen de SERVICES/SITUATIONS array.
 */
export const NL_TO_EN_KEY: Record<string, string> = {
  // services
  'bedrijfsoprichting': 'company-formation',
  'fiscaal-advies': 'tax-advisory',
  'boekhouding': 'accounting',
  'arbeidsrecht': 'employment-law',
  'juridisch-advies': 'legal-advisory',
  'financieel-advies': 'financial-advisory',
  'cooperaties': 'cooperatives',
  'subsidies': 'subsidies',
  'arbo-prl': 'occupational-safety',
  'gegevensbescherming': 'data-protection',
  'vergunningen': 'licences',
  // situations
  'buitenlandse-investeerders': 'foreign-investors',
  'ondernemingen': 'businesses',
  'internationale-residenten': 'international-residents',
};

/** Path-segment per taal — wordt gebruikt voor URL-bouw */
export const PATH_SEGMENTS: Record<Lang, {
  diensten: string;
  voorWie: string;
  overOns: string;
  contact: string;
  kennis: string;
  whitepaperGids: string;
  avisoLegal: string;
  privacybeleid: string;
  cookiebeleid: string;
  dpa: string;
}> = {
  nl: {
    diensten: 'diensten',
    voorWie: 'voor-wie',
    overOns: 'over-ons',
    contact: 'contact',
    kennis: 'kennis',
    whitepaperGids: 'gids-investeren-valencia',
    avisoLegal: 'aviso-legal',
    privacybeleid: 'privacybeleid',
    cookiebeleid: 'cookiebeleid',
    dpa: 'dpa',
  },
  es: {
    diensten: 'servicios',
    voorWie: 'para-quien',
    overOns: 'sobre-nosotros',
    contact: 'contacto',
    kennis: 'conocimiento',
    whitepaperGids: 'guia-invertir-valencia',
    avisoLegal: 'aviso-legal',
    privacybeleid: 'politica-privacidad',
    cookiebeleid: 'politica-cookies',
    dpa: 'dpa',
  },
  ca: {
    diensten: 'serveis',
    voorWie: 'per-a-qui',
    overOns: 'sobre-nosaltres',
    contact: 'contacte',
    kennis: 'coneixement',
    whitepaperGids: 'guia-invertir-valencia',
    avisoLegal: 'avis-legal',
    privacybeleid: 'politica-privacitat',
    cookiebeleid: 'politica-galetes',
    dpa: 'dpa',
  },
  en: {
    diensten: 'services',
    voorWie: 'for-whom',
    overOns: 'about',
    contact: 'contact',
    kennis: 'knowledge',
    whitepaperGids: 'valencia-investor-guide',
    avisoLegal: 'legal-notice',
    privacybeleid: 'privacy-policy',
    cookiebeleid: 'cookie-policy',
    dpa: 'data-processing-agreement',
  },
};

/**
 * Helper: bouw URL voor een gegeven taal en pad-key.
 * Bv. localePath('es', 'diensten') → '/es/servicios/'
 */
export function localePath(lang: Lang, segment?: keyof typeof PATH_SEGMENTS['nl'], slug?: string): string {
  if (!segment) return `/${lang}/`;
  const seg = PATH_SEGMENTS[lang][segment];
  if (!slug) return `/${lang}/${seg}/`;
  return `/${lang}/${seg}/${slug}/`;
}

/**
 * Mapping NL-slug → taalspecifieke slug voor diensten en situaties.
 * Voor canonical URLs en hreflang-correctheid.
 */
export const SERVICE_SLUGS: Record<Lang, Record<string, string>> = {
  nl: {
    'bedrijfsoprichting': 'bedrijfsoprichting',
    'fiscaal-advies': 'fiscaal-advies',
    'boekhouding': 'boekhouding',
    'arbeidsrecht': 'arbeidsrecht',
    'juridisch-advies': 'juridisch-advies',
    'financieel-advies': 'financieel-advies',
    'cooperaties': 'cooperaties',
    'subsidies': 'subsidies',
    'arbo-prl': 'arbo-prl',
    'gegevensbescherming': 'gegevensbescherming',
    'vergunningen': 'vergunningen',
  },
  es: {
    'bedrijfsoprichting': 'constitucion-de-empresas',
    'fiscaal-advies': 'asesoramiento-fiscal',
    'boekhouding': 'contabilidad',
    'arbeidsrecht': 'asesoramiento-laboral',
    'juridisch-advies': 'asesoramiento-juridico',
    'financieel-advies': 'asesoramiento-financiero',
    'cooperaties': 'cooperativas',
    'subsidies': 'subvenciones',
    'arbo-prl': 'prevencion-riesgos-laborales',
    'gegevensbescherming': 'proteccion-de-datos',
    'vergunningen': 'licencias',
  },
  ca: {
    'bedrijfsoprichting': 'constitucio-d-empreses',
    'fiscaal-advies': 'assessorament-fiscal',
    'boekhouding': 'comptabilitat',
    'arbeidsrecht': 'assessorament-laboral',
    'juridisch-advies': 'assessorament-juridic',
    'financieel-advies': 'assessorament-financer',
    'cooperaties': 'cooperatives',
    'subsidies': 'subvencions',
    'arbo-prl': 'prevencio-riscos-laborals',
    'gegevensbescherming': 'proteccio-de-dades',
    'vergunningen': 'llicencies',
  },
  en: {
    'bedrijfsoprichting': 'company-formation',
    'fiscaal-advies': 'tax-advisory',
    'boekhouding': 'accounting',
    'arbeidsrecht': 'employment-law',
    'juridisch-advies': 'legal-advisory',
    'financieel-advies': 'financial-advisory',
    'cooperaties': 'cooperatives',
    'subsidies': 'subsidies',
    'arbo-prl': 'occupational-safety',
    'gegevensbescherming': 'data-protection',
    'vergunningen': 'licences',
  },
};

export const SITUATION_SLUGS: Record<Lang, Record<string, string>> = {
  nl: {
    'buitenlandse-investeerders': 'buitenlandse-investeerders',
    'ondernemingen': 'ondernemingen',
    'internationale-residenten': 'internationale-residenten',
  },
  es: {
    'buitenlandse-investeerders': 'inversores-extranjeros',
    'ondernemingen': 'empresas',
    'internationale-residenten': 'residentes-internacionales',
  },
  ca: {
    'buitenlandse-investeerders': 'inversors-estrangers',
    'ondernemingen': 'empreses',
    'internationale-residenten': 'residents-internacionals',
  },
  en: {
    'buitenlandse-investeerders': 'foreign-investors',
    'ondernemingen': 'businesses',
    'internationale-residenten': 'international-residents',
  },
};
