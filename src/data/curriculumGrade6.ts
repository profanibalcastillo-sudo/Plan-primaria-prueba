import { ObjetivoCurricular } from '../types/meduca';

export const CURRICULUM_GRADE_6: ObjetivoCurricular[] = [
  // =========================================================================
  // ESPAÑOL — 6.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g6-esp-t1-01',
    codigo: 'ESP-6-T1-01',
    grado: 6,
    asignaturaId: 'espanol',
    trimestre: 1,
    area: 'Comunicación Oral y Escrita',
    objetivo:
      'Expresa con coherencia pensamientos y emociones mediante mensajes mixtos en señales viales y técnicas de comunicación oral, aplicando signos de puntuación y reglas de acentuación en concurrencias vocálicas.',
    competencias: ['Comunicativa', 'Social y Ciudadana', 'Socioemocional'],
    dfa: [
      'Interpreta y clasifica señales viales preventivas, reglamentarias e informativas explicando su función social.',
      'Participa en charlas, debates, mesas redondas y oratoria defendiendo ideas con respeto, puntuación correcta y ortografía acentual.',
    ],
    contenidos: {
      conceptual:
        'Comunicación mixta: señales viales preventivas, reglamentarias e informativas (características, función e importancia); Técnicas de comunicación oral: charla, debate, mesa redonda y oratoria; Signos de puntuación: la coma (vocativo, enumeraciones, expresiones aclaratorias, omisión del verbo) y el punto y coma (enumeraciones complejas y oraciones relacionadas); El acento: concurrencias vocálicas en diptongos, triptongos e hiatos',
      procedimental:
        'Clasificación e identificación de la función social de las señales viales en situaciones cotidianas; Organización y participación en charlas, debates, mesas redondas y oratoria según normas de fondo y forma; Aplicación de la coma y el punto y coma en incisos explicativos, conectores y redacción de párrafos; Aplicación de las reglas de acentuación en palabras con diptongos, triptongos e hiatos en textos propios',
      actitudinal:
        'Valoración de la utilidad y el uso correcto de las señales viales en la vida comunitaria; Espíritu crítico, cortesía, respeto y originalidad al participar en técnicas de comunicación oral; Seguridad y precisión al emplear los signos de puntuación en diversas situaciones de escritura; Confianza al acentuar palabras con concurrencias vocálicas en producciones escritas',
    },
    indicadores: [
      'Clasifica las señales viales preventivas, reglamentarias e informativas y explica de forma oral su importancia para la vida en sociedad.',
      'Define, organiza y participa con interés en charlas, debates, mesas redondas y oratoria siguiendo normas de fondo y forma.',
      'Emplea adecuadamente la coma (vocativo, enumeraciones, incisos, omisión del verbo) y el punto y coma (enumeraciones complejas y oraciones relacionadas).',
      'Identifica y aplica correctamente las reglas de acentuación en palabras con diptongos, hiatos y triptongos en oraciones propias.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas y juego del semáforo sobre señales viales observadas camino a la escuela y acentuación básica.'],
      formativa: ['Mapa conceptual de señales viales, talleres de corrección de coma y punto y coma y juego interactivo de concurrencias vocálicas.'],
      sumativa: ['Exposición en equipo mediante debate o mesa redonda y redacción de párrafos aplicando puntuación y acentuación.'],
    },
    ejesTransversalesSugeridos: [
      'Educación Vial y Prevención de Riesgos',
      'Educación en Valores y Derechos Humanos',
    ],
    recursosSugeridos: ['Láminas de señales viales', 'Reglamento de debate escolar', 'Tarjetas de colores y guía de acentuación'],
    semanaSugerida: {
      inicio: 'Observación de señales viales del entorno y diálogo sobre técnicas de comunicación oral.',
      desarrollo: 'Práctica de mesa redonda/debate, taller de coma y punto y coma y clasificación de diptongos, triptongos e hiatos.',
      cierre: 'Sustentación oral en equipo y revisión de párrafos con normas de puntuación y tilde.',
      evidencia: 'Cartel vial, guion de participación oral y cuaderno de ejercicios ortográficos.',
      criterio: 'Diferencia señales, participa con respeto y aplica correctamente coma, punto y coma y concurrencias vocálicas.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-esp-t1-02',
    codigo: 'ESP-6-T1-02',
    grado: 6,
    asignaturaId: 'espanol',
    trimestre: 1,
    area: 'Comunicación Oral y Escrita',
    objetivo:
      'Elabora informes de investigación sobre temas del entorno escolar mediante encuestas impresas o digitales y enriquece su vocabulario con hiperónimos e hipónimos en producciones orales y escritas.',
    competencias: ['Comunicativa', 'Tratamiento de la Información y Competencia Digital', 'Aprender a Aprender'],
    dfa: [
      'Diseña y aplica encuestas impresas y digitales (muestra, cuestionario y análisis de resultados) para recopilar información relevante.',
      'Redacta y sustenta informes de investigación incorporando hiperónimos e hipónimos para mejorar la precisión léxica.',
    ],
    contenidos: {
      conceptual:
        'La encuesta: concepto, estructura (muestra, cuestionario, análisis de resultados) y formatos impresos y digitales (Google Forms, Kahoot, Woo clap, Class Point); El informe de investigación: concepto, características, pasos, análisis de modelos y redacción; Enriquecimiento léxico: hiperónimos e hipónimos',
      procedimental:
        'Elaboración y aplicación de encuestas sobre temas de interés en formatos impresos o digitales y análisis de sus datos; Identificación de las partes y pasos del informe de investigación para redactarlo y sustentarlo; Definición y uso contextualizado de hiperónimos e hipónimos para evitar repeticiones en el texto',
      actitudinal:
        'Espíritu crítico y valorativo ante los datos obtenidos mediante encuestas escolares; Seguridad, rigor y confianza al escribir y sustentar informes de investigación; Motivación y reflexión por ampliar su léxico con precisión y variedad',
    },
    indicadores: [
      'Explica la estructura de la encuesta y aplica cuestionarios impresos o digitales para analizar resultados de la comunidad escolar.',
      'Localiza las partes, redacta y sustenta un informe de investigación siguiendo los pasos con ortografía, coherencia y cohesión.',
      'Define y emplea apropiadamente hiperónimos e hipónimos en distintos contextos para enriquecer su vocabulario.',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio sobre cómo obtener opiniones de un grupo y qué partes tiene un informe escolar.'],
      formativa: ['Diseño en equipos del cuestionario de encuesta, infografía de partes del informe y lista de hiperónimos/hipónimos.'],
      sumativa: ['Aplicación de encuesta con análisis de datos y presentación oral del informe de investigación final.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Tecnología e Innovación',
      'Educación en Población y Convivencia Pacífica',
    ],
    recursosSugeridos: ['Modelos de encuestas impresas o digitales', 'Esquema de informe de investigación', 'Diccionario de sinónimos'],
    semanaSugerida: {
      inicio: 'Selección del tema escolar de investigación y análisis de ejemplos de encuestas.',
      desarrollo: 'Aplicación del cuestionario, tabulación básica, borrador del informe y edición léxica con hiperónimos e hipónimos.',
      cierre: 'Sustentación del informe de investigación con gráficos y conclusiones.',
      evidencia: 'Encuesta aplicada, informe de investigación redactado y banco de hiperónimos/hipónimos.',
      criterio: 'Recopila datos confiables, respeta la estructura del informe y varía el vocabulario con precisión.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-esp-t2-01',
    codigo: 'ESP-6-T2-01',
    grado: 6,
    asignaturaId: 'espanol',
    trimestre: 2,
    area: 'Estructura de la Lengua',
    objetivo:
      'Utiliza las categorías gramaticales variables, adverbios, conjunciones y conectores textuales para producir escritos coherentes, cohesionados y adecuados a la situación comunicativa.',
    competencias: ['Comunicativa', 'Aprender a Aprender'],
    dfa: [
      'Reconoce y aplica los accidentes gramaticales de sustantivos, adjetivos, determinantes, pronombres y verbos en la redacción.',
      'Emplea adverbios, conjunciones y conectores textuales para estructurar ideas con claridad y corregir errores de uso.',
    ],
    contenidos: {
      conceptual:
        'Partes variables de la oración: sustantivos, adjetivos, determinantes, pronombres y verbos (variaciones de género, número, tiempo y persona); Los adverbios: concepto, funciones y tipos (lugar, tiempo, modo y cantidad); Las conjunciones: copulativas, adversativas, causales, consecutivas y temporales; Los conectores textuales: enlazar ideas, contradicción, aclarar/ejemplificar, tiempo/lugar/orden y causa/consecuencia',
      procedimental:
        'Identificación de las partes variables de la oración y sus cambios gramaticales en cuadros y textos; Clasificación y empleo de adverbios de lugar, tiempo, modo y cantidad en la producción textual; Reconocimiento, clasificación y uso de conjunciones en oraciones e historias colaborativas; Distinción, empleo y corrección de errores en el uso de conectores textuales en párrafos',
      actitudinal:
        'Disposición por emplear correctamente las categorías variables en la escritura; Esfuerzo y creatividad al enriquecer expresiones mediante adverbios; Precisión y valoración del papel de las conjunciones en la cohesión textual; Dedicación por corregir el mal uso de conectores en textos propios y ajenos',
    },
    indicadores: [
      'Describe las partes variables de la oración y registra sus variaciones de género, número, tiempo y persona en organizadores gráficos.',
      'Clasifica y ubica adecuadamente adverbios de lugar, tiempo, modo y cantidad según la palabra que modifican.',
      'Identifica, clasifica y emplea conjunciones copulativas, adversativas, causales, consecutivas y temporales en sus escritos.',
      'Aplica y corrige con seguridad conectores textuales para enlazar ideas, contrastar, ejemplificar, ordenar o expresar causa y consecuencia.',
    ],
    evaluacion: {
      diagnostica: ['Subrayado colaborativo de palabras que varían y palabras que enlazan ideas en una noticia breve.'],
      formativa: ['Cuadro de doble entrada de categorías variables, fichas de adverbios y construcción encadenada de oraciones con conjunciones.'],
      sumativa: ['Taller de producción y corrección de texto informativo integrando adverbios, conjunciones y conectores.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Valores y Derechos Humanos',
    ],
    recursosSugeridos: ['Fichas gramaticales', 'Textos informativos breves', 'Tabla de conectores textuales'],
    semanaSugerida: {
      inicio: 'Exploración de párrafos comparando textos con y sin conectores ni adverbios.',
      desarrollo: 'Práctica guiada de accidentes gramaticales, adverbios, conjunciones y conectores en talleres colaborativos.',
      cierre: 'Redacción y revisión por pares de un texto cohesionado.',
      evidencia: 'Cuadros clasificatorios y texto editado con conectores subrayados.',
      criterio: 'Clasifica correctamente las categorías y corrige errores de cohesión con autonomía.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g6-esp-t2-02',
    codigo: 'ESP-6-T2-02',
    grado: 6,
    asignaturaId: 'espanol',
    trimestre: 2,
    area: 'Estructura de la Lengua',
    objetivo:
      'Analiza la estructura sintáctica de la oración (enunciados, grupo nominal, sujeto, predicado verbal), aplica normas de concordancia y distingue las oraciones según la actitud del hablante.',
    competencias: ['Comunicativa', 'Aprender a Aprender'],
    dfa: [
      'Distingue enunciados oracionales y no oracionales y analiza el grupo nominal, el sujeto (expreso simple/compuesto, tácito) y el predicado verbal (OD, OI, CC).',
      'Aplica normas de concordancia gramatical, corrige vicios de dicción y construye oraciones según la actitud del hablante.',
    ],
    contenidos: {
      conceptual:
        'Enunciados oracionales (oraciones) y no oracionales (frases) y estructura sintáctica (sujeto y predicado); El grupo nominal: características y estructura (núcleo, determinantes y modificadores); El sujeto (núcleo; expreso simple, expreso compuesto y tácito) y predicado verbal (núcleo, OD, OI y complemento circunstancial); Concordancia gramatical (nominal, pronominal y verbal), vicios de dicción y oraciones según la actitud del hablante (enunciativas, interrogativas, exclamativas, dubitativas, desiderativas e imperativas)',
      procedimental:
        'Diferenciación entre enunciados oracionales y no oracionales y separación de sujeto y predicado en oraciones; Reconocimiento y construcción de grupos nominales identificando núcleo, determinantes y modificadores; Clasificación del sujeto y análisis de complementos del predicado verbal en oraciones simples; Corrección de errores de concordancia y vicios de dicción y redacción de oraciones según la intención del hablante',
      actitudinal:
        'Precisión y seguridad al diferenciar los tipos de enunciados y partes de la oración; Esfuerzo y confianza al utilizar grupos nominales en sus narraciones; Orden y dominio gramatical en el análisis sintáctico de oraciones; Entusiasmo y compromiso por expresarse evitando vicios de dicción y variando la actitud del hablante',
    },
    indicadores: [
      'Diferencia enunciados oracionales y no oracionales y separa con seguridad el sujeto y el predicado.',
      'Identifica y construye grupos nominales señalando núcleo, determinantes y modificadores en textos propios.',
      'Analiza tipos de sujeto (expreso simple, compuesto y tácito) y reconoce núcleo, OD, OI y circunstanciales del predicado verbal.',
      'Aplica concordancia nominal, pronominal y verbal, corrige vicios de dicción y produce oraciones según la actitud del hablante.',
    ],
    evaluacion: {
      diagnostica: ['Dinámica de tarjetas para distinguir frases de oraciones completas con verbo conjugado.'],
      formativa: ['Taller de colores para grupo nominal, sujeto y predicado y juego "El dado de las ideas" sobre concordancia.'],
      sumativa: ['Prueba práctica de análisis sintáctico, corrección de vicios de dicción y transformación de oraciones por actitud del hablante.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Valores y Derechos Humanos',
    ],
    recursosSugeridos: ['Tiras de oraciones para análisis', 'Guía de complementos verbales', 'Banco de textos con vicios de dicción'],
    semanaSugerida: {
      inicio: 'Comparación entre titulares (frases) y oraciones completas en textos reales.',
      desarrollo: 'Análisis progresivo del grupo nominal, tipos de sujeto, predicado verbal y ejercicios de concordancia.',
      cierre: 'Concurso de redacción transformando un mismo mensaje según la actitud del hablante.',
      evidencia: 'Guía de análisis sintáctico resuelta y párrafo corregido sin vicios de dicción.',
      criterio: 'Identifica núcleos y complementos con precisión y mantiene concordancia en sus escritos.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g6-esp-t2-03',
    codigo: 'ESP-6-T2-03',
    grado: 6,
    asignaturaId: 'espanol',
    trimestre: 2,
    area: 'Comprensión Lectora',
    objetivo:
      'Examina e interpreta textos literarios y no literarios en los niveles literal, inferencial y crítico, apoyándose en paratextos, organizadores gráficos, fuentes de información, diccionarios y tipología textual.',
    competencias: ['Comunicativa', 'Tratamiento de la Información y Competencia Digital', 'Aprender a Aprender'],
    dfa: [
      'Extrae información literal, elabora inferencias y sustenta juicios críticos con citas textuales a partir de paratextos y organizadores gráficos.',
      'Consulta responsablemente diversas fuentes y diccionarios y distingue textos explicativos, argumentativos y normativos.',
    ],
    contenidos: {
      conceptual:
        'Lectura comprensiva: niveles literal, inferencial y crítico; Los paratextos: prólogo, epígrafe, infografías y notas al pie de imágenes; Organizadores gráficos: diagrama, mapa conceptual, cuadro comparativo, diagrama de Venn, árbol de problema, telaraña y PNI; Fuentes de información (libros, periódicos, revistas, páginas electrónicas) y tipos de diccionarios (de idiomas, sinónimos y antónimos); Tipología textual: textos explicativos, argumentativos y normativos',
      procedimental:
        'Aplicación de estrategias de prelectura y poslectura para responder en los niveles literal, inferencial y crítico; Análisis de paratextos para formular y comprobar predicciones sobre el contenido del texto; Elaboración de organizadores gráficos adecuados para sintetizar y comparar información temática; Selección responsable de fuentes, búsqueda en diccionarios y determinación de la estructura de textos explicativos, argumentativos y normativos',
      actitudinal:
        'Disposición reflexiva y crítica al contrastar ideas con citas del texto; Valoración del papel de los paratextos y organizadores gráficos en la comprensión; Ética y responsabilidad al verificar la confiabilidad de fuentes y usar el diccionario; Espíritu crítico ante la intencionalidad comunicativa de cada tipología textual',
    },
    indicadores: [
      'Distingue información literal, inferencias y juicios críticos sustentados con citas textuales en textos leídos.',
      'Identifica y analiza la función de prólogos, epígrafes, infografías y notas al pie en la construcción de significado.',
      'Elabora diagramas, mapas conceptuales, cuadros comparativos, diagramas de Venn, árboles de problema, telarañas y PNI.',
      'Consulta responsablemente fuentes impresas o digitales y distintos diccionarios, y clasifica/redacta textos explicativos, argumentativos y normativos.',
    ],
    evaluacion: {
      diagnostica: ['Exploración de la portada, prólogo e infografías de un texto para predecir su contenido.'],
      formativa: ['"Estación de Niveles" con tarjetas verde/amarillo/rojo, diagramas en pareja y búsqueda dirigida en diccionarios.'],
      sumativa: ['Cuadro comparativo y producción/exposición de un texto explicativo, argumentativo o normativo con organizador gráfico.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Tecnología e Innovación',
      'Educación Ambiental y Desarrollo Sostenible',
    ],
    recursosSugeridos: ['Libros con paratextos', 'Diccionarios de idiomas y sinónimos/antónimos', 'Plantillas de organizadores gráficos'],
    semanaSugerida: {
      inicio: 'Lectura guiada de paratextos y predicciones previas al texto.',
      desarrollo: 'Práctica por estaciones (literal, inferencial, crítico), diseño de organizadores gráficos y consulta en diccionarios y fuentes.',
      cierre: 'Comparación y exposición de textos explicativos, argumentativos y normativos.',
      evidencia: 'Dossier de organizadores gráficos y texto producido según tipología.',
      criterio: 'Sustenta opiniones con citas, elige fuentes confiables y respeta la estructura textual.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-esp-t3-01',
    codigo: 'ESP-6-T3-01',
    grado: 6,
    asignaturaId: 'espanol',
    trimestre: 3,
    area: 'Apreciación y Creación Literaria',
    objetivo:
      'Analiza y produce textos lúdicos y narrativos —adivinanzas, crónicas históricas o culturales, cuentos, fábulas y leyendas panameñas— fortaleciendo la creatividad y la memoria colectiva.',
    competencias: ['Comunicativa', 'Cultural y Artística', 'Social y Ciudadana'],
    dfa: [
      'Clasifica y crea adivinanzas, crónicas histórico-culturales, cuentos (fantástico, realista, policial, ciencia ficción) y fábulas con moraleja.',
      'Recopila y valora leyendas panameñas destacando sus elementos espaciales y temporales.',
    ],
    contenidos: {
      conceptual:
        'Adivinanzas: puras, calambur y en tres actos; Textos narrativos: crónicas más complejas en contexto histórico o cultural (título sugerente, entrada contextual, desarrollo narrativo, recursos explicativos); El cuento: concepto, estructura y tipos (fantástico, realista, policial y ciencia ficción); La fábula (moraleja y comparación) y la leyenda (elementos espaciales y temporales, ej. La Silampa y El barco fantasma)',
      procedimental:
        'Creación y resolución de adivinanzas puras, calambur y en tres actos mediante juegos de palabras; Estructuración y redacción de crónicas históricas o culturales incorporando personajes reales; Identificación de elementos y creación de cuentos fantásticos, realistas, policiales y de ciencia ficción; Interpretación y comparación de fábulas y recopilación de leyendas de la comunidad, distrito o provincia',
      actitudinal:
        'Valoración del lenguaje como medio lúdico y creativo en las adivinanzas; Aprecio por la crónica como registro de la memoria histórica y cultural; Interés por disfrutar y producir cuentos y fábulas que transmiten enseñanzas; Respeto por la tradición oral y los valores culturales de las leyendas panameñas',
    },
    indicadores: [
      'Define, clasifica y relata con creatividad adivinanzas puras, calambur y en tres actos.',
      'Identifica las partes de una crónica histórico-cultural y redacta una crónica breve basada en información confiable.',
      'Clasifica y produce cuentos fantásticos, realistas, policiales o de ciencia ficción aplicando normas de redacción.',
      'Interpreta y compara moralejas en fábulas, y recopila leyendas locales identificando sus elementos espaciales y temporales.',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio y concurso rápido de adivinanzas y leyendas panameñas conocidas en casa.'],
      formativa: ['Guía de análisis de crónica histórica, cuadro comparativo de tipos de cuento y lectura crítica de fábulas.'],
      sumativa: ['Muestra de crónicas, "El libro de las leyendas panameñas" y certamen escolar de cuentos ilustrados.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Valores y Derechos Humanos',
      'Educación en Población y Convivencia Pacífica',
    ],
    recursosSugeridos: ['Antología de leyendas panameñas', 'Crónicas históricas escolares', 'Cuentos y fábulas'],
    semanaSugerida: {
      inicio: 'Juego de adivinanzas y lectura expresiva de una crónica histórica o leyenda local.',
      desarrollo: 'Redacción guiada de crónica, clasificación de cuentos, comparación de fábulas y recopilación de leyendas comunitarias.',
      cierre: 'Muestra literaria y programa radial simulado de leyendas nacionales.',
      evidencia: 'Crónica redactada, cuento propio y antología ilustrada de leyendas.',
      criterio: 'Respeta la estructura de cada subgénero y evidencia creatividad y buena ortografía.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-esp-t3-02',
    codigo: 'ESP-6-T3-02',
    grado: 6,
    asignaturaId: 'espanol',
    trimestre: 3,
    area: 'Apreciación y Creación Literaria',
    objetivo:
      'Aprecia y crea poemas con figuras literarias, participa en puestas en escena de textos dramáticos y promueve el hábito lector mediante círculos de lectura del Plan Nacional de Lectura panameño.',
    competencias: ['Comunicativa', 'Cultural y Artística', 'Socioemocional'],
    dfa: [
      'Analiza la estructura del poema (verso, estrofa, rima consonante y asonante, yo lírico) y emplea metáforas, símiles y personificaciones.',
      'Organiza y dramatiza textos dramáticos y participa en círculos de lectura del Plan Nacional de Lectura.',
    ],
    contenidos: {
      conceptual:
        'La poesía: verso, estrofa, rima consonante y asonante, yo lírico y corales poéticas; Figuras literarias: metáfora, símil o comparación y personificación; Textos dramáticos: guion (personajes, diálogos, acotaciones), momentos (inicio, nudo/clímax, desenlace), estructura (acto, escena, cuadro) y puesta en escena; El Plan Nacional de Lectura panameño y los círculos de lectura',
      procedimental:
        'Análisis estructural de poemas, creación de versos y participación en corales poéticas; Identificación, interpretación gráfica y producción de metáforas, símiles y personificaciones; Organización del guion teatral en actos, escenas y cuadros y dramatización de obras con escenografía y vestuario; Promoción del Plan Nacional de Lectura mediante la organización y participación en círculos de lectura',
      actitudinal:
        'Sensibilidad estética y entusiasmo al expresar emociones mediante la poesía y las corales poéticas; Interés y aprecio por el valor expresivo de las figuras literarias; Disposición, originalidad y trabajo colaborativo en la puesta en escena teatral; Valoración del hábito lector y respeto por las producciones literarias propias y ajenas',
    },
    indicadores: [
      'Identifica verso, estrofa, rima consonante/asonante y yo lírico, participa en corales poéticas y escribe poemas propios.',
      'Reconoce, analiza y produce metáforas, símiles y personificaciones en poemas y textos literarios.',
      'Identifica personajes, diálogos, acotaciones, actos, escenas y cuadros en un guion y participa en una puesta en escena.',
      'Organiza y participa activamente en círculos de lectura del Plan Nacional de Lectura panameño compartiendo textos propios.',
    ],
    evaluacion: {
      diagnostica: ['Audición de poemas panameños y diálogo sobre experiencias previas en dramatizaciones escolares.'],
      formativa: ['Cartel de análisis poético, dibujos interpretativos de figuras literarias y lectura dramatizada de escenas.'],
      sumativa: ['Coral poética, puesta en escena de una obra breve y sesión documentada del círculo de lectura.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Valores y Derechos Humanos',
      'Educación en Población y Convivencia Pacífica',
    ],
    recursosSugeridos: ['Poemas de autores panameños', 'Guiones teatrales cortos', 'Libros del Plan Nacional de Lectura'],
    semanaSugerida: {
      inicio: 'Lectura coral de poemas y reconocimiento de imágenes poéticas.',
      desarrollo: 'Taller de figuras literarias, preparación de guion/escenografía teatral y lectura compartida en círculos.',
      cierre: 'Festival escolar de coral poética y dramatización breve.',
      evidencia: 'Poema ilustrado, guion marcado por colores y bitácora del círculo de lectura.',
      criterio: 'Identifica recursos poéticos y dramáticos y demuestra expresividad y cooperación en equipo.',
      instrumento: 'Rúbrica analítica',
    },
  },

  // =========================================================================
  // MATEMÁTICA — 6.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g6-mat-t1-01',
    codigo: 'MAT-6-T1-01',
    grado: 6,
    asignaturaId: 'matematica',
    trimestre: 1,
    area: 'Aritmética',
    objetivo:
      'Aplica la potenciación y radicación de números naturales y fraccionarios, así como la numeración romana del C al M, para resolver y argumentar situaciones contextualizadas con lenguaje matemático claro.',
    competencias: ['Pensamiento Lógico-Matemático', 'Aprender a Aprender', 'Tratamiento de la Información y Competencia Digital'],
    dfa: [
      'Resuelve potencias de naturales y fracciones (exponentes 2 y 3) y raíces cuadradas y cúbicas exactas de fracciones como operaciones inversas.',
      'Lee, escribe y convierte números romanos del cien (C) al mil (M) y sus equivalentes indoarábigos en contextos históricos.',
    ],
    contenidos: {
      conceptual:
        'Potenciación de números naturales: términos (base, exponente y potencia), nomenclatura y operación con exponentes naturales; Potenciación de fracciones con exponentes 2 y 3; Radicación de fracciones exactas con índice 2 y 3 como operación inversa; Números romanos del cien (C) al mil (M): reglas de escritura y equivalencia con el sistema indoarábigo',
      procedimental:
        'Identificación de términos, interpretación de nomenclatura y cálculo de potencias de números naturales en tablas y problemas; Representación visual y cálculo de cuadrados y cubos de fracciones multiplicando numerador y denominador; Cálculo de raíces cuadradas y cúbicas de fracciones exactas verificando su relación inversa con la potenciación; Conversión entre números romanos (C al M) e indoarábigos y lectura de fechas históricas',
      actitudinal:
        'Valoración de la utilidad de las potencias en situaciones cotidianas de crecimiento; Perseverancia y responsabilidad al verificar algoritmos de potenciación de fracciones; Aprecio por la lógica matemática al relacionar potenciación y radicación; Creatividad e interés al interpretar la numeración romana en monumentos y documentos',
    },
    indicadores: [
      'Identifica base, exponente y potencia y aplica estrategias de cálculo en potencias de números naturales.',
      'Aplica correctamente la potenciación de fracciones con exponentes 2 y 3 en tablas y situaciones concretas.',
      'Calcula raíces cuadradas y cúbicas de fracciones exactas verificando la relación inversa con la potenciación.',
      'Aplica las reglas de escritura y convierte con precisión números romanos del C al M al sistema indoarábigo y viceversa.',
    ],
    evaluacion: {
      diagnostica: ['Cálculo mental de cuadrados y cubos sencillos y reconocimiento de números romanos básicos en relojes o capítulos.'],
      formativa: ['Tabla de duplicación exponencial, fichas fraccionarias para potencias/raíces y tarjetas de equivalencia romana.'],
      sumativa: ['Taller evaluativo de potenciación, radicación de fracciones y resolución de retos históricos con numeración romana.'],
    },
    ejesTransversalesSugeridos: [
      'Educación Económica y Financiera',
    ],
    recursosSugeridos: ['Bloques o fichas fraccionarias', 'Tarjetas de números romanos', 'Cuadrícula y calculadoras de verificación'],
    semanaSugerida: {
      inicio: 'Situación de duplicación diaria para descubrir la potencia y su nomenclatura.',
      desarrollo: 'Práctica CPA (concreto-pictórico-abstracto) de potencias y raíces de fracciones exactas y reglas de números romanos.',
      cierre: 'Resolución y socialización de problemas contextualizados y códigos con números romanos.',
      evidencia: 'Portafolio de ejercicios verificados y tablas de equivalencias.',
      criterio: 'Aplica los algoritmos correctamente y justifica la relación inversa entre potencia y raíz.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-mat-t2-01',
    codigo: 'MAT-6-T2-01',
    grado: 6,
    asignaturaId: 'matematica',
    trimestre: 2,
    area: 'Álgebra',
    objetivo:
      'Evalúa relaciones proporcionales y patrones numéricos en situaciones reales aplicando razones, proporciones, regla de tres directa e inversa y porcentajes comerciales.',
    competencias: ['Pensamiento Lógico-Matemático', 'Emprendimiento', 'Aprender a Aprender'],
    dfa: [
      'Identifica regularidades en patrones numéricos y aplica la propiedad fundamental de las proporciones.',
      'Resuelve situaciones comerciales y cotidianas con regla de tres directa e inversa y porcentajes (comisión, impuesto, interés y descuento).',
    ],
    contenidos: {
      conceptual:
        'Patrones numéricos proporcionales en situaciones contextualizadas; Razones y proporciones: propiedad fundamental de las proporciones y representación (fracción, decimal y porcentaje); Regla de tres directa e inversa en la relación entre magnitudes; Conceptos comerciales con porcentajes: comisión, impuesto, interés y descuento',
      procedimental:
        'Interpretación de patrones ascendentes y descendentes en tablas para predecir valores faltantes; Determinación de razones equivalentes y cálculo de términos desconocidos mediante la propiedad fundamental; Análisis y resolución de situaciones aplicando regla de tres directa o inversa con comprobación; Cálculo de descuentos, impuestos, comisiones e intereses simples en transacciones comerciales',
      actitudinal:
        'Valoración de los patrones y la proporcionalidad para anticipar resultados cotidianos; Responsabilidad en la verificación cruzada de proporciones; Precisión lógica al distinguir proporcionalidad directa e inversa; Compromiso con el cálculo exacto en la toma de decisiones económicas',
    },
    indicadores: [
      'Identifica la regularidad de patrones numéricos y predice valores faltantes en tablas y situaciones contextualizadas.',
      'Expresa razones y proporciones equivalentes y calcula un término desconocido aplicando la propiedad fundamental.',
      'Distingue y aplica correctamente la regla de tres directa e inversa justificando el procedimiento.',
      'Calcula comisiones, impuestos, intereses y descuentos usando porcentajes y regla de tres en situaciones comerciales.',
    ],
    evaluacion: {
      diagnostica: ['Ajuste mental de cantidades en una receta escolar para el doble o triple de estudiantes.'],
      formativa: ['Tablas de regularidades, verificación de razones por producto cruzado y simulación de compras con etiquetas de descuento e ITBMS.'],
      sumativa: ['Resolución de problemas de regla de tres directa/inversa y proyecto de presupuesto comercial con porcentajes.'],
    },
    ejesTransversalesSugeridos: [
      'Educación Económica y Financiera',
    ],
    recursosSugeridos: ['Folletos de precios simulados', 'Tablas de proporcionalidad', 'Recibos de compra didácticos'],
    semanaSugerida: {
      inicio: 'Análisis de secuencias en tablas reales (ingredientes, costos y distancias).',
      desarrollo: 'Práctica de razones, propiedad fundamental, regla de tres directa/inversa y ejercicios de descuento, impuesto, comisión e interés.',
      cierre: 'Feria matemática simulando transacciones comerciales verificadas en equipo.',
      evidencia: 'Cuaderno de problemas con comprobación y factura comercial simulada.',
      criterio: 'Elige correctamente directa o inversa y calcula porcentajes comerciales sin error.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-mat-t2-02',
    codigo: 'MAT-6-T2-02',
    grado: 6,
    asignaturaId: 'matematica',
    trimestre: 2,
    area: 'Sistema de Medidas',
    objetivo:
      'Analiza y aplica equivalencias entre unidades de área y volumen del Sistema Internacional y del Sistema Inglés para resolver situaciones reales, escolares y tecnológicas.',
    competencias: ['Pensamiento Lógico-Matemático', 'Conocimiento e Interacción con el Mundo Físico'],
    dfa: [
      'Convierte unidades cuadradas del Sistema Inglés (in², ft², yd², mi²) y entre SI ↔ Sistema Inglés.',
      'Convierte unidades de volumen del SI (m³, dm³, cm³), del Sistema Inglés (in³, ft³, yd³) y equivalencias SI ↔ Inglés.',
    ],
    contenidos: {
      conceptual:
        'Unidades de área del Sistema Inglés: pulgada cuadrada (in²), pie cuadrado (ft²), yarda cuadrada (yd²) y milla cuadrada (mi²); Áreas equivalentes entre el Sistema Internacional (m², cm²) y el Sistema Inglés y viceversa; Unidades de volumen en el Sistema Internacional: metro cúbico (m³), múltiplos y submúltiplos (dm³, cm³); Unidades de volumen del Sistema Inglés (in³, ft³, yd³) y equivalencias SI ↔ Sistema Inglés',
      procedimental:
        'Conversión paso a paso entre unidades cuadradas del Sistema Inglés (in² ↔ ft² ↔ yd² ↔ mi²) en planos y terrenos; Resolución de equivalencias de área entre el SI y el Sistema Inglés en contextos de construcción; Cálculo y conversión de volumen entre m³, dm³ y cm³ en recipientes y tanques; Representación gráfica y conversión de volúmenes del Sistema Inglés y entre SI ↔ Inglés (ft³ ↔ m³, in³ ↔ cm³)',
      actitudinal:
        'Rigor y precisión al registrar factores de conversión en unidades de área; Disposición para justificar qué unidad resulta más conveniente según el contexto; Interés por comprender los sistemas de medida utilizados en otros países e industrias; Responsabilidad al presentar procedimientos claros en mediciones tridimensionales',
    },
    indicadores: [
      'Identifica y convierte correctamente unidades cuadradas del Sistema Inglés (in², ft², yd², mi²) en situaciones reales.',
      'Convierte unidades de área entre el Sistema Internacional y el Sistema Inglés utilizando factores de conversión.',
      'Identifica el metro cúbico y sus múltiplos/submúltiplos y realiza conversiones entre m³, dm³ y cm³.',
      'Describe y convierte unidades de volumen del Sistema Inglés (in³, ft³, yd³) y equivalencias entre SI e Inglés (ft³ ↔ m³, in³ ↔ cm³).',
    ],
    evaluacion: {
      diagnostica: ['Observación de envases, planos y cintas métricas identificando unidades en SI y Sistema Inglés.'],
      formativa: ['Tablas comparativas de factores de conversión y medición práctica del área del aula y volumen de cajas.'],
      sumativa: ['Taller de conversiones SI ↔ Inglés aplicado a planos, terrenos y capacidad de tanques de agua.'],
    },
    ejesTransversalesSugeridos: [
      'Educación Económica y Financiera',
    ],
    recursosSugeridos: ['Cinta métrica doble escala (SI/Inglés)', 'Cajas y modelos cúbicos', 'Tabla de factores de conversión'],
    semanaSugerida: {
      inicio: 'Exploración de etiquetas y planos que combinan metros, pies y pulgadas.',
      desarrollo: 'Cálculo escalonado de conversiones de área y volumen en ambos sistemas y entre ellos.',
      cierre: 'Comparación grupal de resultados justificando la unidad óptima por contexto.',
      evidencia: 'Tabla de conversiones aplicada a un croquis escolar o tanque.',
      criterio: 'Aplica correctamente los factores de conversión y expresa las unidades cuadradas o cúbicas adecuadas.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g6-mat-t3-01',
    codigo: 'MAT-6-T3-01',
    grado: 6,
    asignaturaId: 'matematica',
    trimestre: 3,
    area: 'Geometría',
    objetivo:
      'Aplica las fórmulas de la longitud de la circunferencia y el área del círculo comprendiendo el valor de π como constante universal en situaciones del entorno escolar y comunitario.',
    competencias: ['Pensamiento Lógico-Matemático', 'Conocimiento e Interacción con el Mundo Físico'],
    dfa: [
      'Calcula la longitud de la circunferencia empleando L = 2πr = πd e interpreta el significado de π.',
      'Determina el área del círculo mediante A = πr² a partir de datos gráficos o numéricos.',
    ],
    contenidos: {
      conceptual:
        'Longitud de la circunferencia: el número pi (π) como constante universal y fórmula L = 2πr = πd; Área del círculo: radio, diámetro y fórmula A = πr²',
      procedimental:
        'Medición de objetos circulares para deducir π y aplicación de L = 2πr o L = πd en situaciones reales; Estimación visual y cálculo exacto del área del círculo a partir del radio o el diámetro usando A = πr²',
      actitudinal:
        'Valoración del razonamiento lógico y la exactitud al resolver problemas con circunferencias; Compromiso con el trabajo en equipo al validar resultados y procedimientos circulares',
    },
    indicadores: [
      'Utiliza el número π para calcular la longitud de la circunferencia (L = 2πr = πd) e interpreta los resultados en objetos reales.',
      'Determina el radio o diámetro y calcula el área del círculo aplicando A = πr² en contextos cotidianos.',
    ],
    evaluacion: {
      diagnostica: ['Medición con cuerda y regla del contorno y diámetro de tapas o ruedas para descubrir la relación aproximada 3.14.'],
      formativa: ['Ejercicios gráficos diferenciando longitud de circunferencia (borde) y área del círculo (superficie).'],
      sumativa: ['Resolución de problemas sobre jardines circulares, relojes, ruedas y mesas con registro algorítmico completo.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Tecnología e Innovación',
    ],
    recursosSugeridos: ['Compás y regla', 'Cuerda o hilo', 'Objetos circulares cotidianos (tapas, platos, relojes)'],
    semanaSugerida: {
      inicio: 'Experimento manipulativo midiendo diámetro y contorno para aproximar el número π.',
      desarrollo: 'Resolución paso a paso de longitud de circunferencia y área del círculo con trazado geométrico.',
      cierre: 'Socialización de soluciones a problemas reales del entorno escolar.',
      evidencia: 'Ficha experimental de π y taller resuelto de circunferencia y círculo.',
      criterio: 'Diferencia perímetro y área circular y utiliza correctamente radio, diámetro y unidades.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-mat-t3-02',
    codigo: 'MAT-6-T3-02',
    grado: 6,
    asignaturaId: 'matematica',
    trimestre: 3,
    area: 'Estadística y Probabilidad',
    objetivo:
      'Desarrolla investigaciones estadísticas aplicando técnicas de recolección, clasificación de datos y gráficas, y calcula probabilidades sencillas como razón de casos favorables entre casos posibles.',
    competencias: ['Pensamiento Lógico-Matemático', 'Tratamiento de la Información y Competencia Digital', 'Aprender a Aprender'],
    dfa: [
      'Ejecuta una investigación estadística recolectando datos cualitativos y cuantitativos y los presenta en pictogramas, barras, líneas, histogramas y gráficas circulares.',
      'Calcula la probabilidad de un evento como razón entre casos favorables y posibles y clasifica eventos en posibles, imposibles o probables.',
    ],
    contenidos: {
      conceptual:
        'Investigación estadística y técnicas de recolección de datos (entrevista, encuesta y observación); Datos estadísticos cualitativos y cuantitativos organizados en tablas de frecuencia; Gráficas estadísticas: pictograma, líneas, barras, histograma y circular; Concepto de probabilidad: evento, espacio muestral y tipos de eventos (posible, imposible y probable); Probabilidad de un evento como razón de casos favorables entre casos posibles',
      procedimental:
        'Diseño de una investigación escolar aplicando entrevistas, encuestas y observación para obtener datos válidos; Clasificación de variables y organización de datos cualitativos y cuantitativos en tablas comparativas; Elaboración e interpretación manual o digital de pictogramas, gráficas de líneas, barras, histogramas y circulares; Identificación del espacio muestral y clasificación de eventos en juegos aleatorios; Cálculo y comparación entre probabilidad teórica (casos favorables/posibles) y resultados experimentales',
      actitudinal:
        'Confianza en el trabajo colaborativo y rigor/objetividad en el registro de datos; Iniciativa para investigar fenómenos del entorno y formular preguntas; Aprecio por las representaciones gráficas como medio claro de comunicación; Disposición para predecir y tomar decisiones fundamentadas en evidencias probabilísticas',
    },
    indicadores: [
      'Diseña una investigación escolar y aplica entrevistas, encuestas y observaciones para recolectar datos válidos.',
      'Clasifica datos cualitativos y cuantitativos y los organiza en tablas de frecuencia.',
      'Elabora e interpreta pictogramas, gráficas de líneas, barras, histogramas y circulares para comunicar conclusiones.',
      'Identifica el espacio muestral y clasifica eventos cotidianos como posibles, imposibles o probables.',
      'Calcula la probabilidad de un evento como razón de casos favorables entre casos posibles (fracción o porcentaje) y la compara con experimentos.',
    ],
    evaluacion: {
      diagnostica: ['Juego rápido con moneda y dado prediciendo resultados más frecuentes antes de lanzar.'],
      formativa: ['Bitácora de recolección de datos, construcción de distintos gráficos en papel milimetrado y experimentos con fichas de colores.'],
      sumativa: ['Presentación de una mini investigación estadística completa con conclusiones y guía de cálculo de probabilidades.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Tecnología e Innovación',
      'Educación Ambiental y Desarrollo Sostenible',
    ],
    recursosSugeridos: ['Hoja milimetrada', 'Dados, monedas y bolsas con fichas de colores', 'Hoja de cálculo opcional'],
    semanaSugerida: {
      inicio: 'Formulación de una pregunta de investigación escolar (reciclaje, deportes o alimentación).',
      desarrollo: 'Recolección, clasificación en tablas, graficación comparativa y experimentos de probabilidad teórica vs. experimental.',
      cierre: 'Exposición de hallazgos estadísticos y conclusiones basadas en probabilidad.',
      evidencia: 'Informe gráfico estadístico y registro de experimentos aleatorios.',
      criterio: 'Elige el gráfico adecuado según el tipo de dato y expresa probabilidades correctamente como razón.',
      instrumento: 'Rúbrica analítica',
    },
  },

  // =========================================================================
  // CIENCIAS SOCIALES — 6.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g6-soc-t1-01',
    codigo: 'SOC-6-T1-01',
    grado: 6,
    asignaturaId: 'sociales',
    trimestre: 1,
    area: 'Naturaleza y Sociedad en el Espacio',
    objetivo:
      'Analiza el espacio geográfico, los aspectos físicos y la división política del continente americano, y aplica estrategias de gestión integral del riesgo escolar mediante mapas y herramientas visuales.',
    competencias: ['Social y Ciudadana', 'Conocimiento e Interacción con el Mundo Físico'],
    dfa: [
      'Ubica coordenadas, posición global/regional, límites, relieve, vertientes, climas y grandes regiones políticas del continente americano.',
      'Elabora mapas de riesgo y aplica protocolos preventivos y de evacuación ante emergencias en el centro educativo.',
    ],
    contenidos: {
      conceptual:
        'Espacio geográfico de América: coordenadas geográficas, posición global y regional, forma, superficie, límites y puntos extremos; Aspectos físicos de América: relieve, accidentes costeros, hidrografía (vertientes del Ártico, Atlántico y Pacífico), zonas climáticas, flora y fauna; División política de América: América del Norte, América Central e insular y América del Sur; Gestión integral del riesgo en centros educativos: concepto, riesgo, mapa de riesgo y medidas preventivas',
      procedimental:
        'Localización de coordenadas, límites y puntos extremos de América mediante mapas y globos terráqueos; Identificación de características físicas, comparación de vertientes y relación entre clima, flora y fauna; Ubicación de las tres grandes regiones políticas y elementos representativos de países americanos; Aplicación de protocolos de emergencia y elaboración del mapa de riesgo escolar',
      actitudinal:
        'Curiosidad e interés por utilizar coordenadas y mapas para localizar el continente americano; Reflexión sobre la importancia de conservar los paisajes, costas y ecosistemas del continente; Respeto por la diversidad de países y símbolos que conforman América; Responsabilidad y calma al conocer alertas y seguir protocolos de seguridad escolar',
    },
    indicadores: [
      'Identifica con exactitud coordenadas, posición global/regional, forma, superficie, límites y puntos extremos de América.',
      'Describe el relieve, accidentes costeros, vertientes del Ártico, Atlántico y Pacífico, climas, flora y fauna americana.',
      'Diferencia las características de América del Norte, América Central e insular y América del Sur.',
      'Ejecuta ordenadamente protocolos de emergencia y propone medidas en el mapa de riesgo del centro educativo.',
    ],
    evaluacion: {
      diagnostica: ['Localización rápida en mapamundi de América, sus océanos y rutas de evacuación del salón.'],
      formativa: ['Ficha cartográfica con paralelos/meridianos, collage de climas y stand regional "Viajando por el Continente Americano".'],
      sumativa: ['Mapa temático físico-político de América y tríptico/simulacro de gestión integral del riesgo escolar.'],
    },
    ejesTransversalesSugeridos: [
      'Educación Ambiental y Desarrollo Sostenible',
      'Educación Vial y Prevención de Riesgos',
    ],
    recursosSugeridos: ['Mapamundi y mapa de América', 'Atlas escolar', 'Plano de evacuación de la escuela'],
    semanaSugerida: {
      inicio: 'Ubicación de América con coordenadas geográficas y análisis de su posición global.',
      desarrollo: 'Estudio de relieve, vertientes, climas, división política por regiones y diseño del mapa de riesgo escolar.',
      cierre: 'Exposición "Viajando por el Continente Americano" y simulacro ordenado de evacuación.',
      evidencia: 'Mapa físico-político rotulado, ficha de país y protocolo escolar de riesgo.',
      criterio: 'Ubica regiones y rasgos físicos con precisión y cumple normas preventivas de seguridad.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-soc-t2-01',
    codigo: 'SOC-6-T2-01',
    grado: 6,
    asignaturaId: 'sociales',
    trimestre: 2,
    area: 'Interacción del Ser Humano con el Ambiente Natural y Social',
    objetivo:
      'Relaciona las características de la población, los organismos de cooperación, los recursos naturales y las actividades económicas de América para explicar su papel en el equilibrio ambiental y el desarrollo sostenible.',
    competencias: ['Social y Ciudadana', 'Conocimiento e Interacción con el Mundo Físico', 'Emprendimiento'],
    dfa: [
      'Describe la diversidad poblacional, las migraciones y la función de los organismos de cooperación social y económica en América.',
      'Clasifica recursos naturales y los cinco sectores económicos destacando el comercio de Panamá con América y la conservación ambiental.',
    ],
    contenidos: {
      conceptual:
        'Población de América: pueblos originarios, aportes culturales, población total, densidad y movimientos migratorios; Organismos de cooperación social y económica en América y sus funciones; Recursos naturales de América: clasificación (forestales, marinos, hídricos, edáficos) y conservación; Actividades económicas de América: los cinco sectores (primario, secundario, terciario, cuaternario y quinario), comercio de Panamá con América, modernización, privatización, globalización e integración económica',
      procedimental:
        'Comparación gráfica de la densidad poblacional y debate sobre causas y consecuencias de las migraciones en América; Reconocimiento de funciones de organismos americanos de cooperación ante problemas sociales y económicos; Clasificación de recursos naturales y planteamiento de acciones de conservación continental; Diferenciación de los cinco sectores económicos y análisis de acuerdos comerciales y globalización en Panamá',
      actitudinal:
        'Sensibilización y respeto hacia los pueblos originarios, afrodescendientes y migrantes del continente; Interés por conocer la labor solidaria de los organismos de cooperación americana; Solidaridad y compromiso con la conservación de los recursos naturales; Actitud reflexiva ante los efectos de la modernización y la globalización',
    },
    indicadores: [
      'Identifica los grupos humanos, aportes culturales, densidad poblacional y causas/consecuencias de las migraciones en América.',
      'Describe las funciones de organismos de cooperación social y económica en la solución de problemas continentales.',
      'Clasifica recursos forestales, marinos, hídricos y edáficos y propone acciones concretas para su conservación.',
      'Distingue los cinco sectores económicos, explica la modernización y globalización y reconoce las relaciones comerciales de Panamá con América.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas sobre productos que Panamá importa o exporta a otros países americanos.'],
      formativa: ['Periódico ilustrado sobre "Expo-América somos todos", mesa redonda de cooperación y juego de memoria de recursos naturales.'],
      sumativa: ['Cuadro comparativo de los 5 sectores económicos y podcast/presentación sobre comercio e integración de Panamá en América.'],
    },
    ejesTransversalesSugeridos: [
      'Educación Ambiental y Desarrollo Sostenible',
      'Educación Económica y Financiera',
    ],
    recursosSugeridos: ['Mapas de recursos y población de América', 'Fichas de organismos regionales', 'Lecturas sobre el comercio panameño'],
    semanaSugerida: {
      inicio: 'Exploración de la población diversa de América y productos presentes en la comunidad.',
      desarrollo: 'Comparación de densidad/migración, organismos de cooperación, recursos naturales y los cinco sectores económicos.',
      cierre: 'Presentación sobre conservación de recursos y papel comercial de Panamá en el continente.',
      evidencia: 'Folleto de organismos, afiche de conservación y cuadro de sectores económicos.',
      criterio: 'Relaciona población, recursos y sectores económicos con argumentos sustentables.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-soc-t2-02',
    codigo: 'SOC-6-T2-02',
    grado: 6,
    asignaturaId: 'sociales',
    trimestre: 2,
    area: 'Interacción del Ser Humano con el Ambiente Natural y Social',
    objetivo:
      'Comprende el papel de los medios de transporte, las vías de comunicación —destacando el Canal de Panamá y su ampliación— y las normas de circulación vial para promover seguridad y desarrollo sostenible.',
    competencias: ['Social y Ciudadana', 'Conocimiento e Interacción con el Mundo Físico'],
    dfa: [
      'Explica la importancia del Canal de Panamá y su ampliación como principal vía acuática para América y el mundo.',
      'Aplica deberes, derechos y medidas de prevención de accidentes como usuario y futuro conductor en la circulación vial.',
    ],
    contenidos: {
      conceptual:
        'Medios de transporte y vías de comunicación de América: concepto, importancia y clasificación (terrestres, acuáticos y aéreos); El Canal de Panamá: importancia para América y el mundo y beneficios de su ampliación; Circulación vial: el conductor y el usuario, normas de seguridad, deberes, derechos y medidas de prevención de accidentes',
      procedimental:
        'Clasificación de vías de comunicación y medios de transporte del continente americano; Descripción e indagación de la relevancia y ampliación del Canal de Panamá para el comercio mundial; Análisis de deberes y derechos del conductor y usuario y práctica de medidas de prevención vial',
      actitudinal:
        'Interés por conocer las redes de comunicación que conectan a los países americanos; Aceptación y orgullo por el aporte del Canal de Panamá al comercio continental; Respeto y conciencia en el cumplimiento de las normas de circulación vial',
    },
    indicadores: [
      'Reconoce y clasifica con seguridad las principales vías de comunicación y medios de transporte de América.',
      'Explica con claridad la importancia del Canal de Panamá y los beneficios de su ampliación para América y el mundo.',
      'Describe y practica deberes, derechos y medidas de prevención de accidentes como usuario y conductor.',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio sobre medios de transporte usados para viajar dentro de Panamá y hacia otros países de América.'],
      formativa: ['Diagrama de transporte continental, infografía sobre la ampliación del Canal y juego de roles conductor/usuario.'],
      sumativa: ['Maqueta o anuncio informativo del Canal de Panamá y folleto de prevención de accidentes viales.'],
    },
    ejesTransversalesSugeridos: [
      'Educación Vial y Prevención de Riesgos',
      'Educación Económica y Financiera',
    ],
    recursosSugeridos: ['Esquemas del Canal de Panamá', 'Manual básico de educación vial', 'Materiales para maqueta'],
    semanaSugerida: {
      inicio: 'Identificación de rutas terrestres, aéreas y marítimas que enlazan América.',
      desarrollo: 'Indagación sobre el Canal de Panamá y su ampliación, seguida de simulación de deberes y derechos viales.',
      cierre: 'Exposición de infografías del Canal y folletos de seguridad vial.',
      evidencia: 'Infografía del Canal y folleto de prevención vial.',
      criterio: 'Argumenta la relevancia logística del Canal y ejemplifica conductas viales seguras.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g6-soc-t3-01',
    codigo: 'SOC-6-T3-01',
    grado: 6,
    asignaturaId: 'sociales',
    trimestre: 3,
    area: 'Acontecimientos Cívicos, Ciudadanos e Históricos de los Pueblos',
    objetivo:
      'Explica el desarrollo histórico de América desde la antigüedad y la independencia hasta los acontecimientos clave de la historia de Panamá, valorando los derechos humanos, los símbolos patrios y los elementos representativos de la nación.',
    competencias: ['Social y Ciudadana', 'Cultural y Artística'],
    dfa: [
      'Compara teorías de poblamiento, conquista, colonización y movimientos independentistas de América y Panamá.',
      'Relaciona hitos históricos panameños (incluido el 9 de enero de 1964), deberes/derechos humanos y símbolos de la nación con la identidad nacional.',
    ],
    contenidos: {
      conceptual:
        'América en la antigüedad: teorías de procedencia del hombre americano, principales grupos aborígenes y actividades económicas, sociales y científicas; Deberes y derechos individuales y sociales en América: Revolución Norteamericana, Revolución Francesa, DUDH y Comisión Interamericana de Derechos Humanos (CIDH); Conquista y colonización de América: causas, potencias europeas (españoles, ingleses, portugueses y holandeses), consecuencias y encuentro multicultural; Movimientos independentistas de América (Norte, Central y Caribe, Sur), independencia de Panamá de España, Unión a Colombia y Separación de Colombia; Acontecimientos importantes de la historia de Panamá (15 de agosto de 1519, 15 de abril de 1856, 15 de agosto de 1914, 9 de enero de 1964, 3, 5, 10 y 28 de noviembre, Día de los Símbolos Patrios: Bandera, Himno y Escudo, y 20 de diciembre de 1989) y elementos representativos (Flor del Espíritu Santo, moneda, vestuario típico y águila harpía)',
      procedimental:
        'Comparación de teorías de poblamiento y aportes científicos y culturales de civilizaciones aborígenes americanas; Clasificación de deberes y derechos humanos y análisis de los antecedentes históricos de la DUDH y la CIDH; Localización de potencias colonizadoras y debate sobre las consecuencias de la conquista y el encuentro multicultural; Análisis de causas, personajes y procesos independentistas de América y Panamá; Dramatización de efemérides panameñas (incluido el 9 de enero de 1964) y distinción de los símbolos patrios y elementos representativos',
      actitudinal:
        'Respeto por el legado histórico de los pueblos originarios de América; Compromiso con el cumplimiento y defensa de los derechos humanos; Solidaridad y reflexión crítica ante el impacto de la colonización en los pueblos originarios; Valoración de la memoria de quienes lucharon por la libertad y la soberanía; Orgullo y respeto por el uso adecuado de los Símbolos de la Nación y elementos representativos',
    },
    indicadores: [
      'Describe teorías de poblamiento y aportes económicos, sociales y científicos de los principales grupos originarios de América.',
      'Explica los antecedentes de la DUDH y la CIDH y diferencia deberes y derechos individuales y sociales.',
      'Identifica causas, potencias colonizadoras (españoles, ingleses, portugueses y holandeses) y consecuencias del encuentro multicultural.',
      'Explica los procesos independentistas de América, la independencia de Panamá de España, la Unión a Colombia y la Separación de Colombia.',
      'Relata los hitos históricos de Panamá (incluido el 9 de enero de 1964 y el 20 de diciembre de 1989), los Símbolos de la Nación y elementos representativos.',
    ],
    evaluacion: {
      diagnostica: ['Línea de tiempo colectiva en pizarra ordenando efemérides conocidas de Panamá y América.'],
      formativa: ['Mapa mental del poblamiento americano, infografía de la DUDH, historieta de la conquista y taller sobre causas independentistas.'],
      sumativa: ['Instructivo del uso correcto de los Símbolos Patrios, dramatización del 9 de enero de 1964 y afiche de elementos representativos.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Valores y Derechos Humanos',
      'Educación en Población y Convivencia Pacífica',
    ],
    recursosSugeridos: ['Línea de tiempo histórica', 'Texto adaptado de la DUDH', 'Láminas de Símbolos Patrios y elementos representativos'],
    semanaSugerida: {
      inicio: 'Observación de imágenes de civilizaciones antiguas de América y efemérides panameñas.',
      desarrollo: 'Recorrido cronológico por derechos humanos, conquista/colonización, independencias, 9 de enero de 1964 y 20 de diciembre de 1989.',
      cierre: 'Muestra cívica con dramatización histórica y guía del uso debido de los Símbolos de la Nación.',
      evidencia: 'Línea de tiempo ilustrada, instructivo cívico y cartel de elementos representativos.',
      criterio: 'Ubica cronológicamente los hechos, explica sus causas y demuestra respeto por la identidad nacional.',
      instrumento: 'Rúbrica analítica',
    },
  },

  // =========================================================================
  // CIENCIAS NATURALES — 6.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g6-nat-t1-01',
    codigo: 'NAT-6-T1-01',
    grado: 6,
    asignaturaId: 'naturales',
    trimestre: 1,
    area: 'Ciencias de la Vida',
    objetivo:
      'Explica la integración de los sistemas en la nutrición, el funcionamiento del sistema nervioso y la reproducción humana para promover decisiones informadas, autocuidado y una vida saludable.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Socioemocional'],
    dfa: [
      'Describe la coordinación de los sistemas digestivo, respiratorio, circulatorio y excretor en la nutrición y la estructura/función de la neurona.',
      'Comprende las hormonas sexuales, la prevención de ETS y las responsabilidades de la maternidad y paternidad responsable.',
    ],
    contenidos: {
      conceptual:
        'La nutrición y los sistemas del cuerpo: integración coordinada (digestivo, respiratorio, circulatorio y excretor) y dieta balanceada; Sistema nervioso: estructura y función de la neurona, tipos (sensoriales y motores/sentidos) y función de relación; Reproducción humana: hormonas sexuales, enfermedades de transmisión sexual (ETS) y maternidad y paternidad responsable',
      procedimental:
        'Simulación del recorrido de nutrientes y oxígeno por los sistemas y elaboración de una dieta balanceada; Descripción de la neurona, distinción entre neuronas sensoriales y motoras y análisis de casos sobre la función de relación; Identificación de funciones de las hormonas sexuales, análisis preventivo de las ETS y distinción de responsabilidades de maternidad y paternidad',
      actitudinal:
        'Compromiso con el cuidado de la salud mediante alimentación balanceada y actividad física; Autorreflexión sobre la salud neurológica y el valor de acudir a especialistas; Respeto por el propio cuerpo y disposición para dialogar responsablemente sobre salud sexual y reproductiva',
    },
    indicadores: [
      'Demuestra la coordinación de los sistemas digestivo, respiratorio, circulatorio y excretor en la nutrición y diseña una dieta balanceada.',
      'Describe la neurona, diferencia neuronas sensoriales y motoras y explica su relación con otros sistemas del cuerpo.',
      'Identifica funciones de las hormonas sexuales, reflexiona sobre prevención de ETS y explica la maternidad y paternidad responsable.',
    ],
    evaluacion: {
      diagnostica: ['Esquema corporal inicial explicando qué ocurre con un alimento desde que ingresa hasta que aporta energía.'],
      formativa: ['Modelo físico/digital de la neurona, simulación de recorrido estímulo-respuesta y diario semanal de alimentación.'],
      sumativa: ['Modelo integrador de los sistemas de nutrición y lapbook/juego educativo sobre salud sexual y reproductiva.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Salud e Higiene',
      'Educación en Población y Convivencia Pacífica',
    ],
    recursosSugeridos: ['Láminas anatómicas', 'Material reciclado para modelo neuronal', 'Guía de nutrición saludable'],
    semanaSugerida: {
      inicio: 'Pregunta investigable sobre cómo viajan nutrientes, oxígeno y estímulos en el cuerpo.',
      desarrollo: 'Construcción de modelos de sistemas integrados y neurona, y análisis respetuoso de casos de salud reproductiva.',
      cierre: 'Socialización de dietas balanceadas y conclusiones de autocuidado integral.',
      evidencia: 'Modelo de sistemas/neurona, diario de hábitos y lapbook informativo.',
      criterio: 'Explica la interdependencia entre sistemas con base científica y actitud responsable.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-nat-t2-01',
    codigo: 'NAT-6-T2-01',
    grado: 6,
    asignaturaId: 'naturales',
    trimestre: 2,
    area: 'Ciencias de la Vida',
    objetivo:
      'Propone acciones humanas sostenibles que favorezcan el equilibrio de los ecosistemas acuáticos y terrestres de Panamá y la conectividad de los corredores biológicos.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Social y Ciudadana'],
    dfa: [
      'Compara ecosistemas acuáticos y terrestres de Panamá y explica la función de un corredor biológico.',
      'Evalúa acciones humanas que deterioran los ecosistemas y propone medidas concretas de conservación.',
    ],
    contenidos: {
      conceptual:
        'Biodiversidad y ecosistemas: ecosistemas acuáticos y terrestres de Panamá; Corredor biológico: función y conectividad ecológica; Acciones humanas sobre los ecosistemas e impacto ambiental',
      procedimental:
        'Identificación de características de ecosistemas acuáticos y terrestres de Panamá mediante organizadores; Análisis del funcionamiento de los corredores biológicos en el desplazamiento de especies; Observación, registro y evaluación de acciones humanas que afectan los ecosistemas locales',
      actitudinal:
        'Respeto por la biodiversidad panameña y conciencia ambiental; Interés por participar en actividades escolares de protección de ecosistemas; Autorreflexión y postura crítica frente a prácticas que deterioran la naturaleza',
    },
    indicadores: [
      'Identifica y clasifica características de los ecosistemas acuáticos y terrestres de Panamá valorando su conservación.',
      'Explica el funcionamiento de los corredores biológicos y su importancia para la conectividad ecológica.',
      'Registra ejemplos de acciones humanas sobre los ecosistemas y propone prácticas responsables de protección.',
    ],
    evaluacion: {
      diagnostica: ['Observación de imágenes de manglares, arrecifes y bosques húmedos de Panamá identificando sus componentes.'],
      formativa: ['Diagrama de Venn entre ecosistemas acuáticos y terrestres y cartel sobre corredores biológicos.'],
      sumativa: ['Informe físico o digital registrando un impacto humano local con propuestas sostenibles de solución.'],
    },
    ejesTransversalesSugeridos: [
      'Educación Ambiental y Desarrollo Sostenible',
    ],
    recursosSugeridos: ['Fotografías de ecosistemas panameños', 'Mapa del Corredor Biológico Mesoamericano', 'Cuaderno de campo'],
    semanaSugerida: {
      inicio: 'Recorrido escolar o galería visual identificando especies y ecosistemas cercanos.',
      desarrollo: 'Comparación acuático/terrestre, análisis de corredores biológicos y estudio de impactos humanos.',
      cierre: 'Presentación de propuestas comunitarias de conservación.',
      evidencia: 'Diagrama de Venn, cartel ecológico e informe de impacto ambiental.',
      criterio: 'Argumenta la función del corredor biológico y propone acciones viables de conservación.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-nat-t2-02',
    codigo: 'NAT-6-T2-02',
    grado: 6,
    asignaturaId: 'naturales',
    trimestre: 2,
    area: 'Ciencias Físicas y Químicas',
    objetivo:
      'Analiza los fenómenos de la luz al interactuar con diversos materiales y demuestra el funcionamiento de circuitos eléctricos simples, en serie y en paralelo para promover el uso seguro de la electricidad.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Aprender a Aprender'],
    dfa: [
      'Distingue fuentes de luz, fenómenos de reflexión y refracción y clasifica materiales opacos, translúcidos y transparentes.',
      'Construye y compara circuitos eléctricos en serie y en paralelo diferenciando materiales conductores y aislantes.',
    ],
    contenidos: {
      conceptual:
        'La luz: características y fuentes naturales y artificiales; Fenómenos ópticos: reflexión y refracción de la luz; Clasificación de objetos según la cantidad de luz que dejan pasar (opacos, translúcidos y transparentes); Electricidad: componentes de un circuito simple, materiales conductores y aislantes, y circuitos en serie y en paralelo',
      procedimental:
        'Observación y clasificación de fuentes de luz naturales y artificiales en el entorno escolar; Experimentación práctica con reflexión (espejos) y refracción (agua) de la luz; Clasificación de materiales opacos, translúcidos y transparentes proyectando sombras; Construcción de un circuito simple, prueba de conductores/aislantes y comparación del brillo en circuitos en serie y paralelo',
      actitudinal:
        'Interés y curiosidad científica al observar fuentes de luz y fenómenos ópticos; Respeto por el trabajo colaborativo durante experimentos escolares; Reflexión crítica sobre el uso seguro y responsable de la energía eléctrica; Apertura para confrontar predicciones con evidencias experimentales',
    },
    indicadores: [
      'Describe características y clasifica fuentes de luz naturales y artificiales presentes en el entorno.',
      'Explora y explica experimentalmente los fenómenos de reflexión y refracción de la luz.',
      'Clasifica objetos en opacos, translúcidos y transparentes según la cantidad de luz que dejan pasar.',
      'Construye circuitos eléctricos simples, identifica conductores y aislantes y compara el brillo en circuitos en serie y en paralelo.',
    ],
    evaluacion: {
      diagnostica: ['Predicción guiada sobre por qué un lápiz parece doblarse dentro de un vaso con agua y qué enciende un bombillo.'],
      formativa: ['Taller óptico de espejos/sombras y tabla de predicción vs. prueba con materiales conductores y aislantes.'],
      sumativa: ['Maqueta de casa o prototipo aplicando fenómenos ópticos y circuitos en serie y en paralelo con interruptor.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Tecnología e Innovación',
      'Educación Ambiental y Desarrollo Sostenible',
    ],
    recursosSugeridos: ['Linternas, espejos y vasos con agua', 'Pilas, cables, bombillos e interruptores', 'Muestras de materiales diversos'],
    semanaSugerida: {
      inicio: 'Focalización mediante retos prácticos: sombras, reflejos y encendido de un bombillo.',
      desarrollo: 'Experimentación segura con reflexión/refracción, opacidad y armado de circuitos en serie y paralelo.',
      cierre: 'Exposición de prototipos explicando el recorrido de la luz y la corriente eléctrica.',
      evidencia: 'Tabla experimental de materiales y maqueta con circuito funcional.',
      criterio: 'Explica reflexión, refracción y diferencia entre circuito en serie y paralelo con evidencia.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-nat-t3-01',
    codigo: 'NAT-6-T3-01',
    grado: 6,
    asignaturaId: 'naturales',
    trimestre: 3,
    area: 'Ciencias de la Tierra y el Universo',
    objetivo:
      'Analiza las capas de la Tierra, sus interacciones y el efecto invernadero, y explica los cambios geológicos que originaron el Istmo de Panamá y sus consecuencias biológicas y climáticas.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Social y Ciudadana'],
    dfa: [
      'Describe geósfera, hidrósfera, litósfera (placas tectónicas y ciclo de rocas), atmósfera y su interacción con el cambio climático.',
      'Explica la formación geológica del Istmo de Panamá y sus consecuencias naturales, biológicas y climáticas.',
    ],
    contenidos: {
      conceptual:
        'Capas de la Tierra: geósfera e hidrósfera (capas internas y cuerpos de agua); Litósfera, placas tectónicas y ciclo de las rocas; Atmósfera e interacción entre geósfera, hidrósfera, atmósfera y biósfera; Efecto invernadero y cambio climático; Cambios geológicos de la Tierra y consecuencias de la formación del Istmo de Panamá',
      procedimental:
        'Construcción de un modelo tridimensional de las capas internas de la Tierra y cuerpos de agua; Simulación del movimiento de placas tectónicas y el ciclo de las rocas; Representación de la atmósfera y análisis de la interacción entre capas terrestres; Evaluación de causas y consecuencias del efecto invernadero y cambio climático; Elaboración de línea de tiempo sobre cambios geológicos y consecuencias de la formación del Istmo de Panamá',
      actitudinal:
        'Valoración de los recursos presentes en la geósfera e hidrósfera y su uso responsable; Interés por los fenómenos geológicos y el conocimiento científico; Conciencia sobre la función protectora de la atmósfera y responsabilidad ambiental; Reflexión ante la importancia del surgimiento del Istmo de Panamá para el clima y la biodiversidad global',
    },
    indicadores: [
      'Describe geósfera e hidrósfera mediante modelos tridimensionales explicando su función en el equilibrio del planeta.',
      'Interpreta el movimiento de placas tectónicas y el ciclo de las rocas en procesos geológicos.',
      'Analiza las capas de la atmósfera y la interacción entre geósfera, hidrósfera, atmósfera y biósfera.',
      'Evalúa causas y efectos del efecto invernadero y cambio climático proponiendo acciones sostenibles.',
      'Identifica cambios geológicos y explica las consecuencias naturales, biológicas y climáticas de la formación del Istmo de Panamá.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas sobre sismos en Panamá, capas del planeta y qué significa cambio climático.'],
      formativa: ['Modelo 3D reciclado de capas de la Tierra, dinámica grupal "la telaraña" entre capas y línea de tiempo geológica.'],
      sumativa: ['Foro escolar sobre cambio climático y podcast/documental breve explicando la formación del Istmo de Panamá.'],
    },
    ejesTransversalesSugeridos: [
      'Educación Ambiental y Desarrollo Sostenible',
      'Educación Vial y Prevención de Riesgos',
    ],
    recursosSugeridos: ['Material reciclado para modelo 3D', 'Esquema de placas tectónicas y ciclo de rocas', 'Línea de tiempo geológica'],
    semanaSugerida: {
      inicio: 'Pregunta sobre cómo se conectan las rocas, el agua, el aire y los seres vivos en la Tierra.',
      desarrollo: 'Armado de modelo 3D, dramatización de placas tectónicas, foro de cambio climático e investigación del Istmo de Panamá.',
      cierre: 'Presentación de compromisos ambientales y explicación científica de la historia geológica del Istmo.',
      evidencia: 'Modelo 3D de capas, línea de tiempo y guion de podcast/foro.',
      criterio: 'Explica la interacción entre capas y el impacto biológico y climático del Istmo de Panamá.',
      instrumento: 'Rúbrica analítica',
    },
  },

  // =========================================================================
  // RELIGIÓN, MORAL Y VALORES — 6.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g6-rel-t1-01',
    codigo: 'REL-6-T1-01',
    grado: 6,
    asignaturaId: 'religion',
    trimestre: 1,
    area: 'Persona',
    objetivo:
      'Valora el cuerpo y la mente como regalos de Dios y templos del Espíritu Santo, reconociendo la diversidad como riqueza y asumiendo el respeto, la dignidad humana y la responsabilidad en sus relaciones.',
    competencias: ['Social y Ciudadana', 'Socioemocional', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Reconoce deberes, derechos y hábitos de autocuidado que honran el cuerpo y la mente como templos del Espíritu Santo.',
      'Valora la diversidad y la sexualidad desde la dignidad humana promoviendo relaciones respetuosas.',
    ],
    contenidos: {
      conceptual:
        'Soy Persona: mi mente y mi cuerpo son valiosos (Salmo 139,14), tengo deberes y derechos, y somos templo del Espíritu Santo (1 Corintios 6,19); El respeto comienza conmigo: todos somos diferentes y eso nos enriquece (Gálatas 3,28) y convivencia social y ciudadana; Valoración moral de la sexualidad desde la dignidad humana',
      procedimental:
        'Identificación de partes y funciones del cuerpo y la mente, deberes/derechos y acciones de autocuidado; Análisis de diferencias individuales y reconocimiento de cualidades personales para fortalecer la autoestima; Identificación de comportamientos cotidianos que reflejan respeto por la dignidad propia y ajena',
      actitudinal:
        'Valoración del cuerpo y la mente como dones de Dios y responsabilidad ante deberes y derechos; Actitud positiva hacia sí mismo y aprecio por la diversidad como riqueza para convivir; Cuidado, respeto y ética en las relaciones interpersonales',
    },
    indicadores: [
      'Cuida su mente y su cuerpo como templo del Espíritu Santo y respeta sus deberes y derechos en la familia, escuela y comunidad.',
      'Reconoce la diversidad entre compañeros y fortalece la convivencia social identificando cualidades propias y ajenas.',
      'Valora la sexualidad reconociendo la dignidad de su propio cuerpo y el respeto hacia los demás.',
    ],
    evaluacion: {
      diagnostica: ['Reflexión guiada sobre qué hace valiosa y única a cada persona en el aula.'],
      formativa: ['Esquema de autocuidado, lista de deberes/derechos y collage sobre diversidad grupal.'],
      sumativa: ['Cuadro de fortalezas personales y lista de compromisos de respeto a la dignidad humana.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Valores y Derechos Humanos',
      'Educación en Población y Convivencia Pacífica',
    ],
    recursosSugeridos: ['Biblia infantil o citas bíblicas adaptadas', 'Cartulinas y marcadores', 'Fichas de reflexión'],
    semanaSugerida: {
      inicio: 'Lectura reflexiva de Salmo 139,14 y conversación sobre el valor del cuerpo y la mente.',
      desarrollo: 'Actividades de deberes/derechos, diversidad (Gálatas 3,28) y ejemplos de respeto en la convivencia.',
      cierre: 'Puesta en común de acciones concretas de autocuidado y respeto mutuo.',
      evidencia: 'Esquema de autocuidado, collage de diversidad y cuadro de cualidades.',
      criterio: 'Expresa respeto por sí mismo y por la diversidad mediante ejemplos cotidianos.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g6-rel-t2-01',
    codigo: 'REL-6-T2-01',
    grado: 6,
    asignaturaId: 'religion',
    trimestre: 2,
    area: 'Familia Comunidad – Escuela e Iglesia',
    objetivo:
      'Analiza la vida familiar como iglesia doméstica, los derechos y deberes en el hogar y la complementariedad entre familia y escuela para fortalecer la corresponsabilidad en su formación integral.',
    competencias: ['Social y Ciudadana', 'Socioemocional'],
    dfa: [
      'Reconoce valores comunitarios esenciales (respeto, fraternidad, oración) que convierten a la familia en iglesia doméstica.',
      'Compara responsabilidades de padres e hijos y los roles complementarios de la familia y la escuela.',
    ],
    contenidos: {
      conceptual:
        'La familia como iglesia doméstica: primeras comunidades cristianas (Hechos 2,42) y valores comunitarios esenciales (Colosenses 3,12-14); Derechos y deberes en la familia: responsabilidades de los padres y deberes de los hijos en el hogar, escuela e iglesia; La escuela y la familia como espacios educativos complementarios (Proverbios 4,1-2): conceptos, características y roles',
      procedimental:
        'Identificación de prácticas de las primeras comunidades cristianas y aplicación de respeto, fraternidad y oración en la vida diaria; Distinción de responsabilidades de los padres y deberes cotidianos de los hijos; Comparación de características y roles complementarios entre familia y escuela en la formación integral',
      actitudinal:
        'Valoración de la familia como iglesia doméstica y participación armoniosa en ella; Actitud de cumplimiento de deberes y colaboración dentro del hogar; Respeto y compromiso hacia los roles de familiares y docentes',
    },
    indicadores: [
      'Reconoce la familia como iglesia doméstica y aplica respeto, fraternidad, oración y convivencia armoniosa.',
      'Reconoce las responsabilidades de los padres y cumple con sus deberes dentro del hogar.',
      'Explica y diferencia las características y roles complementarios de la escuela y la familia en su educación.',
    ],
    evaluacion: {
      diagnostica: ['Diálogo breve sobre valores que se aprenden en casa y cómo se refuerzan en la escuela.'],
      formativa: ['Mural de la familia como iglesia doméstica y cuadro comparativo de deberes y responsabilidades.'],
      sumativa: ['Mapa conceptual y pacto de convivencia familiar/escolar con acciones concretas.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Valores y Derechos Humanos',
      'Educación en Población y Convivencia Pacífica',
    ],
    recursosSugeridos: ['Citas bíblicas adaptadas (Hch 2,42; Col 3,12-14; Prov 4,1-2)', 'Cartulina para mural'],
    semanaSugerida: {
      inicio: 'Conversatorio sobre costumbres familiares que unen y transmiten valores.',
      desarrollo: 'Análisis de Hechos 2,42, cuadro de derechos/deberes y comparación de roles familia-escuela.',
      cierre: 'Socialización de un pacto de convivencia y agradecimiento hacia padres y docentes.',
      evidencia: 'Mural familiar, cuadro comparativo y mapa conceptual.',
      criterio: 'Identifica deberes propios y explica cómo se complementan hogar y escuela.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g6-rel-t3-01',
    codigo: 'REL-6-T3-01',
    grado: 6,
    asignaturaId: 'religion',
    trimestre: 3,
    area: 'Naturaleza – Dios',
    objetivo:
      'Asume su responsabilidad como administrador de la creación e implementa acciones en un proyecto ecológico comunitario para cuidar el medio ambiente y manifestar respeto por la vida.',
    competencias: ['Social y Ciudadana', 'Conocimiento e Interacción con el Mundo Físico', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Aplica prácticas diarias de cuidado ambiental reconociendo la creación como don sagrado.',
      'Diagnostica un problema ambiental local y ejecuta un rol responsable dentro de un proyecto ecológico comunitario.',
    ],
    contenidos: {
      conceptual:
        'Somos administradores de la creación: don sagrado y responsabilidad humana (Génesis 1,26-31) y prácticas diarias de conservación (Romanos 8,19-22); Proyecto ecológico comunitario: diagnóstico de problemas ambientales (Isaías 24,4-5) y organización/ejecución de actividades ecológicas',
      procedimental:
        'Identificación de la creación como don sagrado y aplicación de prácticas diarias para conservar el ambiente; Diagnóstico de problemas ambientales comunitarios, planificación y ejecución en equipo de tareas ecológicas (clasificación de desechos, limpieza, cuidado de plantas)',
      actitudinal:
        'Valoración de la naturaleza como regalo de Dios y respeto hacia la biodiversidad; Responsabilidad, solidaridad y compromiso comunitario al ejecutar el proyecto ecológico',
    },
    indicadores: [
      'Reconoce la creación como don sagrado y aplica prácticas diarias que contribuyen a la conservación del medio ambiente.',
      'Reconoce problemas ambientales de su comunidad analizando sus causas y consecuencias.',
      'Planifica, ejecuta un rol responsable y presenta resultados de un proyecto ecológico comunitario.',
    ],
    evaluacion: {
      diagnostica: ['Recorrido breve por el patio escolar detectando espacios que necesitan cuidado o limpieza.'],
      formativa: ['Cartel de la creación como don sagrado y ficha de diagnóstico ambiental comunitario.'],
      sumativa: ['Ejecución documentada e informe grupal del proyecto ecológico (reciclaje, limpieza o reforestación).'],
    },
    ejesTransversalesSugeridos: [
      'Educación Ambiental y Desarrollo Sostenible',
      'Educación en Valores y Derechos Humanos',
    ],
    recursosSugeridos: ['Citas bíblicas (Gén 1,26-31; Rom 8,19-22; Is 24,4-5)', 'Bolsas para clasificación y plantas'],
    semanaSugerida: {
      inicio: 'Lectura de Génesis 1,26-31 y reflexión sobre qué significa administrar la creación.',
      desarrollo: 'Diagnóstico de un problema ambiental local y ejecución en equipo de una acción ecológica concreta.',
      cierre: 'Exposición grupal de los logros alcanzados y compromiso de cuidado continuo.',
      evidencia: 'Diagnóstico ambiental y registro fotográfico o escrito del proyecto ecológico.',
      criterio: 'Participa con responsabilidad en el proyecto y relaciona la fe con el cuidado ambiental.',
      instrumento: 'Rúbrica analítica',
    },
  },

  // =========================================================================
  // EXPRESIONES ARTÍSTICAS — 6.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g6-art-t1-01',
    codigo: 'ART-6-T1-01',
    grado: 6,
    asignaturaId: 'artistica',
    trimestre: 1,
    area: 'Creatividad y Artes Visuales',
    objetivo:
      'Reconoce el arte prehistórico y produce dibujos con perspectiva cónica, pinturas acrílicas expresivas y objetos manuales con materiales de rehúso aplicando técnicas creativas como el brainstorming.',
    competencias: ['Cultural y Artística', 'Socioemocional', 'Aprender a Aprender'],
    dfa: [
      'Identifica expresiones del arte prehistórico y aplica tipos de dibujo (medidas en cm y pulgadas) y perspectiva cónica con punto de fuga central.',
      'Experimenta con técnicas de acrílico (Monet, Seurat, Kusama), autorretrato emocional (Munch) y manualidades con material de rehúso y yeso.',
    ],
    contenidos: {
      conceptual:
        'Historia del Arte: la prehistoria (cavernas, menhires, dólmenes y Venus); El dibujo: creativo, geométrico, artístico, estilizado, abstracto (medidas en cm y pulgadas) y perspectiva cónica con punto de fuga central (línea de tierra, horizonte y punto de fuga); Pintura acrílica (salpicado, soplado, esponjas y alla prima; referentes Monet, Seurat/puntillismo y Yayoi Kusama/arte lunar) y autorretrato de emociones (El Grito de Edvard Munch); Creatividad (técnica brainstorming) y actividades manuales (rehúso, yeso, bocetos, cajas, portarretratos, máscaras, móviles y marcos)',
      procedimental:
        'Observación de arte rupestre, dibujo de menhires/dólmenes y experimentación con pigmentos tierra; Clasificación de tipos de dibujo, trazado con medidas en cm/pulgadas y composición en perspectiva cónica con un punto de fuga; Aplicación de acrílico con salpicado, esponja, puntillismo y alla prima, y creación de un autorretrato expresionista; Desarrollo de brainstorming para diseñar y construir objetos decorativos o utilitarios con rehúso o yeso',
      actitudinal:
        'Aprecio por el esfuerzo creativo humano en la prehistoria y la preservación cultural; Perseverancia, orden y disfrute al experimentar con distintos estilos gráficos; Valoración del arte como medio para expresar emociones, sueños e imaginación; Conciencia ecológica y autoestima al exponer sus obras y creaciones manuales',
    },
    indicadores: [
      'Reconoce y diferencia manifestaciones del arte prehistórico (pinturas rupestres, menhires, dólmenes y esculturas).',
      'Identifica tipos de dibujo, utiliza medidas exactas en cm o pulgadas y aplica perspectiva cónica con punto de fuga central.',
      'Aplica técnicas acrílicas inspiradas en Monet, Seurat y Kusama y elabora un autorretrato expresionista de sus emociones.',
      'Aplica brainstorming y construye objetos útiles o decorativos con materiales de rehúso o modelos en yeso cuidando el acabado.',
    ],
    evaluacion: {
      diagnostica: ['Observación comentada de imágenes de arte rupestre y la obra "El Grito" identificando colores y emociones.'],
      formativa: ['Bocetos de perspectiva cónica con punto de fuga, práctica de puntillismo/alla prima y lluvia de ideas para proyecto manual.'],
      sumativa: ['Galería escolar ("Mi Cueva del Tiempo", "Galería del Alma" y exposición de objetos reciclados o en yeso).'],
    },
    ejesTransversalesSugeridos: [
      'Educación Ambiental y Desarrollo Sostenible',
      'Educación en Valores y Derechos Humanos',
    ],
    recursosSugeridos: ['Regla en cm y pulgadas', 'Acrílicos, pinceles, esponjas y palillos', 'Material de rehúso y yeso escolar'],
    semanaSugerida: {
      inicio: 'Exploración de arte prehistórico y emociones transmitidas por el color.',
      desarrollo: 'Práctica de perspectiva cónica, técnicas de acrílico, autorretrato expresionista y elaboración de objeto reciclado/yeso.',
      cierre: 'Montaje de la galería escolar explicando referente, técnica y emoción.',
      evidencia: 'Lámina en perspectiva, pintura acrílica/autorretrato y objeto manual terminado.',
      criterio: 'Aplica correctamente la técnica visual solicitada y muestra originalidad y limpieza.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-art-t2-01',
    codigo: 'ART-6-T2-01',
    grado: 6,
    asignaturaId: 'artistica',
    trimestre: 2,
    area: 'Lenguaje Corporal en la Danza y Expresión Teatral',
    objetivo:
      'Ejecuta bailes folklóricos panameños reconociendo su vestuario regional y participa en proyectos teatrales valorando autores panameños, la improvisación y el maquillaje escénico.',
    competencias: ['Cultural y Artística', 'Socioemocional', 'Social y Ciudadana'],
    dfa: [
      'Ejecuta pasos básicos de cumbia, tamborito, mejorana y punto identificando vestuario típico de faena y gala.',
      'Reconoce partes del escenario, tipos de teatro, autores panameños (Rosi Marie Tapia y María Olimpia de Obaldía) y participa en improvisación y caracterización.',
    ],
    contenidos: {
      conceptual:
        'Bailes y vestuarios del folklore nacional: variantes regionales (cumbia, tamborito, mejorana y punto) y vestuario de faena y gala (femenino y masculino); Teatro: conceptos básicos (actor, personajes, escenario, dramaturgo), partes del escenario (proscenio, bambalinas, foro, telón), tipos (drama, tragedia, comedia) y autores panameños (Rosi Marie Tapia y María Olimpia de Obaldía); La actuación, maquillaje teatral, improvisación y creatividad en proyectos grupales',
      procedimental:
        'Ejecución de pasos básicos de bailes folklóricos y reconocimiento de vestuarios de faena y gala por regiones; Identificación de partes del escenario, tipos de teatro y lectura de fragmentos de autores panameños; Aplicación de ejercicios de improvisación, caracterización con maquillaje teatral y creación colaborativa de una escena',
      actitudinal:
        'Orgullo por la identidad nacional y respeto por las tradiciones folklóricas de cada región; Disposición imaginativa y colaboración en los montajes teatrales; Valoración de la creatividad colectiva y celebración de los logros artísticos',
    },
    indicadores: [
      'Ejecuta con ritmo pasos básicos de cumbia, tamborito, punto o mejorana y describe vestuarios típicos de faena y gala.',
      'Reconoce las partes del escenario, diferencia drama, tragedia y comedia e identifica obras de Rosi Marie Tapia y María Olimpia de Obaldía.',
      'Participa con originalidad en improvisaciones, caracterización con maquillaje teatral y mini obras colaborativas.',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio sobre bailes típicos vistos en fiestas patrias y experiencias previas en teatro escolar.'],
      formativa: ['Lámina rotulada del escenario, ficha de personaje y mapeo de obras de Rosi Marie Tapia o María Olimpia de Obaldía.'],
      sumativa: ['Muestra cultural integrando pasos de baile folklórico y dramatización breve con maquillaje y escenografía.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Valores y Derechos Humanos',
      'Educación en Población y Convivencia Pacífica',
    ],
    recursosSugeridos: ['Audio de música folklórica panameña', 'Láminas de vestuario y escenario', 'Maquillaje escolar hipoalergénico'],
    semanaSugerida: {
      inicio: 'Observación de bailes y vestuarios típicos regionales y diálogo sobre el escenario teatral.',
      desarrollo: 'Ensayo de pasos folklóricos, lectura de fragmentos panameños, improvisación y práctica de caracterización.',
      cierre: 'Presentación grupal integrando expresión corporal, folklore y escena teatral.',
      evidencia: 'Lámina de escenario, ficha de personaje y presentación escénica.',
      criterio: 'Coordina pasos con ritmo, identifica elementos teatrales y colabora respetuosamente.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-art-t3-01',
    codigo: 'ART-6-T3-01',
    grado: 6,
    asignaturaId: 'artistica',
    trimestre: 3,
    area: 'Lenguaje Musical',
    objetivo:
      'Utiliza elementos de la gramática musical en la práctica vocal e instrumental (flauta dulce) y aprecia las agrupaciones musicales, los cantos folklóricos, la música navideña y el jazz en Panamá.',
    competencias: ['Cultural y Artística', 'Social y Ciudadana'],
    dfa: [
      'Lee figuras de notas (redonda a semifusa), silencios, líneas adicionales, clave de sol y compás de 4/4, e interpreta cánones a dos voces y flauta dulce.',
      'Valora cantos folklóricos (Concurso Dora Zárate), villancicos panameños, agrupaciones instrumentales y el aporte del jazz panameño.',
    ],
    contenidos: {
      conceptual:
        'Elementos del lenguaje musical: figuras (redonda, blanca, negra, corchea, semicorchea, fusa, semifusa) y silencios, líneas adicionales, clave de sol y compás 4/4; Expresión vocal y canto: vocalización, órganos de fonación, respiración, coro y cánones a dos voces; Cantos folklóricos (tamboritos, tamborera, salomas, cumbia; Concurso Dora Zárate) y música navideña (villancicos panameños); Expresión instrumental (flauta dulce) y apreciación musical (orquesta sinfónica, de cámara, bandas de música y conjuntos típicos); Origen y evolución del jazz con sabor panameño: Festival del Jazz, Danilo Pérez, Billy Cobham, Alex Blake, Víctor "Vitín" Paz y Carlos Garnett',
      procedimental:
        'Representación gráfica de figuras, silencios y notas en clave de sol y ejecución de ritmos en compás 4/4; Realización de ejercicios de respiración/vocalización e interpretación de cánones a dos voces; Interpretación de cantos folklóricos y villancicos panameños con acompañamiento rítmico; Práctica de digitación en flauta dulce e identificación auditiva de agrupaciones instrumentales; Exploración del ritmo sincopado, improvisación y referentes del jazz panameño',
      actitudinal:
        'Apertura e interés por la lectura musical y el trabajo en equipo; Cuidado de la voz y respeto por los turnos en coro e instrumento; Orgullo por el canto folklórico, las tradiciones navideñas y el aporte de músicos panameños al jazz',
    },
    indicadores: [
      'Dibuja la clave de sol, ubica figuras (redonda a semifusa), silencios y líneas adicionales y lee ritmos en compás 4/4.',
      'Nombra órganos de fonación, aplica respiración y participa en coros cantando cánones a dos voces.',
      'Interpreta cantos folklóricos (rumbo al Concurso Dora Zárate) y villancicos panameños con expresividad.',
      'Ejecuta melodías sencillas en flauta dulce y diferencia orquesta sinfónica, de cámara, banda y conjunto típico.',
      'Reconoce elementos del jazz (improvisación, ritmo sincopado) y referentes panameños como Danilo Pérez, Billy Cobham, Alex Blake, Víctor "Vitín" Paz y Carlos Garnett.',
    ],
    evaluacion: {
      diagnostica: ['Juego de ecos rítmicos en 4/4 e identificación auditiva de instrumentos panameños.'],
      formativa: ['Pentagrama rotulado, esquema de órganos de fonación, práctica de digitación en flauta y mural de agrupaciones.'],
      sumativa: ['Muestra musical escolar con canon/villancico o pieza en flauta y panfleto sobre el jazz en Panamá.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Valores y Derechos Humanos',
    ],
    recursosSugeridos: ['Flauta dulce', 'Cuaderno pautado', 'Audios de agrupaciones musicales y jazz panameño'],
    semanaSugerida: {
      inicio: 'Repaso lúdico de figuras rítmicas y clave de sol en compás de 4/4.',
      desarrollo: 'Práctica de vocalización, canon, cantos folklóricos/navideños, flauta dulce y audición comentada de agrupaciones y jazz panameño.',
      cierre: 'Mini festival escolar celebrando la diversidad musical panameña.',
      evidencia: 'Ejercicios de pentagrama, ejecución vocal/instrumental y ficha de artistas de jazz.',
      criterio: 'Mantiene pulso y entonación, identifica agrupaciones y valora a los referentes panameños.',
      instrumento: 'Rúbrica analítica',
    },
  },

  // =========================================================================
  // EDUCACIÓN FÍSICA — 6.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g6-edf-t1-01',
    codigo: 'EDF-6-T1-01',
    grado: 6,
    asignaturaId: 'edfisica',
    trimestre: 1,
    area: 'Recreación y Desarrollo Motor',
    objetivo:
      'Perfecciona habilidades motrices combinadas mediante juegos recreativos, cooperativos y actividades de orientación al aire libre aplicando normas de seguridad y autocuidado.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Socioemocional', 'Social y Ciudadana'],
    dfa: [
      'Combina correr, lanzar, saltar, esquivar, rodar y girar en juegos recreativos con estrategia básica.',
      'Aplica normas de seguridad, calentamiento, hidratación y vuelta a la calma en actividades al aire libre.',
    ],
    contenidos: {
      conceptual:
        'Habilidades motrices combinadas (correr, lanzar, saltar, esquivar, rodar y girar); Juegos recreativos y adaptados con objetivos específicos y estrategias básicas; Actividades recreativas al aire libre, orientación, seguridad y autocuidado',
      procedimental:
        'Integración de habilidades motrices específicas en circuitos y juegos complejos; Participación activa y estratégica en juegos cooperativos y adaptados; Implementación de medidas de seguridad, calentamiento, hidratación y vuelta a la calma antes, durante y después de la actividad',
      actitudinal:
        'Aprecio por la actividad física como forma de recreación y bienestar; Actitud reflexiva frente al trabajo en equipo y resolución de conflictos; Conducta responsable y preventiva en el uso de espacios y materiales',
    },
    indicadores: [
      'Realiza movimientos combinados con fluidez y control dentro de juegos recreativos.',
      'Participa en juegos cooperativos y adaptados aplicando estrategias básicas y respetando reglas.',
      'Aplica medidas de seguridad, calentamiento, hidratación y vuelta a la calma para prevenir lesiones.',
    ],
    evaluacion: {
      diagnostica: ['Circuito motriz de diagnóstico observando fluidez al correr, saltar, lanzar y esquivar.'],
      formativa: ['Mapa de orientación por estaciones y juego de roles con desafíos cooperativos.'],
      sumativa: ['Rúbrica de desempeño motor y conducta cooperativa en jornada recreativa al aire libre.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Salud e Higiene',
      'Educación Ambiental y Desarrollo Sostenible',
    ],
    recursosSugeridos: ['Conos, pelotas y cuerdas', 'Tarjetas de estaciones', 'Hidratación escolar'],
    semanaSugerida: {
      inicio: 'Calentamiento guiado y reto rápido de habilidades motrices combinadas.',
      desarrollo: 'Estaciones de orientación recreativa y juegos cooperativos con estrategias de equipo.',
      cierre: 'Vuelta a la calma, hidratación y reflexión sobre autocuidado.',
      evidencia: 'Desempeño en estaciones y diario reflexivo grupal.',
      criterio: 'Ejecuta movimientos con control y respeta reglas y medidas de seguridad.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-edf-t1-02',
    codigo: 'EDF-6-T1-02',
    grado: 6,
    asignaturaId: 'edfisica',
    trimestre: 1,
    area: 'Fisiología e Higiene para la Salud y la Actividad Física',
    objetivo:
      'Aplica principios de fisiología, higiene, hidratación, alimentación saludable y primeros auxilios básicos relacionados con la actividad física para proteger su bienestar integral.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Reconoce efectos del ejercicio en los sistemas circulatorio, respiratorio y muscular y aplica hábitos higiénicos y de calentamiento.',
      'Identifica señales de fatiga, planifica meriendas saludables y simula primeros auxilios básicos escolares.',
    ],
    contenidos: {
      conceptual:
        'Aparato locomotor y efectos del ejercicio en los sistemas circulatorio, respiratorio y muscular; Hábitos de higiene antes, durante y después de la actividad física; Hidratación, alimentación equilibrada y prevención de lesiones / primeros auxilios básicos escolares',
      procedimental:
        'Identificación de cambios fisiológicos (pulso y respiración) durante el ejercicio; Práctica sistemática de higiene, calentamiento y vuelta a la calma; Preparación de meriendas saludables y simulación de primeros auxilios básicos ante lesiones menores',
      actitudinal:
        'Responsabilidad por el cuidado del cuerpo y valoración de los beneficios del ejercicio; Constancia en hábitos de higiene e interés por una alimentación adecuada; Colaboración y calma ante situaciones que requieren atención básica en salud',
    },
    indicadores: [
      'Reconoce los cambios fisiológicos y beneficios del ejercicio para los sistemas circulatorio, respiratorio y muscular.',
      'Aplica hábitos de higiene personal, calentamiento y recuperación en las clases.',
      'Identifica señales de fatiga excesiva, promueve hidratación/alimentación saludable y participa en simulaciones de primeros auxilios básicos.',
    ],
    evaluacion: {
      diagnostica: ['Toma de pulso en reposo y después de trotar brevemente para comparar respuestas corporales.'],
      formativa: ['Diario corporal de cambios fisiológicos y cartel grupal de hidratación y meriendas saludables.'],
      sumativa: ['Ejecución guiada de rutina de calentamiento/vuelta a la calma y simulación de primeros auxilios básicos.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Salud e Higiene',
      'Educación Vial y Prevención de Riesgos',
    ],
    recursosSugeridos: ['Cronómetro', 'Botiquín escolar demostrativo', 'Guía de alimentación saludable'],
    semanaSugerida: {
      inicio: 'Registro de frecuencia cardiaca en reposo y diálogo sobre higiene deportiva.',
      desarrollo: 'Rutinas de calentamiento, análisis de fatiga, meriendas saludables y simulación de primeros auxilios.',
      cierre: 'Checklist de hábitos saludables y recuperación activa.',
      evidencia: 'Diario corporal y demostración práctica de rutina.',
      criterio: 'Relaciona ejercicio con salud sistémica y aplica protocolos básicos de prevención.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g6-edf-t2-01',
    codigo: 'EDF-6-T2-01',
    grado: 6,
    asignaturaId: 'edfisica',
    trimestre: 2,
    area: 'Educación Corporal y del Movimiento',
    objetivo:
      'Desarrolla conciencia corporal, equilibrio, coordinación, orientación espacio-temporal, ritmo y ejercicios de orden ejecutando secuencias motrices con control y disciplina.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Social y Ciudadana'],
    dfa: [
      'Coordina esquema corporal, equilibrio estático/dinámico, orientación espacio-temporal y secuencias rítmicas.',
      'Ejecuta ejercicios de orden (fila, columna, distanciamientos, numeraciones, desplazamientos/repliegues, círculo/semicírculo/escuadra, giros y evoluciones).',
    ],
    contenidos: {
      conceptual:
        'Esquema corporal, control postural y equilibrio estático y dinámico; Coordinación motora (general y específica), orientación espacio-temporal y ritmo; Ejercicios de orden: fila, columna, distanciamientos, numeraciones (corrida y controladas), desplazamientos/repliegues, formaciones (círculo, semicírculo, escuadra), giros y evoluciones',
      procedimental:
        'Práctica de segmentación corporal, posturas de equilibrio y ejercicios de coordinación con implementos; Ejecución de circuitos espacio-temporales y secuencias rítmicas con acompañamiento musical; Realización ordenada de filas, columnas, distanciamientos, numeraciones, giros, formaciones y evoluciones',
      actitudinal:
        'Disposición por conocer, controlar y valorar el cuerpo como medio de expresión; Esfuerzo por mejorar coordinación y respeto por el tiempo y espacio de los demás; Interés y disciplina al ejecutar los ejercicios de orden en grupo',
    },
    indicadores: [
      'Mantiene posturas con equilibrio estático y dinámico y coordina movimientos con implementos.',
      'Se orienta en el espacio y tiempo ejecutando secuencias rítmicas simples con precisión.',
      'Distingue y ejecuta correctamente los ejercicios de orden (filas, columnas, numeraciones, formaciones, giros y evoluciones).',
    ],
    evaluacion: {
      diagnostica: ['Juegos de espejo y alineación inicial en fila y columna siguiendo señales.'],
      formativa: ['Circuitos motrices con pelotas, cuerdas y aros y secuencia rítmica musical.'],
      sumativa: ['Demostración grupal de ejercicios de orden y evoluciones coordinadas siguiendo indicaciones.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Valores y Derechos Humanos',
    ],
    recursosSugeridos: ['Pelotas, cuerdas y aros', 'Silbato', 'Pista musical para ritmo'],
    semanaSugerida: {
      inicio: 'Activación de esquema corporal y juegos de simetría.',
      desarrollo: 'Estaciones de equilibrio/coordinación, secuencia rítmica y práctica progresiva de ejercicios de orden.',
      cierre: 'Presentación sincronizada de formaciones, giros y evoluciones.',
      evidencia: 'Observación directa de circuito y demostración de orden.',
      criterio: 'Mantiene postura, ritmo y alineación con control y respeto.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g6-edf-t2-02',
    codigo: 'EDF-6-T2-02',
    grado: 6,
    asignaturaId: 'edfisica',
    trimestre: 2,
    area: 'Bailes y Danzas Folklóricos',
    objetivo:
      'Ejecuta danzas tradicionales panameñas (cumbia, tamborito y punto) integrando ritmo, espacio, desplazamiento y conocimiento de su indumentaria y papel cultural.',
    competencias: ['Cultural y Artística', 'Social y Ciudadana'],
    dfa: [
      'Ejecuta secuencias coreográficas básicas de cumbia, tamborito y punto cuidando ritmo, espacio y desplazamiento.',
      'Asocia la indumentaria típica y características culturales regionales con el significado social de cada danza.',
    ],
    contenidos: {
      conceptual:
        'Danzas tradicionales panameñas: cumbia, tamborito y punto; Elementos de la danza (ritmo, espacio, tiempo y desplazamiento) e indumentaria típica; Características culturales regionales y papel social de la danza folklórica en la identidad nacional',
      procedimental:
        'Práctica de pasos básicos, desplazamientos y secuencias coreográficas de cumbia, tamborito y punto; Identificación y uso adecuado de vestimenta típica y observación analítica de muestras culturales; Participación en presentaciones folklóricas escolares',
      actitudinal:
        'Respeto y valoración por las tradiciones culturales y entusiasmo en la práctica grupal; Cooperación con compañeros y cuidado responsable de la vestimenta y materiales culturales',
    },
    indicadores: [
      'Ejecuta pasos básicos de cumbia, tamborito y punto con ritmo, precisión y buen uso del espacio.',
      'Identifica elementos de la indumentaria típica y características culturales de las regiones panameñas.',
      'Participa activamente en presentaciones folklóricas escolares valorando su aporte a la identidad nacional.',
    ],
    evaluacion: {
      diagnostica: ['Ronda breve reconociendo el compás de tamborito y cumbia mediante palmas.'],
      formativa: ['Ensayo grupal por desplazamientos y ronda de preguntas sobre indumentaria típica.'],
      sumativa: ['Exhibición escolar de danzas típicas con breve explicación de su origen cultural.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Valores y Derechos Humanos',
    ],
    recursosSugeridos: ['Audio de tamborito, cumbia y punto', 'Espacio despejado', 'Material visual de vestuario típico'],
    semanaSugerida: {
      inicio: 'Audición rítmica e identificación de regiones culturales panameñas.',
      desarrollo: 'Práctica progresiva de pasos básicos, formaciones y desplazamientos de cumbia, tamborito y punto.',
      cierre: 'Muestra coreográfica escolar valorando respeto y pertenencia.',
      evidencia: 'Ensayo evaluado y presentación cultural grupal.',
      criterio: 'Sincroniza pasos con la música y demuestra conocimiento básico del vestuario y la cultura.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-edf-t3-01',
    codigo: 'EDF-6-T3-01',
    grado: 6,
    asignaturaId: 'edfisica',
    trimestre: 3,
    area: 'Educación Deportiva',
    objetivo:
      'Aplica fundamentos técnicos intermedios, roles tácticos y reglamentación básica en deportes colectivos e individuales de la secuencia escolar de 6.º grado practicando juego limpio y liderazgo.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Social y Ciudadana', 'Socioemocional'],
    dfa: [
      'Ejecuta fundamentos técnicos y tácticos intermedios de 6.º grado en Fútbol, Baloncesto, Béisbol, Béisbol 5, Voleibol y Balonmano.',
      'Aplica destrezas y reglas de Ajedrez (FIDE/mate en 2), Atletismo (80–100 m, 10–20 min, salto triple, disco, Kids Athletics N2), Gimnasia (invertida/secuencias) y Natación.',
    ],
    contenidos: {
      conceptual:
        'Deportes colectivos de invasión: Fútbol (controles orientados, paredes, interceptación), Baloncesto (conducción contra defensa, tiro media distancia/entrada, marcaje/robo) y Balonmano (pique oposición leve, pases combinados, lanzamiento en salto, transición y 4v4); Deportes de bateo y red: Béisbol (bateo, lanzamiento, recepción y out sencillo/doble), Béisbol 5 (roles ofensivos y defensivos) y Voleibol (saque por abajo/lateral/tenis y recepción baja/alta); Deportes individuales y mesa: Ajedrez (reglas FIDE adaptadas y mate en 2), Atletismo (80–100 m partida baja, trote 10–20 min, salto triple, lanzamiento de disco y Kids Athletics N2), Gimnasia (invertida y secuencias de 3–4 destrezas) y Natación (libre/espalda continuo, pecho inicial y mariposa asistida)',
      procedimental:
        'Práctica de controles orientados, paredes, marcaje, tiro en entrada y transiciones 4v4 en fútbol, baloncesto y balonmano; Ejecución de bateo/recepción, roles en Béisbol 5 y saques/voleo en mini voleibol; Resolución de partidas con mate en 2, carreras de 80–100 m/resistencia/salto triple/disco, secuencias gimnásticas de 3–4 destrezas y estilos acuáticos según infraestructura escolar',
      actitudinal:
        'Respeto por las reglas, las decisiones arbitrales y el juego limpio; Cooperación, empatía y liderazgo en prácticas y torneos amistosos; Perseverancia, inclusión y valoración del deporte como hábito de autocuidado y salud integral',
    },
    indicadores: [
      'Ejecuta fundamentos técnicos y roles tácticos de 6.º grado en fútbol, baloncesto y balonmano aplicando reglas básicas.',
      'Participa en béisbol, béisbol 5 y mini voleibol ejecutando bateo, recepción, saques y roles ofensivos/defensivos.',
      'Aplica reglas y técnicas de 6.º grado en ajedrez (mate en 2), atletismo (80–100 m, trote, salto triple, disco), gimnasia (invertida y secuencias) o natación según disponibilidad.',
      'Demuestra juego limpio, liderazgo, inclusión y respeto por el calentamiento y la vuelta a la calma.',
    ],
    evaluacion: {
      diagnostica: ['Circuitos técnicos breves identificando nivel previo de dominio y reglas conocidas por disciplina.'],
      formativa: ['Juegos predeportivos reducidos (4v4, mini voleibol, minipartidas de ajedrez) y estaciones Kids Athletics N2.'],
      sumativa: ['Rúbrica de desempeño técnico-táctico y conducta de juego limpio en encuentros amistosos escolares.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Salud e Higiene',
      'Educación en Valores y Derechos Humanos',
    ],
    recursosSugeridos: ['Balones de fútbol, baloncesto, balonmano y voleibol', 'Implementos de béisbol/béisbol 5', 'Tableros de ajedrez, colchonetas y conos'],
    semanaSugerida: {
      inicio: 'Calentamiento específico y repaso de reglas básicas de la disciplina programada.',
      desarrollo: 'Estaciones progresivas de técnica individual y juego reducido táctico con énfasis en inclusión.',
      cierre: 'Vuelta a la calma y coevaluación de respeto, cooperación y juego limpio.',
      evidencia: 'Desempeño observado en circuitos y partidos reducidos.',
      criterio: 'Aplica los gestos técnicos de 6.º grado y promueve el juego limpio en equipo.',
      instrumento: 'Rúbrica analítica',
    },
  },

  // =========================================================================
  // TECNOLOGÍAS — 6.º GRADO (Actualización Curricular MEDUCA 2026)
  // =========================================================================
  {
    id: 'g6-tec-t1-01',
    codigo: 'TEC-6-T1-01',
    grado: 6,
    asignaturaId: 'tecnologia',
    trimestre: 1,
    area: 'Ciudadanía y Cultura Digital',
    objetivo:
      'Evalúa el estado del entorno tecnológico escolar, analiza beneficios y riesgos de la Inteligencia Artificial y aplica medidas de protección de datos, ciberseguridad, bienestar digital y gestión responsable del correo institucional.',
    competencias: ['Tratamiento de la Información y Competencia Digital', 'Social y Ciudadana', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Diagnostica equipos escolares y propone mejoras responsables, evaluando beneficios, riesgos, sesgos y dependencia de la IA.',
      'Protege datos personales, detecta phishing, regula su tiempo frente a pantallas y usa el correo institucional con netiqueta.',
    ],
    contenidos: {
      conceptual:
        'Diagnóstico del entorno tecnológico escolar: tipos, características, funcionamiento básico y estado operativo de equipos; Rol de la Inteligencia Artificial (IA) en dispositivos modernos: ejemplos de IA, beneficios y riesgos (dependencia, sesgos, uso inadecuado); Protección de datos personales y contraseñas: tipos de datos sensibles, valor de los datos personales, detección de intentos de robo de información (phishing); Introducción a la ciberseguridad y bienestar digital: concepto básico, amenazas comunes (virus, hackers), medidas preventivas, gestión crítica del tiempo frente a pantallas; Gestión responsable del correo institucional: función, normas de netiqueta, seguridad y organización de la bandeja de entrada',
      procedimental:
        'Observación y registro del estado operativo de los dispositivos tecnológicos escolares y elaboración de propuestas de ubicación y accesibilidad; Comparación de beneficios y riesgos de la IA proponiendo formas de uso seguro y ético; Reconocimiento de datos personales sensibles, creación y gestión de contraseñas seguras y detección de phishing y amenazas digitales; Registro y análisis crítico del tiempo de uso de dispositivos frente a pantallas; Redacción y envío de mensajes claros y respetuosos en el correo institucional organizando la bandeja de entrada',
      actitudinal:
        'Responsabilidad, cuidado y compromiso con la mejora del entorno tecnológico escolar; Actitud crítica frente al uso de la IA y respeto por la privacidad propia y ajena; Compromiso con la seguridad digital, autocontrol del tiempo de pantalla y ética en la comunicación',
    },
    indicadores: [
      'Analiza el estado de los dispositivos tecnológicos del aula y propone soluciones concretas para optimizar su uso, ubicación y accesibilidad.',
      'Explica ejemplos de uso de IA en la vida diaria, identifica sus beneficios y riesgos y propone maneras de usarla de forma segura y consciente.',
      'Identifica datos personales, contraseñas y amenazas digitales; aplica estrategias básicas de protección y reconoce intentos de robo de información.',
      'Registra y organiza su tiempo frente a pantallas, identificando hábitos que favorecen un balance entre la vida escolar, familiar y recreativa.',
      'Envía y recibe mensajes académicos respetando normas de netiqueta, mantiene la seguridad de su cuenta y organiza la bandeja de entrada de forma eficiente.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas sobre riesgos en internet, contraseñas débiles y ejemplos cotidianos de IA.'],
      formativa: [
        'Auditoría Tecnológica del Aula (Checklist e Informe de Propuestas).',
        'Simulacro de Examen Phishing y Juego de Roles "El Correo Perdido".',
      ],
      sumativa: [
        'Creación de un Decálogo para el uso consciente de la IA.',
        'Actividad interdisciplinar: informe formal (Español) sobre beneficios y riesgos de la IA y decálogo comunitario (Familia y Desarrollo).',
      ],
    },
    ejesTransversalesSugeridos: [
      'Educación en Tecnología e Innovación',
      'Educación en Valores y Derechos Humanos',
    ],
    recursosSugeridos: ['Checklist de auditoría escolar', 'Tarjetas de ejemplos de phishing', 'Correo institucional o simulador offline'],
    semanaSugerida: {
      inicio: 'Inspección guiada de equipos del aula y diálogo sobre datos sensibles y ejemplos cotidianos de IA.',
      desarrollo: 'Evaluación de casos de IA, taller de contraseñas/phishing, registro de tiempo en pantallas y práctica de netiqueta.',
      cierre: 'Presentación del decálogo de IA e informe de propuestas de mejora tecnológica escolar.',
      evidencia: 'Informe de auditoría, decálogo de IA y mensaje redactado con netiqueta.',
      criterio: 'Detecta amenazas digitales, evalúa críticamente la IA y aplica normas de comunicación ética.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-tec-t1-02',
    codigo: 'TEC-6-T1-02',
    grado: 6,
    asignaturaId: 'tecnologia',
    trimestre: 1,
    area: 'Herramientas Digitales Creativas',
    objetivo:
      'Diseña materiales digitales interactivos y documentos formales accesibles, empleando infografías interactivas, hojas de cálculo con fórmulas condicionales y dashboards, impresión 2D/3D, narrativa digital y citas en formato APA adaptado.',
    competencias: ['Tratamiento de la Información y Competencia Digital', 'Pensamiento Lógico-Matemático', 'Cultural y Artística'],
    dfa: [
      'Edita documentos formales accesibles (márgenes, encabezados, bibliografía automatizada), infografías interactivas y narrativas digitales.',
      'Aplica fórmulas condicionales para crear dashboards, prepara archivos de impresión 2D (DPI) y 3D (STL/OBJ) y gestiona metadatos y citas APA adaptado.',
    ],
    contenidos: {
      conceptual:
        'Diseño y producción con propósito: diseño gráfico interactivo y accesible, producción colaborativa; Procesador de texto: edición de textos formales (márgenes, encabezados, bibliografía automatizada), creación de documentos accesibles; Infografías educativas usando herramientas digitales: infografías interactivas, integración de datos en tiempo real; Requisitos para la impresión de documentos formales y 3D: márgenes y tipografía, resolución de alta calidad (DPI) para pósters y carteles, tipos de impresión 3D y prototipos (STL/OBJ); Hoja de cálculo: fórmulas y funciones condicionales para análisis de datos, creación de dashboards o paneles visuales; Narrativa digital: personaje, escenario, trama, mensaje; Gestión de la información digital: análisis de formatos y metadatos, citas formales (formato APA adaptado u otro)',
      procedimental:
        'Creación de materiales digitales interactivos y accesibles integrando audio, video y animaciones; Edición de documentos formales aplicando márgenes, encabezados, referencias bibliográficas automatizadas y compatibilidad en distintos formatos; Creación de infografías interactivas y animadas y construcción de narrativas digitales educativas; Preparación de archivos PDF e imágenes de alta resolución (DPI) y verificación de archivos 3D (STL/OBJ); Aplicación de fórmulas y funciones condicionales para el análisis de datos y diseño de dashboards; Examen de metadatos y aplicación de normas de citación formal (APA adaptado)',
      actitudinal:
        'Creatividad, inclusión y responsabilidad en la creación de contenidos digitales accesibles; Precisión crítica al interpretar datos visuales y compromiso con la sostenibilidad al imprimir; Honestidad intelectual y respeto por los derechos de autor y la propiedad intelectual',
    },
    indicadores: [
      'Crea materiales digitales interactivos y accesibles, integrando texto, imágenes, audio, video y animaciones con un propósito educativo o social.',
      'Edita textos formales aplicando márgenes, encabezados, bibliografía y estilos accesibles para diferentes audiencias.',
      'Valida y ajusta configuraciones de impresión de documentos formales (DPI) y preparación de archivos para prototipos 3D (STL/OBJ) con eficiencia.',
      'Aplica fórmulas, funciones condicionales y gráficos para organizar, analizar y mostrar datos de forma clara y visual en un dashboard.',
      'Selecciona, organiza y cita información digital aplicando criterios de relevancia, actualidad, veracidad y formato APA adaptado.',
    ],
    evaluacion: {
      diagnostica: ['Revisión comparativa entre un documento informal y un informe formal con encabezados, citas y gráficos.'],
      formativa: [
        'Ficha de Evaluación de Fuente Digital y Prueba Práctica de Citación Formal.',
        'Creación de un Folleto Digital Accesible y borrador de narrativa o infografía interactiva.',
      ],
      sumativa: [
        'Desarrollo de un dashboard de notas simuladas y producción de un Informe Formal Impreso con su prototipo.',
        'Proyecto interdisciplinar: informe con hoja de cálculo (fórmulas y condicionales), dashboard visual y citas formales.',
      ],
    },
    ejesTransversalesSugeridos: [
      'Educación en Tecnología e Innovación',
      'Educación Económica y Financiera',
    ],
    recursosSugeridos: ['Procesador de texto y hoja de cálculo', 'Plantilla de citas APA adaptado', 'Ejemplos de archivos DPI y 3D (STL/OBJ)'],
    semanaSugerida: {
      inicio: 'Análisis de accesibilidad y estructura formal en documentos e infografías reales.',
      desarrollo: 'Práctica de procesador formal, dashboard con condicionales, narrativa digital y preparación de impresión 2D/3D.',
      cierre: 'Exposición del dashboard e informe formal verificando fuentes, metadatos y citas APA adaptado.',
      evidencia: 'Informe formal accesible, folleto/infografía y hoja de cálculo con dashboard.',
      criterio: 'Aplica formato accesible, fórmulas condicionales correctas y citación ética.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-tec-t2-01',
    codigo: 'TEC-6-T2-01',
    grado: 6,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Pensamiento Computacional',
    objetivo:
      'Diseña, ejecuta y prueba algoritmos con pasos ordenados, patrones lógicos, estructuras anidadas y condiciones múltiples para construir prototipos, robots, videojuegos educativos o simulaciones con sensores físicos.',
    competencias: ['Tratamiento de la Información y Competencia Digital', 'Pensamiento Lógico-Matemático', 'Aprender a Aprender'],
    dfa: [
      'Optimiza algoritmos incorporando patrones lógicos, bucles, estructuras anidadas y condiciones múltiples.',
      'Construye y depura un prototipo, videojuego educativo o modelo con sensores físicos que responde a un problema real.',
    ],
    contenidos: {
      conceptual:
        'Pensamiento secuencial y diseño lógico: diseño de algoritmos con pasos ordenados; Patrones lógicos y estructuras anidadas: identificación de patrones, algoritmos con estructuras anidadas para resolver problemas complejos; Decisiones lógicas: condiciones múltiples en entornos programables, uso de estructuras condicionales; Modelos de solución y aplicación del pensamiento lógico: modelos computacionales y robóticos, diseño de prototipos, videojuegos educativos, proyectos con sensores físicos',
      procedimental:
        'Diseño de algoritmos con pasos ordenados para resolver problemas sencillos y ejecución/prueba paso a paso; Reconocimiento y aplicación de patrones lógicos, bucles y estructuras anidadas; Implementación, verificación y ajuste de condiciones múltiples en programas y simulaciones; Diseño y construcción de prototipos, robots o videojuegos educativos integrando sensores y modelos computacionales',
      actitudinal:
        'Precisión, orden y claridad en la planificación de algoritmos; Creatividad y perseverancia en el desarrollo de proyectos tecnológicos; Responsabilidad en la evaluación de resultados de decisiones lógicas',
    },
    indicadores: [
      'Elabora algoritmos con pasos ordenados y comprensibles, demostrando la relación causa–efecto de cada acción.',
      'Diseña algoritmos que incorporen patrones y estructuras anidadas, mostrando eficiencia en la resolución de problemas.',
      'Implementa condiciones múltiples y estructuras condicionales dentro de un algoritmo para controlar el flujo de acciones.',
      'Diseña y ejecuta proyectos (prototipos, videojuegos educativos o proyectos con sensores) usando pensamiento lógico y comprobando el resultado esperado.',
    ],
    evaluacion: {
      diagnostica: ['Actividad unplugged ordenando instrucciones y detectando repeticiones innecesarias en una tarea diaria.'],
      formativa: [
        'Exposición del algoritmo de tarea compleja (diagrama de bloques).',
        'Reto de refactorización (incorporación de bucles y estructuras anidadas) y diseño de videojuego de preguntas condicionales.',
      ],
      sumativa: [
        'Creación de un prototipo de solución social (con kits de robótica o simuladores).',
        'Proyecto interdisciplinar: diseño de algoritmo y simulación/prototipo con estructuras anidadas y exposición (Español).',
      ],
    },
    ejesTransversalesSugeridos: [
      'Educación en Tecnología e Innovación',
    ],
    recursosSugeridos: ['Fichas de diagramas de bloques (unplugged)', 'Entorno de programación por bloques', 'Kit de robótica o sensores opcional'],
    semanaSugerida: {
      inicio: 'Reto lógico sin computadora para identificar secuencias, patrones y decisiones.',
      desarrollo: 'Programación de bucles anidados y condiciones múltiples, seguida del diseño y depuración del prototipo.',
      cierre: 'Demostración funcional del proyecto explicando cómo se validaron las decisiones lógicas.',
      evidencia: 'Diagrama algorítmico y prototipo o videojuego funcional.',
      criterio: 'Utiliza estructuras anidadas y condiciones múltiples con lógica verificada.',
      instrumento: 'Rúbrica analítica',
    },
  },
  // --- FAMILIA Y DESARROLLO COMUNITARIO (5 áreas oficiales MEDUCA 2026) ---
  {
    id: 'g6-fdc-01',
    codigo: 'TEC-6-FDC-01',
    grado: 6,
    asignaturaId: 'tecnologia',
    trimestre: 1,
    area: 'Familia y Desarrollo Comunitario — Administración del Hogar',
    objetivo:
      'Aplica principios de organización, almacenamiento y reservas en el hogar, diseña iniciativas emprendedoras con técnicas básicas de venta y elabora presupuestos familiares vinculando comprobantes de pago.',
    competencias: ['Autonomía e Iniciativa Personal', 'Emprendimiento', 'Social y Ciudadana'],
    dfa: [
      'Organiza espacios de almacenamiento y reservas del hogar y formula iniciativas emprendedoras sencillas.',
      'Elabora presupuestos familiares identificando ingresos, egresos y comprobantes de pago.',
    ],
    contenidos: {
      conceptual:
        'Principios de organización del hogar: almacenamiento ordenado, control de reservas; Iniciativas emprendedoras: concepto, técnicas de venta, presentación del producto; Presupuesto familiar: ingresos y egresos, comprobantes de pago (recibos y facturas)',
      procedimental:
        'Organización de espacios de almacenamiento y reservas domésticas; Simulación de compraventa aplicando técnicas básicas de venta y presentación del producto; Elaboración de presupuesto familiar registrando ingresos, egresos y comprobantes de pago',
      actitudinal:
        'Valoración del orden, el ahorro y la previsión en el hogar; Responsabilidad, creatividad y transparencia al emprender y manejar comprobantes de pago',
    },
    indicadores: [
      'Aplica principios de organización, almacenamiento y reservas en situaciones del hogar o aula.',
      'Analiza técnicas de venta y presentación de productos en una iniciativa emprendedora sencilla.',
      'Elabora un presupuesto familiar vinculando ingresos, egresos y comprobantes de pago.',
    ],
    evaluacion: {
      diagnostica: ['Diálogo sobre cómo se organizan los gastos, recibos y almacenamiento en casa.'],
      formativa: ['Tabla de ingresos/egresos con comprobantes simulados y diseño de empaque para un producto escolar.'],
      sumativa: ['Proyecto de iniciativa emprendedora sencilla con presupuesto y comprobantes de pago.'],
    },
    ejesTransversalesSugeridos: ['Educación Económica y Financiera'],
    recursosSugeridos: ['Comprobantes y recibos simulados', 'Hojas de presupuesto', 'Materiales para presentación de producto'],
    semanaSugerida: {
      inicio: 'Observación de facturas y recibos cotidianos identificando sus datos principales.',
      desarrollo: 'Organización de presupuesto con comprobantes y simulación de compraventa de un producto sencillo.',
      cierre: 'Reflexión sobre el ahorro y la transparencia financiera en la familia.',
      evidencia: 'Presupuesto con comprobantes y ficha de iniciativa emprendedora.',
      criterio: 'Exactitud del registro financiero, creatividad y presentación del producto.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-fdc-02',
    codigo: 'TEC-6-FDC-02',
    grado: 6,
    asignaturaId: 'tecnologia',
    trimestre: 1,
    area: 'Familia y Desarrollo Comunitario — Alimentación y Nutrición',
    objetivo:
      'Explica la función de los micronutrientes en la prevención de enfermedades y aplica técnicas de cocción, conservación, presentación de alimentos y arreglo de la mesa informal.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Relaciona micronutrientes con la prevención de enfermedades y selecciona métodos adecuados de cocción y conservación.',
      'Aplica normas de presentación de alimentos, montaje de mesa informal y buenos modales.',
    ],
    contenidos: {
      conceptual:
        'Nutrición y salud: concepto, micronutrientes (vitaminas y minerales), prevención de enfermedades; Procesamiento y servicio de alimentos: métodos de cocción, técnicas de conservación, presentación de alimentos, arreglo de la mesa informal',
      procedimental:
        'Clasificación de alimentos ricos en micronutrientes y análisis de su papel preventivo; Comparación de métodos de cocción y conservación y práctica del montaje correcto de la mesa informal',
      actitudinal:
        'Interés por una alimentación saludable e higiene en el manejo de alimentos; Valoración de los buenos modales y la presentación en la mesa',
    },
    indicadores: [
      'Explica la función de los micronutrientes en la prevención de enfermedades con ejemplos cotidianos.',
      'Aplica criterios adecuados de cocción, conservación e higiene alimentaria.',
      'Monta una mesa informal respetando la ubicación de utensilios y buenos modales.',
    ],
    evaluacion: {
      diagnostica: ['Conversación sobre alimentos ricos en vitaminas/minerales y cómo se conservan en casa.'],
      formativa: ['Cuadro de métodos de cocción/conservación y práctica guiada de montaje de mesa informal.'],
      sumativa: ['Propuesta ilustrada de menú preventivo con presentación y demostración de arreglo de mesa.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Láminas de alimentos y micronutrientes', 'Utensilios para montaje de mesa informal'],
    semanaSugerida: {
      inicio: 'Observación de etiquetas nutricionales destacando vitaminas y minerales.',
      desarrollo: 'Comparación de cocción/conservación y montaje práctico de una mesa informal en equipo.',
      cierre: 'Puesta en común sobre higiene alimentaria y convivencia respetuosa en la mesa.',
      evidencia: 'Cuadro de micronutrientes/conservación y práctica de arreglo de mesa.',
      criterio: 'Dominio conceptual de micronutrientes y orden correcto de utensilios.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g6-fdc-03',
    codigo: 'TEC-6-FDC-03',
    grado: 6,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Familia y Desarrollo Comunitario — Desarrollo Humano',
    objetivo:
      'Analiza los prejuicios sociales, identifica características de relaciones nocivas y reconoce señales de alerta ante riesgos en la interacción digital para promover una convivencia digna y segura.',
    competencias: ['Social y Ciudadana', 'Tratamiento de la Información y Competencia Digital'],
    dfa: [
      'Reconoce prejuicios sociales, relaciones nocivas y señales de alerta ante riesgos digitales (ciberacoso y grooming).',
    ],
    contenidos: {
      conceptual:
        'Adolescencia y convivencia: prejuicios sociales y estereotipos, relaciones nocivas vs. saludables; Riesgos en la interacción digital: ciberacoso, juegos online, grooming, programa maligno y exposición de datos',
      procedimental:
        'Análisis de casos cotidianos para identificar prejuicios sociales y relaciones nocivas; Reconocimiento de señales de alerta ante riesgos en la interacción digital y rutas seguras de ayuda',
      actitudinal:
        'Rechazo a los prejuicios y la discriminación y promoción del respeto mutuo; Preocupación por relaciones saludables y autocuidado responsable en entornos digitales',
    },
    indicadores: [
      'Identifica prejuicios sociales y propone acciones para promover una convivencia inclusiva y respetuosa.',
      'Distingue señales de relaciones nocivas frente a relaciones saludables.',
      'Reconoce señales de alerta ante riesgos en la interacción digital y explica cómo actuar y pedir ayuda.',
    ],
    evaluacion: {
      diagnostica: ['Diálogo guiado sobre situaciones de convivencia escolar y riesgos en redes o juegos en línea.'],
      formativa: ['Análisis de casos en equipo diferenciando relaciones saludables vs. nocivas.'],
      sumativa: ['Afiche o campaña escolar de prevención de prejuicios y riesgos en la interacción digital.'],
    },
    ejesTransversalesSugeridos: ['Salud Mental y Bienestar Socioemocional', 'Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Tarjetas de casos cotidianos', 'Cartulina o herramienta digital para afiche'],
    semanaSugerida: {
      inicio: 'Lluvia de ideas sobre qué hace respetuosa y segura una amistad presencial o digital.',
      desarrollo: 'Análisis de casos de prejuicios/riesgos digitales y elaboración de afiches preventivos.',
      cierre: 'Socialización de rutas seguras de apoyo con adultos de confianza.',
      evidencia: 'Ficha de análisis de casos y afiche de prevención digital.',
      criterio: 'Identificación acertada de señales de alerta y propuestas respetuosas.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-fdc-04',
    codigo: 'TEC-6-FDC-04',
    grado: 6,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Familia y Desarrollo Comunitario — Vivienda y Ambiente',
    objetivo:
      'Define el concepto de vivienda sustentable y aplica la metodología de las 5R (rechazar, reducir, reutilizar, reparar y reciclar) para promover un ambiente doméstico saludable y ecológico.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Social y Ciudadana'],
    dfa: [
      'Clasifica residuos domésticos y propone acciones bajo las 5R para una vivienda sustentable.',
    ],
    contenidos: {
      conceptual:
        'Ambiente saludable y vivienda sustentable: ahorro energético y de agua, iluminación y ventilación natural; Las 5R en la vivienda: rechazar, reducir, reutilizar, reparar y reciclar',
      procedimental:
        'Evaluación de prácticas sostenibles en el hogar (ahorro de agua, energía y manejo de residuos); Clasificación de residuos domésticos bajo las 5R y diseño de maqueta o estación de vivienda sustentable',
      actitudinal:
        'Compromiso ecológico con la conservación de recursos en la vivienda; Disposición para reducir desechos y promover hábitos sustentables en la familia',
    },
    indicadores: [
      'Define vivienda sustentable e identifica prácticas de ahorro de agua y energía en el hogar.',
      'Clasifica residuos del hogar o escuela aplicando correctamente la metodología de las 5R.',
    ],
    evaluacion: {
      diagnostica: ['Diagnóstico rápido: ¿Qué residuos generamos diariamente en casa y en el aula?'],
      formativa: ['Tabla de clasificación aplicando rechazar, reducir, reutilizar, reparar y reciclar.'],
      sumativa: ['Maqueta o estación 5R de una vivienda sustentable con propuestas concretas de ahorro.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Materiales reciclables', 'Cartulina', 'Guía visual de las 5R'],
    semanaSugerida: {
      inicio: 'Diálogo sobre cuánta agua, energía y desechos podemos reducir desde casa.',
      desarrollo: 'Clasificación bajo las 5R y diseño de maqueta o plan de vivienda sustentable.',
      cierre: 'Compromiso familiar aplicando al menos tres acciones de las 5R.',
      evidencia: 'Tabla 5R y maqueta o propuesta de vivienda sustentable.',
      criterio: 'Aplicación correcta de las 5R y viabilidad de propuestas sustentables.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-fdc-05',
    codigo: 'TEC-6-FDC-05',
    grado: 6,
    asignaturaId: 'tecnologia',
    trimestre: 3,
    area: 'Familia y Desarrollo Comunitario — Vestuario y Textiles',
    objetivo:
      'Diferencia las fibras textiles (naturales, artificiales y sintéticas) y reconoce las partes, funciones y normas de seguridad de la máquina de coser en la elaboración de proyectos sencillos.',
    competencias: ['Autonomía e Iniciativa Personal', 'Emprendimiento'],
    dfa: [
      'Clasifica fibras textiles según su origen (naturales, artificiales y sintéticas) leyendo etiquetas.',
      'Identifica las partes y funciones básicas de la máquina de coser y normas de uso seguro.',
    ],
    contenidos: {
      conceptual:
        'Las fibras textiles: fibras naturales, artificiales y sintéticas, propiedades y cuidado según etiqueta; La máquina de coser: partes principales, funciones básicas, seguridad y elaboración sencilla',
      procedimental:
        'Clasificación de fibras textiles a partir de muestras y etiquetas de prendas; Identificación de partes y funciones básicas de la máquina de coser y diseño/confección de una pieza sencilla con retazos',
      actitudinal:
        'Valoración del cuidado adecuado y prolongación de la vida útil de las prendas; Precisión, orden y respeto por las normas de seguridad al trabajar con textiles y costura',
    },
    indicadores: [
      'Diferencia fibras naturales, artificiales y sintéticas leyendo etiquetas y examinando muestras.',
      'Identifica las partes y funciones básicas de la máquina de coser y aplica normas de seguridad.',
      'Elabora una pieza textil sencilla reutilizando retazos con orden y buena presentación.',
    ],
    evaluacion: {
      diagnostica: ['Revisión de etiquetas de prendas escolares identificando de qué material están hechas.'],
      formativa: ['Muestrario clasificado de fibras naturales, artificiales y sintéticas y esquema rotulado de máquina de coser.'],
      sumativa: ['Mantel individual o accesorio sencillo elaborado con retazos aplicando medidas de seguridad.'],
    },
    ejesTransversalesSugeridos: ['Autonomía e Iniciativa Personal', 'Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Retazos textiles y etiquetas', 'Lámina o equipo didáctico de máquina de coser', 'Hilo y aguja segura'],
    semanaSugerida: {
      inicio: 'Inspección de etiquetas textiles identificando algodón, poliéster y mezclas.',
      desarrollo: 'Armado del muestrario de fibras, rotulación de partes de la máquina de coser y práctica con retazos.',
      cierre: 'Exhibición de piezas textiles elaboradas y recomendaciones de cuidado por tipo de fibra.',
      evidencia: 'Muestrario textil, esquema de máquina de coser y proyecto con retazos.',
      criterio: 'Clasificación exacta de fibras, reconocimiento de partes y seguridad.',
      instrumento: 'Rúbrica analítica',
    },
  },
  // --- AGRICULTURA (4 áreas oficiales MEDUCA 2026) ---
  {
    id: 'g6-agr-01',
    codigo: 'TEC-6-AGR-01',
    grado: 6,
    asignaturaId: 'tecnologia',
    trimestre: 1,
    area: 'Agricultura — Jardín y Especies Vegetales',
    objetivo:
      'Planifica jardines exteriores e interiores considerando área, suelo, tipo de planta y horas de luz, y aplica manejo integral orgánico de plagas y enfermedades.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Emprendimiento'],
    dfa: [
      'Diseña jardines según área, suelo y luz, aplicando control orgánico integral de plagas y enfermedades.',
    ],
    contenidos: {
      conceptual:
        'Planificación del jardín: diseño, área, tipo de planta, tipos de suelo, horas luz, materiales; Ubicación del jardín: exterior e interior; Manejo integral del jardín: plagas, enfermedades, control orgánico preventivo',
      procedimental:
        'Selección de plantas y elaboración de plano según área, suelo y luz disponible; Organización y diferenciación de jardines exteriores e interiores; Aplicación de propuestas de manejo integral orgánico contra plagas y enfermedades',
      actitudinal:
        'Responsabilidad ambiental en la elección de plantas y uso de insumos orgánicos; Disposición para el cuidado y trabajo colaborativo en áreas verdes',
    },
    indicadores: [
      'Planifica jardines exteriores o interiores considerando diseño, área, tipo de suelo y horas de luz.',
      'Diferencia requerimientos de ubicación de jardines exteriores e interiores.',
      'Propone soluciones de manejo integral orgánico para prevenir plagas y enfermedades.',
    ],
    evaluacion: {
      diagnostica: ['Recorrido del área verde escolar identificando luz solar, sombra y tipo de suelo.'],
      formativa: ['Borrador de diseño de jardín con lista de plantas y materiales según ubicación exterior/interior.'],
      sumativa: ['Plano final del jardín escolar/familiar con plan orgánico de prevención de plagas y enfermedades.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Cinta métrica', 'Cuaderno de diseño', 'Guía de control orgánico de plagas'],
    semanaSugerida: {
      inicio: 'Diagnóstico de luz solar, espacio y suelo en el patio o corredor escolar.',
      desarrollo: 'Diseño de plano del jardín (exterior/interior) y ficha de control orgánico integral.',
      cierre: 'Socialización de propuestas de diseño verde para el plantel.',
      evidencia: 'Plano del jardín y plan de manejo orgánico.',
      criterio: 'Coherencia entre planta, suelo y luz, y pertinencia del control orgánico.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-agr-02',
    codigo: 'TEC-6-AGR-02',
    grado: 6,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Agricultura — Tecnología Práctica y Funcional',
    objetivo:
      'Distingue herramientas manuales, el motocultor, el tractor y sus equipos de tiro (arado, rastra, surcador y sembradora), valorando su función y mantenimiento preventivo.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Distingue herramientas manuales, motocultor, tractor y equipos de tiro (arado, rastra, surcador y sembradora) y reconoce la importancia de su mantenimiento.',
    ],
    contenidos: {
      conceptual:
        'Maquinaria y herramientas agrícolas: herramientas manuales (machete, hacha, azadón, piqueta, rastrillo, azada, pala, coa) y motocultor; Maquinaria agrícola y mantenimiento: concepto, tractor (marca/tamaño), equipo de tiro (arado, rastra, surcador, sembradora), mantenimiento preventivo',
      procedimental:
        'Clasificación de herramientas manuales según función y comparación con maquinaria liviana (motocultor); Identificación de funciones del tractor y equipos de tiro y elaboración de recomendaciones de mantenimiento preventivo y seguridad',
      actitudinal:
        'Respeto estricto de las normas de seguridad en actividades agrícolas; Valoración del mantenimiento preventivo para prolongar la vida útil de herramientas y equipos',
    },
    indicadores: [
      'Clasifica herramientas manuales agrícolas y describe el papel del motocultor en la preparación del terreno.',
      'Identifica características básicas del tractor y funciones de los equipos de tiro (arado, rastra, surcador y sembradora).',
      'Propone acciones básicas de seguridad y mantenimiento preventivo para herramientas y maquinaria agrícola.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas: ¿Qué diferencia hay entre preparar un huerto pequeño a mano y un campo grande con maquinaria?'],
      formativa: ['Infografía comparativa de herramientas manuales, motocultor y tractor con equipos de tiro.'],
      sumativa: ['Ficha técnica ilustrada de un equipo de tiro con recomendaciones de seguridad y mantenimiento preventivo.'],
    },
    ejesTransversalesSugeridos: ['Educación en Tecnología e Innovación', 'Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Láminas y esquemas de tractor, motocultor y equipos de tiro', 'Herramientas seguras de huerto'],
    semanaSugerida: {
      inicio: 'Comparación visual entre labor manual y mecanizada en la agricultura panameña.',
      desarrollo: 'Armado de fichas de herramientas manuales, tractor y equipos de tiro (arado, rastra, surcador, sembradora).',
      cierre: 'Puesta en común sobre mantenimiento preventivo y seguridad.',
      evidencia: 'Infografía y ficha técnica de maquinaria y mantenimiento.',
      criterio: 'Distinción exacta de funciones y medidas claras de mantenimiento preventivo.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g6-agr-03',
    codigo: 'TEC-6-AGR-03',
    grado: 6,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Agricultura — Alimentos para Consumo Humano',
    objetivo:
      'Organiza el destino escolar y familiar de la producción agrícola y analiza el uso de tecnologías sostenibles (hidroponía, invernaderos, fertirriego y SIG) para fortalecer la seguridad alimentaria.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Tratamiento de la Información y Competencia Digital', 'Emprendimiento'],
    dfa: [
      'Clasifica el destino escolar y familiar de la producción agrícola.',
      'Compara tecnologías agrícolas sostenibles: hidroponía, invernaderos, fertirriego y SIG.',
    ],
    contenidos: {
      conceptual:
        'Producción de alimentos: destino escolar y familiar, seguridad alimentaria; Uso de tecnologías en la producción agrícola: hidroponía, invernaderos, fertirriego, Sistemas de Información Geográfica (SIG)',
      procedimental:
        'Organización y planificación del destino escolar y familiar de cultivos básicos; Investigación y comparación de ventajas de hidroponía, invernaderos, fertirriego y uso básico de mapas SIG en la agricultura',
      actitudinal:
        'Conciencia sobre la seguridad alimentaria escolar y familiar; Interés por la innovación tecnológica sostenible aplicada al campo',
    },
    indicadores: [
      'Clasifica el destino escolar y familiar de la producción agrícola explicando su aporte nutricional y económico.',
      'Compara el funcionamiento y ventajas de la hidroponía, invernaderos, fertirriego y mapas SIG.',
    ],
    evaluacion: {
      diagnostica: ['Conversación: ¿Cómo se pueden cultivar alimentos cuando hay poco espacio o sequía?'],
      formativa: ['Cuadro comparativo de hidroponía, invernadero, fertirriego y SIG.'],
      sumativa: ['Propuesta en feria verde: menú saludable del huerto y presentación de una tecnología agrícola sostenible.'],
    },
    ejesTransversalesSugeridos: ['Educación en Tecnología e Innovación', 'Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Esquemas de hidroponía, invernadero, fertirriego y mapas SIG', 'Cartulina o presentador digital'],
    semanaSugerida: {
      inicio: 'Observación de imágenes de cultivos hidropónicos, invernaderos y riego eficiente.',
      desarrollo: 'Comparación de las cuatro tecnologías (hidroponía, invernaderos, fertirriego y SIG) y destino escolar/familiar.',
      cierre: 'Presentación de la alternativa tecnológica más viable para la comunidad.',
      evidencia: 'Cuadro comparativo y propuesta de menú/cultivo sostenible.',
      criterio: 'Comprensión técnica básica de las tecnologías y vínculo con seguridad alimentaria.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-agr-04',
    codigo: 'TEC-6-AGR-04',
    grado: 6,
    asignaturaId: 'tecnologia',
    trimestre: 3,
    area: 'Agricultura — Ambiente y Agricultura Sostenible',
    objetivo:
      'Aplica técnicas de agricultura orgánica y agroforestería (diversificación, asociación, rotación y sistemas agroforestales) e identifica las propiedades físicas, químicas y el pH del suelo.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Social y Ciudadana'],
    dfa: [
      'Aplica técnicas orgánicas (diversificación, asociación, rotación y agroforestería).',
      'Reconoce propiedades físicas (textura y estructura), químicas (elementos mayores/menores) y pH del suelo.',
    ],
    contenidos: {
      conceptual:
        'Agricultura agro sostenible y técnicas orgánicas: diversificación, asociación, rotación de cultivos; Agroforestería: sistema silvo pastoril, agro silvo pastoril, agro pastoral y huerto casero; Propiedades del suelo: física (textura y estructura), química (elementos mayores y menores), pH (acidez y alcalinidad)',
      procedimental:
        'Construcción de esquemas o modelos de rotación, asociación, diversificación y agroforestería; Observación y prácticas sencillas para identificar textura, estructura y acidez/alcalinidad (pH) en muestras de suelo',
      actitudinal:
        'Valoración del suelo como recurso vivo esencial para la agricultura sostenible; Compromiso con prácticas orgánicas que conservan la biodiversidad y evitan la degradación del suelo',
    },
    indicadores: [
      'Explica y aplica técnicas orgánicas de diversificación, asociación, rotación de cultivos y agroforestería.',
      'Diferencia sistemas agroforestales (silvo pastoril, agro silvo pastoril, agro pastoral y huerto casero).',
      'Identifica propiedades físicas (textura y estructura), químicas (elementos mayores/menores) y pH del suelo en muestras o esquemas.',
    ],
    evaluacion: {
      diagnostica: ['Observación comparativa de dos muestras de suelo (arenoso vs. arcilloso o franco).'],
      formativa: ['Esquema de rotación/asociación de cultivos y clasificación de sistemas agroforestales.'],
      sumativa: ['Informe sencillo de textura, estructura y pH del suelo con recomendaciones de manejo orgánico.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Muestras de suelo', 'Tiras de pH opcionales o indicadores visuales', 'Esquemas de agroforestería'],
    semanaSugerida: {
      inicio: 'Práctica táctil observando textura y estructura de muestras de suelo escolar.',
      desarrollo: 'Esquema de rotación/asociación/agroforestería y análisis de propiedades químicas y escala de pH.',
      cierre: 'Recomendaciones grupales para conservar y mejorar orgánicamente el suelo de la escuela.',
      evidencia: 'Modelo/esquema agroforestal e informe de propiedades y pH del suelo.',
      criterio: 'Precisión en técnicas orgánicas, agroforestería y propiedades/pH del suelo.',
      instrumento: 'Rúbrica analítica',
    },
  },
  {
    id: 'g6-tec-t3-02',
    codigo: 'TEC-6-T3-02',
    grado: 6,
    asignaturaId: 'tecnologia',
    trimestre: 3,
    area: 'Artes Industriales',
    objetivo:
      'Ejecuta un proyecto técnico escolar completo (planos a escala, presupuesto de materiales reutilizados o livianos, ensamblaje preciso y control de calidad) con miras a Premedia.',
    competencias: ['Autonomía e Iniciativa Personal', 'Emprendimiento', 'Pensamiento Lógico-Matemático'],
    dfa: [
      'Elabora planos a escala con vistas básicas y presupuesto de materiales antes de fabricar un producto utilitario funcional.',
      'Ensambla, da acabado y verifica control de calidad aplicando seguridad preventiva y cultura de reparación.',
    ],
    contenidos: {
      conceptual:
        'Vistas y escala en planos técnicos escolares; Presupuesto, planificación y fabricación de productos utilitarios; Uniones resistentes, acabado y control de calidad; Cultura de reparación y economía circular',
      procedimental:
        'Trazado de vistas y escala en una carpeta técnica de proyecto; Elaboración de presupuesto con materiales reutilizados o livianos; Construcción y ensamblaje de una maqueta o producto utilitario funcional (organizador modular, maqueta energética o dispositivo mecánico escolar); Verificación de uniones, acabado y control de calidad bajo normas de seguridad',
      actitudinal:
        'Rigor artesanal e industrial en cada etapa del proyecto; Seguridad preventiva en el manejo de herramientas; Orgullo por el trabajo bien terminado y compromiso con la cultura de reparación',
    },
    indicadores: [
      'Elabora vistas y escala básica junto con un presupuesto realista dentro de su carpeta técnica.',
      'Aplica procesos de corte y ensamblaje con uniones resistentes respetando normas de seguridad.',
      'Ejecuta control de calidad y acabado final valorando la reparación y la economía circular.',
    ],
    evaluacion: {
      diagnostica: ['Revisión de objetos cotidianos del aula analizando sus piezas, uniones y posibilidad de reparación.'],
      formativa: ['Borrador de planos con medidas a escala, lista de presupuesto y prueba preliminar de uniones.'],
      sumativa: ['Feria técnica con carpeta de proyecto y producto utilitario o maqueta funcional evaluado con rúbrica de calidad.'],
    },
    ejesTransversalesSugeridos: [
      'Educación Económica y Financiera',
      'Educación Ambiental y Desarrollo Sostenible',
    ],
    recursosSugeridos: ['Regla y escuadras', 'Cartón grueso, madera balsa o material reutilizable', 'Pegamento y herramientas escolares seguras'],
    semanaSugerida: {
      inicio: 'Definición de la necesidad escolar y boceto con medidas del prototipo.',
      desarrollo: 'Planos a escala, presupuesto, corte, ensamblaje con uniones resistentes y acabado.',
      cierre: 'Control de calidad final y exposición del proyecto técnico.',
      evidencia: 'Carpeta técnica (planos + presupuesto) y prototipo utilitario funcional.',
      criterio: 'Cumple medidas, firmeza de ensamblaje, acabado y normas de seguridad.',
      instrumento: 'Rúbrica analítica',
    },
  },
];
