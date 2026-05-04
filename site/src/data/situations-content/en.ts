/**
 * Situation page content (EN) — draft translation, requires native review.
 */
import type { SituationPageContent } from './nl';

export const SITUATIONS_CONTENT: Record<string, SituationPageContent> = {
  'buitenlandse-investeerders': {
    slug: 'buitenlandse-investeerders',
    h1: 'You buy property in Valencia. What do we arrange around it?',
    subkop:
      'A Spanish purchase is more than a notarial deed. Beneath the transaction lie the NIE, the tax structure, the inheritance clause, the filing obligation for non-residents, the IBI and — when rental is planned — the tourist registration. We carry these elements as one file, in your own language.',
    s2Intro:
      'Beneath every property purchase in Valencia five to six matters converge. Fragmented advisers handle them separately — but they affect each other. An awkward tax structure can undermine a favourable inheritance clause. A missing licence can undo a purchase. With us they come together in one file.',
    s2Disciplines: [
      'Legal — title, due diligence, deed of sale',
      'Tax — non-resident return, IBI, plusvalía',
      'NIE — required for every foreign buyer',
      'Inheritance — testamentary clause, European regulation',
      'Licences — when rental or business use is planned',
      'Accounting — when buying via a Spanish company',
    ],
    s3Items: [
      { serviceSlug: 'juridisch-advies', lead: 'for due diligence and deed of sale.' },
      { serviceSlug: 'fiscaal-advies', lead: 'for non-resident IRPF and Modelo 720.' },
      { serviceSlug: 'bedrijfsoprichting', lead: 'when buying via a Spanish holding company.' },
      { serviceSlug: 'vergunningen', lead: 'for the tourist rental registration.' },
    ],
    s4: [
      { question: 'Do I need an NIE to buy property in Spain?', answer: 'Yes. The NIE — Número de Identidad de Extranjero — is required of every foreign buyer at the moment of the notarial deed. We apply for the NIE at an early stage of the file, in parallel with the legal due diligence, so the purchase is not delayed. Lead time: ten to twenty working days, depending on the route.' },
      { question: 'What are the total costs on top of the purchase price?', answer: 'For a residential purchase by a foreign individual three main components come on top of the price: transfer tax (ITP) or VAT — depending on whether it is existing or new build, on average six to ten per cent in the Valencia region —, notary costs and registration with the Property Register (one to two per cent together), and — for those financing — bank costs and mortgage formation costs. We draw up a reliable total budget at intake.' },
      { question: 'How does Spanish inheritance tax work for my Dutch heirs?', answer: 'Spanish inheritance tax is levied on the part of the estate located in Spain — for your heirs above all the Spanish property. Following a European ruling EU heirs benefit from the same regional rates as Spanish residents. In the Valencia region a substantial exemption applies between parents, children and partner, plus a bonification of up to ninety-nine per cent on the remaining tax under conditions. A good testamentary structure — Spanish will with choice of law — substantially reduces the risk.' },
      { question: 'Do I have to file in Spain if I do not live here?', answer: 'Yes. For non-residents with Spanish property an annual return via Modelo 210 is required. For own use a notional rental income applies at twenty-four per cent (nineteen per cent for EU/EEA residents). For rental, actual rental income minus deductible costs applies — for EU/EEA residents the net amount at nineteen per cent. In addition annually the municipal IBI.' },
      { question: 'Can I rent the property to tourists?', answer: 'In most cases yes, under conditions. Required: registration in the Registro de Turismo de la Comunidad Valenciana with número de registro, a habitability certificate, and — depending on municipality and neighbourhood — no local restrictions. In certain neighbourhoods of Valencia city moratoriums or restrictions apply that vary by area. We test feasibility before purchase.' },
      { question: 'Can I buy via a Spanish company instead of as an individual?', answer: 'Yes, in specific cases this can be advantageous — especially with several properties, high rental income or intention to restructure under a holding. It shifts the tax logic from non-resident IRPF to corporate tax (twenty-five per cent) and offers possibilities for deductible financing costs. Whether it is favourable in your case depends on your home-country tax position, financing structure and horizon.' },
      { question: 'How do you handle the purchase if I cannot be present in Spain?', answer: 'We work with a notarial power of attorney. You sign the power before a notary in your home country or at the Spanish consulate, with apostille. We then represent you before the Spanish notary for the purchase deed — and at the bank for the mortgage formation if applicable. For the NIE either physical presence at a consulate is required, or a separate NIE power of attorney.' },
      { question: 'Do you cooperate with my agent or lawyer at home?', answer: 'Yes. For our international investors, alignment with the agent (on conditions) and the home-country adviser (on tax routing) is routine. We request correspondence consent and align on the essential points.' },
    ],
    s5Variant: 'available',
    s5Body:
      'Thirty-five pages on legal structure, tax consequences, inheritance implications and practical steps — drafted by our advisers. Available in four languages, free of charge, after email registration.',
    s6: {
      title: 'A Dutch investor acquires a second home on the coast.',
      body: 'Investor from Amsterdam buys a holiday home in the province of Valencia, with intention of part-time rental. We arranged the NIE, performed legal due diligence on the property (title and charges), structured the acquisition for optimal non-resident tax position, drafted a testamentary clause with choice of Dutch inheritance law, and applied for the tourist rental registration. Lead time: six weeks from first consultation to notarial deed.',
    },
    s7: {
      heading: 'One or two senior advisers fluent in Dutch and English.',
      subkop:
        'Our investor clientele is predominantly Dutch, German and British. For your file we assign a fixed director at intake who speaks your language — and understands your home-country context.',
    },
    s8: {
      heading: 'Discuss your purchase in a first consultation — in your own language.',
      subkop: 'Thirty minutes in which we map your plans, the property and the structure, and indicate which disciplines your file touches.',
      whatsappMessage: 'Good day. I am considering a property investment in Spain and have a question.',
    },
  },

  'ondernemingen': {
    slug: 'ondernemingen',
    h1: 'You start or expand in Spain. What do we set up for you?',
    subkop:
      'Forming a Spanish company is four disciplines at once: legal form, tax regime, employment law and licence. We carry these as one file — for those starting out, for those opening a subsidiary from the Netherlands, Belgium, Germany or the UK, and for those professionalising their structure as autónomo.',
    s2Intro:
      'Beneath a Spanish company at least four — often five — disciplines converge. The legal form determines the tax regime. The tax regime affects the employment relationship with directors. The employment relationship touches social security. And over everything lie the licences for the business premises. We carry these as one file.',
    s2Disciplines: [
      'Company formation — legal form, articles, registrations',
      'Tax — corporate tax, VAT, tax routing with foreign parent',
      'Employment law — first contracts, collective-agreement application',
      'Licences — opening of business premises',
      'Accounting — set-up and ongoing recording',
      'Safety — when staff are involved',
    ],
    s3Items: [
      { serviceSlug: 'bedrijfsoprichting', lead: 'for legal form, articles and registrations.' },
      { serviceSlug: 'fiscaal-advies', lead: 'for corporate tax and international tax routing.' },
      { serviceSlug: 'arbeidsrecht', lead: 'for your first employment contracts.' },
      { serviceSlug: 'vergunningen', lead: 'for the opening licence of your premises.' },
      { serviceSlug: 'boekhouding', lead: 'for ongoing recording and annual accounts.' },
    ],
    s4: [
      { question: 'Which legal form fits a foreigner starting in Spain?', answer: 'In most cases the S.L. (Sociedad Limitada) — comparable to the Dutch BV or German GmbH. Minimum capital three thousand euros, limited liability, suitable for small to medium. For sole founders the S.L.U. exists. For larger structures or specific sectors an S.A. or cooperative may fit better — we determine this at intake based on your plans.' },
      { question: 'How long does a complete formation take?', answer: 'Four to six weeks from intake to operational registration in a standard file. Main delays: NIE application (ten to twenty working days), availability of notary and bank, and the speed at which founders provide powers and documents. With good preparation four weeks are achievable; with foreign founders not travelling, six weeks is realistic.' },
      { question: 'How does it work tax-wise if I expand my Dutch company to Spain?', answer: 'For a Dutch parent with a Spanish subsidiary the Dutch-Spanish tax treaty plus the EU parent-subsidiary directive applies. Dividends from Spanish subsidiary to Dutch parent are, under conditions, exempt from Spanish withholding tax. The Spanish subsidiary pays corporate tax of twenty-five per cent (reduced to fifteen per cent in the first two profitable years). The tax routing — internal transfer prices, intercompany loans, royalties — must be carefully structured; we coordinate with your Dutch adviser.' },
      { question: 'What are the actual labour costs of a Spanish employee?', answer: 'On top of the gross salary employer charges of about thirty to thirty-two per cent are added — mainly social security contributions. In addition: pagas extras (thirteenth and fourteenth month) where the collective agreement prescribes, holiday pay and any bonuses. For a reliable total labour cost calculation we look at your collective agreement and sectoral pattern.' },
      { question: 'Do I need a Spanish director or may the director live abroad?', answer: 'The director does not need to live in Spain but must hold an NIE. For specific positions — administrador único or solidario — an additional declaration may be required. In practice it works for the foreign entrepreneur to remain director; for operational management on site a Spanish procurador or operational director is often appointed.' },
      { question: 'What licence do I need for my business premises?', answer: 'Depending on activity and municipality: a declaración responsable (fast route, lighter activities) or a formal licencia de actividad (heavier activities). For manufacturing, storage of dangerous goods or hospitality an installation licence often applies as well. We assess this per location and municipality before signing the rent or purchase contract.' },
      { question: 'Can I operate as autónomo before forming an S.L.?', answer: 'Yes, and for some starting entrepreneurs that is the sensible route. Autónomo status is faster to obtain and has lower fixed costs. Above a certain revenue level — typically from fifty thousand euros net profit per year — an S.L. often becomes more tax-attractive. We accompany the transition when it makes sense.' },
      { question: 'Which deadlines should I know after formation?', answer: 'For an S.L. the most important fixed deadlines are: quarterly VAT (Modelo 303 — before the twentieth of the month after the quarter), quarterly IRPF on paid accounts (Modelo 111), advance corporate tax payments (Modelo 202 — April, October, December), annual corporate tax (Modelo 200 — before 25 July), annual accounts (filing within one month after AGM approval, typically before 30 July). We track this cycle per client.' },
    ],
    s5Variant: 'upcoming',
    s5Body:
      'A guide on setting up a business in Spain as a foreigner — with attention to legal form, tax routing and employment law — appears in autumn 2026. Leave your email address and we will notify you when it is available.',
    s6: {
      title: 'A German entrepreneur expands to Castellón.',
      body: 'Bavarian GmbH wishes a Spanish manufacturing subsidiary for the southern European market. We set up the S.L. structure as a 100% subsidiary, arranged the NIE for the directors, executed the notarial act by power of attorney, drafted the first four employment contracts, and arranged the opening licence for the production hall. Lead time: ten weeks from NIE application to operational opening.',
    },
    s7: {
      heading: 'Senior advisers who know your home-country context.',
      subkop:
        'Our business clientele is predominantly Dutch, German, Belgian and British. At intake we assign a fixed director who speaks your language and understands your home-country context — for alignment with your existing adviser and for understanding your business logic.',
    },
    s8: {
      heading: 'Discuss your formation or expansion in a first consultation.',
      subkop: 'Thirty minutes in which we map your plans, desired structure and lead time — and indicate whether we are the right firm for your file.',
      whatsappMessage: 'Good day. I would like to set up a business in Spain and have a question.',
    },
  },

  'internationale-residenten': {
    slug: 'internationale-residenten',
    h1: 'You live in Spain. What do we arrange for you?',
    subkop:
      'Living in Spain places you, sooner or later, before a Spanish question: a return you do not know, an inheritance with cross-border consequences, a Modelo 720 obligation, an autónomo structure that no longer fits, or a conflict with employer or supplier. We support you in your own language, from Spanish expertise.',
    s2Intro:
      'An international resident has a different question to a Spanish individual. Foreign pensions, foreign assets, dual residency context, international inheritances, non-Spanish employment contracts — each element requires knowledge of Spanish law and the applicable treaty or European regulation.',
    s2Disciplines: [
      'Tax — IRPF, Modelo 720, wealth tax',
      'Legal — inheritance, contracts, private international law',
      'Employment — in employment conflict or self-employment question',
      'Data protection — when running a small business with customer data',
    ],
    s3Items: [
      { serviceSlug: 'fiscaal-advies', lead: 'for IRPF, Modelo 720 and inheritance tax.' },
      { serviceSlug: 'juridisch-advies', lead: 'for inheritance and private international law.' },
      { serviceSlug: 'arbeidsrecht', lead: 'in case of employment conflict.' },
      { serviceSlug: 'gegevensbescherming', lead: 'when running a small business.' },
    ],
    s4: [
      { question: 'When am I tax resident in Spain?', answer: 'You are tax resident when you spend more than one hundred and eighty-three days per calendar year in Spain, or when your economic or vital centre lies in Spain, or when your spouse and minor children live in Spain. Any one of the three is sufficient. Residency leads to worldwide tax liability in Spain — your foreign income and wealth are included, with crediting under tax treaties.' },
      { question: 'What is Modelo 720 and must I file?', answer: 'Modelo 720 is a mandatory informative return for Spanish residents with foreign assets above fifty thousand euros per category: bank accounts, securities and life insurance, or real estate. Filed before 31 March in respect of the position as at 31 December of the previous year. The old penalties for late filing have been limited by an EU ruling, but the filing obligation itself remains fully in force.' },
      { question: 'How does inheritance tax work for me as a foreigner in Spain?', answer: 'Inheritance tax is levied regionally. In the Valencia region — for those resident here — a substantial exemption applies between parents, children and partner, plus a bonification of up to ninety-nine per cent on the remaining tax under conditions. For inheritances from the home country specific crediting rules apply under the relevant tax treaty. Good testamentary planning — Spanish will with choice of law — substantially reduces the risk.' },
      { question: 'How is my foreign pension taxed in Spain?', answer: 'Under tax treaty. For a Dutch pension — depending on the type — taxation often falls in the Netherlands (e.g. AOW partly and corporate pensions under conditions) and in Spain for other components, with crediting to avoid double taxation. For British, German and French pensions own rules apply. This requires thorough assessment per client — there is no general rule.' },
      { question: 'I work as autónomo. Can it be more tax-efficient?', answer: 'For autónomos with substantial net profit — typically from fifty thousand euros per year — an S.L. often becomes more tax-attractive. Arguments: corporate tax of twenty-five per cent (versus IRPF rates that scale higher), deductible business costs, limited liability and dividend strategy options. We calculate it on your specific situation and the tax consequences in your home country.' },
      { question: 'What if I have a conflict with my employer?', answer: 'Spanish employment law offers foreign workers the same protection as Spanish workers. For dismissal you consider unjust, a deadline of twenty working days applies to challenge via SMAC conciliation and — without resolution — appeal to the Juzgado de lo Social. Speed is crucial — deadlines are fatal. We assess your case in a first consultation.' },
      { question: 'I receive a Spanish inheritance as a Dutchman. What do I arrange?', answer: 'A Spanish inheritance for a Dutch heir requires: declaration of heirs (Spanish will or, in absence, declaración de herederos), acceptance before a Spanish notary (possible by power of attorney), inheritance tax filing within six months, and — for property — transfer in the Property Register. We handle the complete path, with alignment with your Dutch adviser if desired.' },
      { question: 'Which documents do I need to start a file with you?', answer: 'For a first consultation usually sufficient: NIE or passport, brief description of your situation, and relevant recent documents (latest return, letter from an authority, deed of sale). At intake we discuss what is additionally needed. For ongoing files: better too many documents than too few — it speeds up the assessment.' },
      { question: 'Do you cooperate with my adviser in the Netherlands or the UK?', answer: 'Yes. For our international residents, alignment with the home-country adviser is routine. We request power of attorney and correspondence consent and align on the essential points — tax routing, inheritance, social security.' },
      { question: 'How much does a first consultation cost?', answer: 'A first consultation of thirty minutes costs seventy-five euros. On follow-up engagement that amount is offset against the first invoice. The consultation is consciously paid to ensure mutual seriousness — and to give you an answer to your concrete question without sales talk.' },
    ],
    s5Variant: 'upcoming',
    s5Body:
      'A guide on living in Spain as a foreigner — with attention to taxation, inheritance and employment law — appears in autumn 2026. Leave your email address and we will notify you when it is available.',
    s6: {
      title: 'A British retiree regularises his tax position after relocating to Alicante.',
      body: 'British retiree relocates after retirement to the Costa Blanca and becomes tax resident in Spain. We drafted his first IRPF — paying attention to the UK-Spain treaty on pension income —, arranged the Modelo 720 declaration of his British investment portfolio and ISAs, and filed wealth tax for the part of his estate above the Valencian threshold. First-year lead time: six weeks.',
    },
    s7: {
      heading: 'Senior advisers in four languages, with international file experience.',
      subkop:
        'Our resident clientele is predominantly Dutch, British, German and Belgian. At intake we assign a fixed director who speaks your language and understands your home-country context.',
    },
    s8: {
      heading: 'Discuss your matter in a first consultation — in your own language.',
      subkop: 'Thirty minutes in which we map your situation and indicate the next step.',
      whatsappMessage: 'Good day. I live in Spain and have a question about my situation.',
    },
  },
};
