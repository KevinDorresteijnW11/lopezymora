/**
 * Contenido completo de servicios (ES) — concept-vertaling, vereist native revisie.
 * Estructura idéntica a nl.ts.
 */
import type { ServicePageContent } from './nl';

export const SERVICES_CONTENT: Record<string, ServicePageContent> = {
  /* Servicio 1 — Constitución de empresas */
  'bedrijfsoprichting': {
    slug: 'bedrijfsoprichting',
    h1: 'La constitución de empresas en López & Mora es la puesta en marcha íntegra de su sociedad en España — desde la forma jurídica y el NIE hasta el alta fiscal y el primer contrato laboral.',
    subkop:
      'Para empresarios nacionales, inversores extranjeros que entran en España y sociedades existentes que profesionalizan su estructura.',
    d2Body:
      'Constituir una empresa en España exige seis pasos sucesivos: NIE para los socios extranjeros, reserva de denominación en el Registro Mercantil Central, escritura de constitución ante notario, alta de IVA y de Sociedades en la AEAT, inscripción en el Registro Mercantil regional y alta en el régimen de la Seguridad Social. López & Mora ejecuta estos seis pasos como un único expediente — en un plazo medio de cuatro a seis semanas.',
    d3Intro:
      'Nuestro acompañamiento en la constitución abarca la preparación jurídica, fiscal y administrativa, y la ejecución hasta el inicio operativo.',
    d3Items: [
      { title: 'Solicitud del NIE para socios extranjeros.', body: 'Acompañamiento en la obtención del Número de Identidad de Extranjero — requisito para todo extranjero que constituya una sociedad en España.' },
      { title: 'Elección de la forma jurídica y estructura de capital.', body: 'Asesoramiento sobre S.L., S.L.U., S.A., cooperativa o autónomo, en función de su actividad, posición fiscal y planes de crecimiento.' },
      { title: 'Reserva de denominación y escritura.', body: 'Reserva del nombre en el Registro Mercantil Central y redacción de la escritura de constitución para el notario.' },
      { title: 'Pasaje notarial.', body: 'Acompañamiento ante notario y, cuando proceda, representación por poder para socios que no se desplazan a España.' },
      { title: 'Altas fiscales.', body: 'Solicitud del CIF, alta de IVA, alta de Sociedades y, cuando proceda, alta como operador intracomunitario (VIES).' },
      { title: 'Inscripción registral.', body: 'Inscripción en el Registro Mercantil regional de Valencia, Castellón o Alicante.' },
      { title: 'Alta en la Seguridad Social.', body: 'Alta de administradores y primeros trabajadores en la Seguridad Social española.' },
      { title: 'Cuenta bancaria y primera contabilidad.', body: 'Acompañamiento en la apertura de la cuenta bancaria de empresa y puesta en marcha de la primera contabilidad según el Plan General de Contabilidad.' },
    ],
    d4: [
      { eyebrow: 'Inversor', body: 'Inversor extranjero que constituye una sociedad española como vehículo holding para inmuebles o inversiones. Pide sobre todo optimización fiscal y protección jurídica.' },
      { eyebrow: 'Empresa', body: 'Empresario extranjero que constituye una filial para su sociedad neerlandesa, belga o alemana ya existente. Pide alineación fiscal entre ambas entidades y los primeros contratos laborales.' },
      { eyebrow: 'Residente', body: 'Extranjero que trabaja como autónomo en España y desea profesionalizar su estructura hacia una S.L. — habitualmente para limitar la responsabilidad y mejorar el régimen fiscal.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Primera consulta de treinta minutos en la que trazamos su situación, sus objetivos y su contexto.' },
      { title: 'Construcción del expediente.', body: 'Componemos el expediente completo — forma jurídica, estatutos, estrategia fiscal — y lo elevamos a aprobación.' },
      { title: 'Ejecución.', body: 'La escritura, las altas y la cuenta bancaria las ejecutamos nosotros. Usted firma cuando es necesario; el resto lo hacemos nosotros.' },
      { title: 'Continuidad.', body: 'Tras el inicio operativo seguimos disponibles para la contabilidad corriente, la política fiscal y el derecho laboral — bajo la misma dirección.' },
    ],
    d6: {
      title: 'Una empresa industrial alemana abre una filial en Castellón.',
      body: 'GmbH bávara desea una filial productiva española para el mercado del sur de Europa. Establecimos la estructura de S.L. como filial al 100%, gestionamos el NIE para los dos administradores, ejecutamos la escritura por poder (los socios permanecieron en Alemania), redactamos los primeros cuatro contratos laborales y tramitamos la licencia de apertura para la nave de producción. Plazo desde la solicitud del NIE hasta la apertura operativa: diez semanas. Disciplinas implicadas: constitución, fiscal, laboral, licencias.',
    },
    d7: [
      { question: '¿Necesito un NIE antes de constituir una sociedad española?', answer: 'Sí. Cada socio extranjero — administrador o accionista con una participación a partir del veinticinco por ciento — necesita un NIE antes de poder otorgar la escritura. Tramitamos el NIE en la misma fase que la reserva de denominación, de modo que ambos pasos avanzan en paralelo. El plazo medio para un NIE es de diez a veinte días hábiles, en función de si lo solicita en España o en un consulado español de su país.' },
      { question: '¿Qué forma jurídica encaja con un empresario extranjero que empieza en España?', answer: 'En la mayoría de los casos la S.L. (Sociedad Limitada) — equivalente a la BV neerlandesa o la GmbH alemana. El capital mínimo es de tres mil euros, la responsabilidad se limita al capital y el régimen es adecuado tanto para empresas pequeñas como medianas. Para socios únicos existe la S.L.U. (unipersonal). Para sectores específicos o estructuras mayores puede ser preferible una S.A. o una cooperativa — lo abordamos en la intake.' },
      { question: '¿Puedo constituir una sociedad española sin desplazarme físicamente a España?', answer: 'Sí, mediante poder notarial a nuestros asesores. Usted firma el poder ante notario en su país o en el consulado español, debidamente apostillado. A continuación le representamos ante el notario español para la escritura. Para la solicitud del NIE se requiere bien su presencia física en un consulado español, bien un poder específico para el NIE.' },
      { question: '¿Cuánto dura el proceso completo de constitución?', answer: 'En un expediente estándar es realista de cuatro a seis semanas — desde la intake hasta el alta operativa completa. El plazo depende sobre todo de la solicitud del NIE (de diez a veinte días hábiles), de la disponibilidad de notario y banco, y de la rapidez con que los socios aporten poderes y documentos. Existen vías aceleradas para formas concretas, como la constitución a través del CIRCE.' },
      { question: '¿Qué consecuencias fiscales tiene constituir una filial española para mi sociedad matriz extranjera?', answer: 'Depende en gran medida del convenio de doble imposición entre España y el país de su matriz. Para Países Bajos, Bélgica, Alemania y Francia se aplican regímenes matriz-filial que evitan en gran parte la doble imposición sobre los dividendos repartidos. Para la filial española aplica el Impuesto sobre Sociedades del veinticinco por ciento sobre el beneficio (con tipo reducido del quince por ciento durante los dos primeros años con beneficios para nuevas entidades, bajo determinadas condiciones). Definimos la estructura fiscal en la intake y la coordinamos con su asesor en el país de origen.' },
      { question: '¿Cuáles son los requisitos mínimos de administración y accionariado?', answer: 'Una S.L. exige al menos un administrador y un socio — pueden ser la misma persona. Los administradores no necesitan residir en España, pero sí disponer de NIE. El accionariado puede recaer también en sociedades extranjeras. Para formas cooperativas rigen mínimos distintos — los abordamos en la página Cooperativas.' },
      { question: '¿Cuánto cuesta constituir una empresa en España?', answer: 'Los costes fijos — notario, registro mercantil, altas fiscales — para una S.L. estándar suelen oscilar entre quinientos y ochocientos euros. A ello se suma el capital de constitución de tres mil euros para una S.L. (que sigue siendo de la sociedad, no es un coste). Nuestros honorarios los acordamos en la primera consulta en función de la complejidad — los expedientes internacionales con varios socios o estructuras holding se sitúan por encima de una S.L.U. unipersonal.' },
    ],
    d8: 'Vigente a 01.05.2026. La normativa fiscal y jurídica evoluciona. Consulte a López & Mora para su situación actual.',
    d9: {
      heading: 'Hablemos de su proceso de constitución en una primera consulta.',
      subkop: 'Treinta minutos en los que trazamos su situación, la forma jurídica y el plazo — y le indicamos si somos el despacho adecuado para su expediente.',
      whatsappMessage: 'Buenos días. Tengo una consulta sobre la constitución de una empresa en España.',
    },
    d10: [
      { slug: 'fiscaal-advies', lead: 'para la estructura fiscal entre matriz y filial española.' },
      { slug: 'arbeidsrecht', lead: 'para sus primeros contratos laborales y la nómina.' },
      { slug: 'vergunningen', lead: 'para la licencia de apertura de su sede.' },
    ],
  },

  /* Servicio 2 — Asesoramiento fiscal */
  'fiscaal-advies': {
    slug: 'fiscaal-advies',
    h1: 'El asesoramiento fiscal en López & Mora es la dirección integral de su tributación en España — para particulares, empresas y residentes internacionales.',
    subkop: 'De la declaración puntual a la estrategia plurianual. Llevamos un solo expediente fiscal por cliente y lo coordinamos con sus asesores jurídicos, contables y, cuando procede, extranjeros.',
    d2Body: 'El asesoramiento fiscal en España toca para nuestros clientes, en promedio, cuatro figuras a la vez: IRPF (renta para particulares, residentes y no residentes), Impuesto sobre Sociedades para empresas, Modelo 720 para la declaración de bienes en el extranjero e IVA. López & Mora aborda estas cuatro — más sucesiones, patrimonio y los tributos locales — como un único expediente fiscal coherente por cliente.',
    d3Items: [
      { title: 'IRPF para residentes y no residentes.', body: 'Renta anual para quien reside en España y para extranjeros con ingresos o bienes en España.' },
      { title: 'Impuesto sobre Sociedades.', body: 'Declaración, pagos a cuenta y estrategia para S.L., S.A. y cooperativas.' },
      { title: 'Modelo 720 — declaración informativa de bienes en el extranjero.', body: 'Declaración obligatoria para residentes en España con bienes en el extranjero por encima de cincuenta mil euros por categoría.' },
      { title: 'IVA y operaciones intracomunitarias.', body: 'Declaraciones periódicas, alta como operador VIES, gestión de tipos especiales y exenciones.' },
      { title: 'Impuesto sobre Sucesiones y Donaciones.', body: 'Acompañamiento en herencias y donaciones — frecuentemente con componente internacional para nuestra clientela residente.' },
      { title: 'Impuesto sobre el Patrimonio.', body: 'Para patrimonios a partir del umbral autonómico — la Comunidad Valenciana aplica tipos y exenciones propios.' },
      { title: 'Plusvalía municipal e IBI.', body: 'Tributos locales sobre la titularidad y la transmisión de inmuebles.' },
      { title: 'Consultas vinculantes y recursos.', body: 'Solicitudes previas a la AEAT y representación en procedimientos de recurso e impugnación.' },
    ],
    d4: [
      { eyebrow: 'Inversor', body: 'Inversor inmobiliario extranjero que recibe rentas de alquiler en España y debe declarar su IRPF de no residentes. Pide optimización de gastos deducibles y coordinación con la declaración fiscal en su país de origen.' },
      { eyebrow: 'Empresa', body: 'S.L. española que centraliza su Impuesto sobre Sociedades, su IVA trimestral y su cierre anual en un único despacho. Pide continuidad a lo largo del año, no declaraciones sueltas.' },
      { eyebrow: 'Residente', body: 'Residente internacional en España con obligaciones de Modelo 720, una pensión extranjera y posiblemente una herencia española en el horizonte. Pide conocimiento profundo del sistema español y del contexto internacional.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Trazamos su posición fiscal — residencia, fuentes de ingresos, patrimonio, obligaciones, vencimientos.' },
      { title: 'Construcción del expediente.', body: 'Se redacta un expediente fiscal plurianual y se actualiza cada año. Los vencimientos los vigilamos nosotros.' },
      { title: 'Ejecución.', body: 'Las declaraciones, los modelos y las altas las elaboramos nosotros, las elevamos a aprobación y las presentamos.' },
      { title: 'Continuidad.', body: 'Seguimos los cambios normativos que afectan a su posición y le informamos de manera proactiva.' },
    ],
    d6: {
      title: 'Un jubilado británico regulariza su posición fiscal tras trasladarse a Alicante.',
      body: 'Rentista británico se traslada tras la jubilación a la Costa Blanca y pasa a ser residente fiscal en España. Le redactamos su primer IRPF — atendiendo al convenio hispano-británico sobre rentas de pensión —, gestionamos la declaración de Modelo 720 para su cartera británica e ISA, y presentamos el Impuesto sobre el Patrimonio para la parte de su patrimonio por encima del umbral autonómico. Plazo del primer año: seis semanas desde la intake hasta las declaraciones presentadas.',
    },
    d7: [
      { question: '¿Cuándo soy residente fiscal en España?', answer: 'Es residente fiscal en España cuando permanece más de ciento ochenta y tres días por año natural en territorio español, o cuando su centro de intereses económicos o vitales se encuentra en España, o cuando su cónyuge e hijos menores residen en España. Cualquiera de los tres es suficiente. La residencia conlleva tributación mundial en España — sus ingresos y patrimonio en el extranjero se incluyen, con compensación según los convenios.' },
      { question: '¿Qué es el Modelo 720 y cuándo debo presentarlo?', answer: 'El Modelo 720 es una declaración informativa obligatoria para residentes españoles con bienes en el extranjero por encima de cincuenta mil euros en una de tres categorías: cuentas bancarias, valores y seguros de vida o inmuebles. Se presenta antes del 31 de marzo respecto a la situación a 31 de diciembre del año anterior. Desde 2022 las antiguas sanciones por presentación tardía han sido limitadas por una sentencia del Tribunal de Justicia de la UE, pero la obligación de presentar permanece plenamente vigente.' },
      { question: '¿Cómo funciona el IRPF de no residentes con inmuebles en España?', answer: 'Los no residentes con inmuebles en España están obligados a presentar el Modelo 210. En uso propio se aplica una renta presunta (uno coma uno o dos por ciento del valor catastral, según la fecha de la última revisión) al veinticuatro por ciento (diecinueve por ciento para residentes UE/EEE). En alquiler se aplica la renta efectiva menos los gastos deducibles — para residentes UE/EEE el neto al diecinueve por ciento.' },
      { question: '¿Qué tipo de Impuesto sobre Sociedades aplica a mi S.L. española?', answer: 'El tipo general es del veinticinco por ciento. Las empresas de nueva creación disfrutan, durante los dos primeros ejercicios con beneficios, de un tipo reducido del quince por ciento. Para cooperativas, microempresas y sectores específicos rigen tipos distintos. Confeccionamos la declaración mediante Modelo 200 y los pagos fraccionados mediante Modelo 202.' },
      { question: '¿Cómo se calcula el Impuesto sobre Sucesiones en la Comunidad Valenciana?', answer: 'El Impuesto sobre Sucesiones se cede a las comunidades autónomas y la Comunidad Valenciana aplica tipos y reducciones propios que difieren del régimen estatal. Entre padres, hijos y cónyuge rige actualmente una reducción significativa (de hasta cien mil euros por heredero) y una bonificación de hasta el noventa y nueve por ciento sobre la cuota restante bajo determinadas condiciones. Para parientes lejanos y terceros rigen tipos más gravosos. Las herencias internacionales — por ejemplo un causante extranjero con herederos españoles — exigen una valoración aparte.' },
      { question: '¿Pueden coordinarse con mi asesor fiscal en los Países Bajos o Alemania?', answer: 'Sí. Para nuestros residentes e inversores internacionales la coordinación con el asesor en el país de origen es rutina. Solicitamos poder y autorización de correspondencia, y alineamos la ruta fiscal de ingresos, dividendos y patrimonio para evitar la doble imposición conforme al convenio aplicable.' },
      { question: '¿Cómo gestionan mis vencimientos fiscales españoles?', answer: 'Mantenemos una agenda fiscal interna por cliente, basada en su situación. Señalamos los vencimientos al menos cuatro semanas antes, le solicitamos a tiempo la documentación complementaria y confirmamos la presentación por correo electrónico. Para empresas seguimos el calendario trimestral y anual; para particulares al menos el ciclo anual del IRPF.' },
    ],
    d8: 'Vigente a 01.05.2026. La normativa fiscal evoluciona. Consulte a López & Mora para su situación actual.',
    d9: {
      heading: 'Hable con nosotros sobre su cuestión fiscal en una primera consulta.',
      subkop: 'Treinta minutos para trazar su posición y obligaciones, e indicarle qué recorrido — declaración puntual o dirección plurianual — encaja mejor con usted.',
      whatsappMessage: 'Buenos días. Tengo una consulta sobre asesoramiento fiscal.',
    },
    d10: [
      { slug: 'boekhouding', lead: 'para la contabilidad corriente y las cuentas anuales de su sociedad.' },
      { slug: 'juridisch-advies', lead: 'en cuestiones de herencias y estructura contractual.' },
      { slug: 'bedrijfsoprichting', lead: 'cuando convenga optimizar la estructura jurídica.' },
    ],
  },

  /* Servicio 3 — Asesoramiento contable */
  'boekhouding': {
    slug: 'boekhouding',
    h1: 'El asesoramiento contable en López & Mora es la llevanza continua de su sociedad conforme al Plan General de Contabilidad español, con conexión a estándares internacionales cuando se desea.',
    subkop: 'Para S.L., S.A., cooperativas y sociedades extranjeras con sede en España que deseen unificar su contabilidad, sus cuentas anuales y sus declaraciones periódicas en un único despacho.',
    d2Body: 'La contabilidad de una sociedad española sigue el Plan General de Contabilidad y conoce cuatro hitos fijos al año: IVA trimestral, pagos fraccionados de Sociedades, cuentas anuales (en los tres meses siguientes al cierre) y depósito en el Registro Mercantil (en el mes siguiente a la aprobación). López & Mora ejecuta ese ciclo íntegramente — del registro diario al depósito — y lo coordina con su asesor en el extranjero cuando es deseable.',
    d3Items: [
      { title: 'Contabilidad diaria.', body: 'Tratamiento de facturas de compra y venta, transacciones bancarias, dietas y asientos intercompañía.' },
      { title: 'Declaraciones de IVA.', body: 'Modelo 303 (trimestral), Modelo 390 (anual), Modelo 349 (operaciones intracomunitarias) y Modelo 347 (resumen anual de operaciones internas).' },
      { title: 'Conexión con la nómina.', body: 'Tratamiento de los asientos de nómina — sobre la base de las nóminas elaboradas por el asesor laboral o por su propia administración.' },
      { title: 'Cierres intermedios.', body: 'Informes mensuales y trimestrales para la dirección y para matrices extranjeras.' },
      { title: 'Cuentas anuales según PGC.', body: 'Elaboración del balance, la cuenta de pérdidas y ganancias, el estado de flujos y la memoria conforme al PGC español.' },
      { title: 'Informe de gestión y depósito.', body: 'Acompañamiento en la junta general, redacción del informe de gestión y depósito en el Registro Mercantil.' },
      { title: 'Conciliaciones bancarias.', body: 'Conciliación periódica de todas las cuentas bancarias y posiciones de tesorería.' },
      { title: 'Conexión con reporting internacional.', body: 'Conversión a NIIF o al formato neerlandés/alemán/belga para consolidación con la matriz extranjera.' },
    ],
    d4: [
      { eyebrow: 'Empresa', body: 'S.L. española que externaliza íntegramente su contabilidad, incluidas el IVA trimestral y las cuentas anuales. Pide continuidad y vigilancia proactiva de los vencimientos.' },
      { eyebrow: 'Filial internacional', body: 'Sede española de una empresa neerlandesa, alemana o belga. Pide cumplimiento del PGC español junto con reporting en el formato que utiliza la matriz.' },
      { eyebrow: 'Cooperativa', body: 'Coop.V con sus particularidades contables (FRC, FEP, cuentas de socios). Pide conocimiento del régimen cooperativo — uno de nuestros especialismos históricos.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Evaluamos su contabilidad actual, las declaraciones pendientes y la situación de los depósitos.' },
      { title: 'Construcción del expediente.', body: 'Componemos el expediente del cliente, conectamos sus cuentas bancarias y acordamos el ciclo de reporting.' },
      { title: 'Ejecución.', body: 'Tratamiento mensual, declaraciones trimestrales y cierre anual bajo dirección estable.' },
      { title: 'Continuidad.', body: 'Un interlocutor fijo por cliente, con coordinación de fondo cuando cambian la normativa o la estructura.' },
    ],
    d6: {
      title: 'Una holding neerlandesa consolida su filial española.',
      body: 'Sociedad matriz neerlandesa con filial productiva española desea reporting mensual en formato neerlandés (BW) para consolidación, conservando el cumplimiento del PGC español para la presentación local. Llevamos íntegramente la contabilidad española, entregamos mensualmente una capa de conversión al formato BW con análisis de diferencias y, una vez al año, coordinamos con el auditor neerlandés para la consolidación. Plazo de implantación: seis semanas; después continuo.',
    },
    d7: [
      { question: '¿Qué plazos rigen para las cuentas anuales y el depósito en España?', answer: 'Las cuentas anuales deben formularse en los tres meses siguientes al cierre del ejercicio por el órgano de administración, aprobarse en los seis meses siguientes por la junta general y depositarse en el mes siguiente a su aprobación en el Registro Mercantil regional. Para un ejercicio coincidente con el año natural: formular antes del 31 de marzo, aprobar antes del 30 de junio, depositar antes del 30 de julio. El depósito tardío bloquea el Registro Mercantil para su sociedad.' },
      { question: '¿Puede mi matriz extranjera recibir reporting mensual en su propio formato?', answer: 'Sí. Llevamos la contabilidad conforme al PGC español y entregamos en paralelo una capa de conversión al estándar deseado — neerlandés (BW), alemán (HGB), belga (BAS) o NIIF. La conversión se confecciona mensual o trimestralmente, con análisis explícito de las diferencias entre las normas española y extranjera.' },
      { question: '¿Cómo funciona el IVA de una S.L. española con operaciones intracomunitarias?', answer: 'Las sociedades españolas que entregan bienes o servicios en la UE se dan de alta como operadores VIES. El ciclo de declaración incluye Modelo 303 (IVA trimestral), Modelo 349 (operaciones intracomunitarias — trimestral o mensual según volumen) y Modelo 390 (resumen anual). Tramitamos el alta y las declaraciones, y avisamos cuando aparecen patrones de transacción inusuales que requieren atención.' },
      { question: '¿Trabajan con conexiones bancarias digitales?', answer: 'Sí. Conectamos vía API segura con la mayoría de bancos españoles e internacionales para la importación automática de transacciones bancarias. Reduce errores y acelera la conciliación. Para bancos sin API trabajamos con extractos periódicos.' },
      { question: '¿Qué software contable utilizan?', answer: 'Trabajamos con software contable profesional español que soporta el PGC y los modelos oficiales. Para clientes con requisitos específicos — sincronización con SAP, Exact u otro paquete de la matriz — desarrollamos integraciones a medida.' },
      { question: '¿Qué pasa si mi anterior contable ha dejado retraso?', answer: 'En la intake evaluamos la situación: declaraciones pendientes, facturas no procesadas, cuentas no depositadas. Trazamos un plan de recuperación con costes y plazo claros y, cuando proceda, una solicitud de prórroga o regularización ante la AEAT y el Registro Mercantil.' },
    ],
    d8: 'Vigente a 01.05.2026. La normativa contable y fiscal evoluciona. Consulte a López & Mora para su situación actual.',
    d9: {
      heading: 'Hablemos de su cuestión contable en una primera consulta.',
      subkop: 'Treinta minutos para trazar su contabilidad actual, sus obligaciones pendientes y el ciclo de reporting deseado.',
      whatsappMessage: 'Buenos días. Tengo una consulta sobre contabilidad para mi sociedad.',
    },
    d10: [
      { slug: 'fiscaal-advies', lead: 'para la optimización de Sociedades e IVA.' },
      { slug: 'arbeidsrecht', lead: 'para la integración de la nómina y las cargas sociales.' },
      { slug: 'bedrijfsoprichting', lead: 'en caso de cambio de forma jurídica o fusión.' },
    ],
  },

  /* Servicio 4 — Asesoramiento laboral */
  'arbeidsrecht': {
    slug: 'arbeidsrecht',
    h1: 'El asesoramiento laboral en López & Mora abarca el acompañamiento jurídico y administrativo de toda la relación empleador-trabajador — del contrato a la finalización.',
    subkop: 'Para empresas que contratan a su primer personal, organizaciones en crecimiento con estructuras contractuales complejas y empleadores que afrontan despidos, conflictos o inspecciones.',
    d2Body: 'El derecho laboral español está fuertemente regulado: tipos de contrato tasados, convenios colectivos por sector con eficacia general, procedimientos de despido estrictos y una Inspección de Trabajo activa. López & Mora redacta los contratos dentro del marco del convenio aplicable, gestiona la nómina y los seguros sociales, acompaña los expedientes de despido y representa a empleadores ante conflictos e inspecciones.',
    d3Items: [
      { title: 'Contratos de trabajo.', body: 'Indefinido, temporal, parcial, formación, prácticas, fijos-discontinuos — redactados dentro del convenio aplicable.' },
      { title: 'Nómina.', body: 'Nóminas mensuales, seguros sociales (TC1/TC2), retenciones de IRPF y Modelo 190 anual.' },
      { title: 'Aplicación del convenio.', body: 'Identificación del convenio sectorial procedente e interpretación de tablas salariales, antigüedad y disposiciones especiales.' },
      { title: 'Despido y extinción.', body: 'Despido disciplinario, objetivo, colectivo y extinción por mutuo acuerdo.' },
      { title: 'Permisos y bajas.', body: 'Maternidad, paternidad, IT, incapacidad, ausencias prolongadas.' },
      { title: 'Representación ante la Inspección de Trabajo.', body: 'Asistencia en inspecciones, respuesta a requerimientos, seguimiento de advertencias y sanciones.' },
      { title: 'Conflictos y juzgado de lo social.', body: 'Representación en conciliación (SMAC) y ante el Juzgado de lo Social.' },
      { title: 'Desplazamientos internacionales.', body: 'Formularios A1, doble Seguridad Social, regímenes de desplazamiento entre España y el extranjero.' },
    ],
    d4: [
      { eyebrow: 'Empresa en constitución', body: 'Empresario extranjero que monta sus primeros contratos laborales españoles. Pide acompañamiento en la elección de forma jurídica, componentes salariales y aplicación del convenio.' },
      { eyebrow: 'Pyme en crecimiento', body: 'S.L. existente que quiere escalar su política de personal — contratos estandarizados, estructuras de bonus, reglamento interno.' },
      { eyebrow: 'Empleador con conflicto', body: 'Empresa que afronta un despido disciplinario, una reclamación de un trabajador o una investigación de inspección. Pide asistencia jurídica rápida y experimentada.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Evaluamos su plantilla, los contratos vigentes, la aplicación del convenio y los asuntos en curso.' },
      { title: 'Construcción del expediente.', body: 'Cuando procede, redactamos nuevos modelos de contrato, un reglamento interno y un procedimiento de permisos y despido.' },
      { title: 'Ejecución.', body: 'Llevamos la nómina, los seguros sociales y los expedientes jurídicos.' },
      { title: 'Continuidad.', body: 'Interlocutor fijo por cliente, con aviso proactivo ante cambios en convenio o normativa laboral.' },
    ],
    d6: {
      title: 'Una empresa de hostelería estructura su plantilla de temporada.',
      body: 'Grupo de restauración con tres establecimientos en la costa combina personal fijo y de temporada. Evaluamos los contratos vigentes en cuanto a convenio, revisamos los contratos de temporada y de jornada parcial hacia la forma fijo-discontinuo correcta, llevamos la nómina del periodo bajo y acompañamos un expediente de despido en curso hasta su conciliación favorable ante el SMAC. Plazo de implantación: tres meses; después continuo.',
    },
    d7: [
      { question: '¿Qué tipo de contrato encaja con mi nuevo trabajador?', answer: 'Desde la reforma laboral de 2022 el panorama contractual español se ha reducido a tres modalidades principales: el contrato indefinido (la regla), el contrato temporal (sólo permitido en dos supuestos — circunstancias de la producción y sustitución) y el contrato formativo. Para trabajos estacionales rige el fijo-discontinuo — un contrato indefinido de activación cíclica. La elección depende de su actividad, de su convenio y de la naturaleza del trabajo.' },
      { question: '¿Qué costes se añaden al salario bruto?', answer: 'Las cargas patronales en España suponen aproximadamente entre el treinta y el treinta y dos por ciento del salario bruto, principalmente cotizaciones a la Seguridad Social. Se suman, según el convenio, eventuales bonus, las pagas extras (decimotercera y decimocuarta) y complementos. Para una estimación fiable de los costes laborales totales evaluamos en la primera consulta su convenio y patrón sectorial.' },
      { question: '¿Cómo funciona el despido en España?', answer: 'El derecho laboral español conoce tres formas de despido: disciplinario (por incumplimiento grave, sin indemnización), objetivo (por causas económicas, con veinte días de salario por año de servicio hasta un máximo de doce mensualidades) y, en caso de impugnación, despido declarado improcedente (treinta y tres días de salario por año de servicio o readmisión). La vía adecuada y la valoración del riesgo se determinan en cada expediente; una buena preparación del expediente de despido evita con frecuencia el juicio de improcedencia.' },
      { question: '¿Qué debo saber sobre el convenio colectivo de mi sector?', answer: 'Prácticamente cada sector en España queda cubierto por un convenio colectivo obligatorio que establece tablas salariales, jornada, vacaciones, pagas extras y complementos. Los convenios pueden ser estatales, autonómicos o provinciales y se aplican a todos los empleadores del sector, no solo a los miembros de organizaciones empresariales. Identificamos el convenio aplicable y aplicamos las tablas correctamente.' },
      { question: '¿Qué hago si la Inspección de Trabajo se persona en mi empresa?', answer: 'Ante una visita o requerimiento de la Inspección de Trabajo rigen plazos estrictos de respuesta, habitualmente entre diez y quince días hábiles. El inspector puede comparecer sin previo aviso o solicitar información por escrito. Recomendamos a los clientes que nos informen de inmediato — evaluamos el requerimiento, redactamos la contestación y, cuando proceda, le representamos durante la visita.' },
      { question: '¿Pueden redactar contratos en neerlandés, alemán o inglés?', answer: 'El contrato de trabajo en sí debe redactarse en español para tener plena validez en España. Entregamos en paralelo una traducción al neerlandés, alemán o inglés — para la comprensión del trabajador o la coordinación con la matriz extranjera. En caso de conflicto prevalece la versión española.' },
    ],
    d8: 'Vigente a 01.05.2026. El derecho laboral y los convenios evolucionan. Consulte a López & Mora para su situación actual.',
    d9: {
      heading: 'Hable con nosotros sobre su cuestión laboral en una primera consulta.',
      subkop: 'Treinta minutos para trazar su situación — elección contractual, expediente de despido o inspección — y señalar el siguiente paso.',
      whatsappMessage: 'Buenos días. Tengo una consulta sobre derecho laboral español.',
    },
    d10: [
      { slug: 'boekhouding', lead: 'para el asiento del coste salarial y las cargas sociales.' },
      { slug: 'arbo-prl', lead: 'para la evaluación obligatoria de riesgos por puesto.' },
      { slug: 'bedrijfsoprichting', lead: 'al constituir su primera sociedad española.' },
    ],
  },

  /* Servicio 5 — Asesoramiento jurídico */
  'juridisch-advies': {
    slug: 'juridisch-advies',
    h1: 'El asesoramiento jurídico en López & Mora es acompañamiento integral en cuestiones civiles, contractuales y mercantiles — para particulares, empresas y residentes internacionales.',
    subkop: 'Con especial atención a expedientes transfronterizos en los que se cruzan derecho español y jurisdicción extranjera: herencias, compraventa de inmuebles, contratos mercantiles y litigios civiles.',
    d2Body: 'Las cuestiones jurídicas en contexto internacional — una herencia española para un heredero neerlandés, una compraventa con financiación extranjera, un contrato mercantil entre una S.L. española y un proveedor alemán — exigen conocimiento simultáneo del derecho español y del marco europeo de ley aplicable. López & Mora aborda estos expedientes desde España, con coordinación expresa con asesores extranjeros cuando es necesario.',
    d3Items: [
      { title: 'Derecho contractual.', body: 'Redacción, revisión y negociación de compraventa, arrendamiento, prestación de servicios, distribución, confidencialidad y colaboración.' },
      { title: 'Derecho inmobiliario.', body: 'Diligencias jurídicas en compraventa, constitución de hipotecas, transmisión, copropiedad y conflictos arrendaticios.' },
      { title: 'Derecho sucesorio.', body: 'Herencias españolas e internacionales, testamentos, legítima, donaciones y cláusulas sucesorias en escrituras de compraventa.' },
      { title: 'Derecho de familia.', body: 'Divorcio, régimen económico-matrimonial, reconocimiento internacional de actos y resoluciones.' },
      { title: 'Derecho mercantil.', body: 'Pactos de socios, responsabilidad de administradores, modificaciones estatutarias, fusiones y adquisiciones de tamaño pyme.' },
      { title: 'Resolución de conflictos.', body: 'Negociación extrajudicial, arbitraje y, cuando procede, procedimiento civil.' },
      { title: 'Jurisdicción internacional.', body: 'Ley aplicable y juez competente en expedientes transfronterizos según los Reglamentos UE (Bruselas I bis, Roma I, Roma IV).' },
    ],
    d4: [
      { eyebrow: 'Inversor', body: 'Comprador extranjero de inmueble español que pide due diligence jurídica antes de firmar. Pide control de título, cargas y situación urbanística municipal.' },
      { eyebrow: 'Empresa', body: 'S.L. española que profesionaliza sus contratos con proveedores y clientes extranjeros. Pide modelos estandarizados y negociación de expedientes singulares.' },
      { eyebrow: 'Residente', body: 'Residente internacional que recibe una herencia española o adapta su testamento a su nueva situación de residencia. Pide conocimiento del derecho sucesorio español y del Reglamento Europeo de Sucesiones.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Trazamos su cuestión jurídica, la eventual contraparte y los plazos relevantes.' },
      { title: 'Construcción del expediente.', body: 'Redactamos un dictamen escrito o construimos el expediente para la negociación, la firma o el procedimiento.' },
      { title: 'Ejecución.', body: 'Las negociaciones, las escrituras y los procesos los llevamos nosotros, en coordinación con usted y, cuando procede, con su asesor extranjero.' },
      { title: 'Continuidad.', body: 'Para clientes con relación continua seguimos disponibles para el seguimiento y los avisos.' },
    ],
    d6: {
      title: 'Un heredero neerlandés tramita una sucesión española.',
      body: 'Heredero en Utrecht recibe, tras el fallecimiento de un familiar en Valencia, un apartamento, una cuenta bancaria española y una obligación fiscal. Evaluamos el testamento español a la luz del Reglamento Europeo de Sucesiones, ejecutamos la aceptación de la herencia ante notario español (mediante poder — el heredero no se desplazó), inscribimos el apartamento a su nombre y coordinamos con nuestro asesor fiscal la declaración del Impuesto sobre Sucesiones. Plazo: diez semanas.',
    },
    d7: [
      { question: '¿Qué ley aplica a mi compraventa española si vivo en los Países Bajos?', answer: 'A la transmisión de la propiedad inmobiliaria española se aplica siempre el derecho español — los inmuebles se rigen por la ley del lugar donde se encuentran (lex rei sitae). Para el contrato de compraventa las partes pueden elegir ley conforme al Reglamento Roma I, pero en la práctica casi siempre se elige el derecho español, dado que la escritura notarial y la inscripción en el Registro de la Propiedad son españolas.' },
      { question: '¿Qué es el Reglamento Europeo de Sucesiones y cómo me afecta?', answer: 'El Reglamento Europeo de Sucesiones (Reglamento 650/2012) establece que a su sucesión se aplica la ley del país de su última residencia habitual — salvo que opte expresamente por la ley de su nacionalidad. Para un residente neerlandés en España eso supone, por defecto, derecho sucesorio español, con el sistema de la legítima (porción reservada a los descendientes). Una elección de ley a favor del derecho neerlandés se incorpora al testamento y forma parte habitual de nuestra asesoría a residentes internacionales.' },
      { question: '¿Qué incluye una due diligence inmobiliaria?', answer: 'Nuestra due diligence jurídica abarca, como mínimo: comprobación del título mediante nota simple actualizada, cargas e hipotecas, situación urbanística (licencia, año de construcción, eventuales irregularidades), gastos comunes y deudas pendientes, y, para inmuebles urbanos, confirmación de la cédula de habitabilidad. Para alquiler turístico verificamos también la licencia correspondiente.' },
      { question: '¿Puedo otorgar testamento español como extranjero?', answer: 'Sí. Los extranjeros que residen en España — o que poseen activos españoles — otorgan con frecuencia testamento español. Puede ser notarial (la forma habitual) u ológrafo (manuscrito). Redactamos el testamento con elección de la ley de su nacionalidad (cuando se desea) y nos ocupamos de la inscripción en el Registro de Últimas Voluntades.' },
      { question: '¿Qué hacen si la contraparte no quiere una solución amistosa?', answer: 'Optamos por el proceso solo cuando una solución amistosa no es viable o no le conviene. Si el procedimiento resulta necesario, llevamos los asuntos civiles ante el Juzgado de Primera Instancia competente; para los litigios mercantiles es competente el Juzgado de lo Mercantil. Para cuestiones internacionales determinamos previamente el juez competente conforme a Bruselas I bis.' },
      { question: '¿Colaboran con abogados de los Países Bajos, Alemania o el Reino Unido?', answer: 'Para expedientes transfronterizos colaboramos con frecuencia con abogados del país de origen del cliente — para un enfoque coordinado en aspectos fiscales, civiles y de familia. Si todavía no cuenta con asesor en su país, disponemos de una red desde la cual le derivamos.' },
    ],
    d8: 'Vigente a 01.05.2026. Los marcos civiles e internacionales evolucionan. Consulte a López & Mora para su situación actual.',
    d9: {
      heading: 'Hable con nosotros sobre su cuestión jurídica en una primera consulta.',
      subkop: 'Treinta minutos para trazar su asunto, las partes y los plazos, y fijar la vía jurídica.',
      whatsappMessage: 'Buenos días. Tengo una consulta jurídica.',
    },
    d10: [
      { slug: 'fiscaal-advies', lead: 'en herencias y operaciones inmobiliarias.' },
      { slug: 'vergunningen', lead: 'al adquirir inmuebles para uso empresarial.' },
      { slug: 'bedrijfsoprichting', lead: 'al transmitir participaciones o modificar estatutos.' },
    ],
  },

  /* Servicio 6 — Asesoramiento financiero */
  'financieel-advies': {
    slug: 'financieel-advies',
    h1: 'El asesoramiento financiero en López & Mora es el apoyo estratégico en planificación financiera, viabilidad y estructuración de inversiones para empresas y particulares.',
    subkop: 'Sin gestión patrimonial ni intermediación. Sí: modelos de tesorería, planes de negocio, estudios de viabilidad, estructuras de financiación y la cara financiera de las decisiones de inversión y crecimiento.',
    d2Body: 'Quien crea, amplía o adquiere una empresa se beneficia de un asesoramiento financiero que va más allá de la contabilidad. López & Mora elabora modelos de tesorería, evalúa decisiones de inversión por plazo de retorno y riesgo, estructura la necesidad de financiación entre fondos propios y ajenos y entrega planes de negocio que cumplen con las exigencias de bancos y entidades subvencionadoras. No prestamos asesoramiento sobre inversiones individuales en valores — para ello se exige una autorización CNMV de la que no disponemos.',
    d3Items: [
      { title: 'Análisis y previsión de tesorería.', body: 'Modelos de tesorería mensuales y anuales, análisis de escenarios y de sensibilidad.' },
      { title: 'Plan de negocio.', body: 'Elaboración de planes de negocio para bancos, inversores, entidades subvencionadoras o decisiones internas.' },
      { title: 'Estudio de viabilidad.', body: 'Plan de viabilidad para reestructuración, expansión o adquisición.' },
      { title: 'Estructura de financiación.', body: 'Asesoramiento sobre la relación entre fondos propios, financiación bancaria, crédito de proveedor y financiación alternativa.' },
      { title: 'Análisis de inversión.', body: 'Plazo de recuperación, valor actual neto, tasa interna de retorno para decisiones concretas de inversión.' },
      { title: 'Análisis de adquisiciones.', body: 'Due diligence financiera y valoración en compra-venta de tamaño pyme.' },
      { title: 'Reporting financiero periódico.', body: 'Reporting mensual o trimestral con KPI, desviaciones y puntos de atención para la dirección.' },
    ],
    d4: [
      { eyebrow: 'Empresario en crecimiento', body: 'S.L. que valora una segunda sede, una inversión o una adquisición y desea una valoración financiera fundada.' },
      { eyebrow: 'Empresa con necesidad de financiación', body: 'Empresa que solicita un crédito bancario, una línea ICO o una subvención y necesita presentar un plan de negocio profesional.' },
      { eyebrow: 'Empresa en reestructuración', body: 'Empresa que necesita un plan de viabilidad para renegociar con acreedores, reestructurar deuda o reorientarse estratégicamente.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Trazamos su cuestión financiera, su objetivo y el uso previsto (decisión interna, financiador externo, subvención).' },
      { title: 'Construcción del expediente.', body: 'Recopilamos cifras históricas, contexto de mercado y supuestos, y elaboramos el modelo o el plan.' },
      { title: 'Ejecución.', body: 'El documento se discute con usted, se ajusta y, en su caso, se presenta formalmente al tercero.' },
      { title: 'Continuidad.', body: 'Para clientes con necesidad recurrente proveemos reporting financiero periódico y seguimiento estratégico.' },
    ],
    d6: {
      title: 'Una pyme financia su segunda sede mediante un préstamo ICO.',
      body: 'S.L. industrial busca duplicar capacidad con una segunda sede. Elaboramos la previsión de tesorería para los primeros cinco años de la nueva sede, valoramos la relación óptima entre aportación propia y financiación bancaria, redactamos el plan de negocio para la solicitud de un préstamo ICO (financiación pyme con aval estatal español) y acompañamos la presentación ante el banco financiador. Plazo: cuatro semanas.',
    },
    d7: [
      { question: '¿Prestan asesoramiento de inversión o gestión patrimonial?', answer: 'No. El asesoramiento de inversión — recomendaciones concretas de compra de valores, fondos o criptoactivos — exige una autorización de la Comisión Nacional del Mercado de Valores (CNMV) de la que no disponemos. Nuestro asesoramiento financiero se centra en la tesorería de la empresa y en la cara financiera de las decisiones empresariales, no en carteras de inversión personales.' },
      { question: '¿Qué es un plan de viabilidad y cuándo se necesita?', answer: 'Un plan de viabilidad es un plan financiero fundamentado que demuestra que una empresa puede ser rentable a medio plazo bajo determinados supuestos. Los bancos lo exigen en reestructuraciones de crédito, las entidades subvencionadoras en ayudas plurianuales y, en concursos de acreedores, suele ser preceptivo como base del plan de reestructuración.' },
      { question: '¿Trabajan con bancos españoles para los expedientes de financiación?', answer: 'Elaboramos el expediente de financiación y le acompañamos en la presentación. La elección del banco — y la decisión final de financiación — son suyas. Mantenemos relaciones de trabajo con los grandes bancos españoles (Santander, BBVA, CaixaBank, Sabadell) y la banca cooperativa (Cajamar, Caja Rural) sin vínculos exclusivos con uno u otro.' },
      { question: '¿Qué nivel de detalle tiene su modelo de tesorería?', answer: 'Para una pyme construimos por defecto un modelo de tesorería de trece periodos (doce meses más total), con cash-flow operativo, de inversión y de financiación por separado. Para planes plurianuales trabajamos con tablas anuales y detalle trimestral del primer año. Los supuestos quedan documentados de forma explícita para que usted y los financiadores puedan contrastarlos.' },
      { question: '¿Cuánto cuesta el asesoramiento financiero?', answer: 'Trabajamos con honorarios fijos por proyecto — en función de la complejidad y el plazo. Para un plan de negocio estándar (de cuatro a seis semanas) los honorarios se sitúan dentro de un rango previamente acordado que confirmamos en la intake. No trabajamos a éxito ni por comisión — nuestra retribución viene de usted, no de un tercero.' },
    ],
    d8: 'Vigente a 01.05.2026. No prestamos asesoramiento de inversión ni gestión patrimonial sujetos a autorización CNMV.',
    d9: {
      heading: 'Hablemos de su cuestión financiera en una primera consulta.',
      subkop: 'Treinta minutos para discutir su pregunta, el uso previsto y el posible enfoque — y señalar si un proyecto de asesoramiento financiero es la vía adecuada.',
      whatsappMessage: 'Buenos días. Tengo una consulta sobre asesoramiento financiero para mi empresa.',
    },
    d10: [
      { slug: 'boekhouding', lead: 'para la base contable de cualquier plan financiero.' },
      { slug: 'subsidies', lead: 'para vías de financiación mediante ayudas regionales y nacionales.' },
      { slug: 'fiscaal-advies', lead: 'para el impacto fiscal de las decisiones de inversión y financiación.' },
    ],
  },

  /* Servicio 7 — Cooperativas */
  'cooperaties': {
    slug: 'cooperaties',
    h1: 'El asesoramiento a cooperativas es uno de nuestros especialismos históricos — López & Mora es desde su constitución en 2000 una Cooperativa Valenciana y trata las cuestiones jurídicas, fiscales y de gobernanza propias de este régimen.',
    subkop: 'Para cooperativas de trabajo asociado, agrarias, de transporte y de viviendas que toman su identidad cooperativa en serio — no como mera envoltura jurídica, sino como forma organizativa.',
    d2Body: 'Las cooperativas en la Comunidad Valenciana se rigen por la Ley regional 11/1985 de Cooperativas Valencianas y disponen de un régimen fiscal propio: cooperativas parcialmente exentas (quince por ciento de Sociedades sobre el resultado cooperativo) y cooperativas especialmente protegidas (reducción del veinte por ciento sobre la cuota). López & Mora está registrada como Cooperativa Valenciana desde 2000 y conoce el régimen desde dentro.',
    d3Items: [
      { title: 'Constitución de Cooperativa Valenciana.', body: 'Modelo estatutario, acuerdo de socios, aportación al capital, inscripción en el Registro de Cooperativas de la Comunidad Valenciana.' },
      { title: 'Régimen fiscal.', body: 'Aplicación del tipo reducido de Sociedades, FEP (Fondo de Educación y Promoción), FRO (Fondo de Reserva Obligatorio) y su correcto reflejo contable.' },
      { title: 'Gobernanza y asamblea.', body: 'Acompañamiento en asambleas de socios, modificaciones estatutarias, composición del consejo y reglamentos internos.' },
      { title: 'Administración de socios.', body: 'Alta y baja de socios, cuentas de capital y reparto del resultado cooperativo.' },
      { title: 'Subvenciones específicas.', body: 'Identificación y solicitud de ayudas valencianas y nacionales específicamente disponibles para cooperativas.' },
      { title: 'Transformación y fusión.', body: 'Acompañamiento en la transformación de S.L. a cooperativa, fusión entre cooperativas o transformación a S.L.' },
      { title: 'Acompañamiento sectorial.', body: 'Conocimiento específico de cooperativas de trabajo asociado, agrarias, de transporte y de viviendas.' },
    ],
    d4: [
      { eyebrow: 'Cooperativa de trabajo en constitución', body: 'Grupo de profesionales que desean formalizar su colaboración como cooperativa de trabajo asociado — pide acompañamiento en modelo estatutario, estructura de capital y acuerdo de socios trabajadores.' },
      { eyebrow: 'Cooperativa existente', body: 'Cooperativa Valenciana con necesidad de asesoramiento jurídico y fiscal continuado, gobernanza y apoyo en asamblea.' },
      { eyebrow: 'Empresa en transformación', body: 'S.L. que valora la transformación a cooperativa, o cooperativa que se transforma en S.L. Pide valoración rigurosa de las consecuencias fiscales y de gobernanza.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Trazamos su cuestión cooperativa — tipo de cooperativa, estructura de socios, posición fiscal.' },
      { title: 'Construcción del expediente.', body: 'Redactamos los estatutos, el dictamen fiscal o el plan de transformación y lo coordinamos con el consejo o la asamblea.' },
      { title: 'Ejecución.', body: 'Las escrituras, las inscripciones, las declaraciones fiscales y los documentos de gobernanza los ejecutamos nosotros.' },
      { title: 'Continuidad.', body: 'Interlocutor fijo por cooperativa, con acompañamiento anual en asamblea y cierre.' },
    ],
    d6: {
      title: 'Una cooperativa de trabajo asociado se constituye por seis profesionales.',
      body: 'Seis arquitectos deciden formalizar su colaboración como cooperativa de trabajo asociado. Redactamos los estatutos conforme a la Ley de Cooperativas Valenciana, gestionamos el NIE para los dos socios extranjeros, ejecutamos la escritura de constitución, redactamos el reglamento interno de toma de decisiones y reparto de excedentes y acompañamos la solicitud de la subvención valenciana de constitución de cooperativas. Plazo: ocho semanas.',
    },
    d7: [
      { question: '¿Cuál es la diferencia entre una cooperativa y una S.L.?', answer: 'Una cooperativa no es una sociedad de capital sino una asociación de socios con fin económico. El derecho de voto es, en principio, igual por socio (un socio, un voto) — al margen de la aportación al capital. El resultado se reparte en función de la actividad con la cooperativa, no de la participación en el capital. El régimen fiscal es más favorable, pero exige requisitos específicos: aportación mínima al FRO y al FEP, restricciones a la baja de socios y reglas de gobernanza más estrictas.' },
      { question: '¿Qué ventajas fiscales ofrece el régimen cooperativo?', answer: 'Las cooperativas parcialmente exentas tributan al quince por ciento en Sociedades sobre el resultado cooperativo (frente al veinticinco por ciento general) y al tipo general sobre el resultado no cooperativo. Las cooperativas especialmente protegidas — determinadas de trabajo asociado, agrarias y pequeñas — añaden una bonificación del veinte por ciento sobre la cuota. El régimen exige una correcta separación contable entre resultado cooperativo y no cooperativo.' },
      { question: '¿Cómo funcionan el FRO y el FEP?', answer: 'El Fondo de Reserva Obligatorio (FRO) es una reserva obligatoria a la que cada año debe destinarse al menos el veinte por ciento del resultado cooperativo. El Fondo de Educación y Promoción (FEP) es una dotación obligatoria para la formación de socios y la promoción del cooperativismo — al menos el cinco por ciento del resultado cooperativo. Ninguno de los dos es repartible entre los socios y refuerzan la sostenibilidad de la cooperativa.' },
      { question: '¿Puede un extranjero ser socio de una Cooperativa Valenciana?', answer: 'Sí. Las personas físicas extranjeras pueden ser socias de una cooperativa valenciana siempre que dispongan de NIE. Para las cooperativas de trabajo asociado se exige además que el socio pueda trabajar legalmente en España — automáticamente para ciudadanos UE, según el permiso para no comunitarios.' },
      { question: '¿Cuáles son los requisitos mínimos de una cooperativa de trabajo asociado valenciana?', answer: 'Un mínimo de tres socios — que prestan su trabajo en la cooperativa — y un capital mínimo según estatutos (no hay mínimo legal, pero la práctica ronda los dos mil quinientos a tres mil euros). Los estatutos deben adecuarse a la Ley Valenciana de Cooperativas y la cooperativa debe inscribirse en el Registro de Cooperativas de la Comunidad Valenciana.' },
    ],
    d8: 'Vigente a 01.05.2026. La normativa cooperativa de la Comunidad Valenciana evoluciona. Consulte a López & Mora para su situación actual.',
    d9: {
      heading: 'Hablemos de su cuestión cooperativa en una primera consulta.',
      subkop: 'Treinta minutos para trazar su situación — constitución, gobernanza o transformación — desde nuestro propio especialismo como Cooperativa Valenciana desde 2000.',
      whatsappMessage: 'Buenos días. Tengo una consulta sobre cooperativas.',
    },
    d10: [
      { slug: 'bedrijfsoprichting', lead: 'en la transformación entre cooperativa y S.L.' },
      { slug: 'subsidies', lead: 'para regímenes específicos del cooperativismo.' },
      { slug: 'boekhouding', lead: 'para el reparto del resultado cooperativo y FRO/FEP.' },
    ],
  },

  /* Servicio 8 — Subvenciones */
  'subsidies': {
    slug: 'subsidies',
    h1: 'La tramitación de subvenciones en López & Mora es el ciclo completo de identificación, solicitud y justificación — para regímenes autonómicos, nacionales y europeos al alcance de su empresa.',
    subkop: 'Acompañamos las subvenciones en las que aportamos valor real: aquellas en las que la solicitud exige un expediente argumentado, no las bonificaciones automáticas sencillas.',
    d2Body: 'El acompañamiento en subvenciones tiene sentido para los regímenes en los que la diferencia entre concesión y denegación reside en la calidad del expediente. Identificamos los regímenes adecuados a su empresa — IVACE valenciano, ICEX y Red.es nacionales, y regímenes europeos del Plan de Recuperación —, redactamos la solicitud, la presentamos y acompañamos la justificación anual.',
    d3Items: [
      { title: 'Identificación y monitorización.', body: 'Cribado periódico de regímenes autonómicos, nacionales y europeos relevantes para su actividad.' },
      { title: 'Expediente de solicitud.', body: 'Redacción del expediente completo — descripción de la empresa, plan de proyecto, presupuesto, anexos técnicos.' },
      { title: 'Presentación.', body: 'Presentación a través de las plataformas oficiales, con seguimiento hasta la confirmación.' },
      { title: 'Justificación.', body: 'Justificación anual del gasto, con facturas selladas, justificantes de pago e informes de avance.' },
      { title: 'Plan de Recuperación.', body: 'Acompañamiento específico en regímenes del Plan de Recuperación, Transformación y Resiliencia (NextGenerationEU).' },
      { title: 'IVACE y regímenes regionales.', body: 'Acompañamiento en regímenes valencianos para digitalización, internacionalización, transición energética e innovación.' },
      { title: 'Subvenciones específicas para cooperativas.', body: 'Conexión con nuestro servicio de Cooperativas para regímenes específicamente disponibles para sociedades cooperativas.' },
    ],
    d4: [
      { eyebrow: 'Pyme con planes de crecimiento', body: 'Empresa que digitaliza, internacionaliza o invierte en transición energética y busca regímenes adecuados.' },
      { eyebrow: 'Cooperativa con regímenes sectoriales', body: 'Cooperativa que quiere aprovechar los regímenes valencianos y nacionales específicos para cooperativas.' },
      { eyebrow: 'Empresa con subvención concedida', body: 'Empresa que ya ha recibido una subvención y quiere llevar la justificación con profesionalidad — a menudo esencial para evitar el reintegro.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Trazamos su empresa, sus planes y su necesidad de inversión y cribamos los regímenes adecuados.' },
      { title: 'Construcción del expediente.', body: 'Redactamos el expediente de solicitud con su fundamentación y, cuando proceda, un plan de negocio plurianual.' },
      { title: 'Ejecución.', body: 'Presentamos, monitorizamos el procedimiento y elaboramos la justificación anual.' },
      { title: 'Continuidad.', body: 'Monitorización continua de nuevos regímenes que puedan resultar relevantes para su empresa.' },
    ],
    d6: {
      title: 'Una cooperativa agraria subvenciona la modernización de su riego.',
      body: 'Cooperativa citrícola en la Ribera Alta invierte en modernización de su riego por goteo. Identificamos el régimen valenciano de digitalización agraria más un régimen nacional del Plan de Recuperación, redactamos ambos expedientes con plan de proyecto técnico y financiero, los presentamos y acompañamos la justificación escalonada en dos ejercicios. Importe concedido: cubre el cuarenta por ciento de la inversión.',
    },
    d7: [
      { question: '¿Qué subvenciones existen para pymes en la Comunidad Valenciana?', answer: 'Para pymes en Valencia los principales actores autonómicos son IVACE (Institut Valencià de Competitivitat Empresarial) para digitalización, internacionalización e innovación, y la Conselleria d’Agricultura para sectores agrarios. A nivel nacional son relevantes ENISA, ICO y Red.es para diferentes públicos, y a nivel europeo los regímenes del Plan de Recuperación. El régimen adecuado depende mucho de su sector, tamaño y objeto de inversión.' },
      { question: '¿Trabajan a éxito?', answer: 'No trabajamos a éxito. Nuestra retribución consiste en honorarios fijos por la solicitud y, cuando se desea, una tarifa aparte para la justificación anual. Razón: las tarifas a éxito incentivan a presentar solicitudes débiles porque el asesor no pierde nada en caso de denegación. Solo presentamos cuando creemos en la posibilidad de éxito.' },
      { question: '¿Cuánto dura una solicitud de subvención?', answer: 'De la intake a la presentación, una solicitud media dura de tres a seis semanas — según complejidad y disponibilidad de la documentación. Desde la presentación a la concesión los plazos varían mucho: los regímenes IVACE suelen tardar de tres a seis meses; los regímenes del Plan de Recuperación pueden durar más. En regímenes con "ventanas abiertas" suele aplicar: quien primero presenta, primero se valora.' },
      { question: '¿Qué pasa si la subvención se concede pero se justifica mal?', answer: 'La justificación incorrecta es el motivo más frecuente de reintegro. La entidad concedente puede reintegrar hasta cuatro años — con intereses y sanción — por facturas ausentes, gastos no admisibles o avances no probados. Recomendamos a los clientes con subvención concedida que nos encarguen la justificación anual, aun cuando la solicitud la haya gestionado otro.' },
      { question: '¿Colaboran con asesores técnicos en regímenes específicos?', answer: 'Para regímenes muy técnicos — transición energética, I+D tecnológico, agro-innovación — colaboramos con expertos técnicos externos que fundamentan el plan de proyecto. Nosotros llevamos la coordinación y aseguramos que el expediente cierre jurídica, fiscal y administrativamente.' },
    ],
    d8: 'Vigente a 01.05.2026. Las convocatorias de subvenciones cambian con frecuencia. Consulte a López & Mora para los regímenes actualmente disponibles.',
    d9: {
      heading: 'Hablemos de su cuestión de subvenciones en una primera consulta.',
      subkop: 'Treinta minutos para trazar su empresa, sus planes de inversión y los regímenes posibles — y señalar si una solicitud es realista.',
      whatsappMessage: 'Buenos días. Tengo una consulta sobre subvenciones y ayudas.',
    },
    d10: [
      { slug: 'financieel-advies', lead: 'para el plan de negocio que sostiene la solicitud.' },
      { slug: 'cooperaties', lead: 'para regímenes específicos del cooperativismo.' },
      { slug: 'boekhouding', lead: 'para la separación contable de los costes subvencionados y la justificación.' },
    ],
  },

  /* Servicio 9 — PRL */
  'arbo-prl': {
    slug: 'arbo-prl',
    h1: 'La PRL en López & Mora es el cumplimiento integral de la Ley 31/1995 de Prevención de Riesgos Laborales — para pymes y autónomos que asumen sus obligaciones con seriedad.',
    subkop: 'Evaluación de riesgos por puesto, plan de prevención, formación obligatoria, auditorías periódicas y asistencia ante accidentes de trabajo o inspección. Sin cumplimiento sobre el papel — con cumplimiento operativo.',
    d2Body: 'Toda empresa en España debe disponer de una organización preventiva — interna, mediante servicio de prevención ajeno, o combinada. López & Mora trabaja con clientes que optan por la vía del servicio de prevención ajeno y ejecuta evaluación de riesgos, plan de prevención, formación obligatoria de trabajadores, auditoría periódica y, cuando es necesario, asistencia en accidente o inspección.',
    d3Items: [
      { title: 'Evaluación de riesgos.', body: 'Evaluación de riesgos por puesto y función según la metodología vigente.' },
      { title: 'Plan de prevención.', body: 'Redacción del plan de prevención obligatorio con medidas, responsables y plazos.' },
      { title: 'Formación de trabajadores.', body: 'Formación básica obligatoria para todos los trabajadores y formación específica de puesto cuando proceda.' },
      { title: 'Reconocimientos médicos.', body: 'Coordinación de los reconocimientos médicos iniciales y periódicos a través de un servicio sanitario autorizado.' },
      { title: 'Auditoría periódica.', body: 'Auditoría trienal del sistema preventivo para empresas de más de cincuenta trabajadores.' },
      { title: 'Coordinación de actividades empresariales.', body: 'Coordinación al concurrir varias empresas en el mismo centro de trabajo.' },
      { title: 'Asistencia en accidente.', body: 'Acompañamiento en accidentes de trabajo — comunicación obligatoria, expediente, relación con la Seguridad Social.' },
      { title: 'Acompañamiento en inspección.', body: 'Asistencia en visitas o requerimientos de la Inspección de Trabajo en aspectos de PRL.' },
    ],
    d4: [
      { eyebrow: 'Pyme con primer personal', body: 'Empresa que contrata a sus primeros trabajadores y desea cumplir desde el primer día las obligaciones de PRL.' },
      { eyebrow: 'Empresa con riesgos físicos', body: 'Producción, hostelería, construcción, transporte, agricultura — sectores en los que las exigencias de PRL son sustanciales y los riesgos son reales.' },
      { eyebrow: 'Empresa tras incidente o inspección', body: 'Empresa que ha sufrido una deficiencia en inspección o un accidente y necesita reforzar su organización preventiva.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Evaluamos su actividad, sus centros, su plantilla y su organización preventiva actual.' },
      { title: 'Construcción del expediente.', body: 'Evaluación de riesgos por puesto, redacción del plan de prevención y planificación de formación y reconocimientos.' },
      { title: 'Ejecución.', body: 'Implantación de medidas, formación de trabajadores y evaluaciones periódicas.' },
      { title: 'Continuidad.', body: 'Interlocutor fijo, revisión anual y aviso proactivo ante cambios de centro o de normativa.' },
    ],
    d6: {
      title: 'Una cadena de hostelería implanta PRL en tres establecimientos.',
      body: 'Grupo de restauración con tres cocinas y aproximadamente veinte trabajadores por establecimiento. Realizamos la evaluación de riesgos por cocina (corte, fuego, levantamiento, riesgos químicos), redactamos el plan de prevención con medidas concretas, organizamos la formación básica para todos los trabajadores y la formación específica para jefes de cocina y establecimos el ciclo anual de revisión. Plazo de implantación: seis semanas; después continuo.',
    },
    d7: [
      { question: '¿Qué obligaciones tengo como empleador en materia de PRL?', answer: 'Todo empleador en España debe disponer de una organización preventiva, una evaluación de riesgos actualizada por puesto y función, un plan de prevención por escrito, formación de los trabajadores y, en la mayoría de sectores, reconocimientos médicos legalmente exigidos. A partir de cincuenta trabajadores se añade la auditoría trienal. El incumplimiento conlleva sanciones administrativas — desde varios cientos hasta más de cuarenta mil euros por infracción — y, en caso de accidente, puede generar responsabilidad penal.' },
      { question: '¿Con qué frecuencia hay que revisar la evaluación de riesgos?', answer: 'Periódicamente — recomendamos un ciclo anual — y ante cualquier cambio que afecte al perfil de riesgo: nuevo puesto, nueva máquina, nuevo procedimiento, accidente o cuasi-accidente. También resulta obligatoria al incorporar nuevos colectivos (trabajadoras embarazadas, jóvenes).' },
      { question: '¿La PRL me afecta como autónomo sin personal?', answer: 'Para el autónomo sin personal no rige la obligación completa de PRL, pero sí la responsabilidad propia de trabajar en seguridad y, al concurrir con otras empresas en el mismo centro, las obligaciones de coordinación. Para autónomos económicamente dependientes y TRADE rigen exigencias adicionales.' },
      { question: '¿Quién puede llevar la organización preventiva?', answer: 'Cuatro vías legales: trabajador propio con habilitación en PRL, servicio de prevención propio interno, servicio de prevención ajeno o el propio empresario en empresas de hasta diez trabajadores con bajo riesgo (asunción personal). Para empresas de hasta veinticinco trabajadores con un solo centro existe simplificación. Acompañamos principalmente la vía del servicio de prevención ajeno — la más habitual en pymes.' },
      { question: '¿Qué hago en caso de accidente de trabajo?', answer: 'Prestar o organizar inmediatamente la atención médica. A continuación: comunicar a la Mutua Colaboradora (entidad que cubre los accidentes de trabajo) en cinco días hábiles, comunicar a la Inspección de Trabajo si es grave (en veinticuatro horas) y registrar el accidente en el expediente de PRL. Acompañamos al cliente en estos pasos y, en accidentes graves, en la posible investigación posterior.' },
    ],
    d8: 'Vigente a 01.05.2026. La normativa de PRL evoluciona. Consulte a López & Mora para su situación actual.',
    d9: {
      heading: 'Hablemos de su situación de PRL en una primera consulta.',
      subkop: 'Treinta minutos para trazar su actividad, su plantilla y su organización preventiva actual.',
      whatsappMessage: 'Buenos días. Tengo una consulta sobre prevención de riesgos laborales para mi empresa.',
    },
    d10: [
      { slug: 'arbeidsrecht', lead: 'para la coordinación con el contrato y el reglamento.' },
      { slug: 'vergunningen', lead: 'para la licencia de apertura del centro de trabajo.' },
      { slug: 'boekhouding', lead: 'para el asiento de costes de PRL y cargas sociales.' },
    ],
  },

  /* Servicio 10 — Protección de datos */
  'gegevensbescherming': {
    slug: 'gegevensbescherming',
    h1: 'La protección de datos en López & Mora es la implantación práctica del Reglamento General de Protección de Datos y de la Ley Orgánica 3/2018 — para empresas que quieren cumplir, no solo documentar.',
    subkop: 'Asumimos roles de DPO externo, ofrecemos proyectos de implantación para pymes, realizamos auditorías y dictámenes jurídicos y le acompañamos ante brechas o inspecciones de la Agencia Española de Protección de Datos.',
    d2Body: 'La protección de datos de una empresa española se rige por el Reglamento General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD). Ambas exigen un registro de actividades, medidas técnicas y organizativas, contratos con encargados, una política de privacidad y, según el perfil de riesgo, un Delegado de Protección de Datos y una Evaluación de Impacto. López & Mora implanta este recorrido por completo y queda disponible como DPO externo.',
    d3Items: [
      { title: 'Implantación RGPD/LOPDGDD.', body: 'Recorrido completo — registro de actividades, análisis de bases jurídicas, política de retención, procedimiento de derechos.' },
      { title: 'DPO externo.', body: 'Delegado de Protección de Datos legalmente exigido para sectores en los que es obligatorio — sanidad, banca, administraciones y tratamientos a gran escala.' },
      { title: 'Contratos con encargados.', body: 'Redacción, revisión y negociación de contratos con encargados — proveedores TIC, plataformas de marketing y otros subencargados.' },
      { title: 'Política de privacidad y cookies.', body: 'Redacción de política de privacidad pública, política de cookies y norma interna de privacidad.' },
      { title: 'Evaluación de Impacto (EIPD).', body: 'Evaluación de riesgos para tratamientos de alto riesgo — videovigilancia, datos biométricos o perfilado a gran escala.' },
      { title: 'Procedimiento de brecha.', body: 'Redacción del procedimiento interno de notificación y, en caso de brecha, acompañamiento en la notificación a la AEPD en el plazo de setenta y dos horas.' },
      { title: 'Formación de personal.', body: 'Formación obligatoria del personal que trata datos personales.' },
      { title: 'Acompañamiento en inspección.', body: 'Asistencia en inspecciones o requerimientos de información de la AEPD.' },
    ],
    d4: [
      { eyebrow: 'Pyme con datos de cliente', body: 'Empresa con base de clientes, plataforma online o base de marketing — que quiere documentar y dejar jurídicamente cerrados sus tratamientos.' },
      { eyebrow: 'Empresa con DPO obligado', body: 'Empresa de sector con DPO legalmente exigido, o que opta voluntariamente por un DPO externo en aras de independencia.' },
      { eyebrow: 'Empresa tras incidente', body: 'Empresa que afronta una brecha, una reclamación de un afectado o una investigación de la AEPD.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Trazamos sus tratamientos, los datos personales y la documentación actual.' },
      { title: 'Construcción del expediente.', body: 'Redactamos el registro de actividades, la política de privacidad y los procedimientos de derechos y brechas.' },
      { title: 'Ejecución.', body: 'Implantación de medidas técnicas y organizativas, formación y, cuando se desea, designación de DPO externo.' },
      { title: 'Continuidad.', body: 'Revisión anual y disponibilidad continua para preguntas, brechas e inspecciones.' },
    ],
    d6: {
      title: 'Un retailer online implanta el RGPD antes de escalar.',
      body: 'S.L. de comercio electrónico crece de varios miles a decenas de miles de clientes y quiere ordenar su protección de datos antes de que sus tratamientos pasen a régimen reforzado. Redactamos el registro de actividades, revisamos la cookie banner al modelo AEPD, redactamos la política de privacidad en cuatro idiomas, suscribimos contratos con la plataforma de email marketing y el hosting y asumimos el rol de DPO externo. Plazo: diez semanas.',
    },
    d7: [
      { question: '¿Necesito un DPO?', answer: 'El Delegado de Protección de Datos es legalmente obligatorio para: administraciones públicas, empresas cuya actividad principal consista en la observación sistemática a gran escala (seguridad, plataformas de marketing) y empresas que traten a gran escala categorías especiales de datos (salud, biométricos, judiciales). Para otras empresas no es obligatorio, pero sí recomendable — un DPO aporta garantía independiente y es una señal sólida frente a clientes y autoridad.' },
      { question: '¿Qué es el registro de actividades de tratamiento?', answer: 'El registro de actividades de tratamiento es el documento central bajo el RGPD. Describe por tratamiento: finalidad, base jurídica, categorías de afectados, categorías de datos, destinatarios, plazo de conservación y medidas técnicas y organizativas. Para empresas a partir de cincuenta trabajadores — y para todas las que tratan datos con riesgo — es obligatorio y debe entregarse a la AEPD a su requerimiento.' },
      { question: '¿Qué hago en caso de brecha de datos?', answer: 'Ante una brecha con riesgo para los afectados — no toda brecha es notificable — debe comunicarse a la AEPD en setenta y dos horas desde el conocimiento. Si el riesgo es alto, debe informarse además al propio afectado. El procedimiento interno que redactamos abarca: detección, primera contención, valoración de riesgo, notificación (cuando proceda), registro interno y evaluación. La rapidez es esencial — la notificación tardía conlleva sanción.' },
      { question: '¿Cómo funciona la cookie banner según las reglas españolas?', answer: 'La AEPD aplica directrices más estrictas que la base europea. Exigencias concretas: botones equivalentes para "aceptar" y "rechazar" (no un "rechazar" oculto tras "preferencias"), elección granular por categoría, ausencia de cookies no necesarias antes del consentimiento e información clara sobre los encargados. Las cookie walls — sitios que niegan el acceso al rechazar las cookies — se admiten de forma limitada y bajo condiciones específicas.' },
      { question: '¿Cuál es la diferencia entre responsable y encargado?', answer: 'El responsable (controller) determina la finalidad y los medios del tratamiento — habitualmente su empresa para su propia base de clientes. El encargado (processor) trata datos personales en nombre del responsable — su proveedor TIC, hosting o plataforma de email marketing. Entre ambos es obligatorio un contrato escrito con cláusulas específicas que el RGPD prescribe.' },
      { question: '¿Trabajan también para empresas fuera de la Comunidad Valenciana?', answer: 'Para implantación RGPD y rol de DPO externo trabajamos también para clientes fuera de nuestra región — la protección de datos se ejecuta mayoritariamente en remoto. Para cuestiones que exigen presencia física — auditorías in situ — valoramos por expediente la viabilidad.' },
    ],
    d8: 'Vigente a 01.05.2026. La normativa de protección de datos y las directrices AEPD evolucionan. Consulte a López & Mora para su situación actual.',
    d9: {
      heading: 'Hablemos de su cuestión de protección de datos en una primera consulta.',
      subkop: 'Treinta minutos para trazar sus tratamientos, su documentación actual y los riesgos posibles.',
      whatsappMessage: 'Buenos días. Tengo una consulta sobre protección de datos (RGPD).',
    },
    d10: [
      { slug: 'juridisch-advies', lead: 'para contratos con encargados y de tratamiento de datos.' },
      { slug: 'arbeidsrecht', lead: 'para el tratamiento de datos de trabajadores.' },
      { slug: 'boekhouding', lead: 'para la conservación de datos personales financieros.' },
    ],
  },

  /* Servicio 11 — Licencias */
  'vergunningen': {
    slug: 'vergunningen',
    h1: 'La tramitación de licencias en López & Mora abarca la solicitud de licencias de apertura, actividad e instalación para sedes en municipios valencianos — desde el primer estudio de viabilidad hasta la concesión.',
    subkop: 'Para empresarios que abren un local, asumen una sede existente, modifican su actividad o solicitan una licencia de alquiler turístico.',
    d2Body: 'El sistema español de licencias conoce dos vías principales: la licencia clásica para actividades con riesgo sustancial y el régimen simplificado de declaración responsable o comunicación previa para actividades más leves. La vía adecuada depende del municipio, de la actividad y de las características físicas del local. López & Mora determina la vía, redacta el expediente, presenta y acompaña hasta la concesión.',
    d3Items: [
      { title: 'Estudio de viabilidad.', body: 'Valoración del local, la actividad y la normativa municipal antes del alquiler o la compra del local.' },
      { title: 'Licencia de apertura.', body: 'Solicitud completa para actividades sometidas al régimen ordinario.' },
      { title: 'Declaración responsable.', body: 'Variante de solicitud para actividades de menor riesgo — más rápida, con la misma responsabilidad posterior.' },
      { title: 'Licencia de actividad.', body: 'Para actividades con riesgo medioambiental, de seguridad o acústico sustancial.' },
      { title: 'Licencia de instalación.', body: 'Para instalaciones específicas — hostelería, producción, almacenamiento de mercancías peligrosas.' },
      { title: 'Cambio de titularidad.', body: 'Asunción de una licencia existente al transmitirse el local.' },
      { title: 'Licencia de alquiler turístico.', body: 'Solicitud del número de registro turístico para vivienda de uso turístico en la Comunidad Valenciana.' },
      { title: 'Coordinación de licencias en obra.', body: 'Coherencia entre licencia de obra, licencia de actividad y primera ocupación.' },
    ],
    d4: [
      { eyebrow: 'Empresa en constitución', body: 'Empresario extranjero o nacional que abre una primera sede — restaurante, comercio, nave, oficina. Pide acompañamiento integral desde la elección del local.' },
      { eyebrow: 'Inversor inmobiliario con planes de alquiler', body: 'Inversor que quiere alquilar un apartamento o vivienda a turistas y necesita el registro autonómico exigido.' },
      { eyebrow: 'Empresa en compraventa', body: 'Empresario que adquiere un negocio existente y necesita poner la licencia a su nombre — a menudo con verificación adicional de su vigencia.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Evaluamos su actividad prevista, el local y la normativa municipal.' },
      { title: 'Construcción del expediente.', body: 'Redactamos el expediente completo — plan de proyecto, documentación técnica y, cuando proceda, colaboración con arquitecto o ingeniero técnico.' },
      { title: 'Ejecución.', body: 'Presentación al ayuntamiento, seguimiento de requerimientos o reparos y acompañamiento hasta la concesión.' },
      { title: 'Continuidad.', body: 'Avisamos cuando cambia la normativa que afecta a su licencia.' },
    ],
    d6: {
      title: 'Un inversor belga obtiene licencia para dos viviendas de uso turístico.',
      body: 'Inversor de Amberes compra dos apartamentos en Valencia capital para alquiler turístico. Evaluamos la situación urbanística de ambos inmuebles, comprobamos que la comunidad de propietarios admite el alquiler, solicitamos el número de registro turístico ante la Comunidad Valenciana y coordinamos con nuestro asesor fiscal la obligación declarativa por rentas de no residente. Plazo: siete semanas para ambos registros.',
    },
    d7: [
      { question: '¿Necesito licencia para abrir un comercio o restaurante?', answer: 'Casi siempre, en una de las dos formas. Para actividades de bajo riesgo — un comercio común, una oficina — basta en la mayoría de municipios valencianos una declaración responsable que autoriza el inicio de la actividad de inmediato (bajo responsabilidad propia). Para actividades de mayor riesgo — hostelería, oficios con emisión acústica o de olores — rige una licencia de actividad formal con valoración previa por el ayuntamiento.' },
      { question: '¿Cuánto dura una licencia de apertura?', answer: 'Una declaración responsable permite el inicio inmediato — el ayuntamiento controla a posteriori, habitualmente en los tres a seis meses siguientes. Una licencia de actividad formal dura de dos a seis meses según complejidad, municipio y eventuales reparos. Cuando hay obra — reforma — debe atenderse a la coherencia entre licencia de obra y licencia de actividad, lo que puede alargar el plazo.' },
      { question: '¿Cómo solicito una licencia de alquiler turístico en la Comunidad Valenciana?', answer: 'El alquiler turístico en Valencia exige inscripción en el Registro de Turismo de la Comunidad Valenciana con un número de registro único. Requisitos: el inmueble debe cumplir las exigencias mínimas (cédula de habitabilidad, instalaciones técnicas), la comunidad de propietarios o el plan urbanístico no deben prohibirlo y, tras los últimos cambios, en determinados municipios y barrios rigen restricciones adicionales. Verificamos la viabilidad antes.' },
      { question: '¿Qué pasa si alquilo un local cuya licencia anterior ya no encaja?', answer: 'Una licencia se vincula a la combinación de actividad y local. Al cambiar de actividad — por ejemplo, un local antes autorizado como comercio que ahora se usa como hostelería — se requiere una nueva licencia o una modificación. En actividad idéntica basta el cambio de titularidad. Alquilar o comprar un local sin verificar la situación de su licencia es una trampa frecuente — recomendamos la verificación previa a la firma del contrato de alquiler o compraventa.' },
      { question: '¿Qué hago si el ayuntamiento dicta un reparo o requerimiento?', answer: 'Un requerimiento municipal debe responderse en el plazo señalado, habitualmente de diez a quince días hábiles. Redactamos la respuesta, con la fundamentación y, cuando proceda, documentación técnica complementaria. Ante una controversia mantenida cabe recurso de reposición o recurso contencioso-administrativo.' },
    ],
    d8: 'Vigente a 01.05.2026. La normativa municipal y autonómica de licencias evoluciona. Consulte a López & Mora para su situación actual.',
    d9: {
      heading: 'Hablemos de su cuestión de licencias en una primera consulta.',
      subkop: 'Treinta minutos para trazar su actividad, su local y la normativa municipal — y señalar la vía adecuada de licencia.',
      whatsappMessage: 'Buenos días. Tengo una consulta sobre licencias de apertura o de actividad.',
    },
    d10: [
      { slug: 'bedrijfsoprichting', lead: 'al abrir simultáneamente la sociedad y el local.' },
      { slug: 'juridisch-advies', lead: 'para evaluar el contrato de alquiler o compraventa del local.' },
      { slug: 'arbo-prl', lead: 'en locales con instalaciones relevantes para PRL.' },
    ],
  },
};
