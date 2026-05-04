/**
 * Contingut complet de serveis (CA) — concept-vertaling, vereist native revisie.
 * Estructura idèntica a nl.ts.
 */
import type { ServicePageContent } from './nl';

export const SERVICES_CONTENT: Record<string, ServicePageContent> = {
  /* Servei 1 — Constitució d’empreses */
  'bedrijfsoprichting': {
    slug: 'bedrijfsoprichting',
    h1: 'La constitución de empreses en López & Mora es la puesta en marcha íntegra de la seva societat en Espanya — des de la forma jurídica i el NIE hasta el alta fiscal i el primer contracte laboral.',
    subkop:
      'Per a empresaris nacionales, inversores estrangers que entran en Espanya i societates existentes que profesionalizan la seva estructura.',
    d2Body:
      'Constituir una empresa en Espanya exigeix seis pasos sucesivos: NIE per a els socis estrangers, reserva de denominación en el Registro Mercantil Central, escriptura de constitución ante notari, alta de IVA i de Sociedades en la AEAT, inscripció en el Registro Mercantil regional i alta en el règim de la Seguridad Social. López & Mora ejecuta estos seis pasos como un únic expedient — en un plazo medio de cuatro a seis semanas.',
    d3Intro:
      'Nuestro acompañamiento en la constitución abarca la preparación jurídica, fiscal i administrativa, i la ejecución hasta el inicio operativo.',
    d3Items: [
      { title: 'Solicitud del NIE per a socis estrangers.', body: 'Acompañamiento en la obtención del Número de Identidad de Extranjero — requisito per a todo estranger que constituya una societat en Espanya.' },
      { title: 'Elección de la forma jurídica i estructura de capital.', body: 'Asesoramiento sobre S.L., S.L.U., S.A., cooperativa o autónomo, en función de la seva activitat, posición fiscal i planes de crecimiento.' },
      { title: 'Reserva de denominación i escriptura.', body: 'Reserva del nombre en el Registro Mercantil Central i redacción de la escriptura de constitución per a el notari.' },
      { title: 'Pasaje notarial.', body: 'Acompañamiento ante notari y, cuando proceda, representación por poder per a socis que no se desplazan a Espanya.' },
      { title: 'Altas fiscales.', body: 'Solicitud del CIF, alta de IVA, alta de Sociedades y, cuando proceda, alta como operador intracomunitario (VIES).' },
      { title: 'Inscripción registral.', body: 'Inscripción en el Registro Mercantil regional de Valencia, Castellón o Alicante.' },
      { title: 'Alta en la Seguridad Social.', body: 'Alta de administradors i primeros treballadores en la Seguridad Social espanyola.' },
      { title: 'Cuenta bancaria i primera comptabilitat.', body: 'Acompañamiento en la apertura de la compte bancaria de empresa i puesta en marcha de la primera comptabilitat segons el Plan General de Contabilidad.' },
    ],
    d4: [
      { eyebrow: 'Inversor', body: 'Inversor estranger que constituye una societat espanyola como vehículo holding per a inmuebles o inversions. Pide sobre todo optimización fiscal i protección jurídica.' },
      { eyebrow: 'Empresa', body: 'Empresario estranger que constituye una filial per a la seva societat neerlandesa, belga o alemanya ya existente. Pide alineación fiscal entre ambas entidades i los primeros contractes laborals.' },
      { eyebrow: 'Residente', body: 'Extranjero que treballa como autónomo en Espanya i desea profesionalizar la seva estructura hacia una S.L. — habitualmente per a limitar la responsabilidad i mejorar el règim fiscal.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Primera consulta de trenta minuts en la que trazamos su situació, sus objetivos i su contexto.' },
      { title: 'Construcción del expedient.', body: 'Componemos el expedient completo — forma jurídica, estatutos, estrategia fiscal — i lo elevamos a aprobación.' },
      { title: 'Ejecución.', body: 'La escriptura, las altas i la compte bancaria las ejecutamos nosotros. Usted firma cuando es necesario; el resto lo hacemos nosotros.' },
      { title: 'Continuidad.', body: 'Tras el inicio operativo seguim disponibles per a la comptabilitat corriente, la política fiscal i el dret laboral — bajo la misma dirección.' },
    ],
    d6: {
      title: 'Una empresa industrial alemanya abre una filial en Castellón.',
      body: 'GmbH bávara desea una filial productiva espanyola per a el mercado del sur de Europa. Establecimos la estructura de S.L. como filial al 100%, gestionamos el NIE per a los dos administradors, ejecutamos la escriptura por poder (els socis permanecieron en Alemanya), redactem los primeros cuatro contractes laborals i tramitem la llicència de apertura per a la nave de producción. Plazo des de la sol·licitud del NIE hasta la apertura operativa: diez semanas. Disciplinas implicadas: constitución, fiscal, laboral, llicèncias.',
    },
    d7: [
      { question: 'Necessito un NIE abans de constituir una societat espanyola?', answer: 'Sí. Cada soci estranger — administrador o accionista con una participación a partir del vint-i-cinc per cent — necesita un NIE abans de poder otorgar la escriptura. Tramitamos el NIE en la misma fase que la reserva de denominación, de modo que ambos pasos avanzan en paralelo. El plazo medio per a un NIE es de diez a vint días hábiles, en función de si lo solicita en Espanya o en un consulado espanyol de su país.' },
      { question: 'Què forma jurídica encaja con un empresari estranger que empieza en Espanya?', answer: 'En la mayoría de los casos la S.L. (Sociedad Limitada) — equivalente a la BV neerlandesa o la GmbH alemanya. El capital mínimo es de tres mil euros, la responsabilidad se limita al capital i el règim es adecuado tanto per a empreses pequeñas como medianas. Per a socis únics existe la S.L.U. (unipersonal). Per a sectores específicos o estructures mayores puede ser preferible una S.A. o una cooperativa — lo abordamos en la intake.' },
      { question: 'Puc constituir una societat espanyola sin desplazarme físicamente a Espanya?', answer: 'Sí, mediante poder notarial a nuestros assessors. Usted firma el poder ante notari en su país o en el consulado espanyol, debidamente apostillado. A continuación le representamos ante el notari espanyol per a la escriptura. Per a la sol·licitud del NIE se requiere bien su presencia física en un consulado espanyol, bien un poder específico per a el NIE.' },
      { question: 'Quant dura el procés completo de constitución?', answer: 'En un expedient estándar es realista de cuatro a seis semanas — des de la intake hasta el alta operativa completa. El plazo depèn sobre todo de la sol·licitud del NIE (de diez a vint días hábiles), de la disponibilidad de notari i banco, i de la rapidez con que els socis aporten poderes i documentos. Existen vías aceleradas per a formas concretas, como la constitución a través del CIRCE.' },
      { question: 'Què consecuencias fiscales tiene constituir una filial espanyola per a mi societat matriz estrangera?', answer: 'Depende en gran medida del convenio de doble imposición entre Espanya i el país de la seva matriu. Per a Països Baixos, Bélgica, Alemanya i Francia se apliquen regímenes matriz-filial que evitan en gran parte la doble imposición sobre los dividendos repartidos. Per a la filial espanyola aplica el Impuesto sobre Sociedades del vint-i-cinc per cent sobre el beneficio (con tipo reducido del quinze per cent durant los dos primeros años con beneficios per a nuevas entidades, bajo determinadas condiciones). Definimos la estructura fiscal en la intake i la coordinem con el seu assessor en el país de origen.' },
      { question: '¿Cuáles son los requisitos mínimos de administración i accionariado?', answer: 'Una S.L. exigeix al menos un administrador i un soci — pueden ser la misma persona. Los administradors no necesitan residir en Espanya, pero sí disponer de NIE. El accionariado puede recaer també en societates estrangeras. Per a formas cooperatives rigen mínimos distintos — los abordamos en la página Cooperativas.' },
      { question: 'Quant cuesta constituir una empresa en Espanya?', answer: 'Los costs fijos — notari, registre mercantil, altas fiscales — per a una S.L. estándar suelen oscilar entre cinc-cents i ochocientos euros. A ello se suma el capital de constitución de tres mil euros per a una S.L. (que sigue siendo de la societat, no es un cost). Nuestros honorarios los acordamos en la primera consulta en función de la complejidad — els expedients internacionals con varios socis o estructures holding se sitúan por encima de una S.L.U. unipersonal.' },
    ],
    d8: 'Vigent a 01.05.2026. La normativa fiscal i jurídica evoluciona. Consulte a López & Mora per a su situació actual.',
    d9: {
      heading: 'Parlem de el seu procés de constitución en una primera consulta.',
      subkop: 'Trenta minuts en los que trazamos su situació, la forma jurídica i el plazo — i us indiquem si somos el despatx adecuado per a el seu expedient.',
      whatsappMessage: 'Bon dia. Tinc una consulta sobre la constitución de una empresa en Espanya.',
    },
    d10: [
      { slug: 'fiscaal-advies', lead: 'para la estructura fiscal entre matriz i filial espanyola.' },
      { slug: 'arbeidsrecht', lead: 'para sus primeros contractes laborals i la nómina.' },
      { slug: 'vergunningen', lead: 'para la llicència de apertura de la seva seu.' },
    ],
  },

  /* Servei 2 — Assessorament fiscal */
  'fiscaal-advies': {
    slug: 'fiscaal-advies',
    h1: 'El assessorament fiscal en López & Mora es la dirección integral de su tributación en Espanya — per a particulares, empreses i residentes internacionals.',
    subkop: 'De la declaració puntual a la estrategia plurianual. Llevamos un solo expedient fiscal por client i lo coordinem con sus assessors jurídics, comptables y, cuando procede, estrangers.',
    d2Body: 'El assessorament fiscal en Espanya toca per a nuestros clients, en promedio, cuatro figuras a la vez: IRPF (renta per a particulares, residentes i no residentes), Impuesto sobre Sociedades per a empreses, Modelo 720 per a la declaració de bienes en el estranger e IVA. López & Mora aborda estas cuatro — más sucesiones, patrimonio i los tributos locals — como un únic expedient fiscal coherente por client.',
    d3Items: [
      { title: 'IRPF per a residentes i no residentes.', body: 'Renta anual per a quien reside en Espanya i per a estrangers con ingréss o bienes en Espanya.' },
      { title: 'Impuesto sobre Sociedades.', body: 'Declaración, pagaments a compte i estrategia per a S.L., S.A. i cooperatives.' },
      { title: 'Modelo 720 — declaració informativa de bienes en el estranger.', body: 'Declaración obligatoria per a residentes en Espanya con bienes en el estranger por encima de cincompte mil euros por categoría.' },
      { title: 'IVA i operaciones intracomunitarias.', body: 'Declaraciones periódicas, alta como operador VIES, gestión de tipos especiales i exenciones.' },
      { title: 'Impuesto sobre Sucesiones i Donaciones.', body: 'Acompañamiento en herèncias i donaciones — frecuentemente con componente internacional per a nuestra clientla residente.' },
      { title: 'Impuesto sobre el Patrimonio.', body: 'Per a patrimonios a partir del umbral autonòmic — la Comunitat Valenciana aplica tipos i exenciones propios.' },
      { title: 'Plusvalía municipal e IBI.', body: 'Tributos locals sobre la titularidad i la transmisión de inmuebles.' },
      { title: 'Consultas vinculabans i recursos.', body: 'Solicitudes previas a la AEAT i representación en procediments de recurso e impugnación.' },
    ],
    d4: [
      { eyebrow: 'Inversor', body: 'Inversor inmobiliario estranger que rep rentas de alquiler en Espanya i debe declarar su IRPF de no residentes. Pide optimización de despesas deducibles i coordinación con la declaració fiscal en su país de origen.' },
      { eyebrow: 'Empresa', body: 'S.L. espanyola que centraliza su Impuesto sobre Sociedades, su IVA trimestral i su cierre anual en un únic despatx. Pide continuidad a lo largo del año, no declaracions sueltas.' },
      { eyebrow: 'Residente', body: 'Residente internacional en Espanya con obligaciones de Modelo 720, una pensión estrangera i posiblemente una herència espanyola en el horizonte. Pide coneixement profundo del sistema espanyol i del contexto internacional.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Trazamos la seva posició fiscal — residencia, fuentes de ingréss, patrimonio, obligaciones, vencimientos.' },
      { title: 'Construcción del expedient.', body: 'Se redacta un expedient fiscal plurianual i se actualiza cada año. Los vencimientos los vigilamos nosotros.' },
      { title: 'Ejecución.', body: 'Las declaracions, els models i las altas las elaborem nosotros, las elevamos a aprobación i las presentamos.' },
      { title: 'Continuidad.', body: 'Seguimos los cambios normativos que afectan a la seva posició i le informamos de manera proactiva.' },
    ],
    d6: {
      title: 'Un jubilado britànic regulariza la seva posició fiscal tras trasladarse a Alicante.',
      body: 'Rentista britànic se traslada tras la jubilación a la Costa Blanca i pasa a ser residente fiscal en Espanya. Le redactem su primer IRPF — atendiendo al convenio hispano-britànic sobre rentas de pensión —, gestionamos la declaració de Modelo 720 per a su cartera britànica e ISA, i presentamos el Impuesto sobre el Patrimonio per a la parte de su patrimonio por encima del umbral autonòmic. Plazo del primer año: seis semanas des de la intake hasta las declaracions presentadas.',
    },
    d7: [
      { question: 'Quan soy residente fiscal en Espanya?', answer: 'Es residente fiscal en Espanya cuando permanece más de ciento vuitanta i tres días por año natural en territorio espanyol, o cuando su centro de intereses económicos o vitales se encuentra en Espanya, o cuando su cónyuge e hijos menores residen en Espanya. Cualquiera de los tres es suficiente. La residencia comporta tributación mundial en Espanya — sus ingréss i patrimonio en el estranger se incloun, con compensación segons los convenios.' },
      { question: 'Què es el Modelo 720 i cuándo debo presentarlo?', answer: 'El Modelo 720 es una declaració informativa obligatoria per a residentes espanyols con bienes en el estranger por encima de cincompte mil euros en una de tres categorías: comptes bancarias, valores i seguros de vida o inmuebles. Se presenta abans del 31 de marzo respecto a la situació a 31 de diciembre del año anterior. Desde 2022 las antiguas sanciones por presentación tardía han sido limitadas por una sentencia del Tribunal de Justicia de la UE, pero la obligación de presentar permanece plenamente vigente.' },
      { question: 'Com funciona el IRPF de no residentes con inmuebles en Espanya?', answer: 'Los no residentes con inmuebles en Espanya están obligados a presentar el Modelo 210. En uso propio s’aplica una renta presunta (un coma un o dos per cent del valor catastral, segons la fecha de la última revisión) al veinticuatro per cent (dinou per cent per a residentes UE/EEE). En alquiler s’aplica la renta efectiva menos los despesas deducibles — per a residentes UE/EEE el neto al dinou per cent.' },
      { question: 'Què tipo de Impuesto sobre Sociedades aplica a mi S.L. espanyola?', answer: 'El tipo general es del vint-i-cinc per cent. Las empreses de nueva creación disfrutan, durant los dos primeros ejercicios con beneficios, de un tipo reducido del quinze per cent. Per a cooperatives, microempreses i sectores específicos rigen tipos distintos. Confeccionamos la declaració mediante Modelo 200 i los pagaments fraccionados mediante Modelo 202.' },
      { question: 'Com se calcula el Impuesto sobre Sucesiones en la Comunitat Valenciana?', answer: 'El Impuesto sobre Sucesiones se cede a las comunitates autónomas i la Comunitat Valenciana aplica tipos i reducciones propios que difieren del règim estatal. Entre padres, hijos i cónyuge rige actualmente una reducción significativa (de hasta cent mil euros por heredero) i una bonificación de hasta el noventa i nueve per cent sobre la cuota restante bajo determinadas condiciones. Per a parientes lejanos i terceros rigen tipos más gravosos. Las herèncias internacionals — por ejemplo un causante estranger con herederos espanyols — exigeixen una valoración aparte.' },
      { question: 'Podeu coordinarse con mi assessor fiscal en los Països Baixos o Alemanya?', answer: 'Sí. Per a nuestros residentes e inversores internacionals la coordinación con el assessor en el país de origen es rutina. Solicitamos poder i autorización de correspondencia, i alineamos la ruta fiscal de ingréss, dividendos i patrimonio per a evitar la doble imposición conforme al convenio aplicable.' },
      { question: 'Com gestionan mis vencimientos fiscales espanyols?', answer: 'Mantenemos una agenda fiscal interna por client, basada en su situació. Señalamos los vencimientos al menos cuatro semanas antes, le solicitamos a tiempo la documentación complementaria i confirmamos la presentación por correu electrònic. Per a empreses seguim el calendario trimestral i anual; per a particulares al menos el ciclo anual del IRPF.' },
    ],
    d8: 'Vigent a 01.05.2026. La normativa fiscal evoluciona. Consulte a López & Mora per a su situació actual.',
    d9: {
      heading: 'Parli amb nosaltres sobre su qüestió fiscal en una primera consulta.',
      subkop: 'Trenta minuts per a trazar la seva posició i obligaciones, e indicarle qué recorrido — declaració puntual o dirección plurianual — encaja mejor con usted.',
      whatsappMessage: 'Bon dia. Tinc una consulta sobre assessorament fiscal.',
    },
    d10: [
      { slug: 'boekhouding', lead: 'para la comptabilitat corriente i las comptes anuals de la seva societat.' },
      { slug: 'juridisch-advies', lead: 'en qüestions de herèncias i estructura contractual.' },
      { slug: 'bedrijfsoprichting', lead: 'cuando convenga optimizar la estructura jurídica.' },
    ],
  },

  /* Servei 3 — Assessorament comptable */
  'boekhouding': {
    slug: 'boekhouding',
    h1: 'El assessorament comptable en López & Mora es la llevanza continua de la seva societat conforme al Plan General de Contabilidad espanyol, con conexión a estándares internacionals cuando se desea.',
    subkop: 'Per a S.L., S.A., cooperatives i societates estrangeras con sede en Espanya que deseen unificar la seva comptabilitat, els seus comptes anuals i sus declaracions periódicas en un únic despatx.',
    d2Body: 'La comptabilitat de una societat espanyola sigue el Plan General de Contabilidad i conoce cuatro hitos fijos al año: IVA trimestral, pagaments fraccionados de Sociedades, comptes anuals (en los tres meses siguientes al cierre) i depósito en el Registro Mercantil (en el mes siguiente a la aprobación). López & Mora ejecuta ese ciclo íntegramente — del registre diario al depósito — i lo coordina con el seu assessor en el estranger cuando es deseable.',
    d3Items: [
      { title: 'Contabilidad diaria.', body: 'Tratamiento de facturas de compra i venta, transacciones bancarias, dietas i asientos intercompañía.' },
      { title: 'Declaraciones de IVA.', body: 'Modelo 303 (trimestral), Modelo 390 (anual), Modelo 349 (operaciones intracomunitarias) i Modelo 347 (resumen anual de operaciones internas).' },
      { title: 'Conexión con la nómina.', body: 'Tratamiento de los asientos de nómina — sobre la base de las nóminas elaboradas por el assessor laboral o por su propia administración.' },
      { title: 'Cierres intermedios.', body: 'Informes mensuals i trimestrals per a la dirección i per a matrices estrangeras.' },
      { title: 'Cuentas anuals segons PGC.', body: 'Elaboración del balance, la compte de pérdidas i ganancias, el estado de flujos i la memoria conforme al PGC espanyol.' },
      { title: 'Informe de gestión i depósito.', body: 'Acompañamiento en la junta general, redacción del informe de gestión i depósito en el Registro Mercantil.' },
      { title: 'Conciliaciones bancarias.', body: 'Conciliación periódica de todas las comptes bancarias i posiciones de tesorería.' },
      { title: 'Conexión con reporting internacional.', body: 'Conversión a NIIF o al formato neerlandès/alemany/belga per a consolidación con la matriz estrangera.' },
    ],
    d4: [
      { eyebrow: 'Empresa', body: 'S.L. espanyola que externaliza íntegramente la seva comptabilitat, incluidas el IVA trimestral i las comptes anuals. Pide continuidad i vigilancia proactiva de los vencimientos.' },
      { eyebrow: 'Filial internacional', body: 'Sede espanyola de una empresa neerlandesa, alemanya o belga. Pide cumplimiento del PGC espanyol junto con reporting en el formato que utiliza la matriz.' },
      { eyebrow: 'Cooperativa', body: 'Coop.V con sus particularidades comptables (FRC, FEP, comptes de socis). Pide coneixement del règim cooperatiu — uno de nuestros especialismos históricos.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Evaluamos la seva comptabilitat actual, las declaracions pendientes i la situació de los depósitos.' },
      { title: 'Construcción del expedient.', body: 'Componemos el expedient del client, conectamos els seus comptes bancarias i acordamos el ciclo de reporting.' },
      { title: 'Ejecución.', body: 'Tratamiento mensual, declaracions trimestrals i cierre anual bajo dirección estable.' },
      { title: 'Continuidad.', body: 'Un interlocutor fijo por client, con coordinación de fondo cuando cambian la normativa o la estructura.' },
    ],
    d6: {
      title: 'Una holding neerlandesa consolida su filial espanyola.',
      body: 'Sociedad matriz neerlandesa con filial productiva espanyola desea reporting mensual en formato neerlandès (BW) per a consolidación, conservando el compliment del PGC espanyol per a la presentación local. Llevamos íntegramente la comptabilitat espanyola, entregamos mensualmente una capa de conversión al formato BW con análisis de diferencias y, una vez al año, coordinem con el auditor neerlandès per a la consolidación. Plazo de implantación: seis semanas; després continuo.',
    },
    d7: [
      { question: 'Què plazos rigen per a las comptes anuals i el depósito en Espanya?', answer: 'Las comptes anuals deben formularse en los tres meses siguientes al cierre del ejercicio por el órgano de administración, aprobarse en los seis meses siguientes por la junta general i depositarse en el mes siguiente a su aprobación en el Registro Mercantil regional. Per a un ejercicio coincidente con el año natural: formular abans del 31 de marzo, aprobar abans del 30 de junio, depositar abans del 30 de julio. El depósito tardío bloquea el Registro Mercantil per a la seva societat.' },
      { question: '¿Puede mi matriz estrangera recibir reporting mensual en su propio formato?', answer: 'Sí. Llevamos la comptabilitat conforme al PGC espanyol i entregamos en paralelo una capa de conversión al estándar deseado — neerlandès (BW), alemany (HGB), belga (BAS) o NIIF. La conversión se confecciona mensual o trimestralmente, con análisis explícito de las diferencias entre las normas espanyola i estrangera.' },
      { question: 'Com funciona el IVA de una S.L. espanyola con operaciones intracomunitarias?', answer: 'Las societates espanyoles que entregan bienes o servicios en la UE se dan de alta como operadores VIES. El ciclo de declaració inclou Modelo 303 (IVA trimestral), Modelo 349 (operaciones intracomunitarias — trimestral o mensual segons volumen) i Modelo 390 (resumen anual). Tramitamos el alta i las declaracions, i avisem cuando aparecen patrones de transacción inusuales que requieren atención.' },
      { question: 'Treballeu con conexiones bancarias digitales?', answer: 'Sí. Conectamos vía API segura con la mayoría de bancos espanyols e internacionals per a la importación automática de transacciones bancarias. Reduce errores i acelera la conciliación. Per a bancos sin API treballem con extractos periódicos.' },
      { question: 'Què software comptable utilizan?', answer: 'Trabajamos con software comptable profesional espanyol que soporta el PGC i els models oficiales. Per a clients con requisitos específicos — sincronización con SAP, Exact u otro paquete de la matriz — desarrollamos integraciones a medida.' },
      { question: 'Què pasa si mi anterior comptable ha dejado retraso?', answer: 'En la intake avaluem la situació: declaracions pendientes, facturas no procesadas, comptes no depositadas. Trazamos un plan de recuperación con costs i plazo claros y, cuando proceda, una sol·licitud de prórroga o regularización ante la AEAT i el Registro Mercantil.' },
    ],
    d8: 'Vigent a 01.05.2026. La normativa comptable i fiscal evoluciona. Consulte a López & Mora per a su situació actual.',
    d9: {
      heading: 'Parlem de su qüestió comptable en una primera consulta.',
      subkop: 'Trenta minuts per a trazar la seva comptabilitat actual, les seves obligacions pendientes i el ciclo de reporting deseado.',
      whatsappMessage: 'Bon dia. Tinc una consulta sobre comptabilitat per a mi societat.',
    },
    d10: [
      { slug: 'fiscaal-advies', lead: 'para la optimización de Sociedades e IVA.' },
      { slug: 'arbeidsrecht', lead: 'para la integración de la nómina i las cargas sociales.' },
      { slug: 'bedrijfsoprichting', lead: 'en caso de cambio de forma jurídica o fusión.' },
    ],
  },

  /* Servei 4 — Assessorament laboral */
  'arbeidsrecht': {
    slug: 'arbeidsrecht',
    h1: 'El assessorament laboral en López & Mora abarca el acompañamiento jurídic i administrativo de toda la relación empleador-treballador — del contracte a la finalización.',
    subkop: 'Per a empreses que contratan a su primer personal, organizaciones en crecimiento con estructures contractuales complejas i empleadores que afrontan despidos, conflictes o inspecciones.',
    d2Body: 'El dret laboral espanyol está fuertemente regulado: tipos de contracte tasados, convenios colectivos por sector con eficacia general, procediments de despido estrictos i una Inspección de Trabajo activa. López & Mora redacta els contractes dentro del marco del convenio aplicable, gestiona la nómina i los seguros sociales, acompaña els expedients de despido i representa a empleadores ante conflictes e inspecciones.',
    d3Items: [
      { title: 'Contratos de treball.', body: 'Indefinido, temporal, parcial, formación, prácticas, fijos-discontinuos — redactados dentro del convenio aplicable.' },
      { title: 'Nómina.', body: 'Nóminas mensuals, seguros sociales (TC1/TC2), retenciones de IRPF i Modelo 190 anual.' },
      { title: 'Aplicación del convenio.', body: 'Identificación del convenio sectorial procedente e interpretación de tablas salariales, antigüedad i disposiciones especiales.' },
      { title: 'Despido i extinción.', body: 'Despido disciplinario, objetivo, colectivo i extinción por mutuo acuerdo.' },
      { title: 'Permisos i bajas.', body: 'Maternidad, paternidad, IT, incapacidad, ausencias prolongadas.' },
      { title: 'Representación ante la Inspección de Trabajo.', body: 'Asistencia en inspecciones, resposta a requerimientos, seguimiento de advertencias i sanciones.' },
      { title: 'Conflictos i juzgado de lo social.', body: 'Representación en conciliación (SMAC) i ante el Juzgado de lo Social.' },
      { title: 'Desplazamientos internacionals.', body: 'Formularios A1, doble Seguridad Social, regímenes de desplazamiento entre Espanya i el estranger.' },
    ],
    d4: [
      { eyebrow: 'Empresa en constitución', body: 'Empresario estranger que monta sus primeros contractes laborals espanyols. Pide acompañamiento en la elección de forma jurídica, componentes salariales i aplicación del convenio.' },
      { eyebrow: 'Pyme en crecimiento', body: 'S.L. existente que quiere escalar su política de personal — contractes estandarizados, estructures de bonus, reglamento interno.' },
      { eyebrow: 'Empleador con conflicte', body: 'Empresa que afronta un despido disciplinario, una reclamación de un treballador o una investigación de inspección. Pide asistencia jurídica rápida i experimentada.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Evaluamos la seva plantilla, els contractes vigentes, la aplicación del convenio i los asuntos en curso.' },
      { title: 'Construcción del expedient.', body: 'Cuando procede, redactem nuevos modelos de contracte, un reglamento interno i un procediment de permisos i despido.' },
      { title: 'Ejecución.', body: 'Llevamos la nómina, los seguros sociales i els expedients jurídics.' },
      { title: 'Continuidad.', body: 'Interlocutor fijo por client, con aviso proactivo ante cambios en convenio o normativa laboral.' },
    ],
    d6: {
      title: 'Una empresa de hostelería estructura la seva plantilla de temporada.',
      body: 'Grupo de restauración con tres establecimientos en la costa combina personal fijo i de temporada. Evaluamos els contractes vigentes en cuanto a convenio, revisamos els contractes de temporada i de jornada parcial hacia la forma fijo-discontinuo correcta, portem la nómina del periodo bajo i acompañamos un expedient de despido en curso hasta su conciliación favorable ante el SMAC. Plazo de implantación: tres meses; després continuo.',
    },
    d7: [
      { question: 'Què tipo de contracte encaja con mi nuevo treballador?', answer: 'Desde la reforma laboral de 2022 el panorama contractual espanyol se ha reducido a tres modalidades principales: el contracte indefinido (la regla), el contracte temporal (sólo permitido en dos supuestos — circunstancias de la producción i sustitución) i el contracte formativo. Per a treballs estacionales rige el fijo-discontinuo — un contracte indefinido de activación cíclica. La elección depèn de la seva activitat, de su convenio i de la naturaleza del treball.' },
      { question: 'Què costs se añaden al salario bruto?', answer: 'Las cargas patronales en Espanya suponen aproximadamente entre el trenta i el trenta i dos per cent del salario bruto, principalmente cotizaciones a la Seguridad Social. Se suman, segons el convenio, eventuales bonus, las pagas extras (decimotercera i decimocuarta) i complementos. Per a una estimación fiable de els costos laborals totales avaluem en la primera consulta su convenio i patrón sectorial.' },
      { question: 'Com funciona el despido en Espanya?', answer: 'El dret laboral espanyol conoce tres formas de despido: disciplinario (por incumplimiento grave, sin indemnización), objetivo (por causas económicas, con vint días de salario por año de servicio hasta un máximo de doce mensualidades) y, en caso de impugnación, despido declarado improcedente (trenta i tres días de salario por año de servicio o readmisión). La vía adecuada i la valoración del riesgo se determinan en cada expedient; una buena preparación del expedient de despido evita con frecuencia el juicio de improcedencia.' },
      { question: 'Què debo saber sobre el convenio colectivo de mi sector?', answer: 'Prácticamente cada sector en Espanya queda cubierto por un convenio colectivo obligatorio que establece tablas salariales, jornada, vacaciones, pagas extras i complementos. Los convenios pueden ser estatales, autonòmics o provinciales i se apliquen a todos los empleadores del sector, no solo a los miembros de organizaciones empresariales. Identificamos el convenio aplicable i apliquem las tablas correctamente.' },
      { question: 'Què hago si la Inspección de Trabajo se persona en mi empresa?', answer: 'Ante una visita o requerimiento de la Inspección de Trabajo rigen plazos estrictos de resposta, habitualmente entre diez i quinze días hábiles. El inspector puede comparecer sin previo aviso o solicitar información por escrito. Recomendamos a els clients que nos informen de inmediato — avaluem el requerimiento, redactem la contestación y, cuando proceda, le representamos durant la visita.' },
      { question: 'Podeu redactar contractes en neerlandès, alemany o inglés?', answer: 'El contracte de treball en sí debe redactarse en espanyol per a tener plena validez en Espanya. Entregamos en paralelo una traducción al neerlandès, alemany o inglés — per a la comprensión del treballador o la coordinación con la matriz estrangera. En caso de conflicte prevalece la versión espanyola.' },
    ],
    d8: 'Vigent a 01.05.2026. El dret laboral i los convenios evolucionan. Consulte a López & Mora per a su situació actual.',
    d9: {
      heading: 'Parli amb nosaltres sobre su qüestió laboral en una primera consulta.',
      subkop: 'Trenta minuts per a trazar su situació — elección contractual, expedient de despido o inspección — i señalar el siguiente paso.',
      whatsappMessage: 'Bon dia. Tinc una consulta sobre dret laboral espanyol.',
    },
    d10: [
      { slug: 'boekhouding', lead: 'para el asiento del cost salarial i las cargas sociales.' },
      { slug: 'arbo-prl', lead: 'para la evaluación obligatoria de riesgos por puesto.' },
      { slug: 'bedrijfsoprichting', lead: 'al constituir su primera societat espanyola.' },
    ],
  },

  /* Servei 5 — Assessorament jurídic */
  'juridisch-advies': {
    slug: 'juridisch-advies',
    h1: 'El assessorament jurídic en López & Mora es acompañamiento integral en qüestions civiles, contractuales i mercantiles — per a particulares, empreses i residentes internacionals.',
    subkop: 'Con especial atención a expedients transfronterizos en los que se cruzan dret espanyol i jurisdicción estrangera: herèncias, compraventa de inmuebles, contractes mercantiles i litigios civiles.',
    d2Body: 'Las qüestions jurídicas en contexto internacional — una herència espanyola per a un heredero neerlandès, una compraventa con financiación estrangera, un contracte mercantil entre una S.L. espanyola i un proveïdor alemany — exigeixen coneixement simultáneo del dret espanyol i del marco europeu de ley aplicable. López & Mora aborda estos expedients des de Espanya, con coordinación expresa con assessors estrangers cuando es necesario.',
    d3Items: [
      { title: 'Derecho contractual.', body: 'Redacción, revisión i negociación de compraventa, arrendamiento, prestación de servicios, distribución, confidencialidad i colaboración.' },
      { title: 'Derecho inmobiliario.', body: 'Diligencias jurídicas en compraventa, constitución de hipotecas, transmisión, copropiedad i conflictes arrendaticios.' },
      { title: 'Derecho sucesorio.', body: 'Herencias espanyoles e internacionals, testamentos, legítima, donaciones i cláusulas sucesorias en escripturas de compraventa.' },
      { title: 'Derecho de familia.', body: 'Divorcio, règim económico-matrimonial, reconeixement internacional de actos i resoluciones.' },
      { title: 'Derecho mercantil.', body: 'Pactos de socis, responsabilidad de administradors, modificaciones estatutarias, fusiones i adquisiciones de tamaño pyme.' },
      { title: 'Resolución de conflictes.', body: 'Negociación extrajudicial, arbitraje y, cuando procede, procediment civil.' },
      { title: 'Jurisdicción internacional.', body: 'Ley aplicable i juez competente en expedients transfronterizos segons los Reglamentos UE (Bruselas I bis, Roma I, Roma IV).' },
    ],
    d4: [
      { eyebrow: 'Inversor', body: 'Comprador estranger de inmueble espanyol que pide due diligence jurídica abans de firmar. Pide control de título, cargas i situació urbanística municipal.' },
      { eyebrow: 'Empresa', body: 'S.L. espanyola que profesionaliza els seus contractes con proveïdores i clients estrangers. Pide modelos estandarizados i negociación de expedients singulares.' },
      { eyebrow: 'Residente', body: 'Residente internacional que rep una herència espanyola o adapta su testamento a su nueva situació de residencia. Pide coneixement del dret sucesorio espanyol i del Reglamento Europeo de Sucesiones.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Trazamos su qüestió jurídica, la eventual contraparte i els terminis relevantes.' },
      { title: 'Construcción del expedient.', body: 'Redactamos un dictamen escrito o construimos el expedient per a la negociación, la firma o el procediment.' },
      { title: 'Ejecución.', body: 'Las negociaciones, las escripturas i los procéss los portem nosotros, en coordinación con usted y, cuando procede, con el seu assessor estranger.' },
      { title: 'Continuidad.', body: 'Per a clients con relación continua seguim disponibles per a el seguimiento i los avisos.' },
    ],
    d6: {
      title: 'Un heredero neerlandès tramita una sucesión espanyola.',
      body: 'Heredero en Utrecht recibe, tras el fallecimiento de un familiar en Valencia, un apartamento, una compte bancaria espanyola i una obligación fiscal. Evaluamos el testamento espanyol a la luz del Reglamento Europeo de Sucesiones, ejecutamos la aceptación de la herència ante notari espanyol (mediante poder — el heredero no se desplazó), inscribimos el apartamento a su nombre i coordinem con nuestro assessor fiscal la declaració del Impuesto sobre Sucesiones. Plazo: diez semanas.',
    },
    d7: [
      { question: 'Què ley aplica a mi compraventa espanyola si vivo en los Països Baixos?', answer: 'A la transmisión de la propiedad inmobiliaria espanyola s’aplica sempre el dret espanyol — los inmuebles se rigen por la ley del lugar donde se encuentran (lex rei sitae). Per a el contracte de compraventa las partes pueden elegir ley conforme al Reglamento Roma I, pero en la práctica casi sempre se elige el dret espanyol, dado que la escriptura notarial i la inscripció en el Registro de la Propiedad son espanyoles.' },
      { question: 'Què es el Reglamento Europeo de Sucesiones i cómo me afecta?', answer: 'El Reglamento Europeo de Sucesiones (Reglamento 650/2012) establece que a la seva successió s’aplica la ley del país de su última residencia habitual — salvo que opte expresamente por la ley de su nacionalidad. Per a un residente neerlandès en Espanya eso supone, por defecto, dret sucesorio espanyol, con el sistema de la legítima (porción reservada a los descendientes). Una elección de ley a favor del dret neerlandès se incorpora al testamento i forma parte habitual de nuestra assessoria a residentes internacionals.' },
      { question: 'Què inclou una due diligence inmobiliaria?', answer: 'Nuestra due diligence jurídica abarca, como mínimo: comprobación del título mediante nota simple actualizada, cargas e hipotecas, situació urbanística (llicència, año de construcción, eventuales irregularidades), despesas comunes i deudas pendientes, y, per a inmuebles urbanos, confirmación de la cédula de habitabilidad. Per a alquiler turístic verificamos també la llicència correspondiente.' },
      { question: 'Puc otorgar testamento espanyol como estranger?', answer: 'Sí. Los estrangers que residen en Espanya — o que poseen activos espanyols — otorgan con frecuencia testamento espanyol. Puede ser notarial (la forma habitual) u ológrafo (manuscrito). Redactamos el testamento con elección de la ley de su nacionalidad (cuando se desea) i nos ocupamos de la inscripció en el Registro de Últimas Voluntades.' },
      { question: 'Què fan si la contraparte no quiere una solución amistosa?', answer: 'Optamos por el procés solo cuando una solución amistosa no es viable o no le conviene. Si el procediment resulta necesario, portem los asuntos civiles ante el Juzgado de Primera Instancia competente; per a los litigios mercantiles es competente el Juzgado de lo Mercantil. Per a qüestions internacionals determinamos previamente el juez competente conforme a Bruselas I bis.' },
      { question: '¿Colaboran con advocats de los Països Baixos, Alemanya o el Regne Unit?', answer: 'Per a expedients transfronterizos colaboramos con frecuencia con advocats del país de origen del client — per a un enfoque coordinado en aspectos fiscales, civiles i de familia. Si todavía no compte con assessor en su país, disposem de una red des de la cual le derivamos.' },
    ],
    d8: 'Vigent a 01.05.2026. Los marcos civiles e internacionals evolucionan. Consulte a López & Mora per a su situació actual.',
    d9: {
      heading: 'Parli amb nosaltres sobre su qüestió jurídica en una primera consulta.',
      subkop: 'Trenta minuts per a trazar su asunto, las partes i els terminis, i fijar la vía jurídica.',
      whatsappMessage: 'Bon dia. Tengo una consulta jurídica.',
    },
    d10: [
      { slug: 'fiscaal-advies', lead: 'en herèncias i operaciones inmobiliarias.' },
      { slug: 'vergunningen', lead: 'al adquirir inmuebles per a uso empresarial.' },
      { slug: 'bedrijfsoprichting', lead: 'al transmitir participaciones o modificar estatutos.' },
    ],
  },

  /* Servei 6 — Assessorament financer */
  'financieel-advies': {
    slug: 'financieel-advies',
    h1: 'El assessorament financer en López & Mora es el apoyo estratégico en planificación financera, viabilidad i estructuración de inversions per a empreses i particulares.',
    subkop: 'Sin gestión patrimonial ni intermediación. Sí: modelos de tesorería, planes de negocio, estudios de viabilidad, estructures de financiación i la cara financera de las decisiones de inversió i crecimiento.',
    d2Body: 'Quien crea, amplía o adquiere una empresa se beneficia de un assessorament financer que va más allá de la comptabilitat. López & Mora elabora modelos de tesorería, evalúa decisiones de inversió por plazo de retorno i riesgo, estructura la necesidad de financiación entre fondos propios i ajenos i entrega planes de negocio que cumplen con las exigencias de bancos i entidades subvencionadoras. No prestamos assessorament sobre inversions individuales en valores — per a ello s’exigeixix una autorización CNMV de la que no disposem.',
    d3Items: [
      { title: 'Análisis i previsión de tesorería.', body: 'Modelos de tesorería mensuals i anuals, análisis de escenarios i de sensibilidad.' },
      { title: 'Plan de negocio.', body: 'Elaboración de planes de negocio per a bancos, inversores, entidades subvencionadoras o decisiones internas.' },
      { title: 'Estudio de viabilidad.', body: 'Plan de viabilidad per a reestructuración, expansión o adquisición.' },
      { title: 'Estructura de financiación.', body: 'Asesoramiento sobre la relación entre fondos propios, financiación bancaria, crédito de proveïdor i financiación alternativa.' },
      { title: 'Análisis de inversió.', body: 'Plazo de recuperación, valor actual neto, tasa interna de retorno per a decisiones concretas de inversió.' },
      { title: 'Análisis de adquisiciones.', body: 'Due diligence financera i valoración en compra-venta de tamaño pyme.' },
      { title: 'Reporting financer periódico.', body: 'Reporting mensual o trimestral con KPI, desviaciones i puntos de atención per a la dirección.' },
    ],
    d4: [
      { eyebrow: 'Empresario en crecimiento', body: 'S.L. que valora una segunda sede, una inversió o una adquisición i desea una valoración financera fundada.' },
      { eyebrow: 'Empresa con necesidad de financiación', body: 'Empresa que solicita un crédito bancario, una línea ICO o una subvención i necesita presentar un plan de negocio profesional.' },
      { eyebrow: 'Empresa en reestructuración', body: 'Empresa que necesita un plan de viabilidad per a renegociar con acreedores, reestructurar deuda o reorientarse estratégicamente.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Trazamos su qüestió financera, su objetivo i el uso previsto (decisión interna, financiador externo, subvención).' },
      { title: 'Construcción del expedient.', body: 'Recopilamos xifras históricas, contexto de mercado i supuestos, i elaborem el modelo o el plan.' },
      { title: 'Ejecución.', body: 'El documento se discute con usted, se ajusta y, en su caso, es presenta formalmente al tercero.' },
      { title: 'Continuidad.', body: 'Per a clients con necesidad recurrente proveemos reporting financer periódico i seguimiento estratégico.' },
    ],
    d6: {
      title: 'Una pyme financia su segunda sede mediante un préstamo ICO.',
      body: 'S.L. industrial busca duplicar capacidad con una segunda sede. Elaboramos la previsión de tesorería per a los primeros cinco años de la nueva sede, valorem la relación óptima entre aportación propia i financiación bancaria, redactem el plan de negocio per a la sol·licitud de un préstamo ICO (financiación pyme con aval estatal espanyol) i acompañamos la presentación ante el banco financiador. Plazo: cuatro semanas.',
    },
    d7: [
      { question: 'Presteu assessorament de inversió o gestión patrimonial?', answer: 'No. El assessorament de inversió — recomendaciones concretas de compra de valores, fondos o criptoactivos — exigeix una autorización de la Comisión Nacional del Mercado de Valores (CNMV) de la que no disposem. Nuestro assessorament financer se centra en la tesorería de la empresa i en la cara financera de las decisiones empresariales, no en carteras de inversió personales.' },
      { question: 'Què es un plan de viabilidad i cuándo se necesita?', answer: 'Un plan de viabilidad es un plan financer fundamentado que demuestra que una empresa puede ser rentable a medio plazo bajo determinados supuestos. Los bancos lo exigeixen en reestructuraciones de crédito, las entidades subvencionadoras en ayudas plurianuals y, en concursos de acreedores, suele ser preceptivo como base del plan de reestructuración.' },
      { question: 'Treballeu con bancos espanyols per a els expedients de financiación?', answer: 'Elaboramos el expedient de financiación i us acompanyem en la presentación. La elección del banco — i la decisión final de financiación — son suyas. Mantenemos relaciones de treball con los grandes bancos espanyols (Santander, BBVA, CaixaBank, Sabadell) i la banca cooperativa (Cajamar, Caja Rural) sin vínculos exclusivos con uno u otro.' },
      { question: 'Què nivel de detalle tiene su modelo de tesorería?', answer: 'Per a una pyme construimos por defecto un modelo de tesorería de trece periodos (doce meses más total), con cash-flow operativo, de inversió i de financiación por separado. Per a planes plurianuals treballem con tablas anuals i detalle trimestral del primer año. Los supuestos quedan documentados de forma explícita per a que usted i los financiadores puedan contrastarlos.' },
      { question: 'Quant cuesta el assessorament financer?', answer: 'Trabajamos con honorarios fijos por proyecto — en función de la complejidad i el plazo. Per a un plan de negocio estándar (de cuatro a seis semanas) los honorarios se sitúan dentro de un rango previamente acordado que confirmamos en la intake. No treballem a éxito ni por comisión — nuestra retribución viene de usted, no de un tercero.' },
    ],
    d8: 'Vigent a 01.05.2026. No prestamos assessorament de inversió ni gestión patrimonial sujetos a autorización CNMV.',
    d9: {
      heading: 'Parlem de su qüestió financera en una primera consulta.',
      subkop: 'Trenta minuts per a discutir su pregunta, el uso previsto i el posible enfoque — i señalar si un proyecto de assessorament financer es la vía adecuada.',
      whatsappMessage: 'Bon dia. Tinc una consulta sobre assessorament financer per a mi empresa.',
    },
    d10: [
      { slug: 'boekhouding', lead: 'para la base comptable de cualquier plan financer.' },
      { slug: 'subsidies', lead: 'para vías de financiación mediante ayudas regionales i nacionales.' },
      { slug: 'fiscaal-advies', lead: 'para el impacto fiscal de las decisiones de inversió i financiación.' },
    ],
  },

  /* Servei 7 — Cooperatives */
  'cooperaties': {
    slug: 'cooperaties',
    h1: 'El assessorament a cooperatives es uno de nuestros especialismos históricos — López & Mora es des de su constitución en 2000 una Cooperativa Valenciana i trata las qüestions jurídicas, fiscales i de gobernanza propias de este règim.',
    subkop: 'Per a cooperatives de treball asociado, agrarias, de transporte i de viviendas que toman su identidad cooperativa en serio — no como mera envoltura jurídica, sino como forma organizativa.',
    d2Body: 'Las cooperatives en la Comunitat Valenciana se rigen por la Ley regional 11/1985 de Cooperativas Valencianas i disponen de un règim fiscal propio: cooperatives parcialmente exentas (quinze per cent de Sociedades sobre el resultado cooperatiu) i cooperatives especialmente protegidas (reducción del vint per cent sobre la cuota). López & Mora está registrada como Cooperativa Valenciana des de 2000 i conoce el règim des de dentro.',
    d3Items: [
      { title: 'Constitución de Cooperativa Valenciana.', body: 'Modelo estatutario, acuerdo de socis, aportación al capital, inscripció en el Registro de Cooperativas de la Comunitat Valenciana.' },
      { title: 'Régimen fiscal.', body: 'Aplicación del tipo reducido de Sociedades, FEP (Fondo de Educación i Promoción), FRO (Fondo de Reserva Obligatorio) i su correcto reflejo comptable.' },
      { title: 'Gobernanza i asamblea.', body: 'Acompañamiento en asambleas de socis, modificaciones estatutarias, composición del consejo i reglamentos internos.' },
      { title: 'Administración de socis.', body: 'Alta i baja de socis, comptes de capital i reparto del resultado cooperatiu.' },
      { title: 'Subvenciones específicas.', body: 'Identificación i sol·licitud de ayudas valencianas i nacionales específicamente disponibles per a cooperatives.' },
      { title: 'Transformación i fusión.', body: 'Acompañamiento en la transformació de S.L. a cooperativa, fusión entre cooperatives o transformació a S.L.' },
      { title: 'Acompañamiento sectorial.', body: 'Conocimiento específico de cooperatives de treball asociado, agrarias, de transporte i de viviendas.' },
    ],
    d4: [
      { eyebrow: 'Cooperativa de treball en constitución', body: 'Grupo de profesionales que desean formalizar su colaboración como cooperativa de treball asociado — pide acompañamiento en modelo estatutario, estructura de capital i acuerdo de socis treballadores.' },
      { eyebrow: 'Cooperativa existente', body: 'Cooperativa Valenciana con necesidad de assessorament jurídic i fiscal continuado, gobernanza i apoyo en asamblea.' },
      { eyebrow: 'Empresa en transformació', body: 'S.L. que valora la transformació a cooperativa, o cooperativa que se transforma en S.L. Pide valoración rigurosa de las consecuencias fiscales i de gobernanza.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Trazamos su qüestió cooperativa — tipo de cooperativa, estructura de socis, posición fiscal.' },
      { title: 'Construcción del expedient.', body: 'Redactamos los estatutos, el dictamen fiscal o el plan de transformació i lo coordinem con el consejo o la asamblea.' },
      { title: 'Ejecución.', body: 'Las escripturas, las inscripcions, las declaracions fiscales i los documentos de gobernanza los ejecutamos nosotros.' },
      { title: 'Continuidad.', body: 'Interlocutor fijo por cooperativa, con acompañamiento anual en asamblea i cierre.' },
    ],
    d6: {
      title: 'Una cooperativa de treball asociado se constituye por seis profesionales.',
      body: 'Seis arquitectos deciden formalizar su colaboración como cooperativa de treball asociado. Redactamos los estatutos conforme a la Ley de Cooperativas Valenciana, gestionamos el NIE per a los dos socis estrangers, ejecutamos la escriptura de constitución, redactem el reglamento interno de toma de decisiones i reparto de excedentes i acompañamos la sol·licitud de la subvención valenciana de constitución de cooperatives. Plazo: ocho semanas.',
    },
    d7: [
      { question: 'Quina és la diferencia entre una cooperativa i una S.L.?', answer: 'Una cooperativa no es una societat de capital sino una asociación de socis con fin económico. El dret de voto es, en principio, igual por soci (un soci, un voto) — al margen de la aportación al capital. El resultado se reparte en función de la actividad con la cooperativa, no de la participación en el capital. El règim fiscal es más favorable, pero exigeix requisitos específicos: aportación mínima al FRO i al FEP, restricciones a la baja de socis i reglas de gobernanza más estrictas.' },
      { question: 'Què ventajas fiscales ofrece el règim cooperatiu?', answer: 'Las cooperatives parcialmente exentas tributan al quinze per cent en Sociedades sobre el resultado cooperatiu (frente al vint-i-cinc per cent general) i al tipo general sobre el resultado no cooperatiu. Las cooperatives especialmente protegidas — determinadas de treball asociado, agrarias i pequeñas — añaden una bonificación del vint per cent sobre la cuota. El règim exigeix una correcta separación comptable entre resultado cooperatiu i no cooperatiu.' },
      { question: 'Com funcionan el FRO i el FEP?', answer: 'El Fondo de Reserva Obligatorio (FRO) es una reserva obligatoria a la que cada año debe destinarse al menos el vint per cent del resultado cooperatiu. El Fondo de Educación i Promoción (FEP) es una dotación obligatoria per a la formación de socis i la promoción del cooperativismo — al menos el cinco per cent del resultado cooperatiu. Ninguno de los dos es repartible entre els socis i refuerzan la sostenibilidad de la cooperativa.' },
      { question: '¿Puede un estranger ser soci de una Cooperativa Valenciana?', answer: 'Sí. Las persones físicas estrangeras pueden ser socias de una cooperativa valenciana sempre que dispongan de NIE. Per a las cooperatives de treball asociado s’exigeixix además que el soci pueda treballar legalmente en Espanya — automáticamente per a ciudadanos UE, segons el permiso per a no comunitarios.' },
      { question: '¿Cuáles son los requisitos mínimos de una cooperativa de treball asociado valenciana?', answer: 'Un mínimo de tres socis — que prestan su treball en la cooperativa — i un capital mínimo segons estatutos (no hay mínimo legal, pero la práctica ronda los dos mil cinc-cents a tres mil euros). Los estatutos deben adecuarse a la Ley Valenciana de Cooperativas i la cooperativa debe inscribirse en el Registro de Cooperativas de la Comunitat Valenciana.' },
    ],
    d8: 'Vigent a 01.05.2026. La normativa cooperativa de la Comunitat Valenciana evoluciona. Consulte a López & Mora per a su situació actual.',
    d9: {
      heading: 'Parlem de su qüestió cooperativa en una primera consulta.',
      subkop: 'Trenta minuts per a trazar su situació — constitución, gobernanza o transformació — des de nuestro propio especialismo como Cooperativa Valenciana des de 2000.',
      whatsappMessage: 'Bon dia. Tinc una consulta sobre cooperatives.',
    },
    d10: [
      { slug: 'bedrijfsoprichting', lead: 'en la transformació entre cooperativa i S.L.' },
      { slug: 'subsidies', lead: 'para regímenes específicos del cooperativismo.' },
      { slug: 'boekhouding', lead: 'para el reparto del resultado cooperatiu i FRO/FEP.' },
    ],
  },

  /* Servei 8 — Subvencions */
  'subsidies': {
    slug: 'subsidies',
    h1: 'La tramitación de subvenciones en López & Mora es el ciclo completo de identificación, sol·licitud i justificación — per a regímenes autonòmics, nacionales i europeus al alcance de la seva empresa.',
    subkop: 'Acompañamos las subvenciones en las que aportamos valor real: aquellas en las que la sol·licitud exigeix un expedient argumentado, no las bonificaciones automáticas sencillas.',
    d2Body: 'El acompañamiento en subvenciones tiene sentido per a els règims en los que la diferencia entre concesión i denegación reside en la calidad del expedient. Identificamos els règims adecuados a la seva empresa — IVACE valenciano, ICEX i Red.es nacionales, i regímenes europeus del Plan de Recuperación —, redactem la sol·licitud, la presentamos i acompañamos la justificación anual.',
    d3Items: [
      { title: 'Identificación i monitorización.', body: 'Cribado periódico de regímenes autonòmics, nacionales i europeus relevabans per a la seva activitat.' },
      { title: 'Expediente de sol·licitud.', body: 'Redacción del expedient completo — descripción de la empresa, plan de proyecto, presupuesto, anexos técnicos.' },
      { title: 'Presentación.', body: 'Presentación a través de las plataformas oficiales, con seguimiento hasta la confirmación.' },
      { title: 'Justificación.', body: 'Justificación anual del despesa, con facturas selladas, justificabans de pagament e informes de avance.' },
      { title: 'Plan de Recuperación.', body: 'Acompañamiento específico en regímenes del Plan de Recuperación, Transformación i Resiliencia (NextGenerationEU).' },
      { title: 'IVACE i regímenes regionales.', body: 'Acompañamiento en regímenes valencianos per a digitalización, internacionalización, transición energética e innovación.' },
      { title: 'Subvenciones específicas per a cooperatives.', body: 'Conexión con nuestro servicio de Cooperativas per a regímenes específicamente disponibles per a societates cooperatives.' },
    ],
    d4: [
      { eyebrow: 'Pyme con planes de crecimiento', body: 'Empresa que digitaliza, internacionaliza o invierte en transición energética i busca regímenes adecuados.' },
      { eyebrow: 'Cooperativa con regímenes sectoriales', body: 'Cooperativa que quiere aprovechar els règims valencianos i nacionales específicos per a cooperatives.' },
      { eyebrow: 'Empresa con subvención concedida', body: 'Empresa que ya ha recibido una subvención i quiere llevar la justificación con profesionalidad — a menudo esencial per a evitar el reintegro.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Trazamos la seva empresa, els seus plans i su necesidad de inversió i cribamos els règims adecuados.' },
      { title: 'Construcción del expedient.', body: 'Redactamos el expedient de sol·licitud con su fundamentación y, cuando proceda, un plan de negocio plurianual.' },
      { title: 'Ejecución.', body: 'Presentamos, monitorizamos el procediment i elaborem la justificación anual.' },
      { title: 'Continuidad.', body: 'Monitorización continua de nuevos regímenes que puedan resultar relevabans per a la seva empresa.' },
    ],
    d6: {
      title: 'Una cooperativa agraria subvenciona la modernización de su riego.',
      body: 'Cooperativa citrícola en la Ribera Alta invierte en modernización de su riego por goteo. Identificamos el règim valenciano de digitalización agraria más un règim nacional del Plan de Recuperación, redactem ambos expedients con plan de proyecto técnico i financer, los presentamos i acompañamos la justificación escalonada en dos ejercicios. Importe concedido: cobreix el quaranta per cent de la inversió.',
    },
    d7: [
      { question: 'Què subvenciones existen per a pymes en la Comunitat Valenciana?', answer: 'Per a pymes en Valencia los principales actores autonòmics son IVACE (Institut Valencià de Competitivitat Empresarial) per a digitalización, internacionalización e innovación, i la Conselleria d’Agricultura per a sectores agrarios. A nivel nacional son relevabans ENISA, ICO i Red.es per a diferentes públicos, i a nivel europeu els règims del Plan de Recuperación. El règim adecuado depèn mucho de el seu sector, tamaño i objeto de inversió.' },
      { question: 'Treballeu a éxito?', answer: 'No treballem a éxito. Nuestra retribución consiste en honorarios fijos por la sol·licitud y, cuando se desea, una tarifa aparte per a la justificación anual. Razón: las tarifas a éxito incentivan a presentar sol·licitudes débiles porque el assessor no pierde nada en caso de denegación. Solo presentamos cuando creemos en la posibilidad de éxito.' },
      { question: 'Quant dura una sol·licitud de subvención?', answer: 'De la intake a la presentación, una sol·licitud media dura de tres a seis semanas — segons complejidad i disponibilidad de la documentación. Desde la presentación a la concesión els terminis varían mucho: els règims IVACE suelen tardar de tres a seis meses; els règims del Plan de Recuperación pueden durar más. En regímenes con "ventanas abiertas" suele aplicar: quien primero presenta, primero se valora.' },
      { question: 'Què pasa si la subvención se concede pero se justifica mal?', answer: 'La justificación incorrecta es el motivo más frecuente de reintegro. La entidad concedente puede reintegrar hasta cuatro años — con intereses i sanción — por facturas ausentes, despesas no admisibles o avances no probados. Recomendamos a els clients con subvención concedida que nos encarguen la justificación anual, aun cuando la sol·licitud la haya gestionado otro.' },
      { question: '¿Colaboran con assessors técnicos en regímenes específicos?', answer: 'Per a regímenes muy técnicos — transición energética, I+D tecnológico, agro-innovación — colaboramos con expertos técnicos externos que fundamentan el plan de proyecto. Nosotros portem la coordinación i aseguramos que el expedient cierre jurídica, fiscal i administrativamente.' },
    ],
    d8: 'Vigent a 01.05.2026. Las convocatorias de subvenciones cambian con frecuencia. Consulte a López & Mora per a els règims actualmente disponibles.',
    d9: {
      heading: 'Parlem de su qüestió de subvenciones en una primera consulta.',
      subkop: 'Trenta minuts per a trazar la seva empresa, els seus plans de inversió i els règims posibles — i señalar si una sol·licitud es realista.',
      whatsappMessage: 'Bon dia. Tinc una consulta sobre subvenciones i ayudas.',
    },
    d10: [
      { slug: 'financieel-advies', lead: 'para el plan de negocio que sostiene la sol·licitud.' },
      { slug: 'cooperaties', lead: 'para regímenes específicos del cooperativismo.' },
      { slug: 'boekhouding', lead: 'para la separación comptable de els costos subvencionados i la justificación.' },
    ],
  },

  /* Servicio 9 — PRL */
  'arbo-prl': {
    slug: 'arbo-prl',
    h1: 'La PRL en López & Mora es el compliment integral de la Ley 31/1995 de Prevención de Riesgos Laborales — per a pymes i autónomos que asumen les seves obligacions con seriedad.',
    subkop: 'Evaluación de riesgos por puesto, plan de prevención, formación obligatoria, auditorías periódicas i asistencia ante accidentes de treball o inspección. Sin cumplimiento sobre el papel — con cumplimiento operativo.',
    d2Body: 'Toda empresa en Espanya debe disponer de una organización preventiva — interna, mediante servicio de prevención ajeno, o combinada. López & Mora treballa con clients que optan por la vía del servicio de prevención ajeno i ejecuta evaluación de riesgos, plan de prevención, formación obligatoria de treballadores, auditoría periódica y, cuando es necesario, asistencia en accidente o inspección.',
    d3Items: [
      { title: 'Evaluación de riesgos.', body: 'Evaluación de riesgos por puesto i función segons la metodología vigente.' },
      { title: 'Plan de prevención.', body: 'Redacción del plan de prevención obligatorio con medidas, responsables i plazos.' },
      { title: 'Formación de treballadores.', body: 'Formación básica obligatoria per a todos los treballadores i formación específica de puesto cuando proceda.' },
      { title: 'Reconeixements médicos.', body: 'Coordinación de los reconeixements médicos iniciales i periódicos a través de un servicio sanitario autorizado.' },
      { title: 'Auditoría periódica.', body: 'Auditoría trienal del sistema preventivo per a empreses de más de cincompte treballadores.' },
      { title: 'Coordinación de actividades empresariales.', body: 'Coordinación al concurrir varias empreses en el mismo centro de treball.' },
      { title: 'Asistencia en accidente.', body: 'Acompañamiento en accidentes de treball — comunicación obligatoria, expedient, relación con la Seguridad Social.' },
      { title: 'Acompañamiento en inspección.', body: 'Asistencia en visitas o requerimientos de la Inspección de Trabajo en aspectos de PRL.' },
    ],
    d4: [
      { eyebrow: 'Pyme con primer personal', body: 'Empresa que contrata a sus primeros treballadores i desea cumplir des de el primer día las obligaciones de PRL.' },
      { eyebrow: 'Empresa con riesgos físicos', body: 'Producción, hostelería, construcción, transporte, agricultura — sectores en los que las exigencias de PRL son sustanciales i els riscos son reales.' },
      { eyebrow: 'Empresa tras incidente o inspección', body: 'Empresa que ha sufrido una deficiencia en inspección o un accidente i necesita reforzar su organización preventiva.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Evaluamos la seva activitat, sus centros, la seva plantilla i su organización preventiva actual.' },
      { title: 'Construcción del expedient.', body: 'Evaluación de riesgos por puesto, redacción del plan de prevención i planificación de formación i reconeixements.' },
      { title: 'Ejecución.', body: 'Implantación de medidas, formación de treballadores i evaluaciones periódicas.' },
      { title: 'Continuidad.', body: 'Interlocutor fijo, revisión anual i aviso proactivo ante cambios de centro o de normativa.' },
    ],
    d6: {
      title: 'Una cadena de hostelería implanta PRL en tres establecimientos.',
      body: 'Grupo de restauración con tres cocinas i aproximadamente vint treballadores por establecimiento. Realizamos la evaluación de riesgos por cocina (corte, fuego, levantamiento, riesgos químicos), redactem el plan de prevención con medidas concretas, organizamos la formación básica per a todos los treballadores i la formación específica per a jefes de cocina i establecimos el ciclo anual de revisión. Plazo de implantación: seis semanas; després continuo.',
    },
    d7: [
      { question: 'Què obligaciones tengo como empleador en materia de PRL?', answer: 'Todo empleador en Espanya debe disponer de una organización preventiva, una evaluación de riesgos actualizada por puesto i función, un plan de prevención por escrito, formación de los treballadores y, en la mayoría de sectores, reconeixements médicos legalmente exigidos. A partir de cincompte treballadores se añade la auditoría trienal. El incumplimiento comporta sanciones administrativas — des de varios cientos hasta más de quaranta mil euros por infracción — y, en caso de accidente, puede generar responsabilidad penal.' },
      { question: '¿Con qué frecuencia hay que revisar la evaluación de riesgos?', answer: 'Periódicamente — recomanem un ciclo anual — i ante cualquier cambio que afecte al perfil de riesgo: nuevo puesto, nueva máquina, nuevo procediment, accidente o cuasi-accidente. También resulta obligatoria al incorporar nuevos colectivos (treballadoras embarazadas, jóvenes).' },
      { question: '¿La PRL me afecta como autónomo sin personal?', answer: 'Per a el autónomo sin personal no rige la obligación completa de PRL, pero sí la responsabilidad propia de treballar en seguridad y, al concurrir con otras empreses en el mismo centro, las obligaciones de coordinación. Per a autónomos económicamente dependientes i TRADE rigen exigencias adicionales.' },
      { question: '¿Quién puede llevar la organización preventiva?', answer: 'Cuatro vías legales: treballador propio con habilitación en PRL, servicio de prevención propio interno, servicio de prevención ajeno o el propio empresari en empreses de hasta diez treballadores con bajo riesgo (asunción personal). Per a empreses de hasta vint-i-cinc treballadores con un solo centro existe simplificación. Acompañamos principalmente la vía del servicio de prevención ajeno — la más habitual en pymes.' },
      { question: 'Què hago en caso de accidente de treball?', answer: 'Prestar o organizar inmediatamente la atención médica. A continuación: comunicar a la Mutua Colaboradora (entidad que cobreix los accidentes de treball) en cinco días hábiles, comunicar a la Inspección de Trabajo si es grave (en veinticuatro horas) i registrar el accidente en el expedient de PRL. Acompañamos al client en estos pasos y, en accidentes graves, en la posible investigación posterior.' },
    ],
    d8: 'Vigent a 01.05.2026. La normativa de PRL evoluciona. Consulte a López & Mora per a su situació actual.',
    d9: {
      heading: 'Parlem de su situació de PRL en una primera consulta.',
      subkop: 'Trenta minuts per a trazar la seva activitat, la seva plantilla i su organización preventiva actual.',
      whatsappMessage: 'Bon dia. Tinc una consulta sobre prevención de riesgos laborals per a mi empresa.',
    },
    d10: [
      { slug: 'arbeidsrecht', lead: 'para la coordinación con el contracte i el reglamento.' },
      { slug: 'vergunningen', lead: 'para la llicència de apertura del centro de treball.' },
      { slug: 'boekhouding', lead: 'para el asiento de costs de PRL i cargas sociales.' },
    ],
  },

  /* Servei 10 — Protecció de dades */
  'gegevensbescherming': {
    slug: 'gegevensbescherming',
    h1: 'La protecció de dades en López & Mora es la implantación práctica del Reglamento General de Protecció de Dades i de la Ley Orgánica 3/2018 — per a empreses que quieren cumplir, no solo documentar.',
    subkop: 'Asumimos roles de DPO externo, ofrecemos proyectos de implantación per a pymes, realitzem auditorías i dictámenes jurídics i us acompanyem ante brechas o inspecciones de la Agencia Española de Protecció de Dades.',
    d2Body: 'La protecció de dades de una empresa espanyola se rige por el Reglamento General de Protecció de Dades (RGPD) i la Ley Orgánica 3/2018 (LOPDGDD). Ambas exigeixen un registre de actividades, medidas técnicas i organizativas, contractes con encargados, una política de privacidad y, segons el perfil de riesgo, un Delegado de Protecció de Dades i una Evaluación de Impacto. López & Mora implanta este recorrido por completo i queda disponible como DPO externo.',
    d3Items: [
      { title: 'Implantación RGPD/LOPDGDD.', body: 'Recorrido completo — registre de actividades, análisis de bases jurídicas, política de retención, procediment de drets.' },
      { title: 'DPO externo.', body: 'Delegado de Protecció de Dades legalmente exigido per a sectores en los que es obligatorio — sanidad, banca, administraciones i tratamientos a gran escala.' },
      { title: 'Contratos con encargados.', body: 'Redacción, revisión i negociación de contractes con encargados — proveïdores TIC, plataformas de marketing i otros subencargados.' },
      { title: 'Política de privacidad i cookies.', body: 'Redacción de política de privacidad pública, política de cookies i norma interna de privacidad.' },
      { title: 'Evaluación de Impacto (EIPD).', body: 'Evaluación de riesgos per a tratamientos de alto riesgo — videovigilancia, datos biométricos o perfilado a gran escala.' },
      { title: 'Procedimiento de brecha.', body: 'Redacción del procediment interno de notificación y, en caso de brecha, acompañamiento en la notificación a la AEPD en el plazo de setenta i dos horas.' },
      { title: 'Formación de personal.', body: 'Formación obligatoria del personal que trata datos personales.' },
      { title: 'Acompañamiento en inspección.', body: 'Asistencia en inspecciones o requerimientos de información de la AEPD.' },
    ],
    d4: [
      { eyebrow: 'Pyme con datos de client', body: 'Empresa con base de clients, plataforma online o base de marketing — que quiere documentar i dejar jurídicamente cerrados els seus tractaments.' },
      { eyebrow: 'Empresa con DPO obligado', body: 'Empresa de sector con DPO legalmente exigido, o que opta voluntariamente por un DPO externo en aras de indepènncia.' },
      { eyebrow: 'Empresa tras incidente', body: 'Empresa que afronta una brecha, una reclamación de un afectado o una investigación de la AEPD.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Trazamos els seus tractaments, les dades personales i la documentación actual.' },
      { title: 'Construcción del expedient.', body: 'Redactamos el registre de actividades, la política de privacidad i los procediments de drets i brechas.' },
      { title: 'Ejecución.', body: 'Implantación de medidas técnicas i organizativas, formación y, cuando se desea, designación de DPO externo.' },
      { title: 'Continuidad.', body: 'Revisión anual i disponibilidad continua per a preguntes, brechas e inspecciones.' },
    ],
    d6: {
      title: 'Un retailer online implanta el RGPD abans de escalar.',
      body: 'S.L. de comerç electrónico crece de varios miles a decenas de miles de clients i quiere ordenar su protecció de dades abans de que els seus tractaments pasen a règim reforzado. Redactamos el registre de actividades, revisamos la cookie banner al modelo AEPD, redactem la política de privacidad en cuatro idiomas, suscribimos contractes con la plataforma de email marketing i el hosting i assumim el rol de DPO externo. Plazo: diez semanas.',
    },
    d7: [
      { question: 'Necessito un DPO?', answer: 'El Delegado de Protecció de Dades es legalmente obligatorio para: administraciones públicas, empreses la qualactividad principal consista en la observación sistemática a gran escala (seguridad, plataformas de marketing) i empreses que traten a gran escala categorías especiales de datos (salud, biométricos, judiciales). Per a otras empreses no es obligatorio, pero sí recomendable — un DPO aporta garantía independiente i es una señal sólida frente a clients i autoritat.' },
      { question: 'Què es el registre de actividades de tratamiento?', answer: 'El registre de actividades de tratamiento es el documento central bajo el RGPD. Describe por tratamiento: finalidad, base jurídica, categorías de afectados, categorías de datos, destinatarios, plazo de conservación i medidas técnicas i organizativas. Per a empreses a partir de cincompte treballadores — i per a todas las que tratan datos con riesgo — es obligatorio i debe entregarse a la AEPD a su requerimiento.' },
      { question: 'Què hago en caso de brecha de datos?', answer: 'Ante una brecha con riesgo per a los afectados — no toda brecha es notificable — debe comunicarse a la AEPD en setenta i dos horas des de el coneixement. Si el riesgo es alto, debe informarse además al propio afectado. El procediment interno que redactem abarca: detección, primera contención, valoración de riesgo, notificación (cuando proceda), registre interno i evaluación. La rapidez es esencial — la notificación tardía comporta sanción.' },
      { question: 'Com funciona la cookie banner segons las reglas espanyoles?', answer: 'La AEPD aplica directrices más estrictas que la base europea. Exigencias concretas: botones equivalentes per a "aceptar" i "rechazar" (no un "rechazar" oculto tras "preferencias"), elección granular por categoría, ausencia de cookies no necesarias abans del consentimiento e información clara sobre los encargados. Las cookie walls — sitios que niegan el acceso al rechazar las cookies — se admiten de forma limitada i bajo condiciones específicas.' },
      { question: 'Quina és la diferencia entre responsable i encargado?', answer: 'El responsable (controller) determina la finalidad i los medios del tratamiento — habitualmente la seva empresa per a su propia base de clients. El encargado (processor) trata datos personales en nombre del responsable — su proveïdor TIC, hosting o plataforma de email marketing. Entre ambos es obligatorio un contracte escrito con cláusulas específicas que el RGPD prescribe.' },
      { question: 'Treballeu també per a empreses fuera de la Comunitat Valenciana?', answer: 'Per a implantación RGPD i rol de DPO externo treballem també per a clients fuera de nuestra región — la protecció de dades se ejecuta mayoritariamente en remoto. Per a qüestions que exigeixen presencia física — auditorías in situ — valorem por expedient la viabilidad.' },
    ],
    d8: 'Vigent a 01.05.2026. La normativa de protecció de dades i las directrices AEPD evolucionan. Consulte a López & Mora per a su situació actual.',
    d9: {
      heading: 'Parlem de su qüestió de protecció de dades en una primera consulta.',
      subkop: 'Trenta minuts per a trazar els seus tractaments, su documentación actual i els riscos posibles.',
      whatsappMessage: 'Bon dia. Tinc una consulta sobre protecció de dades (RGPD).',
    },
    d10: [
      { slug: 'juridisch-advies', lead: 'para contractes con encargados i de tratamiento de datos.' },
      { slug: 'arbeidsrecht', lead: 'para el tratamiento de datos de treballadores.' },
      { slug: 'boekhouding', lead: 'para la conservación de datos personales financers.' },
    ],
  },

  /* Servei 11 — Llicències */
  'vergunningen': {
    slug: 'vergunningen',
    h1: 'La tramitación de llicèncias en López & Mora abarca la sol·licitud de llicèncias de apertura, actividad e instal·lació per a sedes en municipios valencianos — des de el primer estudio de viabilidad hasta la concesión.',
    subkop: 'Per a empresaris que abren un local, asumen una sede existente, modifican la seva activitat o solicitan una llicència de alquiler turístic.',
    d2Body: 'El sistema espanyol de llicèncias conoce dos vías principales: la llicència clásica per a actividades con riesgo sustancial i el règim simplificado de declaració responsable o comunicación previa per a actividades más leves. La vía adecuada depèn del municipio, de la actividad i de las características físicas del local. López & Mora determina la vía, redacta el expedient, presenta i acompaña hasta la concesión.',
    d3Items: [
      { title: 'Estudio de viabilidad.', body: 'Valoración del local, la actividad i la normativa municipal abans del alquiler o la compra del local.' },
      { title: 'Licencia de apertura.', body: 'Solicitud completa per a actividades sometidas al règim ordinario.' },
      { title: 'Declaración responsable.', body: 'Variante de sol·licitud per a actividades de menor riesgo — más rápida, con la misma responsabilidad posterior.' },
      { title: 'Licencia de actividad.', body: 'Per a actividades con riesgo medioambiental, de seguridad o acústico sustancial.' },
      { title: 'Licencia de instal·lació.', body: 'Per a instal·lacions específicas — hostelería, producción, almacenamiento de mercancías peligrosas.' },
      { title: 'Cambio de titularidad.', body: 'Asunción de una llicència existente al transmitirse el local.' },
      { title: 'Licencia de alquiler turístic.', body: 'Solicitud del número de registre turístic per a vivienda de uso turístic en la Comunitat Valenciana.' },
      { title: 'Coordinación de llicèncias en obra.', body: 'Coherència entre llicència de obra, llicència de actividad i primera ocupación.' },
    ],
    d4: [
      { eyebrow: 'Empresa en constitución', body: 'Empresario estranger o nacional que abre una primera sede — restaurante, comerç, nave, oficina. Pide acompañamiento integral des de la elección del local.' },
      { eyebrow: 'Inversor inmobiliario con planes de alquiler', body: 'Inversor que quiere alquilar un apartamento o vivienda a turistas i necesita el registre autonòmic exigido.' },
      { eyebrow: 'Empresa en compraventa', body: 'Empresario que adquiere un negocio existente i necesita poner la llicència a su nombre — a menudo con verificación adicional de su vigencia.' },
    ],
    d5: [
      { title: 'Intake.', body: 'Evaluamos la seva activitat prevista, el local i la normativa municipal.' },
      { title: 'Construcción del expedient.', body: 'Redactamos el expedient completo — plan de proyecto, documentación técnica y, cuando proceda, colaboración con arquitecto o ingeniero técnico.' },
      { title: 'Ejecución.', body: 'Presentación al ayuntamiento, seguimiento de requerimientos o reparos i acompañamiento hasta la concesión.' },
      { title: 'Continuidad.', body: 'Avisamos cuando cambia la normativa que afecta a su llicència.' },
    ],
    d6: {
      title: 'Un inversor belga obtiene llicència per a dos viviendas de uso turístic.',
      body: 'Inversor de Amberes compra dos apartamentos en Valencia capital per a alquiler turístic. Evaluamos la situació urbanística de ambos inmuebles, comprovem que la comunitat de propietarios admite el alquiler, solicitamos el número de registre turístic ante la Comunitat Valenciana i coordinem con nuestro assessor fiscal la obligación declarativa por rentas de no residente. Plazo: siete semanas per a ambos registres.',
    },
    d7: [
      { question: 'Necessito llicència per a abrir un comerç o restaurante?', answer: 'Casi siempre, en una de las dos formas. Per a actividades de bajo riesgo — un comerç común, una oficina — basta en la mayoría de municipios valencianos una declaració responsable que autoriza el inicio de la actividad de inmediato (bajo responsabilidad propia). Per a actividades de mayor riesgo — hostelería, oficios con emisión acústica o de olores — rige una llicència de actividad formal con valoración previa por el ayuntamiento.' },
      { question: 'Quant dura una llicència de apertura?', answer: 'Una declaració responsable permet el inicio inmediato — el ayuntamiento controla a posteriori, habitualmente en los tres a seis meses siguientes. Una llicència de actividad formal dura de dos a seis meses segons complejidad, municipio i eventuales reparos. Cuando hay obra — reforma — debe atenderse a la coherència entre llicència de obra i llicència de actividad, lo que puede alargar el plazo.' },
      { question: 'Com solicito una llicència de alquiler turístic en la Comunitat Valenciana?', answer: 'El alquiler turístic en Valencia exigeix inscripció en el Registro de Turismo de la Comunitat Valenciana con un número de registre únic. Requisitos: el inmueble debe cumplir las exigencias mínimas (cédula de habitabilidad, instal·lacions técnicas), la comunitat de propietarios o el plan urbanístico no deben prohibirlo y, tras los últimos cambios, en determinados municipios i barrios rigen restricciones adicionales. Verificamos la viabilidad antes.' },
      { question: 'Què pasa si alquilo un local la qualllicència anterior ya no encaja?', answer: 'Una llicència se vincula a la combinación de actividad i local. Al cambiar de actividad — por ejemplo, un local abans autorizado como comerç que ahora se usa como hostelería — se requiere una nueva llicència o una modificación. En actividad idéntica basta el cambio de titularidad. Alquilar o comprar un local sin verificar la situació de su llicència es una trampa frecuente — recomanem la verificación previa a la firma del contracte de alquiler o compraventa.' },
      { question: 'Què hago si el ayuntamiento dicta un reparo o requerimiento?', answer: 'Un requerimiento municipal debe responderse en el plazo señalado, habitualmente de diez a quinze días hábiles. Redactamos la resposta, con la fundamentación y, cuando proceda, documentación técnica complementaria. Ante una controversia mantenida cabe recurso de reposición o recurso contencioso-administrativo.' },
    ],
    d8: 'Vigent a 01.05.2026. La normativa municipal i autonòmica de llicèncias evoluciona. Consulte a López & Mora per a su situació actual.',
    d9: {
      heading: 'Parlem de su qüestió de llicèncias en una primera consulta.',
      subkop: 'Trenta minuts per a trazar la seva activitat, su local i la normativa municipal — i señalar la vía adecuada de llicència.',
      whatsappMessage: 'Bon dia. Tinc una consulta sobre llicèncias de apertura o de actividad.',
    },
    d10: [
      { slug: 'bedrijfsoprichting', lead: 'al abrir simultáneamente la societat i el local.' },
      { slug: 'juridisch-advies', lead: 'para evaluar el contracte de alquiler o compraventa del local.' },
      { slug: 'arbo-prl', lead: 'en locals con instal·lacions relevabans per a PRL.' },
    ],
  },
};
