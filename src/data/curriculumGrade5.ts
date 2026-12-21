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
        'Comunicación mixta y señales viales (preventivas, reglamentarias e informativas); Textos descriptivos: etopeya, prosopografía, retrato, autorretrato y topografía; Técnicas orales: entrevista, exposición oral y argumentación oral',
      procedimental:
        'Clasificación e interpretación de señales viales en recorridos escolares; Redacción de etopeyas, prosopografías, retratos, autorretratos y topografías; Planificación y ejecución de entrevistas, exposiciones y argumentaciones orales',
      actitudinal:
        'Valoración de las señales viales para la seguridad ciudadana; Creatividad y respeto al describir personas y lugares; Escucha activa, cortesía y seguridad al expresarse en público',
    },
    indicadores: [
      'Clasifica señales viales preventivas, reglamentarias e informativas y explica su función social en la comunidad.',
      'Redacta textos descriptivos diferenciando etopeya, prosopografía, retrato, autorretrato y topografía con vocabulario preciso.',
      'Participa en entrevistas, exposiciones y argumentaciones orales aplicando pautas de entonación, coherencia y respeto.',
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
        'Uso de la mayúscula: nombres propios, sobrenombres, seudónimos, títulos de obras y establecimientos; Signos de puntuación: punto, coma (incluyendo elisión del verbo), punto y coma, dos puntos, raya y paréntesis; Uso correcto de los grafemas b, v, c, s, z, x y h; El párrafo: idea principal e ideas secundarias',
      procedimental:
        'Corrección de mayúsculas en textos periodísticos y literarios; Aplicación de signos de puntuación y elisión del verbo en oraciones y diálogos; Ejercitación contextualizada de grafemas b, v, c, s, z, x y h; Identificación y redacción de párrafos con idea principal y secundarias',
      actitudinal:
        'Responsabilidad y rigor al revisar la ortografía de sus textos; Valoración de la puntuación para evitar ambigüedades; Perseverancia en la mejora de la coherencia del párrafo',
    },
    indicadores: [
      'Aplica correctamente las mayúsculas en nombres propios, sobrenombres, seudónimos, títulos de obras y establecimientos.',
      'Utiliza punto, coma (incluida la elisión del verbo), punto y coma, dos puntos, raya y paréntesis en escritos propios.',
      'Escribe correctamente vocablos con b, v, c, s, z, x y h en contextos oracionales.',
      'Identifica y redacta párrafos diferenciando con claridad la idea principal y las ideas secundarias.',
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
        'Textos publicitarios: nombre, imágenes, descripción, marca y eslogan; El informe de investigación: estructura, pasos y redacción objetiva; Enriquecimiento léxico: parónimos, denotación y connotación',
      procedimental:
        'Análisis y diseño de anuncios publicitarios responsables con marca y eslogan; Investigación guiada, organización de datos y redacción de un informe escolar; Diferenciación de parónimos y de significados denotativos y connotativos en textos reales',
      actitudinal:
        'Sentido crítico frente a los mensajes publicitarios; Honestidad y orden al reportar hallazgos de investigación; Interés por ampliar el vocabulario personal',
    },
    indicadores: [
      'Elabora un texto publicitario identificando e integrando nombre, imagen, descripción, marca y eslogan.',
      'Redacta un informe de investigación escolar con portada, introducción, desarrollo, conclusiones y fuentes.',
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
        'El sustantivo: propios/comunes, concretos/abstractos, individuales/colectivos, género y número; El adjetivo: calificativos, determinativos, demostrativos, posesivos, indefinidos y numerales; El pronombre: personales, demostrativos y posesivos; El verbo: regulares e irregulares, tiempos simples (pasado, presente y futuro); Conjunciones y conectores textuales (adición, contraste, secuencia, equivalencia, causa, consecuencia y finalidad)',
      procedimental:
        'Clasificación morfológica de sustantivos, adjetivos y pronombres en textos diversos; Conjugación de verbos regulares e irregulares en tiempos simples; Enlace coherente de párrafos mediante conjunciones y conectores textuales',
      actitudinal:
        'Interés por la precisión gramatical en la producción oral y escrita; Valoración de los conectores para dar fluidez y lógica a sus textos',
    },
    indicadores: [
      'Clasifica sustantivos por su significado, género y número en textos seleccionados.',
      'Identifica y emplea adjetivos calificativos y determinativos (demostrativos, posesivos, indefinidos y numerales).',
      'Reconoce pronombres personales, demostrativos y posesivos y evita repeticiones innecesarias.',
      'Conjuga verbos regulares e irregulares en pasado, presente y futuro.',
      'Aplica conjunciones y conectores de adición, contraste, secuencia, equivalencia, causa, consecuencia y finalidad.',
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
        'Enunciados oracionales y no oracionales; El sujeto: núcleo, sujeto simple y compuesto; El predicado nominal (verbo copulativo y atributo) y el predicado verbal',
      procedimental:
        'Diferenciación entre frases (no oracionales) y oraciones en títulos y textos; Identificación del sujeto, su núcleo y su clasificación en simple o compuesto; Análisis comparativo entre predicado nominal y predicado verbal en oraciones propias',
      actitudinal:
        'Rigor en el análisis sintáctico; Disposición para revisar la claridad y sentido completo de sus oraciones',
    },
    indicadores: [
      'Distingue enunciados oracionales y no oracionales en contextos reales (titulares, diálogos, carteles).',
      'Identifica el núcleo del sujeto y clasifica sujetos simples y compuestos.',
      'Diferencia el predicado nominal (verbo copulativo y atributo) del predicado verbal y redacta ejemplos.',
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
        'Lectura comprensiva: niveles literal, inferencial y crítico; Paratextos: contraportada, sinopsis, diagramas, esquemas y mapas; Textos literarios, no literarios y textos multimodales; Organizadores gráficos: línea de tiempo y mapa mental; Fuentes de información (libros, periódicos, revistas y electrónicas) y diccionario virtual',
      procedimental:
        'Formulación de preguntas literales, inferenciales y críticas sobre textos leídos; Predicción e interpretación a partir de contraportadas, sinopsis, diagramas y mapas; Elaboración de líneas de tiempo y mapas mentales; Búsqueda responsable en fuentes impresas y electrónicas y consulta en diccionario virtual',
      actitudinal:
        'Gusto por la lectura autónoma y crítica; Ética y responsabilidad al consultar y citar fuentes digitales; Valoración de los organizadores gráficos como técnicas de estudio',
    },
    indicadores: [
      'Responde con evidencia textual preguntas de nivel literal, inferencial y crítico.',
      'Interpreta paratextos (contraportada, sinopsis, diagramas, esquemas y mapas) para anticipar y comprender el contenido.',
      'Diferencia textos literarios, no literarios y multimodales según su propósito y formato.',
      'Organiza información relevante mediante líneas de tiempo y mapas mentales.',
      'Consulta libros, periódicos, revistas, fuentes electrónicas y diccionarios virtuales con criterio de confiabilidad.',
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
        'Textos lúdicos (refranes) y narrativos: novela breve/fragmentada, mitos, cuento realista y fantástico, fábula (moraleja) y leyenda; La poesía: verso, estrofa, rima consonante y asonante, ritmo y acrósticos; Figuras literarias: aliteración y onomatopeya; Textos dramáticos: guion (personajes, diálogos, monólogos, acotaciones) y puesta en escena',
      procedimental:
        'Interpretación de refranes y comparación de mitos, cuentos, fábulas y leyendas panameñas; Composición de poemas cortos y acrósticos identificando versos, estrofas, rimas, aliteraciones y onomatopeyas; Escritura y dramatización de un guion teatral breve con diálogos, monólogos y acotaciones',
      actitudinal:
        'Disfrute de la lectura literaria y respeto por las tradiciones orales de Panamá; Expresión creativa de emociones; Trabajo colaborativo y empatía durante la puesta en escena',
    },
    indicadores: [
      'Interpreta refranes y distingue características de mitos, novelas breves, cuentos realistas/fantásticos, fábulas y leyendas.',
      'Analiza versos, estrofas, rima consonante/asonante y ritmo, y redacta acrósticos y poemas breves.',
      'Reconoce y crea ejemplos de aliteración y onomatopeya en textos poéticos y narrativos.',
      'Elabora y representa un guion dramático integrando personajes, diálogos, monólogos y acotaciones.',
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
        'Múltiplos, divisores y factores de un número natural; Criterios de divisibilidad entre 2, 3, 5, 7 y la unidad seguida de ceros; Números primos y compuestos y Criba de Eratóstenes; Descomposición en factores primos, mínimo común múltiplo (m.c.m.) y máximo común divisor (m.c.d.)',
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
        'Unidades de área en el Sistema Internacional: m², múltiplos y submúltiplos; Longitud en el Sistema Inglés (pulgada, pie, yarda, milla) y equivalencias con el SI; Masa en el Sistema Inglés (onza, libra, quintal) y equivalencias con el SI; Capacidad en el Sistema Inglés (onza fluida, pinta, cuarto, galón) y equivalencias con el litro',
      procedimental:
        'Conversión entre múltiplos y submúltiplos del m²; Medición y conversión de longitud, masa y capacidad dentro del Sistema Inglés; Aplicación de factores de equivalencia entre el Sistema Internacional y el Sistema Inglés en contextos de Panamá',
      actitudinal:
        'Precisión al utilizar instrumentos y factores de conversión; Valoración del uso correcto de ambos sistemas en el comercio y el hogar',
    },
    indicadores: [
      'Convierte unidades de área entre el metro cuadrado, sus múltiplos y submúltiplos.',
      'Aplica equivalencias de longitud entre pulgada, pie, yarda, milla y unidades del SI.',
      'Resuelve conversiones de masa (onza, libra, quintal) y capacidad (onza fluida, pinta, cuarto, galón) entre ambos sistemas.',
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
        'Variable, dato, población y muestra; Frecuencia absoluta, frecuencia relativa y tabla de frecuencias; Gráficas circulares (pastel) y medidas de tendencia central: media, mediana y moda; Probabilidad: fenómenos determinísticos y aleatorios, seguro/posible/imposible y razón favorables/posibles',
      procedimental:
        'Recolección y tabulación de datos escolares identificando población, muestra, frecuencia absoluta y relativa; Construcción e interpretación de gráficas circulares y cálculo de media, mediana y moda; Clasificación de experimentos aleatorios y cálculo de probabilidad sencilla en fracciones',
      actitudinal:
        'Objetividad al interpretar información estadística; Valoración del análisis de datos y la probabilidad para tomar decisiones informadas',
    },
    indicadores: [
      'Identifica variable, dato, población y muestra en encuestas escolares sencillas.',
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
        'Espacio geográfico de Panamá en el mundo: coordenadas (latitud y longitud), posición global/regional, forma, superficie, límites y puntos extremos; Aspectos físicos de Panamá: relieve, costas, hidrografía (vertientes Caribe y Pacífico), clima, vegetación/bosques y fauna; División político-administrativa: provincias, comarcas, distritos y corregimientos; Gestión integral de riesgos en el centro educativo',
      procedimental:
        'Localización de Panamá en mapas y globos terráqueos usando latitud y longitud; Representación cartográfica del relieve, ríos de ambas vertientes, climas y división política; Elaboración y práctica de un plan básico de prevención y evacuación escolar',
      actitudinal:
        'Orgullo por la riqueza geográfica de Panamá; Compromiso con la conservación de los bosques y ríos; Responsabilidad y calma durante simulacros escolares',
    },
    indicadores: [
      'Ubica a Panamá mediante coordenadas de latitud y longitud y señala su posición global, regional, límites y puntos extremos.',
      'Describe las características del relieve, costas, hidrografía (vertientes del Caribe y Pacífico), clima, vegetación y fauna de Panamá.',
      'Identifica en el mapa la división política de Panamá en provincias, comarcas, distritos y corregimientos.',
      'Aplica medidas y protocolos de gestión integral de riesgos en el centro educativo.',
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
        'Población panameña: grupos originarios, afrodescendientes (coloniales, afroantillanos y afropanameños), otras etnias y migraciones; Instituciones públicas de derechos: Defensoría del Pueblo, Órgano Judicial y Ministerio Público; Organismos internacionales protectores de derechos humanos',
      procedimental:
        'Investigación de los aportes culturales de los distintos grupos étnicos de Panamá; Análisis de casos cotidianos para identificar a qué institución acudir para defender derechos; Comparación de la labor de organismos nacionales e internacionales de derechos',
      actitudinal:
        'Respeto, tolerancia y rechazo a toda forma de discriminación; Valoración de la interculturalidad panameña y la defensa de la dignidad humana',
    },
    indicadores: [
      'Describe los grupos étnicos de Panamá (originarios, afrodescendientes y otras etnias) y explica causas de las migraciones.',
      'Explica las funciones de la Defensoría del Pueblo, el Órgano Judicial y el Ministerio Público en la protección de derechos.',
      'Identifica organismos internacionales que promueven y defienden los derechos humanos.',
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
        'Recursos naturales de Panamá: clasificación y conservación; Actividades económicas: sectores, Panamá como centro de servicios, importaciones y exportaciones, MIPYME, cooperativismo y emprendimiento; Medios de transporte, comunicación y el Canal de Panamá (funcionamiento, importancia y ampliación); Circulación vial: ATTT, Ley 34, reglamentos y cultura vial',
      procedimental:
        'Clasificación de recursos renovables y no renovables y propuestas de conservación; Elaboración de esquemas de los sectores económicos y del comercio exterior de Panamá; Explicación del funcionamiento y beneficios de la ampliación del Canal de Panamá; Análisis de normas viales de la ATTT y de la Ley 34 en casos cotidianos',
      actitudinal:
        'Conciencia ecológica frente al uso sostenible de recursos; Espíritu emprendedor y cooperativo; Respeto y responsabilidad como peatón y usuario vial',
    },
    indicadores: [
      'Clasifica los recursos naturales de Panamá y propone acciones viables para su conservación.',
      'Distingue los sectores económicos, importaciones/exportaciones y el valor de las MIPYME, el cooperativismo y el emprendimiento.',
      'Explica el funcionamiento, importancia histórica/económica y la ampliación del Canal de Panamá.',
      'Identifica funciones de la ATTT, principios de la Ley 34 y practica normas de cultura vial.',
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
        'Períodos de la historia de Panamá: Prehispánico, Colonial, Unión a Colombia y Republicano; Derechos y deberes según la Constitución Política: individuales, sociales y políticos; Acontecimientos importantes: 15 de agosto de 1519, 15 de agosto de 1914, 9 de enero de 1964, 3, 5, 10 y 28 de noviembre, Día de los Símbolos Patrios y 20 de diciembre de 1989; Elementos representativos: Flor del Espíritu Santo, moneda, vestuario típico y águila harpía',
      procedimental:
        'Construcción de una línea de tiempo con los cuatro períodos históricos de Panamá; Clasificación de derechos y deberes individuales, sociales y políticos en situaciones reales; Explicación del significado cívico de las efemérides patrias y el uso correcto de los Símbolos Patrios; Elaboración de fichas culturales sobre elementos representativos de la nación',
      actitudinal:
        'Identidad nacional, respeto por la memoria histórica y por los símbolos patrios; Compromiso con el cumplimiento de los deberes ciudadanos',
    },
    indicadores: [
      'Ordena cronológicamente los períodos Prehispánico, Colonial, Unión a Colombia y Republicano destacando hechos clave.',
      'Clasifica derechos y deberes individuales, sociales y políticos establecidos en la Constitución de Panamá.',
      'Explica la trascendencia histórica del 15 de agosto de 1519, 15 de agosto de 1914, 9 de enero de 1964, las fechas de noviembre, Símbolos Patrios y 20 de diciembre de 1989.',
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
        'Creado con propósito: único e irrepetible, talentos y Parábola de los talentos; Relaciones con los demás: el Buen Samaritano (Lc 10,33-37) y decisiones responsables (Stgo 2,14-17); Crecimiento y autonomía: Parábola del sembrador (Mc 4,26-29) y responsabilidad personal (Gál 6,5)',
      procedimental:
        'Reflexión sobre los propios talentos mediante un proyecto personal de servicio; Análisis de la parábola del Buen Samaritano y de la fe con obras en situaciones cotidianas; Compromisos de autonomía y responsabilidad basados en la Parábola del sembrador y Gálatas 6,5',
      actitudinal:
        'Autoestima sana y gratitud por ser único e irrepetible; Empatía, solidaridad y coherencia entre fe y acciones diarias',
    },
    indicadores: [
      'Reconoce sus cualidades y talentos como dones para poner al servicio de los demás.',
      'Explica cómo aplicar las enseñanzas del Buen Samaritano y Santiago 2,14-17 en la convivencia escolar.',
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
        'Importancia de la familia nuclear y extendida; Relaciones familiares saludables: diálogo y paciencia (1 Cor 13,4-7); Buenas prácticas en el hogar y la escuela: respeto y cortesía (Rom 12,18)',
      procedimental:
        'Representación del árbol familiar destacando roles de apoyo y cariño; Identificación de actitudes de amor paciente y diálogo en situaciones familiares; Elaboración de un decálogo de respeto, paz y cortesía para el hogar y el aula',
      actitudinal:
        'Gratitud y respeto hacia todos los miembros de la familia; Disposición al diálogo pacífico y a la cortesía diaria',
    },
    indicadores: [
      'Valora el papel de la familia nuclear y extendida en su formación personal y afectiva.',
      'Aplica actitudes de diálogo y paciencia inspiradas en 1 Corintios 13,4-7 para resolver desacuerdos.',
      'Demuestra respeto y cortesía en el hogar y la escuela siguiendo el principio de paz de Romanos 12,18.',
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
        'Principios cristianos para el cuidado de la creación (Gén 1,31; 2,15); Acciones cotidianas para proteger el ambiente; Campañas ecológicas escolares y comunitarias',
      procedimental:
        'Reflexión sobre textos bíblicos de la creación y su vínculo con la responsabilidad humana; Diseño y ejecución de una campaña ecológica sencilla en el aula o patio escolar',
      actitudinal:
        'Gratitud por la creación como don de Dios; Responsabilidad ambiental y trabajo solidario',
    },
    indicadores: [
      'Explica los principios cristianos de cuidado de la creación a partir de Génesis 1,31 y 2,15.',
      'Propone y realiza acciones cotidianas y campañas ecológicas que protegen el entorno escolar.',
    ],
    evaluacion: {
      diagnostica: ['Observación del entorno escolar identificando acciones que cuidan o dañan la creación.'],
      formativa: ['Planificación en equipo de mensajes ecológicos y tareas de ahorro de agua y energía.'],
      sumativa: ['Campaña ecológica escolar con evidencias de participación y reflexión final.'],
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
        'Arte precolombino panameño: petroglifos, arte autóctono, molas y trenzado; Dibujo: lápiz de color, sanguina y grafito; acromía, monocromía, bodegones y claroscuro; Pintura: policromía, contraste mínimo/máximo, témpera/guache y Pop Art (Keith Haring, Andy Warhol y Romero Britto); Escultura y reciclaje: modelado, alto/medio/bajo relieve, papel maché, máscaras zoomorfas y Land Art',
      procedimental:
        'Recreación de diseños inspirados en petroglifos, molas y trenzados; Elaboración de bodegones aplicando claroscuro, acromía y monocromía; Creación pictórica en témpera o guache inspirada en Pop Art; Modelado en relieve y confección de máscaras zoomorfas con papel maché o intervenciones de Land Art',
      actitudinal:
        'Orgullo por la herencia artística precolombina y artesanal de Panamá; Creatividad, cuidado de materiales y respeto por la obra propia y ajena',
    },
    indicadores: [
      'Reconoce e inspira sus creaciones en manifestaciones del arte precolombino panameño (petroglifos, molas y trenzado).',
      'Aplica acromía, monocromía y claroscuro en dibujos de bodegones con grafito, sanguina o lápices de color.',
      'Realiza pinturas policromáticas con témpera/guache aplicando principios del Pop Art (Haring, Warhol, Britto).',
      'Construye relieves y máscaras zoomorfas en papel maché o propuestas de Land Art con materiales reciclables o naturales.',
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
        'Estilos de danza: ballet, danza moderna, folclórica, contemporánea y performance; Teatro experimental: actor, personajes, escenario, dramatización y corales poéticas',
      procedimental:
        'Comparación y ejecución de secuencias expresivas inspiradas en distintos estilos de danza; Ensayo de dramatizaciones breves y corales poéticas utilizando espacio escénico, gestos y proyección vocal',
      actitudinal:
        'Respeto por las diversas expresiones corporales y culturales; Desinhibición, empatía y trabajo colaborativo en el escenario',
    },
    indicadores: [
      'Diferencia las características básicas del ballet, la danza moderna, folclórica, contemporánea y el performance.',
      'Participa activamente en dramatizaciones y corales poéticas asumiendo un rol escénico con expresividad.',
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
        'Elementos musicales: redonda, blanca, negra, corchea y sus silencios; compás de 2/4 y clave de sol; Expresión vocal y canto: vocalización, coro, rondas, tamboreras y cantos patrióticos y folclóricos; Expresión instrumental: flauta dulce y escala de Do; Apreciación musical: la orquesta sinfónica (cuerdas, vientos y percusión)',
      procedimental:
        'Lectura y percusión de ritmos en compás de 2/4 identificando figuras, silencios y clave de sol; Entonación grupal de rondas, tamboreras y cantos patrióticos con ejercicios de vocalización; Ejecución de la escala de Do y melodías sencillas en flauta dulce; Clasificación auditiva de instrumentos de cuerdas, vientos y percusión en la orquesta sinfónica',
      actitudinal:
        'Sensibilidad estética y disfrute del canto y la práctica instrumental; Respeto por la música nacional y disciplina en los ensayos grupales',
    },
    indicadores: [
      'Identifica redonda, blanca, negra, corchea, silencios, clave de sol y lee patrones en compás de 2/4.',
      'Entona con afinación y expresión rondas, tamboreras y cantos patrióticos o folclóricos en coro.',
      'Ejecuta la escala de Do y melodías sencillas en la flauta dulce cuidando postura y digitación.',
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
      'Utiliza dispositivos y servicios digitales de forma segura y ética, comprendiendo hardware/software, almacenamiento físico y en la nube, ciberseguridad, contraseñas y netiqueta en el correo formal.',
    competencias: ['Tratamiento de la Información y Competencia Digital', 'Social y Ciudadana'],
    dfa: [
      'Distingue hardware, software y opciones de almacenamiento físico/nube; aplica contraseñas seguras, detecta phishing y usa el correo formal con netiqueta.',
    ],
    contenidos: {
      conceptual:
        'Dispositivos digitales, ética, hardware y software; Almacenamiento físico y en la nube; Ciberseguridad: contraseñas seguras y detección de phishing; Correo electrónico formal y normas de netiqueta',
      procedimental:
        'Clasificación de componentes hardware/software y organización de archivos en almacenamiento local y nube; Creación de contraseñas robustas y simulación para identificar mensajes phishing; Redacción de un correo escolar formal aplicando normas de netiqueta',
      actitudinal:
        'Responsabilidad y ética en la protección de datos personales; Respeto y cortesía al comunicarse en entornos digitales',
    },
    indicadores: [
      'Diferencia hardware, software y gestiona archivos en almacenamiento físico y en la nube.',
      'Crea contraseñas seguras y reconoce intentos básicos de phishing en escenarios simulados.',
      'Redacta mensajes de correo formal aplicando normas de netiqueta.',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio sobre dispositivos que usan y qué hace segura a una contraseña.'],
      formativa: ['Juego de roles identificando correos confiables vs. phishing y estructura de correo formal.'],
      sumativa: ['Guía práctica de ciudadanía digital: mapa hardware/software, reglas de seguridad y correo modelo.'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital', 'Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Equipos de aula o fichas offline', 'Ejemplos impresos de correos seguros y sospechosos'],
    semanaSugerida: {
      inicio: 'Análisis de un correo ficticio para detectar señales de alerta (phishing).',
      desarrollo: 'Organización de carpetas, criterios de contraseñas seguras y redacción de correo formal.',
      cierre: 'Puesta en común del compromiso de ciudadanía digital del grupo.',
      evidencia: 'Clasificador hardware/software, simulacro de phishing y correo formal.',
      criterio: 'Aplica normas de seguridad, privacidad y netiqueta.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g5-tec-t1-02',
    codigo: 'TEC-5-T1-02',
    grado: 5,
    asignaturaId: 'tecnologia',
    trimestre: 1,
    area: 'Familia y Desarrollo Comunitario',
    objetivo:
      'Aplica criterios de consumo responsable, alimentación nutritiva, convivencia en valores, cuidado de la vivienda y mantenimiento básico del vestuario para el bienestar familiar.',
    competencias: ['Autonomía e Iniciativa Personal', 'Emprendimiento', 'Conocimiento e Interacción con el Mundo Físico'],
    dfa: [
      'Integra saberes de administración del hogar, macronutrientes, desarrollo humano, saneamiento ambiental y vestuario (etiquetas y puntadas básicas).',
    ],
    contenidos: {
      conceptual:
        'Administración del hogar: toma de decisiones, consumidor, bienes, servicios y etiquetado; Alimentación y nutrición: macronutrientes, interpretación de recetas y utensilios; Desarrollo humano: valores y factores protectores; Vivienda y ambiente: áreas verdes y control de vectores; Vestuario y textiles: etiquetas, simbología y puntadas básicas',
      procedimental:
        'Análisis comparativo de etiquetas comerciales para tomar decisiones de compra informadas; Clasificación de macronutrientes e interpretación paso a paso de una receta saludable y sus utensilios; Identificación de valores protectores y acciones preventivas contra vectores en la vivienda y áreas verdes; Interpretación de símbolos en etiquetas de ropa y práctica de puntadas básicas de reparación',
      actitudinal:
        'Consumo responsable y espíritu crítico ante la publicidad; Colaboración familiar, hábitos saludables y cuidado del entorno doméstico',
    },
    indicadores: [
      'Analiza etiquetas, bienes y servicios para tomar decisiones responsables como consumidor.',
      'Clasifica los macronutrientes y selecciona utensilios adecuados al interpretar una receta sencilla.',
      'Reconoce valores y factores protectores y propone acciones para cuidar áreas verdes y prevenir vectores.',
      'Interpreta la simbología de etiquetas textiles y realiza puntadas básicas de costura con seguridad.',
    ],
    evaluacion: {
      diagnostica: ['Revisión de etiquetas de alimentos y prendas traídas de casa.'],
      formativa: ['Tabla de macronutrientes, plan de prevención de vectores y práctica guiada de puntadas.'],
      sumativa: ['Portafolio "Hogar Saludable y Sostenible" integrando las cinco áreas de Familia y Desarrollo.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición', 'Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Etiquetas de productos y ropa', 'Receta saludable impresa', 'Retazo de tela, aguja roma e hilo'],
    semanaSugerida: {
      inicio: 'Observación de etiquetas de alimentos y ropa identificando información clave.',
      desarrollo: 'Estaciones prácticas de consumo responsable, receta/nutrición, prevención de vectores y puntadas.',
      cierre: 'Exhibición del portafolio de bienestar familiar.',
      evidencia: 'Ficha de consumidor, receta clasificada, plan antivectores y muestrario de puntadas.',
      criterio: 'Aplica con orden y seguridad los aprendizajes en la vida cotidiana.',
      instrumento: 'Rúbrica analítica',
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
      'Crea producciones digitales organizadas integrando narrativa digital, tablas/SmartArt, hojas de cálculo, búsqueda fiable con citas y nociones de impresión 2D y 3D.',
    competencias: ['Tratamiento de la Información y Competencia Digital', 'Aprender a Aprender'],
    dfa: [
      'Elabora contenidos con narrativa digital, tablas, gráficos/SmartArt y hojas de cálculo básicas; evalúa la fiabilidad de fuentes, cita y comprende impresión 2D/3D.',
    ],
    contenidos: {
      conceptual:
        'Narrativa digital, tablas y organizadores SmartArt; Hojas de cálculo básicas para organizar datos; Búsqueda digital, fiabilidad de fuentes y citas básicas; Fundamentos de impresión 2D y 3D',
      procedimental:
        'Elaboración de un documento o presentación integrando narrativa digital, tablas y diagramas; Ingreso de datos y operaciones sencillas en una hoja de cálculo; Verificación de confiabilidad de fuentes digitales y registro de citas básicas; Preparación de un diseño para impresión 2D y análisis de aplicaciones de impresión 3D',
      actitudinal:
        'Honestidad intelectual al citar fuentes de información; Creatividad, orden y uso responsable de los recursos de impresión',
    },
    indicadores: [
      'Produce una narrativa digital clara apoyada en tablas o diagramas tipo SmartArt.',
      'Organiza datos numéricos y aplica cálculos básicos en una hoja de cálculo.',
      'Evalúa la fiabilidad de fuentes digitales, incluye citas básicas y diferencia aplicaciones de impresión 2D y 3D.',
    ],
    evaluacion: {
      diagnostica: ['Comparación de dos textos digitales para identificar cuál ofrece fuente confiable.'],
      formativa: ['Borrador de tabla en hoja de cálculo y ficha de verificación de fuentes.'],
      sumativa: ['Proyecto digital creativo integrando narrativa, tabla/gráfico y citas básicas.'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital'],
    recursosSugeridos: ['Procesador de texto y hoja de cálculo (o plantillas impresas offline)', 'Rúbrica de fiabilidad'],
    semanaSugerida: {
      inicio: 'Exploración de ejemplos de infografías, tablas y objetos impresos en 3D.',
      desarrollo: 'Construcción de narrativa digital, hoja de datos y verificación/citación de fuentes.',
      cierre: 'Presentación del producto creativo y reflexión sobre ahorro al imprimir.',
      evidencia: 'Narrativa digital, hoja de cálculo y lista de citas.',
      criterio: 'Integra herramientas digitales con claridad visual y fuentes confiables.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-tec-t2-02',
    codigo: 'TEC-5-T2-02',
    grado: 5,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Agropecuaria',
    objetivo:
      'Planifica y cuida jardines y huertos escolares reconociendo tipos de plantas según la luz, herramientas manuales, agricultura moderna, tipos de suelo y elaboración de abonos orgánicos.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Emprendimiento'],
    dfa: [
      'Diferencia jardines (botánico, medicinal y alimenticio), plantas de sombra/semisombra/luz directa y usa herramientas manuales con seguridad.',
      'Reconoce tecnologías agrícolas modernas (GPS y drones), tipos de suelo y abonos orgánicos (bocashi, compostaje y bioles).',
    ],
    contenidos: {
      conceptual:
        'El jardín: botánico, medicinal y alimenticio; plantas de sombra, semisombra y luz directa y cuidados básicos; Herramientas manuales agrícolas y seguridad; Métodos modernos (GPS y drones) y usos del huerto escolar; Tipos de suelo (arcilloso, limoso y arenoso) y abonos orgánicos (bocashi, compostaje y bioles)',
      procedimental:
        'Clasificación de plantas del entorno según uso y requerimiento lumínico y diseño de un jardín escolar; Identificación y uso seguro de herramientas manuales en labores de siembra y mantenimiento; Análisis de aplicaciones de GPS y drones en la agricultura moderna; Reconocimiento práctico de suelos arcillosos, limosos y arenosos y preparación guiada de compostaje, bocashi o bioles',
      actitudinal:
        'Respeto por las normas de seguridad en el campo y el trabajo cooperativo; Compromiso con la agricultura sostenible y la seguridad alimentaria',
    },
    indicadores: [
      'Clasifica jardines (botánico, medicinal, alimenticio) y selecciona especies según luz (sombra, semisombra y luz directa).',
      'Identifica y usa con seguridad herramientas manuales agrícolas en actividades del huerto.',
      'Explica usos modernos como GPS y drones en la agricultura y los beneficios del huerto escolar.',
      'Diferencia suelos arcillosos, limosos y arenosos y describe el proceso de elaboración de bocashi, compostaje y bioles.',
    ],
    evaluacion: {
      diagnostica: ['Caminata por el entorno escolar identificando plantas según exposición al sol.'],
      formativa: ['Prueba táctil sencilla de textura del suelo y ficha de seguridad de herramientas.'],
      sumativa: ['Diseño de jardín/huerto escolar sostenible y propuesta de abono orgánico.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible', 'Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Muestras de suelo', 'Herramientas manuales escolares', 'Residuos orgánicos para compostaje'],
    semanaSugerida: {
      inicio: 'Observación de plantas en sombra y sol directo y conversación sobre huertos.',
      desarrollo: 'Uso seguro de herramientas, análisis de GPS/drones, suelos y abonos orgánicos.',
      cierre: 'Socialización del plan de jardín escolar y compostera.',
      evidencia: 'Plano de jardín, cuadro de suelos y ficha de abono orgánico.',
      criterio: 'Aplica criterios de luz, seguridad, suelo y sostenibilidad agrícola.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g5-tec-t2-03',
    codigo: 'TEC-5-T2-03',
    grado: 5,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Agropecuaria',
    objetivo:
      'Da seguimiento al cuidado del huerto o jardín escolar integrando riego eficiente, registro de crecimiento y valoración del abono orgánico en la producción sana de alimentos.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Aprender a Aprender'],
    dfa: [
      'Registra observaciones de crecimiento vegetal y aplica cuidados sostenibles con abono orgánico.',
    ],
    contenidos: {
      conceptual:
        'Cuidados periódicos del huerto: riego, deshierbe y aporque; Registro de desarrollo vegetal; Beneficios del compostaje, bocashi y bioles',
      procedimental:
        'Elaboración de una bitácora semanal del huerto registrando riego, altura de plantas y aplicación de abono orgánico',
      actitudinal:
        'Constancia, responsabilidad y trabajo en equipo en el cuidado de seres vivos',
    },
    indicadores: [
      'Aplica rutinas de riego y mantenimiento en el huerto o macetero escolar.',
      'Registra cambios en el crecimiento de las plantas y valora el uso de abonos orgánicos.',
    ],
    evaluacion: {
      diagnostica: ['Revisión del estado inicial de las plantas o almácigos.'],
      formativa: ['Control semanal de riego y deshierbe por equipos.'],
      sumativa: ['Bitácora de seguimiento agrícola con conclusiones breves.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Regadera o botellas reutilizadas', 'Regla para medir crecimiento', 'Cuaderno de bitácora'],
    semanaSugerida: {
      inicio: 'Inspección del huerto y distribución de roles de cuidado.',
      desarrollo: 'Labores de riego, limpieza y registro de medidas.',
      cierre: 'Reflexión sobre los resultados obtenidos con abono orgánico.',
      evidencia: 'Bitácora agrícola actualizada.',
      criterio: 'Constancia en el registro y práctica segura de mantenimiento.',
      instrumento: 'Lista de cotejo',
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
      'Diseña y depura algoritmos sencillos utilizando condicionales (si-entonces), eventos, bucles y diagramas de flujo para resolver problemas lógicos de manera ordenada.',
    competencias: ['Pensamiento Lógico-Matemático', 'Tratamiento de la Información y Competencia Digital'],
    dfa: [
      'Construye diagramas de flujo y secuencias algorítmicas incorporando condicionales si-entonces, eventos y bucles.',
    ],
    contenidos: {
      conceptual:
        'Algoritmos y secuencias ordenadas; Condicionales si-entonces; Eventos y bucles; Diagramas de flujo básicos',
      procedimental:
        'Descomposición de un problema cotidiano en pasos lógicos; Creación y prueba de diagramas de flujo utilizando decisiones si-entonces, eventos y bucles (en papel o entorno por bloques); Depuración de errores lógicos mediante pruebas paso a paso',
      actitudinal:
        'Pensamiento ordenado y perseverancia al depurar errores; Trabajo colaborativo en retos lógicos',
    },
    indicadores: [
      'Elabora algoritmos claros y secuenciados para resolver problemas sencillos.',
      'Integra condicionales si-entonces, eventos y bucles en programas o actividades desconectadas.',
      'Representa y depura soluciones mediante diagramas de flujo básicos.',
    ],
    evaluacion: {
      diagnostica: ['Juego desconectado "Instrucciones precisas" para guiar a un compañero paso a paso.'],
      formativa: ['Retos de tarjetas con condicionales si-entonces y bucles para evitar repeticiones.'],
      sumativa: ['Diseño y prueba de un diagrama de flujo o animación por bloques con evento, bucle y condicional.'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital'],
    recursosSugeridos: ['Plantillas de símbolos de diagrama de flujo', 'Tarjetas lógicas', 'Entorno de bloques opcional'],
    semanaSugerida: {
      inicio: 'Reto desconectado sobre cómo tomar decisiones (si llueve → entonces usar paraguas).',
      desarrollo: 'Construcción de diagramas de flujo con bucles y eventos y prueba entre pares.',
      cierre: 'Depuración final y presentación del reto lógico.',
      evidencia: 'Diagrama de flujo y algoritmo probado.',
      criterio: 'Secuencia lógica correcta, uso efectivo de condicionales/bucles y depuración.',
      instrumento: 'Lista de cotejo',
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
