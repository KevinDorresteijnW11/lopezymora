/**
 * Services en situations: titel + korte beschrijving + meta per taal.
 * De SERVICES array in site.ts blijft de bron-volgorde, hier vertaal je per taal.
 */
import type { Lang } from './i18n';

export interface ServiceI18n {
  title: string;
  shortDesc: string;
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
}

export interface SituationI18n {
  title: string;
  shortDesc: string;
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
}

// =====================================================================
// SERVICES (11) — per taal, ge-keyed op NL-slug (taal-onafhankelijke key)
// =====================================================================
export const SERVICES_I18N: Record<Lang, Record<string, ServiceI18n>> = {
  nl: {
    'bedrijfsoprichting': {
      title: 'Bedrijfsoprichting',
      shortDesc: 'Uw S.L., S.L.U. of coöperatie volledig opgezet in Spanje — voor residenten en buitenlanders.',
      metaTitle: 'Bedrijfsoprichting in Spanje · López & Mora',
      metaDescription:
        'Volledige begeleiding bij het oprichten van uw S.L., S.L.U. of coöperatie in Spanje. Voor residenten en buitenlanders. Structuur, fiscaliteit, registratie.',
      focusKeyword: 'bedrijf oprichten Spanje buitenlander',
    },
    'fiscaal-advies': {
      title: 'Fiscaal advies',
      shortDesc: 'Aangiften en strategie voor particulieren, ondernemingen en internationale residenten. IRPF, vennootschap, Modelo 720, btw.',
      metaTitle: 'Fiscaal advies · Valencia · López & Mora',
      metaDescription:
        'Fiscale strategie en aangiften voor particulieren, ondernemingen en internationale residenten. IRPF, vennootschapsbelasting, Modelo 720, btw.',
      focusKeyword: 'fiscaal advies Valencia buitenlanders',
    },
    'boekhouding': {
      title: 'Boekhouding',
      shortDesc: 'Boekhouding en jaarrekening volgens Spaanse en internationale norm. Sluitingen, aangiften, bankreconciliaties.',
      metaTitle: 'Boekhouding voor ondernemingen · López & Mora',
      metaDescription:
        'Boekhouding en jaarrekening volgens Spaanse en internationale norm. Sluitingen, btw-aangiften, bankreconciliaties en geconsolideerde rapportage.',
      focusKeyword: 'boekhouding onderneming Valencia',
    },
    'arbeidsrecht': {
      title: 'Arbeidsrecht',
      shortDesc: 'Contracten, loonadministratie, ontslag, dossiers en vertegenwoordiging bij de arbeidsinspectie.',
      metaTitle: 'Arbeidsrecht voor ondernemingen · López & Mora',
      metaDescription:
        'Contracten, loonadministratie, ontslag en vertegenwoordiging bij de arbeidsinspectie. Voor ondernemingen in Comunidad Valenciana.',
      focusKeyword: 'arbeidsrecht advies Valencia',
    },
    'juridisch-advies': {
      title: 'Juridisch advies',
      shortDesc: 'Civiel-, contract- en handelsrecht voor particulieren, ondernemingen en internationale residenten.',
      metaTitle: 'Juridisch advies · López & Mora Valencia',
      metaDescription:
        'Civiel-, contract- en handelsrecht voor particulieren, ondernemingen en internationale residenten in Comunidad Valenciana.',
      focusKeyword: 'juridisch advies Valencia',
    },
    'financieel-advies': {
      title: 'Financieel advies',
      shortDesc: 'Financiële planning, levensvatbaarheidsanalyse en investeringsstructuren voor ondernemingen en particulieren.',
      metaTitle: 'Financieel advies voor ondernemingen · López & Mora',
      metaDescription:
        'Financiële planning, levensvatbaarheidsanalyse en investeringsstructuur voor ondernemingen en particulieren in Comunidad Valenciana.',
      focusKeyword: 'financieel advies onderneming Valencia',
    },
    'cooperaties': {
      title: 'Coöperaties',
      shortDesc: 'Specialisme sinds onze oprichting. Constitutie, fiscaal regime, governance en specifieke subsidies voor Coop.V.',
      metaTitle: 'Coöperaties · López & Mora · Coop.V Valencia',
      metaDescription:
        'Specialisten in Valenciaanse coöperaties: oprichting, fiscaal regime, governance en specifieke subsidies. Eigen historie als Coop.V sinds 2000.',
      focusKeyword: 'advies coöperaties Valencia',
    },
    'subsidies': {
      title: 'Subsidies',
      shortDesc: 'Identificatie, aanvraag en verantwoording van regionale, nationale en Europese subsidies voor uw onderneming.',
      metaTitle: 'Subsidies en steunregelingen · López & Mora',
      metaDescription:
        'Identificatie, aanvraag en verantwoording van regionale, nationale en Europese subsidies voor uw onderneming in Comunidad Valenciana.',
      focusKeyword: 'subsidieaanvraag onderneming Valencia',
    },
    'arbo-prl': {
      title: 'Arbo (PRL)',
      shortDesc: 'Volledige naleving van de arbo-regelgeving voor mkb en autónomos. Risicobeoordeling, plan, opleiding.',
      metaTitle: 'Arbo (PRL) voor mkb · López & Mora',
      metaDescription:
        'Volledige naleving van de arbo-regelgeving voor mkb en autónomos. Risicobeoordeling, preventieplan, opleiding en periodieke audits.',
      focusKeyword: 'arbo PRL mkb Valencia',
    },
    'gegevensbescherming': {
      title: 'Gegevensbescherming',
      shortDesc: 'RGPD/LOPDGDD-implementatie, externe DPO, audits en opleiding. Praktisch, gedocumenteerd, onderhouden.',
      metaTitle: 'Gegevensbescherming · DPO extern · López & Mora',
      metaDescription:
        'RGPD/LOPDGDD-implementatie, externe DPO, audits en opleiding. Voor ondernemingen die hun gegevensbescherming praktisch willen invullen.',
      focusKeyword: 'gegevensbescherming RGPD Valencia',
    },
    'vergunningen': {
      title: 'Vergunningen',
      shortDesc: 'Activiteits- en installatievergunningen, verantwoordelijkheidsverklaringen en titelwijzigingen in Valenciaanse gemeenten.',
      metaTitle: 'Openings- en activiteitsvergunningen · López & Mora',
      metaDescription:
        'Activiteits- en installatievergunningen, declaraties responsable en titelwijzigingen voor bedrijfslocaties in Valenciaanse gemeenten.',
      focusKeyword: 'openingsvergunning Valencia',
    },
  },
  es: {
    'bedrijfsoprichting': {
      title: 'Constitución de empresas',
      shortDesc: 'Su S.L., S.L.U. o cooperativa íntegramente constituida en España — para residentes y extranjeros.',
      metaTitle: 'Constitución de empresas en España · López & Mora',
      metaDescription:
        'Asesoramiento integral para constituir su S.L., S.L.U. o cooperativa en España. Para residentes y extranjeros. Estructura, fiscalidad, alta.',
      focusKeyword: 'constituir empresa España extranjeros',
    },
    'fiscaal-advies': {
      title: 'Asesoramiento fiscal',
      shortDesc: 'Declaraciones y estrategia para particulares, empresas y residentes internacionales. IRPF, Sociedades, Modelo 720, IVA.',
      metaTitle: 'Asesoramiento fiscal · Valencia · López & Mora',
      metaDescription:
        'Estrategia fiscal y declaraciones para particulares, empresas y residentes internacionales. IRPF, Sociedades, Modelo 720, IVA.',
      focusKeyword: 'asesor fiscal Valencia extranjeros',
    },
    'boekhouding': {
      title: 'Asesoramiento contable',
      shortDesc: 'Contabilidad y cuentas anuales según norma española e internacional. Cierres, declaraciones, conciliaciones bancarias.',
      metaTitle: 'Asesoramiento contable · López & Mora Valencia',
      metaDescription:
        'Contabilidad y cuentas anuales según norma española e internacional. Cierres, presentaciones y conciliaciones bancarias.',
      focusKeyword: 'asesoría contable Valencia',
    },
    'arbeidsrecht': {
      title: 'Asesoramiento laboral',
      shortDesc: 'Contratos, nóminas, despidos, expedientes y representación ante la Inspección de Trabajo.',
      metaTitle: 'Asesoramiento laboral · López & Mora Valencia',
      metaDescription:
        'Contratos, nóminas, despidos, expedientes y representación ante la Inspección de Trabajo en la Comunidad Valenciana.',
      focusKeyword: 'asesor laboral Valencia',
    },
    'juridisch-advies': {
      title: 'Asesoramiento jurídico',
      shortDesc: 'Derecho civil, contractual y mercantil para particulares, empresas y residentes internacionales.',
      metaTitle: 'Asesoramiento jurídico · López & Mora',
      metaDescription:
        'Asesoramiento civil, contractual y mercantil para particulares, empresas y residentes internacionales en Valencia.',
      focusKeyword: 'asesoría jurídica Valencia',
    },
    'financieel-advies': {
      title: 'Asesoramiento financiero',
      shortDesc: 'Planificación financiera, análisis de viabilidad y estructuración de inversiones para empresas y particulares.',
      metaTitle: 'Asesoramiento financiero · López & Mora',
      metaDescription:
        'Planificación financiera, análisis de viabilidad y estructuración de inversiones para empresas y particulares en Valencia.',
      focusKeyword: 'asesoramiento financiero Valencia',
    },
    'cooperaties': {
      title: 'Asesoramiento a Cooperativas',
      shortDesc: 'Especialidad desde nuestra constitución. Constitución, régimen fiscal, gobernanza y subvenciones específicas para Coop.V.',
      metaTitle: 'Asesoramiento a Cooperativas · López & Mora',
      metaDescription:
        'Especialistas en cooperativas valencianas: constitución, régimen fiscal especial, gobernanza y subvenciones específicas.',
      focusKeyword: 'asesoría cooperativas Valencia',
    },
    'subsidies': {
      title: 'Tramitación de subvenciones',
      shortDesc: 'Identificación, solicitud y justificación de subvenciones autonómicas, nacionales y europeas para su empresa.',
      metaTitle: 'Subvenciones y ayudas · López & Mora Valencia',
      metaDescription:
        'Identificación, solicitud y justificación de subvenciones autonómicas, nacionales y europeas para su empresa.',
      focusKeyword: 'tramitación subvenciones Valencia',
    },
    'arbo-prl': {
      title: 'Prevención de riesgos laborales',
      shortDesc: 'Cumplimiento integral de la PRL para pymes y autónomos. Evaluación de riesgos, plan, formación.',
      metaTitle: 'Prevención de riesgos laborales · López & Mora',
      metaDescription:
        'Cumplimiento integral de la normativa de PRL para pymes y autónomos en la Comunidad Valenciana. Evaluación, plan y formación.',
      focusKeyword: 'prevención riesgos laborales Valencia',
    },
    'gegevensbescherming': {
      title: 'Protección de datos',
      shortDesc: 'Implantación RGPD/LOPDGDD, DPO externo, auditorías y formación. Práctico, documentado, mantenido.',
      metaTitle: 'Protección de datos · DPO externo · López & Mora',
      metaDescription:
        'Implantación RGPD/LOPDGDD, DPO externo, auditorías y formación. Cumplimiento práctico, documentado y mantenido.',
      focusKeyword: 'protección de datos Valencia',
    },
    'vergunningen': {
      title: 'Licencias de apertura',
      shortDesc: 'Licencias de actividad e instalación, declaraciones responsables y cambios de titularidad en municipios valencianos.',
      metaTitle: 'Licencias de apertura · López & Mora Valencia',
      metaDescription:
        'Tramitación de licencias de actividad e instalación, declaraciones responsables y cambios de titularidad en municipios valencianos.',
      focusKeyword: 'licencia apertura Valencia',
    },
  },
  ca: {
    'bedrijfsoprichting': {
      title: 'Constitució d’empreses',
      shortDesc: 'La seva S.L., S.L.U. o cooperativa íntegrament constituïda a Espanya — per a residents i estrangers.',
      metaTitle: 'Constitució d’empreses a Espanya · López & Mora',
      metaDescription:
        'Assessorament integral per constituir la seva S.L., S.L.U. o cooperativa a Espanya. Per a residents i estrangers. Estructura, fiscalitat, alta.',
      focusKeyword: 'constituir empresa Espanya estrangers',
    },
    'fiscaal-advies': {
      title: 'Assessorament fiscal',
      shortDesc: 'Declaracions i estratègia per a particulars, empreses i residents internacionals. IRPF, Societats, Model 720, IVA.',
      metaTitle: 'Assessorament fiscal · València · López & Mora',
      metaDescription:
        'Estratègia fiscal i declaracions per a particulars, empreses i residents internacionals. IRPF, Societats, Model 720, IVA.',
      focusKeyword: 'assessor fiscal València estrangers',
    },
    'boekhouding': {
      title: 'Assessorament comptable',
      shortDesc: 'Comptabilitat i comptes anuals segons norma espanyola i internacional. Tancaments, declaracions, conciliacions bancàries.',
      metaTitle: 'Assessorament comptable · López & Mora València',
      metaDescription:
        'Comptabilitat i comptes anuals segons norma espanyola i internacional. Tancaments, presentacions i conciliacions bancàries.',
      focusKeyword: 'assessoria comptable València',
    },
    'arbeidsrecht': {
      title: 'Assessorament laboral',
      shortDesc: 'Contractes, nòmines, acomiadaments, expedients i representació davant la Inspecció de Treball.',
      metaTitle: 'Assessorament laboral · López & Mora València',
      metaDescription:
        'Contractes, nòmines, acomiadaments, expedients i representació davant la Inspecció de Treball a la Comunitat Valenciana.',
      focusKeyword: 'assessor laboral València',
    },
    'juridisch-advies': {
      title: 'Assessorament jurídic',
      shortDesc: 'Dret civil, contractual i mercantil per a particulars, empreses i residents internacionals.',
      metaTitle: 'Assessorament jurídic · López & Mora',
      metaDescription:
        'Assessorament civil, contractual i mercantil per a particulars, empreses i residents internacionals a València.',
      focusKeyword: 'assessoria jurídica València',
    },
    'financieel-advies': {
      title: 'Assessorament financer',
      shortDesc: 'Planificació financera, anàlisi de viabilitat i estructuració d’inversions per a empreses i particulars.',
      metaTitle: 'Assessorament financer · López & Mora',
      metaDescription:
        'Planificació financera, anàlisi de viabilitat i estructuració d’inversions per a empreses i particulars a València.',
      focusKeyword: 'assessorament financer València',
    },
    'cooperaties': {
      title: 'Assessorament a Cooperatives',
      shortDesc: 'Especialitat des de la nostra constitució. Constitució, règim fiscal, governança i subvencions específiques per a Coop.V.',
      metaTitle: 'Assessorament a Cooperatives · López & Mora',
      metaDescription:
        'Especialistes en cooperatives valencianes: constitució, règim fiscal especial, governança i subvencions específiques.',
      focusKeyword: 'assessoria cooperatives València',
    },
    'subsidies': {
      title: 'Tramitació de subvencions',
      shortDesc: 'Identificació, sol·licitud i justificació de subvencions autonòmiques, nacionals i europees per a la seva empresa.',
      metaTitle: 'Subvencions i ajudes · López & Mora València',
      metaDescription:
        'Identificació, sol·licitud i justificació de subvencions autonòmiques, nacionals i europees per a la seva empresa.',
      focusKeyword: 'tramitació subvencions València',
    },
    'arbo-prl': {
      title: 'Prevenció de riscos laborals',
      shortDesc: 'Compliment integral de la PRL per a pimes i autònoms. Avaluació de riscos, pla, formació.',
      metaTitle: 'Prevenció de riscos laborals · López & Mora',
      metaDescription:
        'Compliment integral de la normativa de PRL per a pimes i autònoms a la Comunitat Valenciana. Avaluació, pla i formació.',
      focusKeyword: 'prevenció riscos laborals València',
    },
    'gegevensbescherming': {
      title: 'Protecció de dades',
      shortDesc: 'Implantació RGPD/LOPDGDD, DPO extern, auditories i formació. Pràctic, documentat, mantingut.',
      metaTitle: 'Protecció de dades · DPO extern · López & Mora',
      metaDescription:
        'Implantació RGPD/LOPDGDD, DPO extern, auditories i formació. Compliment pràctic, documentat i mantingut.',
      focusKeyword: 'protecció de dades València',
    },
    'vergunningen': {
      title: 'Llicències d’obertura',
      shortDesc: 'Llicències d’activitat i instal·lació, declaracions responsables i canvis de titularitat en municipis valencians.',
      metaTitle: 'Llicències d’obertura · López & Mora València',
      metaDescription:
        'Tramitació de llicències d’activitat i instal·lació, declaracions responsables i canvis de titularitat en municipis valencians.',
      focusKeyword: 'llicència obertura València',
    },
  },
  en: {
    'bedrijfsoprichting': {
      title: 'Company formation',
      shortDesc: 'Your S.L., S.L.U. or cooperative fully set up in Spain — for residents and foreigners.',
      metaTitle: 'Company formation in Spain · López & Mora',
      metaDescription:
        'Full guidance in setting up your S.L., S.L.U. or cooperative in Spain. For residents and foreigners. Structure, taxation, registration.',
      focusKeyword: 'open company Spain foreigner',
    },
    'fiscaal-advies': {
      title: 'Tax advisory',
      shortDesc: 'Returns and strategy for individuals, businesses and international residents. IRPF, corporate, Modelo 720, VAT.',
      metaTitle: 'Tax advisory · Valencia · López & Mora',
      metaDescription:
        'Tax strategy and returns for individuals, businesses and international residents. IRPF, corporate tax, Modelo 720, VAT.',
      focusKeyword: 'tax advisor Valencia foreigners',
    },
    'boekhouding': {
      title: 'Accounting',
      shortDesc: 'Accounting and annual accounts under Spanish and international standards. Closings, returns, bank reconciliations.',
      metaTitle: 'Accounting for businesses · López & Mora',
      metaDescription:
        'Accounting and annual accounts under Spanish and international standards. Closings, VAT returns, bank reconciliations and consolidated reporting.',
      focusKeyword: 'business accounting Valencia',
    },
    'arbeidsrecht': {
      title: 'Employment law',
      shortDesc: 'Contracts, payroll, dismissal, files and representation before the Labour Inspectorate.',
      metaTitle: 'Employment law for businesses · López & Mora',
      metaDescription:
        'Contracts, payroll, dismissal and representation before the Labour Inspectorate. For businesses in the Valencia region.',
      focusKeyword: 'employment law advisor Valencia',
    },
    'juridisch-advies': {
      title: 'Legal advisory',
      shortDesc: 'Civil, contractual and commercial law for individuals, businesses and international residents.',
      metaTitle: 'Legal advisory · López & Mora Valencia',
      metaDescription:
        'Civil, contractual and commercial law for individuals, businesses and international residents in the Valencia region.',
      focusKeyword: 'legal advisory Valencia',
    },
    'financieel-advies': {
      title: 'Financial advisory',
      shortDesc: 'Financial planning, viability analysis and investment structures for businesses and individuals.',
      metaTitle: 'Financial advisory for businesses · López & Mora',
      metaDescription:
        'Financial planning, viability analysis and investment structuring for businesses and individuals in the Valencia region.',
      focusKeyword: 'business financial advisory Valencia',
    },
    'cooperaties': {
      title: 'Cooperatives',
      shortDesc: 'Our historical specialism. Formation, tax regime, governance and specific subsidies for Coop.V.',
      metaTitle: 'Cooperatives · López & Mora · Coop.V Valencia',
      metaDescription:
        'Specialists in Valencian cooperatives: formation, tax regime, governance and specific subsidies. Our own history as Coop.V since 2000.',
      focusKeyword: 'cooperatives advisory Valencia',
    },
    'subsidies': {
      title: 'Subsidies',
      shortDesc: 'Identification, application and justification of regional, national and European subsidies for your business.',
      metaTitle: 'Subsidies and grants · López & Mora',
      metaDescription:
        'Identification, application and justification of regional, national and European subsidies for your business in the Valencia region.',
      focusKeyword: 'business subsidy application Valencia',
    },
    'arbo-prl': {
      title: 'Occupational safety (PRL)',
      shortDesc: 'Full compliance with occupational safety law for SMEs and self-employed. Risk assessment, plan, training.',
      metaTitle: 'Occupational safety (PRL) for SMEs · López & Mora',
      metaDescription:
        'Full compliance with occupational safety law for SMEs and self-employed. Risk assessment, prevention plan, training and periodic audits.',
      focusKeyword: 'PRL SME Valencia',
    },
    'gegevensbescherming': {
      title: 'Data protection',
      shortDesc: 'GDPR/LOPDGDD implementation, external DPO, audits and training. Practical, documented, maintained.',
      metaTitle: 'Data protection · External DPO · López & Mora',
      metaDescription:
        'GDPR/LOPDGDD implementation, external DPO, audits and training. For businesses that want to give their data protection practical substance.',
      focusKeyword: 'data protection GDPR Valencia',
    },
    'vergunningen': {
      title: 'Licences',
      shortDesc: 'Activity and installation licences, responsibility declarations and ownership transfers in Valencian municipalities.',
      metaTitle: 'Opening and activity licences · López & Mora',
      metaDescription:
        'Activity and installation licences, declaraciones responsables and ownership transfers for business premises in Valencian municipalities.',
      focusKeyword: 'opening licence Valencia',
    },
  },
};

// =====================================================================
// SITUATIONS (3) — per taal
// =====================================================================
export const SITUATIONS_I18N: Record<Lang, Record<string, SituationI18n>> = {
  nl: {
    'buitenlandse-investeerders': {
      title: 'Buitenlandse investeerders',
      shortDesc:
        'U koopt vastgoed of een tweede woning in Valencia. Wij regelen wat erbij hoort — van NIE en fiscale structuur tot erfrechtelijke clausule en verhuurvergunning. Eén dossier, één aanspreekpunt.',
      metaTitle: 'Investeren in Valencia als buitenlander · López & Mora',
      metaDescription:
        'Vastgoed verwerven in Comunidad Valenciana? Wij regelen NIE, structuur, fiscaliteit, erfrecht en vergunningen onder één regie.',
      focusKeyword: 'vastgoed kopen Spanje als buitenlander',
    },
    'ondernemingen': {
      title: 'Ondernemingen in oprichting of expansie',
      shortDesc:
        'U richt een S.L. op, breidt uw Nederlandse onderneming uit naar Spanje, of professionaliseert uw structuur als autónomo. Wij dekken oprichting, fiscaal regime, arbeidsrecht en vergunning — onder één dak.',
      metaTitle: 'Onderneming opzetten in Spanje · López & Mora',
      metaDescription:
        'Buitenlandse onderneming oprichten of uitbreiden naar Spanje? Eén kantoor voor oprichting, fiscaal regime, arbeidsrecht en vergunning.',
      focusKeyword: 'onderneming opzetten Spanje als buitenlander',
    },
    'internationale-residenten': {
      title: 'Internationale residenten',
      shortDesc:
        'U woont in Spanje en loopt vast op de aangifte, het erfrecht of een arbeidsconflict. Wij begeleiden u in uw eigen taal, met grondige kennis van het Spaanse systeem én de internationale context.',
      metaTitle: 'Wonen in Spanje als buitenlander · López & Mora',
      metaDescription:
        'Erfbelasting, Modelo 720, IRPF, autónomo-structuur of arbeidsconflict? Wij begeleiden u in uw eigen taal, vanuit Spaanse expertise.',
      focusKeyword: 'belastingadvies wonen in Spanje als Nederlander',
    },
  },
  es: {
    'buitenlandse-investeerders': {
      title: 'Inversores extranjeros',
      shortDesc:
        'Usted compra un inmueble o segunda vivienda en Valencia. Tramitamos lo que viene alrededor — del NIE y la estructura fiscal a la cláusula sucesoria y la licencia de alquiler. Un expediente, un interlocutor.',
      metaTitle: 'Invertir en Valencia como extranjero · López & Mora',
      metaDescription:
        '¿Adquirir un inmueble en la Comunidad Valenciana? Tramitamos NIE, estructura, fiscalidad, sucesiones y licencias bajo una sola dirección.',
      focusKeyword: 'invertir en inmuebles España extranjero',
    },
    'ondernemingen': {
      title: 'Empresas en constitución o expansión',
      shortDesc:
        'Usted constituye una S.L., amplía su empresa neerlandesa a España o profesionaliza su estructura como autónomo. Cubrimos constitución, régimen fiscal, derecho laboral y licencia — bajo un mismo techo.',
      metaTitle: 'Crear empresa en España · López & Mora',
      metaDescription:
        '¿Constituir o ampliar una empresa extranjera en España? Un despacho para constitución, régimen fiscal, derecho laboral y licencia.',
      focusKeyword: 'abrir empresa España extranjero',
    },
    'internationale-residenten': {
      title: 'Residentes internacionales',
      shortDesc:
        'Usted vive en España y se atasca con la declaración, el derecho sucesorio o un conflicto laboral. Le acompañamos en su idioma, con conocimiento profundo del sistema español y del contexto internacional.',
      metaTitle: 'Vivir en España como extranjero · López & Mora',
      metaDescription:
        '¿Impuesto de sucesiones, Modelo 720, IRPF, estructura autónomo o conflicto laboral? Le acompañamos en su idioma, desde la experiencia española.',
      focusKeyword: 'asesor fiscal residentes extranjeros España',
    },
  },
  ca: {
    'buitenlandse-investeerders': {
      title: 'Inversors estrangers',
      shortDesc:
        'Vós compreu un immoble o segona residència a València. Tramitem el que ve al voltant — del NIE i l’estructura fiscal a la clàusula successòria i la llicència de lloguer. Un expedient, un interlocutor.',
      metaTitle: 'Invertir a València com a estranger · López & Mora',
      metaDescription:
        'Adquirir un immoble a la Comunitat Valenciana? Tramitem NIE, estructura, fiscalitat, successions i llicències sota una sola direcció.',
      focusKeyword: 'invertir immobles Espanya estranger',
    },
    'ondernemingen': {
      title: 'Empreses en constitució o expansió',
      shortDesc:
        'Vós constituïu una S.L., amplieu la vostra empresa neerlandesa a Espanya o professionalitzeu la vostra estructura com a autònom. Cobrim constitució, règim fiscal, dret laboral i llicència — sota un mateix sostre.',
      metaTitle: 'Crear empresa a Espanya · López & Mora',
      metaDescription:
        'Constituir o ampliar una empresa estrangera a Espanya? Un despatx per a constitució, règim fiscal, dret laboral i llicència.',
      focusKeyword: 'obrir empresa Espanya estranger',
    },
    'internationale-residenten': {
      title: 'Residents internacionals',
      shortDesc:
        'Vós viviu a Espanya i us encalleu amb la declaració, el dret successori o un conflicte laboral. Us acompanyem en el vostre idioma, amb coneixement profund del sistema espanyol i del context internacional.',
      metaTitle: 'Viure a Espanya com a estranger · López & Mora',
      metaDescription:
        'Impost de successions, Model 720, IRPF, estructura autònom o conflicte laboral? Us acompanyem en el vostre idioma, des de l’experiència espanyola.',
      focusKeyword: 'assessor fiscal residents estrangers Espanya',
    },
  },
  en: {
    'buitenlandse-investeerders': {
      title: 'Foreign investors',
      shortDesc:
        'You buy property or a second home in Valencia. We arrange what comes with it — from NIE and tax structure to inheritance clause and rental licence. One file, one contact.',
      metaTitle: 'Investing in Valencia as a foreigner · López & Mora',
      metaDescription:
        'Acquiring property in the Valencia region? We arrange NIE, structure, taxation, inheritance and licences under a single direction.',
      focusKeyword: 'real estate Spain foreigner advisor',
    },
    'ondernemingen': {
      title: 'Businesses being formed or expanding',
      shortDesc:
        'You set up an S.L., expand your foreign business into Spain, or professionalise your structure as autónomo. We cover formation, tax regime, employment law and licence — under one roof.',
      metaTitle: 'Setting up a business in Spain · López & Mora',
      metaDescription:
        'Forming or expanding a foreign business into Spain? One firm for formation, tax regime, employment law and licence.',
      focusKeyword: 'expand business to Spain',
    },
    'internationale-residenten': {
      title: 'International residents',
      shortDesc:
        'You live in Spain and run into trouble with your tax return, inheritance, or an employment dispute. We support you in your own language, with thorough knowledge of the Spanish system and the international context.',
      metaTitle: 'Living in Spain as a foreigner · López & Mora',
      metaDescription:
        'Inheritance tax, Modelo 720, IRPF, autónomo structure or employment conflict? We support you in your own language, from Spanish expertise.',
      focusKeyword: 'tax advice international residents Spain',
    },
  },
};
