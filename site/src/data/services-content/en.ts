/**
 * Full service content (EN) — draft translation, requires native review.
 * Identical structure to nl.ts.
 */
import type { ServicePageContent } from './nl';

export const SERVICES_CONTENT: Record<string, ServicePageContent> = {
  /* Service 1 — Company formation */
  'bedrijfsoprichting': {
    slug: 'bedrijfsoprichting',
    h1: 'Company formation at López & Mora is the full set-up of your company in Spain — from legal form and NIE to tax registration and first employment contract.',
    subkop:
      'For domestic entrepreneurs, foreign investors entering Spain and existing businesses professionalising their structure.',
    d2Body:
      'Forming a company in Spain requires six successive steps: NIE for foreign founders, name reservation at the Central Mercantile Register, articles of incorporation before a notary, VAT and corporate tax registration with the tax authority, registration at the regional Mercantile Register and enrolment in the social security system. López & Mora carries out these six steps as one file — in an average lead time of four to six weeks.',
    d3Intro:
      'Our guidance in company formation covers the legal, tax and administrative preparation as well as the execution up to operational start.',
    d3Items: [
      { title: 'NIE application for foreign founders.', body: 'Guidance in obtaining the Número de Identidad de Extranjero — required for every foreigner forming a company in Spain.' },
      { title: 'Choice of legal form and capital structure.', body: 'Advice on S.L., S.L.U., S.A., cooperative or autónomo, based on your activity, tax position and growth plans.' },
      { title: 'Name reservation and articles.', body: 'Reservation of the company name at the Central Mercantile Register and drafting of the articles of incorporation for the notary.' },
      { title: 'Notarial act.', body: 'Guidance through the notarial act and, where desired, representation by power of attorney for founders not physically in Spain.' },
      { title: 'Tax registrations.', body: 'Application for the CIF (tax number), VAT registration, corporate tax registration and, where relevant, registration as an intra-community operator (VIES).' },
      { title: 'Mercantile Register registration.', body: 'Registration at the regional Registro Mercantil of Valencia, Castellón or Alicante.' },
      { title: 'Social security registration.', body: 'Enrolment of directors and first employees in the Spanish social security system.' },
      { title: 'Bank account and first accounting.', body: 'Guidance in opening a corporate bank account and setting up the first accounting under the Spanish General Accounting Plan.' },
    ],
    d4: [
      { eyebrow: 'Investor', body: 'Foreign investor forming a Spanish company as a holding vehicle for property or investments. Asks above all for tax optimisation and legal protection.' },
      { eyebrow: 'Business', body: 'Foreign entrepreneur forming a subsidiary for an existing Dutch, Belgian or German company. Asks for tax alignment between both entities and first employment contracts.' },
      { eyebrow: 'Resident', body: 'Foreigner working in Spain as autónomo who wants to professionalise the structure into an S.L. — usually to limit liability and improve the tax regime.' },
    ],
    d5: [
      { title: 'Intake.', body: 'A first consultation of thirty minutes in which we map your situation, goals and context.' },
      { title: 'File construction.', body: 'We compose the full file — legal form, articles, tax strategy — and submit it for approval.' },
      { title: 'Execution.', body: 'The notarial act, registrations and bank account are executed by us. You sign where needed; we do the rest.' },
      { title: 'Continuity.', body: 'After operational start we remain available for ongoing accounting, tax policy and employment law — under the same direction.' },
    ],
    d6: {
      title: 'A German manufacturing business opens a subsidiary in Castellón.',
      body: 'Bavarian GmbH wishes a Spanish manufacturing subsidiary for the southern European market. We set up the S.L. structure as a 100% subsidiary, arranged the NIE for the two directors, executed the notarial act by power of attorney (founders remained in Germany), drafted the first four employment contracts and arranged the opening licence for the production hall. Lead time from NIE application to operational opening: ten weeks. Disciplines involved: company formation, tax, employment, licences.',
    },
    d7: [
      { question: 'Do I need an NIE before I can form a Spanish company?', answer: 'Yes. Every foreign founder — director or shareholder with an interest from twenty-five per cent — needs an NIE before the notarial act can be signed. We arrange the NIE application in the same phase as the name reservation, so both steps run in parallel. Average lead time for an NIE is ten to twenty working days, depending on whether you apply in Spain or via a Spanish consulate in your home country.' },
      { question: 'Which legal form fits a foreign entrepreneur starting in Spain?', answer: 'In most cases the S.L. (Sociedad Limitada) — comparable to the Dutch BV or German GmbH. The minimum capital is three thousand euros, liability is limited to the capital, and the regime suits both small and medium-sized enterprises. For sole founders the S.L.U. (unipersonal) exists. For specific sectors or larger structures an S.A. or cooperative may fit better — we discuss this in the intake.' },
      { question: 'Can I form a Spanish company without travelling to Spain physically?', answer: 'Yes, via a notarial power of attorney to our advisers. You sign the power before a notary in your home country or at the Spanish consulate, with apostille. We then represent you before the Spanish notary for the notarial act. For the NIE application either your physical presence at a Spanish consulate is required, or a separate power specifically for the NIE.' },
      { question: 'How long does the full formation process take?', answer: 'For a standard file four to six weeks is realistic — from intake to full operational registration. Lead time depends mainly on the NIE application (ten to twenty working days), the availability of notary and bank, and the speed at which founders supply powers and documents. Accelerated tracks are possible for specific forms, such as formation via the CIRCE platform.' },
      { question: 'What tax consequences does forming a Spanish subsidiary have for my foreign parent company?', answer: 'This depends largely on the tax treaty between Spain and your parent’s country. For the Netherlands, Belgium, Germany and France parent-subsidiary regimes apply that largely prevent double taxation on distributed dividends. For the Spanish subsidiary corporate tax of twenty-five per cent applies on the profit (reduced rate of fifteen per cent during the first two profitable years for new entities, under conditions). We set up the tax routing in the intake and align with your existing adviser at home.' },
      { question: 'What are the minimum requirements regarding management and shareholding?', answer: 'An S.L. requires at least one director and one shareholder — they may be the same person. Directors do not need to live in Spain but must hold an NIE. Shareholding may also be held by foreign companies. For cooperative forms different minima apply — we cover those on the Cooperatives page.' },
      { question: 'What does forming a company in Spain cost?', answer: 'The fixed costs — notary, mercantile register, tax registrations — for a standard S.L. usually amount to five hundred to eight hundred euros. On top of that the formation capital of three thousand euros for an S.L. (which remains the company’s property, not a cost). Our fee we discuss in the first consultation based on complexity — international files with multiple founders or holding structures sit higher than a single-person S.L.U.' },
    ],
    d8: 'Valid as of 01.05.2026. Tax and legal regulations evolve. Consult López & Mora for your current situation.',
    d9: {
      heading: 'Discuss your formation process in a first consultation.',
      subkop: 'Thirty minutes in which we map your situation, legal form and lead time — and indicate whether we are the right firm for your file.',
      whatsappMessage: 'Good day. I have a question about company formation in Spain.',
    },
    d10: [
      { slug: 'fiscaal-advies', lead: 'for the tax structure between parent and Spanish subsidiary.' },
      { slug: 'arbeidsrecht', lead: 'for your first employment contracts and payroll.' },
      { slug: 'vergunningen', lead: 'for the opening licence of your premises.' },
    ],
  },

  /* Service 2 — Tax advisory */
  'fiscaal-advies': {
    slug: 'fiscaal-advies',
    h1: 'Tax advisory at López & Mora is the integral direction of your tax position in Spain — for individuals, businesses and international residents.',
    subkop: 'From a one-off return to a multi-year strategy. Our advisers carry one tax file per client and align with your legal, accounting and — where applicable — foreign advisers.',
    d2Body: 'Tax advisory in Spain typically touches four regimes at once for our clients: IRPF (income tax for residents and non-residents), corporate tax for businesses, Modelo 720 for the wealth declaration of foreign assets, and VAT. López & Mora handles these four — plus inheritance tax, wealth tax and local levies — as one coherent tax file per client.',
    d3Items: [
      { title: 'IRPF for residents and non-residents.', body: 'Annual income tax for those resident in Spain and for foreigners with Spanish income or property.' },
      { title: 'Corporate tax (Impuesto sobre Sociedades).', body: 'Returns, advance payments and strategy for S.L., S.A. and cooperatives.' },
      { title: 'Modelo 720 — wealth declaration of foreign assets.', body: 'Mandatory return for Spanish residents with foreign assets above fifty thousand euros per category.' },
      { title: 'VAT (IVA) and intra-community transactions.', body: 'Periodic returns, registration as VIES operator, handling of special rates and exemptions.' },
      { title: 'Inheritance and gift tax.', body: 'Guidance in inheritances and gifts — often with international components for our resident clientele.' },
      { title: 'Wealth tax (Impuesto sobre el Patrimonio).', body: 'For wealth above the regional threshold — the Valencia region applies its own rates and exemptions.' },
      { title: 'Plusvalía municipal and IBI.', body: 'Local taxes on property ownership and transfer.' },
      { title: 'Tax rulings and appeals.', body: 'Prior consultations with the tax authority and representation in objection and appeal procedures.' },
    ],
    d4: [
      { eyebrow: 'Investor', body: 'Foreign property investor receiving Spanish rental income who must file IRPF non-resident. Asks for optimisation of deductible costs and alignment with the home-country tax return.' },
      { eyebrow: 'Business', body: 'Spanish S.L. that places its corporate tax, quarterly VAT and year-end closure at one firm. Asks for continuity throughout the year, not separate returns.' },
      { eyebrow: 'Resident', body: 'International resident in Spain with Modelo 720 obligations, a foreign pension and possibly a Spanish inheritance ahead. Asks for thorough knowledge of the Spanish system as well as the international context.' },
    ],
    d5: [
      { title: 'Intake.', body: 'We map your tax position — residency, income sources, wealth, obligations, deadlines.' },
      { title: 'File construction.', body: 'A multi-year tax file is drafted and updated annually. Filing deadlines are tracked by us.' },
      { title: 'Execution.', body: 'Returns, declarations and registrations are drafted by us, submitted for approval and filed.' },
      { title: 'Continuity.', body: 'We follow regulatory changes that affect your position and inform you proactively.' },
    ],
    d6: {
      title: 'A British retiree regularises his tax position after relocating to Alicante.',
      body: 'British retiree relocates after retirement to the Costa Blanca and becomes tax resident in Spain. We drafted his first IRPF — paying attention to the UK-Spain treaty on pension income —, arranged the Modelo 720 declaration of his British investment portfolio and ISAs, and filed wealth tax for the part of his estate above the Valencian threshold. First-year lead time: six weeks from intake to filed returns.',
    },
    d7: [
      { question: 'When am I tax resident in Spain?', answer: 'You are tax resident in Spain when you spend more than one hundred and eighty-three days per calendar year in Spain, or when your economic or vital centre lies in Spain, or when your spouse and minor children live in Spain. Any one of the three is sufficient. Residency leads to worldwide tax liability in Spain — your foreign income and wealth are included, with crediting under tax treaties.' },
      { question: 'What is Modelo 720 and when must I file it?', answer: 'Modelo 720 is a mandatory informative return for Spanish residents with foreign assets above fifty thousand euros in any of three categories: bank accounts, securities and life insurance, or real estate. Filed before 31 March in respect of the position as at 31 December of the previous year. Since 2022 the old penalties for late filing have been limited by a Court of Justice of the EU ruling, but the filing obligation itself remains fully in force.' },
      { question: 'How does the IRPF return work for non-residents with Spanish property?', answer: 'Non-residents with property in Spain are subject to filing via Modelo 210. For own use a notional rental income applies (one point one or two per cent of the cadastral value, depending on when it was last reviewed) at twenty-four per cent (nineteen per cent for EU/EEA residents). For rental, actual rental income minus deductible costs applies — for EU/EEA residents the net amount at nineteen per cent.' },
      { question: 'What corporate tax rate applies to my Spanish S.L.?', answer: 'The general rate is twenty-five per cent. Newly formed companies enjoy, during the first two profitable years, a reduced rate of fifteen per cent. For cooperatives, micro-businesses and specific sectors different rates apply. We file the return via Modelo 200 and the advance payments via Modelo 202.' },
      { question: 'How is inheritance tax calculated in the Valencia region?', answer: 'Inheritance tax in Spain is levied regionally and the Valencia region applies its own rates and exemptions that differ from the national regime. Between parents, children and partner a substantial exemption currently applies (up to one hundred thousand euros per heir) and a bonification of up to ninety-nine per cent on the remaining tax under conditions. For more distant family and third parties heavier rates apply. International inheritances — for example a foreign deceased with Spanish heirs — require separate assessment.' },
      { question: 'Can you align with my tax adviser in the Netherlands or Germany?', answer: 'Yes. For our international residents and investors, alignment with the home-country adviser is routine. We request a power of attorney and correspondence consent and align the tax routing of income, dividends and wealth so that double taxation is avoided under the applicable treaty.' },
      { question: 'How do you handle my Spanish filing deadlines?', answer: 'We maintain an internal tax calendar per client, based on your situation. We flag deadlines at least four weeks ahead, request supplementary documents in time, and confirm filing by email. For ongoing companies we follow the quarterly and annual cycle; for individuals at minimum the annual IRPF cycle.' },
    ],
    d8: 'Valid as of 01.05.2026. Tax regulations evolve. Consult López & Mora for your current situation.',
    d9: {
      heading: 'Discuss your tax matter in a first consultation.',
      subkop: 'Thirty minutes in which we map your tax position and obligations, and indicate which path — one-off return or multi-year direction — fits you.',
      whatsappMessage: 'Good day. I have a question about tax advisory.',
    },
    d10: [
      { slug: 'boekhouding', lead: 'for ongoing recording and annual accounts of your business.' },
      { slug: 'juridisch-advies', lead: 'in inheritance matters and contractual structure.' },
      { slug: 'bedrijfsoprichting', lead: 'when tax optimisation via a different legal form is desired.' },
    ],
  },

  /* Service 3 — Accounting */
  'boekhouding': {
    slug: 'boekhouding',
    h1: 'Accounting at López & Mora is the ongoing recording of your company under the Spanish General Accounting Plan, with the connection to international reporting standards where desired.',
    subkop: 'For S.L., S.A., cooperatives and foreign companies with a Spanish branch that wish to centralise their accounting, annual accounts and periodic returns at one firm.',
    d2Body: 'Accounting for a Spanish company follows the Plan General de Contabilidad (PGC) and has four fixed reporting moments per year: quarterly VAT, advance corporate tax, annual accounts (within three months after financial year end) and filing at the Mercantile Register (within one month after approval). López & Mora performs this cycle in full — from daily recording to filing — and aligns with your existing foreign adviser where desirable.',
    d3Items: [
      { title: 'Daily accounting.', body: 'Processing of purchase and sales invoices, bank transactions, expense claims and intercompany entries.' },
      { title: 'VAT returns.', body: 'Modelo 303 (quarterly), Modelo 390 (annual), Modelo 349 (intra-community transactions) and Modelo 347 (annual overview of domestic transactions).' },
      { title: 'Payroll integration.', body: 'Processing of payroll journals — based on payslips supplied by the employment-law adviser or your own administration.' },
      { title: 'Interim closures.', body: 'Monthly and quarterly reports for management and foreign parents.' },
      { title: 'Annual accounts under PGC.', body: 'Drafting balance sheet, profit and loss account, cash-flow statement and notes under the Spanish General Accounting Plan.' },
      { title: 'Management report and filing.', body: 'Guidance through the general meeting, drafting of the management report, filing at the Mercantile Register.' },
      { title: 'Bank reconciliations.', body: 'Periodic reconciliation of all bank accounts and cash positions.' },
      { title: 'International reporting connection.', body: 'Conversion to IFRS or Dutch/German/Belgian format for consolidation with the foreign parent company.' },
    ],
    d4: [
      { eyebrow: 'Business', body: 'Spanish S.L. that fully outsources its accounting, including quarterly VAT and annual accounts. Asks for continuity and proactive deadline tracking.' },
      { eyebrow: 'International subsidiary', body: 'Spanish branch of a Dutch, German or Belgian company. Asks for Spanish PGC compliance and reporting in the format used by the foreign parent.' },
      { eyebrow: 'Cooperative', body: 'Coop.V with its own accounting particularities (FRC, FEP funds, member accounts). Asks for knowledge of the cooperative regime — one of our historical specialisms.' },
    ],
    d5: [
      { title: 'Intake.', body: 'We assess your current accounting, outstanding returns and filing status.' },
      { title: 'File construction.', body: 'We set up the client file, link your bank accounts and align the reporting cycle.' },
      { title: 'Execution.', body: 'Monthly processing, quarterly returns and year-end under fixed direction.' },
      { title: 'Continuity.', body: 'A fixed contact per client, with substantive coordination on changes in regulation or structure.' },
    ],
    d6: {
      title: 'A Dutch holding consolidates its Spanish subsidiary.',
      body: 'Dutch parent company with a Spanish manufacturing subsidiary wants monthly reporting in Dutch format for consolidation, while preserving Spanish PGC compliance for local filing. We perform the Spanish accounting in full, deliver a monthly conversion layer to Dutch format with variance analysis, and align annually with the Dutch auditor for consolidation. Implementation lead time: six weeks; ongoing thereafter.',
    },
    d7: [
      { question: 'What deadlines apply for annual accounts and filing in Spain?', answer: 'The annual accounts must be drawn up within three months after financial year end by the board, approved within six months by the general meeting, and filed within one month after approval at the regional Mercantile Register. For a financial year equal to the calendar year that means: drawing up before 31 March, approval before 30 June, filing before 30 July. Late filing leads to blocking of the Mercantile Register for your company.' },
      { question: 'Can my foreign parent company receive monthly reporting in its own format?', answer: 'Yes. We keep accounting under Spanish PGC and deliver a parallel conversion layer to the desired reporting standard — Dutch, German HGB, Belgian BAS or IFRS. The conversion is prepared monthly or per quarter, with explicit variance analysis where Spanish and foreign norms differ.' },
      { question: 'How does the VAT return work for a Spanish S.L. with intra-community transactions?', answer: 'Spanish companies that supply goods or services within the EU register as VIES operators. The filing cycle includes Modelo 303 (quarterly VAT), Modelo 349 (intra-community transactions — quarterly or monthly depending on volume) and Modelo 390 (annual overview). We carry out registration and returns and flag unusual transaction patterns that need attention.' },
      { question: 'Do you work with digital bank links?', answer: 'Yes. We connect via secure API with most Spanish and international banks for automatic import of bank transactions. This reduces errors and speeds up reconciliation. For banks without API we work with periodic statement imports.' },
      { question: 'Which accounting software do you use?', answer: 'We work with professional Spanish accounting software that supports PGC and the official filing formats. For clients with specific wishes — synchronisation with SAP, Exact or another package at the parent — we build custom integrations.' },
      { question: 'What if my previous accountant left a backlog?', answer: 'In the intake we assess the current state: outstanding returns, unprocessed invoices, undeposited annual accounts. We draw up a catch-up plan with clear costs and lead time and, where needed, a request for extension or regularisation with the tax authority and Mercantile Register.' },
    ],
    d8: 'Valid as of 01.05.2026. Accounting and tax regulations evolve. Consult López & Mora for your current situation.',
    d9: {
      heading: 'Discuss your accounting question in a first consultation.',
      subkop: 'Thirty minutes in which we map your current accounting, outstanding obligations and desired reporting cycle.',
      whatsappMessage: 'Good day. I have a question about accounting for my business.',
    },
    d10: [
      { slug: 'fiscaal-advies', lead: 'for optimisation of corporate tax and VAT position.' },
      { slug: 'arbeidsrecht', lead: 'for payroll administration and integration with the payroll journal.' },
      { slug: 'bedrijfsoprichting', lead: 'on change of legal form or merger.' },
    ],
  },

  /* Service 4 — Employment law */
  'arbeidsrecht': {
    slug: 'arbeidsrecht',
    h1: 'Employment law at López & Mora covers the legal and administrative guidance of the entire employer-employee path — from contract to closure.',
    subkop: 'For businesses hiring their first staff, growing organisations with complex contract structures and employers facing dismissal, conflict or inspection.',
    d2Body: 'Spanish employment law is heavily regulated: fixed contract forms, mandatory collective agreement provisions per sector, strict dismissal procedures and an active Labour Inspectorate. López & Mora drafts employment contracts within the applicable collective agreement framework, handles payroll and social security filings, supports dismissal files, and represents employers in disputes and inspections.',
    d3Items: [
      { title: 'Employment contracts.', body: 'Permanent, temporary, part-time, training, internship, seasonal-permanent — drafted within the applicable sector collective agreement.' },
      { title: 'Payroll administration.', body: 'Monthly payslips, social security filings (TC1/TC2), IRPF withholdings and annual Modelo 190.' },
      { title: 'Collective-agreement application.', body: 'Identification of the proper sector collective agreement and interpretation of pay scales, seniority and special provisions.' },
      { title: 'Dismissal and termination.', body: 'Disciplinary dismissal, objective dismissal, collective dismissal, termination by mutual agreement.' },
      { title: 'Leave files.', body: 'Parental, sick, incapacity, prolonged absence.' },
      { title: 'Labour Inspectorate representation.', body: 'Assistance in inspections, response to requests, follow-up of warnings and fines.' },
      { title: 'Disputes and labour court.', body: 'Representation in conciliation (SMAC) and at the Juzgado de lo Social.' },
      { title: 'International posting.', body: 'A1 forms, dual social security, posting arrangements for workers between Spain and abroad.' },
    ],
    d4: [
      { eyebrow: 'Business in formation', body: 'Foreign entrepreneur setting up first Spanish employment contracts. Asks for guidance on legal-form choice, salary components and collective-agreement application.' },
      { eyebrow: 'Growing SME', body: 'Existing S.L. that wants to scale its HR policy — standardised contracts, bonus structures, work rules.' },
      { eyebrow: 'Employer with conflict', body: 'Business facing disciplinary dismissal, an employee claim or an inspection investigation. Asks for swift, experienced legal support.' },
    ],
    d5: [
      { title: 'Intake.', body: 'We assess your workforce, existing contracts, collective-agreement application and any ongoing matters.' },
      { title: 'File construction.', body: 'Where needed we draft new contract templates, work rules and procedures for leave and dismissal.' },
      { title: 'Execution.', body: 'Payroll administration, social security filings and legal files are handled by us.' },
      { title: 'Continuity.', body: 'Fixed contact per client, with proactive flagging of changes in collective agreement or labour regulation.' },
    ],
    d6: {
      title: 'A hospitality business structures its summer-season staff.',
      body: 'Restaurant group with three coastal locations works with a mix of permanent and seasonal staff. We assessed the existing contract base for collective-agreement compliance, revised the seasonal and part-time contracts to the correct fijo-discontinuo form, performed payroll for the low season, and supported one ongoing dismissal file to a successful conciliation at the SMAC. Implementation lead time: three months; ongoing thereafter.',
    },
    d7: [
      { question: 'Which contract form fits my new employee?', answer: 'Since the 2022 labour reform Spanish contracts have been reduced to three main forms: the indefinite-term contract (the standard), the temporary contract (only allowed in two cases — production circumstances and substitution) and the training contract. For seasonal work the fijo-discontinuo form applies — an indefinite contract with cyclical activation. The right choice depends on your activity, your collective agreement and the nature of the work.' },
      { question: 'What costs come on top of the gross salary?', answer: 'Employer charges in Spain amount to roughly thirty to thirty-two per cent of the gross salary, mainly social security contributions. On top of that — depending on the collective agreement — possible bonuses, the thirteenth and fourteenth month (pagas extras), holiday pay and collective-agreement allowances. For a reliable total labour cost calculation we look at your collective agreement and sectoral pattern in the first consultation.' },
      { question: 'How does dismissal work in Spain?', answer: 'Spanish employment law knows three forms of dismissal: disciplinary (for serious misconduct, without compensation), objective (for economic reasons, with twenty days’ pay per year of service up to a maximum of twelve months) and — when contested — declared unfair dismissal (thirty-three days’ pay per year of service, or reinstatement). The right route and risk assessment we determine in a specific file; good preparation of the dismissal file often prevents a finding of unfairness.' },
      { question: 'What should I know about the Spanish collective agreement for my sector?', answer: 'Almost every sector in Spain falls under a mandatory collective agreement — convenio colectivo — that prescribes pay scales, working hours, holidays, thirteenth and fourteenth month and special allowances. Collective agreements are concluded nationally, regionally or provincially and apply to all employers in the sector, not only members of employer associations. We identify the applicable agreement and apply the pay scales correctly.' },
      { question: 'What if the Labour Inspectorate visits?', answer: 'On a visit or letter from the Inspección de Trabajo strict response deadlines apply, often between ten and fifteen working days. The inspector may turn up unannounced or request information in writing. We advise clients to inform us immediately — we assess the request, draft the response and, where necessary, represent you during the inspection visit.' },
      { question: 'Can you draft contracts in Dutch, German or English?', answer: 'The employment contract itself must be drawn up in Spanish for legal validity in Spain. We deliver a parallel translation into Dutch, German or English — for the employee’s understanding or for alignment with the foreign parent. In case of conflict the Spanish version prevails.' },
    ],
    d8: 'Valid as of 01.05.2026. Employment law and collective agreements evolve. Consult López & Mora for your current situation.',
    d9: {
      heading: 'Discuss your employment-law question in a first consultation.',
      subkop: 'Thirty minutes in which we map your situation — contract choice, dismissal file or inspection — and indicate the next step.',
      whatsappMessage: 'Good day. I have a question about Spanish employment law.',
    },
    d10: [
      { slug: 'boekhouding', lead: 'for processing payroll journals and social charges.' },
      { slug: 'arbo-prl', lead: 'for the mandatory risk assessment per workplace.' },
      { slug: 'bedrijfsoprichting', lead: 'when forming your first Spanish company.' },
    ],
  },

  /* Service 5 — Legal advisory */
  'juridisch-advies': {
    slug: 'juridisch-advies',
    h1: 'Legal advisory at López & Mora is integral guidance on civil, contractual and commercial matters — for individuals, businesses and international residents.',
    subkop: 'With particular attention to cross-border files where Spanish law and foreign jurisdiction meet: inheritances, real-estate transactions, commercial contracts and civil disputes.',
    d2Body: 'Legal questions in an international context — a Spanish inheritance for a Dutch heir, a property purchase with foreign financing, a commercial contract between a Spanish S.L. and a German supplier — require simultaneous knowledge of Spanish law and the European framework on applicable law. López & Mora handles these files from Spain, with explicit alignment with foreign advisers where needed.',
    d3Items: [
      { title: 'Contract law.', body: 'Drafting, reviewing and negotiating sale-purchase, lease, services, distribution, confidentiality and cooperation agreements.' },
      { title: 'Real-estate law.', body: 'Legal due diligence on purchase, mortgage construction, transfer of ownership, co-ownership and rental disputes.' },
      { title: 'Inheritance law.', body: 'Spanish and international inheritances, wills, forced shares, gifts and inheritance clauses in purchase deeds.' },
      { title: 'Family law.', body: 'Divorce, matrimonial property regime, international recognition of acts and judgments.' },
      { title: 'Commercial law.', body: 'Shareholder agreements, director liability, articles amendments, mergers and acquisitions of SME size.' },
      { title: 'Dispute resolution.', body: 'Out-of-court negotiation, arbitration and — where necessary — civil proceedings.' },
      { title: 'International jurisdiction.', body: 'Applicable law and competent court in cross-border files under EU regulations (Brussels I bis, Rome I, Rome IV).' },
    ],
    d4: [
      { eyebrow: 'Investor', body: 'Foreign buyer of Spanish property who wants legal due diligence before signing. Asks for control over title, charges and municipal licence status.' },
      { eyebrow: 'Business', body: 'Spanish S.L. that wants to professionally structure its commercial contracts with foreign suppliers and customers. Asks for standard models and negotiation of deviating files.' },
      { eyebrow: 'Resident', body: 'International resident receiving a Spanish inheritance or adapting their will to a new residency situation. Asks for knowledge of Spanish inheritance law and the European Succession Regulation.' },
    ],
    d5: [
      { title: 'Intake.', body: 'We map your legal question, any counterparty and relevant deadlines.' },
      { title: 'File construction.', body: 'We draft a written advice or build the file for negotiation, contract conclusion or proceedings.' },
      { title: 'Execution.', body: 'Negotiations, deeds and proceedings are conducted by us, in alignment with you and — where needed — your foreign adviser.' },
      { title: 'Continuity.', body: 'For clients with an ongoing relationship we remain available for follow-up and signalling.' },
    ],
    d6: {
      title: 'A Dutch heir handles a Spanish estate.',
      body: 'Heir in Utrecht inherits, after the death of a relative in Valencia, an apartment, a Spanish bank account and a tax obligation. We assessed the Spanish will against the European Succession Regulation, executed the acceptance of the inheritance before a Spanish notary (with power of attorney — the heir did not travel), transferred the apartment to the heir, and aligned with our tax adviser for the inheritance-tax filing. Lead time: ten weeks.',
    },
    d7: [
      { question: 'Which law applies to my Spanish property purchase if I live in the Netherlands?', answer: 'The transfer of ownership of Spanish real estate is always governed by Spanish law — real estate is governed by the law of the country where it is located (lex rei sitae). On the purchase agreement itself parties may make a choice of law under the Rome I Regulation, but in practice Spanish law is almost always chosen because the notarial deed and registration in the Spanish Property Register run under Spanish law.' },
      { question: 'What is the European Succession Regulation and how does it affect me?', answer: 'The European Succession Regulation (Regulation 650/2012) provides that your estate is governed by the law of the country of your last habitual residence — unless you expressly choose the law of your nationality. For a Dutch resident in Spain that means Spanish inheritance law by default, including the system of legítima (forced share for descendants). A choice of law for Dutch law is included in a will and is a regular component of our legal advisory to international residents.' },
      { question: 'What does property due diligence include?', answer: 'Our legal due diligence covers at minimum: title check via a current extract from the Property Register, mortgages and other charges, urban planning status (licence, year of construction, any deviations), community charges and outstanding fines, and — for urban property — confirmation that the property is declared habitable. For holiday rentals we additionally check the rental licence.' },
      { question: 'Can I make a Spanish will as a foreigner?', answer: 'Yes. Foreigners living in Spain — or holding Spanish assets — often make a Spanish will. This may be a notarial will (the most common form) or a holographic will (handwritten). We draft the will with a choice of law for your nationality (if desired) and arrange registration in the Spanish wills register.' },
      { question: 'What do you do if the counterparty does not want to cooperate in an amicable solution?', answer: 'We choose proceedings only when an amicable solution is not feasible or not in your interest. If proceedings become necessary, we handle civil cases at the regular Juzgado de Primera Instancia of the competent district; for commercial disputes the Juzgado de lo Mercantil is competent. For international-law issues we determine the competent court in advance under Brussels I bis.' },
      { question: 'Do you cooperate with lawyers in the Netherlands, Germany or the UK?', answer: 'For cross-border files we regularly cooperate with lawyers in the client’s home country — for a coordinated approach on tax, civil and family aspects. If you do not yet have an adviser at home, we have a network from which we can refer.' },
    ],
    d8: 'Valid as of 01.05.2026. Civil and international-law frameworks evolve. Consult López & Mora for your current situation.',
    d9: {
      heading: 'Discuss your legal question in a first consultation.',
      subkop: 'Thirty minutes in which we map your matter, the parties and deadlines and determine the legal route.',
      whatsappMessage: 'Good day. I have a legal question.',
    },
    d10: [
      { slug: 'fiscaal-advies', lead: 'in inheritance and property transactions.' },
      { slug: 'vergunningen', lead: 'when buying property for business use.' },
      { slug: 'bedrijfsoprichting', lead: 'on share transfer or articles amendment.' },
    ],
  },

  /* Service 6 — Financial advisory */
  'financieel-advies': {
    slug: 'financieel-advies',
    h1: 'Financial advisory at López & Mora is the strategic support in financial planning, viability and investment structure for businesses and individuals.',
    subkop: 'No wealth management, no brokerage. Yes: cash-flow models, business plans, viability studies, financing structures and the financial side of investment and growth decisions.',
    d2Body: 'Whoever starts, expands or acquires a business benefits from financial advisory that goes beyond accounting. López & Mora drafts cash-flow models, assesses investment decisions on payback period and risk, structures the financing need between equity and debt, and delivers business plans that meet the requirements of banks and subsidy providers. No advice on individual investments or securities — for that a separate licence is required which we do not hold.',
    d3Items: [
      { title: 'Cash-flow analysis and forecast.', body: 'Monthly and annual cash-flow models, scenario analysis and sensitivity analysis.' },
      { title: 'Business plan.', body: 'Drafting business plans for banks, investors, subsidy providers or internal decision-making.' },
      { title: 'Viability study.', body: 'Plan de viabilidad for restructuring, expansion or acquisition.' },
      { title: 'Financing structure.', body: 'Advice on the ratio between equity, bank financing, supplier credit and alternative financing.' },
      { title: 'Investment analysis.', body: 'Payback period, net present value, internal rate of return for concrete investment decisions.' },
      { title: 'Acquisition analysis.', body: 'Financial due diligence and valuation in SME-size buy or sell.' },
      { title: 'Periodic financial reporting.', body: 'Monthly or quarterly reporting with KPIs, variances and management points.' },
    ],
    d4: [
      { eyebrow: 'Growing entrepreneur', body: 'S.L. considering a second location, an investment or an acquisition who wants a substantiated financial assessment.' },
      { eyebrow: 'Existing business with financing need', body: 'Business applying for a bank credit, ICO loan or subsidy and needing a professional business plan.' },
      { eyebrow: 'Business in restructuring', body: 'Business needing a viability study for renegotiation with creditors, debt restructuring or strategic reorientation.' },
    ],
    d5: [
      { title: 'Intake.', body: 'We map your financial question, goal and intended use (internal decision, external financier, subsidy).' },
      { title: 'File construction.', body: 'We collect historical figures, market context and assumptions and draft the model or plan.' },
      { title: 'Execution.', body: 'The document is discussed with you, adjusted and — if for an external party — formally presented.' },
      { title: 'Continuity.', body: 'For clients with ongoing needs we provide periodic financial reporting and strategic follow-up.' },
    ],
    d6: {
      title: 'An SME finances its second location through an ICO loan.',
      body: 'Manufacturing S.L. wants to double capacity with a second location. We drafted the cash-flow forecast for the first five years of the new location, assessed the optimal ratio between own contribution and bank financing, wrote the business plan for the application of an ICO loan (Spanish state-guaranteed SME financing), and supported the presentation at the financing bank. Lead time: four weeks.',
    },
    d7: [
      { question: 'Do you give investment advice or asset management?', answer: 'No. Investment advice — concrete buy advice for securities, funds or crypto-assets — requires a licence from the Spanish financial markets authority (CNMV) which we do not hold. Our financial advisory focuses on the financial housekeeping of businesses and the financial side of business decisions, not personal investment portfolios.' },
      { question: 'What is a viability study and when is it needed?', answer: 'A viability study — plan de viabilidad — is a substantiated financial plan that demonstrates that a business can be profitable in the medium term under certain assumptions. Banks require it in credit restructuring, subsidy providers require it for multi-year support, and in insolvency proceedings (concurso) it is almost always required as the basis for a restructuring plan.' },
      { question: 'Do you work with Spanish banks for financing files?', answer: 'We draft the financing file and accompany you in the presentation. The choice of bank — and the final financing decision — remain with you. We have working relationships with the major Spanish banks (Santander, BBVA, CaixaBank, Sabadell) and the cooperative banks (Cajamar, Caja Rural) without exclusive ties to any one.' },
      { question: 'How detailed is your cash-flow model?', answer: 'For an SME we build by default a thirteen-period cash-flow model (twelve months plus a total), with operating, investing and financing cash flow separately. For multi-year plans we work with annual tables plus quarterly detail for the first year. Assumptions are explicitly documented so you and any financiers can test them.' },
      { question: 'What does financial advisory cost?', answer: 'We work with a fixed fee per project — depending on complexity and lead time. For a standard business-plan project (four to six weeks) the fee falls within a previously agreed range that we confirm in the intake. We do not work on success fee or commission — our fee comes from you, not from a third party.' },
    ],
    d8: 'Valid as of 01.05.2026. We do not provide investment advice or wealth management for which a CNMV licence is required.',
    d9: {
      heading: 'Discuss your financial matter in a first consultation.',
      subkop: 'Thirty minutes in which we discuss your question, intended use and possible approach — and indicate whether a financial advisory project is the right route.',
      whatsappMessage: 'Good day. I have a question about financial advisory for my business.',
    },
    d10: [
      { slug: 'boekhouding', lead: 'for the numerical basis under any financial plan.' },
      { slug: 'subsidies', lead: 'for financing routes via regional and national subsidy schemes.' },
      { slug: 'fiscaal-advies', lead: 'for the tax impact of investment and financing decisions.' },
    ],
  },

  /* Service 7 — Cooperatives */
  'cooperaties': {
    slug: 'cooperaties',
    h1: 'Advisory to cooperatives is one of our historical specialisms — López & Mora has been a Cooperativa Valenciana since its foundation in 2000 and handles the legal, tax and governance issues that come with this regime.',
    subkop: 'For worker cooperatives, agricultural cooperatives, transport cooperatives and housing cooperatives that take their cooperative identity seriously — not as a legal wrapper but as an organisational form.',
    d2Body: 'Cooperatives in the Valencia region fall under regional Law 11/1985 on Valencian Cooperatives and have their own tax regime: partially exempt cooperatives (fifteen per cent corporate tax on the cooperative result) and specially protected cooperatives (twenty per cent reduction on the tax due). López & Mora has been registered as a Cooperativa Valenciana since 2000 and knows this regime from the inside.',
    d3Items: [
      { title: 'Formation of Cooperativa Valenciana.', body: 'Statutory model, member agreement, capital contribution, registration at the Registro de Cooperativas de la Comunidad Valenciana.' },
      { title: 'Tax regime.', body: 'Application of the reduced corporate-tax rate, FEP (Fondo de Educación y Promoción), FRO (Fondo de Reserva Obligatorio) and the related accounting treatment.' },
      { title: 'Governance and general meeting.', body: 'Guidance in member meetings, articles amendments, board composition and internal rules.' },
      { title: 'Member administration.', body: 'Joining and leaving of members, capital accounts and distribution of cooperative result.' },
      { title: 'Specific subsidies.', body: 'Identification and application for Valencian and national subsidies specifically available for cooperatives.' },
      { title: 'Transformation and merger.', body: 'Guidance in conversion of S.L. to cooperative, merger between cooperatives or transformation to S.L.' },
      { title: 'Sector guidance.', body: 'Specific knowledge of worker, agricultural, transport and housing cooperatives.' },
    ],
    d4: [
      { eyebrow: 'Worker cooperative in formation', body: 'Group of professionals wishing to formalise their cooperation as a worker cooperative — asks for guidance in statutory model, capital structure and worker-member agreement.' },
      { eyebrow: 'Existing cooperative', body: 'Cooperativa Valenciana with a need for ongoing legal and tax guidance, governance advice and support in general meetings.' },
      { eyebrow: 'Business that transforms', body: 'S.L. considering the move to cooperative, or cooperative transforming to S.L. Asks for thorough assessment of tax and governance consequences.' },
    ],
    d5: [
      { title: 'Intake.', body: 'We map your cooperative question — type of cooperative, member structure, tax position.' },
      { title: 'File construction.', body: 'We draft articles, tax advice or the transformation plan and align with the members’ council or board.' },
      { title: 'Execution.', body: 'Notarial deeds, registrations, tax filings and governance documents are executed by us.' },
      { title: 'Continuity.', body: 'Fixed contact per cooperative, with annual support in the general meeting and year-end.' },
    ],
    d6: {
      title: 'A worker cooperative is formed by six professionals.',
      body: 'Six architects decide to formalise their cooperation as a worker cooperative. We drafted the articles under Valencian cooperative law, arranged the NIE applications for the two foreign members, executed the notarial act, drafted the internal rules for decision-making and profit distribution, and supported the application for the Valencian formation subsidy for cooperatives. Lead time: eight weeks.',
    },
    d7: [
      { question: 'What is the difference between a cooperative and an S.L.?', answer: 'A cooperative is not a capital company but a member association with an economic purpose. Voting rights are in principle equal per member (one member, one vote) — independent of capital contribution. Result is distributed on the basis of activity with the cooperative, not on the basis of capital ownership. The tax regime is more favourable but has specific requirements: minimum contribution to the FRO and FEP, restrictions on member exit, and stricter governance rules.' },
      { question: 'What tax advantages does the cooperative regime offer?', answer: 'Partially exempt cooperatives pay fifteen per cent corporate tax on the cooperative result (instead of the regular twenty-five per cent), and the general rate on non-cooperative result. Specially protected cooperatives — certain worker, agricultural and small cooperatives — receive on top a reduction of twenty per cent on the tax due. This regime requires correct accounting separation between cooperative and non-cooperative result.' },
      { question: 'How do the FRO and FEP work?', answer: 'The Fondo de Reserva Obligatorio (FRO) is a mandatory reserve to which at least twenty per cent of the cooperative result must be allocated each year. The Fondo de Educación y Promoción (FEP) is a mandatory provision for member education and promotion of cooperative thinking — at least five per cent of the cooperative result. Both funds are non-distributable to members and strengthen the sustainability of the cooperative.' },
      { question: 'Can a foreigner become a member of a Cooperativa Valenciana?', answer: 'Yes. Foreign natural persons may become members of a Valencian cooperative provided they hold an NIE. For worker cooperatives the additional requirement is that the member must be entitled to work in Spain — automatic for EU citizens, dependent on a residence permit for non-EU citizens.' },
      { question: 'What are the minimum requirements for a Valencian worker cooperative?', answer: 'A minimum of three members — who work as worker-members within the cooperative — and a minimum capital under articles (there is no statutory minimum, but practice ranges from two thousand five hundred to three thousand euros). The articles must comply with Valencian cooperative law, and the cooperative must be registered at the Registro de Cooperativas de la Comunidad Valenciana.' },
    ],
    d8: 'Valid as of 01.05.2026. Cooperative regulation in the Valencia region evolves. Consult López & Mora for your current situation.',
    d9: {
      heading: 'Discuss your cooperative matter in a first consultation.',
      subkop: 'Thirty minutes in which we map your situation — formation, governance or transformation — from our own specialism as a Cooperativa Valenciana since 2000.',
      whatsappMessage: 'Good day. I have a question about cooperatives.',
    },
    d10: [
      { slug: 'bedrijfsoprichting', lead: 'on transformation between cooperative and S.L.' },
      { slug: 'subsidies', lead: 'for cooperative-specific schemes.' },
      { slug: 'boekhouding', lead: 'for cooperative result distribution and FRO/FEP processing.' },
    ],
  },

  /* Service 8 — Subsidies */
  'subsidies': {
    slug: 'subsidies',
    h1: 'Subsidy guidance at López & Mora is the full cycle of identification, application and justification — for regional, national and European support schemes for your business.',
    subkop: 'We accompany subsidies where we genuinely add value: schemes where the application requires a substantiated file, not the simple automatic bonifications.',
    d2Body: 'Subsidy guidance pays off for schemes where the difference between award and refusal lies in the quality of the application file. We identify schemes that fit your business — Valencian IVACE schemes, national ICEX and Red.es schemes, and European NextGenerationEU schemes — draft the application file, file it, and accompany the annual justification.',
    d3Items: [
      { title: 'Identification and monitoring.', body: 'Periodic screening of regional, national and European schemes for fit with your activity.' },
      { title: 'Application file.', body: 'Drafting the full file — company description, project plan, budget, technical annexes.' },
      { title: 'Filing.', body: 'Filing via the official platforms of the subsidy provider, with monitoring up to confirmation.' },
      { title: 'Justification.', body: 'Annual justification of spending, including stamped invoices, payment proofs and progress reports.' },
      { title: 'Plan de Recuperación.', body: 'Specific guidance on schemes under Plan de Recuperación, Transformación y Resiliencia (NextGenerationEU).' },
      { title: 'IVACE and regional schemes.', body: 'Guidance on Valencian schemes for digitalisation, internationalisation, energy transition and innovation.' },
      { title: 'Cooperative-specific subsidies.', body: 'Connection with our Cooperatives service for schemes specifically available for cooperative companies.' },
    ],
    d4: [
      { eyebrow: 'SME with growth plans', body: 'Business that digitises, internationalises or invests in energy transition and looks for matching schemes.' },
      { eyebrow: 'Cooperative with sector schemes', body: 'Cooperative wishing to leverage the specific Valencian and national schemes for cooperatives.' },
      { eyebrow: 'Business with awarded subsidy', body: 'Business that has already had a subsidy awarded and wants to handle the justification professionally — often essential to prevent recovery.' },
    ],
    d5: [
      { title: 'Intake.', body: 'We map your business, plans and investment need and screen for matching schemes.' },
      { title: 'File construction.', body: 'We draft the application file, with substantiation and — if required — a multi-year business plan.' },
      { title: 'Execution.', body: 'We file, monitor the procedure and handle the annual justification.' },
      { title: 'Continuity.', body: 'Ongoing monitoring of new schemes that may become relevant for your business.' },
    ],
    d6: {
      title: 'An agricultural cooperative subsidises its irrigation modernisation.',
      body: 'Citrus cooperative in Ribera Alta invests in modernising its drip irrigation. We identified the Valencian agricultural digitalisation scheme plus a national scheme under Plan de Recuperación, drafted both application files with technical and financial project plan, filed them, and supported the staggered justification over two financial years. Awarded amount covers forty per cent of the investment.',
    },
    d7: [
      { question: 'Which subsidies are available for SMEs in the Valencia region?', answer: 'For SMEs in Valencia the main regional providers are IVACE (Institut Valencià de Competitivitat Empresarial) for digitalisation, internationalisation and innovation, and the Conselleria d’Agricultura for agricultural sectors. At national level ENISA, ICO and Red.es are relevant for different audiences, and at European level the schemes under NextGenerationEU. The right scheme depends strongly on your sector, size and investment goal.' },
      { question: 'Do you work on success fee?', answer: 'We do not work on success fee. Our fee consists of a fixed fee for the application plus — when desired — a separate fee for the annual justification. Reason: success fees incentivise filing weak applications because the adviser loses nothing on refusal. We only file when we believe in the chance of success.' },
      { question: 'How long does a subsidy application take?', answer: 'From intake to filing, an average application takes three to six weeks — depending on complexity and availability of company documents. From filing to award varies widely per scheme: IVACE schemes often have a lead time of three to six months; NextGenerationEU schemes can take longer. For schemes with "open windows" the rule often applies: first to file is first to assess.' },
      { question: 'What if the subsidy is awarded but justified incorrectly?', answer: 'Incorrect justification is the most frequent reason for recovery. The subsidy provider can recover up to four years — including interest and penalty — for missing invoices, non-allowed spending or unproven progress. We advise clients with awarded subsidies to engage us for the annual justification, even if the application was filed by someone else.' },
      { question: 'Do you cooperate with technical advisers for specific schemes?', answer: 'For highly technical schemes — energy transition, technological R&D, agro-innovation — we cooperate with external technical experts who substantiate the substantive project plan. We coordinate and ensure that the full file closes legally, fiscally and administratively.' },
    ],
    d8: 'Valid as of 01.05.2026. Subsidy schemes change frequently. Consult López & Mora for currently available schemes.',
    d9: {
      heading: 'Discuss your subsidy question in a first consultation.',
      subkop: 'Thirty minutes in which we map your business, investment plans and possible schemes — and indicate whether an application is realistic.',
      whatsappMessage: 'Good day. I have a question about subsidies and support schemes.',
    },
    d10: [
      { slug: 'financieel-advies', lead: 'for the business plan supporting the subsidy application.' },
      { slug: 'cooperaties', lead: 'for cooperative-specific schemes.' },
      { slug: 'boekhouding', lead: 'for the accounting separation of subsidy costs and the justification.' },
    ],
  },

  /* Service 9 — Occupational safety (PRL) */
  'arbo-prl': {
    slug: 'arbo-prl',
    h1: 'Occupational safety at López & Mora is full compliance with Spanish Law 31/1995 on Occupational Risk Prevention — for SMEs and self-employed who want to give their obligations real substance.',
    subkop: 'Risk assessment per workplace, prevention plan, mandatory training, periodic audits and assistance in workplace accidents or inspection. No compliance on paper — workable substance.',
    d2Body: 'Every employer in Spain must have a preventive organisation — own internal service, external specialised service, or a combination. López & Mora works for clients choosing the external-service route and performs risk assessment, prevention plan, mandatory employee training, periodic audit and — when needed — assistance in accident or inspection.',
    d3Items: [
      { title: 'Risk assessment.', body: 'Evaluación de riesgos per workplace and function under the applicable methodology.' },
      { title: 'Prevention plan.', body: 'Drafting the mandatory prevention plan with preventive measures, responsibilities and deadlines.' },
      { title: 'Employee training.', body: 'Mandatory basic training for all employees and function-specific training where required.' },
      { title: 'Medical examinations.', body: 'Coordination of legally required initial and periodic medical examinations through an authorised preventive service.' },
      { title: 'Periodic audit.', body: 'Three-yearly audit of the prevention system for businesses with more than fifty employees.' },
      { title: 'Coordination with contractors.', body: 'Coordinación de actividades empresariales when several businesses work jointly on site.' },
      { title: 'Assistance in accident.', body: 'Guidance in workplace accidents — reporting obligation, file, communication with social security.' },
      { title: 'Inspection support.', body: 'Assistance in visits or requests from the Inspección de Trabajo on safety aspects.' },
    ],
    d4: [
      { eyebrow: 'SME with first staff', body: 'Business hiring its first employees who wants to comply with safety obligations from day one.' },
      { eyebrow: 'Business with physical risks', body: 'Manufacturing, hospitality, construction, transport, agriculture — sectors where safety requirements are substantial and risks real.' },
      { eyebrow: 'Business after incident or inspection', body: 'Business with a deficiency in inspection or after an accident that needs to strengthen its safety organisation.' },
    ],
    d5: [
      { title: 'Intake.', body: 'We assess your activity, locations, workforce and current safety organisation.' },
      { title: 'File construction.', body: 'Risk assessment per workplace, drafting prevention plan and planning of training and examinations.' },
      { title: 'Execution.', body: 'Implementation of measures, employee training and periodic evaluations.' },
      { title: 'Continuity.', body: 'Fixed contact, annual review and proactive flagging on workplace or regulation change.' },
    ],
    d6: {
      title: 'A hospitality chain implements safety across three locations.',
      body: 'Restaurant group with three kitchens and approximately twenty employees per location. We performed risk assessment per kitchen (cutting, fire, lifting and chemical risks), drafted the prevention plan with concrete measures, organised the basic training for all employees and the specific training for kitchen heads, and set up the annual review cycle. Implementation lead time: six weeks; ongoing thereafter.',
    },
    d7: [
      { question: 'What obligations do I have as employer regarding safety?', answer: 'Every employer in Spain must have a preventive organisation, an up-to-date risk assessment per workplace and function, a written prevention plan, employee training, and — for most sectors — legally required medical examinations. Above fifty employees the three-yearly audit applies additionally. Non-compliance leads to administrative fines — varying from a few hundred to over forty thousand euros per breach — and may, in workplace accidents, lead to criminal liability.' },
      { question: 'How often must the risk assessment be reviewed?', answer: 'Periodically — we apply an annual review cycle — and on every change that affects the risk profile: new workplace, new machine, new procedure, accident or near-miss. Also on the introduction of new groups (pregnant workers, young workers) review is mandatory.' },
      { question: 'Does safety apply to me as autónomo without staff?', answer: 'For the self-employed without staff there is no full safety obligation, but there is an own responsibility for safe working and — when working jointly with other businesses — coordination obligations. For autónomos económicamente dependientes and TRADE workers additional requirements apply.' },
      { question: 'Who can run the safety organisation?', answer: 'Four legal routes: own employee with safety qualification, own internal preventive service, external specialised service, or the employer themselves in businesses up to ten employees with low risk (so-called asunción personal). For businesses up to twenty-five employees with one location simplification applies. We mainly accompany the external-service route — the most common choice in SMEs.' },
      { question: 'What should I do in case of a workplace accident?', answer: 'Provide or arrange medical care immediately. Then: report to the Mutua Colaboradora (the party providing accident insurance) within five working days, report to the Labour Inspectorate if serious (within twenty-four hours), and register the accident in the safety file. We accompany clients in these steps and — for serious accidents — in the possible follow-up inspection.' },
    ],
    d8: 'Valid as of 01.05.2026. Occupational safety regulation evolves. Consult López & Mora for your current situation.',
    d9: {
      heading: 'Discuss your safety situation in a first consultation.',
      subkop: 'Thirty minutes in which we map your activity, workforce and current safety organisation.',
      whatsappMessage: 'Good day. I have a question about occupational safety (PRL) for my business.',
    },
    d10: [
      { slug: 'arbeidsrecht', lead: 'for alignment with the employment contract and work rules.' },
      { slug: 'vergunningen', lead: 'for the opening licence of the workplace.' },
      { slug: 'boekhouding', lead: 'for the processing of safety costs and social charges.' },
    ],
  },

  /* Service 10 — Data protection */
  'gegevensbescherming': {
    slug: 'gegevensbescherming',
    h1: 'Data protection at López & Mora is the practical implementation of the General Data Protection Regulation and the Spanish implementation law — for businesses that want to comply, not only document.',
    subkop: 'We perform external DPO roles, deliver implementation projects for SMEs, run audits and legal assessments, and accompany you in data breaches or inspection by the Spanish data protection authority.',
    d2Body: 'Data protection for a Spanish business falls under the European General Data Protection Regulation (GDPR/RGPD) and the Spanish implementation law LOPDGDD. Both require a register of processing activities, technical and organisational measures, contracts with processors, a privacy policy and — depending on risk profile — a Data Protection Officer and a Data Protection Impact Assessment. López & Mora implements this path in full and remains available as external DPO.',
    d3Items: [
      { title: 'GDPR/LOPDGDD implementation.', body: 'Full path — register of processing activities, legal basis analysis, retention policy, data-subject rights procedure.' },
      { title: 'External DPO role.', body: 'Legally required Data Protection Officer for sectors where required — healthcare, financial, government and large-scale processing.' },
      { title: 'Processor agreements.', body: 'Drafting, reviewing and negotiating processor agreements with IT suppliers, marketing platforms and other sub-processors.' },
      { title: 'Privacy policy and cookie statement.', body: 'Drafting public privacy policy, cookie statement and internal privacy guideline.' },
      { title: 'Data Protection Impact Assessment (DPIA).', body: 'Risk assessment for high-risk processing — such as video surveillance, biometric data or large-scale profiling.' },
      { title: 'Data-breach procedure.', body: 'Drafting internal reporting procedure and — on incident — guidance in reporting to the Spanish authority AEPD within seventy-two hours.' },
      { title: 'Employee training.', body: 'Mandatory training of staff handling personal data.' },
      { title: 'Inspection support.', body: 'Assistance in inspection or information request from the AEPD.' },
    ],
    d4: [
      { eyebrow: 'SME with customer data', body: 'Business with a customer database, online platform or marketing database — wanting to document and legally seal its processing.' },
      { eyebrow: 'Business with DPO requirement', body: 'Business in a sector where a DPO is legally required, or that consciously chooses an external DPO for independence.' },
      { eyebrow: 'Business after incident', body: 'Business facing a data breach, a complaint from a data subject or an investigation by the AEPD.' },
    ],
    d5: [
      { title: 'Intake.', body: 'We map your processing activities, personal data and current documentation.' },
      { title: 'File construction.', body: 'We draft the processing register, write the privacy policy, design procedures for data-subject rights and breaches.' },
      { title: 'Execution.', body: 'Implementation of technical and organisational measures, staff training and — where desired — external DPO appointment.' },
      { title: 'Continuity.', body: 'Annual review and ongoing availability for questions, breaches and inspections.' },
    ],
    d6: {
      title: 'An online retailer implements GDPR before scaling.',
      body: 'E-commerce S.L. grows from several thousand to tens of thousands of customers and wants its data protection in order before its processing falls under reinforced regime. We drafted the processing register, revised the cookie banner to AEPD-compliant model, wrote the privacy policy in four languages, concluded processor agreements with the email-marketing and hosting provider, and took on the external DPO role. Lead time: ten weeks.',
    },
    d7: [
      { question: 'Do I need a DPO?', answer: 'A Data Protection Officer is legally required for: government bodies, businesses whose core activity consists of large-scale systematic monitoring (such as security businesses, marketing platforms), and businesses processing on a large scale special categories of personal data (health, biometric, judicial). For other businesses it is not mandatory but recommended — a DPO provides independent assurance and is a strong signal to customers and supervisor.' },
      { question: 'What is a register of processing activities?', answer: 'The register of processing activities — registro de actividades de tratamiento — is the central documentation piece under the GDPR. It describes per processing: purpose, legal basis, categories of data subjects, categories of data, recipients, retention period and technical and organisational measures. For businesses from fifty employees — and for all businesses processing personal data with risk — it is mandatory and must be presented to the AEPD on request.' },
      { question: 'What should I do in case of a data breach?', answer: 'For a data breach with risk to data subjects — not every breach is reportable — notification must be made within seventy-two hours of discovery to the AEPD. In high-risk cases the data subject themselves must also be informed. The internal procedure we draft covers: detection, first containment, risk assessment, notification (where required), internal registration and evaluation. Speed is crucial — late notification leads to a fine of itself.' },
      { question: 'How does the cookie banner work under Spanish rules?', answer: 'The Spanish authority AEPD has stricter guidelines than the EU baseline. Concrete requirements: equivalent buttons for "accept" and "reject" (no hidden "reject" behind "preferences"), granular choice per cookie category, no non-essential cookies before consent, and clear information about processors. Cookie walls — sites that refuse access on rejection of cookies — are limitedly allowed and only under specific conditions.' },
      { question: 'What is the difference between controller and processor?', answer: 'The controller (verantwoordelijke) determines the purpose and means of processing — usually your business for your own customer database. The processor (verwerker) processes personal data on behalf of the controller — your IT supplier, hosting provider or email-marketing platform. Between controller and processor a written processor agreement is mandatory, with specific clauses prescribed by the GDPR.' },
      { question: 'Do you also work for businesses outside the Valencia region?', answer: 'For GDPR implementation and external DPO role we also work for clients outside our region — data protection is largely possible to perform remotely. For specific issues requiring physical presence — such as on-site audits — we assess feasibility per file.' },
    ],
    d8: 'Valid as of 01.05.2026. Data protection rules and AEPD guidelines evolve. Consult López & Mora for your current situation.',
    d9: {
      heading: 'Discuss your data protection question in a first consultation.',
      subkop: 'Thirty minutes in which we map your processing activities, current documentation and possible risks.',
      whatsappMessage: 'Good day. I have a question about data protection (GDPR).',
    },
    d10: [
      { slug: 'juridisch-advies', lead: 'for processor and data agreements.' },
      { slug: 'arbeidsrecht', lead: 'for processing of employee data.' },
      { slug: 'boekhouding', lead: 'for retention of financial personal data.' },
    ],
  },

  /* Service 11 — Licences */
  'vergunningen': {
    slug: 'vergunningen',
    h1: 'Licence guidance at López & Mora covers the application for opening, activity and installation licences for business premises in Valencian municipalities — from initial feasibility check to actual issue.',
    subkop: 'For entrepreneurs opening a business space, taking over an existing location, changing activity or applying for a holiday rental licence.',
    d2Body: 'The Spanish licence system has two main routes: the classic licence for activities with substantial risk, and the simplified regime of declaración responsable or comunicación previa for lighter activities. The right route depends on the municipality, the activity and the physical features of the location. López & Mora determines the route, drafts the file, files it and accompanies up to issue.',
    d3Items: [
      { title: 'Feasibility check.', body: 'Assessment of location, activity and municipal regulation before rent or purchase of business premises.' },
      { title: 'Opening licence (licencia de apertura).', body: 'Full application for activities subject to the regular regime.' },
      { title: 'Responsibility declaration (declaración responsable).', body: 'Application variant for lower-risk activities — faster, with the same responsibility afterwards.' },
      { title: 'Activity licence (licencia de actividad).', body: 'For activities with substantial environmental, safety or noise risk.' },
      { title: 'Installation licence.', body: 'For specific installations — hospitality, manufacturing, storage of dangerous goods.' },
      { title: 'Title change.', body: 'Take-over of an existing licence on transfer of business premises.' },
      { title: 'Holiday rental licence.', body: 'Application for the número de registro turístico for holiday rental in the Valencia region.' },
      { title: 'Licence coordination in renovation.', body: 'Alignment between building licence, activity licence and first occupation.' },
    ],
    d4: [
      { eyebrow: 'Business in formation', body: 'Foreign or Spanish entrepreneur opening a first location — restaurant, shop, manufacturing space, office. Asks for full guidance from location choice.' },
      { eyebrow: 'Property investor with rental plans', body: 'Investor wanting to rent an apartment or home short-term to tourists and arrange the required regional registration.' },
      { eyebrow: 'Business in take-over', body: 'Entrepreneur taking over an existing business and needing to put the existing licence in their own name — often with additional checks on whether the licence is still current.' },
    ],
    d5: [
      { title: 'Intake.', body: 'We assess your intended activity, location and the municipal regulation.' },
      { title: 'File construction.', body: 'We draft the full file — project plan, technical documentation and, where required, cooperation with an architect or technical engineer.' },
      { title: 'Execution.', body: 'Filing at the municipality, follow-up of questions or objections and guidance up to issue.' },
      { title: 'Continuity.', body: 'We flag changes in regulation that affect your licence.' },
    ],
    d6: {
      title: 'A Belgian investor licences two holiday rental homes.',
      body: 'Investor from Antwerp buys two apartments in Valencia city for holiday rental. We assessed the urban planning status of both properties, checked whether the building permitted rental under the community of owners, applied for the número de registro turístico with the Valencia regional government, and aligned with our tax adviser for the filing obligation for non-resident rental income. Lead time: seven weeks for both registrations.',
    },
    d7: [
      { question: 'Do I need a licence to open a shop or restaurant?', answer: 'Almost always yes, in one of the two forms. For low-risk activities — a regular shop, an office — a declaración responsable suffices in most Valencian municipalities, allowing the activity to start immediately after filing (under own responsibility). For higher-risk activities — hospitality, crafts with noise or odour emission — a formal licencia de actividad applies, requiring prior municipal assessment.' },
      { question: 'How long does an opening licence take?', answer: 'A declaración responsable allows immediate start — the municipality checks afterwards, usually within three to six months. A formal licencia de actividad takes two to six months depending on complexity, municipality and any objections. With changes — such as renovation — alignment between building licence and activity licence must be considered, which may extend lead time.' },
      { question: 'How do I apply for a holiday rental licence in the Valencia region?', answer: 'Holiday rental in Valencia requires registration in the Registro de Turismo de la Comunidad Valenciana with a unique número de registro. Conditions: the property must meet minimum requirements (habitability certificate, technical facilities), the community of owners or zoning plan must not exclude holiday rental, and — since recent changes — additional restrictions may apply in certain municipalities and neighbourhoods. We check feasibility in advance.' },
      { question: 'What if I rent business premises where the previous licence no longer fits?', answer: 'A licence is tied to the combination of activity and location. On change of activity — for example a space previously licensed as a shop now used as hospitality — a new licence or licence amendment is required. With identical activity a title change suffices. Renting or buying business premises without checking licence status is a common pitfall — we recommend checking status before signing the rent or purchase agreement.' },
      { question: 'What if the municipality issues an objection or warning?', answer: 'A municipal objection or warning — requerimiento — must be answered within the indicated period, often ten to fifteen working days. We draft the response, with substantiation and — if needed — supplementary technical documentation. On continuing controversy administrative objection (recurso de reposición) or appeal to the administrative court is possible.' },
    ],
    d8: 'Valid as of 01.05.2026. Municipal and regional licence rules evolve. Consult López & Mora for your current situation.',
    d9: {
      heading: 'Discuss your licence question in a first consultation.',
      subkop: 'Thirty minutes in which we map your activity, location and municipal rules — and indicate the right licence route.',
      whatsappMessage: 'Good day. I have a question about opening or activity licences.',
    },
    d10: [
      { slug: 'bedrijfsoprichting', lead: 'on simultaneous opening of company and premises.' },
      { slug: 'juridisch-advies', lead: 'for assessment of the rent or purchase contract for the premises.' },
      { slug: 'arbo-prl', lead: 'for premises with safety-relevant installations.' },
    ],
  },
};
