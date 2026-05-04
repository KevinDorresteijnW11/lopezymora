/**
 * Contenido de páginas situación (ES) — concept-vertaling, vereist native revisie.
 */
import type { SituationPageContent } from './nl';

export const SITUATIONS_CONTENT: Record<string, SituationPageContent> = {
  'buitenlandse-investeerders': {
    slug: 'buitenlandse-investeerders',
    h1: 'Usted compra inmueble en Valencia. ¿Qué tramitamos a su alrededor?',
    subkop:
      'Una compra española es más que una escritura notarial. Bajo la transacción se sitúan el NIE, la estructura fiscal, la cláusula sucesoria, la obligación declarativa para no residentes, el IBI y, ante planes de alquiler, el registro turístico. Llevamos estos elementos como un único expediente, en su idioma.',
    s2Intro:
      'Bajo cada compra inmobiliaria en Valencia confluyen cinco o seis cuestiones. Asesores fragmentados las tratan por separado — pero se afectan entre sí. Una estructura fiscal poco afortunada puede menoscabar una cláusula sucesoria favorable. Una licencia ausente puede deshacer una compra. Con nosotros confluyen en un único expediente.',
    s2Disciplines: [
      'Jurídico — título de propiedad, due diligence, escritura',
      'Fiscal — declaración de no residentes, IBI, plusvalía',
      'NIE — requisito para todo comprador extranjero',
      'Sucesiones — cláusula testamentaria, Reglamento Europeo',
      'Licencias — ante planes de alquiler o uso empresarial',
      'Contabilidad — al comprar mediante sociedad española',
    ],
    s3Items: [
      { serviceSlug: 'juridisch-advies', lead: 'para due diligence y escritura.' },
      { serviceSlug: 'fiscaal-advies', lead: 'para IRPF de no residentes y Modelo 720.' },
      { serviceSlug: 'bedrijfsoprichting', lead: 'al comprar a través de una sociedad española holding.' },
      { serviceSlug: 'vergunningen', lead: 'para el registro de alquiler turístico.' },
    ],
    s4: [
      { question: '¿Necesito un NIE para comprar inmueble en España?', answer: 'Sí. El NIE — Número de Identidad de Extranjero — se exige a todo comprador extranjero en el momento de la escritura. Lo solicitamos en una fase temprana del expediente, en paralelo con la due diligence jurídica, para no demorar la compra. Plazo: de diez a veinte días hábiles, según vía.' },
      { question: '¿Cuáles son los costes totales sobre el precio de compra?', answer: 'Para la compra de vivienda por particular extranjero hay tres componentes principales sobre el precio: el Impuesto de Transmisiones (ITP) o IVA — según sea segunda mano u obra nueva, en torno al seis-diez por ciento en la Comunidad Valenciana —, los gastos de notaría e inscripción en el Registro de la Propiedad (uno-dos por ciento juntos) y, si hay financiación, los gastos bancarios y de constitución de hipoteca. En la intake elaboramos un presupuesto total fiable.' },
      { question: '¿Cómo funciona el Impuesto de Sucesiones en España para mis herederos neerlandeses?', answer: 'El Impuesto de Sucesiones se aplica sobre la parte de la herencia situada en España — para sus herederos sobre todo el inmueble español. Tras una sentencia europea, los herederos UE disfrutan de los mismos tipos autonómicos que los residentes. En la Comunidad Valenciana rige una exención significativa entre padres, hijos y cónyuge y una bonificación de hasta el noventa y nueve por ciento sobre la cuota restante bajo condiciones. Una buena planificación testamentaria — testamento español con elección de ley — reduce el riesgo notablemente.' },
      { question: '¿Tengo que declarar en España si no resido aquí?', answer: 'Sí. Para no residentes con inmueble en España es obligatoria la declaración anual mediante Modelo 210. En uso propio rige una renta presunta al veinticuatro por ciento (diecinueve por ciento para residentes UE/EEE). En alquiler rige la renta efectiva menos los gastos deducibles — para residentes UE/EEE el neto al diecinueve por ciento. Adicionalmente, anualmente el IBI municipal.' },
      { question: '¿Puedo alquilar el inmueble a turistas?', answer: 'En la mayoría de los casos sí, bajo condiciones. Se requiere: inscripción en el Registro de Turismo de la Comunidad Valenciana con número de registro, cédula de habitabilidad y, según municipio y barrio, ausencia de restricciones locales. En determinados barrios de Valencia capital rigen moratorias o restricciones que varían por zona. Verificamos la viabilidad antes de la compra.' },
      { question: '¿Puedo comprar a través de una sociedad española en lugar de como particular?', answer: 'Sí, en supuestos específicos puede ser ventajoso — sobre todo con varios inmuebles, alta renta de alquiler o intención de reestructuración bajo holding. Cambia la lógica fiscal de IRPF de no residentes a Sociedades (veinticinco por ciento) y permite costes financieros deducibles. Si conviene en su caso depende de su fiscalidad de origen, estructura financiera y horizonte.' },
      { question: '¿Cómo gestionan la compra si no puedo estar presente en España?', answer: 'Trabajamos con poder notarial. Usted firma el poder ante notario en su país o en el consulado español, debidamente apostillado. Le representamos a continuación ante el notario español para la escritura — y ante el banco para la constitución de hipoteca si procede. Para el NIE se requiere bien presencia física en consulado, bien un poder específico para NIE.' },
      { question: '¿Colaboran con mi agente o abogado en mi país?', answer: 'Sí. Para nuestros inversores internacionales, la coordinación con el agente (sobre condiciones) y el asesor del país de origen (sobre la ruta fiscal) es rutina. Solicitamos autorización de correspondencia y alineamos en los puntos esenciales.' },
    ],
    s5Variant: 'available',
    s5Body:
      'Treinta y cinco páginas sobre estructura jurídica, consecuencias fiscales, implicaciones sucesorias y pasos prácticos — redactadas por nuestros asesores. Disponible en cuatro idiomas, gratuita, previo registro de correo electrónico.',
    s6: {
      title: 'Un inversor neerlandés adquiere una segunda vivienda en la costa.',
      body: 'Inversor de Ámsterdam compra una vivienda vacacional en la provincia de Valencia, con intención de alquiler parcial. Tramitamos el NIE, ejecutamos la due diligence jurídica del inmueble (título y cargas), estructuramos la compra para una fiscalidad óptima de no residentes, redactamos una cláusula testamentaria con elección del derecho neerlandés y solicitamos el registro de alquiler turístico. Plazo: seis semanas desde la primera consulta hasta la firma notarial.',
    },
    s7: {
      heading: 'Uno o dos asesores senior con neerlandés e inglés fluidos.',
      subkop:
        'Nuestra clientela inversora es mayoritariamente neerlandesa, alemana y británica. Para su expediente designamos en la intake un regente fijo que habla su idioma — y comprende su contexto de origen.',
    },
    s8: {
      heading: 'Hablemos de su compra en una primera consulta — en su idioma.',
      subkop: 'Treinta minutos para trazar sus planes, el inmueble y la estructura, e indicar qué disciplinas toca su expediente.',
      whatsappMessage: 'Buenos días. Estoy considerando una inversión inmobiliaria en España y tengo una consulta.',
    },
  },

  'ondernemingen': {
    slug: 'ondernemingen',
    h1: 'Usted inicia o amplía en España. ¿Qué le ponemos en marcha?',
    subkop:
      'Constituir una empresa española es cuatro disciplinas a la vez: forma jurídica, régimen fiscal, derecho laboral y licencia. Las llevamos como un único expediente — para quien empieza, para quien abre filial desde Países Bajos, Bélgica, Alemania o Reino Unido, y para quien profesionaliza su estructura como autónomo.',
    s2Intro:
      'Bajo una empresa española confluyen al menos cuatro — frecuentemente cinco — disciplinas. La forma jurídica determina el régimen fiscal. El régimen fiscal afecta la relación laboral con los administradores. La relación laboral toca la Seguridad Social. Y por encima de todo, las licencias del local. Las llevamos como un único expediente.',
    s2Disciplines: [
      'Constitución — forma jurídica, estatutos, altas',
      'Fiscal — Sociedades, IVA, ruta fiscal con matriz extranjera',
      'Laboral — primeros contratos, aplicación de convenio',
      'Licencias — apertura del local',
      'Contabilidad — puesta en marcha y llevanza',
      'PRL — al haber personal',
    ],
    s3Items: [
      { serviceSlug: 'bedrijfsoprichting', lead: 'para forma jurídica, estatutos y altas.' },
      { serviceSlug: 'fiscaal-advies', lead: 'para Sociedades y ruta fiscal internacional.' },
      { serviceSlug: 'arbeidsrecht', lead: 'para sus primeros contratos laborales.' },
      { serviceSlug: 'vergunningen', lead: 'para la licencia de apertura del local.' },
      { serviceSlug: 'boekhouding', lead: 'para llevanza corriente y cuentas anuales.' },
    ],
    s4: [
      { question: '¿Qué forma jurídica encaja con un extranjero que empieza en España?', answer: 'En la mayoría de los casos la S.L. (Sociedad Limitada) — equivalente a la BV neerlandesa o GmbH alemana. Capital mínimo tres mil euros, responsabilidad limitada, adecuada para pequeñas y medianas. Para socios únicos existe la S.L.U. Para estructuras mayores o sectores específicos puede ser preferible una S.A. o cooperativa — lo determinamos en la intake según sus planes.' },
      { question: '¿Cuánto dura una constitución completa?', answer: 'De cuatro a seis semanas desde la intake hasta el alta operativa en un expediente estándar. Principales retrasos: solicitud de NIE (diez-veinte días hábiles), disponibilidad de notario y banco, y la rapidez con que los socios aporten poderes y documentos. Con buena preparación cuatro semanas son alcanzables; con socios extranjeros que no se desplazan, seis es realista.' },
      { question: '¿Cómo funciona fiscalmente si amplío mi empresa neerlandesa a España?', answer: 'Para una matriz neerlandesa con filial española aplica el convenio hispano-neerlandés y la Directiva matriz-filial UE. Los dividendos de la filial española a la matriz neerlandesa quedan, bajo condiciones, exentos de retención española. La filial paga Sociedades del veinticinco por ciento (reducido al quince por ciento en los dos primeros ejercicios con beneficios). La ruta fiscal — precios de transferencia, préstamos intercompañía, royalties — debe estructurarse con cuidado; lo coordinamos con su asesor neerlandés.' },
      { question: '¿Cuáles son los costes laborales reales de un trabajador español?', answer: 'Sobre el bruto se añaden cargas patronales del treinta a treinta y dos por ciento — principalmente Seguridad Social. Adicionalmente: pagas extras (decimotercera y decimocuarta) cuando lo prescribe el convenio, vacaciones y eventuales bonus. Para una previsión fiable del coste laboral total observamos su convenio y patrón sectorial.' },
      { question: '¿Necesito un administrador español o puede residir en el extranjero?', answer: 'El administrador no necesita residir en España, pero sí disponer de NIE. Para puestos específicos — administrador único o solidario — puede exigirse declaración complementaria. En la práctica funciona que el empresario extranjero sea el administrador; para la dirección operativa local se designa a menudo un apoderado o director operativo español.' },
      { question: '¿Qué licencia necesito para mi local?', answer: 'Según actividad y municipio: una declaración responsable (ruta rápida, actividades ligeras) o una licencia de actividad formal (actividades más fuertes). Para producción, almacenamiento de mercancías peligrosas u hostelería suele añadirse una licencia de instalación. Lo evaluamos por local y municipio antes de firmar el contrato de alquiler o compraventa.' },
      { question: '¿Puedo operar como autónomo antes de constituir una S.L.?', answer: 'Sí, y para algunos emprendedores iniciales es la ruta acertada. La condición de autónomo se obtiene más rápido y conlleva costes fijos menores. Por encima de un cierto volumen — habitualmente desde cincuenta mil euros de beneficio neto anual — la S.L. resulta fiscalmente más atractiva. Acompañamos la transición cuando tiene sentido.' },
      { question: '¿Qué plazos debo conocer tras la constitución?', answer: 'Para una S.L. los plazos fijos principales son: IVA trimestral (Modelo 303 — antes del día veinte del mes siguiente al trimestre), IRPF trimestral sobre cuentas pagadas (Modelo 111), pagos fraccionados de Sociedades (Modelo 202 — abril, octubre, diciembre), Sociedades anual (Modelo 200 — antes del 25 de julio), depósito de cuentas anuales (en el mes siguiente a la aprobación de la junta, típicamente antes del 30 de julio). Vigilamos este ciclo por cliente.' },
    ],
    s5Variant: 'upcoming',
    s5Body:
      'Una guía sobre cómo establecer una empresa en España como extranjero — con atención a forma jurídica, ruta fiscal y derecho laboral — aparecerá en otoño de 2026. Deje su correo electrónico y le avisaremos cuando esté disponible.',
    s6: {
      title: 'Un empresario alemán amplía a Castellón.',
      body: 'GmbH bávara desea una filial productiva española para el mercado del sur de Europa. Establecimos la estructura S.L. como filial al cien por cien, gestionamos el NIE para los administradores, ejecutamos la escritura por poder, redactamos los primeros cuatro contratos laborales y tramitamos la licencia de apertura para la nave de producción. Plazo: diez semanas desde la solicitud del NIE hasta la apertura operativa.',
    },
    s7: {
      heading: 'Asesores senior que conocen su contexto de origen.',
      subkop:
        'Nuestra clientela empresarial es mayoritariamente neerlandesa, alemana, belga y británica. En la intake designamos un regente fijo que habla su idioma y comprende su contexto — para coordinar con su asesor existente y para entender su lógica de negocio.',
    },
    s8: {
      heading: 'Hablemos de su constitución o expansión en una primera consulta.',
      subkop: 'Treinta minutos para trazar sus planes, la estructura deseada y el plazo — e indicar si somos el despacho adecuado.',
      whatsappMessage: 'Buenos días. Quiero establecer una empresa en España y tengo una consulta.',
    },
  },

  'internationale-residenten': {
    slug: 'internationale-residenten',
    h1: 'Usted vive en España. ¿Qué tramitamos para usted?',
    subkop:
      'Vivir en España le coloca, antes o después, ante una cuestión española: una declaración que no conoce, una herencia con consecuencias transfronterizas, una obligación de Modelo 720, una estructura autónoma que ya no encaja, o un conflicto con empleador o proveedor. Le acompañamos en su idioma, desde la experiencia española.',
    s2Intro:
      'Un residente internacional plantea cuestiones distintas a un particular español. Pensiones extranjeras, activos extranjeros, contexto de doble residencia, herencias internacionales, contratos laborales no españoles — cada elemento exige conocimiento del derecho español y del convenio o reglamento europeo aplicable.',
    s2Disciplines: [
      'Fiscal — IRPF, Modelo 720, Patrimonio',
      'Jurídico — sucesiones, contratos, derecho internacional privado',
      'Laboral — ante conflicto laboral o cuestión de autonomía',
      'Protección de datos — al tener pequeña empresa con datos de cliente',
    ],
    s3Items: [
      { serviceSlug: 'fiscaal-advies', lead: 'para IRPF, Modelo 720 e Impuesto de Sucesiones.' },
      { serviceSlug: 'juridisch-advies', lead: 'para sucesiones y derecho internacional privado.' },
      { serviceSlug: 'arbeidsrecht', lead: 'ante conflicto laboral.' },
      { serviceSlug: 'gegevensbescherming', lead: 'al disponer de pequeña empresa.' },
    ],
    s4: [
      { question: '¿Cuándo soy residente fiscal en España?', answer: 'Es residente fiscal cuando permanece más de ciento ochenta y tres días por año natural en España, o cuando su centro de intereses económicos o vitales se encuentra en España, o cuando su cónyuge e hijos menores residen en España. Cualquiera de los tres es suficiente. La residencia conlleva tributación mundial en España — sus ingresos y patrimonio extranjeros se incluyen, con compensación según los convenios.' },
      { question: '¿Qué es el Modelo 720 y debo presentarlo?', answer: 'El Modelo 720 es una declaración informativa obligatoria para residentes españoles con activos en el extranjero por encima de cincuenta mil euros por categoría: cuentas bancarias, valores y seguros, o inmuebles. Presentación antes del 31 de marzo respecto al 31 de diciembre del año anterior. Las antiguas sanciones por presentación tardía han sido limitadas por sentencia UE, pero la obligación de presentar permanece plenamente vigente.' },
      { question: '¿Cómo funciona el Impuesto de Sucesiones para mí como extranjero en España?', answer: 'Se aplica regionalmente. En la Comunidad Valenciana — para quien aquí reside — rige una exención significativa entre padres, hijos y cónyuge y una bonificación de hasta el noventa y nueve por ciento sobre la cuota restante bajo condiciones. Para herencias procedentes del país de origen rigen reglas específicas de compensación según convenio. Una buena planificación testamentaria — testamento español con elección de ley — reduce el riesgo notablemente.' },
      { question: '¿Cómo se grava mi pensión extranjera en España?', answer: 'Según convenio. Para una pensión neerlandesa rige — según el tipo — frecuentemente tributación en Países Bajos (por ejemplo AOW parcial y pensiones de empresa bajo determinadas condiciones) y tributación en España para otras componentes, con compensación para evitar doble imposición. Para pensiones británicas, alemanas y francesas rigen reglas propias. Esto exige análisis riguroso por cliente — no existe una regla general.' },
      { question: 'Trabajo como autónomo. ¿Puede mejorar fiscalmente?', answer: 'Para autónomos con beneficio neto sustancial — habitualmente desde cincuenta mil euros anuales — una S.L. suele resultar fiscalmente más atractiva. Argumentos: Sociedades del veinticinco por ciento (frente a tipos IRPF que escalan más), gastos deducibles de empresa, responsabilidad limitada y opciones de estrategia de dividendos. Lo calculamos sobre su situación concreta y las consecuencias en su país de origen.' },
      { question: '¿Qué hago si tengo conflicto con mi empleador?', answer: 'El derecho laboral español ofrece a trabajadores extranjeros la misma protección que a los españoles. Ante despido que considere injustificado rige un plazo de veinte días hábiles para impugnar mediante conciliación SMAC y, sin solución, recurso ante el Juzgado de lo Social. La rapidez es esencial — los plazos son fatales. Evaluamos su caso en una primera consulta.' },
      { question: 'Recibo una herencia española como neerlandés. ¿Qué tramito?', answer: 'Una herencia española para un heredero neerlandés requiere: declaración de herederos (testamento español o, en su defecto, declaración de herederos), aceptación ante notario español (con poder es posible), declaración del Impuesto de Sucesiones en seis meses y, ante inmueble, transmisión en el Registro de la Propiedad. Llevamos el recorrido completo, con coordinación con su asesor neerlandés cuando se desea.' },
      { question: '¿Qué documentos necesito para iniciar un expediente con ustedes?', answer: 'Para una primera consulta suele bastar: NIE o pasaporte, breve descripción de su situación y documentos recientes relevantes (última declaración, carta de un organismo, escritura). En la intake comentamos qué se necesita además. Para expedientes en marcha rige: mejor documentos de más que de menos — acelera la valoración.' },
      { question: '¿Colaboran con mi asesor en Países Bajos o Reino Unido?', answer: 'Sí. Para nuestros residentes internacionales la coordinación con el asesor en el país de origen es rutina. Solicitamos poder y autorización de correspondencia y alineamos en los puntos esenciales — ruta fiscal, sucesiones, Seguridad Social.' },
      { question: '¿Cuánto cuesta una primera consulta?', answer: 'Una primera consulta de treinta minutos cuesta setenta y cinco euros. Al continuar el encargo, ese importe se descuenta de la primera factura. La consulta es de pago consciente para asegurar la seriedad mutua — y para responder sin lenguaje comercial a su cuestión concreta.' },
    ],
    s5Variant: 'upcoming',
    s5Body:
      'Una guía sobre vivir en España como extranjero — con atención a fiscalidad, sucesiones y derecho laboral — aparecerá en otoño de 2026. Deje su correo electrónico y le avisaremos cuando esté disponible.',
    s6: {
      title: 'Un jubilado británico regulariza su posición fiscal tras trasladarse a Alicante.',
      body: 'Rentista británico se traslada tras la jubilación a la Costa Blanca y pasa a ser residente fiscal en España. Le redactamos su primer IRPF — atendiendo al convenio hispano-británico sobre rentas de pensión —, gestionamos la declaración de Modelo 720 sobre su cartera británica e ISA y ejecutamos el Impuesto sobre el Patrimonio para la parte por encima del umbral autonómico. Plazo del primer año: seis semanas.',
    },
    s7: {
      heading: 'Asesores senior en cuatro idiomas, con experiencia en expedientes internacionales.',
      subkop:
        'Nuestra clientela residente es mayoritariamente neerlandesa, británica, alemana y belga. En la intake designamos un regente fijo que habla su idioma y comprende su contexto.',
    },
    s8: {
      heading: 'Hablemos de su cuestión en una primera consulta — en su idioma.',
      subkop: 'Treinta minutos para trazar su situación e indicar el siguiente paso.',
      whatsappMessage: 'Buenos días. Vivo en España y tengo una consulta sobre mi situación.',
    },
  },
};
