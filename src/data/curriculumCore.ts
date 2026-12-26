import { ObjetivoCurricular } from '../types/meduca';

// Grado 1.° — MEDUCA Panamá (Actualización 2026, Fase de Validación)
// Asignaturas troncales: Español (9 objetivos) y Matemática (8 objetivos)
export const CURRICULUM_CORE: Omit<ObjetivoCurricular, 'grado'>[] = [
  // =========================================================================
  // ESPAÑOL — 1.º GRADO (8 sesiones/sem · 4 áreas + Fase de Apresto)
  // =========================================================================
  {
    id: 'esp-t1-04',
    codigo: 'ESP-1-T1-04',
    asignaturaId: 'espanol',
    trimestre: 1,
    area: 'Fase de Apresto',
    objetivo:
      'Fortalecer la preparación para la lectoescritura mediante actividades de oralidad y normas básicas de socialización, grafomotricidad, esquema corporal, motricidad gruesa y fina, discriminación viso manual y auditiva, y relaciones espaciales y temporales.',
    competencias: ['Comunicativa', 'Socioemocional', 'Autonomía e iniciativa personal'],
    dfa: [
      'Aplica normas de cortesía ("palabras poderosas") y escucha activa en interacciones grupales.',
      'Ejecuta trazos precaligráficos con direccionalidad izquierda-derecha y arriba-abajo.',
      'Ubica objetos y secuencias usando nociones espaciales y temporales básicas.',
    ],
    contenidos: {
      conceptual:
        'Oralidad y normas básicas de socialización: palabras poderosas (buenos días, hasta mañana, gracias, permiso, por favor, lo siento); Grafomotricidad: control de motricidad fina (movimientos precisos), coordinación visomotora (ojo-mano), direccionalidad (izquierda a derecha y de arriba hacia abajo); Esquema corporal: cabeza (cráneo y cara), tronco (tórax y abdomen), extremidades superiores (brazo, antebrazo y mano), extremidades inferiores (cadera, muslo, pierna y pie); Motricidad gruesa: correr, saltar, bailar, equilibrio, imitar movimientos de animales, juegos de persecución y paradas; Motricidad fina: trazos y formas con precisión, agarre del lápiz y posición del cuaderno; Discriminación viso manual: forma, color, cantidad, posición, longitud y dimensiones, actividades de la vida diaria (abotonar, servir agua, tapas, cordones); Discriminación auditiva: tono o altura, timbre, intensidad y duración; Relaciones temporales: ayer, hoy y mañana; Relaciones espaciales: cerca y lejos, encima y debajo, derecha e izquierda, arriba y abajo, en medio, dentro y afuera, detrás y delante, dirección del texto impreso; Relaciones de tiempo y espacio: antes y después, primero y último, inicio y final',
      procedimental:
        'Dramatización de situaciones cotidianas con palabras poderosas, normas de convivencia y turnos de habla; Ejercicios de rasgado, arrugado, ensartado, enhebrado, recorte, pareo, punteo, agarre del lápiz, laberintos, líneas onduladas, zigzag, espirales y patrones recta-curva-zigzag; Reconocimiento de las partes del cuerpo mediante siluetas, rompecabezas, juegos y rondas; Discriminación de tonos, timbre, intensidad, duración de sonidos y palabras que riman; Confección de línea de tiempo (ayer, hoy, mañana), orden cronológico de imágenes y ubicación espacial en el aula',
      actitudinal:
        'Valoración del respeto, la escucha activa y la perseverancia en los ejercicios de preparación para la lectoescritura; Seguridad y cuidado al manipular materiales escolares, al agarrar el lápiz y al reconocer su cuerpo',
    },
    indicadores: [
      'Participa en actividades de integración usando las palabras poderosas y respetando turnos.',
      'Realiza ejercicios de coordinación visomotora (ojo-mano), motricidad gruesa y fina, y trazos con control, márgenes y direccionalidad.',
      'Distingue las partes del cuerpo (cabeza, tronco, extremidades superiores e inferiores), las características de los sonidos (tono, timbre, intensidad, duración) y palabras que riman.',
      'Aplica nociones temporales (ayer/hoy/mañana, antes/después), dirección del texto impreso y relaciones espaciales (arriba/abajo, derecha/izquierda, cerca/lejos, dentro/afuera) en actividades guiadas.',
    ],
    evaluacion: {
      diagnostica: ['Observación inicial del agarre del lápiz, lateralidad y lenguaje oral espontáneo'],
      formativa: ['Circuitos de motricidad fina/gruesa, actividades de vida diaria (abotonar, servir agua, cordones), juego "Veo, veo" y secuencia de tarjetas'],
      sumativa: ['Portafolio de aprestamiento: trazos dirigidos, silueta corporal y línea de tiempo ilustrada'],
    },
    ejesTransversalesSugeridos: ['Educación en valores', 'Derechos humanos'],
    recursosSugeridos: [
      'Carteles con palabras poderosas',
      'Plastilina, papel de texturas, cuentas para ensartar, cordones y envases con tapas',
      'Tarjetas de secuencias temporales, rompecabezas del cuerpo y laberintos impresos',
    ],
    semanaSugerida: {
      inicio: 'Ronda de saludo con las palabras poderosas y activación corporal izquierda-derecha.',
      desarrollo: 'Estaciones de motricidad fina (rasgado, bolitas, ensartado), trazos de izquierda a derecha y juego de ubicación espacial.',
      cierre: 'Muestra oral de su secuencia temporal (antes/después, ayer/hoy/mañana) y autoevaluación de convivencia.',
      evidencia: 'Lámina de trazos precaligráficos con direccionalidad y secuencia ordenada de 3 eventos.',
      criterio: 'Controla el agarre del lápiz, respeta la dirección izquierda-derecha y usa nociones espacio-temporales.',
      instrumento: 'Escala estimativa de aprestamiento',
    },
  },
  {
    id: 'esp-t1-01',
    codigo: 'ESP-1-T1-01',
    asignaturaId: 'espanol',
    trimestre: 1,
    area: 'Comunicación Oral y Escrita',
    objetivo:
      'Identificar los elementos de la comunicación y aplicar normas de comunicación verbal, no verbal, descripción y narración oral en situaciones cotidianas y escolares para fortalecer la interacción social.',
    competencias: ['Comunicativa', 'Social y ciudadana', 'Socioemocional'],
    dfa: [
      'Distingue emisor, receptor y mensaje en intercambios comunicativos sencillos.',
      'Interpreta y produce mensajes verbales y no verbales con respeto.',
      'Describe personas, objetos y animales y narra experiencias en secuencia lógica.',
    ],
    contenidos: {
      conceptual:
        'La comunicación: emisor, receptor, mensaje y canal; Comunicación verbal: mensajes verbales del entorno; Comunicación no verbal: clases de códigos (gestos, imágenes, señales, sonidos y colores), mensajes con códigos no verbales; Comunicación oral: concepto, voz y ademanes; Normas de la comunicación oral: solicitud del turno para hablar, respeto del espacio verbal de los demás; Descripción oral: concepto, de personas, de objetos y de animales; Narración oral: secuencia narrativa (1 al 3), narración de experiencias, relatos e historias',
      procedimental:
        'Identificación de emisor, receptor, mensaje y canal en diálogos, historietas y juegos de roles; Interpretación y creación de mensajes con códigos verbales y no verbales (juego "Charadas" y carteles informativos o de valores); Definición colectiva de comunicación oral ("La papa caliente") y diálogos con títeres respetando turnos; Elaboración de descripciones orales de personas, objetos y animales y narración secuenciada de vivencias (primero, después, al final)',
      actitudinal:
        'Valoración de las formas de comunicación verbal y no verbal en su entorno; Respeto hacia los demás al esperar su turno y escuchar con atención; Seguridad y manejo adecuado de la voz y los ademanes en sus intervenciones orales',
    },
    indicadores: [
      'Identifica emisor, receptor, mensaje y canal en situaciones cotidianas, ejemplos orales e historietas breves.',
      'Distingue códigos no verbales (gestos, imágenes, señales, sonidos, colores) y confecciona carteles informativos o de valores.',
      'Aplica normas de comunicación oral (turno para hablar y espacio verbal) en diálogos y conversaciones guiadas.',
      'Explica el concepto de descripción oral, describe personas, objetos y animales, y narra historias siguiendo una secuencia temporal.',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio sobre cómo nos comunicamos en casa y en la escuela'],
      formativa: ['Juego "Charadas" (no verbal), dinámica "La papa caliente", diálogos con títeres y carteles de valores'],
      sumativa: ['Presentación oral breve describiendo un objeto/animal y narrando una experiencia en 3 pasos'],
    },
    ejesTransversalesSugeridos: ['Educación en valores', 'Derechos humanos'],
    recursosSugeridos: [
      'Títeres de calcetín o papel',
      'Tarjetas de señales viales, gestos y cartulinas para carteles de valores',
      'Secuencias ilustradas de 3 viñetas',
    ],
    semanaSugerida: {
      inicio: 'Dinámica "Charadas" para descubrir mensajes sin palabras y distinguir quién emite y quién recibe.',
      desarrollo: 'Diálogos en parejas con títeres aplicando normas de turno y juego de adivinanzas descriptivas.',
      cierre: 'Narración oral de una experiencia personal siguiendo las tarjetas 1-2-3 (primero, después, al final).',
      evidencia: 'Representación oral con apoyo visual (3 viñetas) y cartel de código no verbal.',
      criterio: 'Reconoce emisor-receptor-mensaje, respeta turnos y mantiene secuencia al narrar.',
      instrumento: 'Lista de cotejo de expresión oral',
    },
  },
  {
    id: 'esp-t1-02',
    codigo: 'ESP-1-T1-02',
    asignaturaId: 'espanol',
    trimestre: 1,
    area: 'Comunicación Oral y Escrita',
    objetivo:
      'Desarrollar el proceso inicial de lectoescritura mediante el reconocimiento y trazo de las vocales y consonantes m, p, s y l en mayúscula y minúscula, en letra imprenta y cursiva, formando sílabas directas y palabras significativas.',
    competencias: ['Comunicativa', 'Aprender a aprender'],
    dfa: [
      'Asocia fonema y grafema de las vocales y consonantes m, p, s, l en imprenta y cursiva.',
      'Combina sílabas directas (CV) para leer y escribir palabras y frases cortas.',
    ],
    contenidos: {
      conceptual:
        'Las vocales: mayúscula y minúscula, imprenta y cursiva, concurrencias vocálicas (diptongos y triptongos); Las consonantes iniciales (m, p, s y l): mayúscula y minúscula, imprenta y cursiva, relación fonema-grafema; Estructura de la palabra: fonemas, grafemas, sílabas, palabra y oraciones; Sílabas directas (CV): principio alfabético, decodificación, automatización y fluidez',
      procedimental:
        'Discriminación, conteo, separación, unión y comparación de sonidos vocálicos y consonánticos; Modelado y trazo direccional de vocales y consonantes m, p, s, l en mayúscula y minúscula, imprenta y cursiva; Reconocimiento de la misma palabra escrita en imprenta y en cursiva; Formación de sílabas directas, palabras con concurrencias vocálicas y frases cortas en el componedor de palabras',
      actitudinal:
        'Confianza y perseverancia en el aprendizaje de la lectoescritura; Esmero por realizar trazos legibles con direccionalidad y posición adecuada del cuaderno',
    },
    indicadores: [
      'Identifica los sonidos y grafemas de las vocales y consonantes m, p, s, l en palabras del entorno.',
      'Traza vocales y consonantes estudiadas en mayúscula y minúscula, imprenta y cursiva, respetando renglón.',
      'Forma oralmente y por escrito palabras con concurrencias vocálicas (diptongos y triptongos) y sílabas directas.',
      'Lee y escribe palabras y oraciones simples diferenciando fonemas, grafemas, sílabas y palabras en imprenta y cursiva.',
    ],
    evaluacion: {
      diagnostica: ['Reconocimiento de vocales y letras en el propio nombre'],
      formativa: ['Clasificación en cofres (vocales/consonantes), componedor de palabras y bingo de sonidos'],
      sumativa: ['Dictado ilustrado de palabras y frases cortas + transcripción imprenta-cursiva'],
    },
    ejesTransversalesSugeridos: ['Educación en valores'],
    recursosSugeridos: [
      'Cartelera fonológica',
      'Componedor de palabras (tarjetas móviles)',
      'Caja sensorial (arena/harina) y hojas de renglón caligráfico',
    ],
    semanaSugerida: {
      inicio: 'Canción fonética del fonema en estudio y caza de sonidos en el aula.',
      desarrollo: 'Modelado en plastilina/arena, trazo en mayúscula/minúscula (imprenta y cursiva) y armado en el componedor.',
      cierre: 'Dictado breve ilustrado de 5 palabras y lectura coral en pareja.',
      evidencia: 'Producción en cuaderno con trazos en imprenta/cursiva y lectura en voz alta de sílabas y palabras.',
      criterio: 'Corresponde fonema-grafema, diferencia imprenta/cursiva y lee sílabas directas sin silabeo excesivo.',
      instrumento: 'Rúbrica de lectoescritura inicial',
    },
  },
  {
    id: 'esp-t1-03',
    codigo: 'ESP-1-T1-03',
    asignaturaId: 'espanol',
    trimestre: 1,
    area: 'Comprensión Lectora',
    objetivo:
      'Potenciar la comprensión lectora a nivel literal de textos literarios y no literarios sencillos, interpretando paratextos (título, autor e imágenes) para anticipar y recuperar información explícita.',
    competencias: ['Comunicativa', 'Aprender a aprender', 'Cultural y artística'],
    dfa: [
      'Anticipa el tema de un texto a partir del título, autor e imágenes de portada.',
      'Responde preguntas literales (qué, quién, cuándo, dónde) en lecturas guiadas.',
    ],
    contenidos: {
      conceptual:
        'Lectura comprensiva de textos literarios y no literarios: nivel literal (qué, quién, cuándo y dónde), personajes, lugares y acciones, invitación (actividad, destinatario, fecha y lugar); Los paratextos: título, autor e imágenes (portada del Rincón de lectura)',
      procedimental:
        'Exploración de portadas del Rincón de lectura para señalar título, autor e ilustraciones; Predicción oral del contenido a partir de paratextos; Respuesta a preguntas literales (qué, quién, cuándo, dónde) y ordenamiento de la secuencia narrativa en textos literarios y no literarios (como una invitación)',
      actitudinal:
        'Disfrute por las actividades de lectura; Respeto hacia la autoría de los textos y curiosidad por explorar distintos libros',
    },
    indicadores: [
      'Identifica los paratextos (título, autor e imágenes) en portadas de libros escolares.',
      'Relaciona el título y las imágenes con el tema del texto antes y después de leer.',
      'Responde preguntas literales (qué, quién, cuándo, dónde) sobre textos literarios y distingue actividad, destinatario, fecha y lugar en invitaciones.',
    ],
    evaluacion: {
      diagnostica: ['Exploración libre de portadas para predecir de qué trata el libro'],
      formativa: ['Lectura dialógica con tarjetas de preguntas (qué, quién, cuándo, dónde)'],
      sumativa: ['Ficha ilustrada de comprensión literal e identificación de paratextos'],
    },
    ejesTransversalesSugeridos: ['Educación en valores'],
    recursosSugeridos: [
      'Libros ilustrados del rincón de lectura',
      'Tarjetas con preguntas literales (qué, quién, cuándo, dónde)',
      'Invitaciones y avisos escolares cortos',
    ],
    semanaSugerida: {
      inicio: 'Observación de portada: señalar título, autor e imagen y formular hipótesis orales.',
      desarrollo: 'Lectura guiada en voz alta, juego de preguntas literales y ubicación de datos explícitos en una invitación.',
      cierre: 'Dibujo y etiqueta del personaje, lugar y momento clave de la lectura.',
      evidencia: 'Ficha gráfica de paratextos y respuestas literales correctas.',
      criterio: 'Identifica título, autor e imágenes y responde acertadamente qué, quién, cuándo y dónde.',
      instrumento: 'Lista de cotejo de comprensión literal',
    },
  },
  {
    id: 'esp-t2-01',
    codigo: 'ESP-1-T2-01',
    asignaturaId: 'espanol',
    trimestre: 2,
    area: 'Comunicación Oral y Escrita',
    objetivo:
      'Consolidar la decodificación y escritura de las consonantes t, d, n, r, c, b, v y f en imprenta y cursiva mediante sílabas directas (CV), inversas (VC) y mixtas (CVC), síntesis fonémica y producción de frases en la comunicación escrita.',
    competencias: ['Comunicativa', 'Aprender a aprender'],
    dfa: [
      'Lee y escribe palabras con t, d, n, r, c, b, v, f en sílabas CV, VC y CVC.',
      'Aplica síntesis fonémica para construir y separar palabras en oraciones simples.',
    ],
    contenidos: {
      conceptual:
        'Consonantes t, d, n, r, c, b, v y f: mayúscula y minúscula, imprenta y cursiva; Combinaciones silábicas: sílabas directas (CV), inversas (VC al, en, in, is, or) y mixtas (CVC sol, mar, par, can); Síntesis fonémica: conteo, separación, unión, comparación, omisión, adición y sustitución de fonemas; Lectura y principio alfabético: concurrencias vocálicas (diptongos y triptongos), seudopalabras y cartel de bolsillo o descomponedor; Comunicación escrita: concepto, características y función diaria (notas, carteles, mensajes y etiquetas)',
      procedimental:
        'Ejercitación de síntesis fonémica (conteo, separación, unión, comparación, omisión, adición y sustitución de fonemas); Lectura, dictado y transcripción de palabras, seudopalabras y oraciones de tres o más palabras en imprenta y cursiva con el cartel de bolsillo o descomponedor; Reconocimiento de la función social de la comunicación escrita en notas, carteles, mensajes y etiquetas',
      actitudinal:
        'Dedicación y esmero al formar palabras y separar espacios entre vocablos; Interés por mejorar su caligrafía y expresión escrita',
    },
    indicadores: [
      'Realiza síntesis fonémica (conteo, separación, unión, comparación, omisión, adición y sustitución) al formar palabras.',
      'Lee y escribe palabras con sílabas directas (CV), inversas (VC) y mixtas (CVC), diptongos, triptongos y seudopalabras en el cartel de bolsillo.',
      'Demuestra comprensión del principio alfabético y produce frases de tres o más palabras respetando separación entre vocablos.',
      'Identifica la función de la comunicación escrita en notas, carteles, mensajes y etiquetas de la vida diaria.',
    ],
    evaluacion: {
      diagnostica: ['Lectura rápida de palabras con sílabas CV del trimestre anterior'],
      formativa: ['Componedor de palabras, cambio de fonema (gata-rata-lata-pata) y lectura de seudopalabras'],
      sumativa: ['Dictado de palabras CV/VC/CVC y redacción de dos oraciones ilustradas sobre un tema escolar'],
    },
    ejesTransversalesSugeridos: ['Educación en valores'],
    recursosSugeridos: [
      'Cartelera fonológica y componedor de palabras',
      'Rompecabezas de sílabas CV, VC y CVC',
      'Muestras reales de etiquetas, avisos y notas cortas',
    ],
    semanaSugerida: {
      inicio: 'Juego auditivo de síntesis fonémica ("¿qué palabra esconden estos sonidos?") y palmadas silábicas.',
      desarrollo: 'Armado de palabras CV, VC y CVC en el componedor, transcripción imprenta/cursiva y escritura de frases cortas.',
      cierre: 'Elaboración de una nota o aviso breve para el aula explicando para qué sirve escribir.',
      evidencia: 'Oraciones escritas con separación adecuada y dictado con sílabas CV, VC y CVC.',
      criterio: 'Decodifica y escribe con precisión las sílabas trabajadas y respeta espacios entre palabras.',
      instrumento: 'Rúbrica de fluidez y escritura',
    },
  },
  {
    id: 'esp-t2-02',
    codigo: 'ESP-1-T2-02',
    asignaturaId: 'espanol',
    trimestre: 2,
    area: 'Comprensión Lectora',
    objetivo:
      'Analizar textos normativos breves (reglas escolares, recetas y reglamentos) reconociendo su estructura y utilidad para fomentar el cumplimiento de normas de convivencia en el entorno.',
    competencias: ['Comunicativa', 'Social y ciudadana', 'Autonomía e iniciativa personal'],
    dfa: [
      'Reconoce la estructura básica de textos normativos como recetas y reglamentos de aula.',
      'Distingue acciones permitidas e indicadas de acciones prohibidas en normas escritas.',
    ],
    contenidos: {
      conceptual:
        'Tipología textual (textos normativos): receta (título, ingredientes y preparación), reglamento (título, reglas y números), reglas escolares o de aula, acciones indicadas o prohibidas',
      procedimental:
        'Lectura guiada de textos normativos breves (receta sencilla y reglamento de parque infantil); Identificación de acciones indicadas o prohibidas; Reconstrucción colaborativa de la estructura de una receta y creación de un cartel con reglas numeradas del aula',
      actitudinal:
        'Valoración del cumplimiento de las normas establecidas para convivir en armonía en la escuela y la comunidad',
    },
    indicadores: [
      'Lee textos normativos breves (recetas y reglamentos) con apoyo del docente.',
      'Identifica las partes de una receta (título, ingredientes, preparación) y de un reglamento (título, reglas numeradas).',
      'Propone y representa reglas claras para la convivencia del aula.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas: ¿qué pasaría si no hubiera reglas en el juego?'],
      formativa: ['Rompecabezas de receta y clasificación de acciones permitidas/prohibidas'],
      sumativa: ['Cartel en equipo: "Nuestro reglamento del aula" ilustrado y numerado'],
    },
    ejesTransversalesSugeridos: ['Educación en valores', 'Derechos humanos'],
    recursosSugeridos: [
      'Recetas infantiles ilustradas en cartulina',
      'Tarjetas de normas del salón y del parque',
      'Pliegos de papel manila y marcadores',
    ],
    semanaSugerida: {
      inicio: 'Lectura comparativa de una receta sencilla y un reglamento de parque infantil.',
      desarrollo: 'Armado en equipos de rompecabezas textual identificando título, pasos y normas numeradas.',
      cierre: 'Construcción y firma colectiva del cartel del reglamento del aula.',
      evidencia: 'Cartel del reglamento del aula con estructura normativa clara.',
      criterio: 'Reconoce la estructura y propósito de textos normativos y redacta normas pertinentes.',
      instrumento: 'Escala estimativa de producto grupal',
    },
  },
  {
    id: 'esp-t2-03',
    codigo: 'ESP-1-T2-03',
    asignaturaId: 'espanol',
    trimestre: 2,
    area: 'Estructura de la Lengua',
    objetivo:
      'Utilizar correctamente el sustantivo, el artículo definido (el, la) con apoyo visual y el verbo como expresión de acción (pasado, presente y futuro) en la construcción de oraciones simples orales y escritas.',
    competencias: ['Comunicativa', 'Aprender a aprender'],
    dfa: [
      'Clasifica sustantivos que nombran personas, animales, objetos y lugares.',
      'Aplica el artículo definido (el, la) en concordancia con el sustantivo con apoyo visual.',
      'Reconoce verbos como acciones y los usa en pasado (ayer), presente (hoy) y futuro (mañana).',
    ],
    contenidos: {
      conceptual:
        'El sustantivo: personas, animales, objetos y lugares, sinónimos de sustantivos; El artículo: acompañante del sustantivo, artículos definidos el y la (oral y escrito), relación simple artículo y sustantivo con apoyo visual; El verbo: concepto (acción), pasado (ayer), presente (hoy) y futuro (mañana)',
      procedimental:
        'Identificación y clasificación de sustantivos en sopas de letras, lecturas y escritura colaborativa de sinónimos; Pareo visual entre artículos definidos (el, la) y sustantivos ilustrados; Juegos de mímica, "La pelota preguntona", "Memoria" y escucha de audiotexto para identificar verbos; Producción de oraciones simples que integren artículo, sustantivo y verbo en ayer, hoy y mañana',
      actitudinal:
        'Interés y valoración por el uso correcto de las categorías gramaticales básicas en la comunicación oral y escrita',
    },
    indicadores: [
      'Identifica y clasifica sustantivos de personas, animales, objetos y lugares y emplea sinónimos en expresiones sencillas.',
      'Relaciona y utiliza correctamente los artículos definidos "el" y "la" con sustantivos mediante apoyo visual.',
      'Identifica verbos de acción en textos y audiotextos y redacta oraciones situando acciones en ayer, hoy y mañana.',
    ],
    evaluacion: {
      diagnostica: ['Juego oral "La pelota preguntona" para nombrar objetos y acciones cotidianas'],
      formativa: ['Tabla visual el/la, mímica de acciones, memoria de verbos y lista colectiva desde audiotexto'],
      sumativa: ['Cuadernillo práctico: clasificación de sustantivos, concordancia el/la y 3 oraciones (ayer/hoy/mañana)'],
    },
    ejesTransversalesSugeridos: ['Educación en valores'],
    recursosSugeridos: [
      'Tarjetas ilustradas de sustantivos y artículos (el, la)',
      'Sopa de letras impresa y audiotexto breve',
      'Tarjetas de verbos con pictogramas de ayer, hoy y mañana',
    ],
    semanaSugerida: {
      inicio: 'Mímica grupal de acciones cotidianas y clasificación de nombres en la pizarra (persona, animal, objeto, lugar).',
      desarrollo: 'Pareo visual de artículos "el" / "la" con sustantivos y armado de oraciones en pasado, presente y futuro.',
      cierre: 'Exposición breve leyendo una oración ilustrada con artículo, sustantivo y verbo señalados con colores.',
      evidencia: 'Producción escrita de 3 oraciones con código de color (artículo, sustantivo, verbo).',
      criterio: 'Aplica concordancia el/la + sustantivo y distingue acciones de ayer, hoy y mañana.',
      instrumento: 'Lista de cotejo gramatical',
    },
  },
  {
    id: 'esp-t3-01',
    codigo: 'ESP-1-T3-01',
    asignaturaId: 'espanol',
    trimestre: 3,
    area: 'Comunicación Oral y Escrita',
    objetivo:
      'Leer y redactar palabras y oraciones con sílabas complejas (CCV) y dígrafos (rr, ll, ch, qu), aplicando el uso de la mayúscula, signos de puntuación (punto y seguido, punto final, coma en enumeración) y nociones básicas de acentuación.',
    competencias: ['Comunicativa', 'Aprender a aprender'],
    dfa: [
      'Decodifica y escribe palabras con sílabas CV, VC, CVC, CCV y dígrafos rr, ll, ch, qu.',
      'Aplica mayúscula inicial, en nombres propios y después de punto, junto con punto y coma en enumeración.',
      'Reconoce la sílaba tónica, átona y la tilde en palabras conocidas.',
    ],
    contenidos: {
      conceptual:
        'Sílabas complejas y dígrafos: CCV (bre, blo, pri, pli, dre, fre, flo, gru, glo, cle, cro), dígrafos (rr, ll, ch, qu), consolidación CV, VC y CVC; La mayúscula: al inicio de la oración, nombres propios (personas, lugares y mascotas), después de punto; Los signos de puntuación: punto y seguido, punto final, la coma en enumeración; La acentuación: concepto (mayor fuerza de voz), acento ortográfico o tilde, sílaba tónica y sílabas átonas',
      procedimental:
        'Formación de palabras y oraciones con sílabas complejas y dígrafos en imprenta y cursiva; Juego "Detectives de mayúsculas" y armado de oraciones con tiras de signos de puntuación; Redacción de listas y enumeraciones usando comas; Pronunciación enfática y subrayado de la sílaba tónica, encerrado de sílabas átonas y uso de tilde en palabras frecuentes; Participación en el proyecto interdisciplinario "La tienda de mi clase"',
      actitudinal:
        'Esmero por la ortografía convencional, la claridad en los textos escritos y la disposición para autocorregir sus producciones',
    },
    indicadores: [
      'Forma y lee palabras con sílabas directas, inversas, mixtas, complejas (CCV) y dígrafos rr, ll, ch, qu.',
      'Emplea correctamente la mayúscula al inicio, en nombres propios (personas, lugares, mascotas) y después de punto.',
      'Utiliza punto y seguido, punto final y coma para separar elementos de una enumeración.',
      'Explica qué es el acento (mayor fuerza de voz) y distingue oral y por escrito la sílaba tónica, las sílabas átonas y la tilde.',
    ],
    evaluacion: {
      diagnostica: ['Revisión de oraciones breves para detectar mayúsculas y puntos conocidos'],
      formativa: ['Detectives de mayúsculas, rompecabezas de punto/coma y clasificación tónica/átona con palmadas'],
      sumativa: ['Producción de párrafo breve (3 oraciones) en el proyecto interdisciplinario "La tienda de mi clase" con CCV/dígrafos, mayúsculas, punto, coma y tilde'],
    },
    ejesTransversalesSugeridos: ['Educación en valores', 'Emprendimiento'],
    recursosSugeridos: [
      'Tiras de papel con palabras, puntos y comas',
      'Láminas de frutas, animales y útiles para enumeraciones',
      'Tarjetas de palabras con sílaba tónica destacada',
    ],
    semanaSugerida: {
      inicio: 'Dinámica "Detectives de mayúsculas" y palmada fuerte en la sílaba tónica de palabras rimadas.',
      desarrollo: 'Práctica de sílabas CCV y dígrafos (rr, ll, ch, qu), uso de la coma en enumeración y armado de oraciones con punto y seguido/final.',
      cierre: 'Autocorrección en parejas de un texto breve de 3 oraciones sobre "La tienda de mi clase".',
      evidencia: 'Texto breve autocorregido con uso observable de mayúsculas, punto, coma en enumeración y tilde.',
      criterio: 'Aplica consistentemente reglas de mayúscula, puntuación básica, dígrafos y reconocimiento tónico.',
      instrumento: 'Rúbrica de redacción inicial',
    },
  },
  {
    id: 'esp-t3-02',
    codigo: 'ESP-1-T3-02',
    asignaturaId: 'espanol',
    trimestre: 3,
    area: 'Apreciación y Creación Literaria',
    objetivo:
      'Fomentar la apreciación y creación literaria mediante la participación en textos lúdicos, la lectura y creación de cuentos, poemas sencillos y dramatizaciones escolares para expresar emociones y fortalecer la identidad cultural.',
    competencias: ['Comunicativa', 'Cultural y artística', 'Socioemocional'],
    dfa: [
      'Identifica las características de textos lúdicos, cuentos, poemas y dramatizaciones.',
      'Crea y representa historias breves destacando personajes, acciones, lugar y emociones.',
    ],
    contenidos: {
      conceptual:
        'Textos lúdicos: características, juegos y rondas, cantos, chistes, trabalenguas, adivinanzas y colmos; El cuento: concepto, personajes principales y secundarios, acciones y lugar; Textos poéticos: concepto, rima y ritmo, sonidos y palabras que expresan emociones; La dramatización: concepto y características, actores, público, vestuario y argumento',
      procedimental:
        'Participación en juegos, rondas, cantos, chistes, trabalenguas, adivinanzas y colmos; Identificación de personajes principales y secundarios, acciones y lugar respondiendo preguntas explícitas, inferenciales y críticas; Creación de cuentos cortos con secuencias de imágenes (proyecto "El Libro de Cuentos Ilustrados"); Recitación y lectura coral de poemas alusivos a efemérides patrias expresando emociones y ritmo; Representación de dramatizaciones en el proyecto interdisciplinario "Festival de Creación de Cuentos (FESTICREC)"',
      actitudinal:
        'Valoración de la colaboración, el juego respetuoso, la sensibilidad poética y el cuidado del vestuario y materiales escénicos',
    },
    indicadores: [
      'Identifica y participa con entusiasmo en textos lúdicos (rondas, cantos, chistes, trabalenguas, adivinanzas y colmos).',
      'Distingue personajes principales y secundarios, acciones y lugar en cuentos, responde preguntas explícitas, inferenciales y críticas y crea historias cortas.',
      'Reconoce la rima y el ritmo al recitar poemas y participa en lectura coral en efemérides patrias transmitiendo emociones.',
      'Identifica los elementos de la dramatización (actores, público, vestuario, argumento) y participa en representaciones.',
    ],
    evaluacion: {
      diagnostica: ['Ronda y conversatorio sobre cuentos, poemas o adivinanzas favoritas de la familia'],
      formativa: ['Festival de trabalenguas, adivinanzas y colmos, y lectura coral de versos con emociones'],
      sumativa: ['Proyectos "El Libro de Cuentos Ilustrados" y "Festival de Creación de Cuentos (FESTICREC)" con dramatización grupal'],
    },
    ejesTransversalesSugeridos: ['Educación en valores', 'Educación ambiental'],
    recursosSugeridos: [
      'Antología de cuentos, poemas, adivinanzas y trabalenguas infantiles',
      'Secuencias de imágenes para crear cuentos',
      'Accesorios y vestuario reciclado para dramatización',
    ],
    semanaSugerida: {
      inicio: 'Recital lúdico de adivinanzas, trabalenguas y lectura de un poema breve con rima.',
      desarrollo: 'Identificación de personajes, acciones y lugar en un cuento y ensayo de dramatización por equipos.',
      cierre: 'Presentación del festival de cuentos ilustrados y dramatizaciones ante el grupo.',
      evidencia: 'Cuento corto ilustrado y representación dramática con roles definidos.',
      criterio: 'Integra elementos del cuento y del teatro, expresa emociones y participa colaborativamente.',
      instrumento: 'Rúbrica de apreciación y creación literaria',
    },
  },

  // =========================================================================
  // MATEMÁTICA — 1.º GRADO (7 sesiones/sem · 5 áreas oficiales 2026)
  // =========================================================================
  {
    id: 'mat-t1-01',
    codigo: 'MAT-1-T1-01',
    asignaturaId: 'matematica',
    trimestre: 1,
    area: 'Aritmética',
    objetivo:
      'Establecer la representatividad, orden y valor posicional (unidad y decena) de los números naturales hasta 100 mediante material concreto, semirrecta numérica y símbolos >, < e = en situaciones cotidianas.',
    competencias: ['Pensamiento lógico-matemático', 'Aprender a aprender'],
    dfa: [
      'Relaciona cantidad, numeral y palabra de los números naturales hasta 100.',
      'Realiza conteos progresivos y regresivos de 1 en 1 y de 10 en 10 en la semirrecta numérica.',
      'Compara números menores de 100 usando >, < e = y descompone en decenas y unidades.',
    ],
    contenidos: {
      conceptual:
        'El conjunto de números naturales hasta 100: en cantidad, en número (numeral y palabra), conteo progresivo y regresivo en la semirrecta numérica (1 en 1 y 10 en 10); Relación de orden (<100): símbolos >, < e =; Valor relativo o posicional (<100): la unidad y la decena',
      procedimental:
        'Conteo y asociación concreto-pictórico-simbólico (CPA) hasta 10 y hasta 100 con agrupaciones de 10 en 10; Modelado en caja mágica con harina, plastilina o limpiapipas; Desplazamiento en semirrecta numérica en el piso (1 en 1 y 10 en 10); Comparación con tapitas y Mercado matemático (>, <, =); Composición y descomposición con bloques base diez',
      actitudinal:
        'Curiosidad por el uso cotidiano de los números, respeto por los turnos al comparar y entusiasmo al manipular material base diez',
    },
    indicadores: [
      'Cuenta y representa cantidades hasta 100 relacionando objeto, pictograma, numeral y palabra.',
      'Ubica números y realiza conteos progresivos y regresivos de 1 en 1 y de 10 en 10 en la semirrecta numérica.',
      'Utiliza correctamente los símbolos >, < e = para comparar números menores de 100.',
      'Identifica, compone y descompone unidades y decenas en números menores de 100 con bloques base diez.',
    ],
    evaluacion: {
      diagnostica: ['Conteo oral y correspondencia uno a uno con objetos del aula'],
      formativa: ['Caja mágica con harina/limpiapipas, Mercado matemático (>, <, =) y saltos en la semirrecta numérica'],
      sumativa: ['Taller práctico CPA: representación, orden y tabla de decenas/unidades hasta 99'],
    },
    ejesTransversalesSugeridos: ['Emprendimiento'],
    recursosSugeridos: [
      'Tapitas, palitos, frijoles, ligas y caja mágica con harina y limpiapipas',
      'Bloques base diez y tarjetas de símbolos >, <, =',
      'Cinta adhesiva para semirrecta numérica en el piso',
    ],
    semanaSugerida: {
      inicio: 'Conteo colectivo en la semirrecta numérica del piso (de 1 en 1 y de 10 en 10).',
      desarrollo: 'Agrupaciones de 10 en 10 con material concreto, comparación con tarjetas >, <, = y descomposición en tabla D/U.',
      cierre: 'Explicación oral de un número formado con bloques (ej. 42 = 4 decenas y 2 unidades).',
      evidencia: 'Ficha CPA de representación, comparación y valor posicional hasta 99.',
      criterio: 'Asocia cantidad-símbolo, ordena con >, <, = y distingue correctamente decenas y unidades.',
      instrumento: 'Lista de cotejo aritmética',
    },
  },
  {
    id: 'mat-t1-02',
    codigo: 'MAT-1-T1-02',
    asignaturaId: 'matematica',
    trimestre: 1,
    area: 'Aritmética',
    objetivo:
      'Identificar y utilizar los números ordinales hasta 10.º para describir posiciones en filas, secuencias, juegos y rutinas diarias escolares.',
    competencias: ['Pensamiento lógico-matemático', 'Social y ciudadana'],
    dfa: [
      'Lee, escribe y aplica números ordinales del 1.º al 10.º en situaciones cotidianas.',
    ],
    contenidos: {
      conceptual:
        'Números ordinales hasta 10.º: lectura y escritura (primero a décimo), posición en filas, secuencias y carreras cortas',
      procedimental:
        'Lectura y escritura de números ordinales en secuencias organizadas; Ubicación corporal en columnas y ordenamiento de útiles escolares según consignas ordinales; Juego de carrera corta identificando la posición de llegada hasta el décimo lugar',
      actitudinal:
        'Atención a la posición de objetos y personas y participación respetuosa en rutinas de orden',
    },
    indicadores: [
      'Posiciona su cuerpo y objetos del aula siguiendo instrucciones ordinales del 1.º al 10.º.',
      'Lee y escribe correctamente los números ordinales hasta 10.º en rutinas escolares y juegos.',
    ],
    evaluacion: {
      diagnostica: ['Preguntas orales sobre quién está primero y quién último en la fila'],
      formativa: ['Carrera lúdica en el patio y ubicación de 10 útiles según orden dictado'],
      sumativa: ['Ficha ilustrada de secuencia ordinal hasta el 10.º lugar'],
    },
    ejesTransversalesSugeridos: ['Educación en valores'],
    recursosSugeridos: [
      'Tarjetas ordinales del 1.º al 10.º',
      'Objetos escolares variados para seriación',
      'Conos o cinta para meta en el patio',
    ],
    semanaSugerida: {
      inicio: 'Juego de formación en fila usando tarjetas grandes del 1.º al 10.º.',
      desarrollo: 'Mini carrera en el patio y ubicación de 10 objetos escolares según consignas ordinales.',
      cierre: 'Resolución y revisión de ficha pictórica uniendo cada objeto con su lugar del 1.º al 10.º.',
      evidencia: 'Actividad gráfica ordinal completa del 1.º al 10.º.',
      criterio: 'Reconoce, lee y escribe correctamente el orden hasta 10.º sin confundir cantidad con posición.',
      instrumento: 'Escala estimativa de desempeño',
    },
  },
  {
    id: 'mat-t1-03',
    codigo: 'MAT-1-T1-03',
    asignaturaId: 'matematica',
    trimestre: 1,
    area: 'Álgebra',
    objetivo:
      'Construir y continuar patrones repetitivos de secuencias de figuras, colores, objetos y sonidos en contextos lúdicos y reales para desarrollar habilidades iniciales de predicción y razonamiento algebraico.',
    competencias: ['Pensamiento lógico-matemático', 'Aprender a aprender'],
    dfa: [
      'Identifica regularidades en secuencias y anticipa el elemento siguiente.',
      'Crea patrones propios usando objetos concretos, dibujos o sonidos.',
    ],
    contenidos: {
      conceptual:
        'Patrones de secuencias: de figuras, colores, objetos y sonidos, regularidad y anticipación del elemento siguiente',
      procedimental:
        'Reconocimiento y continuación de patrones repetitivos (AB, AAB, ABB, ABC) con palitos de colores, bloques y palmadas o sonidos; Creación de secuencias propias para retar a los compañeros a descubrir la regla',
      actitudinal:
        'Interés y disfrute por descubrir y organizar secuencias regulares en su entorno',
    },
    indicadores: [
      'Reconoce patrones repetitivos en secuencias de sonidos, colores, figuras u objetos y anticipa el elemento siguiente.',
      'Construye secuencias propias siguiendo una regla de repetición clara.',
    ],
    evaluacion: {
      diagnostica: ['Palmada-silencio-palmada para explorar ritmo y repetición'],
      formativa: ['Completado de collares de cuentas y secuencias con paletas de colores'],
      sumativa: ['Ficha y creación manipulativa de un patrón original explicando la regla'],
    },
    ejesTransversalesSugeridos: ['Educación en valores'],
    recursosSugeridos: [
      'Bloques lógicos, cuentas y palitos de colores',
      'Instrumentos de percusión menor o palmadas',
      'Tiras de papel para dibujar patrones',
    ],
    semanaSugerida: {
      inicio: 'Juego rítmico corporal (palmada-suave-palmada-suave) para descubrir lo que se repite.',
      desarrollo: 'Armado y extensión de patrones con objetos concretos y reto entre parejas.',
      cierre: 'Diseño gráfico de un patrón propio y explicación oral del elemento que sigue.',
      evidencia: 'Tira de secuencia creativa correctamente repetida.',
      criterio: 'Identifica la unidad de repetición y continúa o crea secuencias sin errores.',
      instrumento: 'Lista de cotejo de patrones',
    },
  },
  {
    id: 'mat-t2-01',
    codigo: 'MAT-1-T2-01',
    asignaturaId: 'matematica',
    trimestre: 2,
    area: 'Aritmética',
    objetivo:
      'Aplicar estrategias concretas, pictóricas y simbólicas (enfoque CPA) para resolver adiciones y sustracciones con totales y números menores de 100 en situaciones cotidianas escolares y familiares.',
    competencias: ['Pensamiento lógico-matemático', 'Emprendimiento'],
    dfa: [
      'Comprende la adición como unión/agrupación y la sustracción como disminución/diferencia.',
      'Resuelve sumas y restas con totales y números menores de 100 en problemas del entorno.',
    ],
    contenidos: {
      conceptual:
        'Operaciones básicas (<100): algoritmo de la suma (unión o agrupación, propiedades básicas de la adición), algoritmo de la resta (quitar, comparar y disminuir), signos + y −',
      procedimental:
        'Resolución de adiciones y sustracciones siguiendo el enfoque CPA (concreto con tapitas y bloques, pictórico con dibujos y simbólico en algoritmo vertical); Ejercicios concretos de quitar, comparar y disminuir; Situaciones simuladas de "La tiendita escolar" y tablero numérico del 0 al 100',
      actitudinal:
        'Cooperación al resolver problemas con compañeros y perseverancia para comprobar resultados',
    },
    indicadores: [
      'Reconoce la suma como unión (aplicando propiedades básicas de la adición) y la resta como quitar, comparar o disminuir, distinguiendo + y −.',
      'Resuelve adiciones con totales menores de 100 en situaciones escolares y familiares.',
      'Resuelve sustracciones con números menores de 100 usando material concreto y representación numérica.',
    ],
    evaluacion: {
      diagnostica: ['Cálculo mental manipulativo con agrupaciones hasta 10'],
      formativa: ['Juego "La tiendita escolar" (sumar) y tablero regresivo del 100 al 0 (restar)'],
      sumativa: ['Resolución de 6 problemas cotidianos sencillos (< 100) con dibujo y operación'],
    },
    ejesTransversalesSugeridos: ['Emprendimiento'],
    recursosSugeridos: [
      'Bloques base diez y tapitas contadoras',
      'Tablero de números del 0 al 100',
      'Productos simulados y etiquetas de precios exactos',
    ],
    semanaSugerida: {
      inicio: 'Planteamiento de una compra sencilla para diferenciar cuándo juntamos (+) y cuándo quitamos (−).',
      desarrollo: 'Práctica CPA de sumas y restas menores de 100 en parejas y en el juego de la tiendita.',
      cierre: 'Socialización de estrategias usadas para resolver un problema del mercado escolar.',
      evidencia: 'Taller resuelto de adiciones y sustracciones contextualizadas (< 100).',
      criterio: 'Elige la operación adecuada (+ o −), ejecuta el procedimiento y obtiene totales/diferencias exactos.',
      instrumento: 'Rúbrica de resolución de problemas',
    },
  },
  {
    id: 'mat-t2-02',
    codigo: 'MAT-1-T2-02',
    asignaturaId: 'matematica',
    trimestre: 2,
    area: 'Geometría',
    objetivo:
      'Clasificar líneas según su forma y posición, y distinguir figuras geométricas bidimensionales o planas (triángulo, cuadrado, rectángulo y círculo) presentes en el entorno cercano.',
    competencias: ['Pensamiento lógico-matemático', 'Cultural y artística'],
    dfa: [
      'Diferencia líneas rectas, curvas, quebradas, mixtas, abiertas y cerradas, y su posición.',
      'Identifica y representa triángulos, cuadrados, rectángulos y círculos en el aula.',
    ],
    contenidos: {
      conceptual:
        'Las líneas según su forma: rectas, curvas, quebradas, mixtas, abiertas o cerradas; Líneas rectas según su posición: verticales, horizontales e inclinadas; Figuras bidimensionales o planas: triángulo, cuadrado, rectángulo y círculo',
      procedimental:
        'Manipulación de cuerdas, lana y palitos para formar tipos de líneas sobre el piso o mesa; Búsqueda y clasificación de objetos del aula con forma de figuras 2D; Construcción de figuras planas con limpiapipas o palitos describiendo lados y curvas',
      actitudinal:
        'Atención a las indicaciones de trazado, trabajo colaborativo y valoración del orden al representar formas',
    },
    indicadores: [
      'Clasifica y representa líneas rectas, curvas, quebradas, mixtas, abiertas/cerradas, verticales, horizontales e inclinadas.',
      'Reconoce y dibuja triángulos, cuadrados, rectángulos y círculos en objetos del entorno escolar.',
    ],
    evaluacion: {
      diagnostica: ['Exploración visual: señalar líneas y formas en ventanas, pizarra y reloj'],
      formativa: ['Modelado de líneas con cuerdas/lana y caza de figuras planas en el salón'],
      sumativa: ['Collage geométrico identificando tipos de líneas y las 4 figuras planas'],
    },
    ejesTransversalesSugeridos: ['Educación ambiental'],
    recursosSugeridos: [
      'Cuerdas, estambre/lana y palitos de paleta',
      'Limpiapipas y figuras geométricas recortadas',
      'Cartulinas de colores',
    ],
    semanaSugerida: {
      inicio: 'Caminata exploratoria por el salón identificando líneas rectas, curvas y figuras planas.',
      desarrollo: 'Construcción de líneas (vertical, horizontal, inclinada) con lana y figuras 2D con limpiapipas.',
      cierre: 'Exposición breve explicando cuántos lados rectos o curvas tiene cada figura construida.',
      evidencia: 'Muestrario táctil de líneas y figuras bidimensionales etiquetadas.',
      criterio: 'Clasifica correctamente forma/posición de líneas y atributos de las 4 figuras 2D.',
      instrumento: 'Lista de cotejo geométrica',
    },
  },
  {
    id: 'mat-t2-03',
    codigo: 'MAT-1-T2-03',
    asignaturaId: 'matematica',
    trimestre: 2,
    area: 'Geometría',
    objetivo:
      'Explorar, construir y diferenciar cuerpos geométricos tridimensionales (cilindro, cono, esfera y cubo) mediante material concreto, estableciendo diferencias básicas frente a las figuras planas.',
    competencias: ['Pensamiento lógico-matemático', 'Aprender a aprender'],
    dfa: [
      'Reconoce cilindro, cono, esfera y cubo en objetos reales y modelos manipulativos.',
      'Explica diferencias básicas entre una figura plana (2D) y un cuerpo geométrico (3D).',
    ],
    contenidos: {
      conceptual:
        'Formas tridimensionales o cuerpos geométricos: cilindro, cono, esfera y cubo, representación de cuerpos geométricos, diferencias con figuras planas',
      procedimental:
        'Agrupación de tarjetas de figuras planas (2D) y objetos tangibles tridimensionales (3D); Construcción manual de cuerpos geométricos con plastilina, cartulina reciclada o palillos; Identificación de la posición de líneas en objetos y estructuras del aula',
      actitudinal:
        'Curiosidad por descubrir cuerpos geométricos en el entorno y respeto por los materiales de trabajo',
    },
    indicadores: [
      'Clasifica elementos según sean figuras planas (2D) o cuerpos tridimensionales (3D: cilindro, cono, esfera, cubo).',
      'Representa y describe cuerpos geométricos usando material concreto o dibujos sencillos.',
    ],
    evaluacion: {
      diagnostica: ['Juego táctil "La caja misteriosa": describir si un objeto rueda o tiene caras planas'],
      formativa: ['Clasificación de envases reciclados (lata=cilindro, dado=cubo, bola=esfera, gorro=cono)'],
      sumativa: ['Maqueta grupal de cuerpos 3D explicando su diferencia con las figuras 2D'],
    },
    ejesTransversalesSugeridos: ['Educación ambiental'],
    recursosSugeridos: [
      'Envases reciclados (cajas, latas, conos de papel, pelotas)',
      'Plastilina y palillos sin punta',
      'Tarjetas comparativas 2D vs. 3D',
    ],
    semanaSugerida: {
      inicio: 'Caja misteriosa para palpar objetos y predecir si ruedan o se apilan.',
      desarrollo: 'Clasificación de objetos del entorno en cilindro, cono, esfera y cubo; modelado con plastilina.',
      cierre: 'Comparación oral mostrando una tarjeta 2D junto a un cuerpo 3D y explicando su diferencia.',
      evidencia: 'Colección/maqueta de 4 cuerpos geométricos correctamente nombrados.',
      criterio: 'Identifica cilindro, cono, esfera y cubo y los distingue de figuras planas.',
      instrumento: 'Escala estimativa de geometría 3D',
    },
  },
  {
    id: 'mat-t3-01',
    codigo: 'MAT-1-T3-01',
    asignaturaId: 'matematica',
    trimestre: 3,
    area: 'Sistema de Medidas',
    objetivo:
      'Establecer nociones básicas de secuencia temporal diaria, reconocer el balboa y dólar (B/.) con sus monedas y equivalencias simples, y comparar longitudes usando unidades no convencionales en situaciones de la vida diaria.',
    competencias: ['Pensamiento lógico-matemático', 'Emprendimiento'],
    dfa: [
      'Ordena actividades y eventos diarios siguiendo una secuencia temporal coherente.',
      'Reconoce monedas y billetes panameños (B/.) y forma equivalencias simples.',
      'Compara longitudes usando unidades no convencionales (más largo que, más corto que, igual que).',
    ],
    contenidos: {
      conceptual:
        'El tiempo: secuencia del tiempo, actividades y eventos que suceden en el día; La unidad monetaria: el balboa y el dólar, sus denominaciones y el símbolo B/., monedas y equivalencias (5 de B/.0.01 = B/.0.05), combinaciones de 25¢ (2 de B/.0.10 y 1 de B/.0.05); Medidas de longitud no convencionales: más largo que, más corto que, igual que',
      procedimental:
        'Ordenamiento de tarjetas con rutinas diarias y reloj grande en cartulina narrando "primero me levanto, después..."; Identificación y juego de compra-venta con réplicas de monedas y billetes formando equivalencias simples; Medición y comparación de mesas, cuadernos y lápices con palmas, pasos, bloques, lápices o cinta',
      actitudinal:
        'Valoración del buen uso del tiempo, responsabilidad en el manejo simbólico del dinero y colaboración en actividades prácticas de medición',
    },
    indicadores: [
      'Organiza y explica oralmente la secuencia diaria de actividades y eventos cotidianos.',
      'Identifica monedas y billetes panameños (símbolo B/.) y representa equivalencias simples entre monedas.',
      'Compara y clasifica longitudes usando unidades no convencionales (más largo que, más corto que, igual que).',
    ],
    evaluacion: {
      diagnostica: ['Conversación sobre qué hacen primero al despertar y qué monedas conocen'],
      formativa: ['Juego de compras con monedas de papel y medición del aula con lápices y palmas'],
      sumativa: ['Circuito de 3 estaciones: ordenar día típico, pagar con equivalencia en B/. y comparar 3 longitudes'],
    },
    ejesTransversalesSugeridos: ['Emprendimiento', 'Educación en valores'],
    recursosSugeridos: [
      'Tarjetas ilustradas de rutina diaria',
      'Réplicas de monedas y billetes de B/.0.01, B/.0.05, B/.0.10, B/.0.25, B/.0.50 y B/.1.00',
      'Palmas, bloques encajables, lápices y cintas de papel',
    ],
    semanaSugerida: {
      inicio: 'Ordenamiento en grupo de tarjetas de un día escolar (primero me levanto, después...).',
      desarrollo: 'Simulación de compras formando equivalencias con monedas B/. y comparación de longitudes con lápices y bloques.',
      cierre: 'Puesta en común indicando qué objeto es más largo que, más corto que o igual que otro.',
      evidencia: 'Registro ilustrado de secuencia diaria, equivalencias monetarias y tabla de comparación de longitudes.',
      criterio: 'Secuencia eventos diarios, arma equivalencias en B/. y compara longitudes con unidades no convencionales.',
      instrumento: 'Lista de cotejo de medidas',
    },
  },
  {
    id: 'mat-t3-02',
    codigo: 'MAT-1-T3-02',
    asignaturaId: 'matematica',
    trimestre: 3,
    area: 'Estadística y Probabilidad',
    objetivo:
      'Recolectar datos sencillos mediante preguntas, organizarlos en tablas pictográficas e interpretar imágenes y pictogramas para comunicar información relevante sobre el entorno escolar y familiar.',
    competencias: ['Pensamiento lógico-matemático', 'Tratamiento de la información y competencia digital'],
    dfa: [
      'Recolecta datos de preferencias del grupo mediante preguntas simples.',
      'Organiza e interpreta pictogramas identificando cuál tiene más, menos o igual cantidad.',
    ],
    contenidos: {
      conceptual:
        'Introducción a la estadística: datos por medio de imágenes, pictogramas y tablas pictográficas',
      procedimental:
        'Formulación de preguntas sencillas de encuesta (fruta o color favorito); Registro de respuestas con dibujos o pegatinas en una tabla pictográfica; Interpretación comparativa (más, menos, igual) y comunicación oral de conclusiones',
      actitudinal:
        'Interés por explorar datos de su entorno, participación activa en encuestas grupales y escucha atenta a las ideas de los compañeros',
    },
    indicadores: [
      'Observa pictogramas sencillos e identifica qué categoría tiene más, menos o cantidades iguales.',
      'Registra datos recolectados en tablas pictográficas con apoyo docente.',
      'Comunica conclusiones simples a partir de imágenes o dibujos estadísticos.',
    ],
    evaluacion: {
      diagnostica: ['Conteo visual con tarjetas de la fruta preferida del día'],
      formativa: ['Encuesta grupal de color favorito con pegatinas en el tablero'],
      sumativa: ['Mini proyecto de pictograma: encuestar 5 compañeros, construir tabla y explicar el resultado'],
    },
    ejesTransversalesSugeridos: ['Emprendimiento'],
    recursosSugeridos: [
      'Pegatinas o dibujos recortados (frutas, colores, mascotas)',
      'Papelógrafo cuadriculado para pictogramas',
      'Fichas de encuesta visual',
    ],
    semanaSugerida: {
      inicio: 'Lectura guiada de un pictograma de frutas favoritas identificando la mayor y menor cantidad.',
      desarrollo: 'Encuesta rápida sobre color o mascota favorita y llenado colectivo de la tabla pictográfica.',
      cierre: 'Comunicación oral de los resultados comparando cuántos votos más o menos obtuvo cada opción.',
      evidencia: 'Tabla pictográfica terminada con conclusión oral o dibujada.',
      criterio: 'Representa 1 voto por imagen correctamente e interpreta cuál opción tiene más, menos o igual.',
      instrumento: 'Rúbrica de pictograma sencillo',
    },
  },
];
