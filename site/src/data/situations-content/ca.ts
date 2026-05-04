/**
 * Contingut de pàgines situació (ES) — concept-vertaling, vereist native revisie.
 */
import type { SituationPageContent } from './nl';

export const SITUATIONS_CONTENT: Record<string, SituationPageContent> = {
  'buitenlandse-investeerders': {
    slug: 'buitenlandse-investeerders',
    h1: 'Vós compreu inmueble en Valencia. ¿Què tramitamos a su alrededor?',
    subkop:
      'Una compra espanyola es más que una escritura notarial. Bajo la transacción se sitúan el NIE, la estructura fiscal, la cláusula sucesoria, la obligación declarativa per a no residentes, el IBI y, ante planes de alquiler, el registro turístico. Llevamos estos elementos como un único expediente, en el seu idioma.',
    s2Intro:
      'Bajo cada compra inmobiliaria en Valencia confluyen cinco o seis qüestions. Asesores fragmentados las tratan por separado — pero se afectan entre sí. Una estructura fiscal poco afortunada puede menoscabar una cláusula sucesoria favorable. Una licencia ausente puede deshacer una compra. Con nosotros confluyen en un único expediente.',
    s2Disciplines: [
      'Jurídico — título de propiedad, due diligence, escritura',
      'Fiscal — declaració de no residentes, IBI, plusvalía',
      'NIE — requisito per a todo comprador estranger',
      'Sucesiones — cláusula testamentaria, Reglamento Europeo',
      'Licencias — ante planes de alquiler o uso empresarial',
      'Contabilidad — en comprar mediante sociedad espanyola',
    ],
    s3Items: [
      { serviceSlug: 'juridisch-advies', lead: 'para due diligence i escritura.' },
      { serviceSlug: 'fiscaal-advies', lead: 'para IRPF de no residentes i Modelo 720.' },
      { serviceSlug: 'bedrijfsoprichting', lead: 'en comprar a través de una sociedad espanyola holding.' },
      { serviceSlug: 'vergunningen', lead: 'para el registro de alquiler turístico.' },
    ],
    s4: [
      { question: '¿Necesito un NIE per a comprar inmueble en Espanya?', answer: 'Sí. El NIE — Número de Identidad de Extranjero — se exige a todo comprador estranger en el momento de la escritura. Lo solicitamos en una fase temprana del expediente, en paralelo con la due diligence jurídica, per a no demorar la compra. Termini: de diez a veinte días hábiles, según vía.' },
      { question: '¿Cuáles son los costes totales sobre el precio de compra?', answer: 'Per a la compra de vivienda por particular estranger hay tres componentes principales sobre el precio: el Impuesto de Transmisiones (ITP) o IVA — según sea segunda mano u obra nueva, en torno al seis-diez por ciento en la Comunitat Valenciana —, los gastos de notaría e inscripción en el Registro de la Propiedad (uno-dos por ciento juntos) y, si hay financiación, los gastos bancarios i de constitución de hipoteca. En la intake elaboramos un presupuesto total fiable.' },
      { question: '¿Com funciona el Impuesto de Sucesiones en Espanya per a mis herederos neerlandeses?', answer: 'El Impuesto de Sucesiones se aplica sobre la parte de la herència situada en Espanya — per a sus herederos sobre todo el inmueble espanyol. Tras una sentencia europea, los herederos UE disfrutan de los mismos tipos autonómicos que los residentes. En la Comunitat Valenciana rige una exención significativa entre padres, hijos i cónyuge i una bonificación de hasta el noventa i nueve por ciento sobre la cuota restante bajo condiciones. Una buena planificación testamentaria — testamento espanyol con elección de ley — reduce el riesgo notablemente.' },
      { question: '¿Tengo que declarar en Espanya si no resido aquí?', answer: 'Sí. Per a no residentes con inmueble en Espanya es obligatoria la declaració anual mediante Modelo 210. En uso propio rige una renta presunta al veinticuatro por ciento (diecinueve por ciento per a residentes UE/EEE). En alquiler rige la renta efectiva menos los gastos deducibles — per a residentes UE/EEE el neto al diecinueve por ciento. Adicionalmente, anualmente el IBI municipal.' },
      { question: '¿Puedo alquilar el inmueble a turistas?', answer: 'En la mayoría de los casos sí, bajo condiciones. Se requiere: inscripción en el Registro de Turismo de la Comunitat Valenciana con número de registro, cédula de habitabilidad y, según municipio i barrio, ausencia de restricciones locales. En determinados barrios de Valencia capital rigen moratorias o restricciones que varían por zona. Verificamos la viabilidad antes de la compra.' },
      { question: '¿Puedo comprar a través de una sociedad espanyola en lugar de como particular?', answer: 'Sí, en supuestos específicos puede ser ventajoso — sobre todo con varios inmuebles, alta renta de alquiler o intención de reestructuración bajo holding. Cambia la lógica fiscal de IRPF de no residentes a Sociedades (veinticinco por ciento) i permite costes financers deducibles. Si conviene en su caso depende de su fiscalidad de origen, estructura financera i horizonte.' },
      { question: '¿Com gestionan la compra si no puedo estar presente en Espanya?', answer: 'Trabajamos con poder notarial. Usted firma el poder ante notario en su país o en el consulado espanyol, debidamente apostillado. Le representamos a continuación ante el notario espanyol per a la escritura — i ante el banco per a la constitución de hipoteca si procede. Per a el NIE se requiere bien presencia física en consulado, bien un poder específico per a NIE.' },
      { question: '¿Colaboran con mi agente o abogado en mi país?', answer: 'Sí. Per a nuestros inversors internacionales, la coordinación con el agente (sobre condiciones) i el assessor del país de origen (sobre la ruta fiscal) es rutina. Solicitamos autorización de correspondencia i alineamos en los puntos esenciales.' },
    ],
    s5Variant: 'available',
    s5Body:
      'Treinta i cinco páginas sobre estructura jurídica, consecuencias fiscales, implicaciones sucesorias i pasos prácticos — redactadas por nuestros assessors. Disponible en cuatro idiomas, gratuita, previo registro de correu electrònic.',
    s6: {
      title: 'Un inversor neerlandès adquiere una segunda vivienda en la costa.',
      body: 'Inversor de Ámsterdam compra una vivienda vacacional en la provincia de Valencia, con intención de alquiler parcial. Tramitamos el NIE, ejecutamos la due diligence jurídica del inmueble (título i cargas), estructuramos la compra per a una fiscalidad óptima de no residentes, redactamos una cláusula testamentaria con elección del derecho neerlandès i solicitamos el registro de alquiler turístico. Termini: seis setmanes desde la primera consulta hasta la firma notarial.',
    },
    s7: {
      heading: 'Uno o dos assessors senior con neerlandès e inglés fluidos.',
      subkop:
        'Nuestra clientela inversora es mayoritariamente neerlandesa, alemana i británica. Per a el seu expedient designamos en la intake un regente fijo que habla el seu idioma — i comprende el seu context de origen.',
    },
    s8: {
      heading: 'Parlem de su compra en una primera consulta — en el seu idioma.',
      subkop: 'Treinta minutos per a trazar els seus plans, el inmueble i la estructura, e indicar què disciplinas toca el seu expedient.',
      whatsappMessage: 'Bon dia. Estic considerant una inversión inmobiliaria en Espanya i tengo una consulta.',
    },
  },

  'ondernemingen': {
    slug: 'ondernemingen',
    h1: 'Vós inicieu o amplía en Espanya. ¿Què le ponemos en marcha?',
    subkop:
      'Constituir una empresa espanyola es cuatro disciplinas a la vez: forma jurídica, régimen fiscal, derecho laboral i licencia. Las llevamos como un único expediente — per a quien empieza, per a quien abre filial desde Països Baixos, Bélgica, Alemanya o Regne Unit, i per a quien profesionaliza su estructura como autónomo.',
    s2Intro:
      'Bajo una empresa espanyola confluyen al menos cuatro — frecuentemente cinco — disciplinas. La forma jurídica determina el régimen fiscal. El régimen fiscal afecta la relación laboral con los administradores. La relación laboral toca la Seguridad Social. Y por encima de todo, las licencias del local. Las llevamos como un único expediente.',
    s2Disciplines: [
      'Constitución — forma jurídica, estatutos, altas',
      'Fiscal — Sociedades, IVA, ruta fiscal con matriz extranjera',
      'Laboral — primeros contractes, aplicación de convenio',
      'Licencias — apertura del local',
      'Contabilidad — puesta en marcha i llevanza',
      'PRL — en haver personal',
    ],
    s3Items: [
      { serviceSlug: 'bedrijfsoprichting', lead: 'para forma jurídica, estatutos i altas.' },
      { serviceSlug: 'fiscaal-advies', lead: 'para Sociedades i ruta fiscal internacional.' },
      { serviceSlug: 'arbeidsrecht', lead: 'para els seus primers contractes laborales.' },
      { serviceSlug: 'vergunningen', lead: 'para la licencia de apertura del local.' },
      { serviceSlug: 'boekhouding', lead: 'para llevanza corriente i comptes anuales.' },
    ],
    s4: [
      { question: '¿Què forma jurídica encaja con un estranger que empieza en Espanya?', answer: 'En la mayoría de los casos la S.L. (Sociedad Limitada) — equivalente a la BV neerlandesa o GmbH alemana. Capital mínimo tres mil euros, responsabilidad limitada, adecuada per a pequeñas i medianas. Per a socios únicos existe la S.L.U. Per a estructuras mayores o sectores específicos puede ser preferible una S.A. o cooperativa — lo determinamos en la intake según els seus plans.' },
      { question: '¿Quant dura una constitución completa?', answer: 'De cuatro a seis setmanes desde la intake hasta el alta operativa en un expediente estándar. Principales retrasos: solicitud de NIE (diez-veinte días hábiles), disponibilidad de notario i banco, i la rapidez con que los socios aporten poderes i documentos. Con buena preparación cuatro setmanes son alcanzables; con socios estrangers que no se desplazan, seis es realista.' },
      { question: '¿Com funciona fiscalmente si amplío mi empresa neerlandesa a Espanya?', answer: 'Per a una matriz neerlandesa con filial espanyola aplica el convenio hispano-neerlandès i la Directiva matriz-filial UE. Los dividendos de la filial espanyola a la matriz neerlandesa quedan, bajo condiciones, exentos de retención espanyola. La filial paga Sociedades del veinticinco por ciento (reducido al quince por ciento en los dos primeros ejercicios con beneficios). La ruta fiscal — precios de transferencia, préstamos intercompañía, royalties — debe estructurarse con cuidado; lo coordinamos con su assessor neerlandès.' },
      { question: '¿Cuáles son los costes laborales reales de un treballador espanyol?', answer: 'Sobre el bruto se añaden cargas patronales del treinta a treinta i dos por ciento — principalmente Seguridad Social. Adicionalmente: pagas extras (decimotercera i decimocuarta) cuando lo prescribe el convenio, vacaciones i eventuales bonus. Per a una previsión fiable del coste laboral total observamos su convenio i patrón sectorial.' },
      { question: '¿Necesito un administrador espanyol o puede residir en el estranger?', answer: 'El administrador no necesita residir en Espanya, pero sí disponer de NIE. Per a puestos específicos — administrador único o solidario — puede exigirse declaració complementaria. En la práctica funciona que el empresario estranger sea el administrador; per a la dirección operativa local se designa a menudo un apoderado o director operativo espanyol.' },
      { question: '¿Què licencia necesito per a mi local?', answer: 'Según actividad i municipio: una declaració responsable (ruta rápida, actividades ligeras) o una licencia de actividad formal (actividades más fuertes). Per a producción, almacenamiento de mercancías peligrosas u hostelería suele añadirse una licencia de instalación. Lo evaluamos por local i municipio antes de firmar el contracte de alquiler o compraventa.' },
      { question: '¿Puedo operar como autónomo antes de constituir una S.L.?', answer: 'Sí, i per a algunos emprendedores iniciales es la ruta acertada. La condición de autónomo se obtiene más rápido i conlleva costes fijos menores. Por encima de un cierto volumen — habitualmente desde cincompte mil euros de beneficio neto anual — la S.L. resulta fiscalmente más atractiva. Acompañamos la transición cuando tiene sentido.' },
      { question: '¿Què terminis debo conocer tras la constitución?', answer: 'Per a una S.L. los terminis fijos principales son: IVA trimestral (Modelo 303 — antes del día veinte del mes siguiente al trimestre), IRPF trimestral sobre comptes pagadas (Modelo 111), pagos fraccionados de Sociedades (Modelo 202 — abril, octubre, diciembre), Sociedades anual (Modelo 200 — antes del 25 de julio), depósito de comptes anuales (en el mes siguiente a la aprobación de la junta, típicamente antes del 30 de julio). Vigilamos este ciclo por cliente.' },
    ],
    s5Variant: 'upcoming',
    s5Body:
      'Una guía sobre com establecer una empresa en Espanya como estranger — con atención a forma jurídica, ruta fiscal i derecho laboral — aparecerá en otoño de 2026. Deje su correu electrònic i le avisaremos cuando esté disponible.',
    s6: {
      title: 'Un empresari alemany amplía a Castellón.',
      body: 'GmbH bávara desea una filial productiva espanyola per a el mercado del sur de Europa. Establecimos la estructura S.L. como filial al cien por cien, gestionamos el NIE per a los administradores, ejecutamos la escritura por poder, redactamos los primeros cuatro contractes laborales i tramitamos la licencia de apertura per a la nave de producción. Termini: diez setmanes desde la solicitud del NIE hasta la apertura operativa.',
    },
    s7: {
      heading: 'Asesores senior que conocen el seu context de origen.',
      subkop:
        'Nuestra clientela empresarial es mayoritariamente neerlandesa, alemana, belga i británica. En la intake designamos un regente fijo que habla el seu idioma i comprende el seu context — per a coordinar con su assessor existente i per a entender su lógica de negocio.',
    },
    s8: {
      heading: 'Parlem de su constitución o expansión en una primera consulta.',
      subkop: 'Treinta minutos per a trazar els seus plans, la estructura deseada i el termini — e indicar si somos el despacho adecuado.',
      whatsappMessage: 'Bon dia. Vull establir una empresa en Espanya i tengo una consulta.',
    },
  },

  'internationale-residenten': {
    slug: 'internationale-residenten',
    h1: 'Vós viviu en Espanya. ¿Què tramitamos per a usted?',
    subkop:
      'Vivir en Espanya le coloca, antes o después, ante una qüestió espanyola: una declaració que no conoce, una herència con consecuencias transfronterizas, una obligación de Modelo 720, una estructura autónoma que ya no encaja, o un conflicto con empleador o proveedor. Le acompañamos en el seu idioma, desde la experiencia espanyola.',
    s2Intro:
      'Un residente internacional plantea qüestions distintas a un particular espanyol. Pensiones extranjeras, activos estrangers, contexto de doble residencia, herèncias internacionales, contractes laborales no espanyols — cada elemento exige conocimiento del derecho espanyol i del convenio o reglamento europeo aplicable.',
    s2Disciplines: [
      'Fiscal — IRPF, Modelo 720, Patrimonio',
      'Jurídico — sucesiones, contractes, derecho internacional privado',
      'Laboral — ante conflicto laboral o qüestió de autonomía',
      'Protección de datos — al tener pequeña empresa con datos de cliente',
    ],
    s3Items: [
      { serviceSlug: 'fiscaal-advies', lead: 'para IRPF, Modelo 720 e Impuesto de Sucesiones.' },
      { serviceSlug: 'juridisch-advies', lead: 'para sucesiones i derecho internacional privado.' },
      { serviceSlug: 'arbeidsrecht', lead: 'ante conflicto laboral.' },
      { serviceSlug: 'gegevensbescherming', lead: 'al disponer de pequeña empresa.' },
    ],
    s4: [
      { question: '¿Quan soy residente fiscal en Espanya?', answer: 'Es residente fiscal cuando permanece más de ciento ochenta i tres días por año natural en Espanya, o cuando su centro de intereses económicos o vitales se encuentra en Espanya, o cuando su cónyuge e hijos menores residen en Espanya. Cualquiera de los tres es suficiente. La residencia conlleva tributación mundial en Espanya — sus ingresos i patrimonio estrangers se incluyen, con compensación según los convenios.' },
      { question: '¿Què es el Modelo 720 i debo presentarlo?', answer: 'El Modelo 720 es una declaració informativa obligatoria per a residentes espanyols con activos en el estranger por encima de cincompte mil euros por categoría: comptes bancarias, valores i seguros, o inmuebles. Presentación antes del 31 de marzo respecto al 31 de diciembre del año anterior. Las antiguas sanciones por presentación tardía han sido limitadas por sentencia UE, pero la obligación de presentar permanece plenamente vigente.' },
      { question: '¿Com funciona el Impuesto de Sucesiones per a mí como estranger en Espanya?', answer: 'Se aplica regionalmente. En la Comunitat Valenciana — per a quien aquí reside — rige una exención significativa entre padres, hijos i cónyuge i una bonificación de hasta el noventa i nueve por ciento sobre la cuota restante bajo condiciones. Per a herèncias procedentes del país de origen rigen reglas específicas de compensación según convenio. Una buena planificación testamentaria — testamento espanyol con elección de ley — reduce el riesgo notablemente.' },
      { question: '¿Com se grava mi pensión extranjera en Espanya?', answer: 'Según convenio. Per a una pensión neerlandesa rige — según el tipo — frecuentemente tributación en Països Baixos (por ejemplo AOW parcial i pensiones de empresa bajo determinadas condiciones) i tributación en Espanya per a otras componentes, con compensación per a evitar doble imposición. Per a pensiones británicas, alemanas i francesas rigen reglas propias. Esto exige análisis riguroso por cliente — no existe una regla general.' },
      { question: 'Trabajo como autónomo. ¿Puede mejorar fiscalmente?', answer: 'Per a autónomos con beneficio neto sustancial — habitualmente desde cincompte mil euros anuales — una S.L. suele resultar fiscalmente más atractiva. Argumentos: Sociedades del veinticinco por ciento (frente a tipos IRPF que escalan más), gastos deducibles de empresa, responsabilidad limitada i opciones de estrategia de dividendos. Lo calculamos sobre su situació concreta i las consecuencias en su país de origen.' },
      { question: '¿Què hago si tengo conflicto con mi empleador?', answer: 'El derecho laboral espanyol ofrece a treballadores estrangers la misma protección que a los espanyols. Ante despido que considere injustificado rige un termini de veinte días hábiles per a impugnar mediante conciliación SMAC y, sin solución, recurso ante el Juzgado de lo Social. La rapidez es esencial — los terminis son fatales. Evaluamos su caso en una primera consulta.' },
      { question: 'Recibo una herència espanyola como neerlandès. ¿Què tramito?', answer: 'Una herència espanyola per a un heredero neerlandès requiere: declaració de herederos (testamento espanyol o, en su defecto, declaració de herederos), aceptación ante notario espanyol (con poder es posible), declaració del Impuesto de Sucesiones en seis meses y, ante inmueble, transmisión en el Registro de la Propiedad. Llevamos el recorrido completo, con coordinación con su assessor neerlandès cuando se desea.' },
      { question: '¿Què documentos necesito per a iniciar un expediente con ustedes?', answer: 'Per a una primera consulta suele bastar: NIE o pasaporte, breve descripción de su situació i documentos recientes relevantes (última declaració, carta de un organismo, escritura). En la intake comentamos què se necesita además. Per a expedientes en marcha rige: mejor documentos de más que de menos — acelera la valoración.' },
      { question: '¿Colaboran con mi assessor en Països Baixos o Regne Unit?', answer: 'Sí. Per a nuestros residentes internacionales la coordinación con el assessor en el país de origen es rutina. Solicitamos poder i autorización de correspondencia i alineamos en los puntos esenciales — ruta fiscal, sucesiones, Seguridad Social.' },
      { question: '¿Quant cuesta una primera consulta?', answer: 'Una primera consulta de trenta minuts cuesta setenta i cinco euros. Al continuar el encargo, ese importe se descompte de la primera factura. La consulta es de pago consciente per a asegurar la seriedad mutua — i per a responder sin lenguaje comercial a su qüestió concreta.' },
    ],
    s5Variant: 'upcoming',
    s5Body:
      'Una guía sobre vivir en Espanya como estranger — con atención a fiscalidad, sucesiones i derecho laboral — aparecerá en otoño de 2026. Deje su correu electrònic i le avisaremos cuando esté disponible.',
    s6: {
      title: 'Un jubilat britànic regulariza su posición fiscal tras trasladarse a Alicante.',
      body: 'Rentista britànic se traslada tras la jubilación a la Costa Blanca i pasa a ser residente fiscal en Espanya. Le redactamos su primer IRPF — atendiendo al convenio hispano-britànic sobre rentas de pensión —, gestionamos la declaració de Modelo 720 sobre su cartera británica e ISA i ejecutamos el Impuesto sobre el Patrimonio per a la parte por encima del umbral autonómico. Termini del primer año: seis setmanes.',
    },
    s7: {
      heading: 'Asesores senior en cuatro idiomas, con experiencia en expedientes internacionales.',
      subkop:
        'Nuestra clientela residente es mayoritariamente neerlandesa, británica, alemana i belga. En la intake designamos un regente fijo que habla el seu idioma i comprende el seu context.',
    },
    s8: {
      heading: 'Parlem de su qüestió en una primera consulta — en el seu idioma.',
      subkop: 'Treinta minutos per a trazar su situació e indicar el siguiente paso.',
      whatsappMessage: 'Bon dia. Visc a Espanya i tengo una consulta sobre mi situació.',
    },
  },
};
