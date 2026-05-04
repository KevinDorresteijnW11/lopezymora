/**
 * Volledige situatiepagina-content — 3 pagina's, één bron per slug.
 * Letterlijk overgenomen uit Websitecopy_LopezyMora.md.
 *
 * Structuur per situatie volgt designrichting Pagina 2.3 (S1-S8):
 *   S1 hero · S2 complete dossier · S3 disciplines · S4 FAQ · S5 whitepaper ·
 *   S6 cliëntenprofiel · S7 talen & adviseurs · S8 slot-CTA
 *
 * Whitepaper-blok S5 verschilt per situatie:
 *   - Investeerders: link naar bestaande whitepaper (Vastgoed verwerven Valencia)
 *   - Ondernemers/Residenten: gereserveerde plek voor fase-2-whitepaper (B3)
 */

export interface SituationPageContent {
  slug: string;
  // S1 hero
  h1: string;
  subkop: string;
  // S2 complete dossier
  s2Intro: string;
  s2Disciplines: string[]; // bullet-vrije lijst rondom centrale tekst "Uw dossier"
  // S3 betrokken disciplines (cross-link)
  s3Items: { serviceSlug: string; lead: string }[];
  // S4 FAQ
  s4: { question: string; answer: string }[];
  // S5 whitepaper
  s5Variant: 'available' | 'upcoming';
  s5Body: string; // beschrijving — voor 'available' beschrijft het de gids; voor 'upcoming' beschrijft het de toekomst
  // S6 casus
  s6: { title: string; body: string };
  // S7 talen & adviseurs
  s7: { heading: string; subkop: string };
  // S8 slot-CTA
  s8: { heading: string; subkop: string; whatsappMessage: string };
}

export const SITUATIONS_CONTENT: Record<string, SituationPageContent> = {
  /* ====================================================================
   * Situatie 1 — Buitenlandse investeerders
   * ==================================================================== */
  'buitenlandse-investeerders': {
    slug: 'buitenlandse-investeerders',
    h1: 'U koopt vastgoed in Valencia. Wat regelen wij eromheen?',
    subkop:
      'Een Spaanse aankoop is meer dan een notariële akte. Onder de transactie liggen de NIE, de fiscale structuur, de erfrechtelijke clausule, de aangifteplicht voor non-residenten, de IBI en — bij verhuurplannen — de toeristische registratie. Wij voeren deze elementen als één dossier, in uw eigen taal.',
    s2Intro:
      'Onder elke vastgoedaankoop in Valencia komen vijf à zes vraagstukken samen. Deze worden door versnipperde adviseurs los van elkaar behandeld — maar ze raken elkaar wel. Een onhandige fiscale structuur kan een gunstige erfrechtelijke clausule ondermijnen. Een ontbrekende vergunning kan een aankoop ongedaan maken. Bij ons komen ze samen in één dossier.',
    s2Disciplines: [
      'Juridisch — eigendomstitel, due diligence, koopakte',
      'Fiscaal — non-residenten-aangifte, IBI, plusvalía',
      'NIE — vereist voor elke buitenlandse koper',
      'Erfrecht — testamentaire clausule, Europese verordening',
      'Vergunningen — bij verhuurplannen of zakelijk gebruik',
      'Boekhouding — bij aankoop via Spaanse vennootschap',
    ],
    s3Items: [
      { serviceSlug: 'juridisch-advies', lead: 'voor due diligence en koopakte.' },
      { serviceSlug: 'fiscaal-advies', lead: 'voor IRPF non-residenten en Modelo 720.' },
      { serviceSlug: 'bedrijfsoprichting', lead: 'bij aankoop via een Spaanse holdingvennootschap.' },
      { serviceSlug: 'vergunningen', lead: 'voor toeristische verhuurregistratie.' },
    ],
    s4: [
      {
        question: 'Heb ik een NIE nodig om vastgoed te kopen in Spanje?',
        answer:
          'Ja. Het NIE — Número de Identidad de Extranjero — is voor elke buitenlandse koper vereist op het moment van notariële akte. Wij vragen de NIE aan in een vroege fase van het dossier, parallel met de juridische due diligence, zodat de aankoop niet vertraagt. Doorlooptijd: tien tot twintig werkdagen, afhankelijk van de aanvraagroute.',
      },
      {
        question: 'Wat zijn de totale kosten boven op de aankoopprijs?',
        answer:
          'Voor een woningaankoop door een buitenlandse particulier komen er drie hoofdcomponenten boven op de prijs: overdrachtsbelasting (ITP) of btw — afhankelijk van of het bestaande of nieuwbouw is, gemiddeld zes tot tien procent in Comunidad Valenciana —, notariskosten en kosten voor inschrijving in het Eigendomsregister (samen één tot twee procent), en — voor wie financiert — bankkosten en hypotheekvestigingskosten. Wij stellen in de intake een betrouwbare totaalbegroting op.',
      },
      {
        question: 'Hoe werkt erfbelasting in Spanje voor mijn Nederlandse erfgenamen?',
        answer:
          'Spaanse erfbelasting wordt geheven op het deel van de nalatenschap dat in Spanje ligt — voor uw erfgenamen vooral het Spaanse vastgoed. Sinds een Europese uitspraak gelden voor EU-erfgenamen dezelfde regionale tarieven als voor Spaanse residenten. In Comunidad Valenciana geldt een aanzienlijke vrijstelling tussen ouders, kinderen en partner, plus een bonificatie tot negenennegentig procent op de resterende belasting onder voorwaarden. Een goede testamentaire structuur — Spaans testament met rechtskeuze — verlaagt het risico aanzienlijk.',
      },
      {
        question: 'Moet ik aangifte doen in Spanje als ik er niet woon?',
        answer:
          'Ja, voor non-residenten met Spaans vastgoed is jaarlijkse aangifte via Modelo 210 verplicht. Bij eigen gebruik geldt een fictief huurinkomen tegen vierentwintig procent (negentien procent voor EU/EER-residenten). Bij verhuur geldt de werkelijke huurinkomsten minus aftrekbare kosten — voor EU/EER-residenten netto tegen negentien procent. Daarnaast geldt jaarlijks de gemeentelijke IBI.',
      },
      {
        question: 'Kan ik het pand verhuren aan toeristen?',
        answer:
          'In de meeste gevallen wel, maar onder voorwaarden. Vereist: registratie in het Registro de Turismo de la Comunidad Valenciana met número de registro, een bewoonbaarheidscertificaat, en — afhankelijk van gemeente en wijk — geen lokale beperkingen. In bepaalde wijken van Valencia-stad gelden moratoria of beperkingen die per buurt verschillen. Wij toetsen de haalbaarheid vóór de aankoop.',
      },
      {
        question: 'Kan ik kopen via een Spaanse vennootschap in plaats van als particulier?',
        answer:
          'Ja, dit kan in specifieke gevallen voordelig zijn — vooral bij meerdere objecten, hoog huurinkomen of bij voornemen tot herstructurering binnen een holding. Het verschuift de fiscale logica van IRPF non-residenten naar vennootschapsbelasting (vijfentwintig procent) en biedt mogelijkheden voor aftrekbare financieringskosten. Of het in uw geval gunstig is hangt af van uw thuislandfiscaliteit, financieringsstructuur en horizon.',
      },
      {
        question: 'Hoe regelt u de aankoop als ik niet in Spanje aanwezig kan zijn?',
        answer:
          'Wij werken met een notariële volmacht. U tekent de volmacht bij een notaris in uw thuisland of bij het Spaanse consulaat, voorzien van apostille. Wij vertegenwoordigen u vervolgens bij de Spaanse notaris voor de aankoopakte — én bij de bank voor de hypotheekvestiging indien van toepassing. Voor de NIE-aanvraag is ofwel uw fysieke aanwezigheid bij een consulaat vereist, ofwel een aparte NIE-volmacht.',
      },
      {
        question: 'Werkt u samen met mijn makelaar of advocaat in mijn thuisland?',
        answer:
          'Ja. Voor onze internationale investeerders is afstemming met de makelaar (over voorwaarden) en de adviseur in het thuisland (over fiscale routing) routine. Wij vragen om correspondentie-toestemming en stemmen op de wezenlijke punten af.',
      },
    ],
    s5Variant: 'available',
    s5Body:
      'Vijfendertig pagina’s over juridische structuur, fiscale gevolgen, erfrechtelijke implicaties en praktische stappen — opgesteld door onze adviseurs. Beschikbaar in vier talen, kosteloos, na e-mailregistratie.',
    s6: {
      title: 'Een Nederlandse investeerder verwerft een tweede woning aan de kust.',
      body: 'Investeerder uit Amsterdam koopt een vakantiewoning in de provincie Valencia, met voornemen tot deeltijdverhuur. Wij regelden de NIE, voerden juridische due diligence op het pand (eigendomstitel en lasten), structureerden de aankoop voor optimale non-residenten-fiscaliteit, schreven een testamentaire clausule met rechtskeuze voor Nederlands erfrecht, en vroegen de toeristische verhuurregistratie aan. Doorlooptijd: zes weken vanaf eerste consult tot ondertekening notariële akte.',
    },
    s7: {
      heading: 'Eén of twee senior-adviseurs die vloeiend Nederlands en Engels spreken.',
      subkop:
        'Onze investeerders-cliëntèle bestaat overwegend uit Nederlanders, Duitsers en Britten. Voor uw dossier wijzen wij in de intake een vaste regisseur toe die uw taal spreekt — en die uw thuislandcontext begrijpt.',
    },
    s8: {
      heading: 'Bespreek uw aankoop in een eerste consult — in uw eigen taal.',
      subkop:
        'Dertig minuten waarin wij uw plannen, het pand en de structuur in kaart brengen, en aangeven welke disciplines uw dossier raakt.',
      whatsappMessage: 'Goedendag. Ik overweeg een investering in Spaans vastgoed en heb een vraag.',
    },
  },

  /* ====================================================================
   * Situatie 2 — Ondernemingen
   * ==================================================================== */
  'ondernemingen': {
    slug: 'ondernemingen',
    h1: 'U start of breidt uit in Spanje. Wat zetten wij voor u op?',
    subkop:
      'Een Spaanse onderneming oprichten is vier disciplines tegelijk: juridische vorm, fiscaal regime, arbeidsrecht en vergunning. Wij voeren deze als één dossier — voor wie nieuw begint, wie een dochter opent vanuit Nederland, België, Duitsland of het VK, of wie als autónomo zijn structuur professionaliseert.',
    s2Intro:
      'Onder een Spaanse onderneming komen minimaal vier — vaak vijf — disciplines samen. De rechtsvorm bepaalt het fiscale regime. Het fiscale regime raakt de arbeidsrelatie met bestuurders. De arbeidsrelatie raakt sociale zekerheid. En over alles heen liggen vergunningen voor de bedrijfslocatie. Wij voeren deze als één dossier.',
    s2Disciplines: [
      'Bedrijfsoprichting — rechtsvorm, statuten, registraties',
      'Fiscaal — vennootschapsbelasting, btw, fiscale routing met buitenlandse moeder',
      'Arbeidsrecht — eerste contracten, cao-toepassing',
      'Vergunningen — opening bedrijfsruimte',
      'Boekhouding — opzet en lopende registratie',
      'Arbo — bij personeel',
    ],
    s3Items: [
      { serviceSlug: 'bedrijfsoprichting', lead: 'voor rechtsvorm, statuten en registraties.' },
      { serviceSlug: 'fiscaal-advies', lead: 'voor vennootschapsbelasting en internationale fiscale routing.' },
      { serviceSlug: 'arbeidsrecht', lead: 'voor uw eerste arbeidscontracten.' },
      { serviceSlug: 'vergunningen', lead: 'voor de openingsvergunning van uw bedrijfsruimte.' },
      { serviceSlug: 'boekhouding', lead: 'voor lopende registratie en jaarrekening.' },
    ],
    s4: [
      {
        question: 'Welke rechtsvorm past bij een buitenlander die start in Spanje?',
        answer:
          'In de meeste gevallen de S.L. (Sociedad Limitada) — vergelijkbaar met de Nederlandse BV of Duitse GmbH. Minimumkapitaal drieduizend euro, beperkte aansprakelijkheid, geschikt voor klein tot middelgroot. Voor solo-oprichters bestaat de S.L.U. Voor grotere structuren of specifieke sectoren kan een S.A. of coöperatie passender zijn — wij bepalen dit in de intake op basis van uw plannen.',
      },
      {
        question: 'Hoeveel tijd kost een complete oprichting?',
        answer:
          'Vier tot zes weken vanaf intake tot operationele registratie bij een standaarddossier. Belangrijkste vertragers: NIE-aanvraag (tien tot twintig werkdagen), beschikbaarheid van notaris en bank, en de snelheid waarmee oprichters volmachten en documenten aanleveren. Met goede voorbereiding zijn vier weken haalbaar; met buitenlandse oprichters die niet reizen ligt zes weken realistischer.',
      },
      {
        question: 'Hoe werkt het fiscaal als ik mijn Nederlandse onderneming uitbreid naar Spanje?',
        answer:
          'Voor een Nederlandse moeder met een Spaanse dochter geldt het Spaans-Nederlandse belastingverdrag plus de EU-moeder-dochterrichtlijn. Dividenden van Spaanse dochter naar Nederlandse moeder zijn onder voorwaarden vrijgesteld van Spaanse bronbelasting. De Spaanse dochter betaalt vennootschapsbelasting van vijfentwintig procent (verlaagd tot vijftien procent in de eerste twee winstgevende jaren). De fiscale routing — interne verrekenprijzen, intercompany-leningen, royalties — moet zorgvuldig worden gestructureerd; wij stemmen dit af met uw Nederlandse adviseur.',
      },
      {
        question: 'Wat zijn de werkelijke loonkosten van een Spaanse werknemer?',
        answer:
          'Boven op het brutoloon komen werkgeverslasten van circa dertig tot tweeëndertig procent — voornamelijk sociale-zekerheidsbijdragen. Daarnaast: dertiende en veertiende maand (pagas extras) waar de cao dat bepaalt, vakantiegeld en eventuele bonussen. Voor een betrouwbare totale kostencalculatie kijken wij naar uw cao en sectoraal patroon.',
      },
      {
        question: 'Heb ik een Spaanse bestuurder nodig of mag de bestuurder in het buitenland wonen?',
        answer:
          'De bestuurder hoeft niet in Spanje te wonen, maar moet wel een NIE hebben. Voor specifieke posities — administrador único of administrador solidario — kan een aanvullende verklaring vereist zijn. In de praktijk werkt het werkbaar voor buitenlandse ondernemers om zelf bestuurder te blijven; voor operationele leiding op locatie wordt vaak een Spaanse procurador of operationele directeur aangesteld.',
      },
      {
        question: 'Welke vergunning heb ik nodig voor mijn bedrijfsruimte?',
        answer:
          'Afhankelijk van activiteit en gemeente: een declaración responsable (snelle route, lichte activiteiten) of een formele licencia de actividad (zwaardere activiteiten). Voor productie, opslag van gevaarlijke stoffen of horeca komt vaak ook een installatievergunning kijken. Wij beoordelen dit per locatie en gemeente vóór ondertekening van het huur- of koopcontract.',
      },
      {
        question: 'Kan ik in Spanje opereren als autónomo voordat ik een S.L. opricht?',
        answer:
          'Ja, en dat is voor sommige beginnende ondernemers een verstandige route. Autónomo-status is sneller te verkrijgen en kent lagere vaste kosten. Bij groei boven een bepaald omzetniveau — typisch vanaf vijftigduizend euro netto winst per jaar — wordt een S.L. fiscaal vaak aantrekkelijker. Wij begeleiden de overstap als die zinvol wordt.',
      },
      {
        question: 'Welke deadlines moet ik kennen na oprichting?',
        answer:
          'Voor een S.L. zijn de belangrijkste vaste deadlines: kwartaalbtw (Modelo 303 — vóór de twintigste van de maand na het kwartaal), kwartaal-IRPF op betaalde rekeningen (Modelo 111), voorlopige vennootschapsbelasting (Modelo 202 — april, oktober, december), jaarlijkse vennootschapsbelasting (Modelo 200 — vóór 25 juli), jaarrekening (deponering binnen één maand na goedkeuring AV, dus typisch vóór 30 juli). Wij bewaken deze cyclus per cliënt.',
      },
    ],
    s5Variant: 'upcoming',
    s5Body:
      'Een gids over het opzetten van een onderneming in Spanje als buitenlander — met aandacht voor rechtsvormkeuze, fiscale routing en arbeidsrecht — verschijnt in najaar 2026. Laat uw e-mailadres achter en wij berichten u zodra hij beschikbaar is.',
    s6: {
      title: 'Een Duitse maakindustrie-ondernemer breidt uit naar Castellón.',
      body: 'GmbH uit Beieren wenst een Spaanse productiedochter voor de zuid-Europese markt. Wij stelden de S.L.-structuur op als 100%-dochter, regelden de NIE voor de bestuurders, voerden de notariële akte met volmacht uit, schreven de eerste vier arbeidscontracten en organiseerden de openingsvergunning voor de productieruimte. Doorlooptijd: tien weken vanaf NIE-aanvraag tot operationele opening.',
    },
    s7: {
      heading: 'Senior-adviseurs die uw thuisland-context kennen.',
      subkop:
        'Onze ondernemerscliëntèle bestaat overwegend uit Nederlandse, Duitse, Belgische en Britse ondernemers. Wij wijzen in de intake een vaste regisseur toe die uw taal spreekt en uw thuislandcontext begrijpt — voor afstemming met uw bestaande adviseur en voor begrip van uw zakelijke logica.',
    },
    s8: {
      heading: 'Bespreek uw oprichting of uitbreiding in een eerste consult.',
      subkop:
        'Dertig minuten waarin wij uw plannen, gewenste structuur en doorlooptijd in kaart brengen — en aangeven of wij de juiste partij zijn voor uw dossier.',
      whatsappMessage: 'Goedendag. Ik wil een onderneming opzetten in Spanje en heb een vraag.',
    },
  },

  /* ====================================================================
   * Situatie 3 — Internationale residenten
   * ==================================================================== */
  'internationale-residenten': {
    slug: 'internationale-residenten',
    h1: 'U woont in Spanje. Wat regelen wij voor u?',
    subkop:
      'Wonen in Spanje stelt u — vroeg of laat — voor een Spaans vraagstuk: een aangifte die u niet kent, een erfenis met grensoverschrijdende gevolgen, een Modelo 720-plicht, een autónomo-structuur die niet meer past, of een conflict met werkgever of leverancier. Wij begeleiden u in uw eigen taal, vanuit Spaanse expertise.',
    s2Intro:
      'Een internationale resident heeft een ander vraagstuk dan een Spaanse particulier. Buitenlandse pensioenen, buitenlandse activa, dubbele woonplaats-context, internationale erfenissen, niet-Spaanse arbeidsovereenkomsten — elk element vraagt om kennis van Spaans recht én van het toepasselijke verdrag of de Europese verordening.',
    s2Disciplines: [
      'Fiscaal — IRPF, Modelo 720, vermogensbelasting',
      'Juridisch — erfrecht, contracten, internationaal privaatrecht',
      'Arbeidsrecht — bij arbeidsconflict of zelfstandigheidsvraag',
      'Gegevensbescherming — bij eigen kleine onderneming met klantgegevens',
    ],
    s3Items: [
      { serviceSlug: 'fiscaal-advies', lead: 'voor IRPF, Modelo 720 en erfbelasting.' },
      { serviceSlug: 'juridisch-advies', lead: 'voor erfrecht en internationaal privaatrecht.' },
      { serviceSlug: 'arbeidsrecht', lead: 'bij arbeidsconflict.' },
      { serviceSlug: 'gegevensbescherming', lead: 'bij eigen kleine onderneming.' },
    ],
    s4: [
      {
        question: 'Wanneer ben ik fiscaal resident in Spanje?',
        answer:
          'U bent fiscaal resident wanneer u meer dan honderdtachtig drie dagen per kalenderjaar in Spanje verblijft, óf wanneer uw economische of belangencentrum in Spanje ligt, óf wanneer uw partner en minderjarige kinderen in Spanje wonen. Eén van deze drie volstaat. Residentschap leidt tot wereldwijde belastingplicht in Spanje — uw buitenlandse inkomsten en vermogen worden meegenomen, met verrekening volgens belastingverdragen.',
      },
      {
        question: 'Wat is Modelo 720 en moet ik aangifte doen?',
        answer:
          'Modelo 720 is een verplichte informatieve aangifte voor Spaanse residenten met buitenlandse activa boven vijftigduizend euro per categorie: bankrekeningen, effecten en levensverzekeringen, of onroerend goed. Aangifte vóór 31 maart over de stand per 31 december van het voorgaande jaar. De oude boetes voor te late aangifte zijn beperkt door een EU-uitspraak, maar de aangifteplicht zelf staat onverkort.',
      },
      {
        question: 'Hoe werkt erfbelasting voor mij als buitenlander in Spanje?',
        answer:
          'Erfbelasting wordt regionaal geheven. In Comunidad Valenciana geldt — voor wie hier resident is — een aanzienlijke vrijstelling tussen ouders, kinderen en partner, plus een bonificatie tot negenennegentig procent op de resterende belasting onder voorwaarden. Voor erfenissen uit het thuisland gelden specifieke verrekeningsregels volgens belastingverdrag. Goede testamentaire planning — Spaans testament met rechtskeuze — verlaagt het risico aanzienlijk.',
      },
      {
        question: 'Hoe wordt mijn buitenlandse pensioen belast in Spanje?',
        answer:
          'Volgens belastingverdrag. Voor een Nederlands pensioen geldt — afhankelijk van het type — vaak heffing in Nederland (bv. AOW deels en bedrijfspensioenen onder bepaalde voorwaarden) en heffing in Spanje voor andere componenten, met verrekening om dubbele belasting te voorkomen. Voor Britse, Duitse en Franse pensioenen gelden eigen regels. Dit vraagt om grondige beoordeling per cliënt — een algemene regel bestaat niet.',
      },
      {
        question: 'Ik werk als autónomo. Kan dit fiscaal beter?',
        answer:
          'Voor autónomos met substantiële netto winst — typisch vanaf vijftigduizend euro per jaar — wordt een S.L. vaak fiscaal aantrekkelijker. Argumenten: vennootschapsbelasting van vijfentwintig procent (versus IRPF-tarieven die hoger oplopen), aftrekbare bedrijfskosten, beperkte aansprakelijkheid, en mogelijkheid tot dividendstrategie. Wij rekenen het door op uw concrete situatie en de fiscale gevolgen voor uw thuisland.',
      },
      {
        question: 'Wat als ik een conflict heb met mijn werkgever?',
        answer:
          'Spaans arbeidsrecht biedt buitenlandse werknemers dezelfde bescherming als Spaanse werknemers. Bij ontslag dat u onterecht acht, geldt een termijn van twintig werkdagen om bezwaar te maken via SMAC-conciliatie en — bij geen oplossing — beroep bij de Juzgado de lo Social. Snelheid is cruciaal — termijnen zijn fataal. Wij beoordelen uw zaak in een eerste consult.',
      },
      {
        question: 'Ik krijg een Spaanse erfenis als Nederlander. Wat moet ik regelen?',
        answer:
          'Een Spaanse erfenis voor een Nederlandse erfgenaam vereist: erfgenaamsverklaring (Spaans testament of, bij ontbreken, declaración de herederos), aanvaarding bij de Spaanse notaris (kan met volmacht), erfbelastingaangifte binnen zes maanden, en — bij vastgoed — overdracht in het Eigendomsregister. Wij behandelen het complete traject, met afstemming met uw Nederlandse adviseur indien gewenst.',
      },
      {
        question: 'Welke documenten heb ik nodig om bij u een dossier te starten?',
        answer:
          'Voor een eerste consult is meestal voldoende: uw NIE of paspoort, een korte beschrijving van uw situatie, en relevante recente documenten (laatste aangifte, brief van een instantie, koopakte). Tijdens de intake bespreken wij wat aanvullend nodig is. Voor lopende dossiers geldt: liever te veel documenten dan te weinig — het versnelt de beoordeling.',
      },
      {
        question: 'Werkt u samen met mijn adviseur in Nederland of het VK?',
        answer:
          'Ja, voor onze internationale residenten is afstemming met de adviseur in het thuisland routine. Wij vragen om volmacht en correspondentie-toestemming en stemmen op de wezenlijke punten af — fiscale routing, erfrecht, sociale zekerheid.',
      },
      {
        question: 'Hoeveel kost een eerste consult?',
        answer:
          'Een eerste consult van dertig minuten kost vijfenzeventig euro. Bij vervolg-opdracht wordt dit bedrag verrekend met de eerste factuur. Het consult is bewust betaald om wederzijdse serieusheid te waarborgen — en om u zonder verkooptaal antwoord te geven op uw concrete vraagstuk.',
      },
    ],
    s5Variant: 'upcoming',
    s5Body:
      'Een gids over wonen in Spanje als buitenlander — met aandacht voor fiscaliteit, erfrecht en arbeidsrecht — verschijnt in najaar 2026. Laat uw e-mailadres achter en wij berichten u zodra hij beschikbaar is.',
    s6: {
      title: 'Een Britse gepensioneerde regelt zijn fiscale positie na verhuizing naar Alicante.',
      body: 'Britse rentenier verhuist na pensionering naar de Costa Blanca en wordt fiscaal resident in Spanje. Wij stelden zijn eerste IRPF op — met aandacht voor het Brits-Spaanse verdrag rond pensioeninkomsten —, regelden de Modelo 720-aangifte van zijn Britse beleggingsportefeuille en ISA’s, en voerden de vermogensbelasting uit voor het deel boven de Valenciaanse drempel. Doorlooptijd eerste jaar: zes weken.',
    },
    s7: {
      heading: 'Senior-adviseurs in vier talen, met internationale dossier-ervaring.',
      subkop:
        'Onze residentencliëntèle bestaat overwegend uit Nederlanders, Britten, Duitsers en Belgen. Wij wijzen in de intake een vaste regisseur toe die uw taal spreekt en uw thuislandcontext begrijpt.',
    },
    s8: {
      heading: 'Bespreek uw vraagstuk in een eerste consult — in uw eigen taal.',
      subkop: 'Dertig minuten waarin wij uw situatie in kaart brengen en de eerstvolgende stap aangeven.',
      whatsappMessage: 'Goedendag. Ik woon in Spanje en heb een vraag over mijn situatie.',
    },
  },
};
