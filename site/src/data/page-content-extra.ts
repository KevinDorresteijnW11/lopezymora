/**
 * Aanvullende pagina-content per taal — over ons, contact, kennis, whitepaper-landing.
 * Concept-vertalingen, vereisen native revisie (R2).
 */

import type { Lang } from './i18n';
import type { AboutContent, ContactContent, KennisContent, WhitepaperContent } from './page-content';

// =====================================================================
// OVER ONS
// =====================================================================
export const ABOUT: Record<Lang, AboutContent> = {
  nl: {
    meta: {
      title: 'Over López & Mora · Sinds 2000 in Picassent',
      description: 'Multidisciplinair adviesbureau in Picassent, Comunidad Valenciana. Sinds 2000. Een vast team in vier talen voor particulieren, ondernemingen en residenten.',
    },
    hero: { eyebrow: 'Over ons', h1: ['Sinds 2000 in Picassent.', 'Vandaag in vier talen.'], subkop: 'Wij begonnen als Asesoría Nemara, Coop.V — een coöperatie van Valenciaanse adviseurs op het snijvlak van fiscaliteit, recht en administratie. Vijfentwintig jaar later voeren wij dezelfde methode, vanuit hetzelfde kantoor, voor een cliëntèle die meegegroeid is met de regio: van overwegend lokaal naar overwegend internationaal.' },
    timeline: {
      eyebrow: 'Geschiedenis',
      heading: 'De geschiedenis. 2000 — heden.',
      items: [
        { year: '2000', title: 'Oprichting', body: 'Asesoría Nemara, Coop.V wordt opgericht in Picassent als coöperatieve vereniging van adviseurs. Vanaf de eerste dag een multidisciplinaire opzet: één kantoor voor fiscaliteit, recht en administratie.' },
        { year: '2008', title: 'Specialisatie coöperatief recht', body: '[TODO-OPDRACHTGEVER: jaartal en aanleiding bevestigen.] De coöperatieve identiteit wordt aangescherpt tot specialisme: advies aan andere Valenciaanse coöperaties wordt een eigen praktijklijn.' },
        { year: '2015', title: 'Internationalisering', body: '[TODO-OPDRACHTGEVER: jaartal en concrete vorm bevestigen.] De cliëntèle krimpt niet, maar verschuift: steeds meer dossiers met internationale component. Het kantoor schaalt op naar viertaligheid.' },
        { year: '2020', title: 'Naamswijziging', body: '[TODO-OPDRACHTGEVER: jaar en aanleiding bevestigen.] Asesoría Nemara wordt López & Mora Asesores. Dezelfde Cooperativa Valenciana, hetzelfde team.' },
        { year: '2026', title: 'Heden', body: 'Een vast team in vier talen, voor particulieren, ondernemingen en internationale residenten in heel Comunidad Valenciana.' },
      ],
    },
    office: {
      eyebrow: 'Het kantoor',
      heading: 'Picassent. Eén straat. Eén kantoor.',
      paragraphs: [
        'Wij voeren onze praktijk vanuit één locatie in Picassent — twintig minuten ten zuiden van Valencia-stad, in een gemeente die zelfstandig genoeg is om eigen karakter te hebben en goed genoeg verbonden is om elke cliënt binnen een uur te ontvangen. Geen gedeeld bureau in een coworking-toren, geen filialen op de kustlijn. Eén kantoor, dezelfde plek waar wij in 2000 begonnen.',
        'Voor cliënten op afstand — onze internationale residenten en investeerders — voeren wij de meeste dossiers digitaal en op videogesprek. Voor wie liever fysiek aanwezig is, ontvangen wij in Picassent op afspraak.',
      ],
      linkText: 'Hoe ons te bereiken',
      imageAlt: 'Het López & Mora-logo aan de kantoorwand in Picassent',
    },
    team: {
      eyebrow: 'Het team',
      heading: 'Het team. Multidisciplinair, meertalig.',
      intro: 'TODO-OPDRACHTGEVER: volledige teamlijst aanleveren — concept §2.4 vraagt 4–7 portretten. Per persoon: naam, functie, specialisme, talen, korte one-liner. Echte fotoshoot vereist vóór livegang conform B6.1.',
    },
    method: {
      eyebrow: 'Onze methode',
      heading: 'Onze methode. Vier principes.',
      intro: 'Onze methode laat zich beschrijven in vier principes. Ze klinken vanzelfsprekend — totdat u merkt dat veel adviesbureaus er minstens één van missen.',
      principles: [
        { numeral: 'I', title: 'Eén regisseur per dossier', body: 'Elk dossier krijgt één vaste regisseur die uw aanspreekpunt is, ongeacht hoeveel disciplines uw zaak raakt.' },
        { numeral: 'II', title: 'Multidisciplinaire afstemming intern', body: 'Wat in andere kantoren een formele second opinion is, is bij ons een interne werkbijeenkomst. Adviseurs uit verschillende disciplines wegen samen waar uw dossier raakvlakken kent.' },
        { numeral: 'III', title: 'Proactieve dossiercontinuïteit', body: 'Wij wachten niet tot u belt. Wij signaleren wijzigingen in regelgeving die uw positie raken, bewaken aangiftedeadlines en herzien jaarlijks de actualiteit van uw dossier.' },
        { numeral: 'IV', title: 'Vertrouwelijkheid als standaard', body: 'Discretie is geen optionele service. Wij delen geen klantnamen, geen casuïstiek met herleidbare details, geen sociale-media-vermeldingen.' },
      ],
    },
    coop: {
      eyebrow: 'Cooperativa Valenciana · Coop.V',
      heading: 'Wat het betekent dat wij een coöperatie zijn.',
      paragraphs: [
        'López & Mora is geen kapitaalvennootschap maar een Cooperativa Valenciana — sinds onze oprichting in 2000. In de praktijk betekent dat: het kantoor wordt geleid door zijn werkende leden, niet door externe aandeelhouders.',
        'Voor onze cliënten zijn er twee zichtbare gevolgen. Ten eerste: continuïteit. Een coöperatie kent geen verkoop aan een externe partij. Ten tweede: onafhankelijkheid. Wij hebben geen externe financier wiens belang zou kunnen botsen met dat van onze cliëntèle.',
        'Onze coöperatieve identiteit is bovendien een vakinhoudelijk specialisme — andere Valenciaanse coöperaties zijn al ruim twintig jaar bij ons in advies.',
      ],
      linkText: 'Naar dienstpagina Coöperaties',
    },
    anchoring: {
      eyebrow: 'Verankering',
      heading: 'Onze maatschappelijke verankering.',
      eu: { title: 'NextGenerationEU', body: 'Wij ontvangen — voor onze interne digitalisering en de modernisering van onze cliëntomgeving — middelen onder Plan de Recuperación, Transformación y Resiliencia.', todo: 'TODO-OPDRACHTGEVER: exacte aard en omvang van deelname bevestigen.' },
      associations: { title: 'Beroepsverenigingen', todo: 'TODO-OPDRACHTGEVER: lijst van beroepsverenigingen waar L&M lid van is bevestigen.' },
    },
    slotCta: {
      eyebrow: 'Maak kennis',
      heading: 'Maak kennis met ons team in een eerste gesprek.',
      body: 'Dertig minuten waarin u ons leert kennen en wij uw situatie. Bewust betaald, om wederzijdse serieusheid te waarborgen — verrekenbaar met de eerste factuur bij vervolg.',
      whatsappMsg: 'Goedendag. Ik wil graag kennismaken met López & Mora.',
    },
  },

  es: {
    meta: { title: 'Sobre López & Mora · Desde 2000 en Picassent', description: 'Asesoría multidisciplinar en Picassent, Comunidad Valenciana. Desde 2000. Un equipo estable en cuatro idiomas para particulares, empresas y residentes.' },
    hero: { eyebrow: 'Sobre nosotros', h1: ['Desde 2000 en Picassent.', 'Hoy en cuatro idiomas.'], subkop: 'Empezamos como Asesoría Nemara, Coop.V — una cooperativa de asesores valencianos en el cruce de la fiscalidad, el derecho y la administración. Veinticinco años después llevamos el mismo método, desde el mismo despacho, para una clientela que ha crecido con la región: de mayoritariamente local a mayoritariamente internacional.' },
    timeline: { eyebrow: 'Historia', heading: 'La historia. 2000 — actualidad.', items: [
      { year: '2000', title: 'Constitución', body: 'Asesoría Nemara, Coop.V se constituye en Picassent como sociedad cooperativa de asesores. Desde el primer día una organización multidisciplinar: un solo despacho para fiscalidad, derecho y administración.' },
      { year: '2008', title: 'Especialización en derecho cooperativo', body: 'Se afina la identidad cooperativa hasta hacer del asesoramiento a otras cooperativas valencianas una línea propia.' },
      { year: '2015', title: 'Internacionalización', body: 'La clientela no se reduce sino que se desplaza: cada vez más expedientes con componente internacional. El despacho escala a cuatro idiomas en la atención.' },
      { year: '2020', title: 'Cambio de denominación', body: 'Asesoría Nemara pasa a ser López & Mora Asesores. La misma Cooperativa Valenciana, el mismo equipo.' },
      { year: '2026', title: 'Actualidad', body: 'Un equipo estable en cuatro idiomas, para particulares, empresas y residentes internacionales en toda la Comunidad Valenciana.' },
    ] },
    office: { eyebrow: 'El despacho', heading: 'Picassent. Una calle. Un despacho.', paragraphs: [
      'Llevamos nuestra práctica desde un único emplazamiento en Picassent — veinte minutos al sur de Valencia, en un municipio con carácter propio y bien conectado para recibir a cualquier cliente en una hora. Ni mesa compartida en torre coworking ni filiales en la costa. Un solo despacho, el mismo lugar donde empezamos en 2000.',
      'Para clientes a distancia — nuestros residentes e inversores internacionales — llevamos la mayoría de expedientes en digital y videollamada. Para quien prefiere presencia física, recibimos en Picassent con cita.',
    ], linkText: 'Cómo llegar', imageAlt: 'El logotipo de López & Mora en la pared del despacho en Picassent' },
    team: { eyebrow: 'El equipo', heading: 'El equipo. Multidisciplinar, multilingüe.', intro: 'TODO-OPDRACHTGEVER: aportar la lista completa del equipo — el concepto §2.4 pide 4–7 retratos. Por persona: nombre, función, especialidad, idiomas, una línea breve. Sesión fotográfica real exigida antes del lanzamiento conforme a B6.1.' },
    method: { eyebrow: 'Nuestro método', heading: 'Nuestro método. Cuatro principios.', intro: 'Nuestro método se describe en cuatro principios. Suenan obvios — hasta que percibe que muchas asesorías omiten al menos uno.', principles: [
      { numeral: 'I', title: 'Un solo regente por expediente', body: 'Cada expediente recibe un regente fijo, su interlocutor, sin importar cuántas disciplinas toque su asunto.' },
      { numeral: 'II', title: 'Coordinación multidisciplinar interna', body: 'Lo que en otros despachos es una segunda opinión formal, en el nuestro es una reunión de trabajo interna. Asesores de distintas disciplinas valoran juntos los puntos de contacto del expediente.' },
      { numeral: 'III', title: 'Continuidad proactiva del expediente', body: 'No esperamos a que llame. Avisamos de cambios normativos que afectan a su posición, vigilamos los plazos y revisamos anualmente la vigencia de su expediente.' },
      { numeral: 'IV', title: 'Confidencialidad por defecto', body: 'La discreción no es un servicio opcional. No compartimos nombres de clientes, ni casuística con detalles identificables, ni menciones en redes sociales.' },
    ] },
    coop: { eyebrow: 'Cooperativa Valenciana · Coop.V', heading: 'Qué significa que seamos una cooperativa.', paragraphs: [
      'López & Mora no es una sociedad de capital sino una Cooperativa Valenciana — desde nuestra constitución en 2000. En la práctica significa: el despacho lo dirige sus socios trabajadores, no accionistas externos.',
      'Para nuestros clientes hay dos consecuencias visibles. Primera: continuidad. Una cooperativa no se vende a un tercero. Segunda: independencia. No tenemos un financiador externo cuyo interés pueda chocar con el de nuestra clientela.',
      'Nuestra identidad cooperativa es además una especialidad técnica — otras cooperativas valencianas llevan más de veinte años en nuestra cartera de asesoramiento.',
    ], linkText: 'A la página de Cooperativas' },
    anchoring: { eyebrow: 'Anclaje', heading: 'Nuestro anclaje social.', eu: { title: 'NextGenerationEU', body: 'Recibimos — para la digitalización interna y la modernización del entorno de cliente — fondos del Plan de Recuperación, Transformación y Resiliencia.', todo: 'TODO-OPDRACHTGEVER: confirmar naturaleza y alcance exactos.' }, associations: { title: 'Colegios profesionales', todo: 'TODO-OPDRACHTGEVER: confirmar la lista de colegios y asociaciones a los que pertenece L&M.' } },
    slotCta: { eyebrow: 'Conózcanos', heading: 'Conozca a nuestro equipo en una primera consulta.', body: 'Treinta minutos en los que usted nos conoce y nosotros su situación. De pago consciente, para asegurar la seriedad mutua — descontable de la primera factura si continúa.', whatsappMsg: 'Buenos días. Quiero conocer a López & Mora.' },
  },

  ca: {
    meta: { title: 'Sobre López & Mora · Des del 2000 a Picassent', description: 'Assessoria multidisciplinària a Picassent, Comunitat Valenciana. Des del 2000. Un equip estable en quatre idiomes per a particulars, empreses i residents.' },
    hero: { eyebrow: 'Sobre nosaltres', h1: ['Des del 2000 a Picassent.', 'Avui en quatre idiomes.'], subkop: 'Vam començar com a Asesoría Nemara, Coop.V — una cooperativa d’assessors valencians a la cruïlla de la fiscalitat, el dret i l’administració. Vint-i-cinc anys després portem el mateix mètode, des del mateix despatx, per a una clientela que ha crescut amb la regió: de majoritàriament local a majoritàriament internacional.' },
    timeline: { eyebrow: 'Història', heading: 'La història. 2000 — actualitat.', items: [
      { year: '2000', title: 'Constitució', body: 'Asesoría Nemara, Coop.V es constitueix a Picassent com a societat cooperativa d’assessors. Des del primer dia, una organització multidisciplinària: un sol despatx per a fiscalitat, dret i administració.' },
      { year: '2008', title: 'Especialització en dret cooperatiu', body: 'S’afina la identitat cooperativa fins a fer de l’assessorament a altres cooperatives valencianes una línia pròpia.' },
      { year: '2015', title: 'Internacionalització', body: 'La clientela no es redueix sinó que es desplaça: cada vegada més expedients amb component internacional. El despatx escala a quatre idiomes en l’atenció.' },
      { year: '2020', title: 'Canvi de denominació', body: 'Asesoría Nemara passa a ser López & Mora Asesores. La mateixa Cooperativa Valenciana, el mateix equip.' },
      { year: '2026', title: 'Actualitat', body: 'Un equip estable en quatre idiomes, per a particulars, empreses i residents internacionals a tota la Comunitat Valenciana.' },
    ] },
    office: { eyebrow: 'El despatx', heading: 'Picassent. Un carrer. Un despatx.', paragraphs: [
      'Portem la nostra pràctica des d’un únic emplaçament a Picassent — vint minuts al sud de València, en un municipi amb caràcter propi i ben connectat per rebre qualsevol client en una hora. Ni taula compartida en torre coworking ni filials a la costa. Un sol despatx, el mateix lloc on vam començar el 2000.',
      'Per a clients a distància — els nostres residents i inversors internacionals — portem la majoria d’expedients en digital i videotrucada. Per a qui prefereix presència física, rebem a Picassent amb cita.',
    ], linkText: 'Com arribar', imageAlt: 'El logotip de López & Mora a la paret del despatx a Picassent' },
    team: { eyebrow: 'L’equip', heading: 'L’equip. Multidisciplinari, multilingüe.', intro: 'TODO-OPDRACHTGEVER: aportar la llista completa de l’equip — el concepte §2.4 demana 4–7 retrats. Per persona: nom, funció, especialitat, idiomes, una línia breu. Sessió fotogràfica real exigida abans del llançament d’acord amb B6.1.' },
    method: { eyebrow: 'El nostre mètode', heading: 'El nostre mètode. Quatre principis.', intro: 'El nostre mètode es descriu en quatre principis. Sonen obvis — fins que percep que moltes assessories n’ometen almenys un.', principles: [
      { numeral: 'I', title: 'Un sol regent per expedient', body: 'Cada expedient rep un regent fix, el seu interlocutor, sense importar quantes disciplines toca el seu assumpte.' },
      { numeral: 'II', title: 'Coordinació multidisciplinària interna', body: 'El que en altres despatxos és una segona opinió formal, al nostre és una reunió de treball interna. Assessors de diferents disciplines valoren junts els punts de contacte de l’expedient.' },
      { numeral: 'III', title: 'Continuïtat proactiva de l’expedient', body: 'No esperem que truqui. Avisem dels canvis normatius que afecten la seva posició, vigilem els terminis i revisem anualment la vigència del seu expedient.' },
      { numeral: 'IV', title: 'Confidencialitat per defecte', body: 'La discreció no és un servei opcional. No compartim noms de clients, ni casuística amb detalls identificables, ni mencions en xarxes socials.' },
    ] },
    coop: { eyebrow: 'Cooperativa Valenciana · Coop.V', heading: 'Què significa que siguem una cooperativa.', paragraphs: [
      'López & Mora no és una societat de capital sinó una Cooperativa Valenciana — des de la nostra constitució el 2000. A la pràctica significa: el despatx el dirigeixen els seus socis treballadors, no accionistes externs.',
      'Per als nostres clients hi ha dues conseqüències visibles. Primera: continuïtat. Una cooperativa no es ven a un tercer. Segona: independència. No tenim un finançador extern l’interès del qual pugui xocar amb el de la nostra clientela.',
      'La nostra identitat cooperativa és, a més, una especialitat tècnica — altres cooperatives valencianes porten més de vint anys a la nostra cartera d’assessorament.',
    ], linkText: 'A la pàgina de Cooperatives' },
    anchoring: { eyebrow: 'Ancoratge', heading: 'El nostre ancoratge social.', eu: { title: 'NextGenerationEU', body: 'Rebem — per a la digitalització interna i la modernització de l’entorn de client — fons del Pla de Recuperació, Transformació i Resiliència.', todo: 'TODO-OPDRACHTGEVER: confirmar naturalesa i abast exactes.' }, associations: { title: 'Col·legis professionals', todo: 'TODO-OPDRACHTGEVER: confirmar la llista de col·legis i associacions als quals pertany L&M.' } },
    slotCta: { eyebrow: 'Conegueu-nos', heading: 'Coneixeu el nostre equip en una primera consulta.', body: 'Trenta minuts en els quals vós ens coneixeu i nosaltres la vostra situació. De pagament conscient, per assegurar la seriositat mútua — descomptable de la primera factura si continueu.', whatsappMsg: 'Bon dia. Vull conèixer López & Mora.' },
  },

  en: {
    meta: { title: 'About López & Mora · Since 2000 in Picassent', description: 'Multidisciplinary advisory firm in Picassent, Valencia region. Since 2000. A stable team in four languages for individuals, businesses and residents.' },
    hero: { eyebrow: 'About us', h1: ['Since 2000 in Picassent.', 'Today in four languages.'], subkop: 'We started as Asesoría Nemara, Coop.V — a cooperative of Valencian advisers at the intersection of tax, law and administration. Twenty-five years later we run the same method, from the same office, for a clientele that has grown with the region: from predominantly local to predominantly international.' },
    timeline: { eyebrow: 'History', heading: 'The history. 2000 — present.', items: [
      { year: '2000', title: 'Foundation', body: 'Asesoría Nemara, Coop.V is founded in Picassent as a cooperative society of advisers. From day one a multidisciplinary set-up: one office for tax, law and administration.' },
      { year: '2008', title: 'Specialism in cooperative law', body: 'The cooperative identity is sharpened into a specialism: advice to other Valencian cooperatives becomes a practice line of its own.' },
      { year: '2015', title: 'Internationalisation', body: 'The clientele does not shrink but shifts: increasingly files with international components. The firm scales up to four languages.' },
      { year: '2020', title: 'Name change', body: 'Asesoría Nemara becomes López & Mora Asesores. The same Cooperativa Valenciana, the same team.' },
      { year: '2026', title: 'Present', body: 'A stable team in four languages, for individuals, businesses and international residents across the Valencia region.' },
    ] },
    office: { eyebrow: 'The office', heading: 'Picassent. One street. One office.', paragraphs: [
      'We run our practice from a single location in Picassent — twenty minutes south of Valencia city, in a municipality independent enough to have its own character and well enough connected to receive any client within an hour. No shared desk in a coworking tower, no branches on the coastline. One office, the same place where we started in 2000.',
      'For remote clients — our international residents and investors — we run most files digitally and by video call. For those who prefer physical presence, we receive in Picassent by appointment.',
    ], linkText: 'How to reach us', imageAlt: 'The López & Mora logo on the office wall in Picassent' },
    team: { eyebrow: 'The team', heading: 'The team. Multidisciplinary, multilingual.', intro: 'TODO-OPDRACHTGEVER: provide full team list — concept §2.4 calls for 4–7 portraits. Per person: name, role, specialism, languages, brief one-liner. Real photoshoot required before launch under B6.1.' },
    method: { eyebrow: 'Our method', heading: 'Our method. Four principles.', intro: 'Our method is described in four principles. They sound obvious — until you notice that many advisory firms miss at least one.', principles: [
      { numeral: 'I', title: 'One director per file', body: 'Each file has one fixed director who is your contact, regardless of how many disciplines your matter touches.' },
      { numeral: 'II', title: 'Multidisciplinary internal coordination', body: 'What in other firms is a formal second opinion, with us is an internal working meeting. Advisers from different disciplines weigh the touchpoints of your file together.' },
      { numeral: 'III', title: 'Proactive file continuity', body: 'We do not wait for you to call. We flag changes in regulation that affect your position, monitor filing deadlines and annually review the currency of your file.' },
      { numeral: 'IV', title: 'Confidentiality by default', body: 'Discretion is not an optional service. We do not share client names, identifiable cases, or social media references.' },
    ] },
    coop: { eyebrow: 'Cooperativa Valenciana · Coop.V', heading: 'What it means that we are a cooperative.', paragraphs: [
      'López & Mora is not a capital company but a Cooperativa Valenciana — since our foundation in 2000. In practice that means: the firm is run by its working members, not by external shareholders.',
      'For our clients there are two visible consequences. First: continuity. A cooperative is not sold to an external party. Second: independence. We have no external financier whose interest might conflict with that of our clientele.',
      'Our cooperative identity is also a technical specialism — other Valencian cooperatives have been in our advisory portfolio for over twenty years.',
    ], linkText: 'To the Cooperatives service page' },
    anchoring: { eyebrow: 'Anchoring', heading: 'Our social anchoring.', eu: { title: 'NextGenerationEU', body: 'We receive — for our internal digitalisation and modernisation of the client environment — funds under the Plan de Recuperación, Transformación y Resiliencia.', todo: 'TODO-OPDRACHTGEVER: confirm exact nature and scope of participation.' }, associations: { title: 'Professional associations', todo: 'TODO-OPDRACHTGEVER: confirm list of associations of which L&M is a member.' } },
    slotCta: { eyebrow: 'Meet us', heading: 'Meet our team in a first conversation.', body: 'Thirty minutes in which you get to know us and we your situation. Consciously paid, to ensure mutual seriousness — offset against the first invoice on follow-up.', whatsappMsg: 'Good day. I would like to meet López & Mora.' },
  },
};

// =====================================================================
// CONTACT
// =====================================================================
export const CONTACT: Record<Lang, ContactContent> = {
  nl: {
    meta: { title: 'Contact · López & Mora Asesores Picassent', description: 'Reserveer een consult, schrijf via WhatsApp of bel ons. Asesoría López & Mora in Picassent, Comunidad Valenciana.' },
    hero: { eyebrow: 'Contact', h1: 'Hoe wilt u contact opnemen?', subkop: 'Drie wegen, in volgorde van hoeveel concreet u al weet over uw vraag. Gevolgd door telefoon, e-mail en onze locatie voor wie de klassieke route prefereert.' },
    cards: {
      primary: { eyebrow: 'De voornaamste route', title: 'Reserveer een consult', body: 'Voor wie weet welk vraagstuk hij wil bespreken. Een eerste consult van dertig minuten met een vaste regisseur, in uw taal, op een tijd die u kiest.', meta: 'Dertig minuten · vijfenzeventig euro · verrekenbaar met vervolgopdracht', cta: 'Bekijk de agenda', todo: 'TODO-OPDRACHTGEVER: bookingtool nog te kiezen (Microsoft Bookings of Calendly + Stripe). Tot dan: WhatsApp of formulier hieronder.' },
      whatsapp: { eyebrow: 'Om eerst te peilen', title: 'WhatsApp Business', body: 'Voor wie nog niet zeker weet of zijn vraag bij ons hoort. Een kort bericht in uw eigen taal — wij reageren binnen kantooruren, vaak binnen het uur.' },
      form: { eyebrow: 'Klassiek contact', title: 'Formulier', body: 'Voor wie liever schriftelijk een uitgebreidere vraag stelt. Wij reageren binnen één werkdag.', toggleShow: 'Toon formulier', toggleHide: 'Verberg formulier' },
    },
    direct: {
      classicEyebrow: 'Klassiek',
      classicHeading: 'Telefoon en e-mail',
      hoursEyebrow: 'Openingstijden',
      hoursHeading: 'Wanneer u ons bereikt',
      hoursTodo: 'TODO-OPDRACHTGEVER: exacte openingstijden bevestigen.',
      hoursMonThu: 'Maandag t/m donderdag',
      hoursFri: 'Vrijdag',
      hoursWeekend: 'Zaterdag, zondag, feestdagen',
      hoursNote: 'Voor cliënten op afstand: afspraken buiten kantooruren zijn mogelijk in onderling overleg.',
    },
    location: {
      eyebrow: 'Onze locatie',
      heading: 'Picassent · Comunidad Valenciana',
      byCar: 'Per auto',
      byCarBody: 'Picassent ligt aan de A-7 (Mediterráneo) en is vanuit Valencia-stad in twintig minuten te bereiken. Vanuit luchthaven Valencia (Manises) circa vijfentwintig minuten.',
      byTransit: 'Per openbaar vervoer',
      byTransitBody: 'Vanuit Valencia-Estación del Norte rijdt de Cercanías-lijn C-1 naar Picassent, reistijd circa veertig minuten.',
      note: 'Wij ontvangen op afspraak — voor een spontaan kantoorbezoek raden wij eerst een telefoontje of WhatsApp-bericht aan.',
      mapText: 'Klik om de kaart te laden — wij gebruiken OpenStreetMap, een privacyvriendelijk alternatief voor Google Maps.',
      mapButton: 'Open kaart op openstreetmap.org',
      mapTodo: 'TODO-BOUW (fase 2): ingebedde Leaflet-kaart met custom kalksteen-styling, geactiveerd na klik (privacy-by-design — concept B10).',
    },
  },
  es: {
    meta: { title: 'Contacto · López & Mora Asesores Picassent', description: 'Reserve una consulta, escríbanos por WhatsApp o llámenos. Asesoría López & Mora en Picassent, Comunidad Valenciana.' },
    hero: { eyebrow: 'Contacto', h1: '¿Cómo prefiere contactar?', subkop: 'Tres caminos, en orden de cuánto sabe ya de su consulta. Seguidos del teléfono, el correo y nuestra ubicación para quien prefiere la vía clásica.' },
    cards: {
      primary: { eyebrow: 'La vía principal', title: 'Reservar consulta', body: 'Para quien sabe qué cuestión desea abordar. Una primera consulta de treinta minutos con un regente fijo, en su idioma, a la hora que elija.', meta: 'Treinta minutos · setenta y cinco euros · descontable de la futura factura', cta: 'Ver la agenda', todo: 'TODO-OPDRACHTGEVER: herramienta de reserva por elegir (Microsoft Bookings o Calendly + Stripe). Hasta entonces: WhatsApp o formulario.' },
      whatsapp: { eyebrow: 'Para empezar a hablar', title: 'WhatsApp Business', body: 'Para quien aún no sabe si su consulta nos corresponde. Un mensaje breve en su idioma — respondemos en horario laboral, a menudo en menos de una hora.' },
      form: { eyebrow: 'Contacto clásico', title: 'Formulario', body: 'Para quien prefiere plantear por escrito una consulta más amplia. Respondemos en un día hábil.', toggleShow: 'Mostrar formulario', toggleHide: 'Ocultar formulario' },
    },
    direct: { classicEyebrow: 'Clásico', classicHeading: 'Teléfono y correo electrónico', hoursEyebrow: 'Horario', hoursHeading: 'Cuándo localizarnos', hoursTodo: 'TODO-OPDRACHTGEVER: confirmar horario exacto.', hoursMonThu: 'Lunes a jueves', hoursFri: 'Viernes', hoursWeekend: 'Sábado, domingo, festivos', hoursNote: 'Para clientes a distancia: se pueden acordar citas fuera de horario.' },
    location: { eyebrow: 'Nuestra ubicación', heading: 'Picassent · Comunidad Valenciana', byCar: 'En coche', byCarBody: 'Picassent está junto a la A-7 (Mediterráneo) y se alcanza desde Valencia ciudad en veinte minutos. Desde el aeropuerto de Valencia (Manises) unos veinticinco minutos.', byTransit: 'En transporte público', byTransitBody: 'Desde Valencia-Estación del Norte la línea Cercanías C-1 lleva a Picassent, en torno a cuarenta minutos.', note: 'Recibimos con cita — para una visita espontánea recomendamos llamada previa o WhatsApp.', mapText: 'Haga clic para cargar el mapa — usamos OpenStreetMap, alternativa respetuosa con la privacidad.', mapButton: 'Abrir mapa en openstreetmap.org', mapTodo: 'TODO-BOUW (fase 2): mapa Leaflet integrado con estilo personalizado, activado tras clic.' },
  },
  ca: {
    meta: { title: 'Contacte · López & Mora Asesores Picassent', description: 'Reserveu una consulta, escriviu per WhatsApp o truqueu-nos. López & Mora a Picassent, Comunitat Valenciana.' },
    hero: { eyebrow: 'Contacte', h1: 'Com voleu contactar?', subkop: 'Tres camins, en ordre segons el que ja sapigueu de la vostra consulta. Seguits del telèfon, el correu i la nostra ubicació per a qui prefereix la via clàssica.' },
    cards: {
      primary: { eyebrow: 'La via principal', title: 'Reservar consulta', body: 'Per a qui sap quina qüestió vol abordar. Una primera consulta de trenta minuts amb un regent fix, en el vostre idioma, a l’hora que trieu.', meta: 'Trenta minuts · setanta-cinc euros · descomptable de la factura futura', cta: 'Veure l’agenda', todo: 'TODO-OPDRACHTGEVER: eina de reserva per triar (Microsoft Bookings o Calendly + Stripe).' },
      whatsapp: { eyebrow: 'Per començar a parlar', title: 'WhatsApp Business', body: 'Per a qui encara no sap si la seva consulta ens correspon. Un missatge breu en el vostre idioma — responem en horari laboral, sovint en menys d’una hora.' },
      form: { eyebrow: 'Contacte clàssic', title: 'Formulari', body: 'Per a qui prefereix plantejar per escrit una consulta més àmplia. Responem en un dia hàbil.', toggleShow: 'Mostrar formulari', toggleHide: 'Amagar formulari' },
    },
    direct: { classicEyebrow: 'Clàssic', classicHeading: 'Telèfon i correu electrònic', hoursEyebrow: 'Horari', hoursHeading: 'Quan localitzar-nos', hoursTodo: 'TODO-OPDRACHTGEVER: confirmar horari exacte.', hoursMonThu: 'De dilluns a dijous', hoursFri: 'Divendres', hoursWeekend: 'Dissabte, diumenge, festius', hoursNote: 'Per a clients a distància: es poden acordar cites fora d’horari.' },
    location: { eyebrow: 'La nostra ubicació', heading: 'Picassent · Comunitat Valenciana', byCar: 'En cotxe', byCarBody: 'Picassent és al costat de l’A-7 (Mediterráneo) i s’hi arriba des de València ciutat en vint minuts. Des de l’aeroport de València (Manises) uns vint-i-cinc minuts.', byTransit: 'En transport públic', byTransitBody: 'Des de València-Estación del Norte la línia Cercanías C-1 porta a Picassent, al voltant de quaranta minuts.', note: 'Rebem amb cita — per a una visita espontània recomanem trucada prèvia o WhatsApp.', mapText: 'Feu clic per carregar el mapa — fem servir OpenStreetMap, alternativa respectuosa amb la privacitat.', mapButton: 'Obrir mapa a openstreetmap.org', mapTodo: 'TODO-BOUW (fase 2): mapa Leaflet integrat amb estil personalitzat, activat després del clic.' },
  },
  en: {
    meta: { title: 'Contact · López & Mora Asesores Picassent', description: 'Book a consultation, write via WhatsApp or call us. López & Mora in Picassent, Valencia region.' },
    hero: { eyebrow: 'Contact', h1: 'How would you like to contact us?', subkop: 'Three paths, in order of how much you already know about your question. Followed by phone, email and our location for those preferring the classic route.' },
    cards: {
      primary: { eyebrow: 'The main route', title: 'Book a consultation', body: 'For those who know which matter they want to discuss. A first consultation of thirty minutes with a fixed director, in your language, at a time you choose.', meta: 'Thirty minutes · seventy-five euros · offsettable against future invoice', cta: 'See the calendar', todo: 'TODO-OPDRACHTGEVER: booking tool to be chosen (Microsoft Bookings or Calendly + Stripe). Until then: WhatsApp or form.' },
      whatsapp: { eyebrow: 'To start the conversation', title: 'WhatsApp Business', body: 'For those not yet sure whether their question fits us. A brief message in your own language — we respond during office hours, often within the hour.' },
      form: { eyebrow: 'Classic contact', title: 'Form', body: 'For those who prefer to set out a more extensive question in writing. We respond within one working day.', toggleShow: 'Show form', toggleHide: 'Hide form' },
    },
    direct: { classicEyebrow: 'Classic', classicHeading: 'Phone and email', hoursEyebrow: 'Office hours', hoursHeading: 'When you reach us', hoursTodo: 'TODO-OPDRACHTGEVER: confirm exact opening hours.', hoursMonThu: 'Monday to Thursday', hoursFri: 'Friday', hoursWeekend: 'Saturday, Sunday, holidays', hoursNote: 'For remote clients: appointments outside office hours can be agreed.' },
    location: { eyebrow: 'Our location', heading: 'Picassent · Valencia region', byCar: 'By car', byCarBody: 'Picassent lies along the A-7 (Mediterráneo) and can be reached from Valencia city in twenty minutes. From Valencia airport (Manises) about twenty-five minutes.', byTransit: 'By public transport', byTransitBody: 'From Valencia-Estación del Norte the Cercanías line C-1 runs to Picassent, journey time about forty minutes.', note: 'We receive by appointment — for a spontaneous visit we advise a phone call or WhatsApp message first.', mapText: 'Click to load the map — we use OpenStreetMap, a privacy-friendly alternative.', mapButton: 'Open map at openstreetmap.org', mapTodo: 'TODO-BOUW (phase 2): embedded Leaflet map with custom styling, activated after click.' },
  },
};

// =====================================================================
// KENNIS — alleen de pagina-strings die niet pagina-overstijgend zijn (whitepaper-uitlichting blijft uit HOMEPAGE)
// =====================================================================
export const KENNIS: Record<Lang, KennisContent> = {
  nl: {
    meta: { title: 'Kennis · Gidsen en artikelen · López & Mora', description: 'Whitepapers, gidsen en artikelen over fiscaliteit, recht en investeren in Spanje. Open kennis door López & Mora Asesores.' },
    hero: { eyebrow: 'Kennis', h1: 'Open kennis. Advies op maat.', subkop: 'Onze artikelen en gidsen zijn vrij toegankelijk. Het advies dat erachter zit, is dat per definitie niet — fiscale en juridische beslissingen vragen om uw specifieke context. Hieronder treft u onze gepubliceerde gidsen en artikelen, geordend per onderwerp.' },
    whitepaper: { eyebrow: 'Gids · 2026', heading: 'Een complete gids voor buitenlandse investeerders.', body: 'Vastgoed verwerven in Comunidad Valenciana als buitenlandse investeerder vraagt om meer dan een goede makelaar. Onze gids loopt door de juridische structuur, fiscale gevolgen, erfrechtelijke implicaties en praktische stappen — van NIE tot verhuurvergunning. Vijfendertig pagina’s, opgesteld door onze adviseurs, kosteloos beschikbaar.', cta: 'Naar de gids' },
    articles: { eyebrow: 'Artikelen', heading: 'Lopende publicaties.', filterTopic: 'Onderwerp', filterLang: 'Taal', emptyHeading: 'Onze redactie publiceert vanaf zomer 2026.', emptyBody: 'De whitepaper voor buitenlandse investeerders staat hierboven beschikbaar. Wilt u bericht ontvangen bij nieuwe publicaties?', emptyCta: 'Bericht mij' },
    topics: { eyebrow: 'Onderwerpen', heading: 'Wat onze cliënten vragen.', intro: 'De vraagstukken die het vaakst terugkomen, geordend per discipline.', columns: [
      { title: 'Fiscaal', items: ['IRPF voor non-residenten', 'Modelo 720 voor buitenlandse activa', 'Vennootschapsbelasting voor S.L.', 'Vermogensbelasting in Comunidad Valenciana', 'Erfbelasting voor internationale erfgenamen', 'Btw bij intracommunautaire transacties'] },
      { title: 'Juridisch', items: ['NIE voor buitenlandse oprichters en kopers', 'Due diligence vastgoedaankoop', 'Spaans testament met rechtskeuze', 'Europese Erfrechtverordening', 'Contractenrecht in mercantiele context', 'Conflictbeslechting in Spanje'] },
      { title: 'Vastgoed en ondernemen', items: ['Vastgoed kopen als buitenlander', 'Toeristische verhuurvergunning', 'S.L. oprichten vanuit het buitenland', 'Autónomo versus S.L.', 'Openings- en activiteitsvergunning', 'Subsidies voor mkb in Comunidad Valenciana'] },
    ] },
  },
  es: {
    meta: { title: 'Conocimiento · Guías y artículos · López & Mora', description: 'Whitepapers, guías y artículos sobre fiscalidad, derecho e inversión en España. Conocimiento abierto por López & Mora Asesores.' },
    hero: { eyebrow: 'Conocimiento', h1: 'Conocimiento abierto. Asesoría a medida.', subkop: 'Nuestros artículos y guías son de libre acceso. El asesoramiento detrás no lo es por definición — las decisiones fiscales y jurídicas exigen su contexto concreto. A continuación encontrará nuestras guías y artículos publicados, ordenados por tema.' },
    whitepaper: { eyebrow: 'Guía · 2026', heading: 'Una guía completa para inversores extranjeros.', body: 'Adquirir un inmueble en la Comunidad Valenciana como inversor extranjero exige más que un buen agente inmobiliario. Nuestra guía recorre la estructura jurídica, las consecuencias fiscales, las implicaciones sucesorias y los pasos prácticos. Treinta y cinco páginas, redactadas por nuestros asesores, gratuita.', cta: 'Ir a la guía' },
    articles: { eyebrow: 'Artículos', heading: 'Publicaciones en curso.', filterTopic: 'Tema', filterLang: 'Idioma', emptyHeading: 'Nuestra redacción publica desde el verano de 2026.', emptyBody: 'La guía para inversores extranjeros está disponible arriba. ¿Desea aviso de nuevas publicaciones?', emptyCta: 'Avíseme' },
    topics: { eyebrow: 'Temas', heading: 'Lo que preguntan nuestros clientes.', intro: 'Las cuestiones más recurrentes, ordenadas por disciplina.', columns: [
      { title: 'Fiscal', items: ['IRPF para no residentes', 'Modelo 720 sobre activos en el extranjero', 'Impuesto sobre Sociedades para S.L.', 'Impuesto sobre el Patrimonio en la Comunidad Valenciana', 'Impuesto de Sucesiones para herederos internacionales', 'IVA en operaciones intracomunitarias'] },
      { title: 'Jurídico', items: ['NIE para socios extranjeros y compradores', 'Due diligence inmobiliaria', 'Testamento español con elección de ley', 'Reglamento Europeo de Sucesiones', 'Derecho contractual en contexto mercantil', 'Resolución de conflictos en España'] },
      { title: 'Inmueble y empresa', items: ['Comprar inmueble como extranjero', 'Licencia de alquiler turístico', 'Constituir S.L. desde el extranjero', 'Autónomo frente a S.L.', 'Licencia de apertura y de actividad', 'Subvenciones para pymes en la Comunidad Valenciana'] },
    ] },
  },
  ca: {
    meta: { title: 'Coneixement · Guies i articles · López & Mora', description: 'Whitepapers, guies i articles sobre fiscalitat, dret i inversió a Espanya. Coneixement obert per López & Mora.' },
    hero: { eyebrow: 'Coneixement', h1: 'Coneixement obert. Assessoria a mida.', subkop: 'Els nostres articles i guies són de lliure accés. L’assessorament que hi ha al darrere no ho és per definició — les decisions fiscals i jurídiques exigeixen el vostre context concret. A continuació trobareu les nostres guies i articles publicats, ordenats per tema.' },
    whitepaper: { eyebrow: 'Guia · 2026', heading: 'Una guia completa per a inversors estrangers.', body: 'Adquirir un immoble a la Comunitat Valenciana com a inversor estranger exigeix més que un bon agent immobiliari. La nostra guia recorre l’estructura jurídica, les conseqüències fiscals, les implicacions successòries i els passos pràctics. Trenta-cinc pàgines, redactades pels nostres assessors, gratuïta.', cta: 'A la guia' },
    articles: { eyebrow: 'Articles', heading: 'Publicacions en curs.', filterTopic: 'Tema', filterLang: 'Idioma', emptyHeading: 'La nostra redacció publica des de l’estiu del 2026.', emptyBody: 'La guia per a inversors estrangers és disponible a sobre. Voleu avís de noves publicacions?', emptyCta: 'Aviseu-me' },
    topics: { eyebrow: 'Temes', heading: 'El que pregunten els nostres clients.', intro: 'Les qüestions més recurrents, ordenades per disciplina.', columns: [
      { title: 'Fiscal', items: ['IRPF per a no residents', 'Model 720 sobre actius a l’estranger', 'Impost sobre Societats per a S.L.', 'Impost sobre el Patrimoni a la Comunitat Valenciana', 'Impost de Successions per a hereus internacionals', 'IVA en operacions intracomunitàries'] },
      { title: 'Jurídic', items: ['NIE per a socis estrangers i compradors', 'Due diligence immobiliària', 'Testament espanyol amb elecció de llei', 'Reglament Europeu de Successions', 'Dret contractual en context mercantil', 'Resolució de conflictes a Espanya'] },
      { title: 'Immoble i empresa', items: ['Comprar immoble com a estranger', 'Llicència de lloguer turístic', 'Constituir S.L. des de l’estranger', 'Autònom davant S.L.', 'Llicència d’obertura i activitat', 'Subvencions per a pimes a la Comunitat Valenciana'] },
    ] },
  },
  en: {
    meta: { title: 'Knowledge · Guides and articles · López & Mora', description: 'Whitepapers, guides and articles on tax, law and investment in Spain. Open knowledge by López & Mora.' },
    hero: { eyebrow: 'Knowledge', h1: 'Open knowledge. Tailored advice.', subkop: 'Our articles and guides are openly accessible. The advice behind them by definition is not — tax and legal decisions require your specific context. Below you will find our published guides and articles, ordered by topic.' },
    whitepaper: { eyebrow: 'Guide · 2026', heading: 'A complete guide for foreign investors.', body: 'Acquiring property in the Valencia region as a foreign investor takes more than a good agent. Our guide walks through legal structure, tax consequences, inheritance implications and practical steps. Thirty-five pages, drafted by our advisers, free of charge.', cta: 'To the guide' },
    articles: { eyebrow: 'Articles', heading: 'Ongoing publications.', filterTopic: 'Topic', filterLang: 'Language', emptyHeading: 'Our editorial team publishes from summer 2026.', emptyBody: 'The guide for foreign investors is available above. Would you like notification of new publications?', emptyCta: 'Notify me' },
    topics: { eyebrow: 'Topics', heading: 'What our clients ask.', intro: 'The most frequent questions, ordered per discipline.', columns: [
      { title: 'Tax', items: ['IRPF for non-residents', 'Modelo 720 on foreign assets', 'Corporate tax for S.L.', 'Wealth tax in the Valencia region', 'Inheritance tax for international heirs', 'VAT on intra-community transactions'] },
      { title: 'Legal', items: ['NIE for foreign founders and buyers', 'Property due diligence', 'Spanish will with choice of law', 'European Succession Regulation', 'Contract law in commercial context', 'Dispute resolution in Spain'] },
      { title: 'Property and business', items: ['Buying property as a foreigner', 'Holiday rental licence', 'Forming S.L. from abroad', 'Autónomo versus S.L.', 'Opening and activity licence', 'Subsidies for SMEs in the Valencia region'] },
    ] },
  },
};

// =====================================================================
// WHITEPAPER LANDING
// =====================================================================
export const WHITEPAPER: Record<Lang, WhitepaperContent> = {
  nl: {
    meta: { title: 'Gids: investeren in Valencia · López & Mora', description: 'Kosteloze gids voor internationale investeerders: juridische, fiscale en praktische aspecten van vastgoed verwerven in Comunidad Valenciana.' },
    hero: { eyebrow: 'Gids · 2026 · Kosteloos', h1: ['Vastgoed verwerven in Comunidad Valenciana', 'als buitenlandse investeerder.'], subkop: 'Een complete gids door de juridische structuur, fiscale gevolgen, erfrechtelijke implicaties en praktische stappen. Opgesteld door onze adviseurs, gebaseerd op vijfentwintig jaar dossierervaring.' },
    content: { heading: 'Wat u in de gids leest.', body: 'De gids beslaat vijfendertig pagina’s en is opgebouwd in vier delen. Het eerste deel — Vóór de aankoop — behandelt NIE-aanvraag, juridische due diligence en de keuze tussen aankoop als particulier of via een Spaanse vennootschap. Het tweede deel — Tijdens de aankoop — bespreekt de notariële akte, financiering en de fiscale verplichtingen. Het derde deel — Na de aankoop — gaat over jaarlijkse aangifteplicht, IBI, eventuele verhuurvergunning en testamentaire structuur. Het vierde deel — Bij verkoop of vererving — beschrijft de fiscale en erfrechtelijke gevolgen.', specsTitle: 'Praktische specificaties', specs: [
      { label: 'Omvang', value: 'vijfendertig pagina’s' },
      { label: 'Talen', value: 'Spaans · Catalaans · Engels · Nederlands' },
      { label: 'Format', value: 'PDF' },
      { label: 'Kosten', value: 'kosteloos' },
      { label: 'Levering', value: 'automatisch per e-mail, direct na invullen' },
      { label: 'Auteurschap', value: 'López & Mora Asesores' },
      { label: 'Datum publicatie', value: '[TODO-OPDRACHTGEVER]' },
      { label: 'Volgende herziening', value: '[TODO-OPDRACHTGEVER — R6-mitigatie]' },
    ] },
    form: { heading: 'Vraag de gids aan', firstName: 'Voornaam', firstNamePlaceholder: 'Uw voornaam', lastName: 'Achternaam', lastNamePlaceholder: 'Uw achternaam', email: 'E-mailadres', emailPlaceholder: 'naam@voorbeeld.nl', langQuestion: 'In welke taal wenst u de gids?', background: 'Uw situatie (optioneel)', backgroundOptions: [{ value: '', label: '— Selecteer —' }, { value: 'orienting', label: 'Oriënterend' }, { value: 'searching', label: 'Op zoek naar pand' }, { value: 'preparing', label: 'Aankoop in voorbereiding' }, { value: 'owner', label: 'Reeds eigenaar' }], consent: 'Ik heb het privacybeleid gelezen en geef toestemming om mijn e-mailadres te gebruiken voor het toezenden van de gids.', submit: 'Download de gids', privacy: 'Uw e-mailadres blijft bij ons. Wij voldoen volledig aan de RGPD. U kunt zich op elk moment uitschrijven. Wij sturen u — naast de gids zelf — maximaal vier maal per jaar een mail met nieuwe publicaties.' },
    faq: { heading: 'Veelgestelde vragen over de gids.', items: [
      { question: 'Is de gids echt kosteloos?', answer: 'Ja. Geen verborgen kosten, geen lidmaatschap, geen automatische verlenging. Wij vragen alleen uw e-mailadres in ruil — gebruikt voor verzending van de gids en — als u dat toestaat — periodieke berichten over nieuwe publicaties.' },
      { question: 'In welke taal ontvang ik de gids?', answer: 'In de taal die u kiest in het formulier — Spaans, Catalaans, Engels of Nederlands. Inhoudelijk zijn de vier versies gelijkwaardig.' },
      { question: 'Hoe actueel is de gids?', answer: 'De gids draagt de datum van publicatie. Spaanse fiscaliteit en regelgeving evolueren — wij herzien de gids periodiek.' },
      { question: 'Is dit advies?', answer: 'Nee. De gids is een algemene informatiebron, geen juridisch of fiscaal advies. Voor uw concrete situatie reserveert u een eerste consult.' },
    ] },
    slotCta: { eyebrow: 'Liever direct praten?', heading: 'Liever direct praten over uw situatie?', body: 'Een eerste consult van dertig minuten brengt uw concrete situatie in kaart — sneller en preciezer dan een algemene gids dat kan.', whatsappMsg: 'Goedendag. Ik wil graag praten over een vastgoedinvestering in Valencia.' },
  },
  es: {
    meta: { title: 'Guía: invertir en Valencia · López & Mora', description: 'Guía gratuita para inversores internacionales: aspectos jurídicos, fiscales y prácticos al adquirir inmuebles en la Comunidad Valenciana.' },
    hero: { eyebrow: 'Guía · 2026 · Gratuita', h1: ['Adquirir inmuebles en la Comunidad Valenciana', 'como inversor extranjero.'], subkop: 'Una guía completa por la estructura jurídica, las consecuencias fiscales, las implicaciones sucesorias y los pasos prácticos. Redactada por nuestros asesores, basada en veinticinco años de experiencia en expedientes.' },
    content: { heading: 'Qué leerá en la guía.', body: 'La guía abarca treinta y cinco páginas y se estructura en cuatro partes. La primera — Antes de la compra — trata la solicitud del NIE, la due diligence jurídica y la elección entre compra como particular o vía sociedad. La segunda — Durante la compra — aborda la escritura notarial, la financiación y las obligaciones fiscales. La tercera — Tras la compra — cubre la obligación declarativa anual, el IBI, la eventual licencia de alquiler y la estructura testamentaria. La cuarta — Venta o herencia — describe las consecuencias fiscales y sucesorias.', specsTitle: 'Especificaciones prácticas', specs: [
      { label: 'Extensión', value: 'treinta y cinco páginas' },
      { label: 'Idiomas', value: 'Español · Catalán · Inglés · Neerlandés' },
      { label: 'Formato', value: 'PDF' },
      { label: 'Coste', value: 'gratuita' },
      { label: 'Entrega', value: 'automática por correo, tras completar el formulario' },
      { label: 'Autoría', value: 'López & Mora Asesores' },
      { label: 'Fecha de publicación', value: '[TODO-OPDRACHTGEVER]' },
      { label: 'Próxima revisión', value: '[TODO-OPDRACHTGEVER — mitigación R6]' },
    ] },
    form: { heading: 'Solicitar la guía', firstName: 'Nombre', firstNamePlaceholder: 'Su nombre', lastName: 'Apellido', lastNamePlaceholder: 'Su apellido', email: 'Correo electrónico', emailPlaceholder: 'nombre@ejemplo.es', langQuestion: '¿En qué idioma desea la guía?', background: 'Su situación (opcional)', backgroundOptions: [{ value: '', label: '— Seleccione —' }, { value: 'orienting', label: 'En orientación' }, { value: 'searching', label: 'Buscando inmueble' }, { value: 'preparing', label: 'Compra en preparación' }, { value: 'owner', label: 'Ya propietario' }], consent: 'He leído la política de privacidad y consiento el uso de mi correo electrónico para recibir la guía.', submit: 'Descargar la guía', privacy: 'Su correo permanece con nosotros. Cumplimos plenamente el RGPD. Puede darse de baja en cualquier momento. Le enviaremos, además de la guía, hasta cuatro correos al año con nuevas publicaciones.' },
    faq: { heading: 'Preguntas frecuentes sobre la guía.', items: [
      { question: '¿La guía es realmente gratuita?', answer: 'Sí. Sin costes ocultos, sin suscripción, sin renovación automática. Solo pedimos su correo a cambio — para enviar la guía y, si lo autoriza, mensajes periódicos sobre nuevas publicaciones.' },
      { question: '¿En qué idioma recibiré la guía?', answer: 'En el idioma que elija en el formulario — español, catalán, inglés o neerlandés. Las cuatro versiones son equivalentes en contenido.' },
      { question: '¿Qué actualidad tiene la guía?', answer: 'La guía lleva la fecha de publicación. La fiscalidad y normativa españolas evolucionan — la revisamos periódicamente.' },
      { question: '¿Es asesoramiento?', answer: 'No. La guía es una fuente de información general, no asesoramiento jurídico o fiscal. Para su situación concreta reserve una primera consulta.' },
    ] },
    slotCta: { eyebrow: '¿Prefiere hablar directamente?', heading: '¿Prefiere hablar directamente de su situación?', body: 'Una primera consulta de treinta minutos traza su situación concreta — más rápido y preciso que una guía general.', whatsappMsg: 'Buenos días. Quiero hablar de una inversión inmobiliaria en Valencia.' },
  },
  ca: {
    meta: { title: 'Guia: invertir a València · López & Mora', description: 'Guia gratuïta per a inversors internacionals: aspectes jurídics, fiscals i pràctics en adquirir immobles a la Comunitat Valenciana.' },
    hero: { eyebrow: 'Guia · 2026 · Gratuïta', h1: ['Adquirir immobles a la Comunitat Valenciana', 'com a inversor estranger.'], subkop: 'Una guia completa per l’estructura jurídica, les conseqüències fiscals, les implicacions successòries i els passos pràctics. Redactada pels nostres assessors, basada en vint-i-cinc anys d’experiència.' },
    content: { heading: 'Què llegireu en la guia.', body: 'La guia abasta trenta-cinc pàgines i s’estructura en quatre parts. La primera — Abans de la compra — tracta la sol·licitud del NIE, la due diligence jurídica i l’elecció entre compra com a particular o via societat. La segona — Durant la compra — aborda l’escriptura notarial, el finançament i les obligacions fiscals. La tercera — Després de la compra — cobreix l’obligació declarativa anual, l’IBI, l’eventual llicència de lloguer i l’estructura testamentària. La quarta — Venda o herència — descriu les conseqüències fiscals i successòries.', specsTitle: 'Especificacions pràctiques', specs: [
      { label: 'Extensió', value: 'trenta-cinc pàgines' },
      { label: 'Idiomes', value: 'Castellà · Català · Anglès · Neerlandès' },
      { label: 'Format', value: 'PDF' },
      { label: 'Cost', value: 'gratuïta' },
      { label: 'Lliurament', value: 'automàtic per correu, després d’omplir el formulari' },
      { label: 'Autoria', value: 'López & Mora Asesores' },
      { label: 'Data de publicació', value: '[TODO-OPDRACHTGEVER]' },
      { label: 'Pròxima revisió', value: '[TODO-OPDRACHTGEVER — mitigació R6]' },
    ] },
    form: { heading: 'Sol·licitar la guia', firstName: 'Nom', firstNamePlaceholder: 'El vostre nom', lastName: 'Cognom', lastNamePlaceholder: 'El vostre cognom', email: 'Correu electrònic', emailPlaceholder: 'nom@exemple.cat', langQuestion: 'En quin idioma voleu la guia?', background: 'La vostra situació (opcional)', backgroundOptions: [{ value: '', label: '— Seleccioneu —' }, { value: 'orienting', label: 'En orientació' }, { value: 'searching', label: 'Cercant immoble' }, { value: 'preparing', label: 'Compra en preparació' }, { value: 'owner', label: 'Ja propietari' }], consent: 'He llegit la política de privacitat i consento l’ús del meu correu electrònic per rebre la guia.', submit: 'Descarregar la guia', privacy: 'El vostre correu queda amb nosaltres. Complim plenament el RGPD. Podeu donar-vos de baixa en qualsevol moment. Us enviarem, a més de la guia, fins a quatre correus l’any amb noves publicacions.' },
    faq: { heading: 'Preguntes freqüents sobre la guia.', items: [
      { question: 'La guia és realment gratuïta?', answer: 'Sí. Sense costos amagats, sense subscripció, sense renovació automàtica. Només demanem el vostre correu a canvi.' },
      { question: 'En quin idioma rebré la guia?', answer: 'En l’idioma que escolliu — castellà, català, anglès o neerlandès. Les quatre versions són equivalents en contingut.' },
      { question: 'Quina actualitat té la guia?', answer: 'La guia porta la data de publicació. La fiscalitat i normativa espanyoles evolucionen — la revisem periòdicament.' },
      { question: 'És assessorament?', answer: 'No. La guia és una font d’informació general, no assessorament jurídic o fiscal. Per a la vostra situació concreta reserveu una primera consulta.' },
    ] },
    slotCta: { eyebrow: 'Preferiu parlar directament?', heading: 'Preferiu parlar directament de la vostra situació?', body: 'Una primera consulta de trenta minuts traça la vostra situació concreta — més ràpid i precís que una guia general.', whatsappMsg: 'Bon dia. Vull parlar d’una inversió immobiliària a València.' },
  },
  en: {
    meta: { title: 'Guide: investing in Valencia · López & Mora', description: 'Free guide for international investors: legal, tax and practical aspects of acquiring property in the Valencia region.' },
    hero: { eyebrow: 'Guide · 2026 · Free', h1: ['Acquiring property in the Valencia region', 'as a foreign investor.'], subkop: 'A complete guide through legal structure, tax consequences, inheritance implications and practical steps. Drafted by our advisers, based on twenty-five years of file experience.' },
    content: { heading: 'What you read in the guide.', body: 'The guide covers thirty-five pages and is structured in four parts. Part one — Before the purchase — covers NIE application, legal due diligence and choosing between buying as an individual or via a Spanish company. Part two — During the purchase — addresses the notarial deed, financing and tax obligations. Part three — After the purchase — covers annual filing duties, IBI, any rental licence and testamentary structure. Part four — Sale or inheritance — describes the tax and succession consequences.', specsTitle: 'Practical specifications', specs: [
      { label: 'Length', value: 'thirty-five pages' },
      { label: 'Languages', value: 'Spanish · Catalan · English · Dutch' },
      { label: 'Format', value: 'PDF' },
      { label: 'Cost', value: 'free of charge' },
      { label: 'Delivery', value: 'automatic by email, immediately after submission' },
      { label: 'Authorship', value: 'López & Mora Asesores' },
      { label: 'Date of publication', value: '[TODO-OPDRACHTGEVER]' },
      { label: 'Next revision', value: '[TODO-OPDRACHTGEVER — R6 mitigation]' },
    ] },
    form: { heading: 'Request the guide', firstName: 'First name', firstNamePlaceholder: 'Your first name', lastName: 'Last name', lastNamePlaceholder: 'Your last name', email: 'Email address', emailPlaceholder: 'name@example.com', langQuestion: 'In which language would you like the guide?', background: 'Your situation (optional)', backgroundOptions: [{ value: '', label: '— Select —' }, { value: 'orienting', label: 'Orienting' }, { value: 'searching', label: 'Looking for property' }, { value: 'preparing', label: 'Purchase in preparation' }, { value: 'owner', label: 'Already owner' }], consent: 'I have read the privacy policy and consent to my email being used to send me the guide.', submit: 'Download the guide', privacy: 'Your email stays with us. We fully comply with the GDPR. You can unsubscribe at any time. We send you, besides the guide, up to four emails per year with new publications.' },
    faq: { heading: 'Frequently asked questions about the guide.', items: [
      { question: 'Is the guide really free?', answer: 'Yes. No hidden costs, no subscription, no automatic renewal. We only ask for your email in return — used to send you the guide and, if you allow, periodic messages about new publications.' },
      { question: 'In which language do I receive the guide?', answer: 'In the language you choose in the form — Spanish, Catalan, English or Dutch. Content is equivalent across versions.' },
      { question: 'How current is the guide?', answer: 'The guide carries the date of publication. Spanish tax and regulation evolve — we revise the guide periodically.' },
      { question: 'Is this advice?', answer: 'No. The guide is a general information source, not legal or tax advice. For your specific situation book a first consultation.' },
    ] },
    slotCta: { eyebrow: 'Prefer to talk directly?', heading: 'Prefer to talk directly about your situation?', body: 'A first consultation of thirty minutes maps your specific situation — faster and more precise than a general guide can.', whatsappMsg: 'Good day. I would like to talk about a property investment in Valencia.' },
  },
};
