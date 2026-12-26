import { ObjetivoCurricular } from '../types/meduca';

export const CURRICULUM_GRADE_5: ObjetivoCurricular[] = [
  // =========================================================================
  // ESPAÑOL — 5.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g5-esp-t1-01',
    codigo: 'ESP-5-T1-01',
    grado: 5,
    asignaturaId: 'espanol',
    trimestre: 1,
    area: 'Comunicación Oral y Escrita',
    objetivo:
      'Interpreta mensajes mixtos en señales viales, redacta textos descriptivos y aplica técnicas de comunicación oral en situaciones cotidianas para interactuar con claridad, respeto y coherencia.',
    competencias: ['Comunicativa', 'Social y Ciudadana'],
    dfa: [
      'Interpreta y clasifica señales viales preventivas, reglamentarias e informativas en contextos cotidianos.',
      'Redacta textos descriptivos (etopeya, prosopografía, retrato, autorretrato y topografía) y participa en entrevistas, exposiciones y argumentaciones orales.',
    ],
    contenidos: {
      conceptual:
        'Comunicación mixta y señales viales (preventivas, reglamentarias e informativas); Textos descriptivos: etopeya, prosopografía, retrato, autorretrato, topografía, conectores descriptivos y adjetivos físicos y emocionales; Técnicas de comunicación oral: la entrevista, la exposición oral y la argumentación oral (opinión, razones y conclusión)',
      procedimental:
        'Clasificación e interpretación de señales viales y elaboración de maqueta de señales escolares; Redacción de etopeyas, prosopografías, retratos, autorretratos y topografías en una mini revista; Planificación y ejecución de entrevistas, exposiciones y argumentaciones orales en mini debate',
      actitudinal:
        'Valoración de las señales viales para la seguridad ciudadana; Creatividad y respeto al describir personas y lugares; Escucha activa, cortesía y seguridad al expresarse en público',
    },
    indicadores: [
      'Clasifica señales viales preventivas, reglamentarias e informativas y explica su función social en la comunidad.',
      'Redacta textos descriptivos (etopeya, prosopografía, retrato, autorretrato y topografía) empleando conectores descriptivos y adjetivos físicos y emocionales.',
      'Participa en entrevistas, exposiciones y argumentaciones orales (opinión, razones y conclusión) aplicando pautas de entonación, coherencia y respeto.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas sobre señales observadas camino a la escuela y cómo describimos un lugar favorito.'],
      formativa: ['Clasificación de tarjetas viales y taller en parejas de retrato/autorretrato y guion de entrevista.'],
      sumativa: ['Exposición oral breve con apoyo visual y portafolio de textos descriptivos ilustrados.'],
    },
    ejesTransversalesSugeridos: [
      'Educación Vial y Prevención de Riesgos',
      'Educación en Población y Convivencia Pacífica',
    ],
    recursosSugeridos: ['Señales viales impresas o digitales', 'Plantilla de entrevista', 'Ejemplos de textos descriptivos'],
    semanaSugerida: {
      inicio: 'Observación de señales viales del entorno escolar y diálogo sobre el mensaje que transmiten.',
      desarrollo: 'Taller de redacción descriptiva (prosopografía, etopeya, retrato, topografía) y ensayo de entrevista.',
      cierre: 'Presentación oral de exposiciones y argumentaciones breves frente al grupo.',
      evidencia: 'Cuaderno de descripciones, mapa vial ilustrado y guion de entrevista.',
      criterio: 'Diferencia tipos de señales y descripciones; expone con claridad, volumen y respeto.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-esp-t1-02',
    codigo: 'ESP-5-T1-02',
    grado: 5,
    asignaturaId: 'espanol',
    trimestre: 1,
    area: 'Comunicación Oral y Escrita',
    objetivo:
      'Aplica normas ortográficas de mayúsculas, signos de puntuación y uso de grafemas (b, v, c, s, z, x, h) en párrafos y producciones escritas para garantizar claridad y corrección lingüística.',
    competencias: ['Comunicativa', 'Aprender a Aprender'],
    dfa: [
      'Aplica reglas de mayúsculas y signos de puntuación (punto, coma, punto y coma, dos puntos, raya y paréntesis) en párrafos coherentes.',
      'Emplea correctamente los grafemas b, v, c, s, z, x y h en sus escritos cotidianos.',
    ],
    contenidos: {
      conceptual:
        'Uso de la mayúscula: nombres propios, sobrenombres, seudónimos, títulos de obras artísticas y establecimientos comerciales; Signos de puntuación: el punto, la coma (vocativo, enumeración, explicaciones y elisión del verbo), el punto y coma (enumeraciones complejas y oraciones independientes), los dos puntos, la raya y los paréntesis; Uso correcto de los grafemas b, v, c, s, z, x y h; El párrafo: relación entre ideas, idea principal, ideas secundarias y coherencia',
      procedimental:
        'Corrección de mayúsculas en textos periodísticos y literarios; Aplicación de signos de puntuación y elisión del verbo en enumeraciones complejas, oraciones independientes y diálogos; Ejercitación contextualizada de grafemas b, v, c, s, z, x y h; Identificación y redacción de párrafos coherentes con idea principal y secundarias',
      actitudinal:
        'Responsabilidad y rigor al revisar la ortografía de sus textos; Valoración de la puntuación para evitar ambigüedades; Perseverancia en la mejora de la coherencia del párrafo',
    },
    indicadores: [
      'Aplica correctamente las mayúsculas en nombres propios, sobrenombres, seudónimos, títulos de obras artísticas y nombres de establecimientos comerciales.',
      'Utiliza punto, coma (vocativo, enumeración, explicaciones y elisión del verbo), punto y coma (enumeraciones complejas y oraciones independientes), dos puntos, raya y paréntesis en escritos propios.',
      'Escribe correctamente vocablos con b, v, c, s, z, x y h en contextos oracionales.',
      'Identifica y redacta párrafos coherentes diferenciando la relación entre la idea principal y las ideas secundarias.',
    ],
    evaluacion: {
      diagnostica: ['Dictado diagnóstico corto con palabras frecuentes de uso de b/v, c/s/z, x/h y signos básicos.'],
      formativa: ['Taller de edición en parejas para corregir mayúsculas, signos de puntuación y coherencia de párrafos.'],
      sumativa: ['Redacción de un texto de tres párrafos con idea principal subrayada y corrección ortográfica integral.'],
    },
    ejesTransversalesSugeridos: ['Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Tarjetas ortográficas', 'Fragmentos sin puntuación para editar', 'Diccionario escolar'],
    semanaSugerida: {
      inicio: 'Lectura comparativa de una misma oración con diferente puntuación para notar el cambio de sentido.',
      desarrollo: 'Prácticas guiadas de mayúsculas, grafemas problemáticos y construcción de párrafos.',
      cierre: 'Coevaluación con lista de cotejo ortográfica de un escrito personal.',
      evidencia: 'Texto redactado con idea principal destacada y revisión ortográfica.',
      criterio: 'Aplica reglas de mayúsculas, puntuación y grafemas con precisión.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g5-esp-t2-01',
    codigo: 'ESP-5-T2-01',
    grado: 5,
    asignaturaId: 'espanol',
    trimestre: 2,
    area: 'Comunicación Oral y Escrita',
    objetivo:
      'Produce textos publicitarios e informes de investigación aplicando el enriquecimiento léxico (parónimos, denotación y connotación) para comunicar ideas de forma persuasiva, objetiva y precisa.',
    competencias: ['Comunicativa', 'Tratamiento de la Información y Competencia Digital', 'Emprendimiento'],
    dfa: [
      'Analiza y elabora textos publicitarios integrando nombre, imágenes, descripción, marca y eslogan.',
      'Estructura informes de investigación sencillos y emplea parónimos, denotación y connotación con propiedad.',
    ],
    contenidos: {
      conceptual:
        'Textos publicitarios: nombre del producto o servicio, imágenes, descripción, marca, eslogan y análisis crítico de veracidad o exageración; El informe de investigación: concepto, características, partes o pasos y redacción objetiva de informes sencillos; Enriquecimiento léxico: parónimos, denotación y connotación',
      procedimental:
        'Análisis crítico de veracidad o exageración y diseño de anuncios publicitarios responsables con marca y eslogan; Investigación guiada, organización de datos y análisis y redacción de informes de investigación sencillos; Diferenciación de parónimos y de significados denotativos y connotativos en textos reales',
      actitudinal:
        'Sentido crítico frente a los mensajes publicitarios; Honestidad y orden al reportar hallazgos de investigación; Interés por ampliar el vocabulario personal',
    },
    indicadores: [
      'Elabora y analiza críticamente un texto publicitario integrando nombre del producto o servicio, imagen, descripción, marca y eslogan.',
      'Reconoce concepto, características y partes de un informe de investigación y redacta informes sencillos con portada, introducción, desarrollo, conclusiones y fuentes.',
      'Diferencia y usa correctamente palabras parónimas y distingue el sentido denotativo del connotativo.',
    ],
    evaluacion: {
      diagnostica: ['Análisis de anuncios escolares o comunitarios para reconocer eslogan y propósito.'],
      formativa: ['Borrador de informe de investigación por equipos y ejercicios de parónimos y connotación.'],
      sumativa: ['Presentación de campaña publicitaria educativa e informe escrito de investigación.'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital', 'Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Ejemplos de afiches publicitarios', 'Plantilla de informe escolar', 'Fichas de parónimos'],
    semanaSugerida: {
      inicio: 'Identificación de elementos de un anuncio real proyectado o impreso.',
      desarrollo: 'Diseño de anuncio educativo, elaboración de informe breve y taller de léxico.',
      cierre: 'Muestra de informes y socialización crítica de eslóganes.',
      evidencia: 'Afiche publicitario original e informe de investigación breve.',
      criterio: 'Integra los elementos del anuncio, estructura del informe y uso preciso del vocabulario.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-esp-t2-02',
    codigo: 'ESP-5-T2-02',
    grado: 5,
    asignaturaId: 'espanol',
    trimestre: 2,
    area: 'Estructura de la Lengua',
    objetivo:
      'Reconoce y emplea las categorías gramaticales (sustantivo, adjetivo, pronombre, verbo, conjunciones) y los conectores textuales para construir mensajes cohesionados y gramaticalmente correctos.',
    competencias: ['Comunicativa', 'Aprender a Aprender'],
    dfa: [
      'Clasifica sustantivos, adjetivos, pronombres, verbos (regulares e irregulares en tiempos simples) y conjunciones.',
      'Utiliza conectores de adición, contraste, secuencia, equivalencia, causa, consecuencia y finalidad.',
    ],
    contenidos: {
      conceptual:
        'El sustantivo: características, propios/comunes, concretos/abstractos, individuales/colectivos, género y número; El adjetivo: características, calificativos, determinativos, demostrativos, posesivos, indefinidos y numerales; El pronombre: concepto, características, personales, demostrativos y posesivos; El verbo: características, funciones, regulares e irregulares, tiempos simples (pasado, presente y futuro); Las conjunciones: concepto y características; Conectores textuales: concepto, adición, contraste, secuencia, equivalencia, causa, consecuencia y finalidad',
      procedimental:
        'Clasificación morfológica de sustantivos, adjetivos y pronombres y corrección del uso indebido del pronombre; Conjugación de verbos regulares e irregulares en tiempos simples; Enlace coherente de párrafos mediante conjunciones y conectores textuales',
      actitudinal:
        'Interés por la precisión gramatical en la producción oral y escrita; Valoración de los conectores para dar fluidez y lógica a sus textos',
    },
    indicadores: [
      'Clasifica sustantivos por sus características, clase, género y número en textos seleccionados.',
      'Identifica y emplea adjetivos calificativos y determinativos (demostrativos, posesivos, indefinidos y numerales).',
      'Reconoce pronombres personales, demostrativos y posesivos y corrige su uso indebido para evitar repeticiones.',
      'Identifica funciones del verbo y conjuga verbos regulares e irregulares en pasado, presente y futuro.',
      'Aplica conjunciones y conectores textuales de adición, contraste, secuencia, equivalencia, causa, consecuencia y finalidad.',
    ],
    evaluacion: {
      diagnostica: ['Juego de clasificación de palabras extraídas de una noticia breve.'],
      formativa: ['Tabla morfológica y taller de reescritura mejorando la cohesión con conectores.'],
      sumativa: ['Producción de un relato o texto expositivo destacando categorías gramaticales y conectores.'],
    },
    ejesTransversalesSugeridos: ['Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Tarjetas de colores por categoría gramatical', 'Muro de conectores textuales', 'Cuaderno de trabajo'],
    semanaSugerida: {
      inicio: 'Detección de palabras repetidas y verbos en un párrafo sin cohesión.',
      desarrollo: 'Práctica por estaciones de sustantivos, adjetivos, pronombres, verbos y conectores.',
      cierre: 'Socialización de textos mejorados con conectores y tiempos verbales coherentes.',
      evidencia: 'Guía morfológica resuelta y párrafo cohesionado con conectores subrayados.',
      criterio: 'Clasifica correctamente categorías variables y usa conectores pertinentes.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g5-esp-t2-03',
    codigo: 'ESP-5-T2-03',
    grado: 5,
    asignaturaId: 'espanol',
    trimestre: 2,
    area: 'Estructura de la Lengua',
    objetivo:
      'Analiza la estructura sintáctica de enunciados oracionales y no oracionales diferenciando sujeto (núcleo, simple/compuesto) y predicado (nominal y verbal) para redactar oraciones con sentido completo.',
    competencias: ['Comunicativa', 'Pensamiento Lógico-Matemático'],
    dfa: [
      'Distingue enunciados oracionales de no oracionales e identifica sujeto simple/compuesto y su núcleo.',
      'Diferencia predicado nominal (verbo copulativo y atributo) de predicado verbal en oraciones.',
    ],
    contenidos: {
      conceptual:
        'Los enunciados: concepto, oracionales (oraciones) y no oracionales (frases); El sujeto: concepto, grupos nominales, núcleo del sujeto, sujeto simple y compuesto; El predicado: concepto; Predicado nominal: concepto y elementos (verbo copulativo ser, estar, parecer y atributo); Predicado verbal: concepto y estructura',
      procedimental:
        'Diferenciación entre frases (no oracionales) y oraciones en títulos y textos; Identificación de grupos nominales, el sujeto, su núcleo y su clasificación en simple o compuesto; Análisis comparativo entre predicado nominal (verbo copulativo y atributo) y predicado verbal en oraciones propias',
      actitudinal:
        'Rigor en el análisis sintáctico; Disposición para revisar la claridad y sentido completo de sus oraciones',
    },
    indicadores: [
      'Distingue enunciados oracionales (oraciones) y no oracionales (frases) en contextos reales (titulares, diálogos, carteles).',
      'Identifica grupos nominales, el núcleo del sujeto y clasifica sujetos simples y compuestos.',
      'Diferencia el predicado nominal (verbo copulativo ser, estar o parecer y atributo) del predicado verbal y redacta ejemplos.',
    ],
    evaluacion: {
      diagnostica: ['Clasificación rápida de titulares de prensa en frases y oraciones.'],
      formativa: ['Análisis sintáctico por colores (sujeto, núcleo, verbo copulativo/atributo, predicado verbal).'],
      sumativa: ['Taller escrito de análisis sintáctico y creación de oraciones variadas.'],
    },
    ejesTransversalesSugeridos: ['Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Titulares impresos', 'Marcadores de colores', 'Fichas de oraciones'],
    semanaSugerida: {
      inicio: 'Comparación entre letreros breves (enunciados no oracionales) y oraciones completas.',
      desarrollo: 'Modelado y práctica de sujeto simple/compuesto y predicado nominal/verbal.',
      cierre: 'Puesta en común de ejemplos creados por los equipos.',
      evidencia: 'Cuadro de análisis sintáctico y redacción de oraciones clasificadas.',
      criterio: 'Identifica correctamente sujeto, núcleo y tipo de predicado.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g5-esp-t3-01',
    codigo: 'ESP-5-T3-01',
    grado: 5,
    asignaturaId: 'espanol',
    trimestre: 3,
    area: 'Comprensión Lectora',
    objetivo:
      'Comprende textos literarios, no literarios y multimodales en los niveles literal, inferencial y crítico, apoyándose en paratextos, organizadores gráficos, fuentes de información y diccionarios virtuales.',
    competencias: ['Comunicativa', 'Tratamiento de la Información y Competencia Digital', 'Aprender a Aprender'],
    dfa: [
      'Aplica estrategias de comprensión lectora en los niveles literal, inferencial y crítico.',
      'Utiliza paratextos, líneas de tiempo, mapas mentales, diversas fuentes y diccionarios virtuales para organizar información.',
    ],
    contenidos: {
      conceptual:
        'Lectura comprensiva de textos continuos y discontinuos: niveles literal, inferencial y crítico; Paratextos: contraportada, sinopsis, diagramas, esquemas y mapas; Textos literarios y no literarios: propósito y tipo de lenguaje; Organizadores gráficos: línea de tiempo y mapa mental; Fuentes de información: libros, periódicos, revistas y fuentes electrónicas; El diccionario: características, uso físico y virtual con criterio ético; Tipología textual: textos multimodales',
      procedimental:
        'Formulación de preguntas literales, inferenciales y críticas sobre textos continuos y discontinuos; Predicción e interpretación a partir de contraportadas, sinopsis, diagramas, esquemas y mapas; Comparación de propósito y lenguaje entre textos literarios, no literarios y multimodales; Elaboración de líneas de tiempo y mapas mentales; Búsqueda ética en fuentes impresas y electrónicas y consulta en diccionario físico y virtual',
      actitudinal:
        'Gusto por la lectura autónoma y crítica; Ética y responsabilidad al consultar y citar fuentes digitales; Valoración de los organizadores gráficos como técnicas de estudio',
    },
    indicadores: [
      'Responde con evidencia textual preguntas de nivel literal, inferencial y crítico en textos continuos y discontinuos.',
      'Interpreta paratextos (contraportada, sinopsis, diagramas, esquemas y mapas) para anticipar y comprender el contenido.',
      'Diferencia textos literarios y no literarios según su propósito y tipo de lenguaje, y reconoce textos multimodales.',
      'Organiza información relevante mediante líneas de tiempo y mapas mentales.',
      'Consulta libros, periódicos, revistas, fuentes electrónicas y diccionarios físicos o virtuales con uso ético y criterio de confiabilidad.',
    ],
    evaluacion: {
      diagnostica: ['Exploración de la contraportada y sinopsis de un libro para predecir su contenido.'],
      formativa: ['Estación de lectura de tres niveles y construcción colaborativa de línea de tiempo y mapa mental.'],
      sumativa: ['Ficha integral de comprensión de un texto multimodal con fuentes verificadas.'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital', 'Cultura Nacional y Folklore Panameño'],
    recursosSugeridos: ['Libros de biblioteca de aula', 'Infografías y textos multimodales', 'Diccionario impreso y virtual'],
    semanaSugerida: {
      inicio: 'Activación de saberes a partir de los paratextos de un texto seleccionado.',
      desarrollo: 'Lectura guiada literal/inferencial/crítica y síntesis en línea de tiempo o mapa mental.',
      cierre: 'Comparación de hallazgos consultados en fuentes impresas y diccionario virtual.',
      evidencia: 'Línea de tiempo, mapa mental y guía de comprensión en tres niveles.',
      criterio: 'Extrae ideas, infiere y valora críticamente apoyado en paratextos y fuentes confiables.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-esp-t3-02',
    codigo: 'ESP-5-T3-02',
    grado: 5,
    asignaturaId: 'espanol',
    trimestre: 3,
    area: 'Apreciación y Creación Literaria',
    objetivo:
      'Aprecia y crea textos lúdicos, narrativos, poéticos y dramáticos identificando recursos literarios (aliteración y onomatopeya) y elementos teatrales para desarrollar la sensibilidad estética y la creatividad.',
    competencias: ['Comunicativa', 'Cultural y Artística', 'Socioemocional'],
    dfa: [
      'Identifica estructura y enseñanza en refranes, novelas breves, mitos, cuentos (realista y fantástico), fábulas y leyendas.',
      'Crea poemas/acrósticos con rima, ritmo, aliteración y onomatopeya, y representa guiones dramáticos.',
    ],
    contenidos: {
      conceptual:
        'Textos lúdicos: concepto y características de los refranes; Textos narrativos: novela breve o fragmentada, mitos (fenómenos naturales y creencias), cuento realista y fantástico, fábula (inicio, nudo, desenlace y moraleja) y leyenda (análisis y narración oral); La poesía: concepto, características, verso, estrofa, rima consonante y asonante, ritmo y acrósticos; Figuras literarias: concepto, características, aliteración y onomatopeya; Textos dramáticos y guion teatral: personajes, diálogos, monólogos y acotaciones; Puesta en escena y organización de obras teatrales: actores, personajes, público, escenario, escenografía y vestuario',
      procedimental:
        'Interpretación de refranes y análisis comparativo de novela breve, mitos, cuentos realistas/fantásticos, fábulas y narración oral de leyendas panameñas; Composición de poemas cortos y acrósticos identificando versos, estrofas, rimas, aliteraciones y onomatopeyas; Escritura y organización de un guion teatral con diálogos, monólogos y acotaciones y su puesta en escena con escenografía y vestuario',
      actitudinal:
        'Disfrute de la lectura literaria y respeto por las tradiciones orales de Panamá; Expresión creativa de emociones; Trabajo colaborativo y empatía durante la puesta en escena',
    },
    indicadores: [
      'Interpreta refranes y distingue características de novela breve, mitos (fenómenos naturales o creencias), cuentos realistas y fantásticos, fábulas (estructura y moraleja) y leyendas.',
      'Analiza versos, estrofas, rima consonante y asonante y ritmo, y redacta acrósticos y poemas breves.',
      'Reconoce y crea ejemplos de aliteración y onomatopeya en textos poéticos y narrativos.',
      'Elabora guiones dramáticos (personajes, diálogos, monólogos y acotaciones) y organiza su puesta en escena considerando actores, público, escenario, escenografía y vestuario.',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio sobre refranes y leyendas conocidas en la familia y comunidad.'],
      formativa: ['Taller de rima, acrósticos y análisis sonoro de aliteraciones y onomatopeyas.'],
      sumativa: ['Antología literaria ilustrada y puesta en escena de un guion teatral breve.'],
    },
    ejesTransversalesSugeridos: ['Cultura Nacional y Folklore Panameño', 'Salud Mental y Bienestar Socioemocional'],
    recursosSugeridos: ['Antología de cuentos, fábulas y leyendas panameñas', 'Poemas infantiles', 'Vestuario sencillo para dramatización'],
    semanaSugerida: {
      inicio: 'Recital breve de refranes y escucha expresiva de un mito o leyenda panameña.',
      desarrollo: 'Creación de poemas/acrósticos con figuras sonoras y ensayo de guion dramático en equipos.',
      cierre: 'Festival literario de aula con declamación y dramatización.',
      evidencia: 'Producción poética/narrativa y participación en la puesta en escena.',
      criterio: 'Aplica estructura del género, recursos sonoros y expresividad escénica.',
      instrumento: 'Rúbrica analítica',
    },
  },

  // =========================================================================
  // MATEMÁTICA — 5.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g5-mat-t1-01',
    codigo: 'MAT-5-T1-01',
    grado: 5,
    asignaturaId: 'matematica',
    trimestre: 1,
    area: 'Aritmética',
    objetivo:
      'Aplica múltiplos, divisores, criterios de divisibilidad, números primos y compuestos, m.c.m. y m.c.d. en la resolución de problemas cotidianos con razonamiento lógico.',
    competencias: ['Pensamiento Lógico-Matemático', 'Aprender a Aprender'],
    dfa: [
      'Aplica criterios de divisibilidad (2, 3, 5, 7 y unidad seguida de ceros) y clasifica números primos y compuestos con la Criba de Eratóstenes.',
      'Descompone números en factores primos para calcular m.c.m. y m.c.d. en problemas reales.',
    ],
    contenidos: {
      conceptual:
        'Múltiplos, divisores y factores de un número natural; Criterios de divisibilidad entre 2, 3, 5, 7 y la unidad seguida de ceros; Números primos y compuestos y Criba de Eratóstenes; Descomposición en factores primos: mínimo común múltiplo (m.c.m.) y máximo común divisor (m.c.d.)',
      procedimental:
        'Cálculo de múltiplos y divisores y verificación mediante criterios de divisibilidad; Construcción y uso de la Criba de Eratóstenes para identificar números primos; Factorización prima y resolución de problemas usando m.c.m. y m.c.d.',
      actitudinal:
        'Orden, perseverancia y verificación de resultados; Valoración de la utilidad de la divisibilidad en repartos y horarios cotidianos',
    },
    indicadores: [
      'Identifica múltiplos, divisores y factores y aplica criterios de divisibilidad entre 2, 3, 5, 7 y potencias de 10.',
      'Distingue números primos de compuestos utilizando la Criba de Eratóstenes.',
      'Descompone números en factores primos y resuelve problemas aplicando m.c.m. y m.c.d.',
    ],
    evaluacion: {
      diagnostica: ['Cálculo mental de tablas de multiplicar y divisiones exactas.'],
      formativa: ['Construcción de la Criba de Eratóstenes en cuadrícula y retos grupales de divisibilidad.'],
      sumativa: ['Resolución de problemas contextualizados de coincidencia de horarios (m.c.m.) y repartos iguales (m.c.d.).'],
    },
    ejesTransversalesSugeridos: ['Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Tabla del 1 al 100 (Criba de Eratóstenes)', 'Tarjetas numéricas', 'Guía de problemas'],
    semanaSugerida: {
      inicio: 'Problema cotidiano sobre coincidencias de buses o turnos para introducir múltiplos.',
      desarrollo: 'Criterios de divisibilidad, Criba de Eratóstenes y descomposición en factores primos.',
      cierre: 'Socialización de estrategias para elegir cuándo usar m.c.m. o m.c.d.',
      evidencia: 'Criba completa y problemas resueltos paso a paso.',
      criterio: 'Aplica correctamente divisibilidad, factorización prima, m.c.m. y m.c.d.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-mat-t1-02',
    codigo: 'MAT-5-T1-02',
    grado: 5,
    asignaturaId: 'matematica',
    trimestre: 1,
    area: 'Aritmética',
    objetivo:
      'Resuelve operaciones de adición, sustracción, multiplicación y división con fracciones heterogéneas y números mixtos empleando representaciones gráficas y algoritmos precisos.',
    competencias: ['Pensamiento Lógico-Matemático', 'Aprender a Aprender'],
    dfa: [
      'Suma y resta fracciones heterogéneas y números mixtos usando el m.c.m. de denominadores.',
      'Multiplica y divide fracciones y números mixtos simplificando resultados a su mínima expresión.',
    ],
    contenidos: {
      conceptual:
        'Adición y sustracción de fracciones heterogéneas y números mixtos; Multiplicación de fracciones y números mixtos; División de fracciones y números mixtos',
      procedimental:
        'Representación pictórica y cálculo de sumas y restas de fracciones heterogéneas mediante m.c.m.; Multiplicación de fracciones con simplificación previa o final; División de fracciones aplicando el inverso multiplicativo en problemas contextualizados',
      actitudinal:
        'Rigor en la simplificación de resultados; Autonomía y colaboración al explicar procedimientos con fracciones',
    },
    indicadores: [
      'Resuelve adiciones y sustracciones de fracciones heterogéneas y números mixtos simplificando el resultado.',
      'Aplica el algoritmo de multiplicación de fracciones y números mixtos en situaciones cotidianas.',
      'Resuelve divisiones de fracciones y números mixtos comprobando sus respuestas.',
    ],
    evaluacion: {
      diagnostica: ['Representación de fracciones equivalentes y números mixtos con tiras fraccionarias.'],
      formativa: ['Taller manipulativo de recetas y medidas utilizando sumas, restas, productos y cocientes de fracciones.'],
      sumativa: ['Prueba práctica de problemas cotidianos con las cuatro operaciones con fracciones y mixtos.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Tiras o discos de fracciones', 'Recetas adaptadas', 'Cuaderno de ejercicios'],
    semanaSugerida: {
      inicio: 'Situación real con ingredientes de una receta expresados en fracciones y mixtos.',
      desarrollo: 'Práctica graduada de suma/resta (con m.c.m.), multiplicación y división de fracciones.',
      cierre: 'Verificación en parejas de resultados simplificados y justificación del método.',
      evidencia: 'Problemas resueltos con representación gráfica y cálculo algorítmico.',
      criterio: 'Opera y simplifica correctamente fracciones heterogéneas y mixtos.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g5-mat-t2-01',
    codigo: 'MAT-5-T2-01',
    grado: 5,
    asignaturaId: 'matematica',
    trimestre: 2,
    area: 'Aritmética',
    objetivo:
      'Establece equivalencias entre fracciones y números decimales (finitos e infinitos periódicos), redondea decimales y resuelve operaciones básicas con precisión en contextos reales.',
    competencias: ['Pensamiento Lógico-Matemático', 'Emprendimiento'],
    dfa: [
      'Convierte fracciones a decimales y decimales finitos (hasta milésimas) e infinitos periódicos a fracciones.',
      'Resuelve suma, resta, multiplicación y división de decimales redondeando a décima, centésima y milésima.',
    ],
    contenidos: {
      conceptual:
        'Equivalencia entre decimales finitos (hasta milésimas) y fracciones; Conversión de fracción a decimal y decimales infinitos periódicos a fracción; Operaciones con decimales: suma, resta, multiplicación y división; Redondeo de números decimales a la décima, centésima y milésima',
      procedimental:
        'Conversión bidireccional entre fracciones, decimales finitos e infinitos periódicos; Cálculo de suma, resta, multiplicación y división con decimales alineando el valor posicional; Aplicación de reglas de redondeo en precios, medidas y resultados de división',
      actitudinal:
        'Exactitud al ubicar el punto decimal; Responsabilidad al estimar y comprobar costos y medidas reales',
    },
    indicadores: [
      'Establece equivalencias entre fracciones, decimales finitos (hasta milésimas) y decimales infinitos periódicos.',
      'Resuelve adiciones, sustracciones, multiplicaciones y divisiones con números decimales en problemas reales.',
      'Redondea correctamente números decimales a la décima, centésima y milésima según el contexto.',
    ],
    evaluacion: {
      diagnostica: ['Lectura y comparación de precios con decimales en etiquetas escolares.'],
      formativa: ['Tablas de conversión fracción ↔ decimal y ejercicios de simulación de compras.'],
      sumativa: ['Resolución de situaciones de presupuesto, cambio y medición con operaciones y redondeo decimal.'],
    },
    ejesTransversalesSugeridos: ['Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Tabla de valor posicional decimal', 'Recibos/etiquetas simuladas', 'Recta numérica'],
    semanaSugerida: {
      inicio: 'Comparación de ½, 0.5 y ⅓, 0.333… mediante repartos iguales.',
      desarrollo: 'Conversiones fracción/decimal, las cuatro operaciones con decimales y reglas de redondeo.',
      cierre: 'Debate sobre cuándo redondear a décima, centésima o milésima.',
      evidencia: 'Tabla de equivalencias y problemas de cálculo decimal verificados.',
      criterio: 'Convierte, opera y redondea decimales con exactitud posicional.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-mat-t2-02',
    codigo: 'MAT-5-T2-02',
    grado: 5,
    asignaturaId: 'matematica',
    trimestre: 2,
    area: 'Álgebra',
    objetivo:
      'Identifica, describe y extiende patrones en secuencias numéricas formadas por multiplicación y división para predecir términos y resolver retos matemáticos.',
    competencias: ['Pensamiento Lógico-Matemático', 'Aprender a Aprender'],
    dfa: [
      'Reconoce la regla de formación multiplicativa o divisoria en secuencias numéricas y halla términos faltantes.',
    ],
    contenidos: {
      conceptual:
        'Patrones de secuencias numéricas con multiplicación; Patrones de secuencias numéricas con división; Regla de formación y predicción de términos faltantes',
      procedimental:
        'Exploración de secuencias crecientes y decrecientes para hallar la razón constante; Completación y creación de secuencias numéricas con multiplicación y división; Justificación oral y escrita de la regla encontrada',
      actitudinal:
        'Curiosidad por descubrir regularidades numéricas; Perseverancia al comprobar la regla en varios términos',
    },
    indicadores: [
      'Identifica la regla de formación en secuencias numéricas multiplicativas y divisorias.',
      'Completa y construye secuencias numéricas prediciendo términos faltantes y justifica su procedimiento.',
    ],
    evaluacion: {
      diagnostica: ['Reto breve de adivinar el siguiente número en series dobles, triples y mitades.'],
      formativa: ['Trabajo en parejas diseñando y resolviendo secuencias numéricas en tarjetas.'],
      sumativa: ['Análisis y resolución de problemas contextualizados con patrones multiplicativos y divisorios.'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital'],
    recursosSugeridos: ['Tarjetas de secuencias', 'Tablas numéricas', 'Cuaderno de práctica'],
    semanaSugerida: {
      inicio: 'Situación de ahorro que se duplica o reparto sucesivo a la mitad.',
      desarrollo: 'Identificación de la razón multiplicativa/divisoria y creación de patrones propios.',
      cierre: 'Intercambio de retos entre equipos y validación colectiva.',
      evidencia: 'Colección de secuencias resueltas con su regla explicada.',
      criterio: 'Determina correctamente la regla y predice términos con precisión.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g5-mat-t2-03',
    codigo: 'MAT-5-T2-03',
    grado: 5,
    asignaturaId: 'matematica',
    trimestre: 2,
    area: 'Sistema de Medidas',
    objetivo:
      'Convierte unidades de área en el Sistema Internacional y unidades de longitud, masa y capacidad entre el Sistema Inglés y el Sistema Internacional para resolver situaciones de la vida diaria.',
    competencias: ['Pensamiento Lógico-Matemático', 'Conocimiento e Interacción con el Mundo Físico'],
    dfa: [
      'Realiza conversiones de área en SI (m², múltiplos y submúltiplos).',
      'Convierte medidas de longitud, masa y capacidad del Sistema Inglés y establece equivalencias con el Sistema Internacional.',
    ],
    contenidos: {
      conceptual:
        'Unidades de área en el Sistema Internacional: m², múltiplos, submúltiplos y equivalencias; Longitud en el Sistema Inglés: pulgada, pie, yarda, milla y equivalencias SI; Masa en el Sistema Inglés: onza, libra, quintal y equivalencias SI; Capacidad en el Sistema Inglés: onza fluida, pinta, cuarto, galón y equivalencias con el litro SI',
      procedimental:
        'Conversión y equivalencias entre múltiplos y submúltiplos del m²; Medición y conversión de longitud, masa y capacidad dentro del Sistema Inglés; Aplicación de factores de equivalencia entre el Sistema Internacional y el Sistema Inglés en contextos de Panamá',
      actitudinal:
        'Precisión al utilizar instrumentos y factores de conversión; Valoración del uso correcto de ambos sistemas en el comercio y el hogar',
    },
    indicadores: [
      'Convierte unidades de área entre el metro cuadrado, sus múltiplos y submúltiplos aplicando equivalencias.',
      'Aplica equivalencias de longitud entre pulgada, pie, yarda, milla y unidades del SI.',
      'Resuelve conversiones de masa (onza, libra, quintal) y capacidad (onza fluida, pinta, cuarto, galón) entre ambos sistemas y el litro SI.',
    ],
    evaluacion: {
      diagnostica: ['Lectura de etiquetas de productos en supermercados (onzas, libras, litros, galones, pulgadas).'],
      formativa: ['Laboratorio de medición comparativa del aula y recipientes en SI y Sistema Inglés.'],
      sumativa: ['Resolución de problemas contextualizados de área, longitud, masa y capacidad.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Cinta métrica en cm y pulgadas', 'Envases graduados', 'Tabla de factores de conversión'],
    semanaSugerida: {
      inicio: 'Observación de envases y reglas con medidas en ambos sistemas.',
      desarrollo: 'Prácticas de conversión de área en SI y de longitud, masa y capacidad SI ↔ Inglés.',
      cierre: 'Comparación de resultados y elección de la unidad más conveniente.',
      evidencia: 'Tabla de mediciones reales y guía de conversiones resuelta.',
      criterio: 'Aplica correctamente los factores de conversión y selecciona unidades pertinentes.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g5-mat-t3-01',
    codigo: 'MAT-5-T3-01',
    grado: 5,
    asignaturaId: 'matematica',
    trimestre: 3,
    area: 'Geometría',
    objetivo:
      'Identifica secciones circulares, clasifica y construye triángulos, aplica la suma de ángulos internos de triángulos y cuadriláteros, y calcula el volumen de paralelepípedos.',
    competencias: ['Pensamiento Lógico-Matemático', 'Cultural y Artística'],
    dfa: [
      'Reconoce sector, segmento, semicírculo, corona y trapecio circular; clasifica y construye triángulos por lados y ángulos.',
      'Aplica las sumas de ángulos internos (180° triángulo, 360° cuadrilátero) y calcula volumen de cubos y prismas rectangulares.',
    ],
    contenidos: {
      conceptual:
        'Secciones circulares: sector, segmento, semicírculo, corona y trapecio circular; Triángulos: clasificación por lados y ángulos, construcción y presencia en estructuras; Ángulos internos y externos: suma 180° en triángulos y 360° en cuadriláteros; Paralelepípedos: volumen de cubos y prismas rectangulares',
      procedimental:
        'Trazo y etiquetado de secciones circulares con compás; Clasificación y construcción de triángulos con regla, compás y transportador; Cálculo de ángulos faltantes en triángulos y cuadriláteros; Cálculo del volumen de cubos y prismas rectangulares usando V = largo × ancho × alto',
      actitudinal:
        'Cuidado y precisión en el manejo de instrumentos geométricos; Apreciación de la geometría en la arquitectura y objetos cotidianos',
    },
    indicadores: [
      'Identifica y dibuja sector, segmento, semicírculo, corona y trapecio circular.',
      'Clasifica triángulos según sus lados y ángulos y los construye usando instrumentos geométricos.',
      'Determina ángulos desconocidos aplicando la suma de 180° en triángulos y 360° en cuadriláteros.',
      'Calcula el volumen de cubos y prismas rectangulares en problemas contextualizados.',
    ],
    evaluacion: {
      diagnostica: ['Identificación de figuras circulares y triangulares en fotos del entorno escolar.'],
      formativa: ['Taller de construcción con compás y transportador y armado de cajas cúbicas/prismáticas.'],
      sumativa: ['Proyecto geométrico: lámina de secciones circulares, triángulos y cálculo de volumen de envases reales.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Juego geométrico (regla, escuadra, compás, transportador)', 'Cajas recicladas', 'Cubos unitarios'],
    semanaSugerida: {
      inicio: 'Exploración de estructuras triangulares (puentes, techos) y formas circulares.',
      desarrollo: 'Trazo de secciones circulares, triángulos, cálculo de ángulos y volumen de paralelepípedos.',
      cierre: 'Exposición breve de las cajas medidas con sus cálculos de volumen.',
      evidencia: 'Construcciones geométricas y guía de ángulos y volúmenes.',
      criterio: 'Traza con precisión y aplica correctamente las propiedades angulares y la fórmula de volumen.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-mat-t3-02',
    codigo: 'MAT-5-T3-02',
    grado: 5,
    asignaturaId: 'matematica',
    trimestre: 3,
    area: 'Estadística y Probabilidad',
    objetivo:
      'Organiza e interpreta datos mediante tablas de frecuencia, gráficas circulares y medidas de tendencia central, y calcula probabilidades sencillas de eventos aleatorios.',
    competencias: ['Pensamiento Lógico-Matemático', 'Tratamiento de la Información y Competencia Digital'],
    dfa: [
      'Distingue variable, dato, población y muestra; elabora tablas de frecuencia absoluta/relativa, gráficas circulares y halla media, mediana y moda.',
      'Diferencia eventos determinísticos y aleatorios y calcula probabilidades como razón de casos favorables entre posibles.',
    ],
    contenidos: {
      conceptual:
        'Conceptos básicos: estadística, variable, dato, población y muestra; Frecuencia absoluta, frecuencia relativa y tabla de frecuencias; Gráficas circulares (pastel); Medidas de tendencia central: media, mediana y moda; Probabilidad: fenómenos determinísticos y aleatorios, seguro/posible/imposible y razón favorables/posibles',
      procedimental:
        'Recolección y tabulación de datos escolares identificando estadística, variable, dato, población, muestra, frecuencia absoluta y relativa; Construcción e interpretación de gráficas circulares y cálculo de media, mediana y moda; Clasificación de experimentos aleatorios y cálculo de probabilidad sencilla en fracciones',
      actitudinal:
        'Objetividad al interpretar información estadística; Valoración del análisis de datos y la probabilidad para tomar decisiones informadas',
    },
    indicadores: [
      'Define estadística e identifica variable, dato, población y muestra en encuestas escolares sencillas.',
      'Construye tablas de frecuencia absoluta y relativa y representa datos en gráficas circulares.',
      'Calcula e interpreta la media, mediana y moda de un conjunto de datos.',
      'Distingue eventos determinísticos y aleatorios, los clasifica en seguro/posible/imposible y calcula su probabilidad como razón.',
    ],
    evaluacion: {
      diagnostica: ['Encuesta rápida de preferencias del aula para introducir población, muestra y moda.'],
      formativa: ['Tabulación de frecuencias, cálculo de porcentajes/ángulos y experimentos con dados o fichas.'],
      sumativa: ['Mini investigación estadística presentada con tabla, gráfica circular, medidas centrales y probabilidad.'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital'],
    recursosSugeridos: ['Transportador y compás', 'Dados, monedas y bolsas con fichas de colores', 'Hoja de cálculo opcional'],
    semanaSugerida: {
      inicio: 'Encuesta breve sobre deportes o frutas favoritas del grado.',
      desarrollo: 'Tabla de frecuencias, gráfica circular, cálculo de media/mediana/moda y juegos de probabilidad.',
      cierre: 'Presentación de conclusiones basadas en evidencia numérica.',
      evidencia: 'Informe gráfico con tabla de frecuencias, pastel y experimentos de probabilidad.',
      criterio: 'Organiza datos con exactitud, calcula medidas centrales y expresa probabilidades correctamente.',
      instrumento: 'Rúbrica analítica',
    },
  },

  // =========================================================================
  // CIENCIAS SOCIALES — 5.º GRADO (Actualización Curricular MEDUCA 2026 — PANAMÁ)
  // =========================================================================
  {
    id: 'g5-soc-t1-01',
    codigo: 'SOC-5-T1-01',
    grado: 5,
    asignaturaId: 'sociales',
    trimestre: 1,
    area: 'Naturaleza y Sociedad en el Espacio',
    objetivo:
      'Ubica el espacio geográfico de Panamá en el mundo, analiza sus aspectos físicos, su división político-administrativa y aplica medidas de gestión integral de riesgos en el centro educativo.',
    competencias: ['Social y Ciudadana', 'Conocimiento e Interacción con el Mundo Físico'],
    dfa: [
      'Localiza Panamá mediante coordenadas geográficas (latitud y longitud) e identifica su forma, superficie, límites y puntos extremos.',
      'Describe el relieve, costas, hidrografía, clima, vegetación, fauna, división política (provincias, comarcas, distritos y corregimientos) y protocolos de gestión de riesgos.',
    ],
    contenidos: {
      conceptual:
        'Espacio geográfico de Panamá en el mundo: coordenadas (latitud y longitud), posición global y regional, forma, superficie, límites y puntos extremos; Aspectos físicos de Panamá: relieve, accidentes costeros, hidrografía (vertientes Caribe y Pacífico), clima, vegetación/bosques y fauna; División político-administrativa: provincias, comarcas, distritos, corregimientos y características físicas, económicas y culturales; Gestión integral de riesgos: plan de gestión de riesgos y desastres y plan de contingencia',
      procedimental:
        'Localización de Panamá en mapas y globos terráqueos usando latitud y longitud; Representación cartográfica del relieve, accidentes costeros, ríos de ambas vertientes, climas y división política con sus características físicas, económicas y culturales; Elaboración y práctica de un plan escolar de gestión de riesgos y desastres y plan de contingencia',
      actitudinal:
        'Orgullo por la riqueza geográfica de Panamá; Compromiso con la conservación de los bosques y ríos; Responsabilidad y calma durante simulacros escolares',
    },
    indicadores: [
      'Ubica a Panamá mediante coordenadas de latitud y longitud y señala su posición global, regional, forma, superficie, límites y puntos extremos.',
      'Describe el relieve, accidentes costeros, hidrografía (vertientes del Caribe y Pacífico), clima, vegetación/bosques y fauna de Panamá.',
      'Identifica la división política en provincias, comarcas, distritos y corregimientos y compara sus características físicas, económicas y culturales.',
      'Aplica el plan de gestión integral de riesgos y desastres y el plan de contingencia en el centro educativo.',
    ],
    evaluacion: {
      diagnostica: ['Exploración del mapa de Panamá para reconocer la provincia, comarca y límites.'],
      formativa: ['Mapa físico-político rotulado y recorrido guiado de rutas de evacuación del plantel.'],
      sumativa: ['Atlas escolar de Panamá y participación en simulacro de gestión de riesgos.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible', 'Educación Vial y Prevención de Riesgos'],
    recursosSugeridos: ['Mapa físico y político de Panamá', 'Globo terráqueo', 'Croquis de evacuación escolar'],
    semanaSugerida: {
      inicio: 'Ubicación de Panamá en el mapamundi destacando su posición geográfica privilegiada.',
      desarrollo: 'Trabajo cartográfico con relieve, vertientes, climas, provincias/comarcas y zonas seguras escolares.',
      cierre: 'Puesta en común del mapa de riesgos escolar y atlas de Panamá.',
      evidencia: 'Atlas o mapas rotulados y ficha de medidas de prevención escolar.',
      criterio: 'Ubica correctamente coordenadas, aspectos físicos, división política y rutas seguras.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-soc-t2-01',
    codigo: 'SOC-5-T2-01',
    grado: 5,
    asignaturaId: 'sociales',
    trimestre: 2,
    area: 'Interacción del Ser Humano con el Ambiente Natural y Social',
    objetivo:
      'Valora la diversidad étnica y cultural de la población panameña y reconoce la función de las instituciones públicas nacionales y organismos internacionales que protegen los derechos humanos.',
    competencias: ['Social y Ciudadana', 'Cultural y Artística'],
    dfa: [
      'Identifica los grupos étnicos que conforman la población panameña (originarios, afrodescendientes y otras etnias) y los procesos migratorios.',
      'Explica las funciones de la Defensoría del Pueblo, Órgano Judicial, Ministerio Público y organismos internacionales de derechos humanos.',
    ],
    contenidos: {
      conceptual:
        'Población panameña: grupos étnicos, población originaria, afrodescendientes (coloniales, afroantillanos y afropanameños), otras etnias, ubicación geográfica, aportes culturales y movimientos migratorios; Instituciones públicas de derechos: Defensoría del Pueblo, Órgano Judicial, Ministerio Público y sus funciones; Organismos internacionales de derechos en Panamá y sus funciones',
      procedimental:
        'Localización geográfica e investigación de los aportes culturales de los distintos grupos étnicos y movimientos migratorios en Panamá; Análisis de casos cotidianos para identificar funciones de la Defensoría del Pueblo, Órgano Judicial y Ministerio Público; Comparación de las funciones de organismos nacionales e internacionales de derechos en Panamá',
      actitudinal:
        'Respeto, tolerancia y rechazo a toda forma de discriminación; Valoración de la interculturalidad panameña y la defensa de la dignidad humana',
    },
    indicadores: [
      'Describe los grupos étnicos de Panamá (originarios, afrodescendientes y otras etnias), su ubicación geográfica, aportes y movimientos migratorios.',
      'Explica las funciones de la Defensoría del Pueblo, el Órgano Judicial y el Ministerio Público en la protección de derechos.',
      'Identifica organismos internacionales de derechos en Panamá y explica sus funciones.',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio sobre la diversidad cultural presente en la comunidad y la escuela.'],
      formativa: ['Cuadro de aportes culturales y análisis de situaciones de protección de derechos.'],
      sumativa: ['Mural intercultural de Panamá y esquema funcional de instituciones garantes de derechos.'],
    },
    ejesTransversalesSugeridos: ['Educación en Valores y Derechos Humanos', 'Inclusión y Atención a la Diversidad'],
    recursosSugeridos: ['Láminas culturales de Panamá', 'Material informativo sobre Defensoría del Pueblo', 'Noticias escolares'],
    semanaSugerida: {
      inicio: 'Diálogo sobre orígenes familiares y riqueza multicultural de Panamá.',
      desarrollo: 'Investigación de grupos étnicos y funciones de instituciones nacionales e internacionales.',
      cierre: 'Mesa redonda sobre respeto a los derechos humanos en la convivencia diaria.',
      evidencia: 'Mural intercultural y cuadro de instituciones protectoras.',
      criterio: 'Reconoce la diversidad étnica y explica con precisión el rol de cada institución.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g5-soc-t2-02',
    codigo: 'SOC-5-T2-02',
    grado: 5,
    asignaturaId: 'sociales',
    trimestre: 2,
    area: 'Interacción del Ser Humano con el Ambiente Natural y Social',
    objetivo:
      'Relaciona los recursos naturales de Panamá con las actividades económicas, el transporte, la importancia y ampliación del Canal de Panamá y las normas de circulación vial.',
    competencias: ['Social y Ciudadana', 'Emprendimiento', 'Conocimiento e Interacción con el Mundo Físico'],
    dfa: [
      'Clasifica recursos naturales y analiza sectores económicos, MIPYME, cooperativismo, emprendimiento y el papel del Canal de Panamá.',
      'Reconoce las funciones de la ATTT, la Ley 34 y practica normas de cultura y seguridad vial.',
    ],
    contenidos: {
      conceptual:
        'Recursos naturales de Panamá: clasificación (renovables y no renovables) y conservación individual y gubernamental; Actividades económicas: sectores, Panamá como centro de servicios (productos y servicios exportados e importados), MIPYME, cooperativismo y emprendimiento; Medios de transporte y vías de comunicación: concepto, importancia, terrestres, acuáticos y aéreos; Canal de Panamá: funcionamiento, importancia y beneficios interoceánicos y ampliación; Circulación vial: ATTT (Ley 34) y funciones, reglamentos (definición y objetivos), normas y comportamiento de usuarios y cultura vial',
      procedimental:
        'Clasificación de recursos renovables y no renovables y propuestas de conservación individual y gubernamental; Elaboración de esquemas de los sectores económicos, productos exportados/importados, MIPYME y cooperativismo; Explicación del funcionamiento, beneficios interoceánicos y ampliación del Canal de Panamá; Análisis de funciones de la A.T.T.T., objetivos de los reglamentos de tránsito y normas de cultura vial',
      actitudinal:
        'Conciencia ecológica frente al uso sostenible de recursos; Espíritu emprendedor y cooperativo; Respeto y responsabilidad como peatón y usuario vial',
    },
    indicadores: [
      'Clasifica los recursos naturales en renovables y no renovables y propone acciones individuales y gubernamentales para su conservación.',
      'Distingue los sectores económicos, los productos y servicios exportados e importados, y el valor de las MIPYME, el cooperativismo y el emprendimiento.',
      'Clasifica los medios de transporte (terrestres, acuáticos y aéreos) y explica el funcionamiento, beneficios interoceánicos y ampliación del Canal de Panamá.',
      'Identifica funciones de la A.T.T.T. (Ley 34), objetivos de los reglamentos de tránsito, comportamiento de usuarios y cultura vial.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas sobre productos panameños que se exportan e importan y normas al cruzar la calle.'],
      formativa: ['Diagrama de sectores económicos y simulación de circuito vial escolar.'],
      sumativa: ['Infografía sobre el Canal de Panamá y guía práctica de cultura vial y emprendimiento local.'],
    },
    ejesTransversalesSugeridos: ['Educación Vial y Prevención de Riesgos', 'Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Esquema de esclusas del Canal', 'Mapa de puertos/aeropuertos de Panamá', 'Cartilla vial ATTT'],
    semanaSugerida: {
      inicio: 'Pregunta guía: ¿cómo llegan a nuestra mesa los productos y por qué es clave el Canal?',
      desarrollo: 'Estudio de recursos, sectores económicos, Canal ampliado y normas ATTT/Ley 34.',
      cierre: 'Exposición de propuestas de conservación y seguridad vial.',
      evidencia: 'Infografía económica/del Canal y tríptico de cultura vial.',
      criterio: 'Establece relaciones claras entre recursos, economía, Canal y normas viales.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-soc-t3-01',
    codigo: 'SOC-5-T3-01',
    grado: 5,
    asignaturaId: 'sociales',
    trimestre: 3,
    area: 'Acontecimientos Cívicos, Ciudadanos e Históricos de los Pueblos',
    objetivo:
      'Comprende los períodos de la historia de Panamá, los derechos y deberes constitucionales, las efemérides patrias y los elementos representativos que fortalecen la identidad nacional.',
    competencias: ['Social y Ciudadana', 'Cultural y Artística'],
    dfa: [
      'Ubica cronológicamente los períodos Prehispánico, Colonial, Unión a Colombia y Republicano de Panamá.',
      'Valora los derechos y deberes constitucionales, los acontecimientos históricos (1519, 1914, 1964, noviembre, Símbolos Patrios y 1989) y los elementos representativos de la nación.',
    ],
    contenidos: {
      conceptual:
        'Períodos de la historia de Panamá: Prehispánico, Colonial, Unión a Colombia y Republicano; Derechos y deberes según la Constitución Política: individuales, sociales y políticos; Acontecimientos importantes: Fundación de Panamá (15 de agosto de 1519), Inauguración del Canal (15 de agosto de 1914), Gesta del 9 de enero de 1964, Fiestas de noviembre (3, 5, 10 y 28), Día de los Símbolos Patrios (bandera, himno y escudo) y 20 de diciembre de 1989; Elementos representativos: Flor del Espíritu Santo, moneda, vestuario típico y águila harpía',
      procedimental:
        'Construcción de una línea de tiempo con los cuatro períodos históricos de Panamá; Clasificación de derechos y deberes individuales, sociales y políticos en situaciones reales; Explicación del significado cívico de las efemérides patrias y el uso correcto de los Símbolos Patrios (bandera, himno y escudo); Elaboración de fichas culturales sobre elementos representativos de la nación',
      actitudinal:
        'Identidad nacional, respeto por la memoria histórica y por los símbolos patrios; Compromiso con el cumplimiento de los deberes ciudadanos',
    },
    indicadores: [
      'Ordena cronológicamente los períodos Prehispánico, Colonial, Unión a Colombia y Republicano destacando hechos clave.',
      'Clasifica derechos y deberes individuales, sociales y políticos establecidos en la Constitución de Panamá.',
      'Explica la trascendencia histórica del 15 de agosto de 1519, 15 de agosto de 1914, 9 de enero de 1964, 3, 5, 10 y 28 de noviembre, Día de los Símbolos Patrios (bandera, himno y escudo) y 20 de diciembre de 1989.',
      'Describe los elementos representativos de la nación: Flor del Espíritu Santo, moneda, vestuario típico y águila harpía.',
    ],
    evaluacion: {
      diagnostica: ['Asociación rápida de fechas patrias con su acontecimiento histórico.'],
      formativa: ['Línea de tiempo colaborativa y taller sobre derechos y deberes constitucionales.'],
      sumativa: ['Muestra cívica sobre períodos de Panamá, efemérides y elementos representativos nacionales.'],
    },
    ejesTransversalesSugeridos: ['Cultura Nacional y Folklore Panameño', 'Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Línea de tiempo ilustrada', 'Extractos adaptados de la Constitución', 'Láminas de Símbolos Patrios y fauna nacional'],
    semanaSugerida: {
      inicio: 'Diálogo sobre el significado de las celebraciones de noviembre y la identidad panameña.',
      desarrollo: 'Organización de períodos históricos, deberes/derechos y análisis de efemérides y símbolos.',
      cierre: 'Galería cívica con presentaciones breves sobre fechas y elementos representativos.',
      evidencia: 'Línea de tiempo histórica y álbum de elementos representativos de Panamá.',
      criterio: 'Ubica períodos y fechas con exactitud y demuestra respeto cívico.',
      instrumento: 'Rúbrica analítica',
    },
  },

  // =========================================================================
  // CIENCIAS NATURALES — 5.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g5-nat-t1-01',
    codigo: 'NAT-5-T1-01',
    grado: 5,
    asignaturaId: 'naturales',
    trimestre: 1,
    area: 'Ciencias de la Vida',
    objetivo:
      'Explica los niveles de organización celular en los seres vivos y comprende la estructura, función y cuidados de los sistemas excretor y reproductor humano.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Aprender a Aprender'],
    dfa: [
      'Distingue célula animal y vegetal, organismos unicelulares y pluricelulares, y la secuencia célula–tejido–órgano–sistema–organismo.',
      'Identifica órganos y hábitos de cuidado del sistema excretor y cambios de la adolescencia asociados al sistema reproductor.',
    ],
    contenidos: {
      conceptual:
        'Niveles de organización celular: célula, tejido, órgano, sistema y organismo; seres unicelulares y pluricelulares; célula animal y vegetal; Sistema excretor: órganos, aparato urinario, formación de la orina y hábitos saludables; Sistema reproductor femenino y masculino: cambios en la adolescencia, fecundación, higiene y respeto',
      procedimental:
        'Comparación gráfica o modelado de la célula animal y vegetal y de los niveles de organización; Representación del recorrido de filtración en el sistema excretor y registro de hábitos de hidratación; Análisis respetuoso y científico de las funciones del sistema reproductor y los cambios puberales',
      actitudinal:
        'Valoración del cuerpo humano y práctica de hábitos de higiene y autocuidado; Respeto y empatía ante los cambios propios de la adolescencia',
    },
    indicadores: [
      'Distingue célula animal y vegetal, organismos unicelulares/pluricelulares y ordena los niveles de organización celular.',
      'Explica la función de los órganos del aparato urinario en la formación de la orina y propone hábitos de cuidado.',
      'Reconoce órganos del sistema reproductor femenino y masculino, la fecundación y normas de higiene y respeto en la adolescencia.',
    ],
    evaluacion: {
      diagnostica: ['Pregunta investigable: ¿de qué están hechos todos los seres vivos por dentro?'],
      formativa: ['Comparación en diagrama de Venn de célula animal y vegetal y maqueta simple del aparato urinario.'],
      sumativa: ['Portafolio ilustrado de niveles celulares y guía de autocuidado de los sistemas excretor y reproductor.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición', 'Salud Mental y Bienestar Socioemocional'],
    recursosSugeridos: ['Láminas o modelos celulares', 'Esquema del sistema excretor', 'Material informativo adecuado a la edad'],
    semanaSugerida: {
      inicio: 'Focalización: ¿en qué se parece y diferencia una célula de cebolla y una célula animal?',
      desarrollo: 'Exploración de niveles celulares, aparato urinario y cambios de la adolescencia.',
      cierre: 'Reflexión sobre hábitos diarios de hidratación, higiene y respeto al propio cuerpo.',
      evidencia: 'Modelo/cuadro comparativo celular y ficha de autocuidado.',
      criterio: 'Explica con claridad estructuras, funciones y hábitos saludables.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-nat-t2-01',
    codigo: 'NAT-5-T2-01',
    grado: 5,
    asignaturaId: 'naturales',
    trimestre: 2,
    area: 'Ciencias de la Vida',
    objetivo:
      'Analiza el equilibrio en los ecosistemas a través de las adaptaciones de los seres vivos y las relaciones intraespecíficas e interespecíficas para promover la conservación ambiental.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Social y Ciudadana'],
    dfa: [
      'Clasifica adaptaciones morfológicas, fisiológicas y conductuales y relaciones intraespecíficas e interespecíficas.',
    ],
    contenidos: {
      conceptual:
        'Equilibrio en el ecosistema y adaptaciones: morfológicas, fisiológicas y conductuales; Relaciones intraespecíficas (cooperación y competencia); Relaciones interespecíficas (mutualismo, comensalismo, parasitismo y depredación)',
      procedimental:
        'Observación y clasificación de adaptaciones de especies panameñas en diferentes hábitats; Análisis de casos de interacciones intraespecíficas e interespecíficas y su efecto en el equilibrio ecológico',
      actitudinal:
        'Respeto y aprecio por la biodiversidad panameña; Compromiso activo con la preservación del equilibrio de los ecosistemas',
    },
    indicadores: [
      'Clasifica adaptaciones morfológicas, fisiológicas y conductuales en organismos de Panamá.',
      'Diferencia relaciones intraespecíficas e interespecíficas y explica cómo mantienen el equilibrio del ecosistema.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas: ¿cómo logra sobrevivir un perezoso o una rana en su ecosistema?'],
      formativa: ['Clasificación de tarjetas de especies panameñas según su tipo de adaptación e interacción.'],
      sumativa: ['Mural o informe ilustrado de un ecosistema panameño destacando adaptaciones y relaciones biológicas.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Tarjetas de fauna y flora de Panamá', 'Videos o fotografías de ecosistemas', 'Cartulina'],
    semanaSugerida: {
      inicio: 'Observación de imágenes de animales panameños y predicción de sus adaptaciones.',
      desarrollo: 'Clasificación de adaptaciones y análisis de relaciones dentro y entre especies.',
      cierre: 'Reflexión sobre el impacto de alterar una relación del ecosistema.',
      evidencia: 'Cuadro comparativo y cartel de equilibrio ecológico.',
      criterio: 'Clasifica correctamente adaptaciones e interacciones y fundamenta su importancia.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g5-nat-t2-02',
    codigo: 'NAT-5-T2-02',
    grado: 5,
    asignaturaId: 'naturales',
    trimestre: 2,
    area: 'Ciencias Físicas y Químicas',
    objetivo:
      'Diferencia mezclas homogéneas y heterogéneas, aplica métodos físicos de separación y describe el movimiento de los cuerpos considerando punto de referencia, trayectoria, desplazamiento y rapidez.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Pensamiento Lógico-Matemático'],
    dfa: [
      'Distingue mezclas homogéneas y heterogéneas y selecciona filtración, decantación o evaporación para separarlas.',
      'Describe el movimiento usando punto de referencia, trayectoria, desplazamiento y cálculo sencillo de rapidez.',
    ],
    contenidos: {
      conceptual:
        'Mezclas homogéneas y heterogéneas; Métodos de separación de mezclas: filtración, decantación y evaporación; Movimiento y rapidez: punto de referencia, trayectoria y desplazamiento',
      procedimental:
        'Experimentación guiada preparando y separando mezclas por filtración, decantación y evaporación; Observación y medición de distancia y tiempo para comparar trayectoria, desplazamiento y rapidez en recorridos escolares',
      actitudinal:
        'Curiosidad científica, trabajo en equipo y orden al manipular materiales experimentales; Respeto por las evidencias medidas',
    },
    indicadores: [
      'Clasifica mezclas cotidianas en homogéneas y heterogéneas y justifica el criterio utilizado.',
      'Aplica filtración, decantación y evaporación para separar mezclas sencillas con seguridad.',
      'Explica punto de referencia, trayectoria y desplazamiento y compara la rapidez de objetos en movimiento.',
    ],
    evaluacion: {
      diagnostica: ['Predicción: ¿se puede separar agua con arena y agua con sal con el mismo método?'],
      formativa: ['Registro de laboratorio ECBI con observaciones antes y después de cada separación.'],
      sumativa: ['Informe experimental de separación de mezclas y guía de problemas sencillos de movimiento y rapidez.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Embudo, filtro de papel, vasos, arena, agua y sal', 'Cronómetro y cinta métrica'],
    semanaSugerida: {
      inicio: 'Focalización: ¿cómo potabilizan o separan sustancias en casa y la industria?',
      desarrollo: 'Práctica de filtración/decantación/evaporación y mediciones de recorridos en el patio.',
      cierre: 'Reflexión grupal explicando resultados con base en evidencias.',
      evidencia: 'Informe ECBI de mezclas y gráfica de trayectoria/desplazamiento.',
      criterio: 'Selecciona el método adecuado y distingue trayectoria, desplazamiento y rapidez.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-nat-t3-01',
    codigo: 'NAT-5-T3-01',
    grado: 5,
    asignaturaId: 'naturales',
    trimestre: 3,
    area: 'Ciencias de la Tierra y el Universo',
    objetivo:
      'Interpreta los elementos del tiempo atmosférico y sus patrones locales, y describe la organización del Sistema Solar, los planetas, los satélites y la Luna a escala.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Tratamiento de la Información y Competencia Digital'],
    dfa: [
      'Registra y analiza elementos del tiempo atmosférico (temperatura, lluvia, viento, humedad y presión) y sus patrones.',
      'Explica la composición del Sistema Solar, características de los planetas, satélites, fases/movimientos de la Luna y nociones de escala.',
    ],
    contenidos: {
      conceptual:
        'Tiempo atmosférico: elementos del clima, condiciones y patrones locales; El Sistema Solar: Sol, planetas, satélites naturales, la Luna y nociones de escala',
      procedimental:
        'Registro semanal de temperatura, lluvia, viento y nubosidad en una bitácora meteorológica; Construcción de un modelo a escala relativa del Sistema Solar y observación de las fases lunares',
      actitudinal:
        'Asombro e interés por la astronomía y la meteorología; Conciencia sobre la prevención ante fenómenos atmosféricos extremos',
    },
    indicadores: [
      'Identifica los elementos del tiempo atmosférico y analiza patrones registrados en su comunidad.',
      'Describe los componentes del Sistema Solar (planetas, satélites y la Luna) y los representa respetando nociones de escala.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas: diferencia entre tiempo atmosférico de hoy y clima de una región.'],
      formativa: ['Bitácora meteorológica de una semana y comparación de tamaños/distancias planetarias.'],
      sumativa: ['Presentación de modelo del Sistema Solar y reporte meteorológico escolar.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible', 'Educación Vial y Prevención de Riesgos'],
    recursosSugeridos: ['Termómetro escolar o datos meteorológicos', 'Esferas recicladas o cartulina para modelo a escala'],
    semanaSugerida: {
      inicio: 'Lectura del pronóstico del tiempo local y pregunta sobre qué mide cada símbolo.',
      desarrollo: 'Análisis de elementos climáticos y construcción del modelo del Sistema Solar a escala.',
      cierre: 'Exposición astronómica y conclusiones sobre el cuidado de la Tierra.',
      evidencia: 'Bitácora del tiempo y modelo del Sistema Solar con ficha de datos.',
      criterio: 'Interpreta patrones atmosféricos y ubica correctamente los astros del Sistema Solar.',
      instrumento: 'Rúbrica analítica',
    },
  },

  // =========================================================================
  // RELIGIÓN, MORAL Y VALORES — 5.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g5-rel-t1-01',
    codigo: 'REL-5-T1-01',
    grado: 5,
    asignaturaId: 'religion',
    trimestre: 1,
    area: 'Persona',
    objetivo:
      'Reconoce que es una persona única creada con propósito, descubre sus talentos y fortalece relaciones de servicio, autonomía y responsabilidad a la luz de las enseñanzas bíblicas.',
    competencias: ['Socioemocional', 'Autonomía e Iniciativa Personal', 'Social y Ciudadana'],
    dfa: [
      'Valora sus talentos (Parábola de los talentos) y practica el servicio y las decisiones responsables (Buen Samaritano Lc 10,33-37; Stgo 2,14-17; Mc 4,26-29; Gál 6,5).',
    ],
    contenidos: {
      conceptual:
        'Creado con propósito: soy único e irrepetible, cualidades y talentos, Parábola de los talentos y uso de talentos en convivencia, estudio y solidaridad; Relaciones con los demás: el Buen Samaritano (Lc 10,33-37) y decisiones responsables (Stgo 2,14-17); Crecimiento y autonomía: Parábola del sembrador (Mc 4,26-29) y la responsabilidad personal (Gál 6,5)',
      procedimental:
        'Reflexión sobre cualidades y talentos mediante un proyecto personal de servicio en convivencia, estudio y solidaridad; Análisis de la parábola del Buen Samaritano y de la fe con obras en situaciones cotidianas; Compromisos de autonomía y responsabilidad basados en la Parábola del sembrador y Gálatas 6,5',
      actitudinal:
        'Autoestima sana y gratitud por ser único e irrepetible; Empatía, solidaridad y coherencia entre fe y acciones diarias',
    },
    indicadores: [
      'Reconoce que es único e irrepetible y pone sus cualidades y talentos al servicio en la convivencia, el estudio y la solidaridad.',
      'Explica cómo aplicar las enseñanzas del Buen Samaritano (Lc 10,33-37) y Santiago 2,14-17 en las decisiones responsables.',
      'Asume compromisos concretos de autonomía y responsabilidad personal inspirados en Marcos 4,26-29 y Gálatas 6,5.',
    ],
    evaluacion: {
      diagnostica: ['Dinámica "Mi talento secreto" compartiendo fortalezas personales.'],
      formativa: ['Dramatización actualizada del Buen Samaritano y análisis de dilemas morales.'],
      sumativa: ['Plan personal "Mis talentos al servicio de los demás" con reflexión escrita.'],
    },
    ejesTransversalesSugeridos: ['Educación en Valores y Derechos Humanos', 'Salud Mental y Bienestar Socioemocional'],
    recursosSugeridos: ['Citas bíblicas adaptadas', 'Cuaderno de reflexión', 'Cartulina para árbol de talentos'],
    semanaSugerida: {
      inicio: 'Lectura guiada sobre los talentos recibidos y cómo hacerlos crecer.',
      desarrollo: 'Estudio de las citas bíblicas y análisis de casos reales de solidaridad y autonomía.',
      cierre: 'Compromiso semanal de servicio y autoevaluación afectiva.',
      evidencia: 'Árbol de talentos y compromisos de responsabilidad.',
      criterio: 'Relaciona los valores bíblicos con decisiones responsables cotidianas.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g5-rel-t2-01',
    codigo: 'REL-5-T2-01',
    grado: 5,
    asignaturaId: 'religion',
    trimestre: 2,
    area: 'Familia y Desarrollo – Escuela e Iglesia',
    objetivo:
      'Valora la importancia de la familia nuclear y extendida y practica el diálogo, la paciencia, el respeto y la cortesía para fortalecer la armonía en el hogar y la escuela.',
    competencias: ['Social y Ciudadana', 'Socioemocional'],
    dfa: [
      'Promueve relaciones familiares saludables (1 Cor 13,4-7) y buenas prácticas de respeto y cortesía en el hogar y la escuela (Rom 12,18).',
    ],
    contenidos: {
      conceptual:
        'Importancia de la familia: apoyo y cuidado, familia nuclear o tradicional y familia extendida; Relaciones familiares saludables (1 Cor 13,4-7): respeto y armonía, diálogo y paciencia en los conflictos; Buenas prácticas en hogar y escuela (Rom 12,18): respeto a la familia y cortesía en la convivencia escolar',
      procedimental:
        'Representación del árbol familiar destacando roles de apoyo y cuidado en la familia nuclear y extendida; Identificación de actitudes de amor paciente y diálogo para resolver conflictos familiares; Elaboración de un decálogo de respeto, paz y cortesía para el hogar y la convivencia escolar',
      actitudinal:
        'Gratitud y respeto hacia todos los miembros de la familia; Disposición al diálogo pacífico y a la cortesía diaria',
    },
    indicadores: [
      'Valora el apoyo y cuidado de la familia nuclear o tradicional y extendida en su formación personal y afectiva.',
      'Aplica actitudes de respeto, armonía, diálogo y paciencia inspiradas en 1 Corintios 13,4-7 ante conflictos.',
      'Demuestra respeto a la familia y cortesía en la convivencia escolar siguiendo el principio de paz de Romanos 12,18.',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio sobre momentos significativos compartidos en familia.'],
      formativa: ['Juego de roles sobre cómo dialogar con paciencia ante un conflicto cotidiano.'],
      sumativa: ['Decálogo ilustrado de convivencia armónica en la familia y la escuela.'],
    },
    ejesTransversalesSugeridos: ['Educación en Población y Convivencia Pacífica'],
    recursosSugeridos: ['Citas bíblicas (1 Cor 13,4-7; Rom 12,18)', 'Material para mural familiar'],
    semanaSugerida: {
      inicio: 'Lluvia de ideas sobre palabras amables y gestos de respeto en casa.',
      desarrollo: 'Análisis de las citas bíblicas y redacción de acuerdos de cortesía y paz.',
      cierre: 'Firma simbólica del pacto de respeto y convivencia del salón.',
      evidencia: 'Árbol o mural familiar y decálogo de convivencia.',
      criterio: 'Evidencia actitudes de diálogo, paciencia y respeto en casos prácticos.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g5-rel-t3-01',
    codigo: 'REL-5-T3-01',
    grado: 5,
    asignaturaId: 'religion',
    trimestre: 3,
    area: 'Naturaleza – Dios',
    objetivo:
      'Asume principios cristianos para el cuidado de la creación mediante acciones cotidianas y campañas ecológicas que reflejen respeto y gratitud por la vida.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Social y Ciudadana'],
    dfa: [
      'Fundamenta el cuidado de la creación en Génesis 1,31 y 2,15 y participa en campañas ecológicas escolares.',
    ],
    contenidos: {
      conceptual:
        'Principios cristianos para el cuidado de la creación (Gén 1,31 y 2,15): la creación como don y responsabilidad, valores cristianos de respeto y protección ambiental; Acciones cotidianas para la protección ambiental: acciones en casa, escuela y comunidad, proyectos y campañas ecológicas',
      procedimental:
        'Reflexión sobre textos bíblicos de la creación (Gén 1,31 y 2,15) y su vínculo con la responsabilidad humana; Diseño de acrósticos, brigadas ecológicas y ejecución de campañas ecológicas en la escuela y comunidad',
      actitudinal:
        'Gratitud por la creación como don de Dios; Responsabilidad ambiental y trabajo solidario',
    },
    indicadores: [
      'Explica la creación como don y responsabilidad y los valores cristianos de protección ambiental a partir de Génesis 1,31 y 2,15.',
      'Propone y realiza acciones cotidianas en casa, escuela y comunidad y participa en proyectos y campañas ecológicas.',
    ],
    evaluacion: {
      diagnostica: ['Observación del entorno escolar identificando acciones que cuidan o dañan la creación.'],
      formativa: ['Planificación de brigadas ecológicas, acróstico sobre la creación y tareas de ahorro de agua y energía.'],
      sumativa: ['Campaña ecológica escolar con diario ecológico, evidencias de participación y reflexión final.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Pasajes de Génesis', 'Material reciclado para afiches ecológicos'],
    semanaSugerida: {
      inicio: 'Lectura reflexiva de Génesis 1,31 y 2,15 y caminata breve por el patio.',
      desarrollo: 'Diseño de carteles y ejecución de acciones de reciclaje y ahorro.',
      cierre: 'Evaluación colectiva del impacto de la campaña.',
      evidencia: 'Afiche de campaña ecológica y registro de acciones realizadas.',
      criterio: 'Vincula la fe con acciones concretas de respeto ambiental.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g5-rel-t3-02',
    codigo: 'REL-5-T3-02',
    grado: 5,
    asignaturaId: 'religion',
    trimestre: 3,
    area: 'Naturaleza – Dios',
    objetivo:
      'Evalúa sus hábitos diarios frente a la creación y consolida compromisos personales y grupales de solidaridad ambiental y respeto a toda forma de vida.',
    competencias: ['Social y Ciudadana', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Sustenta compromisos concretos para conservar la casa común en la escuela y el hogar.',
    ],
    contenidos: {
      conceptual:
        'Responsabilidad ética hacia la casa común; Hábitos de consumo responsable y reciclaje; Solidaridad intergeneracional',
      procedimental:
        'Elaboración de un diario verde semanal registrando prácticas de cuidado ambiental; Socialización de metas ecológicas alcanzadas en familia y escuela',
      actitudinal:
        'Constancia en el cuidado ambiental; Sensibilidad ante las comunidades afectadas por el deterioro del entorno',
    },
    indicadores: [
      'Documenta hábitos de consumo responsable y cuidado ambiental en su entorno diario.',
      'Comparte compromisos claros de protección de la creación con actitud solidaria.',
    ],
    evaluacion: {
      diagnostica: ['Autoevaluación breve sobre hábitos de ahorro de agua y manejo de residuos.'],
      formativa: ['Revisión del diario verde en parejas compartiendo logros y dificultades.'],
      sumativa: ['Presentación final del compromiso ecológico familiar y escolar.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Plantilla de diario verde', 'Cuaderno de trabajo'],
    semanaSugerida: {
      inicio: 'Diálogo sobre cómo nuestras pequeñas decisiones afectan el futuro de todos.',
      desarrollo: 'Registro y análisis del diario verde semanal.',
      cierre: 'Puesta en común de compromisos sostenibles para el cierre del año.',
      evidencia: 'Diario verde y carta de compromiso ambiental.',
      criterio: 'Muestra coherencia entre reflexión ética y hábitos observables.',
      instrumento: 'Lista de cotejo',
    },
  },

  // =========================================================================
  // EXPRESIONES ARTÍSTICAS — 5.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g5-art-t1-01',
    codigo: 'ART-5-T1-01',
    grado: 5,
    asignaturaId: 'artistica',
    trimestre: 1,
    area: 'Creatividad y Artes Visuales',
    objetivo:
      'Aprecia el arte precolombino panameño y aplica técnicas de dibujo, pintura, escultura y reciclaje creativo (incluido Pop Art y Land Art) para expresar ideas con originalidad.',
    competencias: ['Cultural y Artística', 'Aprender a Aprender'],
    dfa: [
      'Valora manifestaciones precolombinas (petroglifos, molas y trenzado) y crea composiciones con lápiz, sanguina, témpera/guache, relieve y materiales reciclados.',
    ],
    contenidos: {
      conceptual:
        'Historia del arte (arte precolombino panameño): petroglifos, arte autóctono, molas y trenzado; Dibujo: lápiz de color, sanguina y grafito, acromía y monocromía, bodegones con elementos naturales, volumen y texturas y claroscuro; Pintura: colores primarios, secundarios y complementarios, policromía, contraste mínimo y máximo, acrílico, témpera o guache (secado y diluyente); Pop Art: Keith Haring, Andy Warhol y Romero Britto; Escultura: modelado (amasar, moldear, unir, alisar y texturizar) en arcilla, barro o plastilina, alto, medio y bajo relieve, uso de estecos y herramientas y figuras 3D; Reciclaje artístico: papel maché, máscaras zoomorfas, objetos artísticos y Land Art',
      procedimental:
        'Recreación de diseños inspirados en petroglifos, molas y trenzados; Elaboración de bodegones con elementos naturales aplicando volumen, texturas, claroscuro, acromía y monocromía; Creación pictórica en acrílico, témpera o guache aplicando colores primarios, secundarios y complementarios y principios del Pop Art; Modelado en arcilla, barro o plastilina con estecos (amasar, moldear, unir, alisar y texturizar) y confección de máscaras zoomorfas en papel maché u objetos artísticos y Land Art',
      actitudinal:
        'Orgullo por la herencia artística precolombina y artesanal de Panamá; Creatividad, cuidado de materiales y respeto por la obra propia y ajena',
    },
    indicadores: [
      'Reconoce e inspira sus creaciones en manifestaciones del arte precolombino panameño (petroglifos, arte autóctono, molas y trenzado).',
      'Aplica acromía, monocromía, volumen, texturas y claroscuro en dibujos de bodegones con grafito, sanguina o lápices de color.',
      'Realiza pinturas policromáticas con acrílico, témpera o guache (secado y diluyente) aplicando colores primarios, secundarios, complementarios y Pop Art (Haring, Warhol, Britto).',
      'Modela relieves y figuras 3D con arcilla, barro o plastilina usando estecos y técnicas básicas (amasar, moldear, unir, alisar y texturizar).',
      'Crea objetos artísticos, máscaras zoomorfas en papel maché y propuestas de Land Art con materiales reciclables o naturales.',
    ],
    evaluacion: {
      diagnostica: ['Observación de imágenes de petroglifos, molas y obras Pop Art identificando líneas y contrastes.'],
      formativa: ['Bocetos de claroscuro y práctica de contraste cromático mínimo y máximo.'],
      sumativa: ['Galería visual del grado: bodegón en claroscuro, composición Pop Art y escultura/máscara zoomorfa.'],
    },
    ejesTransversalesSugeridos: ['Cultura Nacional y Folklore Panameño', 'Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Lápices de grafito, sanguina y colores', 'Témpera o guache', 'Papel reciclado y elementos naturales'],
    semanaSugerida: {
      inicio: 'Recorrido visual por el arte precolombino panameño y el Pop Art.',
      desarrollo: 'Talleres sucesivos de dibujo en claroscuro, pintura policromática y modelado/reciclaje.',
      cierre: 'Exposición "Galería Creativa de 5.º grado" con breve explicación oral.',
      evidencia: 'Obras visuales terminadas (dibujo, pintura y pieza escultórica/reciclada).',
      criterio: 'Aplica las técnicas solicitadas con creatividad, contraste y orden.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-art-t2-01',
    codigo: 'ART-5-T2-01',
    grado: 5,
    asignaturaId: 'artistica',
    trimestre: 2,
    area: 'Lenguaje Corporal en la Danza y Expresión Teatral',
    objetivo:
      'Explora distintos estilos de danza y elementos del teatro experimental para comunicar emociones, ideas y narrativas colectivas mediante el cuerpo y la voz.',
    competencias: ['Cultural y Artística', 'Socioemocional'],
    dfa: [
      'Distingue ballet, danza moderna, folclórica, contemporánea y performance, y participa en dramatizaciones y corales poéticas.',
    ],
    contenidos: {
      conceptual:
        'Danza: concepto, ballet, danza moderna, folclórica, coreografías con percusión, danza contemporánea y performance; Teatro experimental: actor, personajes primarios y secundarios, escenario, creación y caracterización de personajes, dramatización de cuentos y corales poéticas',
      procedimental:
        'Comparación y ejecución de coreografías con percusión y secuencias expresivas inspiradas en distintos estilos de danza; Creación y caracterización de personajes primarios y secundarios en dramatizaciones de cuentos y corales poéticas',
      actitudinal:
        'Respeto por las diversas expresiones corporales y culturales; Desinhibición, empatía y trabajo colaborativo en el escenario',
    },
    indicadores: [
      'Define la danza, diferencia ballet, moderna, folclórica, contemporánea y performance, y ejecuta coreografías con percusión.',
      'Crea y caracteriza personajes primarios y secundarios y participa en dramatizaciones de cuentos y corales poéticas.',
    ],
    evaluacion: {
      diagnostica: ['Calentamiento expresivo explorando emociones con movimientos y gestos.'],
      formativa: ['Ensayos guiados de secuencias de movimiento y lectura coral con entonación.'],
      sumativa: ['Presentación grupal de dramatización o coral poética integrando expresión corporal.'],
    },
    ejesTransversalesSugeridos: ['Salud Mental y Bienestar Socioemocional', 'Cultura Nacional y Folklore Panameño'],
    recursosSugeridos: ['Música variada', 'Textos para coral poética', 'Espacio despejado'],
    semanaSugerida: {
      inicio: 'Observación breve de ejemplos de diferentes tipos de danza y teatro.',
      desarrollo: 'Creación de una secuencia corporal y montaje de dramatización o coral poética.',
      cierre: 'Presentación escénica y retroalimentación respetuosa.',
      evidencia: 'Participación escénica y ficha de personajes.',
      criterio: 'Coordina movimiento, voz y trabajo en equipo con intención expresiva.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g5-art-t3-01',
    codigo: 'ART-5-T3-01',
    grado: 5,
    asignaturaId: 'artistica',
    trimestre: 3,
    area: 'Lenguaje Musical',
    objetivo:
      'Aplica elementos básicos de lectoescritura musical, vocalización, práctica en flauta dulce y apreciación de la orquesta sinfónica para disfrutar e interpretar repertorio escolar y folclórico.',
    competencias: ['Cultural y Artística', 'Aprender a Aprender'],
    dfa: [
      'Lee figuras musicales (redonda, blanca, negra, corchea y silencios) en compás 2/4 y clave de sol.',
      'Interpreta cantos corales/folclóricos, la escala de Do en flauta dulce y reconoce las familias de la orquesta sinfónica.',
    ],
    contenidos: {
      conceptual:
        'Elementos del lenguaje musical: figuras y silencios (redonda, blanca, negra y corchea), compás de 2/4 y clave de sol; Expresión vocal y canto: vocalización, órgano de fonación, respiración y relajación, práctica coral, rondas escolares, cantos patrióticos, tamboreras y cantos religiosos y folclóricos; Expresión instrumental: flauta dulce y posiciones de la escala natural de Do (mano derecha e izquierda); Apreciación musical: la orquesta sinfónica (cuerdas, vientos y percusión)',
      procedimental:
        'Lectura y percusión de ritmos en compás de 2/4 identificando figuras, silencios y clave de sol; Ejercicios de respiración, relajación y vocalización para entonar en práctica coral rondas, tamboreras y cantos patrióticos, religiosos y folclóricos; Ejecución de las posiciones de la escala natural de Do en flauta dulce usando adecuadamente mano derecha e izquierda; Clasificación auditiva de instrumentos de cuerdas, vientos y percusión en la orquesta sinfónica',
      actitudinal:
        'Sensibilidad estética y disfrute del canto y la práctica instrumental; Respeto por la música nacional y disciplina en los ensayos grupales',
    },
    indicadores: [
      'Identifica redonda, blanca, negra, corchea, silencios, clave de sol y lee patrones en compás de 2/4.',
      'Aplica respiración, relajación y vocalización al interpretar en coro rondas, tamboreras y cantos patrióticos, religiosos y folclóricos.',
      'Ejecuta en flauta dulce las posiciones de la escala natural de Do coordinando mano derecha e izquierda.',
      'Reconoce las familias de instrumentos (cuerdas, vientos y percusión) de la orquesta sinfónica.',
    ],
    evaluacion: {
      diagnostica: ['Eco rítmico con palmas para explorar pulso y duración de sonidos.'],
      formativa: ['Dictado visual de figuras en 2/4 y práctica grupal de escala de Do en flauta dulce.'],
      sumativa: ['Muestra musical escolar con canto coral/tamborera, flauta dulce y ficha de la orquesta.'],
    },
    ejesTransversalesSugeridos: ['Cultura Nacional y Folklore Panameño'],
    recursosSugeridos: ['Pizarrón con pentagrama', 'Flauta dulce', 'Audiciones de orquesta sinfónica y tamboreras'],
    semanaSugerida: {
      inicio: 'Juegos de vocalización y escucha activa de una pieza sinfónica.',
      desarrollo: 'Lectura rítmica en 2/4, práctica de escala de Do y ensayo de canto patriótico o folclórico.',
      cierre: 'Recital de aula integrando canto y flauta dulce.',
      evidencia: 'Interpretación vocal/instrumental y esquema de familias de la orquesta.',
      criterio: 'Mantiene pulso, entonación y digitación adecuada.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g5-art-t3-02',
    codigo: 'ART-5-T3-02',
    grado: 5,
    asignaturaId: 'artistica',
    trimestre: 3,
    area: 'Lenguaje Musical',
    objetivo:
      'Integra canto, ritmo e interpretación instrumental en repertorio patriótico y folclórico fortaleciendo la identidad cultural y el trabajo colaborativo.',
    competencias: ['Cultural y Artística', 'Social y Ciudadana'],
    dfa: [
      'Participa en ensambles vocales e instrumentales escolares respetando el pulso, la dinámica y el rol del coro.',
    ],
    contenidos: {
      conceptual:
        'Repertorio patriótico y folclórico panameño; Ensamble vocal e instrumental escolar; Cuidado de la voz y postura instrumental',
      procedimental:
        'Ensayo y presentación de una tamborera o melodía tradicional acompañando con pulso rítmico y flauta dulce',
      actitudinal:
        'Identidad nacional, respeto al turno musical y orgullo por compartir presentaciones artísticas',
    },
    indicadores: [
      'Ejecuta en grupo repertorio patriótico o folclórico coordinando voz, pulso y flauta dulce.',
      'Demuestra cuidado vocal, postura correcta y respeto en presentaciones escolares.',
    ],
    evaluacion: {
      diagnostica: ['Revisión de la letra y ritmo de la canción seleccionada.'],
      formativa: ['Ensayos por secciones (melodía, canto y pulso).'],
      sumativa: ['Presentación cultural de cierre de trimestre.'],
    },
    ejesTransversalesSugeridos: ['Cultura Nacional y Folklore Panameño'],
    recursosSugeridos: ['Flauta dulce', 'Pandereta o claves escolares', 'Repertorio panameño'],
    semanaSugerida: {
      inicio: 'Escucha y análisis del mensaje de la tamborera o canto patriótico.',
      desarrollo: 'Integración progresiva de voces, flautas y acompañamiento rítmico.',
      cierre: 'Presentación ante la comunidad de aula.',
      evidencia: 'Actuación grupal en ensamble.',
      criterio: 'Coordina entradas, pulso y expresividad colectiva.',
      instrumento: 'Escala estimativa',
    },
  },

  // =========================================================================
  // EDUCACIÓN FÍSICA — 5.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g5-edf-t1-01',
    codigo: 'EDF-5-T1-01',
    grado: 5,
    asignaturaId: 'edfisica',
    trimestre: 1,
    area: 'Recreación y Desarrollo Motor',
    objetivo:
      'Ejecuta habilidades motrices combinadas en juegos cooperativos y recreativos aplicando estrategias básicas y normas de seguridad para fortalecer el bienestar físico y social.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Socioemocional'],
    dfa: [
      'Combina correr, lanzar, saltar, esquivar y girar en juegos organizados con seguridad y cooperación.',
    ],
    contenidos: {
      conceptual:
        'Habilidades motrices combinadas en juegos; Juegos recreativos y cooperativos con objetivos; Estrategias básicas y seguridad en actividades al aire libre',
      procedimental:
        'Ejecución fluida de circuitos y juegos combinando desplazamiento, salto, giro y lanzamiento; Aplicación de reglas de cooperación y normas de autocuidado en el patio',
      actitudinal:
        'Juego limpio, respeto por los ritmos de los compañeros y responsabilidad en el uso del espacio',
    },
    indicadores: [
      'Combina habilidades motrices con fluidez y control en juegos recreativos y cooperativos.',
      'Aplica estrategias básicas y normas de seguridad durante las actividades al aire libre.',
    ],
    evaluacion: {
      diagnostica: ['Circuito diagnóstico de coordinación y desplazamiento.'],
      formativa: ['Observación de cooperación y respeto de reglas en juegos grupales.'],
      sumativa: ['Rúbrica de desempeño motriz en circuito de estaciones recreativas.'],
    },
    ejesTransversalesSugeridos: ['Salud Mental y Bienestar Socioemocional', 'Inclusión y Atención a la Diversidad'],
    recursosSugeridos: ['Conos, aros, pelotas livianas', 'Silbato', 'Patio o cancha escolar'],
    semanaSugerida: {
      inicio: 'Calentamiento dinámico con juegos de persecución segura.',
      desarrollo: 'Estaciones de habilidades motrices combinadas y juegos cooperativos.',
      cierre: 'Vuelta a la calma y breve reflexión sobre el trabajo en equipo.',
      evidencia: 'Participación en circuito motriz y autoevaluación de convivencia.',
      criterio: 'Control corporal, cumplimiento de reglas y actitud cooperativa.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-edf-t2-01',
    codigo: 'EDF-5-T2-01',
    grado: 5,
    asignaturaId: 'edfisica',
    trimestre: 2,
    area: 'Fisiología e Higiene para la Salud y la Actividad Física',
    objetivo:
      'Aplica principios de fisiología básica, calentamiento, hidratación, higiene y prevención de lesiones para promover hábitos de vida activa y saludable.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Reconoce la respuesta del cuerpo al ejercicio (pulso y respiración) y practica calentamiento, vuelta a la calma, higiene e hidratación.',
    ],
    contenidos: {
      conceptual:
        'Respuesta fisiológica al ejercicio: frecuencia cardíaca y respiratoria; Hábitos de higiene, hidratación y alimentación saludable; Calentamiento, vuelta a la calma y prevención de lesiones',
      procedimental:
        'Toma básica del pulso antes y después de la actividad física; Ejecución correcta de rutinas de calentamiento, estiramiento y recuperación; Práctica constante de hidratación y aseo personal',
      actitudinal:
        'Autocuidado y disciplina en la preparación física; Valoración de la salud como bienestar integral',
    },
    indicadores: [
      'Identifica cambios fisiológicos (pulso y respiración) durante el ejercicio físico.',
      'Realiza calentamiento, estiramiento, hidratación e higiene antes, durante y después de la clase.',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio sobre importancia de calentar y tomar agua.'],
      formativa: ['Registro sencillo de pulso en reposo y tras trote suave.'],
      sumativa: ['Ejecución guiada de rutina de calentamiento y recuperación con lista de cotejo.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Cronómetro o reloj', 'Botella de agua individual', 'Colchonetas o espacio seguro'],
    semanaSugerida: {
      inicio: 'Toma del pulso en reposo y diálogo sobre señales de fatiga.',
      desarrollo: 'Rutina de movilidad, actividad aeróbica moderada y estiramientos de recuperación.',
      cierre: 'Pausa de hidratación e higiene de manos y rostro.',
      evidencia: 'Registro corporal simple y ejecución de rutina saludable.',
      criterio: 'Aplica correctamente las fases de calentamiento, hidratación y vuelta a la calma.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g5-edf-t2-02',
    codigo: 'EDF-5-T2-02',
    grado: 5,
    asignaturaId: 'edfisica',
    trimestre: 2,
    area: 'Educación Corporal y del Movimiento',
    objetivo:
      'Desarrolla el control postural, la coordinación, el ritmo y la ejecución precisa de ejercicios de orden para mejorar la organización espacial individual y grupal.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Social y Ciudadana'],
    dfa: [
      'Ejecuta ejercicios de orden (fila, columna, distanciamientos, numeraciones, giros y formaciones) y secuencias rítmicas con coordinación.',
    ],
    contenidos: {
      conceptual:
        'Control postural, equilibrio estático y dinámico y coordinación motora; Orientación espacio-temporal y ritmo; Ejercicios de orden: fila, columna, distanciamientos, numeraciones, desplazamientos, formaciones y giros',
      procedimental:
        'Práctica de ejercicios de equilibrio, lateralidad y desplazamientos rítmicos; Ejecución coordinada de formaciones en fila, columna, círculo, semicírculo, giros y numeraciones',
      actitudinal:
        'Disciplina, respeto al espacio de los compañeros y disposición hacia la expresión corporal',
    },
    indicadores: [
      'Mantiene equilibrio y coordinación en circuitos posturales y secuencias rítmicas.',
      'Ejecuta con precisión ejercicios de orden siguiendo consignas de ubicación y giro.',
    ],
    evaluacion: {
      diagnostica: ['Juego de reacción rápida a consignas de izquierda, derecha, fila y columna.'],
      formativa: ['Ensayos grupales de formaciones y desplazamientos rítmicos.'],
      sumativa: ['Demostración práctica de ejercicios de orden y circuito de coordinación.'],
    },
    ejesTransversalesSugeridos: ['Educación en Población y Convivencia Pacífica'],
    recursosSugeridos: ['Líneas de cancha', 'Silbato', 'Aros o cuerdas'],
    semanaSugerida: {
      inicio: 'Dinámica de orientación espacial y lateralidad.',
      desarrollo: 'Práctica de formaciones, distanciamientos, giros y secuencias de equilibrio.',
      cierre: 'Demostración grupal ordenada y estiramiento.',
      evidencia: 'Ejecución de ejercicios de orden y circuito coordinativo.',
      criterio: 'Responde con precisión, postura y sincronización grupal.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g5-edf-t3-01',
    codigo: 'EDF-5-T3-01',
    grado: 5,
    asignaturaId: 'edfisica',
    trimestre: 3,
    area: 'Bailes y Danzas Folklóricos',
    objetivo:
      'Ejecuta pasos básicos y desplazamientos de bailes folclóricos panameños valorando la vestimenta típica y el patrimonio cultural de las regiones del país.',
    competencias: ['Cultural y Artística', 'Social y Ciudadana'],
    dfa: [
      'Coordina ritmo, espacio y desplazamiento en danzas folclóricas panameñas y reconoce elementos de su vestimenta.',
    ],
    contenidos: {
      conceptual:
        'Bailes y danzas folclóricas panameñas: pasos básicos y desplazamientos; Elementos de la danza: ritmo, espacio y tiempo; Vestimenta típica y valor cultural regional',
      procedimental:
        'Práctica guiada de pasos básicos, giros y desplazamientos coreográficos de danzas panameñas; Identificación de características culturales y de la indumentaria típica asociada',
      actitudinal:
        'Orgullo por la identidad nacional panameña; Respeto y entusiasmo durante los ensayos grupales',
    },
    indicadores: [
      'Ejecuta pasos básicos de danzas folclóricas panameñas manteniendo ritmo y desplazamiento.',
      'Identifica elementos de la indumentaria típica y el valor cultural de las danzas estudiadas.',
    ],
    evaluacion: {
      diagnostica: ['Exploración del pulso musical folclórico con palmas y pasos en el sitio.'],
      formativa: ['Ensayo por parejas y grupos de secuencias coreográficas sencillas.'],
      sumativa: ['Presentación escolar de una secuencia folclórica regional.'],
    },
    ejesTransversalesSugeridos: ['Cultura Nacional y Folklore Panameño'],
    recursosSugeridos: ['Grabaciones folclóricas panameñas', 'Reproductor de audio', 'Láminas de trajes típicos'],
    semanaSugerida: {
      inicio: 'Escucha del ritmo folclórico y calentamiento con pasos básicos.',
      desarrollo: 'Armado progresivo de figuras y desplazamientos en pareja y grupo.',
      cierre: 'Muestra cultural interna y valoración del patrimonio.',
      evidencia: 'Secuencia dancística ejecutada en grupo.',
      criterio: 'Sincronización rítmica, coordinación y respeto cultural.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-edf-t3-02',
    codigo: 'EDF-5-T3-02',
    grado: 5,
    asignaturaId: 'edfisica',
    trimestre: 3,
    area: 'Educación Deportiva',
    objetivo:
      'Aplica fundamentos técnicos intermedios y reglas básicas en disciplinas de la malla deportiva de 5.º grado promoviendo la táctica elemental, la inclusión y el juego limpio.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Social y Ciudadana'],
    dfa: [
      'Ejecuta fundamentos de 5.º grado en deportes colectivos e individuales (Fútbol, Baloncesto, Béisbol, Béisbol 5, Voleibol, Ajedrez, Atletismo, Gimnasia, Natación y Balonmano).',
    ],
    contenidos: {
      conceptual:
        'Fútbol (conducción, pases alto/medio/bajo, recepción pecho/muslo/cabeza, tiros estáticos, 1v2), Baloncesto (conducción en carrera, pases dinámicos, tiro libre y media distancia, defensa básica) y Balonmano (pique con cambio, pases en movimiento, 3v3); Béisbol (bateo, lanzamiento, recepción y cobertura de bases), Béisbol 5 (roles ofensivos) y Voleibol (saque por abajo/lateral y recepción baja); Ajedrez (mate en 1, aperturas elementales), Atletismo (60–80 m partida baja, trote 6–10 min, salto largo, bala ligera, Kids Athletics N2), Gimnasia (rueda de carreta) y Natación (crol/espalda/pecho/delfín y seguridad acuática)',
      procedimental:
        'Práctica en circuitos de fundamentos técnicos de 5.º grado en deportes colectivos según disponibilidad del plantel; Desarrollo de habilidades individuales de ajedrez, atletismo (velocidad, resistencia, salto largo y bala ligera), gimnasia (rueda de carreta) o natación segura; Participación en juegos predeportivos aplicando reglas básicas y juego limpio',
      actitudinal:
        'Respeto por las reglas, los adversarios y el trabajo en equipo; Perseverancia, inclusión y autocontrol ante la competencia sana',
    },
    indicadores: [
      'Ejecuta fundamentos técnicos de 5.º grado en deportes colectivos (fútbol, baloncesto, balonmano, béisbol, béisbol 5 o voleibol) en juegos predeportivos.',
      'Aplica fundamentos básicos de ajedrez (mate en 1), atletismo (60–80 m, trote, salto largo, impulso de bala ligera) o gimnasia (rueda de carreta) con seguridad.',
      'Demuestra juego limpio, respeto a las reglas y cooperación durante las prácticas deportivas.',
    ],
    evaluacion: {
      diagnostica: ['Exploración de dominio de balón y conocimiento de reglas básicas.'],
      formativa: ['Circuitos técnicos por estaciones y minipartidos predeportivos (1v2, 3v3, mini voleibol).'],
      sumativa: ['Rúbrica de fundamentos técnicos, aplicación de reglas y conducta de juego limpio.'],
    },
    ejesTransversalesSugeridos: ['Inclusión y Atención a la Diversidad', 'Educación en Población y Convivencia Pacífica'],
    recursosSugeridos: ['Balones deportivos', 'Conos y aros', 'Tableros de ajedrez y colchonetas según disponibilidad'],
    semanaSugerida: {
      inicio: 'Calentamiento específico con balón o movilidad articular.',
      desarrollo: 'Práctica en estaciones técnicas y juego predeportivo con reglas adaptadas.',
      cierre: 'Vuelta a la calma y reflexión sobre respeto y juego limpio.',
      evidencia: 'Desempeño en circuitos técnicos y minipartidos.',
      criterio: 'Ejecución técnica acorde al grado, respeto a reglas y cooperación.',
      instrumento: 'Rúbrica analítica',
    },
  },

  // =========================================================================
  // TECNOLOGÍAS E INFORMÁTICA — 5.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g5-tec-t1-01',
    codigo: 'TEC-5-T1-01',
    grado: 5,
    asignaturaId: 'tecnologia',
    trimestre: 1,
    area: 'Ciudadanía y Cultura Digital',
    objetivo:
      'Utiliza dispositivos y servicios digitales de forma segura y ética, diferenciando herramientas y opciones de almacenamiento físico o en la nube, aplicando medidas de ciberseguridad y redactando correos electrónicos formales con netiqueta.',
    competencias: ['Tratamiento de la Información y Competencia Digital', 'Social y Ciudadana'],
    dfa: [
      'Distingue dispositivos educativos, herramientas digitales y tipos de almacenamiento físico/nube organizando carpetas y archivos.',
      'Aplica contraseñas seguras, identifica amenazas como virus, malware y phishing y utiliza el correo institucional con lenguaje formal y netiqueta.',
    ],
    contenidos: {
      conceptual:
        'Dispositivos tecnológicos educativos: características, funciones y utilidad en el aprendizaje; Uso responsable de la tecnología: normas básicas de cuidado y seguridad, principios de ética digital; Impacto de la tecnología en el aprendizaje y la vida diaria: beneficios y riesgos del mal uso tecnológico; Tipos y características de herramientas digitales: procesadores de texto, hojas de cálculo, software de presentaciones; Almacenamiento digital: concepto, tipos de almacenamiento (físico y nube), organización de archivos digitales; Seguridad digital: contraseñas seguras, protección de la información personal, ajustes de privacidad; Ciberseguridad: concepto básico, amenazas comunes (virus, malware y phishing), medidas preventivas; Comunicación formal y correo electrónico: correo institucional, normas de cortesía y netiqueta, lenguaje formal, archivos adjuntos',
      procedimental:
        'Identificación de funciones educativas de dispositivos y aplicación de normas de cuidado, seguridad y ética digital; Análisis de beneficios y riesgos del uso de la tecnología en la vida escolar y diaria; Diferenciación práctica de procesadores de texto, hojas de cálculo y presentaciones en tareas escolares; Organización de archivos y carpetas en almacenamiento físico y en la nube (carpeta NOMBRE_APELLIDO_5TO con Textos, Presentaciones y Cálculos); Creación de contraseñas seguras, configuración de privacidad y detección preventiva de virus, malware y phishing; Redacción y envío de correo institucional formal con cortesía, netiqueta y archivos adjuntos',
      actitudinal:
        'Responsabilidad, cuidado y ética en el manejo de dispositivos e información personal; Actitud crítica y preventiva frente a riesgos digitales y amenazas de ciberseguridad; Respeto y cortesía al comunicarse en entornos digitales',
    },
    indicadores: [
      'Reconoce las características y funciones de los dispositivos tecnológicos educativos y aplica normas básicas de cuidado y ética digital.',
      'Analiza beneficios y riesgos del uso de la tecnología y selecciona la herramienta digital adecuada (procesador de texto, hoja de cálculo o presentaciones).',
      'Organiza archivos y carpetas en almacenamiento físico y en la nube manteniendo una estructura clara.',
      'Crea contraseñas seguras, protege sus datos personales e identifica amenazas básicas como virus, malware y phishing.',
      'Redacta y envía correos electrónicos formales con archivos adjuntos aplicando normas de netiqueta.',
    ],
    evaluacion: {
      diagnostica: ['Cuestionario de emparejamiento sobre dispositivos educativos y diálogo sobre qué hace segura a una contraseña.'],
      formativa: [
        'Organizador Espina de Pescado sobre beneficios y riesgos del uso tecnológico.',
        'Actividad "Mi Empresa Escolar" (procesador de texto, hoja de cálculo y presentaciones) y organización de carpeta NOMBRE_APELLIDO_5TO.',
        'Juego "Ruta de la Ciberseguridad", dinámica "El Semáforo del Riesgo", "Detective de Phishing" y Laboratorio de Contraseñas.',
      ],
      sumativa: ['Simulacro "El Correo al Experto" con archivo adjunto y taller de netiqueta en muro colaborativo o Padlet.'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital', 'Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Equipos de aula o fichas offline', 'Ejemplos impresos de correos seguros y phishing', 'Guía de netiqueta'],
    semanaSugerida: {
      inicio: 'Diagnóstico con cuestionario de dispositivos y análisis de un correo ficticio para detectar señales de alerta.',
      desarrollo: 'Práctica de herramientas digitales, organización en carpetas/nube, contraseñas seguras, prevención de amenazas y redacción formal.',
      cierre: 'Socialización del muro de netiqueta y simulacro de envío de correo con adjunto.',
      evidencia: 'Carpeta organizada, laboratorio de contraseñas, análisis de phishing y correo formal.',
      criterio: 'Organiza archivos y aplica normas de seguridad, privacidad y netiqueta.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g5-tec-t2-01',
    codigo: 'TEC-5-T2-01',
    grado: 5,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Herramientas Digitales Creativas',
    objetivo:
      'Crea producciones digitales organizadas integrando narrativa digital, tablas, gráficos SmartArt, hojas de cálculo básicas, búsqueda fiable con citas y nociones de impresión 2D y 3D.',
    competencias: ['Tratamiento de la Información y Competencia Digital', 'Aprender a Aprender'],
    dfa: [
      'Elabora contenidos con narrativa digital (infografías, podcast, animaciones o video), tablas, SmartArt y hojas de cálculo con fórmulas y gráficos sencillos.',
      'Evalúa la fiabilidad de fuentes digitales, cita referencias básicas, detecta sesgos y prepara documentos para impresión 2D e introducción a impresión 3D.',
    ],
    contenidos: {
      conceptual:
        'Narrativa digital: infografías escolares, podcast escolar, animaciones, video; Procesador de texto: creación de tablas, uso de gráficos SmartArt; Introducción al manejo de datos: hojas de cálculo, estructura de celdas, ingreso de datos, fórmulas básicas, gráficos sencillos; Competencia en búsqueda y manejo de información: navegadores y buscadores confiables, evaluación de fiabilidad, concepto y tipos de información digital; Formatos digitales y uso responsable en proyectos: citas y referencias básicas, identificación de sesgos y veracidad; Impresión de documentos e introducción a la impresión 3D: formatos (texto y PDF), márgenes y calidad de imagen, componentes básicos y materiales 3D, prototipos',
      procedimental:
        'Producción de infografías, guiones de podcast, animaciones o videos escolares con propósito comunicativo; Creación de documentos integrando tablas estructuradas y gráficos SmartArt; Ingreso de datos en celdas, aplicación de fórmulas básicas y creación de gráficos sencillos en hojas de cálculo; Búsqueda en navegadores confiables, evaluación de fiabilidad, veracidad y sesgos, y registro de citas básicas; Preparación de documentos en formato texto y PDF ajustando márgenes y calidad de imagen, y exploración de componentes y materiales básicos de impresión 3D',
      actitudinal:
        'Honestidad intelectual al citar fuentes de información y evitar sesgos; Creatividad, orden y uso responsable de los recursos de impresión',
    },
    indicadores: [
      'Produce narrativas digitales claras (infografía, podcast, animación o video) integrando tablas y gráficos SmartArt.',
      'Maneja la estructura de celdas, ingresa datos y aplica fórmulas básicas y gráficos sencillos en hojas de cálculo.',
      'Evalúa la fiabilidad y veracidad de fuentes digitales, detecta sesgos e incluye citas y referencias básicas.',
      'Configura documentos (texto/PDF, márgenes y calidad de imagen) para impresión y reconoce componentes y materiales básicos de impresión 3D.',
    ],
    evaluacion: {
      diagnostica: ['Comparación de dos textos digitales para identificar cuál ofrece una fuente confiable y verificable.'],
      formativa: [
        'Mapa conceptual de formatos digitales (Cmaptools, Canva o esquema en cuaderno).',
        'Encuesta escolar y reporte gráfico en hoja de cálculo (p. ej. datos de crecimiento del huerto).',
        'Simulación de reorganización de disco duro y revisión de borradores de citas.',
      ],
      sumativa: ['Video tutorial o narrativa digital escolar y Kit de Información Escolar Imprimible en PDF con fuentes citadas.'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital'],
    recursosSugeridos: ['Procesador de texto y hoja de cálculo (o plantillas offline)', 'Rúbrica de fiabilidad de fuentes'],
    semanaSugerida: {
      inicio: 'Exploración de infografías, tablas, SmartArt y ejemplos de prototipos impresos en 3D.',
      desarrollo: 'Elaboración de narrativa digital, registro de datos en hoja de cálculo con gráficos y verificación/citación de fuentes.',
      cierre: 'Presentación del kit escolar imprimible y reflexión sobre márgenes, calidad y ahorro de papel.',
      evidencia: 'Narrativa digital, reporte gráfico en hoja de cálculo y kit imprimible con citas.',
      criterio: 'Integra herramientas digitales con claridad visual, datos organizados y fuentes confiables.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-tec-t3-01',
    codigo: 'TEC-5-T3-01',
    grado: 5,
    asignaturaId: 'tecnologia',
    trimestre: 3,
    area: 'Pensamiento Computacional',
    objetivo:
      'Diseña, representa y depura algoritmos sencillos utilizando patrones lógicos, condicionales si-entonces, eventos, bucles y diagramas de flujo claros para resolver problemas cotidianos.',
    competencias: ['Pensamiento Lógico-Matemático', 'Tratamiento de la Información y Competencia Digital'],
    dfa: [
      'Construye secuencias algorítmicas y diagramas de flujo sin cruces incorporando patrones lógicos, condicionales si-entonces, eventos y bucles.',
    ],
    contenidos: {
      conceptual:
        'Algoritmos y secuencias: pasos ordenados y condiciones, verificación y depuración de secuencias; Patrones lógicos: identificación de patrones, estructuras condicionales si-entonces; Programación con control de flujo: eventos, bucles para repetir acciones; Decisiones lógicas: aplicación de condiciones lógicas en juegos y simulaciones digitales; Representación gráfica de procesos: creación de diagramas de flujo claros sin cruces',
      procedimental:
        'Elaboración de pasos ordenados con condiciones, verificación y depuración (debugging) de secuencias; Identificación de patrones lógicos y aplicación de estructuras condicionales si-entonces; Programación o modelado desconectado con eventos y bucles de repetición; Aplicación de decisiones lógicas en juegos o simulaciones; Construcción de diagramas de flujo claros sin cruces para procesos cotidianos o escolares',
      actitudinal:
        'Pensamiento ordenado y perseverancia al depurar errores; Trabajo colaborativo y respeto durante la evaluación entre pares',
    },
    indicadores: [
      'Elabora, verifica y depura secuencias algorítmicas con pasos ordenados y condiciones.',
      'Identifica patrones lógicos y aplica estructuras condicionales si-entonces en retos guiados.',
      'Utiliza eventos y bucles de repetición para optimizar algoritmos en juegos o simulaciones.',
      'Representa procesos mediante diagramas de flujo claros sin cruces.',
    ],
    evaluacion: {
      diagnostica: ['Desafío desconectado de instrucciones precisas y modelado físico de un proceso cotidiano.'],
      formativa: [
        'Desafío de depuración (Debugging) sobre secuencias con errores intencionales.',
        'Evaluación por pares de un algoritmo con bucles de repetición.',
      ],
      sumativa: ['Diagrama de flujo claro sin cruces con estructura si-entonces aplicado a una tarea escolar (como el riego del huerto).'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital'],
    recursosSugeridos: ['Plantillas de símbolos de diagrama de flujo', 'Tarjetas lógicas', 'Entorno de bloques opcional'],
    semanaSugerida: {
      inicio: 'Modelado físico de un proceso cotidiano para descubrir pasos, condiciones y errores.',
      desarrollo: 'Resolución de retos de depuración, uso de eventos/bucles y trazado de diagramas de flujo sin cruces.',
      cierre: 'Coevaluación entre pares y socialización del diagrama aplicado al huerto o aula.',
      evidencia: 'Algoritmo depurado y diagrama de flujo sin cruces.',
      criterio: 'Secuencia lógica correcta, uso efectivo de condicionales/bucles y claridad gráfica.',
      instrumento: 'Lista de cotejo',
    },
  },
  // --- FAMILIA Y DESARROLLO COMUNITARIO (5 áreas oficiales MEDUCA 2026) ---
  {
    id: 'g5-fdc-01',
    codigo: 'TEC-5-FDC-01',
    grado: 5,
    asignaturaId: 'tecnologia',
    trimestre: 1,
    area: 'Familia y Desarrollo Comunitario — Administración del Hogar',
    objetivo:
      'Debate sobre el proceso de toma de decisiones y sus resultados, estima los deberes y derechos del consumidor para compras inteligentes y justifica necesidades de bienes y servicios usando la información del mercado.',
    competencias: ['Autonomía e Iniciativa Personal', 'Social y Ciudadana', 'Emprendimiento'],
    dfa: [
      'Aplica los pasos de la toma de decisiones considerando metas y valores, y analiza deberes, derechos del consumidor, bienes, servicios y etiquetado para compras responsables.',
    ],
    contenidos: {
      conceptual:
        'Toma de decisiones: concepto, proceso, asertividad; Educación al consumidor: concepto, deberes y derechos del consumidor panameño; Productos: bienes, servicios, el etiquetado',
      procedimental:
        'Identificación de características y aplicación de los pasos del proceso de toma de decisiones con asertividad; Confección de cuadro comparativo sobre los deberes y derechos del consumidor panameño; Clasificación de bienes y servicios considerando la información del etiquetado de los productos',
      actitudinal:
        'Reflexión, autorreflexión e iniciativa en la toma de decisiones; Valoración de ser un consumidor responsable y sensible respecto a deberes, derechos y etiquetado',
    },
    indicadores: [
      'Ordena los pasos del proceso de toma de decisiones considerando metas y valores personales.',
      'Clasifica y compara los deberes y derechos del consumidor panameño.',
      'Esquematiza bienes, servicios y las partes principales del etiquetado de los productos.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas sobre cómo eligen un producto antes de comprarlo.'],
      formativa: [
        'Infografía de los pasos de toma de decisiones y debate sobre metas y valores.',
        'Tríptico y cuadro comparativo (lámina o Canva) de deberes y derechos del consumidor panameño.',
      ],
      sumativa: ['Análisis de recibos de servicios del hogar y clasificación práctica de partes de etiquetas alimenticias.'],
    },
    ejesTransversalesSugeridos: ['Educación Económica y Financiera', 'Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Etiquetas de productos alimenticios', 'Copias de recibos de servicios básicos del hogar', 'Láminas o Canva'],
    semanaSugerida: {
      inicio: 'Conversatorio sobre decisiones cotidianas de compra y lectura rápida de etiquetas.',
      desarrollo: 'Elaboración de infografía de decisiones, cuadro de deberes/derechos y análisis de bienes, servicios y recibos.',
      cierre: 'Puesta en común de recomendaciones para ser consumidores responsables en el hogar.',
      evidencia: 'Infografía de decisiones, cuadro comparativo y análisis de recibos/etiquetas.',
      criterio: 'Identifica pasos de decisión, deberes/derechos y partes del etiquetado con precisión.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-fdc-02',
    codigo: 'TEC-5-FDC-02',
    grado: 5,
    asignaturaId: 'tecnologia',
    trimestre: 1,
    area: 'Familia y Desarrollo Comunitario — Alimentación y Nutrición',
    objetivo:
      'Selecciona macronutrientes que proveen energía mediante el manejo adecuado de las porciones de los alimentos y experimenta la medición de ingredientes en el desarrollo de recetas sencillas para los menús del día.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Organiza carbohidratos, proteínas y lípidos según su función y porciones en el Plato del Buen Comer.',
      'Interpreta recetas sencillas midiendo ingredientes líquidos y sólidos y utilizando utensilios y equipos básicos con seguridad.',
    ],
    contenidos: {
      conceptual:
        'Macronutrientes: carbohidratos, proteínas, lípidos; La receta: ingredientes y procedimientos, utensilios y equipos',
      procedimental:
        'Representación de macronutrientes que proveen energía y valor nutritivo, clasificándolos por funciones y manejo de porciones en la dieta diaria; Práctica de mediciones exactas en ingredientes líquidos y sólidos; Confección de un recetario de recetas nacionales sencillas y reconocimiento de utensilios y equipos básicos de cocina',
      actitudinal:
        'Interés por relacionar los macronutrientes con fuentes de energía, aportes nutricionales y porciones adecuadas; Disposición en la medición, colaboración en el recetario y sensibilización por la seguridad con equipos y utensilios',
    },
    indicadores: [
      'Organiza los macronutrientes (carbohidratos, proteínas y lípidos) con sus fuentes de mayor energía.',
      'Maneja porciones equilibradas tomando como referencia el Plato del Buen Comer.',
      'Identifica las partes de una receta y mide ingredientes sólidos y líquidos con exactitud.',
      'Demuestra manejo seguro de utensilios y equipos básicos al preparar recetas sencillas.',
    ],
    evaluacion: {
      diagnostica: ['Revisión de alimentos de la lonchera escolar para identificar posibles fuentes de energía.'],
      formativa: [
        'Cartel publicitario de fuentes de macronutrientes, esquema de menús (edad, sexo y salud) y debate sobre lípidos.',
        'Práctica guiada de medición de ingredientes líquidos y sólidos con utensilios básicos.',
      ],
      sumativa: ['Recetario digital o físico (líquidos, sopas, postres, carnes, ensaladas) y preparación de una receta nutritiva con normas de seguridad.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Tazas y cucharas medidoras', 'Recetas nacionales sencillas', 'Lámina del Plato del Buen Comer'],
    semanaSugerida: {
      inicio: 'Exploración del Plato del Buen Comer y clasificación de alimentos por macronutrientes.',
      desarrollo: 'Diseño de menús equilibrados, lectura de recetas y práctica segura de medición de ingredientes.',
      cierre: 'Exhibición del recetario nacional y evaluación de las normas de higiene y seguridad.',
      evidencia: 'Cartel de macronutrientes, esquema de menús y recetario con práctica de medición.',
      criterio: 'Clasifica macronutrientes y demuestra exactitud y seguridad al medir ingredientes.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g5-fdc-03',
    codigo: 'TEC-5-FDC-03',
    grado: 5,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Familia y Desarrollo Comunitario — Desarrollo Humano',
    objetivo:
      'Demuestra valores morales básicos para la formación integral y valora los factores protectores que previenen situaciones de riesgo reconociendo sus habilidades y destrezas.',
    competencias: ['Social y Ciudadana', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Analiza valores morales, actitudes asertivas y factores protectores que fortalecen la autoestima y el desarrollo integral.',
    ],
    contenidos: {
      conceptual:
        'Desarrollo humano: valores, actitudes, esparcimiento; Factores protectores: conceptos, autorreconocimiento',
      procedimental:
        'Clasificación de valores morales y comparación de resultados según actitudes en la adolescencia; Formulación de conceptos sobre factores protectores frente a amenazas cotidianas y reconocimiento de habilidades y destrezas',
      actitudinal:
        'Autovaloración integral basada en valores y disfrute de actitudes asertivas; Interés por reconocer los factores que contribuyen al desarrollo integral y a la autoestima',
    },
    indicadores: [
      'Describe valores morales fundamentales para el desarrollo integral.',
      'Analiza habilidades, destrezas y actitudes positivas en situaciones cotidianas.',
      'Expone factores protectores que fortalecen la autoestima y previenen situaciones de riesgo.',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio guiado sobre valores y actividades sanas de esparcimiento.'],
      formativa: [
        'Esquema escrito o digital de valores morales y actitudes asertivas.',
        'Infografía sobre factores protectores en la familia y escuela.',
      ],
      sumativa: ['Juego de roles demostrando habilidades, destrezas personales y respuestas asertivas ante riesgos.'],
    },
    ejesTransversalesSugeridos: ['Educación en Valores y Derechos Humanos', 'Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Tarjetas de casos cotidianos', 'Materiales para esquema e infografía'],
    semanaSugerida: {
      inicio: 'Dinámica de autorreconocimiento destacando talentos, valores y gustos sanos.',
      desarrollo: 'Clasificación de valores, comparación de actitudes y elaboración de infografía de factores protectores.',
      cierre: 'Presentación del juego de roles y compromiso personal de autocuidado.',
      evidencia: 'Esquema de valores, infografía y participación en juego de roles.',
      criterio: 'Reconoce valores, actitudes asertivas y factores protectores claros.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-fdc-04',
    codigo: 'TEC-5-FDC-04',
    grado: 5,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Familia y Desarrollo Comunitario — Vivienda y Ambiente',
    objetivo:
      'Visualiza la importancia del mantenimiento de áreas verdes para evitar la propagación de insectos y roedores y diseña estrategias sencillas de prevención y control de vectores nocivos para la salud.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Social y Ciudadana'],
    dfa: [
      'Propone un plan de mantenimiento de áreas verdes y estrategias preventivas contra vectores para mantener la vivienda sana y segura.',
    ],
    contenidos: {
      conceptual:
        'Conservación de los espacios: áreas verdes, control de vectores, mantenimiento preventivo',
      procedimental:
        'Diseño de un plan sencillo de conservación y mantenimiento de áreas verdes de la vivienda; Descripción de características de vectores comunes y medidas de prevención en interiores y exteriores del hogar',
      actitudinal:
        'Valoración del cuidado de los espacios interiores y alrededores de la casa; Reflexión sobre hábitos de aseo y mantenimiento para prevenir enfermedades',
    },
    indicadores: [
      'Identifica áreas verdes en condiciones de orden, limpieza, estética y buen gusto.',
      'Propone estrategias progresivas para prevenir la cría y propagación de insectos y roedores.',
    ],
    evaluacion: {
      diagnostica: ['Observación de imágenes de patios y viviendas para detectar posibles criaderos de vectores.'],
      formativa: ['Cuadro de doble entrada relacionando enfermedades transmitidas por insectos/roedores con estrategias de prevención.'],
      sumativa: ['Mini maqueta de vivienda destacando áreas verdes ordenadas, limpias y libres de vectores (proyecto interdisciplinario).'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible', 'Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Materiales reciclables para mini maqueta', 'Imágenes comparativas de áreas verdes y criaderos'],
    semanaSugerida: {
      inicio: 'Recorrido o análisis de imágenes para identificar cómo el orden previene insectos y roedores.',
      desarrollo: 'Elaboración del cuadro de doble entrada sobre vectores y construcción guiada de mini maqueta de vivienda.',
      cierre: 'Exhibición de maquetas explicando acciones preventivas realizables en casa.',
      evidencia: 'Cuadro de doble entrada y mini maqueta de vivienda saludable.',
      criterio: 'Propone medidas viables de conservación y control de vectores.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-fdc-05',
    codigo: 'TEC-5-FDC-05',
    grado: 5,
    asignaturaId: 'tecnologia',
    trimestre: 3,
    area: 'Familia y Desarrollo Comunitario — Vestuario y Textiles',
    objetivo:
      'Distingue los símbolos de la etiqueta de la ropa para su mantenimiento adecuado y desarrolla un muestrario de puntadas básicas de costura para reparaciones y confección.',
    competencias: ['Autonomía e Iniciativa Personal', 'Emprendimiento'],
    dfa: [
      'Interpreta la simbología de etiquetas de cuidado textil y elabora un muestrario de puntadas básicas (hilván, punto atrás y punto de lado) con seguridad.',
    ],
    contenidos: {
      conceptual:
        'Manejo de las prendas de vestir: la etiqueta de la ropa, simbología, muestrario, puntadas básicas',
      procedimental:
        'Descripción de la simbología presente en las etiquetas de cuidado de las prendas de vestir; Elaboración de un muestrario de puntadas básicas de costura (hilván, punto atrás o pespunte y punto de lado) en diferentes materiales',
      actitudinal:
        'Interés por el correcto manejo de etiquetas para alargar la vida útil del vestuario; Disposición y orden para participar en proyectos de confección y costura',
    },
    indicadores: [
      'Diferencia los símbolos básicos de la etiqueta de la ropa y su significado de cuidado.',
      'Crea un muestrario de puntadas básicas (hilván, punto atrás o pespunte y punto de lado) para reparaciones y confección.',
    ],
    evaluacion: {
      diagnostica: ['Revisión de etiquetas de prendas escolares o traídas de casa para identificar símbolos conocidos.'],
      formativa: ['Muestrario ilustrado de simbología de etiquetas con su significado de lavado, secado y planchado.'],
      sumativa: ['Proyecto práctico de muestrario de puntadas básicas sobre canva/cañamazo, henequén o tela.'],
    },
    ejesTransversalesSugeridos: ['Educación Económica y Financiera', 'Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Etiquetas de ropa', 'Retazos de canva/cañamazo, henequén o tela', 'Aguja roma e hilo'],
    semanaSugerida: {
      inicio: 'Lectura comparativa de etiquetas de cuidado textil y normas de seguridad al coser.',
      desarrollo: 'Organización del muestrario de símbolos y práctica guiada de hilván, punto atrás y punto de lado.',
      cierre: 'Presentación del muestrario terminado explicando su utilidad para reparar prendas.',
      evidencia: 'Muestrario de simbología y muestrario de puntadas básicas.',
      criterio: 'Interpreta símbolos correctamente y ejecuta puntadas básicas con prolijidad y seguridad.',
      instrumento: 'Lista de cotejo',
    },
  },
  // --- AGRICULTURA (4 áreas oficiales MEDUCA 2026) ---
  {
    id: 'g5-agr-01',
    codigo: 'TEC-5-AGR-01',
    grado: 5,
    asignaturaId: 'tecnologia',
    trimestre: 1,
    area: 'Agricultura — Jardín y Especies Vegetales',
    objetivo:
      'Distingue tipos de jardín escolar, clasifica plantas según su necesidad de luz y aplica cuidados básicos de riego, poda, control de maleza, plagas y enfermedades de forma cooperativa.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Social y Ciudadana'],
    dfa: [
      'Diferencia jardines botánico, medicinal y alimenticio y selecciona especies según luz (sombra, semisombra y luz directa).',
      'Ejecuta labores de riego, poda, desmalezado y detección temprana de plagas y enfermedades.',
    ],
    contenidos: {
      conceptual:
        'Tipos de jardín: concepto, jardín botánico, jardín medicinal, jardín alimenticio; Clasificación de las plantas según la necesidad de luz: de sombra, semisombra, luz directa; Cuidados de las plantas: riego, control de plagas, control de enfermedades, poda, control de maleza',
      procedimental:
        'Confección de parcelas, clasificación y preparación de jardines escolares (botánico, medicinal y alimenticio); Clasificación de plantas y regulación de su exposición a la luz mediante ubicación o mallas de sombra; Prevención y control de plagas y enfermedades, limpieza, abrillantamiento, riego, poda y eliminación de malezas',
      actitudinal:
        'Responsabilidad, constancia y trabajo cooperativo en el cuidado del jardín escolar; Valoración de las especies vegetales por su aporte estético, medicinal y alimenticio',
    },
    indicadores: [
      'Interpreta el concepto de jardín y distingue los tipos botánico, medicinal y alimenticio en un cuadro comparativo.',
      'Diseña parcelas escolares y clasifica plantas según sus necesidades de luz (sombra, semisombra y luz directa), regulando su exposición.',
      'Realiza riego, limpieza, poda y control de maleza, y detecta señales tempranas de plagas y enfermedades en equipo.',
    ],
    evaluacion: {
      diagnostica: ['Muro de ideas y excursión escolar observando tipos de jardines y exposición solar del plantel.'],
      formativa: [
        'Cuadro comparativo ilustrado de jardines botánico, medicinal y alimenticio.',
        'Laboratorio y tabla de seguimiento de luz regulando ubicación o mallas de sombra.',
      ],
      sumativa: ['Cronograma de riego, limpieza y poda junto con afiches de seguimiento y prevención de plagas.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible', 'Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Plantas o semillas escolares', 'Malla de sombra o cartulinas', 'Regaderas y guantes'],
    semanaSugerida: {
      inicio: 'Excursión breve por el plantel para observar jardines y zonas de sol y sombra.',
      desarrollo: 'Diseño de parcelas, clasificación lumínica y práctica de riego, poda, desmalezado y observación de plagas.',
      cierre: 'Socialización del cronograma de cuidado y afiches preventivos.',
      evidencia: 'Cuadro de jardines, tabla de luz, cronograma y afiche de plagas.',
      criterio: 'Clasifica correctamente jardines y plantas por luz y cumple rutinas de cuidado.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-agr-02',
    codigo: 'TEC-5-AGR-02',
    grado: 5,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Agricultura — Tecnología Práctica y Funcional',
    objetivo:
      'Categoriza las herramientas agrícolas manuales según las labores de campo y aplica medidas básicas de uso seguro, limpieza, afilado y almacenamiento.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Identifica, clasifica y mantiene en buen estado las herramientas agrícolas manuales (machete, hacha, azadón, piqueta, rastrillo, azada, pala y coa).',
    ],
    contenidos: {
      conceptual:
        'Las herramientas agrícolas manuales: tipos (machete, hacha, azadón, piqueta, rastrillo, azada, pala y coa), uso según labor, cuidados y mantenimiento (limpieza, afilado y almacenamiento)',
      procedimental:
        'Categorización de herramientas agrícolas manuales según las labores de preparación, siembra y mantenimiento; Aplicación de normas de mantenimiento correcto: limpieza, afilado supervisado y almacenamiento seguro',
      actitudinal:
        'Respeto estricto por las normas de seguridad al manipular herramientas; Cuidado, orden y responsabilidad con los recursos del depósito escolar',
    },
    indicadores: [
      'Agrupa herramientas agrícolas manuales en un cuadro comparativo según la labor que realizan.',
      'Selecciona la herramienta adecuada para cada actividad agrícola del huerto.',
      'Demuestra procedimientos básicos de limpieza, afilado y almacenamiento seguro con apoyo docente.',
    ],
    evaluacion: {
      diagnostica: ['Definición de herramienta agrícola y recorrido observando el depósito escolar.'],
      formativa: ['Dibujos con rotulación de herramientas y cuadro comparativo herramienta–labor.'],
      sumativa: ['Ficha de medidas de mantenimiento y práctica guiada de campo aplicando normas de seguridad y guardado.'],
    },
    ejesTransversalesSugeridos: ['Educación Vial y Prevención de Riesgos'],
    recursosSugeridos: ['Herramientas manuales escolares', 'Paños de limpieza', 'Láminas ilustrativas de herramientas'],
    semanaSugerida: {
      inicio: 'Visita guiada al depósito escolar para reconocer y rotular cada herramienta.',
      desarrollo: 'Elaboración del cuadro herramienta–labor y demostración segura de uso, limpieza y almacenamiento.',
      cierre: 'Puesta en común de reglas de seguridad y verificación de orden del depósito.',
      evidencia: 'Dibujos rotulados, cuadro comparativo y lista de mantenimiento.',
      criterio: 'Asocia cada herramienta con su labor y aplica normas de seguridad y mantenimiento.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g5-agr-03',
    codigo: 'TEC-5-AGR-03',
    grado: 5,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Agricultura — Producción de Alimentos para Consumo Humano',
    objetivo:
      'Aplica métodos modernos de selección de semillas y germinación, explica el papel de nuevas tecnologías como GPS y drones en la agricultura y clasifica los usos escolares, familiares y comunitarios de la producción del huerto.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Emprendimiento', 'Tratamiento de la Información y Competencia Digital'],
    dfa: [
      'Prepara el terreno y semilleros con registro de germinación, explica aplicaciones de GPS y drones y propone usos de emprendimiento para la producción del huerto.',
    ],
    contenidos: {
      conceptual:
        'Métodos de producción: método moderno, selección de semilla, germinación; Nuevas tecnologías: GPS, drones, otras tecnologías agrícolas; Usos de la producción del huerto: uso escolar, uso familiar, venta a la comunidad',
      procedimental:
        'Selección y preparación del terreno (limpieza, aireación, nivelación e incorporación de materia orgánica), selección de cultivos y épocas de siembra/cosecha; Investigación y exposición oral sobre el uso de GPS, drones y otras tecnologías agrícolas; Clasificación y aprovechamiento de los productos del huerto escolar con enfoque de emprendimiento',
      actitudinal:
        'Interés por innovar mediante métodos modernos y nuevas tecnologías agrícolas; Disposición para emprender, cooperar y valorar la seguridad alimentaria familiar y comunitaria',
    },
    indicadores: [
      'Selecciona semillas y prepara semilleros registrando la germinación en una bitácora.',
      'Muestra interés y explica cómo el GPS, los drones y otras tecnologías apoyan el monitoreo y la planificación agrícola.',
      'Clasifica los usos de la producción del huerto en un cuadro sinóptico y propone ideas de emprendimiento escolar o comunitario.',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio sobre cómo nacen las semillas y qué tecnologías han visto en fincas o noticias.'],
      formativa: [
        'Preparación de semilleros y bitácora de germinación en terreno nivelado y aireado.',
        'Investigación y exposición oral sobre aplicaciones de GPS y drones en la agricultura.',
      ],
      sumativa: ['Mapa mental de usos del huerto, afiches/cápsulas informativas y feria escolar simbólica con roles de productores, vendedores y consumidores.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible', 'Educación Económica y Financiera', 'Inteligencia Artificial y Ciudadanía Digital'],
    recursosSugeridos: ['Semillas y bandejas de germinación', 'Bitácora de campo', 'Imágenes o fichas sobre GPS y drones'],
    semanaSugerida: {
      inicio: 'Selección de semillas y revisión de pasos para limpiar, airear y nivelar el terreno.',
      desarrollo: 'Siembra en semilleros, investigación sobre GPS y drones y clasificación de usos del huerto.',
      cierre: 'Feria escolar simbólica mostrando la ruta del producto del huerto a la mesa y comunidad.',
      evidencia: 'Semillero con bitácora, exposición de GPS/drones y mapa mental de usos.',
      criterio: 'Registra germinación, explica tecnologías agrícolas y clasifica usos con enfoque emprendedor.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-agr-04',
    codigo: 'TEC-5-AGR-04',
    grado: 5,
    asignaturaId: 'tecnologia',
    trimestre: 3,
    area: 'Agricultura — Agricultura Agrosostenible',
    objetivo:
      'Clasifica los suelos según su origen y características físicas y elabora abonos orgánicos como bocashi, compostaje y bioles para promover prácticas agrosostenibles en el huerto escolar.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Aprender a Aprender'],
    dfa: [
      'Distingue suelos arcillosos, limosos y arenosos mediante observación práctica y prepara abonos orgánicos (bocashi, compostaje y bioles) valorando su impacto ambiental.',
    ],
    contenidos: {
      conceptual:
        'Clasificación de los suelos según su origen y características: arcilloso, limoso, arenoso; Cuidados del ambiente y abono orgánico: bocashi, compostaje, bioles',
      procedimental:
        'Comparación y muestreo práctico de suelos arcillosos, limosos y arenosos según color, textura y humedad; Clasificación de técnicas de agricultura orgánica y preparación guiada de abonos orgánicos (bocashi, compostaje y bioles)',
      actitudinal:
        'Conciencia ecológica y compromiso con la conservación del suelo; Constancia y responsabilidad en la preparación y aplicación de abonos orgánicos',
    },
    indicadores: [
      'Identifica los componentes del suelo y clasifica muestras (arcilloso, limoso y arenoso) usando lupa y fichas.',
      'Realiza muestreos o maquetas representando los tipos de suelo y sus características.',
      'Clasifica bocashi, compostaje y bioles, participa en su preparación guiada y valora su impacto positivo en el ambiente.',
    ],
    evaluacion: {
      diagnostica: ['Exploración táctil de muestras de tierra del entorno escolar comentando diferencias de color y textura.'],
      formativa: [
        'Experimentos de color, textura y retención de humedad con cuadro sinóptico en Canva o cuaderno.',
        'Infografía sobre agricultura orgánica y tipos de abono (bocashi, compostaje y bioles).',
      ],
      sumativa: ['Maqueta de tipos de suelo y laboratorio de compostaje, bocashi o bioles con bitácora de aplicación en parcelas.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Muestras de suelo arcilloso, limoso y arenoso', 'Lupas escolares', 'Residuos orgánicos para compostaje/bocashi'],
    semanaSugerida: {
      inicio: 'Observación con lupa y pruebas de humedad en distintas muestras de suelo.',
      desarrollo: 'Construcción de maqueta/cuadro de suelos y elaboración guiada de compostaje, bocashi o bioles.',
      cierre: 'Revisión de la bitácora de aplicación en parcelas y conclusiones ambientales.',
      evidencia: 'Cuadro sinóptico, maqueta de suelos y bitácora de abono orgánico.',
      criterio: 'Diferencia tipos de suelo y aplica técnicas responsables de abonado orgánico.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-tec-t3-02',
    codigo: 'TEC-5-T3-02',
    grado: 5,
    asignaturaId: 'tecnologia',
    trimestre: 3,
    area: 'Artes Industriales',
    objetivo:
      'Diseña y construye prototipos tecnológicos funcionales integrando mecanismos simples (poleas, palancas o circuito eléctrico básico) con normas estrictas de seguridad.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Planifica con planos simples y ensambla un prototipo funcional con mecanismo o circuito sencillo verificando seguridad eléctrica y mecánica.',
    ],
    contenidos: {
      conceptual:
        'Diseño de prototipos: problema, boceto, lista de materiales, prueba y mejora; Mecanismos simples: polea, eje y rueda y palanca; Electricidad segura con pilas AA: interruptor y LED o bombillito',
      procedimental:
        'Planificación y boceto de un prototipo escolar; Construcción de una grúa didáctica con polea o una linterna/semáforo escolar funcional con batería de 1.5–3 V; Prueba de funcionamiento y ajuste con normas estrictas de seguridad',
      actitudinal:
        'Rigor técnico, trabajo colaborativo y respeto irrestricto a normas de seguridad (nunca usar tomacorrientes)',
    },
    indicadores: [
      'Presenta un plano previo con lista de materiales y pasos de construcción.',
      'Ensambla un prototipo funcional con mecanismo simple o circuito de bajo voltaje cumpliendo normas de seguridad.',
    ],
    evaluacion: {
      diagnostica: ['Revisión de regla de oro: uso exclusivo de pilas de bajo voltaje (1.5–3 V) en proyectos escolares.'],
      formativa: ['Prueba de funcionamiento parcial del mecanismo o circuito antes del acabado estético.'],
      sumativa: ['Feria de prototipos funcionales de 5.º grado con ficha técnica de diseño y mejora.'],
    },
    ejesTransversalesSugeridos: ['Educación Vial y Prevención de Riesgos', 'Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Cartón grueso, palillos/ejes, carretes reciclados', 'Pila AA, portapilas, cable delgado, LED', 'Cinta aislante'],
    semanaSugerida: {
      inicio: 'Planteamiento del reto tecnológico y normas de seguridad eléctrica y mecánica.',
      desarrollo: 'Construcción, prueba de funcionamiento y ajuste del prototipo.',
      cierre: 'Exhibición demostrativa en feria interna de aula.',
      evidencia: 'Prototipo funcional y ficha técnica de mejora.',
      criterio: 'Cumple normas de seguridad y demuestra funcionamiento efectivo.',
      instrumento: 'Rúbrica analítica',
    },
  },
];
