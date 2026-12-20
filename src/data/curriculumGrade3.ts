import { ObjetivoCurricular } from '../types/meduca';

export const CURRICULUM_GRADE_3: ObjetivoCurricular[] = [
  // =========================================================================
  // ESPAÑOL — 3.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g3-esp-t1-01',
    codigo: 'ESP-3-T1-01',
    grado: 3,
    asignaturaId: 'espanol',
    trimestre: 1,
    area: 'Comunicación Oral y Escrita',
    objetivo:
      'Analiza el proceso comunicativo y sus elementos (emisor, mensaje, receptor, canal, código, contexto y retroalimentación), así como la comunicación mixta (anuncios y cómicas), para expresarse con claridad en intercambios cotidianos.',
    competencias: ['Comunicativa', 'Social y Ciudadana'],
    dfa: [
      'Identifica los elementos del esquema de la comunicación en diálogos orales y escritos.',
      'Interpreta mensajes de textos mixtos que combinan texto e imagen como anuncios y cómicas.',
    ],
    contenidos: {
      conceptual:
        'La comunicación y su esquema (emisor, mensaje, receptor, canal, código, contexto y retroalimentación). Comunicación mixta: anuncios y cómicas. Descripción objetiva y subjetiva.',
      procedimental:
        'Reconocimiento de los elementos comunicativos en situaciones del aula; lectura y producción de cómicas y anuncios breves; redacción de descripciones objetivas y subjetivas.',
      actitudinal:
        'Respeto por los turnos de palabra, escucha activa y valoración de la claridad en la comunicación.',
    },
    indicadores: [
      'Distingue emisor, receptor, mensaje, canal, código, contexto y retroalimentación en una conversación.',
      'Explica la intención comunicativa de anuncios y cómicas integrando imagen y texto.',
      'Diferencia rasgos objetivos y subjetivos al describir personas, objetos o lugares de su distrito.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas: ¿Cómo nos comunicamos en casa, la escuela y el distrito?'],
      formativa: ['Taller en parejas para etiquetar el esquema de comunicación en una cómica escolar.'],
      sumativa: ['Elaboración de un afiche o cómica breve con mensaje claro y elementos identificados.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Población y Convivencia Pacífica',
      'Educación en Valores y Derechos Humanos',
    ],
    recursosSugeridos: ['Cómicas impresas', 'Afiches comunitarios', 'Láminas del esquema comunicativo'],
    semanaSugerida: {
      inicio: 'Dinámica "Teléfono descompuesto" para observar cómo funciona el mensaje y la retroalimentación.',
      desarrollo: 'Análisis guiado de un anuncio local y creación de una cómica de tres viñetas en equipo.',
      cierre: 'Puesta en común explicando los elementos de la comunicación presentes en cada producción.',
      evidencia: 'Cómica de tres viñetas y ficha del esquema comunicativo completada.',
      criterio: 'Identifica correctamente los elementos comunicativos y combina imagen y texto con coherencia.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g3-esp-t1-02',
    codigo: 'ESP-3-T1-02',
    grado: 3,
    asignaturaId: 'espanol',
    trimestre: 1,
    area: 'Comunicación Oral y Escrita',
    objetivo:
      'Aplica el orden alfabético, la división silábica, el uso de mayúsculas y el acento prosódico y ortográfico en la escritura de palabras y párrafos breves para mejorar su corrección ortográfica.',
    competencias: ['Comunicativa', 'Aprender a Aprender'],
    dfa: [
      'Ordena palabras alfabéticamente y las clasifica según el número de sílabas y la sílaba tónica.',
      'Aplica correctamente las mayúsculas y signos de puntuación básicos en párrafos cortos.',
    ],
    contenidos: {
      conceptual:
        'Orden alfabético, la sílaba, uso de mayúsculas, signos de puntuación (coma, raya y dos puntos). Acento prosódico y ortográfico. Técnicas orales: conversación, diálogo y debate.',
      procedimental:
        'Clasificación de palabras por orden alfabético y acento; práctica de puntuación en diálogos y enumeraciones; participación en debates breves escolares.',
      actitudinal:
        'Disposición por revisar su ortografía y respeto hacia las opiniones expresadas en el diálogo y debate.',
    },
    indicadores: [
      'Ordena listas de palabras del contexto usando el orden alfabético.',
      'Distingue entre acento prosódico y ortográfico al leer y escribir vocablos frecuentes.',
      'Usa coma, raya y dos puntos en enunciados y diálogos breves.',
    ],
    evaluacion: {
      diagnostica: ['Dictado exploratorio de palabras cotidianas con mayúscula y tilde.'],
      formativa: ['Juego de tarjetas para clasificar sílabas tónicas y organizar un glosario alfabético.'],
      sumativa: ['Redacción de un párrafo con uso correcto de mayúsculas, coma y dos puntos.'],
    },
    ejesTransversalesSugeridos: ['Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Diccionario escolar', 'Tarjetas léxicas', 'Cuaderno de redacción'],
    semanaSugerida: {
      inicio: 'Reto rápido: ordenar alfabéticamente los nombres de cinco corregimientos del distrito.',
      desarrollo: 'Práctica guiada de separación silábica, detección de sílaba tónica y puntuación de diálogos.',
      cierre: 'Mini debate respetuoso sobre el cuidado del patio escolar y revisión colectiva de notas.',
      evidencia: 'Glosario ilustrado de 12 palabras y párrafo corregido.',
      criterio: 'Aplica orden alfabético, mayúsculas, acento ortográfico y puntuación básica con precisión.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g3-esp-t2-01',
    codigo: 'ESP-3-T2-01',
    grado: 3,
    asignaturaId: 'espanol',
    trimestre: 2,
    area: 'Estructura de la Lengua',
    objetivo:
      'Reconoce la función del sustantivo, artículo, adjetivo, pronombre, verbo (pasado, presente y futuro) y las partes de la oración (sujeto y predicado) para construir enunciados coherentes.',
    competencias: ['Comunicativa', 'Pensamiento Lógico-Matemático'],
    dfa: [
      'Establece concordancia entre artículo, sustantivo y adjetivo en sus producciones escritas.',
      'Conjuga verbos cotidianos en pasado, presente y futuro y distingue sujeto y predicado.',
    ],
    contenidos: {
      conceptual:
        'Sustantivo, artículo, adjetivo y concordancia. Pronombre. Verbo y tiempos verbales (pasado, presente y futuro). La oración: sujeto y predicado.',
      procedimental:
        'Identificación y clasificación de categorías gramaticales en textos breves; transformación de oraciones cambiando el tiempo verbal; separación de sujeto y predicado.',
      actitudinal:
        'Interés por escribir con concordancia y claridad para hacerse comprender por los demás.',
    },
    indicadores: [
      'Identifica sustantivos, artículos, adjetivos y pronombres en oraciones sencillas.',
      'Reconoce el verbo y lo clasifica en pasado, presente o futuro.',
      'Separa el sujeto y el predicado en oraciones sobre su vida escolar y familiar.',
    ],
    evaluacion: {
      diagnostica: ['Actividad de emparejar dibujos con artículos y sustantivos concordantes.'],
      formativa: ['Clasificación con colores de sujeto, predicado y verbo en tarjetas de lectura.'],
      sumativa: ['Taller escrito de producción de 6 oraciones con concordancia y tiempos verbales indicados.'],
    },
    ejesTransversalesSugeridos: ['Inclusión y Atención a la Diversidad'],
    recursosSugeridos: ['Tiras gramaticales de colores', 'Textos cortos narrativos', 'Pizarra'],
    semanaSugerida: {
      inicio: 'Lectura de una anécdota escolar destacando acciones de ayer, hoy y mañana.',
      desarrollo: 'Armado de oraciones con tarjetas de sujeto y predicado y revisión de concordancia.',
      cierre: 'Exposición oral de tres oraciones propias señalando el tiempo verbal empleado.',
      evidencia: 'Cuaderno con análisis cromático de oraciones y párrafo breve revisado.',
      criterio: 'Reconoce correctamente concordancia, tiempo verbal, sujeto y predicado.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g3-esp-t2-02',
    codigo: 'ESP-3-T2-02',
    grado: 3,
    asignaturaId: 'espanol',
    trimestre: 2,
    area: 'Comprensión Lectora',
    objetivo:
      'Aplica estrategias de comprensión lectora en los niveles literal, inferencial y crítico, apoyándose en paratextos, diccionario y organizadores gráficos para interpretar textos de diversa tipología.',
    competencias: ['Comunicativa', 'Aprender a Aprender', 'Tratamiento de la Información y Competencia Digital'],
    dfa: [
      'Formula respuestas literales, inferenciales y críticas a partir de lecturas adecuadas a su grado.',
      'Organiza información relevante mediante esquemas, cuadros comparativos y mapas de sol.',
    ],
    contenidos: {
      conceptual:
        'Lectura literal, inferencial y crítica. Paratextos y el párrafo. Organizadores gráficos: esquema, cuadro comparativo y mapa de sol. Fuentes de información, diccionario y tipología textual.',
      procedimental:
        'Exploración de paratextos antes de leer; consulta de significados en el diccionario; síntesis de ideas en cuadros comparativos y mapas de sol.',
      actitudinal:
        'Valoración de la lectura como fuente de aprendizaje, disfrute y reflexión crítica.',
    },
    indicadores: [
      'Anticipa el tema de un texto observando título, subtítulos e ilustraciones (paratextos).',
      'Responde preguntas literales, inferenciales y críticas con sustento en la lectura.',
      'Resume información usando un mapa de sol o cuadro comparativo.',
    ],
    evaluacion: {
      diagnostica: ['Predicción oral del contenido de un texto a partir de sus paratextos.'],
      formativa: ['Completación guiada de un mapa de sol con ideas principales de un párrafo.'],
      sumativa: ['Guía de comprensión lectora de tres niveles con uso del diccionario y cuadro comparativo.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Biblioteca de aula', 'Diccionario escolar', 'Plantillas de organizadores gráficos'],
    semanaSugerida: {
      inicio: 'Observación de portada, título e imágenes para formular hipótesis de lectura.',
      desarrollo: 'Lectura compartida, búsqueda de palabras desconocidas y construcción del mapa de sol.',
      cierre: 'Conversatorio crítico relacionando la lectura con la comunidad del estudiante.',
      evidencia: 'Mapa de sol y guía de preguntas literales, inferenciales y críticas.',
      criterio: 'Extrae ideas explícitas e implícitas y organiza la información con claridad.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g3-esp-t3-01',
    codigo: 'ESP-3-T3-01',
    grado: 3,
    asignaturaId: 'espanol',
    trimestre: 3,
    area: 'Comunicación Oral y Escrita',
    objetivo:
      'Redacta párrafos coherentes, cartas familiares, biografías, autobiografías y anuncios publicitarios aplicando sinónimos y antónimos para enriquecer su vocabulario y comunicar ideas con propósito.',
    competencias: ['Comunicativa', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Produce cartas familiares y relatos autobiográficos respetando su estructura básica.',
      'Emplea sinónimos y antónimos para evitar repeticiones y precisar el sentido de sus escritos.',
    ],
    contenidos: {
      conceptual:
        'El párrafo, la carta familiar, biografía y autobiografía. Sinónimos y antónimos. El anuncio.',
      procedimental:
        'Planificación, borrador y revisión de cartas familiares y autobiografías; sustitución de vocablos mediante sinónimos y antónimos; diseño de anuncios escolares.',
      actitudinal:
        'Creatividad, esmero en la presentación de sus escritos y aprecio por las historias de vida.',
    },
    indicadores: [
      'Incluye fecha, saludo, cuerpo, despedida y firma al redactar una carta familiar.',
      'Diferencia entre biografía y autobiografía y redacta un texto breve sobre sí mismo.',
      'Utiliza sinónimos y antónimos de forma adecuada al revisar un anuncio o párrafo.',
    ],
    evaluacion: {
      diagnostica: ['Lectura de una carta familiar para identificar sus partes conocidas.'],
      formativa: ['Intercambio de borradores para sugerir sinónimos que enriquezcan el texto.'],
      sumativa: ['Portafolio con carta familiar, autobiografía ilustrada y anuncio escolar.'],
    },
    ejesTransversalesSugeridos: ['Salud Mental y Bienestar Socioemocional', 'Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Sobres y papel de carta', 'Ejemplos de biografías panameñas', 'Revistas infantiles'],
    semanaSugerida: {
      inicio: 'Lectura modelo de una biografía breve y una carta familiar.',
      desarrollo: 'Escritura guiada del borrador de la autobiografía y mejora con sinónimos.',
      cierre: 'Intercambio de cartas en el buzón escolar del aula.',
      evidencia: 'Carta familiar y autobiografía revisada.',
      criterio: 'Respeta la estructura textual, coherencia y uso variado del vocabulario.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g3-esp-t3-02',
    codigo: 'ESP-3-T3-02',
    grado: 3,
    asignaturaId: 'espanol',
    trimestre: 3,
    area: 'Apreciación y Creación Literaria',
    objetivo:
      'Disfruta, analiza y recrea textos literarios y lúdicos (chistes, cuentos, fábulas con moraleja y dramatizaciones), fortaleciendo la expresión oral, la imaginación y los valores.',
    competencias: ['Comunicativa', 'Cultural y Artística', 'Socioemocional'],
    dfa: [
      'Reconoce la estructura narrativa en cuentos y fábulas e identifica la moraleja.',
      'Participa en dramatizaciones expresando emociones con entonación y gestos adecuados.',
    ],
    contenidos: {
      conceptual:
        'Textos lúdicos: chistes. Textos narrativos: el cuento, la fábula y la moraleja. Dramatización.',
      procedimental:
        'Lectura expresiva de chistes, cuentos y fábulas; análisis de personajes y enseñanza; representación dramática en pequeños grupos.',
      actitudinal:
        'Disfrute de la literatura infantil y respeto hacia el trabajo creativo de sus compañeros.',
    },
    indicadores: [
      'Narra chistes y cuentos respetando entonación, ritmo y secuencia de hechos.',
      'Explica la moraleja de una fábula y la relaciona con situaciones de la convivencia escolar.',
      'Participa activamente en la dramatización de una escena narrativa.',
    ],
    evaluacion: {
      diagnostica: ['Ronda breve de chistes y cuentos conocidos por la familia.'],
      formativa: ['Ensayo de lectura dramatizada destacando la moraleja de una fábula.'],
      sumativa: ['Presentación de una dramatización grupal basada en un cuento o fábula creada o adaptada.'],
    },
    ejesTransversalesSugeridos: ['Cultura Nacional y Folklore Panameño', 'Salud Mental y Bienestar Socioemocional'],
    recursosSugeridos: ['Antología de fábulas y cuentos', 'Títeres o accesorios sencillos', 'Espacio escénico del aula'],
    semanaSugerida: {
      inicio: 'Lectura divertida de dos fábulas y reflexión sobre qué enseñanza deja cada una.',
      desarrollo: 'Planificación en equipo del cuento o fábula a dramatizar y ensayo de diálogos.',
      cierre: 'Función breve de dramatizaciones con aplauso reflexivo destacando el valor trabajado.',
      evidencia: 'Guion breve y dramatización grupal.',
      criterio: 'Expresa con claridad la secuencia narrativa, la moraleja y la expresividad vocal.',
      instrumento: 'Rúbrica',
    },
  },

  // =========================================================================
  // MATEMÁTICA — 3.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g3-mat-t1-01',
    codigo: 'MAT-3-T1-01',
    grado: 3,
    asignaturaId: 'matematica',
    trimestre: 1,
    area: 'Aritmética',
    objetivo:
      'Utiliza los números naturales, el valor posicional y los números ordinales hasta el 50.°, así como la adición y sustracción en la resolución de problemas cotidianos del entorno.',
    competencias: ['Pensamiento Lógico-Matemático', 'Aprender a Aprender'],
    dfa: [
      'Lee, escribe, compara y ordena números ordinales hasta el 50.° en situaciones reales.',
      'Resuelve adiciones y sustracciones contextualizadas aplicando estrategias de cálculo.',
    ],
    contenidos: {
      conceptual:
        'Numeración y valor posicional. Números ordinales hasta el 50.° (quincuagésimo). Adición y sustracción de números naturales.',
      procedimental:
        'Lectura, escritura y descomposición numérica; ordenamiento con números ordinales hasta 50.°; resolución de problemas aditivos y sustractivos.',
      actitudinal:
        'Perseverancia, orden y exactitud al representar cantidades y verificar resultados.',
    },
    indicadores: [
      'Lee y escribe correctamente números ordinales hasta el 50.°.',
      'Compone y descompone números naturales según su valor posicional.',
      'Resuelve problemas cotidianos de suma y resta explicando su procedimiento.',
    ],
    evaluacion: {
      diagnostica: ['Juego de filas y posiciones para explorar ordinales previos.'],
      formativa: ['Ejercicios guiados con tabla de valor posicional y tarjetas ordinales.'],
      sumativa: ['Taller práctico de resolución de problemas y secuencia ordinal hasta 50.°.'],
    },
    ejesTransversalesSugeridos: ['Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Tabla de valor posicional', 'Tarjetas ordinales 1.° a 50.°', 'Material base diez'],
    semanaSugerida: {
      inicio: 'Simulación de una carrera escolar para ubicar puestos más allá del 20.° hasta el 50.°.',
      desarrollo: 'Lectura, escritura y emparejamiento de ordinales junto con problemas de suma y resta.',
      cierre: 'Puesta en común verificando respuestas con la recta numérica.',
      evidencia: 'Hoja de ejercicios resuelta y línea de ordinales hasta 50.°.',
      criterio: 'Aplica correctamente ordinales y algoritmos de suma y resta.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g3-mat-t1-02',
    codigo: 'MAT-3-T1-02',
    grado: 3,
    asignaturaId: 'matematica',
    trimestre: 1,
    area: 'Álgebra',
    objetivo:
      'Identifica, continúa y construye patrones en secuencias numéricas y tablas simples para anticipar valores faltantes y fortalecer el pensamiento algebraico temprano.',
    competencias: ['Pensamiento Lógico-Matemático', 'Aprender a Aprender'],
    dfa: [
      'Reconoce la regla de formación en secuencias numéricas y tablas organizadas.',
      'Predice y completa términos faltantes justificando el patrón descubierto.',
    ],
    contenidos: {
      conceptual:
        'Patrones en secuencias numéricas ascendentes y descendentes. Patrones y regularidades en tablas de entrada y salida.',
      procedimental:
        'Exploración de secuencias numéricas y tablas; formulación de la regla del patrón; creación de secuencias propias con retos para compañeros.',
      actitudinal:
        'Curiosidad por descubrir regularidades matemáticas y apertura para compartir estrategias.',
    },
    indicadores: [
      'Identifica la regla aditiva o multiplicativa en una secuencia numérica.',
      'Completa valores faltantes en tablas simples siguiendo un patrón constante.',
      'Diseña una secuencia propia explicando cómo obtener el siguiente término.',
    ],
    evaluacion: {
      diagnostica: ['Reto visual en pizarra: ¿Qué número continúa la serie y por qué?'],
      formativa: ['Trabajo en parejas completando tablas de patrones numéricos.'],
      sumativa: ['Ficha evaluativa de descubrimiento, completación y creación de patrones.'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital'],
    recursosSugeridos: ['Tarjetas de secuencias', 'Tablas impresas', 'Bloques lógicos'],
    semanaSugerida: {
      inicio: 'Juego "Adivina la regla secreta" con series sencillas en el tablero.',
      desarrollo: 'Registro de secuencias en tablas de doble entrada e identificación de términos faltantes.',
      cierre: 'Intercambio de retos numéricos creados por cada equipo.',
      evidencia: 'Tabla de patrones completada y serie creada por el estudiante.',
      criterio: 'Explica con claridad la regla y completa los términos sin error.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g3-mat-t2-01',
    codigo: 'MAT-3-T2-01',
    grado: 3,
    asignaturaId: 'matematica',
    trimestre: 2,
    area: 'Aritmética',
    objetivo:
      'Domina las tablas de multiplicar del 1 al 12, la multiplicación y división por 10, 100 y 1000, y las fracciones propias del grado para resolver situaciones cotidianas de agrupación y reparto.',
    competencias: ['Pensamiento Lógico-Matemático', 'Emprendimiento'],
    dfa: [
      'Aplica las tablas del 1 al 12 y el cálculo abreviado (×10, ×100, ×1000 y ÷10, ÷100, ÷1000).',
      'Representa y compara fracciones sencillas propias del grado en contextos reales.',
    ],
    contenidos: {
      conceptual:
        'Multiplicación: tablas del 1 al 12 y multiplicación por 10, 100 y 1000. División exacta e inexacta y división entre 10, 100 y 1000. Fracciones propias sencillas.',
      procedimental:
        'Construcción de estrategias para memorizar tablas hasta el 12; cálculo mental abreviado ×10/100/1000 y ÷10/100/1000; representación gráfica de fracciones.',
      actitudinal:
        'Constancia en la práctica del cálculo y valoración de la utilidad de repartir equitativamente.',
    },
    indicadores: [
      'Resuelve multiplicaciones aplicando con fluidez las tablas del 1 al 12.',
      'Calcula productos y cocientes abreviados por 10, 100 y 1000.',
      'Representa gráficamente fracciones propias en situaciones de reparto cotidiano.',
    ],
    evaluacion: {
      diagnostica: ['Cálculo oral rápido de tablas conocidas (2, 3, 5 y 10).'],
      formativa: ['Bingo de tablas hasta el 12 y taller de tiras fraccionarias.'],
      sumativa: ['Prueba práctica con problemas de multiplicación, división por 10/100/1000 y fracciones.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Tabla pitagórica hasta 12', 'Tiras fraccionarias', 'Tarjetas de cálculo mental'],
    semanaSugerida: {
      inicio: 'Exploración del patrón al multiplicar números por 10, 100 y 1000 en la tabla posicional.',
      desarrollo: 'Práctica en estaciones: tablas del 1 al 12, divisiones entre 10/100/1000 y fracciones con tiras.',
      cierre: 'Resolución grupal de un problema de tienda escolar aplicando multiplicación y reparto.',
      evidencia: 'Cuaderno de ejercicios y modelo gráfico de fracciones.',
      criterio: 'Aplica con exactitud las tablas hasta el 12 y los algoritmos abreviados.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g3-mat-t2-02',
    codigo: 'MAT-3-T2-02',
    grado: 3,
    asignaturaId: 'matematica',
    trimestre: 2,
    area: 'Sistema de Medidas',
    objetivo:
      'Utiliza unidades del Sistema Inglés (pulgada, pie, yarda y masa) y medidas cotidianas para estimar, medir y comparar longitudes y masas en objetos reales del entorno.',
    competencias: ['Pensamiento Lógico-Matemático', 'Conocimiento e Interacción con el Mundo Físico'],
    dfa: [
      'Identifica y emplea la pulgada, el pie y la yarda en mediciones prácticas.',
      'Resuelve situaciones cotidianas comparando unidades de longitud y masa.',
    ],
    contenidos: {
      conceptual:
        'Sistema Inglés de medidas: longitud (pulgada, pie y yarda) y masa (onza y libra). Medidas cotidianas de tiempo y capacidad.',
      procedimental:
        'Estimación y medición de objetos del aula usando reglas en pulgadas, pies y yardas; comparación de masas en empaques reales del hogar.',
      actitudinal:
        'Responsabilidad y precisión al manipular instrumentos de medición.',
    },
    indicadores: [
      'Estima y mide longitudes en pulgadas, pies y yardas.',
      'Reconoce la libra y la onza en etiquetas de alimentos cotidianos.',
      'Selecciona la unidad de medida adecuada para resolver problemas del entorno.',
    ],
    evaluacion: {
      diagnostica: ['Comparación de etiquetas de productos del súper que indican libras u onzas.'],
      formativa: ['Estación de medición de pupitre, libro y tablero en pulgadas, pies y yardas.'],
      sumativa: ['Registro práctico de mediciones y resolución de problemas del Sistema Inglés.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Reglas y cinta métrica con pulgadas/pies', 'Balanza escolar', 'Empaques vacíos'],
    semanaSugerida: {
      inicio: 'Observación de cintas de costura para identificar pulgadas y pies.',
      desarrollo: 'Medición por equipos de cinco objetos del aula registrando estimación y medida real.',
      cierre: 'Comparación de resultados y reflexión sobre cuándo usar pulgada, pie, yarda o libra.',
      evidencia: 'Tabla de registro de estimaciones y mediciones reales.',
      criterio: 'Utiliza correctamente el instrumento y expresa la unidad adecuada.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g3-mat-t3-01',
    codigo: 'MAT-3-T3-01',
    grado: 3,
    asignaturaId: 'matematica',
    trimestre: 3,
    area: 'Geometría',
    objetivo:
      'Clasifica triángulos, cuadriláteros, ángulos (llano, de giro, consecutivos, adyacentes y opuestos por el vértice) y cuerpos geométricos (cilindro, cono, esfera y cubo), y calcula áreas sencillas.',
    competencias: ['Pensamiento Lógico-Matemático', 'Cultural y Artística'],
    dfa: [
      'Distingue tipos de ángulos y clasifica triángulos y cuadriláteros según sus lados y ángulos.',
      'Reconoce cuerpos geométricos del entorno y calcula áreas por conteo de unidades cuadradas.',
    ],
    contenidos: {
      conceptual:
        'Triángulos y cuadriláteros. Noción de área. Ángulos: llano, de giro, consecutivos, adyacentes y opuestos por el vértice. Cuerpos geométricos: cilindro, cono, esfera y cubo.',
      procedimental:
        'Trazado e identificación de ángulos con regla y transportador; cálculo de área en cuadrículas; armado y clasificación de cilindro, cono, esfera y cubo.',
      actitudinal:
        'Aprecio por la precisión geométrica y cuidado en el uso del juego de geometría.',
    },
    indicadores: [
      'Identifica ángulos llano, de giro, consecutivos, adyacentes y opuestos por el vértice.',
      'Diferencia triángulos y cuadriláteros y calcula el área en cuadrícula.',
      'Clasifica objetos reales según su forma de cilindro, cono, esfera o cubo.',
    ],
    evaluacion: {
      diagnostica: ['Caza de formas en el aula identificando figuras planas y cuerpos geométricos.'],
      formativa: ['Trazado guiado de ángulos y conteo de unidades cuadradas en geoplano o papel.'],
      sumativa: ['Maqueta o álbum geométrico clasificando ángulos, polígonos y cuerpos geométricos.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Juego de geometría', 'Papel cuadriculado', 'Material reciclable para cuerpos geométricos'],
    semanaSugerida: {
      inicio: 'Exploración de objetos cotidianos (latas, conos, pelotas, cajas) para nombrar sus formas.',
      desarrollo: 'Trazado de ángulos y cálculo de áreas en cuadrícula para triángulos y cuadriláteros.',
      cierre: 'Exposición del muestrario geométrico indicando sus características.',
      evidencia: 'Lámina de ángulos y cuerpos geométricos con cálculo de área.',
      criterio: 'Clasifica con precisión figuras, ángulos y cuerpos geométricos.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g3-mat-t3-02',
    codigo: 'MAT-3-T3-02',
    grado: 3,
    asignaturaId: 'matematica',
    trimestre: 3,
    area: 'Estadística y Probabilidad',
    objetivo:
      'Recolecta, organiza y representa datos del entorno escolar en tablas de frecuencia y gráficos de barras o pictogramas para interpretar resultados y responder preguntas.',
    competencias: ['Pensamiento Lógico-Matemático', 'Tratamiento de la Información y Competencia Digital'],
    dfa: [
      'Elabora encuestas sencillas y registra los datos en tablas de frecuencia.',
      'Construye e interpreta gráficos para extraer conclusiones claras.',
    ],
    contenidos: {
      conceptual:
        'Recolección de datos mediante encuestas simples. Tablas de frecuencia. Gráficos de barras y pictogramas.',
      procedimental:
        'Aplicación de una encuesta en el aula; conteo y tabulación de respuestas; construcción e interpretación de gráficos.',
      actitudinal:
        'Honestidad en el registro de datos y respeto por las preferencias de sus compañeros.',
    },
    indicadores: [
      'Organiza correctamente los datos recolectados en una tabla de frecuencia.',
      'Representa los datos mediante un gráfico de barras o pictograma legible.',
      'Formula conclusiones sencillas comparando la mayor y menor frecuencia.',
    ],
    evaluacion: {
      diagnostica: ['Votación rápida en el tablero sobre la fruta favorita del grupo.'],
      formativa: ['Revisión de la tabla de conteo antes de trazar las barras.'],
      sumativa: ['Mini investigación estadística con tabla, gráfico y tres conclusiones escritas.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Hojas cuadriculadas', 'Colores', 'Encuesta impresa'],
    semanaSugerida: {
      inicio: 'Elección grupal de una pregunta de encuesta escolar.',
      desarrollo: 'Recolección de datos, conteo en tabla y elaboración del gráfico de barras.',
      cierre: 'Presentación oral de hallazgos respondiendo cuál opción ganó y por cuánto.',
      evidencia: 'Gráfico de barras con tabla de frecuencia y conclusiones.',
      criterio: 'Escala correcta, claridad visual y conclusiones fieles a los datos.',
      instrumento: 'Lista de cotejo',
    },
  },

  // =========================================================================
  // CIENCIAS SOCIALES — 3.º GRADO (Actualización 2026 — ENFOQUE DISTRITO)
  // =========================================================================
  {
    id: 'g3-soc-t1-01',
    codigo: 'SOC-3-T1-01',
    grado: 3,
    asignaturaId: 'sociales',
    trimestre: 1,
    area: 'Naturaleza y Sociedad en el Espacio',
    objetivo:
      'Describe las características físicas y políticas del distrito, las funciones del Alcalde y del Consejo Municipal, y las normas de seguridad ante emergencias locales para cuidar su entorno y proteger la vida.',
    competencias: ['Social y Ciudadana', 'Conocimiento e Interacción con el Mundo Físico'],
    dfa: [
      'Ubica el paisaje natural y cultural de su distrito e identifica sus autoridades municipales.',
      'Aplica medidas de prevención ante inundaciones, vientos, tormentas e incendios.',
    ],
    contenidos: {
      conceptual:
        'El Distrito: características geográficas, paisaje natural y cultural. Autoridades locales: el Alcalde y el Consejo Municipal. Normas de emergencia ante inundaciones, vientos, tormentas e incendios.',
      procedimental:
        'Elaboración de un croquis sencillo del distrito; identificación de funciones del Alcalde y representantes en el Consejo Municipal; práctica de simulacros de emergencia.',
      actitudinal:
        'Respeto hacia las autoridades locales y responsabilidad al seguir normas de prevención de riesgos.',
    },
    indicadores: [
      'Diferencia elementos del paisaje natural y cultural de su distrito.',
      'Explica funciones básicas del Alcalde y del Consejo Municipal.',
      'Enumera acciones seguras antes, durante y después de inundaciones, vientos, tormentas e incendios.',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio: ¿Cómo se llama nuestro distrito y qué lugares importantes tiene?'],
      formativa: ['Juego de roles simulando una reunión del Consejo Municipal para resolver un problema local.'],
      sumativa: ['Tríptico o mural del distrito con mapa sencillo, autoridades y guía de emergencia.'],
    },
    ejesTransversalesSugeridos: [
      'Educación Vial y Prevención de Riesgos',
      'Educación Ambiental y Desarrollo Sostenible',
    ],
    recursosSugeridos: ['Mapa del distrito', 'Imágenes locales', 'Guía de evacuación escolar'],
    semanaSugerida: {
      inicio: 'Lluvia de ideas sobre los lugares naturales y construidos del distrito.',
      desarrollo: 'Identificación de funciones municipales y diseño de recomendaciones ante emergencias.',
      cierre: 'Simulacro breve de evacuación ordenada y repaso de puntos seguros.',
      evidencia: 'Mural o tríptico informativo del distrito.',
      criterio: 'Describe con claridad paisaje, autoridades y normas de emergencia.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g3-soc-t2-01',
    codigo: 'SOC-3-T2-01',
    grado: 3,
    asignaturaId: 'sociales',
    trimestre: 2,
    area: 'Interacción del Ser Humano con el Ambiente Natural y Social',
    objetivo:
      'Valora la convivencia intercultural, clasifica los recursos naturales en perpetuos, renovables y no renovables, y reconoce las actividades económicas, el cooperativismo, el emprendimiento y la circulación vial en su distrito.',
    competencias: ['Social y Ciudadana', 'Emprendimiento', 'Conocimiento e Interacción con el Mundo Físico'],
    dfa: [
      'Distingue recursos perpetuos, renovables y no renovables y propone acciones de uso responsable.',
      'Relaciona el transporte, el Canal de Panamá, el emprendimiento y el Decreto 640 con la vida del distrito.',
    ],
    contenidos: {
      conceptual:
        'Convivencia intercultural en el distrito. Recursos naturales: perpetuos, renovables y no renovables. Actividades económicas, cooperativismo y emprendimiento. Medios de transporte y Canal de Panamá. Circulación vial (Decreto 640).',
      procedimental:
        'Clasificación de recursos naturales locales; descripción de actividades económicas e ideas de emprendimiento cooperativo; práctica de normas de circulación vial como peatón.',
      actitudinal:
        'Respeto a la diversidad cultural, espíritu solidario y prudencia en la vía pública.',
    },
    indicadores: [
      'Clasifica ejemplos de recursos perpetuos, renovables y no renovables.',
      'Explica cómo el cooperativismo, el emprendimiento y el Canal de Panamá apoyan la economía.',
      'Aplica normas básicas de seguridad vial establecidas en el Decreto 640.',
    ],
    evaluacion: {
      diagnostica: ['Pregunta detonadora: ¿Qué trabajos existen en nuestro distrito y qué transportes usamos?'],
      formativa: ['Cuadro comparativo de recursos perpetuos, renovables y no renovables.'],
      sumativa: ['Exposición de una idea de mini cooperativa escolar y circuito vial peatonal.'],
    },
    ejesTransversalesSugeridos: [
      'Educación Ambiental y Desarrollo Sostenible',
      'Educación Vial y Prevención de Riesgos',
      'Inclusión y Atención a la Diversidad',
    ],
    recursosSugeridos: ['Tarjetas de recursos y oficios', 'Señales viales básicas', 'Láminas del Canal de Panamá'],
    semanaSugerida: {
      inicio: 'Diálogo sobre las costumbres y culturas presentes en la comunidad distrital.',
      desarrollo: 'Clasificación de recursos y análisis de cómo el transporte y el Canal conectan productos.',
      cierre: 'Práctica en el patio de cruce seguro respetando las señales de tránsito (Decreto 640).',
      evidencia: 'Cuadro clasificador de recursos y cartel de seguridad vial.',
      criterio: 'Diferencia tipos de recursos y explica normas viales y de cooperación.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g3-soc-t3-01',
    codigo: 'SOC-3-T3-01',
    grado: 3,
    asignaturaId: 'sociales',
    trimestre: 3,
    area: 'Acontecimientos Cívicos, Ciudadanos e Históricos de los Pueblos',
    objetivo:
      'Reconoce la reseña histórica de su distrito, practica los deberes y derechos humanos, y valora las fechas patrias y elementos representativos de Panamá para fortalecer su identidad nacional.',
    competencias: ['Social y Ciudadana', 'Cultural y Artística'],
    dfa: [
      'Relata hechos relevantes de la reseña histórica del distrito y de la historia patria.',
      'Practica deberes y derechos en la convivencia escolar y reconoce los elementos representativos.',
    ],
    contenidos: {
      conceptual:
        'Reseña histórica del distrito. Deberes y derechos humanos. Fechas patrias: 9 de enero de 1964, 15 de agosto de 1914, 15 de agosto de 1519 y efemérides de noviembre (3, 5, 10 y 28). Elementos representativos de la nación.',
      procedimental:
        'Elaboración de una línea de tiempo sencilla; análisis de situaciones sobre deberes y derechos; participación en actos cívicos conmemorativos.',
      actitudinal:
        'Orgullo por la identidad distrital y nacional, respeto a los símbolos y compromiso con los derechos humanos.',
    },
    indicadores: [
      'Narra datos básicos del origen y evolución histórica de su distrito.',
      'Relaciona cada fecha patria (1519, 1914, 1964 y 3, 5, 10, 28 de noviembre) con su significado.',
      'Identifica los elementos representativos de Panamá y ejemplifica deberes y derechos.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas sobre las celebraciones patrias que recuerdan del mes de noviembre.'],
      formativa: ['Emparejamiento de tarjetas con fechas patrias y acontecimientos históricos.'],
      sumativa: ['Línea de tiempo ilustrada del distrito y de las fechas patrias principales.'],
    },
    ejesTransversalesSugeridos: [
      'Cultura Nacional y Folklore Panameño',
      'Educación en Valores y Derechos Humanos',
    ],
    recursosSugeridos: ['Imágenes históricas de Panamá', 'Cartulina para línea de tiempo', 'Láminas de elementos representativos'],
    semanaSugerida: {
      inicio: 'Conversatorio con apoyo visual sobre los hechos que celebra Panamá cada año.',
      desarrollo: 'Construcción de la línea de tiempo incluyendo la historia local del distrito.',
      cierre: 'Exposición oral breve destacando un derecho, un deber y una fecha patria.',
      evidencia: 'Línea de tiempo ilustrada.',
      criterio: 'Secuencia cronológica correcta y respeto al valor histórico de cada fecha.',
      instrumento: 'Rúbrica',
    },
  },

  // =========================================================================
  // CIENCIAS NATURALES — 3.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g3-nat-t1-01',
    codigo: 'NAT-3-T1-01',
    grado: 3,
    asignaturaId: 'naturales',
    trimestre: 1,
    area: 'Ciencias de la Vida',
    objetivo:
      'Clasifica animales vertebrados e invertebrados, explica la reproducción sexual y asexual en animales (vivíparos, ovíparos y ovovivíparos) y plantas, y promueve la conservación ambiental mediante las 3R y las áreas protegidas.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Aprender a Aprender'],
    dfa: [
      'Distingue animales vertebrados e invertebrados y los clasifica según su forma de reproducción.',
      'Propone prácticas de conservación ambiental usando las 3R y reconociendo áreas protegidas.',
    ],
    contenidos: {
      conceptual:
        'Animales vertebrados e invertebrados. Reproducción sexual y asexual en animales (vivíparos, ovíparos y ovovivíparos) y plantas. Conservación ambiental, regla de las 3R y áreas protegidas de Panamá.',
      procedimental:
        'Clasificación de fauna local en cuadros comparativos; observación de semillas y esquejes; diseño de acciones escolares de reducción, reutilización y reciclaje.',
      actitudinal:
        'Respeto por todas las formas de vida y compromiso activo con la protección de la biodiversidad.',
    },
    indicadores: [
      'Clasifica correctamente ejemplos de animales vertebrados e invertebrados.',
      'Diferencia animales vivíparos, ovíparos y ovovivíparos y formas básicas de reproducción en plantas.',
      'Explica la importancia de las 3R y menciona al menos dos áreas protegidas de Panamá.',
    ],
    evaluacion: {
      diagnostica: ['Juego de adivinanzas sobre animales con y sin columna vertebral.'],
      formativa: ['Cuadro clasificador de fauna panameña por esqueleto y tipo de nacimiento.'],
      sumativa: ['Álbum o cartel ecológico sobre fauna, reproducción y cuidado de áreas protegidas.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Láminas de fauna panameña', 'Semillas y tallos para observación', 'Recipientes 3R'],
    semanaSugerida: {
      inicio: 'Observación de imágenes de animales del distrito para agruparlos según sus rasgos.',
      desarrollo: 'Comparación entre vivíparos, ovíparos y ovovivíparos y diálogo sobre cómo cuidar su hábitat.',
      cierre: 'Compromiso del aula para clasificar residuos aplicando las 3R.',
      evidencia: 'Cuadro comparativo y cartel de conservación ambiental.',
      criterio: 'Clasificación científica correcta y propuestas concretas de cuidado ambiental.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g3-nat-t2-01',
    codigo: 'NAT-3-T2-01',
    grado: 3,
    asignaturaId: 'naturales',
    trimestre: 2,
    area: 'Ciencias Físicas y Químicas',
    objetivo:
      'Explora la propagación y descomposición de la luz, diferencia fuentes naturales y artificiales y materiales transparentes, translúcidos y opacos, y analiza el estado gaseoso y los cambios de estado de la materia.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Pensamiento Lógico-Matemático'],
    dfa: [
      'Clasifica fuentes de luz y materiales según dejan pasar la luz.',
      'Explica con ejemplos cotidianos la fusión, solidificación y evaporación.',
    ],
    contenidos: {
      conceptual:
        'La luz: fuentes naturales y artificiales, propagación y descomposición. Materiales transparentes, translúcidos y opacos. Estado gaseoso y cambios de estado: fusión, solidificación y evaporación.',
      procedimental:
        'Experimentación sencilla con linternas y diferentes materiales; observación de sombras y arcoíris de luz; registro de cambios de estado del agua.',
      actitudinal:
        'Curiosidad científica, precaución al experimentar y trabajo colaborativo ordenado.',
    },
    indicadores: [
      'Distingue fuentes luminosas naturales y artificiales.',
      'Clasifica objetos en transparentes, translúcidos y opacos mediante observación directa.',
      'Describe las características del estado gaseoso y diferencia fusión, solidificación y evaporación.',
    ],
    evaluacion: {
      diagnostica: ['Conversación: ¿Qué vemos cuando se apaga la luz y qué ocurre al derretirse un hielo?'],
      formativa: ['Registro de experimento con linterna sobre vidrio, papel encerado y cartón.'],
      sumativa: ['Ficha experimental ilustrada de la luz y los cambios de estado.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Linterna', 'Vaso transparente, papel encerado y cartón', 'Cubos de hielo y agua'],
    semanaSugerida: {
      inicio: 'Demostración rápida con linterna y objetos del salón para generar predicciones.',
      desarrollo: 'Experimentación en equipos clasificando materiales y observando la fusión de un hielo.',
      cierre: 'Puesta en común explicando con sus palabras evaporación, fusión y solidificación.',
      evidencia: 'Cuaderno de laboratorio con tabla de resultados y dibujos.',
      criterio: 'Registra observaciones precisas y relaciona cada concepto con ejemplos cotidianos.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g3-nat-t3-01',
    codigo: 'NAT-3-T3-01',
    grado: 3,
    asignaturaId: 'naturales',
    trimestre: 3,
    area: 'Ciencias de la Tierra y el Universo',
    objetivo:
      'Reconoce al Sol como principal fuente de energía de la Tierra y explica su relación con el ciclo del agua y el aprovechamiento responsable de la energía solar en la vida diaria.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Aprender a Aprender'],
    dfa: [
      'Describe el papel del Sol en la evaporación y continuidad del ciclo del agua.',
      'Valora usos cotidianos y sostenibles de la energía solar.',
    ],
    contenidos: {
      conceptual:
        'El Sol como principal fuente de energía. El ciclo del agua (evaporación, condensación y precipitación). Aprovechamiento de la energía solar.',
      procedimental:
        'Representación gráfica o maqueta del ciclo del agua; identificación de usos de la energía solar en el hogar y la escuela.',
      actitudinal:
        'Actitud de cuidado frente al ahorro de agua y energía, y protección de la piel ante la radiación solar.',
    },
    indicadores: [
      'Explica por qué el Sol es indispensable para la vida en la Tierra.',
      'Ordena y describe las etapas principales del ciclo del agua.',
      'Propone acciones para ahorrar agua y aprovechar la luz solar de forma responsable.',
    ],
    evaluacion: {
      diagnostica: ['Pregunta inicial: ¿De dónde viene la lluvia y hacia dónde va el agua de un charco al sol?'],
      formativa: ['Esquema rotulado del ciclo del agua con flechas de energía solar.'],
      sumativa: ['Maqueta o cartel explicativo sobre el Sol, el ciclo del agua y el ahorro energético.'],
    },
    ejesTransversalesSugeridos: [
      'Educación Ambiental y Desarrollo Sostenible',
      'Educación para la Salud y Nutrición',
    ],
    recursosSugeridos: ['Bolsa sellable con agua para ventana', 'Cartulina y marcadores', 'Láminas del ciclo del agua'],
    semanaSugerida: {
      inicio: 'Montaje del experimento de la bolsa con agua pegada en la ventana soleada.',
      desarrollo: 'Observación de gotas y elaboración del diagrama del ciclo del agua impulsado por el Sol.',
      cierre: 'Exposición breve de medidas para cuidar el agua y protegerse del sol.',
      evidencia: 'Diagrama o maqueta rotulada del ciclo del agua.',
      criterio: 'Explica la secuencia del ciclo del agua y el rol energético del Sol.',
      instrumento: 'Rúbrica',
    },
  },

  // =========================================================================
  // RELIGIÓN, MORAL Y VALORES — 3.º GRADO (Actualización 2026)
  // =========================================================================
  {
    id: 'g3-rel-t1-01',
    codigo: 'REL-3-T1-01',
    grado: 3,
    asignaturaId: 'religion',
    trimestre: 1,
    area: 'Persona',
    objetivo:
      'Reconoce que todo lo creado por Dios es bueno, cultiva la amistad con Jesús y valora la oración como espacio de comunicación, gratitud y paz interior.',
    competencias: ['Socioemocional', 'Social y Ciudadana'],
    dfa: [
      'Expresa con palabras y actitudes que es valioso y amigo de Jesús.',
      'Practica momentos breves de oración y agradecimiento en la vida cotidiana.',
    ],
    contenidos: {
      conceptual: 'Todo es bueno. Soy amigo de Jesús. Me comunico con Dios mediante la oración.',
      procedimental:
        'Reflexión sobre cualidades personales; escritura de oraciones sencillas de gratitud; narración de gestos de amistad inspirados en Jesús.',
      actitudinal: 'Gratitud, confianza en Dios y trato respetuoso hacia sí mismo y los demás.',
    },
    indicadores: [
      'Identifica acciones buenas en su vida escolar y familiar.',
      'Describe actitudes que fortalecen la amistad con Jesús y sus compañeros.',
      'Redacta una oración breve de agradecimiento o petición.',
    ],
    evaluacion: {
      diagnostica: ['Ronda oral: ¿Por qué cosa buena quieres dar gracias hoy?'],
      formativa: ['Elaboración de una tarjeta de amistad con un valor positivo.'],
      sumativa: ['Mural o diario "Soy amigo de Jesús" con compromisos y oración personal.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Valores y Derechos Humanos',
      'Salud Mental y Bienestar Socioemocional',
    ],
    recursosSugeridos: ['Relatos bíblicos ilustrados', 'Tarjetas de colores', 'Cuaderno de valores'],
    semanaSugerida: {
      inicio: 'Canto breve y diálogo sobre qué significa ser un buen amigo.',
      desarrollo: 'Lectura adaptada de la amistad de Jesús y redacción de una oración de gratitud.',
      cierre: 'Compromiso semanal de realizar un gesto amable con un compañero.',
      evidencia: 'Tarjeta ilustrada con oración y compromiso de amistad.',
      criterio: 'Expresa valores de respeto, gratitud y empatía en su producción.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g3-rel-t2-01',
    codigo: 'REL-3-T2-01',
    grado: 3,
    asignaturaId: 'religion',
    trimestre: 2,
    area: 'Familia, Comunidad, Escuela e Iglesia',
    objetivo:
      'Valora las características de su familia, reconoce el ejemplo de la Familia de Jesús y practica enseñanzas de amor, respeto y cooperación para vivir en comunidad.',
    competencias: ['Social y Ciudadana', 'Socioemocional'],
    dfa: [
      'Identifica los valores que unen a la familia y a la comunidad escolar.',
      'Propone acciones concretas de ayuda mutua inspiradas en Jesús.',
    ],
    contenidos: {
      conceptual:
        'La familia y sus características. La Familia de Jesús. Jesús nos enseña a vivir en comunidad.',
      procedimental:
        'Representación de actividades familiares que promueven la unión; comparación con la vida de la Familia de Jesús; dramatización de actos de servicio comunitario.',
      actitudinal: 'Amor, obediencia respetuosa, solidaridad y colaboración en el hogar y la escuela.',
    },
    indicadores: [
      'Describe características de afecto y respeto presentes en su familia.',
      'Menciona enseñanzas de Jesús sobre el amor al prójimo y la convivencia.',
      'Participa con entusiasmo en acciones solidarias dentro del grupo.',
    ],
    evaluacion: {
      diagnostica: ['Dibujo rápido de un momento feliz compartido con la familia.'],
      formativa: ['Juego de roles sobre cómo ayudar en casa y en el salón.'],
      sumativa: ['Árbol o cartel familiar destacando tres valores que practican en comunidad.'],
    },
    ejesTransversalesSugeridos: ['Educación en Población y Convivencia Pacífica'],
    recursosSugeridos: ['Láminas de la Familia de Jesús', 'Cartulinas y crayones'],
    semanaSugerida: {
      inicio: 'Conversación sobre quienes integran nuestra familia y cómo nos cuidamos.',
      desarrollo: 'Lectura del ejemplo de la Familia de Jesús y creación del árbol de valores familiares.',
      cierre: 'Puesta en común destacando acciones de servicio para la comunidad escolar.',
      evidencia: 'Árbol o cartel de valores familiares y comunitarios.',
      criterio: 'Reconoce la importancia del respeto, la unión y la ayuda mutua.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g3-rel-t3-01',
    codigo: 'REL-3-T3-01',
    grado: 3,
    asignaturaId: 'religion',
    trimestre: 3,
    area: 'Naturaleza - Dios',
    objetivo:
      'Reconoce la Creación como regalo de Dios (Génesis 2:15) y asume el rol humano de cuidar, respetar y conservar el medio ambiente.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Socioemocional'],
    dfa: [
      'Relaciona el mensaje de Génesis 2:15 con el cuidado diario de plantas, animales y agua.',
      'Promueve hábitos sencillos de conservación ambiental en la escuela y el hogar.',
    ],
    contenidos: {
      conceptual:
        'Reconocimiento de la Creación (Génesis 2:15). El rol humano como cuidador de la naturaleza. Conservación ambiental.',
      procedimental:
        'Interpretación sencilla del texto bíblico; recorrido de observación por el entorno escolar; elaboración de compromisos de cuidado ambiental.',
      actitudinal: 'Asombro, gratitud ante la naturaleza y responsabilidad ecológica.',
    },
    indicadores: [
      'Explica con sus palabras el mensaje de Génesis 2:15 sobre cuidar la tierra.',
      'Identifica acciones humanas que protegen o dañan la creación.',
      'Cumple un compromiso semanal de ahorro de agua o cuidado de plantas.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas: ¿Qué regalos de la naturaleza disfrutamos todos los días?'],
      formativa: ['Clasificación de imágenes entre acciones que cuidan y dañan la creación.'],
      sumativa: ['Mural grupal "Cuidamos la Creación" con compromisos individuales firmados.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Biblia infantil', 'Revistas y recortes ecológicos', 'Plantas del jardín escolar'],
    semanaSugerida: {
      inicio: 'Lectura dialogada de Génesis 2:15.',
      desarrollo: 'Caminata breve por el patio observando árboles y agua; diseño de carteles ecológicos.',
      cierre: 'Firma simbólica de compromisos para cuidar el ambiente.',
      evidencia: 'Cartel con mensaje y compromiso ecológico.',
      criterio: 'Vincula la fe y los valores con acciones concretas de protección ambiental.',
      instrumento: 'Lista de cotejo',
    },
  },

  // =========================================================================
  // EXPRESIONES ARTÍSTICAS — 3.º GRADO (Actualización 2026)
  // =========================================================================
  {
    id: 'g3-art-t1-01',
    codigo: 'ART-3-T1-01',
    grado: 3,
    asignaturaId: 'artistica',
    trimestre: 1,
    area: 'Creatividad y Artes Visuales',
    objetivo:
      'Explora técnicas de dibujo con plumilla, volumen y marcadores, aplica el círculo cromático y el puntillismo (referente Van Gogh) y crea modelados con materiales reciclables (3R).',
    competencias: ['Cultural y Artística', 'Aprender a Aprender'],
    dfa: [
      'Utiliza el círculo cromático y el puntillismo para crear composiciones expresivas.',
      'Elabora modelados o piezas artísticas aplicando la reutilización creativa (3R).',
    ],
    contenidos: {
      conceptual:
        'Técnicas gráficas: plumilla, volumen y marcadores. Círculo cromático y puntillismo (referente: Van Gogh). Modelado y reciclaje creativo (3R).',
      procedimental:
        'Aplicación de trazos y puntos de color para lograr volumen; combinación de colores primarios y secundarios; modelado con materiales reutilizables.',
      actitudinal: 'Originalidad, respeto por las producciones ajenas y valoración del reciclaje artístico.',
    },
    indicadores: [
      'Combina colores siguiendo el círculo cromático en sus dibujos.',
      'Aplica la técnica del puntillismo inspirándose en obras de Van Gogh.',
      'Construye una figura modelada usando materiales reciclables.',
    ],
    evaluacion: {
      diagnostica: ['Exploración de mezclas básicas con colores primarios.'],
      formativa: ['Práctica de textura y volumen con puntos y líneas de marcador.'],
      sumativa: ['Obra en puntillismo y pieza modelada con material reciclable para la galería del aula.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Marcadores y temperas', 'Láminas de Van Gogh', 'Materiales reciclables limpios'],
    semanaSugerida: {
      inicio: 'Apreciación visual de una pintura de Van Gogh observando sus pinceladas y puntos.',
      desarrollo: 'Creación de un paisaje sencillo aplicando puntillismo y colores del círculo cromático.',
      cierre: 'Mini exposición en el salón comentando la sensación que transmite cada obra.',
      evidencia: 'Dibujo en técnica de puntillismo.',
      criterio: 'Uso armónico del color, constancia en la técnica y creatividad.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g3-art-t2-01',
    codigo: 'ART-3-T2-01',
    grado: 3,
    asignaturaId: 'artistica',
    trimestre: 2,
    area: 'Lenguaje Corporal en la Danza y Expresión Teatral',
    objetivo:
      'Reconoce e interpreta expresiones de la danza clásica, moderna, autóctona y folclórica (Congo, Chiricano, Chorrerano y Darienita), y participa en monólogos, improvisaciones, comedia y drama.',
    competencias: ['Cultural y Artística', 'Socioemocional'],
    dfa: [
      'Diferencia estilos de danza y ejecuta pasos básicos del folclore panameño.',
      'Expresa emociones mediante improvisaciones y monólogos breves.',
    ],
    contenidos: {
      conceptual:
        'Estilos de danza: clásica, moderna, autóctona y folclórica (Congo, Chiricano, Chorrerano y Darienita). Expresión teatral: monólogos, improvisación, comedia y drama.',
      procedimental:
        'Observación y diferenciación de bailes regionales; ejecución de desplazamientos rítmicos básicos; participación en improvisaciones cómicas o dramáticas.',
      actitudinal: 'Respeto por las tradiciones dancísticas de Panamá y desinhibición expresiva en equipo.',
    },
    indicadores: [
      'Distingue rasgos básicos de las danzas Congo, Chiricano, Chorrerano y Darienita.',
      'Ejecuta con ritmo y coordinación una secuencia corta de pasos folclóricos.',
      'Participa en un monólogo o improvisación teatral expresando emociones claras.',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio sobre los bailes que conocen o han visto en actos cívicos.'],
      formativa: ['Ensayo grupal de pasos básicos e improvisación de situaciones cotidianas.'],
      sumativa: ['Presentación de una escena teatral corta o secuencia folclórica regional.'],
    },
    ejesTransversalesSugeridos: ['Cultura Nacional y Folklore Panameño', 'Inclusión y Atención a la Diversidad'],
    recursosSugeridos: ['Audios de música folclórica panameña', 'Videos cortos', 'Espacio amplio del aula o patio'],
    semanaSugerida: {
      inicio: 'Audición breve de ritmos folclóricos (Congo, Chiricano, Chorrerano y Darienita).',
      desarrollo: 'Práctica de pasos básicos y juego de improvisación "Comedia o drama en un minuto".',
      cierre: 'Muestra grupal con retroalimentación positiva.',
      evidencia: 'Presentación rítmica o improvisación teatral.',
      criterio: 'Coordinación, expresividad corporal y respeto por la cultura regional.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g3-art-t3-01',
    codigo: 'ART-3-T3-01',
    grado: 3,
    asignaturaId: 'artistica',
    trimestre: 3,
    area: 'Lenguaje Musical',
    objetivo:
      'Identifica las notas, las figuras y silencios de redonda y blanca, practica el canto escolar y utiliza el propio cuerpo como instrumento rítmico.',
    competencias: ['Cultural y Artística', 'Pensamiento Lógico-Matemático'],
    dfa: [
      'Reconoce la duración de la redonda, la blanca y sus silencios en secuencias rítmicas.',
      'Participa en cantos grupales acompañando con percusión corporal.',
    ],
    contenidos: {
      conceptual:
        'La nota musical. Figuras y silencios: redonda (4 tiempos) y blanca (2 tiempos). El canto y el cuerpo como instrumento rítmico.',
      procedimental:
        'Lectura gráfica de secuencias con redonda y blanca; ejecución de ritmos con palmas, muslos y pies; entonación colectiva de canciones escolares.',
      actitudinal: 'Atención auditiva, disfrute del canto compartido y respeto por el pulso grupal.',
    },
    indicadores: [
      'Dibuja y nombra correctamente la redonda, la blanca y sus respectivos silencios.',
      'Ejecuta patrones rítmicos de 4 y 2 tiempos usando percusión corporal.',
      'Entona canciones escolares manteniendo pulso y coordinación grupal.',
    ],
    evaluacion: {
      diagnostica: ['Juego de ecos rítmicos con palmas siguiendo al docente.'],
      formativa: ['Lectura en pizarra de tarjetas con redonda, blanca y silencio.'],
      sumativa: ['Presentación de una canción grupal acompañada de percusión corporal.'],
    },
    ejesTransversalesSugeridos: ['Cultura Nacional y Folklore Panameño'],
    recursosSugeridos: ['Tarjetas de figuras musicales', 'Audio guía', 'Pizarra'],
    semanaSugerida: {
      inicio: 'Calentamiento vocal breve y juego de eco con palmas.',
      desarrollo: 'Lectura rítmica de redondas y blancas y montaje de la canción escolar.',
      cierre: 'Interpretación colectiva con acompañamiento corporal.',
      evidencia: 'Ejecución rítmica y vocal grupal.',
      criterio: 'Reconoce el valor temporal y mantiene el pulso en grupo.',
      instrumento: 'Escala estimativa',
    },
  },

  // =========================================================================
  // EDUCACIÓN FÍSICA — 3.º GRADO (Actualización 2026 — 5 áreas + malla 3.º)
  // =========================================================================
  {
    id: 'g3-edf-t1-01',
    codigo: 'EDF-3-T1-01',
    grado: 3,
    asignaturaId: 'edfisica',
    trimestre: 1,
    area: 'Recreación y Desarrollo Motor',
    objetivo:
      'Participa en juegos recreativos y circuitos motores aplicando habilidades básicas (correr, saltar, lanzar y atrapar) con respeto a las reglas y al espacio natural.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Socioemocional'],
    dfa: [
      'Ejecuta desplazamientos, saltos y lanzamientos coordinados en juegos grupales.',
      'Demuestra cooperación y respeto por las normas de seguridad en el patio.',
    ],
    contenidos: {
      conceptual: 'Habilidades motrices básicas. Juegos recreativos tradicionales y cooperativos. Seguridad en el juego.',
      procedimental: 'Recorrido de estaciones motoras y juegos al aire libre en equipo.',
      actitudinal: 'Juego limpio, solidaridad e inclusión de todos los compañeros.',
    },
    indicadores: [
      'Completa circuitos motores combinando correr, saltar, lanzar y atrapar.',
      'Respeta turnos y normas de seguridad durante los juegos recreativos.',
    ],
    evaluacion: {
      diagnostica: ['Observación inicial de desplazamientos en calentamiento lúdico.'],
      formativa: ['Registro de desempeño en estaciones motoras cooperativas.'],
      sumativa: ['Participación en festival de juegos tradicionales y motores.'],
    },
    ejesTransversalesSugeridos: ['Salud Mental y Bienestar Socioemocional', 'Inclusión y Atención a la Diversidad'],
    recursosSugeridos: ['Conos', 'Aros', 'Pelotas livianas', 'Cuerdas'],
    semanaSugerida: {
      inicio: 'Calentamiento dinámico con juego "La sombra".',
      desarrollo: 'Circuito de 4 estaciones: salto de aros, carrera zigzag, lanzamiento y atrapada.',
      cierre: 'Estiramiento y reflexión sobre cómo trabajar en equipo.',
      evidencia: 'Participación activa en el circuito motor.',
      criterio: 'Control motor, respeto a las reglas y cooperación.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g3-edf-t1-02',
    codigo: 'EDF-3-T1-02',
    grado: 3,
    asignaturaId: 'edfisica',
    trimestre: 1,
    area: 'Fisiología e Higiene para la Salud y la Actividad Física',
    objetivo:
      'Reconoce los beneficios de la actividad física para el cuerpo humano y practica hábitos de higiene, hidratación y prevención de accidentes antes, durante y después del ejercicio.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Identifica cambios físicos tras el ejercicio (frecuencia respiratoria y sudoración).',
      'Aplica hábitos de hidratación e higiene personal en clase.',
    ],
    contenidos: {
      conceptual: 'Beneficios de la actividad física. Higiene personal, hidratación y descanso. Prevención de lesiones.',
      procedimental: 'Control de respiración antes y después de moverse; rutina de lavado de manos e hidratación.',
      actitudinal: 'Responsabilidad con el cuidado de su salud física y emocional.',
    },
    indicadores: [
      'Menciona dos beneficios de realizar actividad física regularmente.',
      'Practica hábitos de hidratación y aseo después de la clase.',
    ],
    evaluacion: {
      diagnostica: ['Conversación: ¿Qué sentimos en el pecho y la piel cuando corremos?'],
      formativa: ['Observación de la rutina de hidratación y vuelta a la calma.'],
      sumativa: ['Ficha ilustrada de hábitos saludables antes y después del ejercicio.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Botella de agua personal', 'Toalla pequeña', 'Cartel de hábitos saludables'],
    semanaSugerida: {
      inicio: 'Toma de pulso sencillo y respiración profunda en reposo.',
      desarrollo: 'Juego moderado y nueva observación del ritmo respiratorio.',
      cierre: 'Pausa de hidratación y diálogo sobre el cuidado del cuerpo.',
      evidencia: 'Práctica de hábitos y ficha ilustrada.',
      criterio: 'Identifica beneficios y cumple medidas higiénicas.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g3-edf-t2-01',
    codigo: 'EDF-3-T2-01',
    grado: 3,
    asignaturaId: 'edfisica',
    trimestre: 2,
    area: 'Educación Corporal y del Movimiento',
    objetivo:
      'Afianza el esquema corporal, la lateralidad, la coordinación dinámica, el equilibrio estático y dinámico, y las secuencias rítmicas individuales y grupales.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Cultural y Artística'],
    dfa: [
      'Mantiene el equilibrio y la postura en desplazamientos, giros y saltos.',
      'Coordina secuencias rítmicas sencillas con y sin música.',
    ],
    contenidos: {
      conceptual: 'Esquema corporal y lateralidad. Equilibrio estático y dinámico. Coordinación y ritmo corporal.',
      procedimental: 'Ejecución de líneas de equilibrio, giros, cambios de dirección y secuencias rítmicas.',
      actitudinal: 'Confianza en sus posibilidades corporales y respeto por el ritmo de sus pares.',
    },
    indicadores: [
      'Demuestra lateralidad y control postural en ejercicios dirigidos.',
      'Realiza una secuencia breve de movimientos rítmicos coordinados.',
    ],
    evaluacion: {
      diagnostica: ['Juego "Izquierda-derecha" para explorar lateralidad.'],
      formativa: ['Observación de equilibrio sobre líneas y desplazamientos rítmicos.'],
      sumativa: ['Presentación grupal de una secuencia motriz rítmica de 4 movimientos.'],
    },
    ejesTransversalesSugeridos: ['Inclusión y Atención a la Diversidad'],
    recursosSugeridos: ['Cinta adhesiva o tiza para líneas', 'Parlante o palmas rítmicas'],
    semanaSugerida: {
      inicio: 'Movilidad articular y juego de orientación derecha-izquierda.',
      desarrollo: 'Caminata en equilibrio y creación de secuencia rítmica en tríos.',
      cierre: 'Presentación de secuencias y vuelta a la calma.',
      evidencia: 'Secuencia rítmica ejecutada en equipo.',
      criterio: 'Control postural, lateralidad y sincronización rítmica.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g3-edf-t2-02',
    codigo: 'EDF-3-T2-02',
    grado: 3,
    asignaturaId: 'edfisica',
    trimestre: 2,
    area: 'Bailes y Danzas Folklóricos',
    objetivo:
      'Ejecuta pasos básicos y desplazamientos de bailes folclóricos panameños valorando su origen cultural, vestimenta y sentido de identidad.',
    competencias: ['Cultural y Artística', 'Social y Ciudadana'],
    dfa: [
      'Coordina pasos básicos folclóricos al ritmo de la música regional.',
      'Valora las danzas y trajes típicos como patrimonio panameño.',
    ],
    contenidos: {
      conceptual: 'Concepto de folclore. Pasos básicos y desplazamientos en bailes folclóricos panameños.',
      procedimental: 'Práctica de zapateo, paseo y vueltas en círculo o pareja siguiendo el compás.',
      actitudinal: 'Respeto y entusiasmo por las tradiciones culturales de Panamá.',
    },
    indicadores: [
      'Ejecuta pasos básicos siguiendo el ritmo musical.',
      'Mantiene postura y coordinación en desplazamientos grupales.',
    ],
    evaluacion: {
      diagnostica: ['Observación del seguimiento de pulso musical en ronda.'],
      formativa: ['Práctica guiada de paseo y giro básico.'],
      sumativa: ['Muestra coreográfica folclórica sencilla en grupo.'],
    },
    ejesTransversalesSugeridos: ['Cultura Nacional y Folklore Panameño'],
    recursosSugeridos: ['Música folclórica panameña', 'Espacio despejado'],
    semanaSugerida: {
      inicio: 'Escucha activa de música típica marcando el pulso con palmas.',
      desarrollo: 'Enseñanza progresiva de pasos básicos y formación en ronda.',
      cierre: 'Ejecución de coreografía corta y aplauso colectivo.',
      evidencia: 'Ejecución grupal del baile básico.',
      criterio: 'Ritmo, coordinación y actitud respetuosa.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g3-edf-t3-01',
    codigo: 'EDF-3-T3-01',
    grado: 3,
    asignaturaId: 'edfisica',
    trimestre: 3,
    area: 'Educación Deportiva',
    objetivo:
      'Desarrolla fundamentos técnicos iniciales de la malla deportiva de tercer grado en deportes colectivos e individuales (fútbol, baloncesto, béisbol, béisbol 5, voleibol, ajedrez, atletismo, gimnasia, natación y balonmano) practicando el juego limpio.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Socioemocional'],
    dfa: [
      'Aplica destrezas básicas de familiarización y control en juegos predeportivos.',
      'Respeta reglas sencillas y principios del juego limpio y cooperación.',
    ],
    contenidos: {
      conceptual:
        'Malla deportiva 3.º: fútbol (familiarización, superficies de contacto del pie y conducción), baloncesto (bote estático y en línea recta), béisbol y béisbol 5 (cuadro, recorrido de bases y kickball), voleibol (saque de seguridad y minivolibol), ajedrez (tablero, coordenadas y movimiento de piezas), atletismo (25–40 m partida alta, trote 2–3 min y Kids Athletics N1), gimnasia (rodamientos y voltereta al frente baja), natación (adaptación, flotación, patada y seguridad acuática) y balonmano (agarre, lanzamiento libre y recepción estática).',
      procedimental:
        'Práctica en circuitos y juegos predeportivos adaptados al contexto escolar; reconocimiento de coordenadas y piezas en ajedrez; carreras lineales y relevos lúdicos.',
      actitudinal: 'Juego limpio, respeto al compañero y constancia ante los retos deportivos.',
    },
    indicadores: [
      'Realiza conducción básica con el pie, bote en línea recta o recorrido de bases según la disciplina trabajada.',
      'Ejecuta salida alta en 25–40 m o trote continuo de 2–3 minutos siguiendo el ritmo.',
      'Identifica tablero, coordenadas y movimiento básico de las piezas de ajedrez.',
    ],
    evaluacion: {
      diagnostica: ['Exploración motriz de agarre, bote, conducción y seguridad en el área deportiva.'],
      formativa: ['Circuitos de estaciones con retroalimentación positiva por disciplina.'],
      sumativa: ['Festival predeportivo escolar integrando reglas básicas y juego limpio.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Población y Convivencia Pacífica',
      'Salud Mental y Bienestar Socioemocional',
    ],
    recursosSugeridos: ['Balones variados', 'Conos y colchonetas', 'Tableros de ajedrez escolar'],
    semanaSugerida: {
      inicio: 'Calentamiento articular y repaso de normas de juego limpio.',
      desarrollo: 'Estaciones alternadas: conducción de fútbol, bote de baloncesto, recorrido de bases/kickball y tablero de ajedrez.',
      cierre: 'Mini partido cooperativo y estiramiento guiado.',
      evidencia: 'Desempeño en estaciones predeportivas.',
      criterio: 'Control técnico básico y respeto a las reglas del juego limpio.',
      instrumento: 'Rúbrica',
    },
  },

  // =========================================================================
  // TECNOLOGÍAS E INFORMÁTICA — 3.º GRADO (Actualización 2026)
  // =========================================================================
  {
    id: 'g3-tec-t1-01',
    codigo: 'TEC-3-T1-01',
    grado: 3,
    asignaturaId: 'tecnologia',
    trimestre: 1,
    area: 'Ciudadanía y Cultura Digital',
    objetivo:
      'Aplica normas de uso, ergonomía y pausas activas, clasifica dispositivos de entrada, salida, almacenamiento y comunicación, y reconoce el uso seguro de la ciudadanía digital y el correo institucional Outlook.',
    competencias: ['Tratamiento de la Información y Competencia Digital', 'Social y Ciudadana'],
    dfa: [
      'Distingue dispositivos de entrada, salida, almacenamiento y comunicación.',
      'Aplica normas de ergonomía, seguridad digital y cortesía en el correo institucional.',
    ],
    contenidos: {
      conceptual:
        'Normas del aula de informática, ergonomía y pausas activas. Dispositivos de entrada, salida, almacenamiento y comunicación. Ciudadanía y seguridad digital. Correo institucional (Outlook).',
      procedimental:
        'Práctica de postura correcta y pausas activas; clasificación de periféricos; redacción guiada de un mensaje breve y respetuoso en correo institucional simulado o real.',
      actitudinal: 'Responsabilidad con el cuidado del equipo tecnológico y respeto en entornos digitales.',
    },
    indicadores: [
      'Adopta postura ergonómica y realiza pausas activas durante el trabajo con dispositivos.',
      'Clasifica periféricos en entrada, salida, almacenamiento y comunicación.',
      'Identifica reglas básicas de seguridad digital y partes de un correo institucional en Outlook.',
    ],
    evaluacion: {
      diagnostica: ['Diálogo: ¿Qué equipos tecnológicos usamos en la escuela y cómo los cuidamos?'],
      formativa: ['Juego de tarjetas clasificando periféricos por función.'],
      sumativa: ['Ficha ilustrada de dispositivos y borrador de correo escolar seguro.'],
    },
    ejesTransversalesSugeridos: [
      'Inteligencia Artificial y Ciudadanía Digital',
      'Educación para la Salud y Nutrición',
    ],
    recursosSugeridos: ['Equipos del aula', 'Tarjetas de dispositivos', 'Plantilla de correo institucional'],
    semanaSugerida: {
      inicio: 'Demostración de postura correcta frente al monitor y pausa activa de 2 minutos.',
      desarrollo: 'Clasificación de hardware y práctica de saludo, cuerpo y despedida en correo Outlook.',
      cierre: 'Puesta en común sobre contraseñas seguras y trato respetuoso en línea.',
      evidencia: 'Mapa de dispositivos y borrador de mensaje institucional.',
      criterio: 'Clasifica correctamente periféricos y aplica normas de seguridad y cortesía.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g3-tec-t2-01',
    codigo: 'TEC-3-T2-01',
    grado: 3,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Herramientas Digitales Creativas',
    objetivo:
      'Maneja el entorno digital del escritorio y la organización en carpetas, realiza búsquedas seguras y elabora narrativas digitales y cuentos multimedia sencillos.',
    competencias: ['Tratamiento de la Información y Competencia Digital', 'Cultural y Artística'],
    dfa: [
      'Organiza archivos escolares en carpetas con nombres claros en el escritorio.',
      'Crea cuentos multimedia breves integrando texto e imágenes de fuentes seguras.',
    ],
    contenidos: {
      conceptual:
        'Entorno digital y escritorio. Creación y organización de carpetas. Búsqueda segura de información. Narrativa digital y cuentos multimedia.',
      procedimental:
        'Organización de archivos en carpetas por asignatura; búsqueda guiada de imágenes seguras; creación de una presentación o cuento digital de 3 a 4 diapositivas.',
      actitudinal: 'Orden, creatividad y respeto por la autoría de las imágenes consultadas.',
    },
    indicadores: [
      'Crea carpetas y guarda archivos en la ubicación correspondiente.',
      'Distingue una búsqueda segura guiada de contenidos no apropiados.',
      'Produce un cuento multimedia breve integrando texto e ilustraciones.',
    ],
    evaluacion: {
      diagnostica: ['Exploración guiada de íconos del escritorio escolar.'],
      formativa: ['Práctica de creación de tres carpetas ("Español", "Matemática", "Naturales").'],
      sumativa: ['Cuento digital corto guardado en su carpeta correspondiente.'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital'],
    recursosSugeridos: ['Computadoras o tabletas', 'Presentador de diapositivas / editor de dibujo'],
    semanaSugerida: {
      inicio: 'Analogía entre ordenar cuadernos en la mochila y ordenar archivos en carpetas.',
      desarrollo: 'Creación de carpetas y diseño de un cuento multimedia de tres escenas.',
      cierre: 'Exposición breve de dos cuentos digitales en pantalla.',
      evidencia: 'Carpeta organizada y cuento multimedia terminado.',
      criterio: 'Orden digital, creatividad y coherencia narrativa.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g3-tec-t3-01',
    codigo: 'TEC-3-T3-01',
    grado: 3,
    asignaturaId: 'tecnologia',
    trimestre: 3,
    area: 'Pensamiento Computacional',
    objetivo:
      'Construye algoritmos cotidianos, identifica patrones, depura errores en secuencias de bloques (Scratch, mBlock, Code.org o Pilas Bloques) y diseña diagramas de flujo simples.',
    competencias: ['Tratamiento de la Información y Competencia Digital', 'Pensamiento Lógico-Matemático'],
    dfa: [
      'Ordena pasos lógicos y detecta errores (bugs) en secuencias sencillas.',
      'Representa soluciones cotidianas mediante diagramas de flujo simples.',
    ],
    contenidos: {
      conceptual:
        'Algoritmos cotidianos. Errores y depuración en bloques (Scratch, mBlock, Code.org). Patrones (Pilas Bloques). Diagramas de flujo simples.',
      procedimental:
        'Elaboración de recetas o pasos ordenados; depuración de secuencias erróneas; dibujo de un diagrama de flujo básico de inicio, pasos y fin.',
      actitudinal: 'Perseverancia al corregir errores y disposición al trabajo lógico colaborativo.',
    },
    indicadores: [
      'Escribe un algoritmo de al menos cinco pasos claros para una tarea cotidiana.',
      'Identifica y corrige un error en una secuencia de bloques.',
      'Representa un proceso sencillo con un diagrama de flujo básico.',
    ],
    evaluacion: {
      diagnostica: ['Juego desconectado: dar instrucciones exactas para moverse en cuadrícula.'],
      formativa: ['Reto en parejas para encontrar y corregir el paso equivocado en un algoritmo.'],
      sumativa: ['Diagrama de flujo simple y secuencia de bloques funcional (digital o en tarjetas).'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital'],
    recursosSugeridos: ['Scratch / mBlock / Code.org / Pilas Bloques', 'Tarjetas de flechas', 'Hojas para diagramas'],
    semanaSugerida: {
      inicio: 'Dinámica "El robot del aula" siguiendo instrucciones literales.',
      desarrollo: 'Depuración de secuencias con bloques o tarjetas y trazado del diagrama de flujo.',
      cierre: 'Reflexión grupal: ¿Por qué el error ayuda a mejorar una solución?',
      evidencia: 'Algoritmo depurado y diagrama de flujo simple.',
      criterio: 'Secuencia lógica correcta, depuración efectiva y claridad gráfica.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g3-tec-t1-02',
    codigo: 'TEC-3-T1-02',
    grado: 3,
    asignaturaId: 'tecnologia',
    trimestre: 1,
    area: 'Familia y Desarrollo Comunitario',
    objetivo:
      'Aplica hábitos básicos de orden, higiene, alimentación balanceada y convivencia responsable en el hogar y la escuela para el bienestar familiar.',
    competencias: ['Social y Ciudadana', 'Autonomía e Iniciativa Personal'],
    dfa: ['Reconoce tareas sencillas que contribuyen al orden, higiene y bienestar en casa.'],
    contenidos: {
      conceptual: 'Hogar saludable, organización de tareas familiares, higiene personal y elección de meriendas nutritivas.',
      procedimental: 'Elaboración de un plan semanal de colaboración doméstica e identificación de alimentos nutritivos.',
      actitudinal: 'Responsabilidad, respeto y cooperación con los miembros de la familia.',
    },
    indicadores: [
      'Propone hábitos de orden e higiene aplicables en el hogar y la escuela.',
      'Distingue meriendas nutritivas frente a opciones poco saludables.',
    ],
    evaluacion: {
      diagnostica: ['Conversación sobre cómo ayudan en casa después de clases.'],
      formativa: ['Clasificación de imágenes de meriendas saludables y no saludables.'],
      sumativa: ['Cartel de hábitos familiares y colaboración en el hogar.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Imágenes de alimentos', 'Cartulina y colores'],
    semanaSugerida: {
      inicio: 'Lluvia de ideas sobre tareas que podemos realizar según nuestra edad.',
      desarrollo: 'Armado del cuadro de responsabilidades semanales y selección de meriendas sanas.',
      cierre: 'Socialización de compromisos familiares.',
      evidencia: 'Plan semanal ilustrado de hábitos y colaboración.',
      criterio: 'Pertinencia de los hábitos y compromiso práctico.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g3-tec-t2-02',
    codigo: 'TEC-3-T2-02',
    grado: 3,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Agropecuaria',
    objetivo:
      'Reconoce la importancia de la jardinería y del ornato escolar, e identifica herramientas manuales básicas agrícolas, su uso seguro y mantenimiento.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Emprendimiento'],
    dfa: ['Identifica herramientas manuales básicas de jardinería y normas de seguridad para usarlas.'],
    contenidos: {
      conceptual: 'Jardinería básica y ornato escolar. Herramientas manuales agrícolas: uso y mantenimiento.',
      procedimental: 'Observación de plantas ornamentales; identificación y cuidado básico de herramientas manuales de jardín.',
      actitudinal: 'Laboriosidad, cuidado de las plantas y respeto por las normas de seguridad.',
    },
    indicadores: [
      'Explica la importancia del jardín escolar para embellecer y cuidar el ambiente.',
      'Nombra herramientas manuales básicas y describe su uso seguro.',
    ],
    evaluacion: {
      diagnostica: ['Observación del jardín escolar o plantas del entorno.'],
      formativa: ['Emparejamiento de tarjetas con herramientas agrícolas y su función.'],
      sumativa: ['Ficha ilustrada de herramientas manuales y cuidado de una planta ornamental.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Láminas de herramientas agrícolas', 'Macetas o jardín escolar'],
    semanaSugerida: {
      inicio: 'Visita breve a un área verde del plantel.',
      desarrollo: 'Identificación de plantas ornamentales y repaso de uso seguro de herramientas.',
      cierre: 'Siembra simbólica o riego responsable en equipo.',
      evidencia: 'Ficha ilustrada y registro de cuidado de planta.',
      criterio: 'Reconocimiento correcto de herramientas y hábitos de seguridad.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g3-tec-t3-02',
    codigo: 'TEC-3-T3-02',
    grado: 3,
    asignaturaId: 'tecnologia',
    trimestre: 3,
    area: 'Artes Industriales',
    objetivo:
      'Explora materiales cotidianos (papel, cartón, madera blanda y reciclables) y construye un objeto funcional aplicando normas básicas de seguridad y medición.',
    competencias: ['Autonomía e Iniciativa Personal', 'Emprendimiento', 'Cultural y Artística'],
    dfa: ['Diseña y construye un prototipo sencillo útil reutilizando materiales con seguridad.'],
    contenidos: {
      conceptual: 'Materiales y herramientas básicas seguras. Diseño funcional sencillo y reutilización.',
      procedimental: 'Bocetado, medición, recorte y ensamblaje seguro de un organizador escolar con cartón reciclado.',
      actitudinal: 'Orden, cuidado de los materiales, seguridad industrial básica y creatividad.',
    },
    indicadores: [
      'Sigue normas de seguridad al medir, recortar y unir materiales.',
      'Elabora un objeto funcional sencillo a partir de un boceto previo.',
    ],
    evaluacion: {
      diagnostica: ['Observación de objetos del aula hechos de cartón, plástico o madera.'],
      formativa: ['Revisión del boceto con medidas básicas antes del ensamblaje.'],
      sumativa: ['Prototipo terminado (portalápices u organizador) con explicación de su utilidad.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Cartón reciclado', 'Regla', 'Tijera escolar', 'Goma o cinta'],
    semanaSugerida: {
      inicio: 'Pregunta reto: ¿Cómo podemos crear un organizador útil con materiales que iban a la basura?',
      desarrollo: 'Boceto, medición y ensamblaje siguiendo normas de seguridad.',
      cierre: 'Exhibición de prototipos y evaluación de utilidad y acabado.',
      evidencia: 'Organizador funcional elaborado con material reciclado.',
      criterio: 'Seguridad, funcionalidad y limpieza del acabado.',
      instrumento: 'Rúbrica',
    },
  },
];
