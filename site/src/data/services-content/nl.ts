/**
 * Volledige dienstcontent — 11 pagina’s, één bron per slug.
 * Letterlijk overgenomen uit Websitecopy_LopezyMora.md (NL brontekst).
 *
 * Structuur per dienst volgt designrichting Pagina 2.2 (D1-D10):
 *   D1 mini-hero · D2 antwoord-eerst · D3 wat valt eronder · D4 voor wie ·
 *   D5 werkwijze · D6 casus · D7 FAQ · D8 disclaimer · D9 slot-CTA · D10 verwant
 *
 * FAQ-vragen zijn redactioneel ingevuld (Websitecopy §3) en moeten door L&M
 * worden gevalideerd vóór livegang. Casus is redactioneel — vervangen door
 * echt geanonimiseerd dossier (Websitecopy §4).
 */

export interface ServicePageContent {
  slug: string;
  // Mini-hero
  h1: string;
  subkop: string;
  // D2 antwoord-eerst
  d2Body: string;
  // D3 lijst
  d3Intro?: string;
  d3Items: { title: string; body: string }[];
  // D4 voor wie typisch — 3 profielen
  d4: { eyebrow: string; title?: string; body: string }[];
  // D5 werkwijze — 4 stappen
  d5: { title: string; body: string }[];
  // D6 casus
  d6: { title: string; body: string };
  // D7 FAQ
  d7: { question: string; answer: string }[];
  // D8 disclaimer (één zin, dienst-specifieke domein-aanduiding)
  d8: string;
  // D9 slot-CTA
  d9: { heading: string; subkop: string; whatsappMessage: string };
  // D10 verwante disciplines (drie verwijzingen naar andere dienst-slugs)
  d10: { slug: string; lead: string }[];
}

export const SERVICES_CONTENT: Record<string, ServicePageContent> = {
  /* ====================================================================
   * Dienst 1 — Bedrijfsoprichting
   * ==================================================================== */
  'bedrijfsoprichting': {
    slug: 'bedrijfsoprichting',
    h1: 'Bedrijfsoprichting bij López & Mora is de volledige opzet van uw vennootschap in Spanje — van rechtsvorm en NIE tot fiscale registratie en eerste arbeidscontract.',
    subkop:
      'Voor binnenlandse ondernemers, buitenlandse investeerders die Spanje betreden, en bestaande ondernemingen die hun structuur professionaliseren.',
    d2Body:
      'Een onderneming oprichten in Spanje vraagt om zes opeenvolgende stappen: NIE voor buitenlandse oprichters, naamreservering bij het centraal handelsregister, statutaire akte bij de notaris, btw- en vennootschapsregistratie bij de belastingdienst, inschrijving in het regionale handelsregister, en aanmelding van het sociale-zekerheidsregime. López & Mora voert deze zes stappen uit als één dossier — gemiddeld in vier tot zes weken doorlooptijd.',
    d3Intro:
      'Onze begeleiding bij bedrijfsoprichting omvat de juridische, fiscale en administratieve voorbereiding én de uitvoering tot en met operationele start.',
    d3Items: [
      {
        title: 'NIE-aanvraag voor buitenlandse oprichters.',
        body: 'Begeleiding bij het verkrijgen van het Número de Identidad de Extranjero — vereist voor elke buitenlander die in Spanje een vennootschap opricht.',
      },
      {
        title: 'Keuze rechtsvorm en kapitaalstructuur.',
        body: 'Advies over S.L., S.L.U., S.A., coöperatie of autónomo-structuur, op basis van uw activiteit, fiscale positie en groeiplannen.',
      },
      {
        title: 'Naamreservering en statutaire akte.',
        body: 'Reservering van de bedrijfsnaam bij het centraal handelsregister en opstellen van de oprichtingsakte voor de notaris.',
      },
      {
        title: 'Notariële passage.',
        body: 'Begeleiding bij de notariële passage en, indien gewenst, vertegenwoordiging via volmacht voor oprichters die niet fysiek in Spanje zijn.',
      },
      {
        title: 'Fiscale registraties.',
        body: 'Aanvraag van CIF (fiscaal nummer), btw-registratie, vennootschapsregistratie en — waar relevant — registratie als intracommunautaire operator (VIES).',
      },
      {
        title: 'Inschrijving handelsregister.',
        body: 'Inschrijving in het regionale Registro Mercantil van Valencia, Castellón of Alicante.',
      },
      {
        title: 'Sociale-zekerheidsregistratie.',
        body: 'Aanmelding van bestuurders en eerste werknemers bij de Spaanse sociale zekerheid.',
      },
      {
        title: 'Bankrekening en eerste boekhouding.',
        body: 'Begeleiding bij het openen van een zakelijke bankrekening en opzet van de eerste boekhouding volgens Spaans Algemeen Boekhoudplan.',
      },
    ],
    d4: [
      {
        eyebrow: 'Investeerder',
        body: 'Buitenlandse investeerder die een Spaanse vennootschap opricht als houdstervehikel voor vastgoed of beleggingen. Vraagt vooral om fiscale optimalisatie en juridische bescherming.',
      },
      {
        eyebrow: 'Onderneming',
        body: 'Buitenlandse ondernemer die een dochter opricht voor zijn bestaande Nederlandse, Belgische of Duitse vennootschap. Vraagt om fiscale afstemming tussen beide entiteiten en eerste arbeidscontracten.',
      },
      {
        eyebrow: 'Resident',
        body: 'Buitenlander die als autónomo in Spanje werkt en zijn structuur wil professionaliseren naar een S.L. — vaak om aansprakelijkheid te beperken en fiscaal regime te verbeteren.',
      },
    ],
    d5: [
      {
        title: 'Intake.',
        body: 'Eerste consult van dertig minuten waarin wij uw situatie, doelen en context in kaart brengen.',
      },
      {
        title: 'Dossieropbouw.',
        body: 'Wij stellen het volledige dossier samen — rechtsvorm, statuten, fiscale strategie — en leggen het ter goedkeuring voor.',
      },
      {
        title: 'Uitvoering.',
        body: 'Notariële akte, registraties en bankrekening worden door ons uitgevoerd. U tekent waar nodig; wij doen de rest.',
      },
      {
        title: 'Continuïteit.',
        body: 'Na operationele start blijven wij beschikbaar voor lopende boekhouding, fiscaal beleid en arbeidsrecht — onder dezelfde regie.',
      },
    ],
    d6: {
      title: 'Een Duitse maakindustrie-onderneming opent een dochter in Castellón.',
      body: 'GmbH uit Beieren wenst een Spaanse productiedochter voor de zuid-Europese markt. Wij stelden de S.L.-structuur op als 100%-dochter, regelden de NIE voor de twee bestuurders, voerden de notariële akte met volmacht uit (oprichters bleven in Duitsland), schreven de eerste vier arbeidscontracten en organiseerden de openingsvergunning voor de productieruimte. Doorlooptijd van NIE-aanvraag tot operationele opening: tien weken. Disciplines betrokken: bedrijfsoprichting, fiscaal, arbeidsrecht, vergunningen.',
    },
    d7: [
      {
        question: 'Heb ik een NIE nodig voordat ik een Spaanse vennootschap kan oprichten?',
        answer:
          'Ja. Elke buitenlandse oprichter — bestuurder of aandeelhouder met een belang vanaf vijfentwintig procent — heeft een NIE nodig vóórdat de notariële akte kan worden gepasseerd. Wij regelen de NIE-aanvraag in dezelfde fase als de naamreservering, zodat beide stappen parallel lopen. De gemiddelde doorlooptijd voor een NIE bedraagt tien tot twintig werkdagen, afhankelijk van of u in Spanje of via een Spaans consulaat in uw thuisland aanvraagt.',
      },
      {
        question: 'Welke rechtsvorm past bij een buitenlandse ondernemer die start in Spanje?',
        answer:
          'In de meeste gevallen is de S.L. (Sociedad Limitada) de aangewezen vorm — vergelijkbaar met de Nederlandse BV of Duitse GmbH. Het minimumkapitaal bedraagt drieduizend euro, de aansprakelijkheid is beperkt tot het kapitaal, en het regime is geschikt voor zowel kleine als middelgrote ondernemingen. Voor solo-oprichters bestaat de S.L.U. (unipersonal). Voor specifieke sectoren of grotere structuren kan een S.A. of coöperatie passender zijn — wij bespreken dit in de intake.',
      },
      {
        question: 'Kan ik een Spaanse vennootschap oprichten zonder fysiek naar Spanje te reizen?',
        answer:
          'Ja, via een notariële volmacht aan onze adviseurs. U tekent de volmacht bij een notaris in uw thuisland of bij het Spaanse consulaat, voorzien van een apostille. Wij vertegenwoordigen u vervolgens bij de Spaanse notaris voor de statutaire akte. Voor de NIE-aanvraag is wel ofwel uw fysieke aanwezigheid bij een Spaans consulaat vereist, ofwel een aparte volmacht specifiek voor de NIE.',
      },
      {
        question: 'Hoe lang duurt het volledige oprichtingstraject?',
        answer:
          'Bij een standaarddossier is vier tot zes weken realistisch — vanaf intake tot volledige operationele registratie. Doorlooptijd hangt vooral af van de NIE-aanvraag (tien tot twintig werkdagen), de beschikbaarheid van notaris en bank, en de snelheid waarmee oprichters volmachten en documenten aanleveren. Versnelde trajecten zijn mogelijk voor specifieke vormen, zoals oprichting via het Centro de Información y Red de Creación de Empresas (CIRCE).',
      },
      {
        question: 'Welke fiscale gevolgen heeft het oprichten van een Spaanse dochter voor mijn buitenlandse moedervennootschap?',
        answer:
          'Dit hangt sterk af van het belastingverdrag tussen Spanje en het land van uw moeder. Voor Nederland, België, Duitsland en Frankrijk gelden moeder-dochterregelingen die dubbele belasting op uitgekeerde dividenden grotendeels voorkomen. Voor de Spaanse dochter geldt een vennootschapsbelasting van vijfentwintig procent over de winst (verlaagd tarief van vijftien procent gedurende de eerste twee jaren bij nieuwe entiteiten, onder voorwaarden). Wij stellen de fiscale routing op in de intake en stemmen af met uw bestaande adviseur in het thuisland.',
      },
      {
        question: 'Wat zijn de minimumvereisten qua bestuur en aandeelhouderschap?',
        answer:
          'Een S.L. vereist minimaal één bestuurder en één aandeelhouder — die mogen dezelfde persoon zijn. Bestuurders hoeven niet in Spanje te wonen, maar moeten een NIE hebben. Aandeelhouderschap kan ook door buitenlandse vennootschappen worden gehouden. Voor coöperatieve vormen gelden afwijkende minima — wij behandelen die op de pagina Coöperaties.',
      },
      {
        question: 'Wat kost het oprichten van een onderneming in Spanje?',
        answer:
          'De vaste kosten — notaris, handelsregister, fiscale registraties — bedragen voor een standaard S.L. doorgaans vijfhonderd tot achthonderd euro. Daarnaast geldt het oprichtingskapitaal van drieduizend euro voor een S.L. (dat eigendom blijft van de vennootschap, geen kostenpost). Onze begeleidingsfee bespreken wij in het eerste consult op basis van complexiteit — internationale dossiers met meerdere oprichters of holdingstructuren liggen hoger dan een eenpersoons-S.L.U.',
      },
    ],
    d8: 'Geldig per 01.05.2026. Fiscale en juridische normgeving evolueert. Raadpleeg López & Mora voor uw actuele situatie.',
    d9: {
      heading: 'Bespreek uw oprichtingstraject in een eerste consult.',
      subkop:
        'Dertig minuten waarin wij uw situatie, rechtsvorm en doorlooptijd in kaart brengen — en aangeven of wij de juiste partij zijn voor uw dossier.',
      whatsappMessage: 'Goedendag. Ik heb een vraag over bedrijfsoprichting in Spanje.',
    },
    d10: [
      { slug: 'fiscaal-advies', lead: 'voor de fiscale structuur tussen moeder en Spaanse dochter.' },
      { slug: 'arbeidsrecht', lead: 'voor uw eerste arbeidscontracten en loonadministratie.' },
      { slug: 'vergunningen', lead: 'voor de openingsvergunning van uw bedrijfslocatie.' },
    ],
  },

  /* ====================================================================
   * Dienst 2 — Fiscaal advies
   * ==================================================================== */
  'fiscaal-advies': {
    slug: 'fiscaal-advies',
    h1: 'Fiscaal advies bij López & Mora is de integrale regie over uw belastingpositie in Spanje — voor particulieren, ondernemingen en internationale residenten.',
    subkop:
      'Van eenmalige aangifte tot meerjarige strategie. Onze adviseurs voeren één fiscaal dossier per cliënt en stemmen af met uw juridische, contabele en — waar van toepassing — buitenlandse adviseurs.',
    d2Body:
      'Fiscaal advies in Spanje raakt voor onze cliënten gemiddeld vier regelingen tegelijk: IRPF (inkomstenbelasting voor particulieren, residenten en non-residenten), vennootschapsbelasting voor ondernemingen, Modelo 720 voor vermogensaangifte van buitenlandse activa, en btw. López & Mora behandelt deze vier — plus erfbelasting, vermogensbelasting en lokale heffingen — als één samenhangend fiscaal dossier per cliënt.',
    d3Items: [
      {
        title: 'IRPF voor residenten en non-residenten.',
        body: 'Jaarlijkse inkomstenbelasting voor wie in Spanje woont én voor buitenlanders met Spaanse inkomsten of vastgoed.',
      },
      {
        title: 'Vennootschapsbelasting (Impuesto sobre Sociedades).',
        body: 'Aangifte, voorlopige aanslagen en strategie voor S.L., S.A. en coöperaties.',
      },
      {
        title: 'Modelo 720 — vermogensaangifte buitenlandse activa.',
        body: 'Verplichte aangifte voor Spaanse residenten met buitenlands vermogen boven vijftigduizend euro per categorie.',
      },
      {
        title: 'Btw (IVA) en intracommunautaire transacties.',
        body: 'Periodieke aangiften, registratie als VIES-operator, omgang met afwijkende tarieven en vrijstellingen.',
      },
      {
        title: 'Erfbelasting (Impuesto sobre Sucesiones y Donaciones).',
        body: 'Begeleiding bij erfenissen en schenkingen — vaak met internationale component voor onze residentencliëntèle.',
      },
      {
        title: 'Vermogensbelasting (Impuesto sobre el Patrimonio).',
        body: 'Voor vermogens vanaf de regionale drempel — Comunidad Valenciana hanteert eigen tarieven en vrijstellingen.',
      },
      {
        title: 'Plusvalía municipal en IBI.',
        body: 'Lokale gemeentelijke belastingen op vastgoedbezit en -overdracht.',
      },
      {
        title: 'Fiscale rulings en bezwaar.',
        body: 'Vooraanvragen bij de belastingdienst en vertegenwoordiging bij bezwaar- en beroepsprocedures.',
      },
    ],
    d4: [
      {
        eyebrow: 'Investeerder',
        body: 'Buitenlandse vastgoedinvesteerder die Spaanse huurinkomsten ontvangt en zijn IRPF non-resident moet aangeven. Vraagt om optimalisatie van aftrekbare kosten en afstemming met de fiscale aangifte in zijn thuisland.',
      },
      {
        eyebrow: 'Onderneming',
        body: 'Spaanse S.L. die haar vennootschapsbelasting, kwartaalbtw en jaarafsluiting onderbrengt bij één kantoor. Vraagt om continuïteit door het jaar heen, niet om losse aangiften.',
      },
      {
        eyebrow: 'Resident',
        body: 'Internationale resident in Spanje met Modelo 720-plichten, een buitenlands pensioen en mogelijk een Spaanse erfenis op komst. Vraagt om grondige kennis van het Spaanse systeem én de internationale context.',
      },
    ],
    d5: [
      { title: 'Intake.', body: 'Wij brengen uw fiscale positie in kaart — residentschap, inkomensbronnen, vermogen, plichten, deadlines.' },
      {
        title: 'Dossieropbouw.',
        body: 'Een meerjarig fiscaal dossier wordt opgesteld en jaarlijks bijgewerkt. Aangifte-deadlines worden door ons bewaakt.',
      },
      {
        title: 'Uitvoering.',
        body: 'Aangiften, verklaringen en registraties worden door ons opgesteld, ter goedkeuring voorgelegd, en ingediend.',
      },
      {
        title: 'Continuïteit.',
        body: 'Wij volgen wijzigingen in fiscale regelgeving die uw positie raken en informeren u proactief.',
      },
    ],
    d6: {
      title: 'Een Britse gepensioneerde regelt zijn fiscale positie na verhuizing naar Alicante.',
      body: 'Britse rentenier verhuist na pensionering naar de Costa Blanca en wordt fiscaal resident in Spanje. Wij stelden zijn eerste IRPF op — met aandacht voor het Brits-Spaanse belastingverdrag rond pensioeninkomsten —, regelden de Modelo 720-aangifte van zijn Britse beleggingsportefeuille en ISA’s, en voerden de vermogensbelasting uit voor het deel van zijn vermogen boven de Valenciaanse drempel. Doorlooptijd eerste jaar: zes weken vanaf intake tot ingediende aangiften.',
    },
    d7: [
      {
        question: 'Wanneer ben ik fiscaal resident in Spanje?',
        answer:
          'U bent fiscaal resident in Spanje wanneer u meer dan honderdtachtig drie dagen per kalenderjaar in Spanje verblijft, óf wanneer uw economische of belangencentrum in Spanje ligt, óf wanneer uw partner en minderjarige kinderen in Spanje wonen. Eén van deze drie volstaat. Residentschap leidt tot wereldwijde belastingplicht in Spanje — uw buitenlandse inkomsten en vermogen worden meegenomen, met verrekening volgens belastingverdragen.',
      },
      {
        question: 'Wat is Modelo 720 en wanneer moet ik aangifte doen?',
        answer:
          'Modelo 720 is een verplichte informatieve aangifte voor Spaanse residenten met buitenlandse activa boven vijftigduizend euro in een van drie categorieën: bankrekeningen, effecten en levensverzekeringen, of onroerend goed. De aangifte wordt vóór 31 maart gedaan over de stand per 31 december van het voorgaande jaar. Vanaf 2022 zijn de oude boetes voor te late aangifte beperkt door een uitspraak van het Europese Hof van Justitie, maar de aangifteplicht zelf blijft volledig van kracht.',
      },
      {
        question: 'Hoe werkt de IRPF-aangifte voor non-residenten met Spaans vastgoed?',
        answer:
          'Niet-residenten met onroerend goed in Spanje zijn aangifte plichtig via Modelo 210. Bij eigen gebruik geldt een fictief huurinkomen (één komma één procent of twee procent van de kadastrale waarde, afhankelijk van wanneer de waarde laatst is herzien) tegen vierentwintig procent (negentien procent voor EU/EER-residenten). Bij verhuur geldt de werkelijke huurinkomsten minus aftrekbare kosten — voor EU/EER-residenten geldt het netto-bedrag tegen negentien procent.',
      },
      {
        question: 'Welk vennootschapsbelastingtarief geldt voor mijn Spaanse S.L.?',
        answer:
          'Het algemene tarief bedraagt vijfentwintig procent. Nieuw opgerichte ondernemingen genieten gedurende de eerste twee jaren waarin zij winst maken een verlaagd tarief van vijftien procent. Voor coöperatieven, micro-ondernemingen en specifieke sectoren gelden afwijkende tarieven. Wij stellen de aangifte op via Modelo 200 en de voorlopige aanslagen via Modelo 202.',
      },
      {
        question: 'Hoe wordt erfbelasting berekend in Comunidad Valenciana?',
        answer:
          'Erfbelasting in Spanje wordt regionaal geheven en de Comunidad Valenciana hanteert eigen tarieven en vrijstellingen die afwijken van het nationale stelsel. Tussen ouders, kinderen en partner geldt momenteel een aanzienlijke vrijstelling (tot honderdduizend euro per erfgenaam) en een bonificatie tot negenennegentig procent over de resterende belasting onder voorwaarden. Voor verdere familie en derden gelden zwaardere tarieven. Internationale erfenissen — bijvoorbeeld een buitenlandse erflater met Spaanse erfgenamen — vereisen aparte beoordeling.',
      },
      {
        question: 'Kunt u afstemmen met mijn belastingadviseur in Nederland of Duitsland?',
        answer:
          'Ja. Voor onze internationale residenten en investeerders is afstemming met de adviseur in het thuisland routine. Wij vragen om volmacht en correspondentie-toestemming, en stemmen de fiscale routing van inkomsten, dividenden en vermogen af zodat dubbele belasting wordt voorkomen volgens het toepasselijke verdrag.',
      },
      {
        question: 'Hoe gaat u om met mijn Spaanse aangiftedeadlines?',
        answer:
          'Wij hanteren een interne fiscale agenda per cliënt, gebaseerd op uw situatie. Wij signaleren deadlines minimaal vier weken vóór datum, vragen u tijdig om aanvullende documenten, en bevestigen indiening per e-mail. Voor lopende ondernemingen volgen wij de kwartaal- en jaaragenda; voor particulieren minimaal de jaarlijkse IRPF-cyclus.',
      },
    ],
    d8: 'Geldig per 01.05.2026. Fiscale normgeving evolueert. Raadpleeg López & Mora voor uw actuele situatie.',
    d9: {
      heading: 'Bespreek uw fiscale vraagstuk in een eerste consult.',
      subkop:
        'Dertig minuten waarin wij uw fiscale positie en plichten in kaart brengen, en aangeven welk traject — eenmalige aangifte of meerjarige regie — bij u past.',
      whatsappMessage: 'Goedendag. Ik heb een vraag over fiscaal advies.',
    },
    d10: [
      { slug: 'boekhouding', lead: 'voor lopende registratie en jaarrekening van uw onderneming.' },
      { slug: 'juridisch-advies', lead: 'bij erfeniskwesties en contractuele structuur.' },
      { slug: 'bedrijfsoprichting', lead: 'als fiscale optimalisatie via een andere rechtsvorm gewenst is.' },
    ],
  },

  /* ====================================================================
   * Dienst 3 — Boekhouding
   * ==================================================================== */
  'boekhouding': {
    slug: 'boekhouding',
    h1: 'Boekhouding bij López & Mora is de doorlopende registratie van uw onderneming volgens het Spaanse Algemeen Boekhoudplan, met de aansluiting op internationale rapportagestandaarden waar gewenst.',
    subkop:
      'Voor S.L., S.A., coöperatieven en buitenlandse ondernemingen met een Spaanse vestiging die boekhouding, jaarrekening en periodieke aangiften willen onderbrengen bij één kantoor.',
    d2Body:
      'Boekhouding voor een Spaanse onderneming volgt het Plan General de Contabilidad (PGC) en kent vier vaste rapportagemomenten per jaar: kwartaalbtw, voorlopige vennootschapsbelasting, jaarrekening (binnen drie maanden na boekjaarafsluiting) en deponering bij het handelsregister (binnen één maand na vaststelling). López & Mora voert deze cyclus volledig uit — van dagelijkse registratie tot deponering — en stemt af met uw bestaande adviseur in het buitenland indien wenselijk.',
    d3Items: [
      { title: 'Dagelijkse boekhouding.', body: 'Verwerking van inkoop- en verkoopfacturen, banktransacties, kostendeclaraties en intercompany-boekingen.' },
      { title: 'Btw-aangiften.', body: 'Modelo 303 (kwartaal), Modelo 390 (jaar), Modelo 349 (intracommunautaire transacties) en Modelo 347 (jaaroverzicht binnenlandse transacties).' },
      { title: 'Loonadministratie-aansluiting.', body: 'Verwerking van loonjournalen — op basis van loonstroken die door de adviseur arbeidsrecht of door uw eigen administratie worden aangeleverd.' },
      { title: 'Tussentijdse afsluitingen.', body: 'Maand- en kwartaalrapportages voor management en buitenlandse moeders.' },
      { title: 'Jaarrekening volgens PGC.', body: 'Opstellen balans, winst-en-verliesrekening, kasstroomoverzicht en toelichting volgens Spaans Algemeen Boekhoudplan.' },
      { title: 'Bestuursverslag en deponering.', body: 'Begeleiding bij de algemene vergadering, opstelling bestuursverslag, deponering bij het Registro Mercantil.' },
      { title: 'Bankreconciliaties.', body: 'Periodieke afstemming van alle bankrekeningen en kasposities.' },
      { title: 'Aansluiting op internationale rapportage.', body: 'Conversie naar IFRS of Nederlands/Duits/Belgisch BW-formaat voor consolidatie bij buitenlandse moedervennootschap.' },
    ],
    d4: [
      { eyebrow: 'Onderneming', body: 'Spaanse S.L. die haar volledige boekhouding extern wil beleggen, inclusief kwartaalbtw en jaarrekening. Vraagt om continuïteit en proactieve deadlinebewaking.' },
      { eyebrow: 'Internationale dochter', body: 'Spaanse vestiging van een Nederlandse, Duitse of Belgische onderneming. Vraagt om Spaanse PGC-conformiteit én rapportage in het format dat de buitenlandse moeder hanteert.' },
      { eyebrow: 'Coöperatie', body: 'Coop.V met haar eigen boekhoudkundige bijzonderheden (FRC, FEP-fondsen, ledenrekeningen). Vraagt om kennis van het coöperatieve regime — een van onze historische specialismen.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Wij beoordelen uw huidige boekhouding, openstaande aangiften en deponeringsstatus.' },
      { title: 'Dossieropbouw.', body: 'Wij stellen het cliëntdossier op, koppelen uw bankrekeningen, en stemmen de rapportagecyclus af.' },
      { title: 'Uitvoering.', body: 'Maandelijkse verwerking, kwartaalaangiften en jaarafsluiting onder vaste regie.' },
      { title: 'Continuïteit.', body: 'Een vast aanspreekpunt per cliënt, met inhoudelijke afstemming bij wijzigingen in regelgeving of structuur.' },
    ],
    d6: {
      title: 'Een Nederlandse holding consolideert haar Spaanse dochter.',
      body: 'Nederlandse moedervennootschap heeft een Spaanse productiedochter en wil maandelijkse rapportage in Nederlands BW-format voor consolidatie, met behoud van Spaanse PGC-conformiteit voor lokale aangifte. Wij voeren de Spaanse boekhouding volledig uit, leveren maandelijks een conversielaag naar Nederlands BW-format met verschillenanalyse, en stemmen jaarlijks af met de Nederlandse accountant voor consolidatie. Doorlooptijd implementatie: zes weken; daarna doorlopend.',
    },
    d7: [
      {
        question: 'Welke deadlines gelden voor jaarrekening en deponering in Spanje?',
        answer:
          'De jaarrekening moet binnen drie maanden na boekjaarafsluiting worden opgesteld door het bestuur, binnen zes maanden worden goedgekeurd door de algemene vergadering, en binnen één maand na goedkeuring worden gedeponeerd bij het regionale handelsregister. Voor een boekjaar gelijk aan het kalenderjaar betekent dit: opstellen vóór 31 maart, goedkeuren vóór 30 juni, deponeren vóór 30 juli. Late deponering leidt tot blokkade van het handelsregister voor uw vennootschap.',
      },
      {
        question: 'Kan mijn buitenlandse moedervennootschap maandelijkse rapportage in haar eigen formaat ontvangen?',
        answer:
          'Ja. Wij voeren de boekhouding volgens Spaanse PGC en leveren parallel een conversielaag naar de gewenste rapportagestandaard — Nederlands BW, Duits HGB, Belgisch BAS of IFRS. De conversie wordt maandelijks of per kwartaal opgesteld, met expliciete verschillenanalyse waar Spaanse en buitenlandse normen afwijken.',
      },
      {
        question: 'Hoe werkt de btw-aangifte voor een Spaanse S.L. met intracommunautaire transacties?',
        answer:
          'Spaanse ondernemingen die goederen of diensten leveren binnen de EU registreren zich als VIES-operator. De aangiftecyclus omvat Modelo 303 (kwartaal-btw), Modelo 349 (intracommunautaire transacties — kwartaal of maand afhankelijk van volume) en Modelo 390 (jaaroverzicht). Wij voeren registratie en aangiften uit en signaleren bij ongebruikelijke transactiepatronen die om aandacht vragen.',
      },
      {
        question: 'Werkt u met digitale bankkoppelingen?',
        answer:
          'Ja. Wij koppelen via beveiligde API met de meeste Spaanse en internationale banken voor automatische import van banktransacties. Dat verlaagt fouten en versnelt de bankreconciliatie. Voor banken zonder API-koppeling werken wij met periodieke statement-imports.',
      },
      {
        question: 'Welke boekhoudsoftware gebruikt u?',
        answer:
          'Wij werken met professionele Spaanse boekhoudsoftware die het PGC en de officiële aangifteformats ondersteunt. Voor cliënten met specifieke wensen — bijvoorbeeld synchronisatie met SAP, Exact of een ander pakket bij de moedervennootschap — bouwen wij koppelingen op maat.',
      },
      {
        question: 'Wat als mijn vorige boekhouder achterstand heeft achtergelaten?',
        answer:
          'Wij beoordelen in de intake de actuele stand: openstaande aangiften, niet-verwerkte facturen, niet-gedeponeerde jaarrekeningen. Wij stellen een inhaalplan op met heldere kosten en doorlooptijd, en — waar nodig — een verzoek om uitstel of regularisatie bij de belastingdienst en het handelsregister.',
      },
    ],
    d8: 'Geldig per 01.05.2026. Boekhoudkundige en fiscale normgeving evolueert. Raadpleeg López & Mora voor uw actuele situatie.',
    d9: {
      heading: 'Bespreek uw boekhoudvraagstuk in een eerste consult.',
      subkop: 'Dertig minuten waarin wij uw huidige boekhouding, openstaande verplichtingen en gewenste rapportagecyclus in kaart brengen.',
      whatsappMessage: 'Goedendag. Ik heb een vraag over boekhouding voor mijn onderneming.',
    },
    d10: [
      { slug: 'fiscaal-advies', lead: 'voor optimalisatie van uw vennootschapsbelasting en btw-positie.' },
      { slug: 'arbeidsrecht', lead: 'voor loonadministratie en aansluiting met loonjournaal.' },
      { slug: 'bedrijfsoprichting', lead: 'bij wijziging van rechtsvorm of fusie.' },
    ],
  },

  /* ====================================================================
   * Dienst 4 — Arbeidsrecht
   * ==================================================================== */
  'arbeidsrecht': {
    slug: 'arbeidsrecht',
    h1: 'Arbeidsrecht bij López & Mora omvat de juridische en administratieve begeleiding van het volledige werkgever-werknemertraject — van contract tot afronding.',
    subkop:
      'Voor ondernemingen die hun eerste personeel aannemen, voor groeiende organisaties met complexe contractstructuur, en voor werkgevers die te maken krijgen met ontslag, conflict of inspectie.',
    d2Body:
      'Spaans arbeidsrecht is sterk gereguleerd: vaste contractvormen, dwingende cao-bepalingen per sector, strikte ontslagprocedures, en een actieve arbeidsinspectie. López & Mora stelt arbeidscontracten op binnen het toepasselijke cao-kader, voert de loonadministratie en sociale-zekerheidsaangiften, begeleidt ontslagdossiers, en vertegenwoordigt werkgevers bij geschillen en inspecties.',
    d3Items: [
      { title: 'Arbeidscontracten.', body: 'Vast, tijdelijk, deeltijd, formación, prácticas, fijos-discontinuos — opgesteld binnen de toepasselijke sector-cao.' },
      { title: 'Loonadministratie.', body: 'Maandelijkse loonstroken, sociale-zekerheidsaangiften (TC1/TC2), bedrijfsvoorheffing IRPF en jaarlijkse Modelo 190.' },
      { title: 'Cao-toepassing.', body: 'Identificatie van de juiste sectorcao en interpretatie van loonschalen, anciënniteit en bijzondere bepalingen.' },
      { title: 'Ontslag en beëindiging.', body: 'Disciplinair ontslag, objectief ontslag, collectief ontslag, beëindiging met wederzijds goedvinden.' },
      { title: 'Verlofdossiers.', body: 'Ouderschap, ziekte, arbeidsongeschiktheid, langdurige afwezigheid.' },
      { title: 'Vertegenwoordiging arbeidsinspectie.', body: 'Bijstand bij inspecties, beantwoording verzoeken, opvolging van waarschuwingen en boetes.' },
      { title: 'Geschillen en arbeidsrechtbank.', body: 'Vertegenwoordiging in conciliatie (SMAC) en bij de Juzgado de lo Social.' },
      { title: 'Internationale uitzending.', body: 'A1-formulieren, dubbele sociale zekerheid, uitzendregelingen voor werknemers tussen Spanje en het buitenland.' },
    ],
    d4: [
      { eyebrow: 'Onderneming in oprichting', body: 'Buitenlandse ondernemer die zijn eerste Spaanse arbeidscontracten opzet. Vraagt om begeleiding bij rechtsvormkeuze, looncomponenten en cao-toepassing.' },
      { eyebrow: 'Mkb in groei', body: 'Bestaande S.L. die schaalbaar wil worden in personeelsbeleid — gestandaardiseerde contracten, bonusstructuren, arbeidsreglement.' },
      { eyebrow: 'Werkgever met conflict', body: 'Onderneming die te maken krijgt met disciplinair ontslag, een claim van een werknemer of een inspectie-onderzoek. Vraagt om snelle, ervaren juridische ondersteuning.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Wij beoordelen uw personeelsbestand, bestaande contracten, cao-toepassing en eventuele lopende kwesties.' },
      { title: 'Dossieropbouw.', body: 'Wij stellen — waar nodig — nieuwe contractmodellen, een arbeidsreglement en een procedure voor verlof en ontslag op.' },
      { title: 'Uitvoering.', body: 'Loonadministratie, sociale-zekerheidsaangiften en juridische dossiers worden door ons gevoerd.' },
      { title: 'Continuïteit.', body: 'Vast aanspreekpunt per cliënt, met proactieve signalering bij wijzigingen in cao of arbeidsregelgeving.' },
    ],
    d6: {
      title: 'Een hospitality-onderneming structureert haar zomerseizoen-personeel.',
      body: 'Restaurantgroep met drie vestigingen aan de kust werkt met een combinatie van vaste en seizoenswerknemers. Wij beoordeelden het bestaande contractenbestand op cao-conformiteit, herzagen de seizoens- en deeltijdcontracten naar de juiste fijo-discontinuo-vorm, voerden de loonadministratie voor het laagseizoen, en begeleidden één lopend ontslagdossier tot succesvolle conciliatie bij de SMAC. Doorlooptijd implementatie: drie maanden; daarna doorlopend.',
    },
    d7: [
      {
        question: 'Welke contractvorm past bij mijn nieuwe werknemer?',
        answer:
          'Sinds de arbeidshervorming van 2022 is het Spaanse contractlandschap teruggebracht tot drie hoofdvormen: het onbepaalde-tijdcontract (de standaard), het tijdelijke contract (alleen toegestaan in twee gevallen — productieomstandigheden en vervanging) en het opleidingscontract. Voor seizoenwerk geldt de fijo-discontinuo-vorm — een onbepaalde-tijdcontract met cyclische activering. De juiste keuze hangt af van uw activiteit, uw cao en de aard van het werk.',
      },
      {
        question: 'Welke kosten komen er bovenop het brutoloon?',
        answer:
          'Werkgeverslasten in Spanje bedragen circa dertig tot tweeëndertig procent van het brutoloon, voornamelijk sociale-zekerheidsbijdragen. Daarnaast komen — afhankelijk van de cao — eventuele bonussen, dertiende en veertiende maand (pagas extras), en cao-vergoedingen. Bij begroting van de totale arbeidskosten rekenen wij in het eerste consult een betrouwbare schatting voor uw specifieke positie en sector.',
      },
      {
        question: 'Hoe werkt ontslag in Spanje?',
        answer:
          'Spaans arbeidsrecht kent drie ontslagvormen: disciplinair (bij ernstig wangedrag, zonder vergoeding), objectief (om bedrijfseconomische redenen, met twintig dagen loon per dienstjaar tot maximaal twaalf maanden), en — bij betwisting — onrechtmatig verklaard ontslag (drieëndertig dagen loon per dienstjaar, of herstel). De juiste route en de risico-inschatting bepalen wij in een specifiek dossier; goede voorbereiding van het ontslagdossier voorkomt vaak een onrechtmatigheidsoordeel.',
      },
      {
        question: 'Wat moet ik weten over de Spaanse cao voor mijn sector?',
        answer:
          'Vrijwel elke sector in Spanje valt onder een verplichte cao — convenio colectivo — die loonschalen, werktijden, vakantie, dertiende en veertiende maand, en bijzondere vergoedingen voorschrijft. Cao’s worden landelijk, regionaal of provinciaal afgesloten en gelden voor alle werkgevers in de sector, niet alleen voor leden van werkgeversverenigingen. Wij identificeren de toepasselijke cao en passen de loonschalen correct toe.',
      },
      {
        question: 'Wat als de arbeidsinspectie bij mij langskomt?',
        answer:
          'Bij een bezoek of brief van de Inspección de Trabajo gelden strikte termijnen voor reactie, vaak tussen tien en vijftien werkdagen. De inspecteur kan onaangekondigd verschijnen of schriftelijk informatie opvragen. Wij raden cliënten aan ons direct te informeren — wij beoordelen het verzoek, stellen het antwoord op, en — indien nodig — vertegenwoordigen u tijdens het inspectiebezoek.',
      },
      {
        question: 'Kunt u Nederlandse, Duitse of Engelse contracten opstellen?',
        answer:
          'Het arbeidscontract zelf moet in het Spaans worden opgesteld voor rechtsgeldigheid in Spanje. Wij leveren parallel een vertaling naar Nederlands, Duits of Engels — voor begrip van de werknemer of voor afstemming met de buitenlandse moedervennootschap. Bij conflict prevaleert de Spaanse versie.',
      },
    ],
    d8: 'Geldig per 01.05.2026. Arbeidsrecht en cao-bepalingen evolueren. Raadpleeg López & Mora voor uw actuele situatie.',
    d9: {
      heading: 'Bespreek uw arbeidsrechtelijke vraag in een eerste consult.',
      subkop: 'Dertig minuten waarin wij uw situatie — contractkeuze, ontslagdossier of inspectie — in kaart brengen en de eerstvolgende stap aangeven.',
      whatsappMessage: 'Goedendag. Ik heb een vraag over Spaans arbeidsrecht.',
    },
    d10: [
      { slug: 'boekhouding', lead: 'voor verwerking van loonjournaal en sociale lasten.' },
      { slug: 'arbo-prl', lead: 'voor de verplichte risicobeoordeling per werkplek.' },
      { slug: 'bedrijfsoprichting', lead: 'bij oprichting van uw eerste Spaanse vennootschap.' },
    ],
  },

  /* ====================================================================
   * Dienst 5 — Juridisch advies
   * ==================================================================== */
  'juridisch-advies': {
    slug: 'juridisch-advies',
    h1: 'Juridisch advies bij López & Mora is integrale begeleiding bij civielrechtelijke, contractuele en handelsrechtelijke vraagstukken — voor particulieren, ondernemingen en internationale residenten.',
    subkop:
      'Met bijzondere aandacht voor grensoverschrijdende dossiers waar Spaans recht en buitenlandse jurisdictie elkaar raken: erfenissen, koop-verkoop van vastgoed, handelscontracten en burgerlijke geschillen.',
    d2Body:
      'Juridische vraagstukken in een internationale context — een Spaanse erfenis voor een Nederlandse erfgenaam, een vastgoedaankoop met buitenlandse financiering, een handelscontract tussen een Spaanse S.L. en een Duitse leverancier — vragen om gelijktijdige kennis van Spaans recht én van het Europese kader van toepasselijk recht. López & Mora behandelt deze dossiers vanuit Spanje, met expliciete afstemming met buitenlandse adviseurs waar nodig.',
    d3Items: [
      { title: 'Contractenrecht.', body: 'Opstellen, beoordelen en onderhandelen van koop-verkoop, huur, dienstverlening, distributie, geheimhouding en samenwerking.' },
      { title: 'Vastgoedrecht.', body: 'Juridische due diligence bij aankoop, hypotheekconstructie, eigendomsoverdracht, mede-eigendom en huurgeschillen.' },
      { title: 'Erfrecht.', body: 'Spaanse en internationale erfenissen, testamenten, legitieme porties, schenkingen en erfrechtelijke clausules in koopaktes.' },
      { title: 'Familierecht.', body: 'Echtscheiding, huwelijksvermogensregime, internationale erkenning van akten en uitspraken.' },
      { title: 'Mercantielrecht.', body: 'Aandelenovereenkomsten, bestuurdersaansprakelijkheid, statutenwijzigingen, fusies en overnames van mkb-omvang.' },
      { title: 'Geschillenbeslechting.', body: 'Buitengerechtelijke onderhandeling, arbitrage en — waar nodig — civiele procedure.' },
      { title: 'Internationale jurisdictie.', body: 'Toepasselijk recht en bevoegde rechter in grensoverschrijdende dossiers volgens EU-verordeningen (Brussel I bis, Rome I, Rome IV).' },
    ],
    d4: [
      { eyebrow: 'Investeerder', body: 'Buitenlandse koper van Spaans vastgoed die juridische due diligence wenst vóór ondertekening. Vraagt om controle op eigendomstitel, lasten en gemeentelijke vergunningenstatus.' },
      { eyebrow: 'Onderneming', body: 'Spaanse S.L. die haar handelscontracten met buitenlandse leveranciers en afnemers professioneel wil structureren. Vraagt om standaardmodellen én onderhandeling van afwijkende dossiers.' },
      { eyebrow: 'Resident', body: 'Internationale resident die een Spaanse erfenis ontvangt of zijn testament aanpast aan zijn nieuwe verblijfssituatie. Vraagt om kennis van Spaans erfrecht én de werking van de Europese Erfrechtverordening.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Wij brengen uw juridische vraagstuk, eventuele tegenpartij en relevante deadlines in kaart.' },
      { title: 'Dossieropbouw.', body: 'Wij stellen een schriftelijk advies op of bouwen het dossier voor onderhandeling, contractsluiting of procedure.' },
      { title: 'Uitvoering.', body: 'Onderhandelingen, akten en procesvoering worden door ons gevoerd, in afstemming met u en — waar nodig — uw buitenlandse adviseur.' },
      { title: 'Continuïteit.', body: 'Voor cliënten met een lopende relatie blijven wij beschikbaar voor opvolging en signalering.' },
    ],
    d6: {
      title: 'Een Nederlandse erfgenaam regelt een Spaanse nalatenschap.',
      body: 'Erfgenaam in Utrecht ontvangt na overlijden van een familielid in Valencia een appartement, een Spaanse bankrekening en een fiscale verplichting. Wij beoordeelden het Spaanse testament op overeenstemming met de Europese Erfrechtverordening, voerden de erfenisaanvaarding bij de Spaanse notaris (met volmacht — de erfgenaam reisde niet), schreven het appartement op de erfgenaam over, en stemden af met onze fiscaal adviseur voor de erfbelastingaangifte. Doorlooptijd: tien weken.',
    },
    d7: [
      {
        question: 'Welk recht is van toepassing op mijn Spaanse vastgoedaankoop als ik in Nederland woon?',
        answer:
          'Op de eigendomsoverdracht van Spaans vastgoed is altijd Spaans recht van toepassing — onroerend goed wordt beheerst door het recht van het land waar het zich bevindt (lex rei sitae). Op de koopovereenkomst zelf kunnen partijen rechtskeuze maken volgens de Rome I-verordening, maar in de praktijk wordt vrijwel altijd Spaans recht gekozen omdat de notariële akte en inschrijving in het Spaanse Eigendomsregister Spaans-rechtelijk verlopen.',
      },
      {
        question: 'Wat is de Europese Erfrechtverordening en hoe raakt dit mij?',
        answer:
          'De Europese Erfrechtverordening (Verordening 650/2012) bepaalt dat op uw nalatenschap het recht van het land van uw laatste gewone verblijfplaats van toepassing is — tenzij u expliciet kiest voor het recht van uw nationaliteit. Voor een Nederlandse resident in Spanje betekent dit standaard Spaans erfrecht, met onder meer het systeem van de legítima (verplichte erfdeel voor afstammelingen). Een rechtskeuze voor Nederlands recht wordt opgenomen in een testament en is een veelvoorkomend onderdeel van onze juridische advisering aan internationale residenten.',
      },
      {
        question: 'Wat houdt due diligence bij vastgoedaankoop in?',
        answer:
          'Onze juridische due diligence omvat ten minste: controle op de eigendomstitel via een actueel uittreksel uit het Eigendomsregister, controle op hypotheken en andere lasten, beoordeling van de stedenbouwkundige status (vergunning, bouwjaar, eventuele afwijkingen), controle op gemeenschappelijke ladingen en lopende boetes, en — voor stedelijk vastgoed — bevestiging dat het pand bewoonbaar is verklaard. Voor vakantieverhuur controleren wij aanvullend op verhuurvergunningen.',
      },
      {
        question: 'Kan ik een Spaans testament opstellen als buitenlander?',
        answer:
          'Ja. Buitenlanders die in Spanje wonen — of die Spaanse activa bezitten — stellen vaak een Spaans testament op. Dit kan een notarieel testament zijn (de meest gebruikelijke vorm) of een holografisch testament (handgeschreven). Wij stellen het testament op met een rechtskeuze voor uw nationaliteit (indien gewenst) en zorgen voor inschrijving in het Spaanse testamentenregister.',
      },
      {
        question: 'Wat doet u als de tegenpartij niet wil meewerken aan een minnelijke oplossing?',
        answer:
          'Wij kiezen voor procedure alleen wanneer minnelijke oplossing niet haalbaar of niet in uw belang is. Als procedure noodzakelijk wordt, behandelen wij civiele zaken bij de gewone Juzgado de Primera Instancia van het bevoegde arrondissement; voor handelsrechtelijke geschillen is de Juzgado de lo Mercantil bevoegd. Voor internationaal-rechtelijke vraagstukken bepalen wij vooraf de bevoegde rechter volgens Brussel I bis.',
      },
      {
        question: 'Werkt u samen met advocaten in Nederland, Duitsland of het VK?',
        answer:
          'Voor grensoverschrijdende dossiers werken wij regelmatig samen met advocaten in het thuisland van de cliënt — voor een gecoördineerde aanpak rond fiscale, civielrechtelijke en familierechtelijke aspecten. Indien u nog geen adviseur heeft in uw thuisland, beschikken wij over een netwerk waaruit wij kunnen verwijzen.',
      },
    ],
    d8: 'Geldig per 01.05.2026. Civielrechtelijke en internationaal-rechtelijke kaders evolueren. Raadpleeg López & Mora voor uw actuele situatie.',
    d9: {
      heading: 'Bespreek uw juridische vraag in een eerste consult.',
      subkop: 'Dertig minuten waarin wij uw vraagstuk, partijen en deadlines in kaart brengen en de juridische route bepalen.',
      whatsappMessage: 'Goedendag. Ik heb een juridische vraag.',
    },
    d10: [
      { slug: 'fiscaal-advies', lead: 'bij erfenissen en vastgoedtransacties.' },
      { slug: 'vergunningen', lead: 'bij vastgoedaankoop voor zakelijk gebruik.' },
      { slug: 'bedrijfsoprichting', lead: 'bij overdracht van aandelen of statutenwijziging.' },
    ],
  },

  /* ====================================================================
   * Dienst 6 — Financieel advies
   * Belangrijke afbakening: GEEN beleggingsadvies/vermogensbeheer (CNMV).
   * ==================================================================== */
  'financieel-advies': {
    slug: 'financieel-advies',
    h1: 'Financieel advies bij López & Mora is de strategische ondersteuning bij financiële planning, levensvatbaarheid en investeringsstructuur voor ondernemingen en particulieren.',
    subkop:
      'Geen vermogensbeheer, geen makelaardij. Wel: cashflowmodellen, businessplannen, levensvatbaarheidsstudies, financieringsstructuren en de financiële kant van investerings- en groeibesluiten.',
    d2Body:
      'Wie een onderneming start, uitbreidt of overneemt heeft baat bij financieel advies dat verder gaat dan boekhouding. López & Mora stelt cashflowmodellen op, beoordeelt investeringsbeslissingen op terugverdientijd en risico, structureert financieringsbehoefte tussen eigen en vreemd vermogen, en levert businessplannen die voldoen aan eisen van banken en subsidieverstrekkers. Geen advies over individuele beleggingen of effecten — daarvoor is een aparte vergunning vereist die wij niet voeren.',
    d3Items: [
      { title: 'Cashflowanalyse en -prognose.', body: 'Maandelijkse en jaarlijkse cashflowmodellen, scenario-analyse en sensitiviteitsanalyse.' },
      { title: 'Businessplan.', body: 'Opstelling van businessplannen voor banken, investeerders, subsidieverstrekkers of interne besluitvorming.' },
      { title: 'Levensvatbaarheidsstudie.', body: 'Plan de viabilidad voor herstructurering, expansie of overname.' },
      { title: 'Financieringsstructuur.', body: 'Advies over verhouding tussen eigen vermogen, bankfinanciering, leverancierskrediet en alternatieve financiering.' },
      { title: 'Investeringsanalyse.', body: 'Terugverdientijd, netto contante waarde, interne rentevoet voor concrete investeringsbeslissingen.' },
      { title: 'Overname-analyse.', body: 'Financiële due diligence en waardering bij aan- of verkoop van mkb-omvang.' },
      { title: 'Periodieke financiële rapportage.', body: 'Maandelijkse of kwartaal-rapportage met KPI’s, afwijkingen en management-aandachtspunten.' },
    ],
    d4: [
      { eyebrow: 'Ondernemer in groei', body: 'S.L. die een tweede vestiging, een investering of een overname overweegt en een onderbouwde financiële beoordeling wenst.' },
      { eyebrow: 'Bestaande onderneming met financieringsbehoefte', body: 'Onderneming die een bankkrediet, ICO-lening of subsidie aanvraagt en een professioneel businessplan moet voorleggen.' },
      { eyebrow: 'Onderneming in herstructurering', body: 'Onderneming die een levensvatbaarheidsstudie nodig heeft voor heronderhandeling met crediteuren, schuldenherstructurering of strategische heroriëntatie.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Wij brengen uw financiële vraagstuk, doel en beoogde gebruik (interne besluitvorming, externe financier, subsidie) in kaart.' },
      { title: 'Dossieropbouw.', body: 'Wij verzamelen historische cijfers, marktcontext en aannames, en stellen het model of plan op.' },
      { title: 'Uitvoering.', body: 'Het document wordt met u doorgesproken, aangepast en — indien voor externe partij — formeel gepresenteerd.' },
      { title: 'Continuïteit.', body: 'Voor cliënten met doorlopende behoefte verzorgen wij periodieke financiële rapportage en strategische opvolging.' },
    ],
    d6: {
      title: 'Een mkb-onderneming financiert haar tweede vestiging via een ICO-lening.',
      body: 'Productie-S.L. wil haar capaciteit verdubbelen met een tweede vestiging. Wij stelden de cashflowprognose op voor de eerste vijf jaar van de nieuwe vestiging, beoordeelden de optimale verhouding tussen eigen inbreng en bankfinanciering, schreven het businessplan voor de aanvraag van een ICO-lening (Spaanse staatsgegarandeerde mkb-financiering), en begeleidden de presentatie bij de financierende bank. Doorlooptijd: vier weken.',
    },
    d7: [
      {
        question: 'Geeft u beleggingsadvies of vermogensbeheer?',
        answer:
          'Nee. Beleggingsadvies — concrete aankoopadvies voor effecten, fondsen of cryptoactiva — vereist een vergunning van de Spaanse autoriteit voor financiële markten (CNMV) die wij niet voeren. Onze financiële advisering richt zich op de financiële huishouding van ondernemingen en de financiële kant van zakelijke beslissingen, niet op persoonlijke beleggingsportefeuilles.',
      },
      {
        question: 'Wat is een levensvatbaarheidsstudie en wanneer is die nodig?',
        answer:
          'Een levensvatbaarheidsstudie — plan de viabilidad — is een onderbouwd financieel plan dat aantoont dat een onderneming op middellange termijn rendabel kan zijn onder bepaalde aannames. Banken vragen erom bij herstructurering van krediet, subsidieverstrekkers vragen erom bij meerjarige steun, en bij faillissementsprocedures (concurso) is hij vrijwel altijd vereist als basis voor een herstructureringsplan.',
      },
      {
        question: 'Werkt u met Spaanse banken voor financieringsdossiers?',
        answer:
          'Wij stellen het financieringsdossier op en begeleiden u bij de presentatie. De keuze van bank — en de uiteindelijke financieringsbeslissing — blijft bij u. Wij hebben werkrelaties met de grote Spaanse banken (Santander, BBVA, CaixaBank, Sabadell) en de coöperatieve banken (Cajamar, Caja Rural) zonder exclusieve binding aan één partij.',
      },
      {
        question: 'Hoe gedetailleerd is uw cashflowmodel?',
        answer:
          'Voor een mkb-onderneming bouwen wij standaard een dertien-perioden cashflowmodel (twaalf maanden plus een totaal), met operationele cashflow, investeringskasstroom en financieringskasstroom afzonderlijk. Voor meerjarige plannen werken wij met jaartabellen plus kwartaaldetail voor het eerste jaar. Aannames worden expliciet gedocumenteerd zodat u en eventuele financiers ze kunnen toetsen.',
      },
      {
        question: 'Wat kost financieel advies?',
        answer:
          'Wij werken op basis van een vaste fee per traject — afhankelijk van complexiteit en doorlooptijd. Voor een standaard businessplan-traject (vier tot zes weken) ligt de fee in een vooraf afgesproken bereik dat wij in de intake bevestigen. Wij werken niet op basis van succes-fees of provisie — onze beloning komt van u, niet van een derde partij.',
      },
    ],
    d8: 'Geldig per 01.05.2026. Wij verstrekken geen beleggingsadvies of vermogensbeheer waarvoor een CNMV-vergunning is vereist.',
    d9: {
      heading: 'Bespreek uw financiële vraagstuk in een eerste consult.',
      subkop: 'Dertig minuten waarin wij uw vraag, beoogde gebruik en mogelijke aanpak bespreken — en aangeven of een financieel adviestraject de juiste route is.',
      whatsappMessage: 'Goedendag. Ik heb een vraag over financieel advies voor mijn onderneming.',
    },
    d10: [
      { slug: 'boekhouding', lead: 'voor de cijfermatige basis onder elk financieel plan.' },
      { slug: 'subsidies', lead: 'voor financieringsroutes via regionale en nationale steunregelingen.' },
      { slug: 'fiscaal-advies', lead: 'voor de fiscale impact van investerings- en financieringsbeslissingen.' },
    ],
  },

  /* ====================================================================
   * Dienst 7 — Coöperaties
   * ==================================================================== */
  'cooperaties': {
    slug: 'cooperaties',
    h1: 'Advies aan coöperaties is een van onze historische specialismen — López & Mora is sinds oprichting in 2000 zelf een Cooperativa Valenciana en behandelt de juridische, fiscale en governance-vraagstukken die bij dit regime horen.',
    subkop:
      'Voor werknemerscoöperaties, agrarische coöperaties, transportcoöperaties en woonbouwcoöperaties die hun coöperatieve identiteit serieus nemen — niet als juridische verpakking maar als organisatievorm.',
    d2Body:
      'Coöperaties in Comunidad Valenciana vallen onder de regionale Wet 11/1985 op de Valenciaanse coöperaties en kennen een eigen fiscaal regime: gedeeltelijk vrijgestelde coöperaties (vijftien procent vennootschapsbelasting op het coöperatieve resultaat) en specifiek beschermde coöperaties (twintig procent verlaging op het verschuldigde bedrag). López & Mora is sinds 2000 zelf geregistreerd als Cooperativa Valenciana en kent dit regime van binnenuit.',
    d3Items: [
      { title: 'Oprichting Cooperativa Valenciana.', body: 'Statutair model, ledenovereenkomst, kapitaalinbreng, registratie bij het Registro de Cooperativas de la Comunidad Valenciana.' },
      { title: 'Fiscaal regime.', body: 'Toepassing van het verlaagde vennootschapsbelastingtarief, FEP (Fondo de Educación y Promoción), FRO (Fondo de Reserva Obligatorio) en bijbehorende boekhoudkundige verwerking.' },
      { title: 'Governance en algemene vergadering.', body: 'Begeleiding bij ledenvergaderingen, statutenwijzigingen, bestuurssamenstelling en interne reglementen.' },
      { title: 'Ledenadministratie.', body: 'Toetreding en uittreding van leden, kapitaalrekeningen en uitkering van coöperatief resultaat.' },
      { title: 'Specifieke subsidies.', body: 'Identificatie en aanvraag van Valenciaanse en nationale subsidies die specifiek voor coöperaties beschikbaar zijn.' },
      { title: 'Transformatie en fusie.', body: 'Begeleiding bij omzetting van S.L. naar coöperatie, fusie tussen coöperaties of transformatie naar S.L.' },
      { title: 'Sectorale begeleiding.', body: 'Specifieke kennis voor werknemers-, agrarische, transport- en woonbouwcoöperaties.' },
    ],
    d4: [
      { eyebrow: 'Werknemerscoöperatie in oprichting', body: 'Groep professionals die samen een werknemerscoöperatie wenst op te richten — vraagt om begeleiding bij statutair model, kapitaalstructuur en de werknemersovereenkomst.' },
      { eyebrow: 'Bestaande coöperatie', body: 'Cooperativa Valenciana met behoefte aan doorlopende juridische en fiscale begeleiding, governance-advies en ondersteuning bij algemene vergaderingen.' },
      { eyebrow: 'Onderneming die transformeert', body: 'S.L. die de overstap naar coöperatie overweegt, of coöperatie die juist naar S.L. transformeert. Vraagt om grondige beoordeling van fiscale en governance-gevolgen.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Wij brengen uw coöperatieve vraagstuk in kaart — type coöperatie, ledenstructuur, fiscale positie.' },
      { title: 'Dossieropbouw.', body: 'Wij stellen statuten, fiscaal advies of het transformatieplan op en stemmen af met de ledenraad of het bestuur.' },
      { title: 'Uitvoering.', body: 'Notariële akten, registraties, fiscale aangiften en governance-documenten worden door ons uitgevoerd.' },
      { title: 'Continuïteit.', body: 'Vast aanspreekpunt per coöperatie, met jaarlijkse begeleiding bij algemene vergadering en jaarafsluiting.' },
    ],
    d6: {
      title: 'Een werknemerscoöperatie wordt opgericht door zes professionals.',
      body: 'Zes architecten besluiten hun samenwerking te formaliseren als werknemerscoöperatie. Wij stelden de statuten op volgens de Valenciaanse coöperatiewet, regelden de NIE-aanvragen voor de twee buitenlandse leden, voerden de notariële akte uit, schreven het interne reglement voor besluitvorming en winstverdeling, en begeleidden de aanvraag van de Valenciaanse oprichtingssubsidie voor coöperaties. Doorlooptijd: acht weken.',
    },
    d7: [
      {
        question: 'Wat is het verschil tussen een coöperatie en een S.L.?',
        answer:
          'Een coöperatie is geen kapitaalvennootschap maar een ledenvereniging met economisch oogmerk. Stemrecht is in beginsel gelijk per lid (één lid, één stem) — onafhankelijk van kapitaalinbreng. Het resultaat wordt verdeeld op basis van activiteit met de coöperatie, niet op basis van kapitaalbezit. Het fiscale regime is gunstiger maar kent specifieke vereisten: minimale storting in het FRO en het FEP, beperkingen op uittreding van leden, en strengere governance-regels.',
      },
      {
        question: 'Welke fiscale voordelen biedt het coöperatieve regime?',
        answer:
          'Gedeeltelijk vrijgestelde coöperaties betalen vijftien procent vennootschapsbelasting op het coöperatieve resultaat (in plaats van het reguliere vijfentwintig procent), en het algemene tarief op niet-coöperatief resultaat. Specifiek beschermde coöperaties — bepaalde werknemers-, agrarische en kleine coöperaties — krijgen daarbovenop een vermindering van twintig procent op de verschuldigde belasting. Dit regime vraagt om correcte boekhoudkundige scheiding tussen coöperatief en niet-coöperatief resultaat.',
      },
      {
        question: 'Hoe werkt het FRO en het FEP?',
        answer:
          'Het Fondo de Reserva Obligatorio (FRO) is een verplichte reserve waarvan jaarlijks ten minste twintig procent van het coöperatieve resultaat moet worden voorzien. Het Fondo de Educación y Promoción (FEP) is een verplichte voorziening voor opleiding van leden en bevordering van het coöperatieve gedachtegoed — minimaal vijf procent van het coöperatieve resultaat. Beide fondsen zijn niet uitkeerbaar aan leden en versterken de duurzaamheid van de coöperatie.',
      },
      {
        question: 'Kan een buitenlander lid worden van een Cooperativa Valenciana?',
        answer:
          'Ja. Buitenlandse natuurlijke personen kunnen lid worden van een Valenciaanse coöperatie mits zij beschikken over een NIE. Voor werknemerscoöperaties geldt aanvullend dat het lid arbeidsrechtelijk toegestaan moet zijn in Spanje te werken — voor EU-burgers automatisch, voor niet-EU-burgers afhankelijk van verblijfsvergunning.',
      },
      {
        question: 'Wat zijn de minimumvereisten voor een Valenciaanse werknemerscoöperatie?',
        answer:
          'Minimaal drie leden — die als werknemers-leden in de coöperatie werkzaam zijn — en een minimumkapitaal volgens statuten (er is geen wettelijk minimum, maar de praktijk hanteert tweeduizend vijfhonderd tot drieduizend euro). De statuten moeten voldoen aan de Valenciaanse coöperatiewet, en de coöperatie moet worden ingeschreven in het Registro de Cooperativas de la Comunidad Valenciana.',
      },
    ],
    d8: 'Geldig per 01.05.2026. Coöperatieve regelgeving in Comunidad Valenciana evolueert. Raadpleeg López & Mora voor uw actuele situatie.',
    d9: {
      heading: 'Bespreek uw coöperatieve vraagstuk in een eerste consult.',
      subkop: 'Dertig minuten waarin wij uw situatie — oprichting, governance of transformatie — in kaart brengen, vanuit ons eigen specialisme als Cooperativa Valenciana sinds 2000.',
      whatsappMessage: 'Goedendag. Ik heb een vraag over coöperaties.',
    },
    d10: [
      { slug: 'bedrijfsoprichting', lead: 'bij transformatie tussen coöperatie en S.L.' },
      { slug: 'subsidies', lead: 'voor coöperatiespecifieke regelingen.' },
      { slug: 'boekhouding', lead: 'voor coöperatieve resultaatverdeling en FRO/FEP-verwerking.' },
    ],
  },

  /* ====================================================================
   * Dienst 8 — Subsidies
   * ==================================================================== */
  'subsidies': {
    slug: 'subsidies',
    h1: 'Subsidiebegeleiding bij López & Mora is de volledige cyclus van identificatie, aanvraag en verantwoording — voor regionale, nationale en Europese steunregelingen voor uw onderneming.',
    subkop:
      'Wij begeleiden subsidies waar wij echt waarde toevoegen: regelingen waar de aanvraag een onderbouwd dossier vereist, niet de eenvoudige automatische bonificaties.',
    d2Body:
      'Subsidiebegeleiding loont voor regelingen waar het verschil tussen toegekend en afgewezen ligt in de kwaliteit van het aanvraagdossier. Wij identificeren regelingen die bij uw onderneming passen — Valenciaanse IVACE-regelingen, nationale ICEX- en Red.es-regelingen, en Europese regelingen onder NextGenerationEU — stellen het aanvraagdossier op, dienen in, en begeleiden de jaarlijkse verantwoording.',
    d3Items: [
      { title: 'Identificatie en monitoring.', body: 'Periodieke screening van regionale, nationale en Europese regelingen op aansluiting bij uw activiteit.' },
      { title: 'Aanvraagdossier.', body: 'Opstelling van het volledige dossier — bedrijfsbeschrijving, projectplan, begroting, technische bijlagen.' },
      { title: 'Indiening.', body: 'Indiening via de officiële platforms van de subsidieverstrekker, met monitoring tot bevestiging.' },
      { title: 'Verantwoording.', body: 'Jaarlijkse verantwoording van de besteding, inclusief gewaarmerkte facturen, betalingsbewijzen en voortgangsrapportage.' },
      { title: 'Plan de Recuperación.', body: 'Specifieke begeleiding bij regelingen onder Plan de Recuperación, Transformación y Resiliencia (NextGenerationEU).' },
      { title: 'IVACE en regionale regelingen.', body: 'Begeleiding bij Valenciaanse regelingen voor digitalisering, internationalisering, energietransitie en innovatie.' },
      { title: 'Coöperatie-specifieke subsidies.', body: 'Aansluiting met onze Coöperaties-dienst voor regelingen die specifiek voor coöperatieve vennootschappen beschikbaar zijn.' },
    ],
    d4: [
      { eyebrow: 'Mkb-onderneming met groeiplannen', body: 'Onderneming die digitaliseert, internationaliseert of investeert in energietransitie en zoekt naar bijpassende regelingen.' },
      { eyebrow: 'Cooperativa met sectorspecifieke regelingen', body: 'Coöperatie die de specifieke Valenciaanse en nationale regelingen voor coöperaties wil benutten.' },
      { eyebrow: 'Onderneming met ontvangen subsidie', body: 'Onderneming die al een subsidie heeft toegekend gekregen en de verantwoording professioneel wil voeren — vaak essentieel om terugvordering te voorkomen.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Wij brengen uw onderneming, plannen en investeringsbehoefte in kaart en screenen op passende regelingen.' },
      { title: 'Dossieropbouw.', body: 'Wij stellen het aanvraagdossier op, met onderbouwing en — indien vereist — een meerjarig businessplan.' },
      { title: 'Uitvoering.', body: 'Wij dienen in, monitoren de procedure en verzorgen de jaarlijkse verantwoording.' },
      { title: 'Continuïteit.', body: 'Doorlopende monitoring van nieuwe regelingen die voor uw onderneming relevant kunnen worden.' },
    ],
    d6: {
      title: 'Een agrarische coöperatie subsidieert haar irrigatiemodernisering.',
      body: 'Citruscoöperatie in Ribera Alta investeert in modernisering van haar druppelirrigatie. Wij identificeerden de Valenciaanse regeling voor agrarische digitalisering plus een nationale regeling onder Plan de Recuperación, stelden beide aanvraagdossiers op met technisch en financieel projectplan, dienden in, en begeleidden de gefaseerde verantwoording over twee boekjaren. Toegekend bedrag dekt veertig procent van de investering.',
    },
    d7: [
      {
        question: 'Welke subsidies zijn beschikbaar voor mkb in Comunidad Valenciana?',
        answer:
          'Voor mkb in Valencia zijn de belangrijkste regionale verstrekkers IVACE (Institut Valencià de Competitivitat Empresarial) voor digitalisering, internationalisering en innovatie, en de Conselleria d’Agricultura voor agrarische sectoren. Op nationaal niveau zijn ENISA, ICO en Red.es relevant voor verschillende doelgroepen, en op Europees niveau de regelingen onder NextGenerationEU. De passende regeling hangt sterk af van uw sector, omvang en investeringsdoel.',
      },
      {
        question: 'Werkt u op basis van succes-fee?',
        answer:
          'Wij werken niet op basis van succes-fee. Onze beloning bestaat uit een vaste fee voor de aanvraag plus — indien gewenst — een aparte fee voor de jaarlijkse verantwoording. Reden: succes-fees prikkelen tot het indienen van zwakke aanvragen omdat de adviseur niets verliest bij afwijzing. Wij dienen alleen in als wij geloven in de kans van slagen.',
      },
      {
        question: 'Hoe lang duurt een subsidieaanvraag?',
        answer:
          'Vanaf intake tot indiening duurt een doorsnee aanvraag drie tot zes weken — afhankelijk van complexiteit en beschikbaarheid van bedrijfsdocumenten. Vanaf indiening tot toekenning varieert sterk per regeling: IVACE-regelingen kennen vaak een doorlooptijd van drie tot zes maanden, NextGenerationEU-regelingen kunnen langer duren. Voor regelingen met "open vensters" geldt vaak: wie eerst indient, wordt eerst beoordeeld.',
      },
      {
        question: 'Wat als de subsidie wordt toegekend maar verkeerd verantwoord?',
        answer:
          'Onjuiste verantwoording is de meest voorkomende reden voor terugvordering. De subsidieverstrekker kan tot vier jaar terugvorderen — inclusief rente en boete — bij ontbrekende facturen, niet-toegestane bestedingen of niet-bewezen voortgang. Wij raden cliënten met toegekende subsidies aan ons in te schakelen voor de jaarlijkse verantwoording, ook als de aanvraag door iemand anders is gedaan.',
      },
      {
        question: 'Werkt u samen met technische adviseurs voor specifieke regelingen?',
        answer:
          'Voor sterk technische regelingen — energietransitie, technologische R&D, agro-innovatie — werken wij samen met externe technische experts die het inhoudelijke projectplan onderbouwen. Wij voeren de coördinatie en zorgen dat het volledige dossier juridisch, fiscaal en administratief sluit.',
      },
    ],
    d8: 'Geldig per 01.05.2026. Subsidieregelingen wijzigen frequent. Raadpleeg López & Mora voor actueel beschikbare regelingen.',
    d9: {
      heading: 'Bespreek uw subsidievraagstuk in een eerste consult.',
      subkop: 'Dertig minuten waarin wij uw onderneming, investeringsplannen en mogelijke regelingen in kaart brengen — en aangeven of een aanvraag realistisch is.',
      whatsappMessage: 'Goedendag. Ik heb een vraag over subsidies en steunregelingen.',
    },
    d10: [
      { slug: 'financieel-advies', lead: 'voor het businessplan onder de subsidieaanvraag.' },
      { slug: 'cooperaties', lead: 'voor coöperatie-specifieke regelingen.' },
      { slug: 'boekhouding', lead: 'voor de boekhoudkundige scheiding van subsidiekosten en de verantwoording.' },
    ],
  },

  /* ====================================================================
   * Dienst 9 — Arbo (PRL)
   * ==================================================================== */
  'arbo-prl': {
    slug: 'arbo-prl',
    h1: 'Arbo bij López & Mora is de volledige naleving van de Spaanse Wet 31/1995 op de Preventie van Arbeidsrisico’s — voor mkb en autónomos die hun verplichtingen serieus willen invullen.',
    subkop:
      'Risicobeoordeling per werkplek, preventieplan, verplichte opleiding, periodieke audits en bijstand bij arbeidsongevallen of inspectie. Geen papieren naleving — wel werkbare invulling.',
    d2Body:
      'Elke werkgever in Spanje is verplicht een preventieve organisatie te hebben — eigen interne dienst, externe gespecialiseerde dienst, of een combinatie. López & Mora werkt voor cliënten die kiezen voor de externe-dienst-route en voert risicobeoordeling, preventieplan, verplichte werknemersopleiding, periodieke audit en — indien nodig — bijstand bij ongeval of inspectie.',
    d3Items: [
      { title: 'Risicobeoordeling.', body: 'Evaluación de riesgos per werkplek en functie volgens de geldende methodologie.' },
      { title: 'Preventieplan.', body: 'Opstelling van het verplichte preventieplan met preventieve maatregelen, verantwoordelijkheden en termijnen.' },
      { title: 'Werknemersopleiding.', body: 'Verplichte basisopleiding voor alle werknemers en functiespecifieke opleiding waar vereist.' },
      { title: 'Medische keuringen.', body: 'Coördinatie van de wettelijk verplichte initiële en periodieke medische keuringen via een erkende preventieve dienst.' },
      { title: 'Periodieke audit.', body: 'Driejaarlijkse audit van het preventiesysteem voor ondernemingen met meer dan vijftig werknemers.' },
      { title: 'Coördinatie aannemers.', body: 'Coordinación de actividades empresariales bij gezamenlijk werken op locatie met andere ondernemingen.' },
      { title: 'Bijstand bij ongeval.', body: 'Begeleiding bij arbeidsongevallen — meldingsplicht, dossier, communicatie met sociale zekerheid.' },
      { title: 'Inspectiebegeleiding.', body: 'Bijstand bij bezoek of verzoek van de Inspección de Trabajo op arbo-aspecten.' },
    ],
    d4: [
      { eyebrow: 'Mkb met eerste personeel', body: 'Onderneming die haar eerste werknemers in dienst neemt en de arbo-verplichtingen vanaf dag één goed wil regelen.' },
      { eyebrow: 'Onderneming met fysieke risico’s', body: 'Productie, hospitality, bouw, transport, agricultuur — sectoren waar de arbo-eisen substantieel zijn en de risico’s reëel.' },
      { eyebrow: 'Onderneming na incident of inspectie', body: 'Onderneming die een tekortkoming heeft bij inspectie of een ongeval heeft gehad en haar arbo-organisatie moet versterken.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Wij beoordelen uw activiteit, locaties, personeelsbestand en huidige arbo-organisatie.' },
      { title: 'Dossieropbouw.', body: 'Risicobeoordeling per werkplek, opstelling preventieplan en planning van opleiding en keuringen.' },
      { title: 'Uitvoering.', body: 'Implementatie van maatregelen, opleiding van werknemers en periodieke evaluaties.' },
      { title: 'Continuïteit.', body: 'Vast aanspreekpunt, jaarlijkse herziening en proactieve signalering bij wijziging van werkplek of regelgeving.' },
    ],
    d6: {
      title: 'Een hospitality-keten implementeert arbo over drie vestigingen.',
      body: 'Restaurantgroep met drie keukens en circa twintig werknemers per locatie. Wij voerden de risicobeoordeling per keuken uit (snij-, brand-, til- en chemische risico’s), stelden het preventieplan op met concrete maatregelen, organiseerden de basisopleiding voor alle werknemers en de specifieke opleiding voor keukenchefs, en richtten de jaarlijkse herzieningscyclus in. Doorlooptijd implementatie: zes weken; daarna doorlopend.',
    },
    d7: [
      {
        question: 'Welke verplichtingen heb ik als werkgever rond arbo?',
        answer:
          'Iedere werkgever in Spanje moet beschikken over een preventieve organisatie, een actuele risicobeoordeling per werkplek en functie, een schriftelijk preventieplan, opleiding van werknemers, en — voor de meeste sectoren — wettelijk verplichte medische keuringen. Bij meer dan vijftig werknemers geldt aanvullend de driejaarlijkse audit. Niet-naleving leidt tot bestuurlijke boetes — variërend van enkele honderden tot meer dan veertigduizend euro per overtreding — en kan bij arbeidsongeval leiden tot strafrechtelijke aansprakelijkheid.',
      },
      {
        question: 'Hoe vaak moet de risicobeoordeling worden herzien?',
        answer:
          'Periodiek — wij hanteren een jaarlijkse herzieningscyclus — én bij elke wijziging die het risicoprofiel raakt: nieuwe werkplek, nieuwe machine, nieuwe procedure, ongeval of bijna-ongeval. Ook bij invoering van nieuwe persoonsgroepen (zwangere medewerkers, jonge werknemers) is herziening verplicht.',
      },
      {
        question: 'Geldt arbo ook voor mij als autónomo zonder personeel?',
        answer:
          'Voor de zelfstandige zonder personeel geldt geen volledige arbo-verplichting, maar wel de eigen verantwoordelijkheid voor veilig werken en — bij gezamenlijke werkzaamheden met andere ondernemingen — coördinatieverplichtingen. Voor autónomos económicamente dependientes en TRADE-werkenden gelden aanvullende eisen.',
      },
      {
        question: 'Wie kan de arbo-organisatie voeren?',
        answer:
          'Vier wettelijke routes: eigen werknemer met arbo-bevoegdheid, eigen interne preventieve dienst, externe gespecialiseerde dienst, of de werkgever zelf bij ondernemingen tot tien werknemers met laag risico (zogenoemde asunción personal). Voor ondernemingen tot vijfentwintig werknemers met één vestiging geldt vereenvoudiging. Wij begeleiden voornamelijk de externe-dienst-route — de meest voorkomende keuze in het mkb.',
      },
      {
        question: 'Wat moet ik doen bij een arbeidsongeval?',
        answer:
          'Direct medische zorg verlenen of organiseren. Vervolgens: melden bij de Mutua Colaboradora (de partij die de arbeidsongevallen-verzekering verzorgt) binnen vijf werkdagen, melden aan de arbeidsinspectie indien ernstig (binnen vierentwintig uur), en het ongeval registreren in het arbo-dossier. Wij begeleiden cliënten in deze stappen en — bij ernstige ongevallen — bij het mogelijke daaropvolgende inspectie-onderzoek.',
      },
    ],
    d8: 'Geldig per 01.05.2026. Arbo-regelgeving evolueert. Raadpleeg López & Mora voor uw actuele situatie.',
    d9: {
      heading: 'Bespreek uw arbo-situatie in een eerste consult.',
      subkop: 'Dertig minuten waarin wij uw activiteit, personeelsbestand en huidige arbo-organisatie in kaart brengen.',
      whatsappMessage: 'Goedendag. Ik heb een vraag over arbo (PRL) voor mijn onderneming.',
    },
    d10: [
      { slug: 'arbeidsrecht', lead: 'voor de afstemming met arbeidsovereenkomst en arbeidsreglement.' },
      { slug: 'vergunningen', lead: 'voor de openingsvergunning van de werkplek.' },
      { slug: 'boekhouding', lead: 'voor de verwerking van arbo-kosten en sociale lasten.' },
    ],
  },

  /* ====================================================================
   * Dienst 10 — Gegevensbescherming
   * ==================================================================== */
  'gegevensbescherming': {
    slug: 'gegevensbescherming',
    h1: 'Gegevensbescherming bij López & Mora is praktische implementatie van de Algemene Verordening Gegevensbescherming en de Spaanse uitvoeringswet — voor ondernemingen die hun verplichtingen willen invullen, niet alleen documenteren.',
    subkop:
      'Wij voeren externe DPO-rollen, leveren implementatietrajecten voor mkb, doen audits en juridische beoordelingen, en begeleiden u bij datalekken of inspectie van de Spaanse autoriteit voor gegevensbescherming.',
    d2Body:
      'Gegevensbescherming voor een Spaanse onderneming valt onder de Europese Algemene Verordening Gegevensbescherming (AVG/RGPD) en de Spaanse uitvoeringswet LOPDGDD. Beide vragen om een verwerkingsregister, technische en organisatorische maatregelen, contracten met verwerkers, een privacybeleid en — afhankelijk van risicoprofiel — een Data Protection Officer en een Data Protection Impact Assessment. López & Mora implementeert dit traject volledig en blijft beschikbaar als externe DPO.',
    d3Items: [
      { title: 'Implementatie RGPD/LOPDGDD.', body: 'Volledig traject — verwerkingsregister, juridische grondslag-analyse, retentiebeleid, betrokkenenrechten-procedure.' },
      { title: 'Externe DPO-rol.', body: 'Wettelijk verplichte Data Protection Officer voor sectoren waar dat vereist is — gezondheidszorg, financiële sector, overheid en grootschalige verwerking.' },
      { title: 'Verwerkersovereenkomsten.', body: 'Opstelling, beoordeling en onderhandeling van verwerkersovereenkomsten met IT-leveranciers, marketing-platforms en andere subverwerkers.' },
      { title: 'Privacybeleid en cookieverklaring.', body: 'Opstelling van publieke privacybeleid, cookieverklaring en interne privacyrichtlijn.' },
      { title: 'Data Protection Impact Assessment (DPIA).', body: 'Risicobeoordeling voor verwerkingen met hoog risico — zoals video-toezicht, biometrische gegevens of grootschalige profilering.' },
      { title: 'Datalek-procedure.', body: 'Opstelling van interne meldprocedure en — bij optreden — begeleiding bij melding aan de Spaanse autoriteit AEPD binnen tweeënzeventig uur.' },
      { title: 'Werknemersopleiding.', body: 'Verplichte opleiding van personeel dat met persoonsgegevens omgaat.' },
      { title: 'Inspectiebegeleiding.', body: 'Bijstand bij inspectie of informatieverzoek van de AEPD.' },
    ],
    d4: [
      { eyebrow: 'Mkb met klantgegevens', body: 'Onderneming met een klantenbestand, een online platform of een marketing-database — die haar verwerkingen wil documenteren en juridisch sluitend maken.' },
      { eyebrow: 'Onderneming met DPO-plicht', body: 'Onderneming in een sector waar een DPO wettelijk verplicht is, of die er bewust voor kiest een externe DPO aan te stellen voor onafhankelijkheid.' },
      { eyebrow: 'Onderneming na incident', body: 'Onderneming die te maken krijgt met een datalek, een klacht van een betrokkene of een onderzoek van de AEPD.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Wij brengen uw verwerkingen, persoonsgegevens en huidige documentatie in kaart.' },
      { title: 'Dossieropbouw.', body: 'Wij stellen het verwerkingsregister op, schrijven het privacybeleid, ontwerpen procedures voor betrokkenenrechten en datalekken.' },
      { title: 'Uitvoering.', body: 'Implementatie van technische en organisatorische maatregelen, opleiding van personeel, en — waar gewenst — externe DPO-aanstelling.' },
      { title: 'Continuïteit.', body: 'Jaarlijkse herziening en doorlopende beschikbaarheid voor vragen, datalekken en inspecties.' },
    ],
    d6: {
      title: 'Een online retailer implementeert RGPD vóór schaalvergroting.',
      body: 'E-commerce-S.L. groeit van enkele duizenden naar enkele tienduizenden klanten en wil haar gegevensbescherming op orde voordat haar verwerkingen onder verzwaard regime vallen. Wij stelden het verwerkingsregister op, herzagen de cookiebanner naar AEPD-conform model, schreven het privacybeleid in vier talen, sloten verwerkersovereenkomsten met de e-mailmarketing- en de hostingprovider, en namen de externe DPO-rol op ons. Doorlooptijd: tien weken.',
    },
    d7: [
      {
        question: 'Heb ik een DPO nodig?',
        answer:
          'Een Data Protection Officer is wettelijk verplicht voor: overheidsinstanties, ondernemingen waarvan de kernactiviteit bestaat uit grootschalige systematische monitoring (zoals beveiligingsbedrijven, marketingplatforms), en ondernemingen die op grote schaal bijzondere categorieën persoonsgegevens verwerken (gezondheidsgegevens, biometrische gegevens, gerechtelijke gegevens). Voor andere ondernemingen is het niet verplicht maar wel aanbevolen — een DPO geeft onafhankelijke borging en is een sterk signaal naar klanten en toezichthouder.',
      },
      {
        question: 'Wat is een verwerkingsregister?',
        answer:
          'Het verwerkingsregister — registro de actividades de tratamiento — is het centrale documentatiestuk onder de RGPD. Het beschrijft per verwerking: doel, juridische grondslag, categorieën betrokkenen, categorieën gegevens, ontvangers, bewaartermijn en technische en organisatorische maatregelen. Voor ondernemingen vanaf vijftig werknemers — en voor alle ondernemingen die persoonsgegevens met risico verwerken — is het verplicht en moet het op verzoek van de AEPD worden overgelegd.',
      },
      {
        question: 'Wat moet ik doen bij een datalek?',
        answer:
          'Bij een datalek met risico voor de betrokkenen — niet elk lek is meldingsplichtig — moet binnen tweeënzeventig uur na ontdekking melding worden gedaan bij de AEPD. Bij hoog risico moet daarnaast de betrokkene zelf worden geïnformeerd. De interne procedure die wij opstellen omvat: detectie, eerste indamming, risicobeoordeling, melding (indien vereist), interne registratie en evaluatie. Snelheid is cruciaal — een te late melding leidt zelf tot boete.',
      },
      {
        question: 'Hoe werkt de cookiebanner volgens de Spaanse regels?',
        answer:
          'De Spaanse autoriteit AEPD heeft strengere richtlijnen dan de EU-baseline. Concrete eisen: gelijkwaardige knoppen voor "accepteren" en "weigeren" (geen verstopt "weigeren" achter "voorkeuren"), granulaire keuze per categorie cookies, geen niet-noodzakelijke cookies vóór toestemming, en duidelijke informatie over verwerkers. Cookiewalls — sites die toegang weigeren bij weigering van cookies — zijn beperkt toegestaan en alleen onder specifieke voorwaarden.',
      },
      {
        question: 'Wat is het verschil tussen verantwoordelijke en verwerker?',
        answer:
          'De verantwoordelijke (controller) bepaalt het doel en de middelen van een verwerking — meestal uw onderneming voor uw eigen klantenbestand. De verwerker (processor) verwerkt persoonsgegevens namens de verantwoordelijke — uw IT-leverancier, hostingprovider of e-mailmarketing-platform. Tussen verantwoordelijke en verwerker is een schriftelijke verwerkersovereenkomst verplicht, met specifieke clausules die de RGPD voorschrijft.',
      },
      {
        question: 'Werkt u ook voor ondernemingen buiten Comunidad Valenciana?',
        answer:
          'Voor RGPD-implementatie en externe DPO-rol werken wij ook voor cliënten buiten onze regio — gegevensbescherming is grotendeels op afstand uit te voeren. Voor specifieke kwesties die fysieke aanwezigheid vragen — zoals on-site audits — beoordelen wij per dossier of dat haalbaar is.',
      },
    ],
    d8: 'Geldig per 01.05.2026. Gegevensbeschermingsregels en AEPD-richtlijnen evolueren. Raadpleeg López & Mora voor uw actuele situatie.',
    d9: {
      heading: 'Bespreek uw gegevensbeschermingsvraag in een eerste consult.',
      subkop: 'Dertig minuten waarin wij uw verwerkingen, huidige documentatie en mogelijke risico’s in kaart brengen.',
      whatsappMessage: 'Goedendag. Ik heb een vraag over gegevensbescherming (RGPD).',
    },
    d10: [
      { slug: 'juridisch-advies', lead: 'voor verwerkersovereenkomsten en datacontracten.' },
      { slug: 'arbeidsrecht', lead: 'voor verwerking van werknemersgegevens.' },
      { slug: 'boekhouding', lead: 'voor de retentie van financiële persoonsgegevens.' },
    ],
  },

  /* ====================================================================
   * Dienst 11 — Vergunningen
   * ==================================================================== */
  'vergunningen': {
    slug: 'vergunningen',
    h1: 'Vergunningenbegeleiding bij López & Mora omvat de aanvraag van openings-, activiteits- en installatievergunningen voor bedrijfslocaties in Valenciaanse gemeenten — van eerste haalbaarheidstoets tot uiteindelijke afgifte.',
    subkop:
      'Voor ondernemers die een bedrijfsruimte openen, een bestaande locatie overnemen, een activiteitswijziging doorvoeren, of een verhuurvergunning voor toeristische woningen aanvragen.',
    d2Body:
      'Het Spaanse vergunningenstelsel kent twee hoofdroutes: de klassieke vergunningplicht — licencia — voor activiteiten met substantieel risico, en het vereenvoudigde regime van declaración responsable of comunicación previa voor lichtere activiteiten. De juiste route hangt af van de gemeente, de activiteit en de fysieke kenmerken van de locatie. López & Mora bepaalt de route, stelt het dossier op, dient in en begeleidt tot afgifte.',
    d3Items: [
      { title: 'Haalbaarheidstoets.', body: 'Beoordeling van locatie, activiteit en gemeentelijke regelgeving vóór huur of aankoop van een bedrijfsruimte.' },
      { title: 'Openingsvergunning (licencia de apertura).', body: 'Volledige aanvraag voor activiteiten waar het reguliere regime geldt.' },
      { title: 'Verantwoordelijkheidsverklaring (declaración responsable).', body: 'Aanvraagvariant voor activiteiten met lager risico — sneller, maar met dezelfde verantwoordelijkheid achteraf.' },
      { title: 'Activiteitsvergunning (licencia de actividad).', body: 'Voor activiteiten met substantieel milieu-, veiligheids- of geluidsrisico.' },
      { title: 'Installatievergunning.', body: 'Voor specifieke installaties — horeca, productie, opslag van gevaarlijke stoffen.' },
      { title: 'Titelwijziging.', body: 'Overname van een bestaande vergunning bij overdracht van een bedrijfsruimte.' },
      { title: 'Toeristische verhuurvergunning.', body: 'Aanvraag van het número de registro turístico voor vakantieverhuur in Comunidad Valenciana.' },
      { title: 'Vergunningen-coördinatie bij verbouwing.', body: 'Samenhang tussen bouwvergunning, activiteitsvergunning en eerste-ingebruikname.' },
    ],
    d4: [
      { eyebrow: 'Onderneming in oprichting', body: 'Buitenlandse of Spaanse ondernemer die een eerste locatie opent — restaurant, winkel, productieruimte, kantoor. Vraagt om een complete begeleiding vanaf locatiekeuze.' },
      { eyebrow: 'Vastgoedinvesteerder met verhuurplannen', body: 'Investeerder die een appartement of woning kort-termijn aan toeristen wil verhuren en de vereiste regionale registratie wil regelen.' },
      { eyebrow: 'Onderneming bij overname', body: 'Ondernemer die een bestaand bedrijf overneemt en de bestaande vergunning op zijn naam moet zetten — vaak met aanvullende controle op of de vergunning nog actueel is.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Wij beoordelen uw voorgenomen activiteit, locatie en de gemeentelijke regelgeving.' },
      { title: 'Dossieropbouw.', body: 'Wij stellen het volledige dossier op — projectplan, technische documentatie en, indien vereist, samenwerking met een architect of technisch ingenieur.' },
      { title: 'Uitvoering.', body: 'Indiening bij de gemeente, opvolging van vragen of bezwaren, en begeleiding tot afgifte.' },
      { title: 'Continuïteit.', body: 'Wij signaleren bij wijziging van regelgeving die uw vergunning raakt.' },
    ],
    d6: {
      title: 'Een Belgische investeerder vergunt twee toeristische verhuurwoningen.',
      body: 'Investeerder uit Antwerpen koopt twee appartementen in Valencia-stad voor toeristische verhuur. Wij beoordeelden de stedenbouwkundige status van beide panden, controleerden of het gebouw verhuur toestond volgens de gemeenschappelijke ladingen, vroegen het número de registro turístico aan bij de Comunidad Valenciana, en stemden af met onze fiscaal adviseur voor de aangifteplicht voor non-resident huurinkomsten. Doorlooptijd: zeven weken voor beide registraties.',
    },
    d7: [
      {
        question: 'Heb ik een vergunning nodig om een winkel of restaurant te openen?',
        answer:
          'Vrijwel altijd ja, in een van de twee vormen. Voor activiteiten met laag risico — een gewone winkel, een kantoor — volstaat in de meeste Valenciaanse gemeenten een declaración responsable die direct na indiening de start van de activiteit toestaat (onder eigen verantwoordelijkheid). Voor activiteiten met hoger risico — horeca, ambacht met geluids- of geuremissie — geldt een formele licencia de actividad die voorafgaande gemeentelijke beoordeling vereist.',
      },
      {
        question: 'Hoe lang duurt een openingsvergunning?',
        answer:
          'Een declaración responsable maakt directe start mogelijk — de gemeente toetst achteraf, doorgaans binnen drie tot zes maanden. Een formele licencia de actividad duurt twee tot zes maanden afhankelijk van complexiteit, gemeente en eventuele bezwaren. Bij wijzigingen — zoals een verbouwing — moet rekening worden gehouden met de samenhang tussen bouwvergunning en activiteitsvergunning, wat de doorlooptijd kan verlengen.',
      },
      {
        question: 'Hoe vraag ik een toeristische verhuurvergunning aan in Comunidad Valenciana?',
        answer:
          'Toeristische verhuur in Valencia vereist registratie in het Registro de Turismo de la Comunidad Valenciana met een uniek número de registro. Voorwaarden: het pand moet voldoen aan minimumeisen (bewoonbaarheidscertificaat, technische voorzieningen), de gemeenschappelijke ladingen of het bestemmingsplan mogen toeristische verhuur niet uitsluiten, en — sinds recente wijzigingen — gelden in bepaalde gemeenten en wijken aanvullende beperkingen. Wij toetsen de haalbaarheid vooraf.',
      },
      {
        question: 'Wat als ik een bedrijfsruimte huur waar de vorige vergunning niet meer klopt?',
        answer:
          'Een vergunning is gekoppeld aan de combinatie van activiteit én locatie. Bij wijziging van activiteit — bijvoorbeeld een ruimte die eerder als winkel was vergund en nu als horeca wordt gebruikt — is een nieuwe vergunning of vergunningwijziging vereist. Bij identieke activiteit is een titelwijziging voldoende. Een bedrijfsruimte huren of kopen zonder controle op vergunningstatus is een veelvoorkomende valkuil — wij adviseren om de status vóór het tekenen van het huur- of koopcontract te controleren.',
      },
      {
        question: 'Wat als de gemeente een bezwaar of waarschuwing afgeeft?',
        answer:
          'Een gemeentelijk bezwaar of waarschuwing — requerimiento — moet binnen de aangegeven termijn worden beantwoord, vaak tien tot vijftien werkdagen. Wij stellen het antwoord op, met onderbouwing en — indien nodig — aanvullende technische documentatie. Bij voortgaande controverse is bestuurlijk bezwaar (recurso de reposición) of beroep bij de bestuursrechter mogelijk.',
      },
    ],
    d8: 'Geldig per 01.05.2026. Gemeentelijke en regionale vergunningenregels evolueren. Raadpleeg López & Mora voor uw actuele situatie.',
    d9: {
      heading: 'Bespreek uw vergunningenvraag in een eerste consult.',
      subkop: 'Dertig minuten waarin wij uw activiteit, locatie en de gemeentelijke regels in kaart brengen — en de juiste vergunningenroute aangeven.',
      whatsappMessage: 'Goedendag. Ik heb een vraag over openings- of activiteitsvergunningen.',
    },
    d10: [
      { slug: 'bedrijfsoprichting', lead: 'bij gelijktijdige opening van vennootschap en bedrijfsruimte.' },
      { slug: 'juridisch-advies', lead: 'bij beoordeling van huur- of koopcontract van de bedrijfsruimte.' },
      { slug: 'arbo-prl', lead: 'bij locaties met arbo-relevante installaties.' },
    ],
  },
};
