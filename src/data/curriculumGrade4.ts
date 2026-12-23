import { ObjetivoCurricular } from '../types/meduca';

export const CURRICULUM_GRADE_4: ObjetivoCurricular[] = [
  // =========================================================================
  // ESPAÑOL — 4.º GRADO (Actualización Curricular MEDUCA 2026, pp. 56–95)
  // =========================================================================
  {
    id: 'g4-esp-t1-01',
    codigo: 'ESP-4-T1-01',
    grado: 4,
    asignaturaId: 'espanol',
    trimestre: 1,
    area: 'Comunicación Oral y Escrita',
    objetivo:
      'Emplea los elementos del proceso comunicativo (incluido el ruido como barrera), analiza textos de comunicación mixta (anuncios, afiches, folletos, cómicas y caligramas) y aplica técnicas orales para mejorar la calidad de sus interacciones.',
    competencias: ['Comunicativa', 'Social y Ciudadana'],
    dfa: [
      'Identifica los ocho elementos del esquema comunicativo (emisor, mensaje, receptor, canal, código, contexto, retroalimentación y ruido).',
      'Interpreta y produce textos mixtos como anuncios, afiches, folletos, cómicas y caligramas.',
    ],
    contenidos: {
      conceptual:
        'La comunicación (emisor, mensaje, receptor, canal, código, contexto, retroalimentación y ruido). Textos con comunicación mixta: anuncios, afiches, folletos, cómicas y caligramas. La descripción (físicas, internas, lugar y momento). Técnicas orales: discusión, mesa redonda, discurso y entrevista.',
      procedimental:
        'Análisis de barreras (ruido) en diálogos; clasificación y producción de textos mixtos; redacción descriptiva; participación en discusiones, mesas redondas, discursos y entrevistas escolares.',
      actitudinal:
        'Respeto por las opiniones compartidas, empatía al comunicarse y creatividad al combinar imagen y palabra.',
    },
    indicadores: [
      'Explica cómo el ruido altera el mensaje y propone soluciones para una comunicación clara.',
      'Clasifica y produce anuncios, afiches, folletos, cómicas o caligramas con propósito claro.',
      'Participa en mesas redondas, discusiones o entrevistas respetando turnos y lenguaje adecuado.',
    ],
    evaluacion: {
      diagnostica: ['Dinámica "Teléfono sin cables" para identificar cómo el ruido distorsiona un mensaje.'],
      formativa: ['Estaciones "Explorando textos mixtos" con afiches, folletos, cómicas y caligramas.'],
      sumativa: ['Producción de un afiche o caligrama y participación en una mesa redonda escolar.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Población y Convivencia Pacífica',
      'Educación en Valores y Derechos Humanos',
    ],
    recursosSugeridos: ['Folletos y afiches reales', 'Ejemplos de caligramas', 'Guía de entrevista'],
    semanaSugerida: {
      inicio: 'Juego "Teléfono sin cables" analizando emisor, receptor, canal y ruido.',
      desarrollo: 'Rotación por estaciones de textos mixtos y diseño en parejas de un caligrama o folleto.',
      cierre: 'Mesa redonda breve explicando las soluciones para evitar barreras comunicativas.',
      evidencia: 'Texto mixto (afiche, folleto o caligrama) y ficha del esquema comunicativo.',
      criterio: 'Identifica todos los elementos comunicativos y combina imagen y texto con coherencia.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g4-esp-t1-02',
    codigo: 'ESP-4-T1-02',
    grado: 4,
    asignaturaId: 'espanol',
    trimestre: 1,
    area: 'Comunicación Oral y Escrita',
    objetivo:
      'Aplica normas de mayúsculas, signos de puntuación (coma, punto y coma, paréntesis y raya), clasificación silábica y reglas de acentuación (prosódico, ortográfico y diacrítico; agudas, graves, esdrújulas y sobresdrújulas) en sus escritos.',
    competencias: ['Comunicativa', 'Aprender a Aprender'],
    dfa: [
      'Aplica correctamente el acento prosódico, ortográfico y diacrítico y clasifica agudas, graves, esdrújulas y sobresdrújulas.',
      'Emplea coma, punto y coma, paréntesis y raya en párrafos y diálogos breves.',
    ],
    contenidos: {
      conceptual:
        'Mayúsculas (nombres, lugares, accidentes geográficos y saludo de carta). Signos de puntuación: coma, punto y coma, paréntesis y raya. Sílaba: monosílaba, bisílaba, trisílaba y polisílaba. Acento prosódico, ortográfico y diacrítico; agudas, graves, esdrújulas y sobresdrújulas.',
      procedimental:
        'Clasificación silábica y de acentuación con recurso SEGA; diferenciación de tilde diacrítica por contexto; aplicación de signos de puntuación y mayúsculas en párrafos propios.',
      actitudinal:
        'Dedicación y precisión al revisar la ortografía y valoración de los signos de puntuación para la comprensión.',
    },
    indicadores: [
      'Aplica mayúsculas en nombres propios, lugares, accidentes geográficos y saludo de carta.',
      'Diferencia acento prosódico, ortográfico y diacrítico y clasifica agudas, graves, esdrújulas y sobresdrújulas.',
      'Usa adecuadamente coma, punto y coma, paréntesis y raya en párrafos y diálogos.',
    ],
    evaluacion: {
      diagnostica: ['Competencia breve "Rapidez silábica" con vocablos del entorno.'],
      formativa: ['Bingo ortográfico y clasificación de palabras en cajas SEGA (sobresdrújula, esdrújula, grave, aguda).'],
      sumativa: ['Redacción de un párrafo descriptivo aplicando reglas de acentuación, mayúsculas y signos.'],
    },
    ejesTransversalesSugeridos: ['Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Material reciclable para recurso SEGA', 'Bingo ortográfico', 'Fichas de tilde diacrítica'],
    semanaSugerida: {
      inicio: 'Lectura en voz alta exagerando las pausas de coma, punto y coma, paréntesis y raya.',
      desarrollo: 'Práctica con tarjetas de tilde diacrítica (tú/tu, él/el, sí/si) y clasificación SEGA.',
      cierre: 'Autocorrección en parejas de un párrafo corto aplicando todas las reglas vistas.',
      evidencia: 'Cuadro SEGA completado y párrafo corregido.',
      criterio: 'Aplica sin errores mayores mayúsculas, puntuación, sílabas y tipos de acento.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g4-esp-t2-01',
    codigo: 'ESP-4-T2-01',
    grado: 4,
    asignaturaId: 'espanol',
    trimestre: 2,
    area: 'Estructura de la Lengua',
    objetivo:
      'Reconoce la función gramatical del sustantivo, artículo, adjetivo, pronombre, formas no personales del verbo (infinitivo, participio y gerundio), conectores textuales y partes de la oración (sujeto/núcleo y predicado/núcleo).',
    competencias: ['Comunicativa', 'Pensamiento Lógico-Matemático'],
    dfa: [
      'Identifica y usa formas no personales del verbo y conectores textuales (aditivos, causativos, organizativos y adversativos).',
      'Reconoce el sujeto y su núcleo, y el predicado y su núcleo en oraciones simples.',
    ],
    contenidos: {
      conceptual:
        'Sustantivo (individuales/colectivos, género/número). Artículo (definidos/indefinidos, al/del). Adjetivo (calificativos, demostrativos, posesivos). Pronombre (personales, indefinidos, interrogativos). Formas no personales del verbo (infinitivo, participio, gerundio). Conectores textuales (aditivos, causativos, organizativos, adversativos). Partes de la oración: sujeto/núcleo y predicado/núcleo.',
      procedimental:
        'Clasificación gramatical en cuadros y esquemas; sustitución de conectores manteniendo el sentido; subrayado de sujeto, predicado y sus núcleos.',
      actitudinal:
        'Rigurosidad y seguridad al emplear la estructura de la lengua para escribir con coherencia y cohesión.',
    },
    indicadores: [
      'Clasifica sustantivos, artículos, adjetivos y pronombres en oraciones y textos breves.',
      'Diferencia infinitivo, participio y gerundio y emplea conectores aditivos, causativos, organizativos y adversativos.',
      'Señala con precisión el sujeto, el predicado y sus respectivos núcleos.',
    ],
    evaluacion: {
      diagnostica: ['Subrayado exploratorio de artículos contractos (al/del) y sustantivos en una fábula.'],
      formativa: ['Taller de reemplazo de conectores en un párrafo escolar (pero / sin embargo; además / también).'],
      sumativa: ['Análisis gramatical y redacción de un texto breve usando formas no personales y conectores.'],
    },
    ejesTransversalesSugeridos: ['Inclusión y Atención a la Diversidad'],
    recursosSugeridos: ['Tarjetas de conectores textuales', 'Mapas conceptuales', 'Textos no literarios'],
    semanaSugerida: {
      inicio: 'Juego "Armando paquetes" clasificando pronombres, adjetivos y formas verbales no personales.',
      desarrollo: 'Construcción de un párrafo usando conectores aditivos, causativos y adversativos; análisis de núcleos.',
      cierre: 'Intercambio de tarjetas informativas sobre sujeto, predicado y conectores.',
      evidencia: 'Texto cohesionado con conectores y análisis de núcleos oracionales.',
      criterio: 'Reconoce y emplea correctamente categorías gramaticales, formas no personales y conectores.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g4-esp-t2-02',
    codigo: 'ESP-4-T2-02',
    grado: 4,
    asignaturaId: 'espanol',
    trimestre: 2,
    area: 'Comprensión Lectora',
    objetivo:
      'Interpreta textos literarios y no literarios (incluyendo argumentativos y normativos) en los niveles literal, inferencial y crítico, apoyándose en paratextos, fuentes bibliográficas/testimoniales, obras de referencia y organizadores gráficos.',
    competencias: ['Comunicativa', 'Aprender a Aprender', 'Tratamiento de la Información y Competencia Digital'],
    dfa: [
      'Distingue textos literarios y no literarios, así como la estructura de textos argumentativos y normativos.',
      'Elabora infografías y mapas conceptuales integrando información de fuentes bibliográficas y testimoniales.',
    ],
    contenidos: {
      conceptual:
        'Lectura comprensiva (literal, inferencial y crítico). Paratextos (tipografías, tamaño/color, títulos/subtítulos, índice, dibujos/fotos). Textos literarios y no literarios. Ideas principales y secundarias. Organizadores gráficos: infografía y mapa conceptual. Fuentes bibliográficas y testimoniales. Obras de referencia: enciclopedia y diccionario. Tipología textual: argumentativos y normativos.',
      procedimental:
        'Aplicación de estrategias en los tres niveles de lectura; contraste entre una fuente bibliográfica y una testimonial; elaboración de infografías y portafolio de textos argumentativos y normativos.',
      actitudinal:
        'Espíritu crítico ante los textos leídos y manejo ético y respetuoso de las fuentes consultadas.',
    },
    indicadores: [
      'Responde preguntas literales, inferenciales y críticas con sustento textual.',
      'Identifica idea principal e ideas secundarias y las sintetiza en una infografía o mapa conceptual.',
      'Diferencia fuentes bibliográficas y testimoniales y reconoce textos argumentativos y normativos.',
    ],
    evaluacion: {
      diagnostica: ['Dinámica "La pelota preguntona" con preguntas de comprensión literal, inferencial y crítica.'],
      formativa: ['Concurso "Rapidicc" de búsqueda en el diccionario y contraste de paratextos.'],
      sumativa: ['Infografía o mapa conceptual basado en una fuente bibliográfica y una testimonial + portafolio normativo/argumentativo.'],
    },
    ejesTransversalesSugeridos: [
      'Inteligencia Artificial y Ciudadanía Digital',
      'Educación Ambiental y Desarrollo Sostenible',
    ],
    recursosSugeridos: ['Diccionarios y enciclopedias', 'Reglamentos escolares', 'Plantillas de infografía'],
    semanaSugerida: {
      inicio: 'Exploración de títulos, tipografías e índice para distinguir un texto normativo de un cuento.',
      desarrollo: 'Lectura analítica subrayando idea principal (rojo) y secundarias (amarillo), y diseño de mapa conceptual.',
      cierre: 'Exposición breve de un ejemplo argumentativo y uno normativo del entorno escolar.',
      evidencia: 'Infografía o mapa conceptual y mini portafolio de tipologías.',
      criterio: 'Diferencia correctamente niveles de lectura, fuentes y tipología textual.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g4-esp-t3-01',
    codigo: 'ESP-4-T3-01',
    grado: 4,
    asignaturaId: 'espanol',
    trimestre: 3,
    area: 'Comunicación Oral y Escrita',
    objetivo:
      'Redacta párrafos coherentes, cartas (personales, sociales y comerciales) y textos publicitarios, y enriquece su léxico mediante la polisemia, familias de palabras (raíz, prefijos y sufijos) y el lenguaje figurado.',
    competencias: ['Comunicativa', 'Emprendimiento', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Diferencia cartas personales, sociales y comerciales y analiza los elementos del texto publicitario.',
      'Usa polisemia, familias de palabras y lenguaje figurado para ampliar su vocabulario.',
    ],
    contenidos: {
      conceptual:
        'El párrafo (idea principal y secundarias). La carta: personal, social y comercial (lugar/fecha, saludo, cuerpo, despedida y firma). Textos publicitarios (nombre, imagen, descripción, marca y eslogan). Enriquecimiento léxico: polisemia, familia de palabras (raíz, prefijos y sufijos) y lenguaje figurado.',
      procedimental:
        'Redacción de cartas según destinatario; diseño de un anuncio con sus cinco elementos; creación del "árbol de las palabras" con raíz, prefijos y sufijos; transformación de lenguaje directo a figurado.',
      actitudinal:
        'Creatividad, cuidado en la presentación formal de las cartas y actitud crítica ante mensajes publicitarios.',
    },
    indicadores: [
      'Redacta cartas personales, sociales o comerciales con todas sus partes.',
      'Diseña un texto publicitario integrando nombre, imagen, descripción, marca y eslogan.',
      'Identifica significados polisémicos, raíz/prefijos/sufijos y expresiones en lenguaje figurado.',
    ],
    evaluacion: {
      diagnostica: ['Juego "Llegó el correo" y análisis espontáneo de anuncios locales conocidos.'],
      formativa: ['Crucigrama de palabras polisémicas y "árbol de las palabras" en equipos.'],
      sumativa: ['Anuncio publicitario completo y carta formal/personal depositada en el buzón del aula.'],
    },
    ejesTransversalesSugeridos: ['Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Anuncios impresos', 'Sobres y papel de carta', 'Cartulina para el árbol léxico'],
    semanaSugerida: {
      inicio: 'Observación de etiquetas y anuncios para identificar marca, descripción y eslogan.',
      desarrollo: 'Redacción de una carta con sus cinco partes y creación de oraciones con polisemia y lenguaje figurado.',
      cierre: 'Exhibición de anuncios creados y lectura voluntaria de cartas.',
      evidencia: 'Carta completa y anuncio publicitario con los 5 elementos.',
      criterio: 'Estructura correcta, vocabulario enriquecido y mensaje persuasivo respetuoso.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g4-esp-t3-02',
    codigo: 'ESP-4-T3-02',
    grado: 4,
    asignaturaId: 'espanol',
    trimestre: 3,
    area: 'Apreciación y Creación Literaria',
    objetivo:
      'Aprecia, analiza y crea textos lúdicos (trabalenguas), narrativos (cuento, fábula y leyenda con narrador omnisciente y protagonista), poéticos (símil y metáfora) y dramáticos (guion teatral y puesta en escena).',
    competencias: ['Comunicativa', 'Cultural y Artística', 'Socioemocional'],
    dfa: [
      'Reconoce estructura, elementos y tipo de narrador en cuentos, fábulas y leyendas.',
      'Identifica símil y metáfora en poemas y participa en la puesta en escena de un guion teatral.',
    ],
    contenidos: {
      conceptual:
        'Textos lúdicos: trabalenguas. Textos narrativos: inicio, nudo y desenlace; personajes, acciones, espacio, tiempo; narrador omnisciente y protagonista. El cuento, la fábula (moraleja) y la leyenda. La poesía (autor, tema, lenguaje, verso, estrofa y rima). Figuras literarias: símil y metáfora. Textos dramáticos: personajes, diálogos, acotaciones; introducción, nudo y desenlace; guion teatral y puesta en escena (actores, vestuario y escenario).',
      procedimental:
        'Recopilación de trabalenguas y leyendas locales; análisis de narrador y figuras literarias; escritura y montaje escénico de un guion teatral breve.',
      actitudinal:
        'Valoración de la tradición oral panameña y creatividad colaborativa en producciones literarias y teatrales.',
    },
    indicadores: [
      'Identifica narrador omnisciente y protagonista en cuentos, fábulas y leyendas.',
      'Reconoce y crea símiles y metáforas sencillas dentro de poemas.',
      'Distingue personajes, diálogos y acotaciones en un guion teatral y participa en su puesta en escena.',
    ],
    evaluacion: {
      diagnostica: ['Lectura oral divertida de trabalenguas para ejercitar ritmo y dicción.'],
      formativa: ['Resaltado con colores de personajes, diálogos y acotaciones en un guion modelo.'],
      sumativa: ['Antología de leyenda/poema con símil y metáfora + representación de obra teatral breve.'],
    },
    ejesTransversalesSugeridos: [
      'Cultura Nacional y Folklore Panameño',
      'Salud Mental y Bienestar Socioemocional',
    ],
    recursosSugeridos: ['Leyendas panameñas', 'Antología poética infantil', 'Vestuario sencillo escolar'],
    semanaSugerida: {
      inicio: 'Lectura de una leyenda panameña e identificación de inicio, nudo, desenlace y narrador.',
      desarrollo: 'Taller de símil y metáfora y preparación de un guion teatral con acotaciones.',
      cierre: 'Puesta en escena breve cuidando actuación, vestuario y escenario.',
      evidencia: 'Guion teatral breve y puesta en escena grupal.',
      criterio: 'Integra correctamente elementos narrativos, poéticos y dramáticos.',
      instrumento: 'Rúbrica',
    },
  },

  // =========================================================================
  // RELIGIÓN, MORAL Y VALORES — 4.º GRADO (Actualización 2026, pp. 102–116)
  // =========================================================================
  {
    id: 'g4-rel-t1-01',
    codigo: 'REL-4-T1-01',
    grado: 4,
    asignaturaId: 'religion',
    trimestre: 1,
    area: 'Persona',
    objetivo:
      'Reconoce que Dios lo ama y acompaña, practica el respeto, la verdad y la ayuda mutua, y analiza sus cualidades, emociones y talentos mediante un FODA o portafolio reflexivo para orientar su propósito de vida.',
    competencias: ['Socioemocional', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Integra la oración y los valores de respeto, honestidad y solidaridad en su vida diaria.',
      'Elabora un FODA personal o portafolio reflexivo reconociendo cualidades, emociones y talentos.',
    ],
    contenidos: {
      conceptual:
        'Dios me ama y me acompaña (Padre, Jesús amigo y oración). Aprendo a vivir con los demás (respeto, obediencia, verdad y ayuda). Soy valioso y único (cualidades, emociones, talentos, FODA/portafolio y propósito de vida).',
      procedimental:
        'Registro en diario de gratitud y buenas acciones; dramatización de situaciones de respeto y verdad; elaboración de un FODA personal o portafolio reflexivo.',
      actitudinal: 'Confianza en Dios, autoestima saludable, honestidad y valoración de sus talentos.',
    },
    indicadores: [
      'Describe situaciones cotidianas en las que experimenta la amistad de Jesús y la oración.',
      'Practica el respeto, la verdad y la ayuda a sus compañeros en conflictos cotidianos.',
      'Identifica cualidades, emociones, talentos y metas en su FODA o portafolio personal.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas "Dios me cuida" y exploración de talentos propios.'],
      formativa: ['Diario de gratitud y dramatización sobre la importancia de decir la verdad.'],
      sumativa: ['FODA personal o portafolio reflexivo ilustrando su propósito de vida.'],
    },
    ejesTransversalesSugeridos: [
      'Salud Mental y Bienestar Socioemocional',
      'Educación en Valores y Derechos Humanos',
    ],
    recursosSugeridos: ['Plantilla FODA infantil', 'Cuaderno o portafolio', 'Relatos evangélicos'],
    semanaSugerida: {
      inicio: 'Oración guiada y dinámica "La cadena de la ayuda".',
      desarrollo: 'Construcción individual del FODA escolar (fortalezas, oportunidades, debilidades y retos).',
      cierre: 'Puesta en común voluntaria de una cualidad y una meta personal.',
      evidencia: 'FODA personal / portafolio reflexivo.',
      criterio: 'Reconoce emociones, valores y talentos con actitud positiva y realista.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g4-rel-t2-01',
    codigo: 'REL-4-T2-01',
    grado: 4,
    asignaturaId: 'religion',
    trimestre: 2,
    area: 'Familia, Comunidad, Escuela e Iglesia',
    objetivo:
      'Valora la familia como regalo de Dios, implementa la escucha activa y los acuerdos de convivencia, y participa en acciones solidarias que promueven el bien común en la comunidad y la Iglesia.',
    competencias: ['Social y Ciudadana', 'Socioemocional'],
    dfa: [
      'Aplica la escucha activa y el respeto en acuerdos de convivencia escolar y familiar.',
      'Identifica cómo la comunidad y la Iglesia trabajan unidas por el bien común y la solidaridad.',
    ],
    contenidos: {
      conceptual:
        'La familia es un regalo de Dios (Jesús vivió en familia). Aprendo a convivir con amor (escucha activa y valores). Dios está presente en mi comunidad (bien común, solidaridad e Iglesia).',
      procedimental:
        'Cuadro de acciones de amor y cuidado familiar; juego de roles de escucha activa; elaboración de un mural de acciones comunitarias solidarias.',
      actitudinal: 'Empatía, aprecio por su familia y disposición para servir a la comunidad.',
    },
    indicadores: [
      'Compara la vida de Jesús en familia con sus propias experiencias de cuidado y respeto.',
      'Demuestra escucha activa, respeto y ayuda en trabajos colaborativos.',
      'Propone una acción concreta de solidaridad para su escuela, comunidad o parroquia.',
    ],
    evaluacion: {
      diagnostica: ['Secuencia breve de tres momentos de amor y cuidado en la familia.'],
      formativa: ['Juego de roles aplicando escucha activa y palabras amables.'],
      sumativa: ['Mural o cartel grupal sobre bien común y solidaridad en la comunidad e Iglesia.'],
    },
    ejesTransversalesSugeridos: ['Educación en Población y Convivencia Pacífica'],
    recursosSugeridos: ['Cartulinas', 'Recortes comunitarios', 'Guía de acuerdos de convivencia'],
    semanaSugerida: {
      inicio: 'Reflexión guiada sobre cómo vivía Jesús con María y José.',
      desarrollo: 'Práctica de escucha activa en parejas y diseño del mural de solidaridad comunitaria.',
      cierre: 'Compromiso de ejecutar una acción concreta de amor durante la semana.',
      evidencia: 'Mural de solidaridad y compromiso escrito.',
      criterio: 'Relaciona valores cristianos con la convivencia pacífica y el bien común.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g4-rel-t3-01',
    codigo: 'REL-4-T3-01',
    grado: 4,
    asignaturaId: 'religion',
    trimestre: 3,
    area: 'Naturaleza - Dios',
    objetivo:
      'Evalúa los efectos del pecado ecológico (contaminación, deforestación y mal uso de los recursos) sobre la creación y las personas más pobres, y propone acciones de reciclaje, reforestación y justicia ambiental.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Social y Ciudadana', 'Socioemocional'],
    dfa: [
      'Explica qué es el pecado ecológico y cómo afecta a la creación y a los más vulnerables.',
      'Participa en campañas de reciclaje, ahorro de agua/energía y reforestación.',
    ],
    contenidos: {
      conceptual:
        'Dios nos confía el cuidado de la casa común (reciclaje, reforestación, cuidado animal, ahorro de agua y energía). El pecado ecológico daña la creación (contaminación, deforestación e impacto en los pobres). Mis emociones y actitudes hacia la creación (empatía y justicia ambiental).',
      procedimental:
        'Análisis de casos de contaminación y deforestación; elaboración de un diario de emociones ante la naturaleza dañada; diseño de mapa de acciones ambientales.',
      actitudinal: 'Empatía, responsabilidad compartida y compromiso con la justicia ambiental.',
    },
    indicadores: [
      'Identifica acciones cotidianas de reciclaje, ahorro de agua/energía y reforestación.',
      'Explica las consecuencias de la contaminación y deforestación en las personas más pobres.',
      'Propone acciones responsables que promueven la empatía y la justicia ecológica.',
    ],
    evaluacion: {
      diagnostica: ['Observación de imágenes contrastando un entorno cuidado y uno contaminado.'],
      formativa: ['Análisis grupal de una noticia sobre daño ambiental y su impacto comunitario.'],
      sumativa: ['Infografía o mapa de acciones de justicia ambiental y cuidado de la casa común.'],
    },
    ejesTransversalesSugeridos: [
      'Educación Ambiental y Desarrollo Sostenible',
      'Educación en Valores y Derechos Humanos',
    ],
    recursosSugeridos: ['Fragmentos adaptados de Laudato Si’', 'Noticias locales', 'Material de reciclaje'],
    semanaSugerida: {
      inicio: 'Diario rápido de emociones al observar dos imágenes de la naturaleza.',
      desarrollo: 'Estudio de casos sobre pecado ecológico y creación del mapa de soluciones escolares.',
      cierre: 'Acción práctica de reciclaje o siembra de una planta en el plantel.',
      evidencia: 'Infografía y mapa de acciones de justicia ambiental.',
      criterio: 'Analiza causa–efecto del daño ambiental y propone soluciones realistas.',
      instrumento: 'Rúbrica',
    },
  },

  // =========================================================================
  // CIENCIAS SOCIALES — 4.º GRADO (Actualización 2026 — PROVINCIA Y COMARCA, pp. 117–140)
  // =========================================================================
  {
    id: 'g4-soc-t1-01',
    codigo: 'SOC-4-T1-01',
    grado: 4,
    asignaturaId: 'sociales',
    trimestre: 1,
    area: 'Naturaleza y Sociedad en el Espacio',
    objetivo:
      'Analiza el espacio geográfico, el paisaje natural y cultural, la estructura del gobierno de la provincia y comarca, y aplica normas ante emergencias naturales (incluida la Ley 38 del 2 de diciembre de 2014).',
    competencias: ['Social y Ciudadana', 'Conocimiento e Interacción con el Mundo Físico'],
    dfa: [
      'Ubica límites, división política, paisaje natural y cultural de su provincia o comarca.',
      'Aplica medidas de seguridad ante sismo, tsunami, huracán, tromba marina y mar de fondo (Ley 38 de 2014).',
    ],
    contenidos: {
      conceptual:
        'Espacio geográfico de la provincia y comarca (forma, superficie, ubicación, límites y división política). Paisaje natural (hidrografía, relieve, accidentes costeros, clima intertropical, fauna/flora) y cultural (puentes, edificios, corredores). Estructura del gobierno de la provincia/comarca (autoridades e instituciones estatales y privadas). Normas ante emergencias: sismo, tsunami, maremoto, terremoto, huracanes, ciclones, trombas marinas, mar de fondo y Ley 38 del 2 de dic. de 2014.',
      procedimental:
        'Localización en el mapa de Panamá de ríos, relieve y límites de la provincia o comarca; elaboración de organigrama institucional; simulacro escolar de prevención.',
      actitudinal:
        'Respeto por las autoridades e instituciones y responsabilidad ante situaciones de desastre.',
    },
    indicadores: [
      'Explica características geográficas, límites y paisaje natural/cultural de su provincia o comarca.',
      'Describe funciones de las autoridades e instituciones estatales y privadas locales.',
      'Aplica normas de seguridad y prevención ante desastres contemplados en la Ley 38 de 2014.',
    ],
    evaluacion: {
      diagnostica: ['Localización oral de nuestra provincia o comarca en el mapa de Panamá.'],
      formativa: ['Registro semanal de clima (temperatura, lluvia, viento) y juego de mesa de emergencias.'],
      sumativa: ['Síntesis geográfica ilustrada, organigrama de gobierno y guía de emergencia (Ley 38).'],
    },
    ejesTransversalesSugeridos: [
      'Educación Vial y Prevención de Riesgos',
      'Educación Ambiental y Desarrollo Sostenible',
    ],
    recursosSugeridos: ['Mapa político y físico de Panamá', 'Material reciclable para maqueta de relieve', 'Dado para juego de emergencias'],
    semanaSugerida: {
      inicio: 'Exploración del mapa de Panamá ubicando nuestra provincia o comarca y puntos cardinales.',
      desarrollo: 'Identificación de ríos, relieve, autoridades e instituciones; diseño de guía de seguridad ante sismos y ciclones.',
      cierre: 'Simulacro guiado y partida breve del juego de tablero sobre prevención de riesgos.',
      evidencia: 'Mapa rotulado y organigrama de la provincia o comarca.',
      criterio: 'Precisión geográfica, claridad institucional y dominio de medidas de emergencia.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g4-soc-t2-01',
    codigo: 'SOC-4-T2-01',
    grado: 4,
    asignaturaId: 'sociales',
    trimestre: 2,
    area: 'Interacción del Ser Humano con el Ambiente Natural y Social',
    objetivo:
      'Comprende la diversidad pluriétnica, la población y migraciones, la conservación de los recursos naturales, los cinco sectores de la economía (cooperativismo y emprendimiento), el transporte y Canal de Panamá, y la circulación vial.',
    competencias: ['Social y Ciudadana', 'Emprendimiento', 'Conocimiento e Interacción con el Mundo Físico'],
    dfa: [
      'Clasifica actividades económicas de su provincia o comarca en los cinco sectores de la economía.',
      'Explica los beneficios y ampliación del Canal de Panamá y cumple las normas viales del peatón.',
    ],
    contenidos: {
      conceptual:
        'Diversidad pluriétnica y multicultural (pueblos originarios, afrodescendientes y mestizos). Población (sexo/edad, emigración e inmigración). Relaciones sociales, culturales, económicas y deportivas. Recursos naturales (renovables/no renovables, deforestación, contaminación y conservación). Cinco sectores de la economía: primario, secundario, terciario, cuaternario y quinario; cooperativismo y emprendimiento. Medios de transporte, vías y Canal de Panamá (beneficios y ampliación). Circulación vial: peatón, señales horizontales/verticales, semáforo y tableros informativos/sonoros.',
      procedimental:
        'Caracterización de grupos étnicos y movimientos migratorios; clasificación de actividades en los 5 sectores económicos; diseño de una cooperativa escolar; explicación de señales de tránsito.',
      actitudinal:
        'Empatía hacia la diversidad cultural, conciencia ambiental y responsabilidad como peatón.',
    },
    indicadores: [
      'Describe aportes de pueblos originarios, afrodescendientes y mestizos en su provincia o comarca.',
      'Reconoce y clasifica actividades en los cinco sectores económicos (primario a quinario).',
      'Explica beneficios del Canal de Panamá y normas de prevención vial para el peatón.',
    ],
    evaluacion: {
      diagnostica: ['Conversación: ¿Qué grupos culturales viven en nuestra provincia y por qué se mudan las familias?'],
      formativa: ['Juego de tarjetas clasificando oficios en los cinco sectores económicos.'],
      sumativa: ['Mural de los 5 sectores de la economía y foro breve sobre beneficios del Canal de Panamá.'],
    },
    ejesTransversalesSugeridos: [
      'Inclusión y Atención a la Diversidad',
      'Educación Ambiental y Desarrollo Sostenible',
      'Educación Vial y Prevención de Riesgos',
    ],
    recursosSugeridos: ['Mapa de provincias y comarcas', 'Tarjetas de sectores económicos', 'Cartulinas de señales viales'],
    semanaSugerida: {
      inicio: 'Festival breve de ideas sobre la riqueza multicultural de Panamá.',
      desarrollo: 'Organizador gráfico de los 5 sectores económicos y análisis de la ampliación del Canal.',
      cierre: 'Presentación de afiches sobre deberes del peatón y señales horizontales/verticales.',
      evidencia: 'Organizador gráfico de los 5 sectores y afiche vial.',
      criterio: 'Clasifica correctamente los sectores y argumenta sobre sostenibilidad y seguridad vial.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g4-soc-t3-01',
    codigo: 'SOC-4-T3-01',
    grado: 4,
    asignaturaId: 'sociales',
    trimestre: 3,
    area: 'Acontecimientos Cívicos, Ciudadanos e Históricos de los Pueblos',
    objetivo:
      'Relaciona la reseña histórica de su provincia o comarca, los deberes y derechos humanos, los acontecimientos importantes de Panamá (incluido el 20 de diciembre de 1989) y los elementos representativos con la identidad nacional.',
    competencias: ['Social y Ciudadana', 'Cultural y Artística'],
    dfa: [
      'Relata hechos relevantes del origen de su provincia o comarca y las efemérides nacionales (1519, 1914, 1964, noviembre y 20 de diciembre de 1989).',
      'Describe el significado de los Símbolos Patrios y los elementos representativos de la nación.',
    ],
    contenidos: {
      conceptual:
        'Reseña histórica de la provincia o comarca (origen, fundación, personajes destacados y folclore). Deberes y derechos humanos (niñez, civismo y urbanidad). Acontecimientos importantes: 15 de agosto de 1519, 15 de agosto de 1914, 9 de enero de 1964, 3, 5, 10 y 28 de noviembre, Día de los Símbolos Patrios (Bandera, Himno y Escudo) y 20 de diciembre de 1989. Elementos representativos: Flor del Espíritu Santo, moneda, vestuario típico y águila arpía.',
      procedimental:
        'Investigación de personajes locales; elaboración de cómic sobre derechos y deberes; confección de tríptico de Símbolos Patrios y afiche de elementos representativos.',
      actitudinal:
        'Orgullo e identidad nacional, respeto por la memoria histórica y práctica de normas de civismo.',
    },
    indicadores: [
      'Explica datos históricos clave y personajes destacados de su provincia o comarca.',
      'Relata la importancia de las fechas patrias incluyendo el 20 de diciembre de 1989.',
      'Distingue Símbolos Patrios y elementos representativos (Flor del Espíritu Santo, moneda, vestuario típico y águila arpía).',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas sobre Símbolos Patrios y elementos representativos de Panamá.'],
      formativa: ['Cómic grupal ilustrando derechos y deberes de los niños.'],
      sumativa: ['Tríptico histórico-cívico de la provincia/comarca, efemérides y elementos representativos.'],
    },
    ejesTransversalesSugeridos: [
      'Cultura Nacional y Folklore Panameño',
      'Educación en Valores y Derechos Humanos',
    ],
    recursosSugeridos: ['Fuentes históricas locales', 'Láminas de Símbolos Patrios', 'Material para tríptico'],
    semanaSugerida: {
      inicio: 'Lectura breve sobre la fundación de la provincia o comarca.',
      desarrollo: 'Construcción de una línea de tiempo con 1519, 1914, noviembre, 1964 y 20 de diciembre de 1989.',
      cierre: 'Exposición del afiche de elementos representativos y reflexión cívica.',
      evidencia: 'Tríptico de efemérides y Símbolos Patrios.',
      criterio: 'Exactitud histórica, respeto cívico y claridad visual.',
      instrumento: 'Rúbrica',
    },
  },

  // =========================================================================
  // EXPRESIONES ARTÍSTICAS — 4.º GRADO (Actualización 2026, pp. 141–159)
  // =========================================================================
  {
    id: 'g4-art-t1-01',
    codigo: 'ART-4-T1-01',
    grado: 4,
    asignaturaId: 'artistica',
    trimestre: 1,
    area: 'Creatividad y Artes Visuales',
    objetivo:
      'Crea composiciones visuales aplicando líneas curvas, rectas y mixtas, gamas cálidas y frías, degradados, proporción y volumen, y elabora un collage inspirado en el cubismo (referente: Picasso).',
    competencias: ['Cultural y Artística', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Aplica teoría del color (primarios, secundarios, cálidos, fríos y degradado) y proporción.',
      'Realiza un collage cubista fragmentando formas desde distintas perspectivas.',
    ],
    contenidos: {
      conceptual:
        'Dibujo libre y sugerido: líneas curvas, rectas y mixtas; colores primarios/secundarios, cálidos/fríos y degradado. Proporción, observación, tono y volumen; pintura. Actividades manuales: collage (referente: cubismo, Pablo Picasso).',
      procedimental:
        'Mezcla de colores y degradados; representación de escenas cuidando proporción cerca/lejos; creación de un collage cubista con papeles, telas y recortes.',
      actitudinal:
        'Aprecio por la creatividad propia y ajena y reconocimiento del cubismo como aporte artístico.',
    },
    indicadores: [
      'Aplica líneas variadas y gamas cálidas o frías para transmitir emociones.',
      'Mantiene proporciones generales en dibujos de paisajes o figura humana.',
      'Elabora un collage cubista fragmentando figuras desde varias perspectivas.',
    ],
    evaluacion: {
      diagnostica: ['Clasificación de imágenes según gama cálida o fría.'],
      formativa: ['Práctica de degradado y esquema básico de proporciones humanas.'],
      sumativa: ['Collage cubista original inspirado en Picasso y explicación de su propuesta.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Papeles reciclables y revistas', 'Témperas o lápices de color', 'Obras de referencia cubistas'],
    semanaSugerida: {
      inicio: 'Apreciación visual de una obra cubista identificando perspectivas fragmentadas.',
      desarrollo: 'Selección de recortes y armado del collage combinando dibujo y gamas cálidas/frías.',
      cierre: 'Galería del aula presentando el título y sensación de cada collage.',
      evidencia: 'Collage cubista finalizado.',
      criterio: 'Aplica fragmentación de planos, proporción y armonía cromática.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g4-art-t2-01',
    codigo: 'ART-4-T2-01',
    grado: 4,
    asignaturaId: 'artistica',
    trimestre: 2,
    area: 'Lenguaje Corporal en la Danza y Expresión Teatral',
    objetivo:
      'Ejecuta pasos básicos y coreografías sencillas de bailes folclóricos (cumbia y tamborito) y dramatiza escenas de valores o problemáticas locales aplicando respiración, dicción y proyección vocal.',
    competencias: ['Cultural y Artística', 'Socioemocional'],
    dfa: [
      'Ejecuta pasos básicos de cumbia y tamborito y describe su vestuario regional.',
      'Aplica respiración, dicción y proyección vocal en dramatizaciones grupales.',
    ],
    contenidos: {
      conceptual:
        'Coreografía: desplazamientos, pasos básicos y baile folclórico (cumbia y tamborito). Actuación y expresión corporal: diálogo simple, respiración, dicción, proyección vocal y dramatización de valores o problemáticas locales.',
      procedimental:
        'Combinación de pasos en secuencias coreográficas; ejercicios de inhalación, relajación y proyección vocal; montaje de juego dramático grupal.',
      actitudinal:
        'Entusiasmo en actividades escénicas, respeto por la tradición folclórica y colaboración grupal.',
    },
    indicadores: [
      'Ejecuta desplazamientos y pasos básicos de cumbia o tamborito con coordinación y ritmo.',
      'Distingue vestuario típico de gala y de faena regional.',
      'Coordina respiración, dicción y gestos al dramatizar una escena breve.',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio sobre bailes típicos y vestuario observado en la provincia.'],
      formativa: ['Ejercicios de relajación, respiración y secuencia rítmica por parejas.'],
      sumativa: ['Presentación de una coreografía folclórica corta o dramatización de un valor local.'],
    },
    ejesTransversalesSugeridos: [
      'Cultura Nacional y Folklore Panameño',
      'Educación en Población y Convivencia Pacífica',
    ],
    recursosSugeridos: ['Música de cumbia y tamborito', 'Guiones cortos', 'Portafolio visual'],
    semanaSugerida: {
      inicio: 'Calentamiento corporal con ejercicios de respiración y proyección vocal.',
      desarrollo: 'Práctica de pasos de tamborito/cumbia y ensayo de una escena de valores locales.',
      cierre: 'Muestra artística en el aula con coevaluación respetuosa.',
      evidencia: 'Coreografía corta o dramatización grupal.',
      criterio: 'Control rítmico, dicción clara y trabajo colaborativo.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g4-art-t3-01',
    codigo: 'ART-4-T3-01',
    grado: 4,
    asignaturaId: 'artistica',
    trimestre: 3,
    area: 'Lenguaje Musical',
    objetivo:
      'Reconoce elementos del lenguaje musical (redonda, blanca, negra, silencios, escala, pentagrama y clave de sol), valora la música folclórica panameña e inicia la ejecución de la flauta dulce (Si, La y Sol).',
    competencias: ['Cultural y Artística', 'Pensamiento Lógico-Matemático'],
    dfa: [
      'Ubica notas, clave de sol, redonda (4), blanca (2), negra (1) y sus silencios en el pentagrama.',
      'Ejecuta melodías básicas en la flauta dulce con la mano izquierda (Si, La y Sol).',
    ],
    contenidos: {
      conceptual:
        'Elementos del lenguaje musical: redonda (4), blanca (2), negra (1), silencios, escala musical, pentagrama y clave de sol. Expresión vocal y canto (órganos de fonación, rondas, cantos patrióticos y villancicos). Expresión instrumental: cuerpo, caja, pujador, repicador, mejorana y churuca. Apreciación musical: tamborera, tamborito, cumbia y mejorana. La flauta dulce: partes, cuidado, digitación Si–La–Sol (mano izquierda) y ritmo básico.',
      procedimental:
        'Solfeo básico y lectura de figuras en el pentagrama; discriminación de instrumentos folclóricos; práctica de respiración, soplo controlado y digitación Si–La–Sol en flauta dulce.',
      actitudinal:
        'Cuidado de la flauta dulce, aprecio por el patrimonio musical panameño y constancia en el ensayo grupal.',
    },
    indicadores: [
      'Grafica redonda, blanca, negra y silencios con su valor temporal en el pentagrama.',
      'Diferencia instrumentos (caja, pujador, repicador, mejorana y churuca) y géneros folclóricos.',
      'Produce sonidos afinados en flauta dulce con las posiciones Si, La y Sol.',
    ],
    evaluacion: {
      diagnostica: ['Identificación visual y auditiva de instrumentos típicos panameños.'],
      formativa: ['Álbum de figuras musicales y práctica de postura y soplo suave en flauta dulce.'],
      sumativa: ['Interpretación individual o grupal de una melodía sencilla con Si, La y Sol.'],
    },
    ejesTransversalesSugeridos: ['Cultura Nacional y Folklore Panameño'],
    recursosSugeridos: ['Flauta dulce escolar', 'Pentagrama impreso', 'Audios folclóricos'],
    semanaSugerida: {
      inicio: 'Repaso del pentagrama, clave de sol y valores de redonda, blanca y negra.',
      desarrollo: 'Práctica de digitación Si, La y Sol con respiración controlada y soplo suave.',
      cierre: 'Interpretación colectiva de una melodía corta y canción patriótica o villancico.',
      evidencia: 'Interpretación en flauta dulce y álbum de figuras musicales.',
      criterio: 'Postura, digitación correcta, afinación y respeto al pulso.',
      instrumento: 'Escala estimativa',
    },
  },

  // =========================================================================
  // MATEMÁTICA — 4.º GRADO (Actualización 2026, pp. 160–216)
  // =========================================================================
  {
    id: 'g4-mat-t1-01',
    codigo: 'MAT-4-T1-01',
    grado: 4,
    asignaturaId: 'matematica',
    trimestre: 1,
    area: 'Aritmética',
    objetivo:
      'Interpreta y compara números naturales hasta 1 000 000, y resuelve adiciones (con propiedades), sustracciones, multiplicaciones, divisiones exactas e inexactas y operaciones combinadas en contextos reales.',
    competencias: ['Pensamiento Lógico-Matemático', 'Aprender a Aprender'],
    dfa: [
      'Lee, escribe, descompone y ordena números naturales hasta 1 000 000 usando >, < e =.',
      'Resuelve operaciones básicas y combinadas aplicando propiedades y verificando resultados.',
    ],
    contenidos: {
      conceptual:
        'Números naturales hasta 1 000 000 (secuencias, valor posicional y relaciones >, <, =). Adición (propiedades conmutativa, asociativa y elemento neutro). Sustracción. Multiplicación (< 1 000 000). División exacta e inexacta (dividendo, divisor, cociente y residuo). Operaciones combinadas.',
      procedimental:
        'Representación en la semirrecta numérica; composición y descomposición; resolución de problemas contextualizados con las cuatro operaciones y jerarquía en operaciones combinadas.',
      actitudinal:
        'Rigor al comprobar resultados, perseverancia y valoración del error como oportunidad de aprendizaje.',
    },
    indicadores: [
      'Representa y compara números naturales hasta 1 000 000 en formatos textual, simbólico y gráfico.',
      'Aplica propiedades de la adición y algoritmos de sustracción, multiplicación y división.',
      'Resuelve operaciones combinadas respetando el orden operativo.',
    ],
    evaluacion: {
      diagnostica: ['Juego "El número gigante" formando cantidades con tarjetas posicionales.'],
      formativa: ['Simulación de tienda para aplicar propiedades de la suma, resta y multiplicación.'],
      sumativa: ['Taller evaluativo de números hasta 1 000 000, división y operaciones combinadas.'],
    },
    ejesTransversalesSugeridos: ['Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Tarjetas de valor posicional hasta CM', 'Semirrecta numérica', 'Cuadrícula de cálculo'],
    semanaSugerida: {
      inicio: 'Carrera de secuencias ascendentes de 100 en 100 y 1000 en 1000 hacia el millón.',
      desarrollo: 'Resolución guiada de problemas de multiplicación, división con residuo y operaciones combinadas.',
      cierre: 'Comparación grupal de estrategias de verificación de resultados.',
      evidencia: 'Hoja de problemas resueltos con procedimientos verificados.',
      criterio: 'Precisión en valor posicional, algoritmos y jerarquía de operaciones.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g4-mat-t1-02',
    codigo: 'MAT-4-T1-02',
    grado: 4,
    asignaturaId: 'matematica',
    trimestre: 1,
    area: 'Álgebra',
    objetivo:
      'Generaliza secuencias numéricas basadas en reglas aditivas o sustractivas para explicar patrones, anticipar términos faltantes y formular enunciados matemáticos en contextos reales.',
    competencias: ['Pensamiento Lógico-Matemático', 'Aprender a Aprender'],
    dfa: [
      'Identifica y explica la regla de adición o sustracción que genera una secuencia numérica.',
      'Predice términos faltantes usando tablas, rectas numéricas o recursos digitales.',
    ],
    contenidos: {
      conceptual: 'Patrones de secuencias de números con base en la adición y la sustracción.',
      procedimental:
        'Representación de secuencias en tablas, líneas numéricas o gráficos; predicción de términos faltantes y formulación verbal de la regla.',
      actitudinal: 'Responsabilidad en la validación de reglas y gusto por resolver retos lógicos.',
    },
    indicadores: [
      'Reconoce patrones numéricos aditivos y sustractivos en secuencias crecientes o decrecientes.',
      'Completa y predice términos faltantes justificando su razonamiento.',
    ],
    evaluacion: {
      diagnostica: ['Serie rápida en tablero (ej.: 2, 4, 6, 8... y 10, 7, 4, 1) para descubrir la regla.'],
      formativa: ['Juego de retos con tarjetas o Kahoot/Wordwall descubriendo patrones secretos.'],
      sumativa: ['Guía de análisis y predicción de secuencias en contextos reales (calendario, páginas).'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital'],
    recursosSugeridos: ['Tarjetas numéricas', 'Rectas numéricas', 'Recursos interactivos opcionales'],
    semanaSugerida: {
      inicio: 'Reto colectivo para descubrir la regla de dos secuencias misteriosas.',
      desarrollo: 'Representación de progresiones en tablas y predicción de términos futuros.',
      cierre: 'Explicación oral de cómo comprobar que una regla se cumple siempre.',
      evidencia: 'Tabla de secuencias con regla escrita y términos predichos.',
      criterio: 'Formula correctamente la regla y predice términos con precisión.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g4-mat-t2-01',
    codigo: 'MAT-4-T2-01',
    grado: 4,
    asignaturaId: 'matematica',
    trimestre: 2,
    area: 'Aritmética',
    objetivo:
      'Convierte entre números mixtos y fracciones impropias, obtiene fracciones equivalentes, compara y resuelve operaciones combinadas, multiplicación y división de fracciones, y clasifica números decimales finitos e infinitos.',
    competencias: ['Pensamiento Lógico-Matemático', 'Aprender a Aprender'],
    dfa: [
      'Aplica amplificación, simplificación y relación de orden en fracciones propias, impropias y mixtas.',
      'Resuelve operaciones con fracciones y distingue decimales finitos, infinitos periódicos y no periódicos.',
    ],
    contenidos: {
      conceptual:
        'Fracciones: conversión entre mixtos e impropias; equivalentes (amplificación y simplificación); orden (igual/distinto denominador o numerador). Operaciones combinadas con fracciones homogéneas y heterogéneas. Multiplicación y división de fracciones (por entero, fracción y mixto). Números decimales: nomenclatura, finitos e infinitos (periódicos y no periódicos).',
      procedimental:
        'Representación en recta fraccionaria y tiras; modelos rectangulares para multiplicar fracciones; exploración con divisiones para clasificar decimales finitos y periódicos.',
      actitudinal:
        'Disposición para explorar representaciones visuales y rigor al justificar procedimientos.',
    },
    indicadores: [
      'Convierte números mixtos a fracciones impropias y viceversa y halla fracciones equivalentes.',
      'Resuelve problemas con operaciones combinadas, multiplicación y división de fracciones.',
      'Clasifica decimales en finitos, infinitos periódicos y no periódicos en contextos cotidianos.',
    ],
    evaluacion: {
      diagnostica: ['Juego "¿Quién está más cerca de 1?" comparando tiras fraccionarias.'],
      formativa: ['Modelos rectangulares de áreas sombreadas para producto de fracciones.'],
      sumativa: ['Taller práctico de conversión, operaciones con fracciones y clasificación de decimales.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Tiras fraccionarias', 'Recta numérica ampliada', 'Etiquetas de precios y recetas'],
    semanaSugerida: {
      inicio: 'Descomposición visual de 2 1/3 en tercios usando círculos y recta numérica.',
      desarrollo: 'Amplificación/simplificación, problemas de recetas con fracciones y lectura de decimales en etiquetas.',
      cierre: 'Tabla comparativa diferenciando cocientes finitos y periódicos.',
      evidencia: 'Ejercicios visuales de fracciones y tabla clasificadora de decimales.',
      criterio: 'Aplica algoritmos con coherencia y justifica sus respuestas.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g4-mat-t2-02',
    codigo: 'MAT-4-T2-02',
    grado: 4,
    asignaturaId: 'matematica',
    trimestre: 2,
    area: 'Sistema de Medidas',
    objetivo:
      'Convierte múltiplos y submúltiplos del Sistema Internacional en longitud, masa y capacidad, y calcula áreas de rectángulos en centímetros cuadrados (cm²) utilizando papel cuadriculado y fórmulas.',
    competencias: ['Pensamiento Lógico-Matemático', 'Conocimiento e Interacción con el Mundo Físico'],
    dfa: [
      'Convierte medidas cotidianas de longitud (m, km, cm, mm), masa (kg, g, mg) y capacidad (L, mL, kL).',
      'Calcula el área de superficies rectangulares en cm² mediante conteo o fórmula.',
    ],
    contenidos: {
      conceptual:
        'Unidades de longitud SI (metro, múltiplos y submúltiplos). Área: cuadrícula y centímetro cuadrado (cm²) aplicado al rectángulo. Unidades de masa SI (kilogramo, gramo y miligramo). Unidades de capacidad SI (litro, mililitro y kilolitro).',
      procedimental:
        'Conversión entre unidades del SI en lenguaje simbólico y cotidiano; conteo de cm² en cuadrícula; estación de pesaje y medición de líquidos con jarra graduada.',
      actitudinal:
        'Rigor en el uso de unidades, responsabilidad con instrumentos y comprobación de resultados.',
    },
    indicadores: [
      'Convierte correctamente unidades de longitud, masa y capacidad dentro del SI.',
      'Calcula y expresa en cm² el área de figuras rectangulares.',
      'Resuelve problemas prácticos de compras, recorridos y recetas con equivalencias.',
    ],
    evaluacion: {
      diagnostica: ['Clasificación de objetos según la unidad más adecuada (mm, cm, m, km).'],
      formativa: ['Estación de pesaje (kg/g) y llenado de recipientes medidores (L/mL).'],
      sumativa: ['Guía de conversiones del SI y cálculo de áreas en papel cuadriculado.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Cinta métrica', 'Papel cuadriculado en cm²', 'Balanza y jarra graduada'],
    semanaSugerida: {
      inicio: 'Medición del recorrido del aula y conversión rápida de metros a centímetros.',
      desarrollo: 'Cálculo de áreas en cm² de objetos reales y equivalencias de masa y capacidad con recetas.',
      cierre: 'Juego de tarjetas emparejando cantidades equivalentes (1,5 L = 1500 mL).',
      evidencia: 'Tabla de conversiones y trazado de rectángulos con área en cm².',
      criterio: 'Exactitud en conversiones y uso correcto de unidades cuadradas.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g4-mat-t3-01',
    codigo: 'MAT-4-T3-01',
    grado: 4,
    asignaturaId: 'matematica',
    trimestre: 3,
    area: 'Geometría',
    objetivo:
      'Traza e identifica elementos de la circunferencia y el círculo, clasifica polígonos y cuadriláteros, calcula perímetro y área de paralelogramos (A = base × altura), y construye ángulos complementarios (90°) y suplementarios (180°).',
    competencias: ['Pensamiento Lógico-Matemático', 'Cultural y Artística'],
    dfa: [
      'Identifica centro, radio, diámetro, cuerda, arco, secante y tangente en la circunferencia.',
      'Calcula área y perímetro de paralelogramos y distingue ángulos complementarios y suplementarios.',
    ],
    contenidos: {
      conceptual:
        'Circunferencia y círculo: centro, radio, diámetro, cuerda, arco, secante y tangente. Polígonos: elementos (lados, diagonales, vértices y ángulos internos), regulares e irregulares, nombres hasta endecágono. Cuadriláteros: paralelogramos (rombo, cuadrado, rectángulo y romboide), trapecio y trapezoide. Perímetro y área de paralelogramos (A = base × altura). Ángulos complementarios (90°) y suplementarios (180°).',
      procedimental:
        'Trazado con compás, regla y transportador; comprobación práctica de A = base × altura recortando un paralelogramo; construcción de pares de ángulos que sumen 90° y 180°.',
      actitudinal:
        'Precisión en el trazado geométrico y cuidado del juego de geometría.',
    },
    indicadores: [
      'Traza circunferencias y nombra centro, radio, diámetro, cuerda, arco, secante y tangente.',
      'Clasifica polígonos (hasta endecágono) y cuadriláteros y calcula perímetro y área de paralelogramos.',
      'Construye y diferencia ángulos complementarios (90°) y suplementarios (180°).',
    ],
    evaluacion: {
      diagnostica: ['Búsqueda de elementos circulares y poligonales en objetos del aula.'],
      formativa: ['Comprobación de d = 2 × r midiendo tapas y trazos con compás.'],
      sumativa: ['Portafolio geométrico con circunferencia rotulada, área de paralelogramos y ángulos de 90°/180°.'],
    },
    ejesTransversalesSugeridos: ['Educación Vial y Prevención de Riesgos'],
    recursosSugeridos: ['Juego de geometría completo', 'Cartulina y geoplano', 'Hojas cuadriculadas'],
    semanaSugerida: {
      inicio: 'Identificación de señales de tránsito como polígonos regulares e irregulares.',
      desarrollo: 'Trazado de circunferencias con compás, recorte de paralelogramo para comprobar A = b × h y ángulos de 90°/180°.',
      cierre: 'Diseño de una cometa o flecha con un par de ángulos complementarios y uno suplementario.',
      evidencia: 'Lámina geométrica completa y figura con ángulos medidos.',
      criterio: 'Precisión en trazos, clasificación correcta y cálculo de perímetro y área.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g4-mat-t3-02',
    codigo: 'MAT-4-T3-02',
    grado: 4,
    asignaturaId: 'matematica',
    trimestre: 3,
    area: 'Estadística y Probabilidad',
    objetivo:
      'Aplica conceptos de variable, dato, población y muestra en encuestas escolares, y representa resultados mediante gráficas de barras y pastel utilizando hojas de cálculo (Excel, OpenOffice Calc o Google Sheets).',
    competencias: ['Pensamiento Lógico-Matemático', 'Tratamiento de la Información y Competencia Digital'],
    dfa: [
      'Distingue variable, dato, población y muestra al diseñar una encuesta escolar.',
      'Elabora e interpreta gráficas de barras y de pastel de forma manual y en hojas de cálculo.',
    ],
    contenidos: {
      conceptual:
        'Conceptos básicos: variable, dato, población y muestra. Encuestas estadísticas. Gráficas de pastel y de barras. Uso de hojas de cálculo (Excel, OpenOffice Calc, Google Sheets).',
      procedimental:
        'Diseño y aplicación de encuestas en pequeños grupos; ingreso de datos en hoja de cálculo; generación e interpretación comparativa de gráficas digitales y manuales.',
      actitudinal:
        'Responsabilidad en el manejo de datos y actitud crítica al interpretar tendencias gráficas.',
    },
    indicadores: [
      'Identifica variable, dato, población y muestra en situaciones escolares.',
      'Construye gráficas de barras y de pastel de forma manual y digital.',
      'Formula conclusiones pertinentes comparando mayores y menores frecuencias.',
    ],
    evaluacion: {
      diagnostica: ['Pregunta de aula para identificar variable, datos, población y muestra.'],
      formativa: ['Tabulación de respuestas de una encuesta sobre hábitos escolares.'],
      sumativa: ['Gráfica de barras y pastel (manual o en hoja de cálculo) con tres conclusiones escritas.'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital'],
    recursosSugeridos: ['Hoja de cálculo (Excel / Calc / Google Sheets)', 'Hojas cuadriculadas', 'Transportador'],
    semanaSugerida: {
      inicio: 'Diseño grupal de una encuesta sencilla (ej.: uso diario de internet o fruta favorita).',
      desarrollo: 'Recolección, ingreso de datos en hoja de cálculo y generación de gráficos de barras y pastel.',
      cierre: 'Presentación de conclusiones explicando qué tendencia se observa.',
      evidencia: 'Archivo o lámina con tabla, gráfico de barras/pastel y conclusiones.',
      criterio: 'Exactitud en la tabulación, claridad gráfica y pertinencia de conclusiones.',
      instrumento: 'Rúbrica',
    },
  },

  // =========================================================================
  // CIENCIAS NATURALES — 4.º GRADO (Actualización 2026, pp. 217–244)
  // =========================================================================
  {
    id: 'g4-nat-t1-01',
    codigo: 'NAT-4-T1-01',
    grado: 4,
    asignaturaId: 'naturales',
    trimestre: 1,
    area: 'Ciencias de la Vida',
    objetivo:
      'Explica la estructura, función y cuidados de los sistemas digestivo, respiratorio y circulatorio, relacionando nutrientes, intercambio gaseoso, transporte de sustancias y frecuencia cardíaca/respiratoria con la salud.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Aprender a Aprender'],
    dfa: [
      'Identifica órganos y funciones de los sistemas digestivo (fases mecánica y química), respiratorio y circulatorio.',
      'Mide su frecuencia cardíaca y respiratoria y promueve hábitos saludables, incluyendo requisitos para donar sangre.',
    ],
    contenidos: {
      conceptual:
        'Sistema digestivo: órganos, fases mecánica y química, nutrientes (proteínas, carbohidratos, grasas, vitaminas y minerales) e higiene. Sistema respiratorio: órganos, ventilación pulmonar (inspiración y espiración), intercambio gaseoso, capacidad pulmonar y cuidados. Sistema circulatorio: corazón, vasos y sangre; transporte de O₂, nutrientes y desechos; frecuencia cardíaca y respiratoria; hábitos, cuidados y requisitos para donar sangre.',
      procedimental:
        'Elaboración de maquetas o esquemas; clasificación de nutrientes en diagrama de Venn leyendo etiquetas; medición de capacidad pulmonar y frecuencias antes y después del ejercicio.',
      actitudinal:
        'Autocuidado, constancia en hábitos de higiene y alimentación, y curiosidad científica.',
    },
    indicadores: [
      'Explica las fases mecánica y química de la digestión y clasifica nutrientes principales.',
      'Describe la inspiración, espiración, intercambio gaseoso y capacidad pulmonar.',
      'Registra variaciones de frecuencia cardíaca y respiratoria e identifica requisitos básicos para donar sangre.',
    ],
    evaluacion: {
      diagnostica: ['Esquema previo del recorrido de los alimentos, del aire y de la sangre en el cuerpo.'],
      formativa: ['Clasificación de etiquetas nutricionales y medición de pulso tras actividad física breve.'],
      sumativa: ['Maqueta o infografía integrada de los sistemas digestivo, respiratorio y circulatorio.'],
    },
    ejesTransversalesSugeridos: [
      'Educación para la Salud y Nutrición',
      'Salud Mental y Bienestar Socioemocional',
    ],
    recursosSugeridos: ['Etiquetas nutricionales', 'Globos o bolsas para modelo respiratorio', 'Reloj/cronómetro'],
    semanaSugerida: {
      inicio: 'Observación de etiquetas de alimentos y diálogo sobre respiración al correr.',
      desarrollo: 'Construcción de esquema de órganos, prueba de pulso en reposo/ejercicio y revisión de requisitos para donar sangre.',
      cierre: 'Socialización de infografía con tres hábitos de autocuidado para los tres sistemas.',
      evidencia: 'Infografía o maqueta rotulada y tabla de frecuencias cardíaca y respiratoria.',
      criterio: 'Explicación científica clara de órganos, funciones y hábitos preventivos.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g4-nat-t1-02',
    codigo: 'NAT-4-T1-02',
    grado: 4,
    asignaturaId: 'naturales',
    trimestre: 1,
    area: 'Ciencias de la Vida',
    objetivo:
      'Analiza la alimentación y nutrición en seres vivos (herbívoros, carnívoros, omnívoros y fotosíntesis) y las interacciones entre componentes bióticos y abióticos en cadenas y redes tróficas de los ecosistemas.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Aprender a Aprender'],
    dfa: [
      'Explica el proceso de fotosíntesis y clasifica animales según su dieta y hábitat.',
      'Construye cadenas y redes tróficas identificando el flujo de energía.',
    ],
    contenidos: {
      conceptual:
        'Alimentación y nutrición en los seres vivos: herbívoros, carnívoros y omnívoros; relación con el hábitat; fotosíntesis (luz solar, agua, sales minerales y CO₂). Ecosistemas: componentes bióticos y abióticos; cadena trófica (productores, consumidores y descomponedores) y red trófica.',
      procedimental:
        'Clasificación de animales del entorno; esquema de fotosíntesis; construcción de cadenas y redes tróficas con flechas de energía.',
      actitudinal:
        'Valoración de la interdependencia entre los seres vivos y compromiso con el equilibrio del ecosistema.',
    },
    indicadores: [
      'Clasifica animales en herbívoros, carnívoros y omnívoros y explica la fotosíntesis.',
      'Distingue factores bióticos y abióticos en un ecosistema local.',
      'Elabora una cadena y una red trófica mostrando el flujo de energía.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas: ¿Qué necesitan las plantas para fabricar su alimento?'],
      formativa: ['Identificación de factores bióticos y abióticos en el patio escolar.'],
      sumativa: ['Diagrama de red trófica de un ecosistema panameño explicando el flujo de energía.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Tarjetas de especies panameñas', 'Cartulina y flechas', 'Lámina de fotosíntesis'],
    semanaSugerida: {
      inicio: 'Observación directa de plantas e insectos en el entorno escolar.',
      desarrollo: 'Armado de una cadena trófica y su ampliación a una red trófica incluyendo descomponedores.',
      cierre: 'Reflexión grupal: ¿Qué sucede si desaparece un eslabón de la red?',
      evidencia: 'Diagrama ilustrado de ecosistema y red trófica.',
      criterio: 'Identifica correctamente bióticos, abióticos, dieta y flujo de energía.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g4-nat-t2-01',
    codigo: 'NAT-4-T2-01',
    grado: 4,
    asignaturaId: 'naturales',
    trimestre: 2,
    area: 'Ciencias Físicas y Químicas',
    objetivo:
      'Comprende el funcionamiento de las máquinas simples (fuerza aplicada, resistencia y punto de apoyo: palanca, plano inclinado y poleas) y explora el magnetismo (polos, atracción/repulsión y la Tierra como campo magnético).',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Pensamiento Lógico-Matemático'],
    dfa: [
      'Identifica los componentes y tipos de máquinas simples mediante modelos prácticos.',
      'Demuestra atracción y repulsión magnética y relaciona el campo magnético terrestre con la brújula.',
    ],
    contenidos: {
      conceptual:
        'Máquinas simples: fuerza aplicada, resistencia y punto de apoyo; tipos (palanca, plano inclinado y poleas). Magnetismo: imanes, polos, objetos atraídos, fuerza magnética de atracción y repulsión, y la Tierra como campo magnético (brújula).',
      procedimental:
        'Construcción de modelo de palanca y plano inclinado; experimentación con imanes y materiales ferromagnéticos/no ferromagnéticos; elaboración de brújula casera.',
      actitudinal:
        'Curiosidad, observación sistemática y trabajo colaborativo seguro en experimentos.',
    },
    indicadores: [
      'Señala fuerza aplicada, resistencia y punto de apoyo en palanca, plano inclinado o polea.',
      'Demuestra atracción entre polos opuestos y repulsión entre polos iguales.',
      'Explica cómo funciona una brújula gracias al campo magnético terrestre.',
    ],
    evaluacion: {
      diagnostica: ['Exploración del aula buscando tres objetos que funcionen como máquinas simples.'],
      formativa: ['Tabla de predicción y prueba con imán sobre clips, plástico, papel y monedas.'],
      sumativa: ['Modelo práctico de palanca/plano inclinado o brújula casera con explicación de hallazgos.'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital'],
    recursosSugeridos: ['Palitos de helado, tapas y ligas', 'Imanes escolares', 'Clips y aguja/corcho para brújula'],
    semanaSugerida: {
      inicio: 'Reto práctico: levantar un libro pesado cambiando la posición del punto de apoyo en una regla.',
      desarrollo: 'Experimentación con plano inclinado e imanes registrando atracción, repulsión y orientación norte–sur.',
      cierre: 'Puesta en común sobre cómo estas fuerzas facilitan el trabajo y la navegación.',
      evidencia: 'Modelo sencillo y cuaderno de observaciones experimentales.',
      criterio: 'Explica relación entre fuerza, punto de apoyo y polos magnéticos con evidencia.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g4-nat-t3-01',
    codigo: 'NAT-4-T3-01',
    grado: 4,
    asignaturaId: 'naturales',
    trimestre: 3,
    area: 'Ciencias de la Tierra y el Universo',
    objetivo:
      'Explica los movimientos de rotación y traslación de la Tierra, las estaciones del año, las fases de la Luna y los eclipses solar y lunar mediante modelos y observaciones.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Aprender a Aprender'],
    dfa: [
      'Modela rotación y traslación relacionándolos con el día, la noche, el año y las estaciones.',
      'Representa fases de la Luna y diferencia entre eclipse solar y eclipse lunar.',
    ],
    contenidos: {
      conceptual:
        'La Tierra y su relación con la Luna y el Sol: rotación y traslación. Estaciones del año. Fases de la Luna y su influencia. Eclipses solar y lunar.',
      procedimental:
        'Simulación con esferas y linterna; registro en diario de observación lunar; construcción de modelos de fases lunares y eclipses.',
      actitudinal:
        'Perseverancia en el registro de observaciones astronómicas e interés por los fenómenos naturales.',
    },
    indicadores: [
      'Diferencia rotación (día y noche) y traslación (año y estaciones).',
      'Representa las fases principales de la Luna a partir de observaciones o maquetas.',
      'Explica cómo se producen un eclipse solar y un eclipse lunar.',
    ],
    evaluacion: {
      diagnostica: ['Pregunta inicial: ¿Por qué cambia la forma en que vemos la Luna durante el mes?'],
      formativa: ['Registro de observación lunar con fechas durante una semana.'],
      sumativa: ['Maqueta o simulación grupal de rotación, traslación, fases lunares y eclipses.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Linterna', 'Pelotas de diferentes tamaños o globo terráqueo', 'Diario lunar'],
    semanaSugerida: {
      inicio: 'Simulación corporal de rotación y traslación alrededor de un compañero que representa el Sol.',
      desarrollo: 'Modelado de sombras con linterna y pelotas para diferenciar eclipse solar y lunar.',
      cierre: 'Exposición del reloj o maqueta de fases lunares.',
      evidencia: 'Maqueta o esquema rotulado de movimientos, fases lunares y eclipses.',
      criterio: 'Explicación precisa de posiciones de Sol, Tierra y Luna en cada fenómeno.',
      instrumento: 'Rúbrica',
    },
  },

  // =========================================================================
  // EDUCACIÓN FÍSICA — 4.º GRADO (Actualización 2026 — 5 áreas + malla 4.º, pp. 245–278)
  // =========================================================================
  {
    id: 'g4-edf-t1-01',
    codigo: 'EDF-4-T1-01',
    grado: 4,
    asignaturaId: 'edfisica',
    trimestre: 1,
    area: 'Recreación y Desarrollo Motor',
    objetivo:
      'Desarrolla habilidades motrices básicas y específicas en juegos y actividades recreativas al aire libre, cuidando los espacios naturales y aplicando medidas de seguridad y autocuidado.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Socioemocional'],
    dfa: [
      'Aplica caminar, correr, saltar, lanzar y atrapar con eficiencia en juegos al aire libre.',
      'Aplica normas de seguridad, autocuidado y respeto por el entorno natural.',
    ],
    contenidos: {
      conceptual: 'Habilidades motrices básicas. Actividades recreativas al aire libre. Uso de espacios naturales. Seguridad y autocuidado.',
      procedimental: 'Estaciones recreativas motoras, diseño de juegos simples y adaptación al espacio natural.',
      actitudinal: 'Cooperación, solidaridad y cuidado del espacio natural.',
    },
    indicadores: [
      'Ejecuta habilidades motrices básicas con fluidez en juegos cooperativos.',
      'Aplica medidas de seguridad y cuida el área natural de juego.',
    ],
    evaluacion: {
      diagnostica: ['Calentamiento lúdico explorando desplazamientos y seguridad.'],
      formativa: ['Registro docente en bitácora de estaciones recreativas.'],
      sumativa: ['Participación en juego libre cooperativo con autoevaluación.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible', 'Salud Mental y Bienestar Socioemocional'],
    recursosSugeridos: ['Conos', 'Aros', 'Pelotas', 'Espacio al aire libre'],
    semanaSugerida: {
      inicio: 'Repaso de límites seguros del patio y calentamiento grupal.',
      desarrollo: 'Circuito de estaciones motoras y juego cooperativo al aire libre.',
      cierre: 'Reflexión sobre autocuidado y cuidado del entorno.',
      evidencia: 'Desempeño en circuito motor cooperativo.',
      criterio: 'Control motor, cooperación y seguridad.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g4-edf-t1-02',
    codigo: 'EDF-4-T1-02',
    grado: 4,
    asignaturaId: 'edfisica',
    trimestre: 1,
    area: 'Fisiología e Higiene para la Salud y la Actividad Física',
    objetivo:
      'Reconoce la relación entre la actividad física y los sistemas óseo, muscular y circulatorio, aplica higiene antes y después del ejercicio, e identifica medidas básicas ante lesiones comunes.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Localiza huesos y músculos principales vinculados al movimiento y aplica higiene personal.',
      'Reconoce signos de lesión común y medidas básicas de prevención y primeros auxilios.',
    ],
    contenidos: {
      conceptual: 'Beneficios de la actividad física. Sistemas óseo, muscular y circulatorio. Normas de higiene antes y después del ejercicio. Lesiones comunes y primeros auxilios básicos.',
      procedimental: 'Identificación de huesos y músculos en esquemas; práctica de higiene y prevención de accidentes.',
      actitudinal: 'Responsabilidad con su cuerpo y apoyo ante compañeros en caso de accidente menor.',
    },
    indicadores: [
      'Señala huesos y músculos principales y explica beneficios del ejercicio.',
      'Aplica medidas higiénicas y reconoce prevención y primeros auxilios básicos.',
    ],
    evaluacion: {
      diagnostica: ['Conversación sobre accidentes comunes en juegos y cómo evitarlos.'],
      formativa: ['Juego de roles sobre prevención de lesiones y estiramiento seguro.'],
      sumativa: ['Cartilla o esquema rotulado de sistema óseo/muscular e higiene deportiva.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Láminas anatómicas', 'Botiquín escolar demostrativo', 'Hidratación personal'],
    semanaSugerida: {
      inicio: 'Identificación de músculos al realizar un calentamiento guiado.',
      desarrollo: 'Simulación de primeros auxilios básicos y rotulado de huesos y músculos.',
      cierre: 'Pausa de hidratación e higiene personal.',
      evidencia: 'Cartilla de higiene y prevención de lesiones.',
      criterio: 'Reconocimiento anatómico correcto y hábitos responsables.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g4-edf-t2-01',
    codigo: 'EDF-4-T2-01',
    grado: 4,
    asignaturaId: 'edfisica',
    trimestre: 2,
    area: 'Educación Corporal y del Movimiento',
    objetivo:
      'Perfecciona el esquema corporal, lateralidad funcional, coordinación dinámica, control postural, exploración rítmica y ejercicios de orden (fila, columna, distanciamientos, numeraciones, formaciones y giros).',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Socioemocional'],
    dfa: [
      'Demuestra control postural y coordinación en desplazamientos, giros, saltos y ritmo.',
      'Ejecuta ejercicios de orden desde distintas formaciones siguiendo indicaciones.',
    ],
    contenidos: {
      conceptual:
        'Esquema corporal y lateralidad funcional. Coordinación dinámica general y segmentaria. Control postural (equilibrio estático y dinámico). Desplazamientos, saltos, giros y lanzamientos. Exploración rítmica. Ejercicios de orden: fila, columna, distanciamientos, numeraciones (corrida y controladas), desplazamientos, formaciones (círculo, semicírculo y escuadra) y giros (derecha e izquierda).',
      procedimental:
        'Circuitos motrices, composición rítmica cooperativa y ejecución de ejercicios de orden y formaciones.',
      actitudinal: 'Precisión, disciplina positiva y respeto por las producciones corporales de todos.',
    },
    indicadores: [
      'Mantiene equilibrio estático y dinámico y ejecuta secuencias rítmicas creativas.',
      'Distingue y realiza correctamente fila, columna, distanciamientos, numeraciones, círculo, semicírculo, escuadra y giros.',
    ],
    evaluacion: {
      diagnostica: ['Práctica inicial de fila, columna y giros derecha–izquierda.'],
      formativa: ['Observación de circuitos motrices y numeraciones corridas/controladas.'],
      sumativa: ['Ejecución coordinada de ejercicios de orden y secuencia rítmica grupal.'],
    },
    ejesTransversalesSugeridos: ['Inclusión y Atención a la Diversidad'],
    recursosSugeridos: ['Silbato', 'Conos delimitadores', 'Música rítmica opcional'],
    semanaSugerida: {
      inicio: 'Práctica ágil de fila, columna, distanciamientos y giros.',
      desarrollo: 'Formaciones en círculo, semicírculo y escuadra integradas con secuencia rítmica.',
      cierre: 'Composición grupal y vuelta a la calma.',
      evidencia: 'Demostración práctica de ejercicios de orden y ritmo.',
      criterio: 'Ubicación espacial exacta, disciplina positiva y coordinación.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g4-edf-t2-02',
    codigo: 'EDF-4-T2-02',
    grado: 4,
    asignaturaId: 'edfisica',
    trimestre: 2,
    area: 'Bailes y Danzas Folklóricos',
    objetivo:
      'Ejecuta pasos básicos y coreografías en pareja o grupo de danzas folclóricas panameñas, identificando el significado cultural de su vestimenta típica y estructura musical.',
    competencias: ['Cultural y Artística', 'Social y Ciudadana'],
    dfa: [
      'Coordina pasos básicos de danzas típicas en pareja o grupo respetando ritmo y secuencia.',
      'Reconoce regiones folclóricas y elementos de la vestimenta tradicional.',
    ],
    contenidos: {
      conceptual:
        'Folclore y tradición. Tipos de danzas y bailes folclóricos de Panamá. Vestimenta típica y significado cultural. Ritmos básicos y expresión corporal en pareja o grupo.',
      procedimental: 'Ejecución de pasos típicos con acompañamiento musical y uso controlado del espacio escénico.',
      actitudinal: 'Identidad nacional, respeto y disfrute por las tradiciones culturales.',
    },
    indicadores: [
      'Ejecuta una breve coreografía folclórica respetando secuencia y ritmo.',
      'Identifica vestimenta tradicional y regiones folclóricas de Panamá.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas sobre danzas regionales conocidas.'],
      formativa: ['Ensayo en pareja y grupo cuidando orientación espacial.'],
      sumativa: ['Presentación de una coreografía folclórica grupal y descripción oral del traje típico.'],
    },
    ejesTransversalesSugeridos: ['Cultura Nacional y Folklore Panameño'],
    recursosSugeridos: ['Música folclórica', 'Láminas de vestimenta típica'],
    semanaSugerida: {
      inicio: 'Identificación de regiones folclóricas y ritmo musical base.',
      desarrollo: 'Práctica de pasos y desplazamientos en pareja y formación grupal.',
      cierre: 'Muestra coreográfica folclórica.',
      evidencia: 'Coreografía grupal ejecutada.',
      criterio: 'Coordinación en pareja/grupo, ritmo y respeto cultural.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g4-edf-t3-01',
    codigo: 'EDF-4-T3-01',
    grado: 4,
    asignaturaId: 'edfisica',
    trimestre: 3,
    area: 'Educación Deportiva',
    objetivo:
      'Integra los fundamentos técnicos de la malla deportiva de cuarto grado (fútbol, baloncesto, béisbol, béisbol 5, voleibol, ajedrez, atletismo, gimnasia, natación y balonmano) aplicando reglas básicas, calentamiento, vuelta a la calma y juego limpio.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Socioemocional'],
    dfa: [
      'Ejecuta técnicas básicas de cuarto grado en circuitos y juegos predeportivos.',
      'Aplica reglas elementales, calentamiento, vuelta a la calma y principios del juego limpio.',
    ],
    contenidos: {
      conceptual:
        'Malla deportiva 4.º: fútbol (conducción, pases corto/medio/largo, recepción borde interno/planta y 1v1), baloncesto (zigzag, pases estáticos y tiro libre), béisbol y béisbol 5 (recorrido de bases, agarre/mecánica de bateo, kickball y béisbol 5), voleibol (saque por abajo y lateral, minivolibol), ajedrez (movimientos combinados, capturas/jaques, "atrapa al rey" y reglas básicas), atletismo (40–60 m partida alta/baja, trote 4–5 min, saltos horizontales con impulso, jabalina plástica y Kids Athletics N1), gimnasia (voltereta frente y atrás), natación (deslizamiento, patada crol/espalda, iniciación pecho y respiración lateral) y balonmano (pique, pase corto, recepción ambas manos, tiro fijo y 2v2).',
      procedimental:
        'Práctica en estaciones técnicas, minipartidos 1v1/2v2, partidas cortas de ajedrez y rutinas de calentamiento y estiramiento.',
      actitudinal:
        'Cooperación, juego limpio, superación personal y constancia en el calentamiento y vuelta a la calma.',
    },
    indicadores: [
      'Aplica pases, conducción, recepción, bote o saque según la disciplina trabajada.',
      'Ejecuta partida alta/baja en 40–60 m, trote de 4–5 min o saltos horizontales con impulso.',
      'Realiza capturas, jaques y reglas de turno/empate/coronación en minipartidas de ajedrez.',
    ],
    evaluacion: {
      diagnostica: ['Exploración de técnicas previas y rutina de calentamiento creativo.'],
      formativa: ['Circuitos de estaciones con observación de técnica básica y juego limpio.'],
      sumativa: ['Encuentros predeportivos amistosos aplicando reglamento básico y vuelta a la calma.'],
    },
    ejesTransversalesSugeridos: [
      'Educación en Población y Convivencia Pacífica',
      'Salud Mental y Bienestar Socioemocional',
    ],
    recursosSugeridos: ['Balones de fútbol/baloncesto/voleibol/balonmano', 'Jabalina plástica', 'Colchonetas', 'Ajedrez escolar'],
    semanaSugerida: {
      inicio: 'Calentamiento dinámico dirigido por estudiantes.',
      desarrollo: 'Estaciones alternadas: pases de fútbol y 1v1, zigzag de baloncesto, bateo/recorrido de bases y ajedrez ("atrapa al rey").',
      cierre: 'Mini partido cooperativo y estiramiento guiado de vuelta a la calma.',
      evidencia: 'Desempeño en estaciones y partido predeportivo.',
      criterio: 'Aplicación técnica acorde a 4.º grado, reglamento y juego limpio.',
      instrumento: 'Rúbrica',
    },
  },

  // =========================================================================
  // TECNOLOGÍAS E INFORMÁTICA — 4.º GRADO (Actualización 2026, pp. 302–359)
  // =========================================================================
  {
    id: 'g4-tec-t1-01',
    codigo: 'TEC-4-T1-01',
    grado: 4,
    asignaturaId: 'tecnologia',
    trimestre: 1,
    area: 'Ciudadanía y Cultura Digital',
    objetivo:
      'Clasifica los dispositivos tecnológicos del aula según su función (comunicar, crear, registrar y proyectar), aplica normas de ciberseguridad, planifica y registra su tiempo saludable frente a pantallas y utiliza el correo escolar con cortesía y seguridad.',
    competencias: ['Tratamiento de la Información y Competencia Digital', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Clasifica dispositivos escolares por función y aplica hábitos de navegación segura.',
      'Equilibra el tiempo de pantallas con actividad física y redacta correos con saludo, cuerpo y despedida.',
    ],
    contenidos: {
      conceptual:
        'Dispositivos tecnológicos del aula: partes principales, funciones (comunicar, crear, registrar, proyectar); Ciberespacio y seguridad: ciberespacio y ciudadanía digital, normas de comportamiento, seguridad básica en navegación web; Tiempo saludable frente a pantallas: rutinas equilibradas, actividades con y sin tecnología; Uso básico del correo escolar: cómo iniciar sesión, redactar mensajes sencillos (saludo, cuerpo y despedida), reglas básicas de uso seguro',
      procedimental:
        'Clasificación de los dispositivos tecnológicos según su función (comunicar, crear, registrar o proyectar); Aplicación de normas de seguridad digital y organización de hábitos de navegación segura y respetuosa; Planificación y registro en tabla o calendario personal de las horas dedicadas a pantallas y actividades físicas o de recreación; Implementación de pasos para acceder al correo institucional y aplicación de normas de redacción digital con cortesía y coherencia',
      actitudinal:
        'Valoración de los dispositivos tecnológicos como herramientas de aprendizaje; Interés por el uso seguro y compartido de las reglas al navegar en internet; Disciplina y responsabilidad al equilibrar el tiempo frente a pantallas y cumplir los horarios establecidos; Respeto y responsabilidad en el uso del correo institucional',
    },
    indicadores: [
      'Clasifica los dispositivos tecnológicos del aula según su función (comunicar, crear, registrar o proyectar).',
      'Emplea normas para el uso seguro al navegar en internet y describe historietas de ciberseguridad.',
      'Planifica y registra sus tiempos de pantalla y actividades físicas mediante tablas o calendarios personales.',
      'Ejecuta pasos para acceder al correo institucional, organiza el mensaje (saludo, cuerpo y despedida) y aplica normas de seguridad digital.',
    ],
    evaluacion: {
      diagnostica: ['Juego de roles simulando partes y funciones de dispositivos tecnológicos del aula.'],
      formativa: ['Tríptico de ciberseguridad, historietas de uso seguro y elaboración del "Reloj saludable" (papel o Google Sheets).'],
      sumativa: ['Guía visual de inicio de sesión, plantilla de correo escolar (saludo, cuerpo y despedida) y mini-proyecto de dispositivo reciclado.'],
    },
    ejesTransversalesSugeridos: [
      'Inteligencia Artificial y Ciudadanía Digital',
      'Salud Mental y Bienestar Socioemocional',
    ],
    recursosSugeridos: ['Equipos del aula', 'Plantilla de reloj saludable', 'Correo escolar o plantilla en papel / Google Docs'],
    semanaSugerida: {
      inicio: 'Clasificación rápida de dispositivos por función (comunicar, crear, registrar, proyectar).',
      desarrollo: 'Dibujo del reloj saludable y redacción guiada de un correo escolar con saludo, cuerpo y despedida.',
      cierre: 'Puesta en común sobre qué información es segura compartir en línea.',
      evidencia: 'Reloj saludable y mensaje escolar redactado.',
      criterio: 'Clasificación precisa, equilibrio digital y normas de cortesía y seguridad.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g4-tec-t2-01',
    codigo: 'TEC-4-T2-01',
    grado: 4,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Herramientas Digitales Creativas',
    objetivo:
      'Utiliza funciones básicas del sistema operativo, elabora dibujos y textos digitales enriquecidos con recursos multimedia, busca y cita información confiable respetando derechos de autor (Creative Commons) y explora tipos, partes y uso seguro de impresoras.',
    competencias: ['Tratamiento de la Información y Competencia Digital', 'Cultural y Artística'],
    dfa: [
      'Organiza íconos y carpetas, crea historias digitales multimedia y cita fuentes confiables.',
      'Identifica tipos de impresoras (tinta, láser y 3D), sus partes básicas y normas de uso seguro.',
    ],
    contenidos: {
      conceptual:
        'Uso básico del sistema operativo: íconos, carpetas, apertura de programas; Crea y dibuja en digital y mi primer texto digital: software de dibujo y pintura digital, cuento o historia en imágenes, redacción de palabras y oraciones simples en procesador de textos; Gestión de la información digital y recursos para enriquecer historias: tipos de información digital (texto, imagen, audio, video, animación), creación y publicación de historias digitales; Búsqueda, selección y uso responsable de la información digital: búsqueda autónoma en sitios y bibliotecas digitales, criterios de confiabilidad, derechos de autor y licencias básicas (Creative Commons), cita correcta de fuentes, veracidad y actualidad; Impresoras: concepto de impresión, tipos (tinta, láser, 3D), partes básicas (bandeja de papel, cartuchos de tinta/tóner, panel de control, salida de papel), proceso de impresión, seguridad y cuidados',
      procedimental:
        'Clasificación de íconos y carpetas y apertura de programas según necesidad académica; Aplicación de técnicas básicas de dibujo digital y redacción de palabras y oraciones simples en procesador de textos; Clasificación, selección y organización de recursos digitales (texto, imagen, audio, video o animación) para crear y compartir historias en entornos seguros; Búsqueda, evaluación y cita responsable de fuentes confiables respetando derechos de autor y licencias básicas; Definición y clasificación de tipos y partes de impresoras y aplicación del proceso de impresión con normas de seguridad',
      actitudinal:
        'Orden, eficiencia y cuidado al organizar archivos y programas en la computadora; Creatividad, empatía y respeto al valorar las creaciones propias y de sus compañeros; Ética y responsabilidad en el uso y citación de información digital confiable; Respeto y cuidado al manipular impresoras y materiales de impresión',
    },
    indicadores: [
      'Aplica correctamente la clasificación de íconos y carpetas y la apertura de programas en la computadora.',
      'Crea dibujos digitales y redacta palabras u oraciones simples respetando ortografía y estructura básica.',
      'Clasifica recursos digitales y crea historias multimedia enriquecidas con imágenes, sonidos y animaciones en entornos seguros.',
      'Busca y selecciona información confiable aplicando criterios de veracidad y cita fuentes respetando derechos de autor y licencias.',
      'Define tipos de impresoras (tinta, láser y 3D), identifica sus partes y aplica normas de seguridad durante la impresión.',
    ],
    evaluacion: {
      diagnostica: ['Actividad "Mi escritorio ordenado" clasificando íconos, carpetas y programas.'],
      formativa: ['Juego de roles "Soy la fuente" para evaluar confiabilidad y práctica de cuento multimedia en Canva o Google Slides.'],
      sumativa: ['Proyecto "Historias Digitales del Mundo que Nos Rodea" con cita de fuentes y maqueta o esquema de impresora.'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital'],
    recursosSugeridos: ['Procesador de texto y presentador', 'Impresora o simulador virtual', 'Navegador seguro', 'Material reciclable para maqueta'],
    semanaSugerida: {
      inicio: 'Organización de carpetas por asignatura y repaso de derechos de autor.',
      desarrollo: 'Elaboración de una breve historia digital multimedia citando su fuente e identificación de partes de la impresora.',
      cierre: 'Exhibición de historias digitales y repaso de seguridad al imprimir.',
      evidencia: 'Historia multimedia con cita y diagrama rotulado de impresora.',
      criterio: 'Orden, ética digital y conocimiento práctico de periféricos de impresión.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g4-tec-t3-01',
    codigo: 'TEC-4-T3-01',
    grado: 4,
    asignaturaId: 'tecnologia',
    trimestre: 3,
    area: 'Pensamiento Computacional',
    objetivo:
      'Interpreta el diseño lógico como base de la programación, aplica patrones lógicos y relaciones causa–efecto en decisiones simples y representa soluciones mediante diagramas de flujo ("si... entonces...") y esquemas de pasos.',
    competencias: ['Tratamiento de la Información y Competencia Digital', 'Pensamiento Lógico-Matemático'],
    dfa: [
      'Depura secuencias lógicas y analiza relaciones causa–efecto en decisiones simples.',
      'Elabora diagramas de flujo con decisiones "si... entonces..." en papel o herramientas digitales.',
    ],
    contenidos: {
      conceptual:
        'Pensamiento secuencial y diseño lógico: concepto de diseño lógico como base de la programación, relación entre pasos ordenados y resultados esperados; Patrones lógicos y decisiones: patrones de repetición y secuencia en problemas cotidianos y juegos, decisiones y relaciones causa–efecto en decisiones simples; Solución con lógica: diagramas de flujo con decisiones básicas ("si... entonces..."), esquemas de pasos para resolver problemas',
      procedimental:
        'Explicación del diseño lógico y depuración de secuencias de pasos en ejercicios de programación básica; Organización de patrones lógicos e interpretación de relaciones causa–efecto para predecir resultados; Creación de diagramas de flujo con decisiones básicas y elaboración de esquemas ordenados de pasos para resolver problemas cotidianos y escolares',
      actitudinal:
        'Curiosidad y disposición para resolver problemas de manera organizada; Interés por analizar cómo las decisiones afectan los resultados; Compromiso con aplicar pensamiento lógico y pasos claros de forma responsable',
    },
    indicadores: [
      'Explica el concepto de diseño lógico y aplica pasos ordenados corrigiendo errores cuando es necesario.',
      'Organiza patrones lógicos en juegos o problemas cotidianos siguiendo pasos ordenados.',
      'Explica la relación causa–efecto en decisiones simples y elige acciones adecuadas para resolver problemas.',
      'Crea diagramas de flujo con decisiones básicas y esquemas de pasos para planificar soluciones claras.',
    ],
    evaluacion: {
      diagnostica: ['Juego interactivo "secuencia correcta" (Kahoot, Pilas Bloques o Code.org).'],
      formativa: ['Escape Room digital de secuencias, "Coreografía bailable" de patrones y juego de cartas causa–efecto.'],
      sumativa: ['Proyecto "Cómic Lógico" y diagrama de flujo con decisión "si... entonces..." (Lucidchart, Draw.io, Canva, Scratch o papel).'],
    },
    ejesTransversalesSugeridos: ['Inteligencia Artificial y Ciudadanía Digital'],
    recursosSugeridos: ['Scratch / Blockly / Pilas Bloques / Code.org', 'Draw.io / Lucidchart / Canva o cartulina', 'Tarjetas causa–efecto'],
    semanaSugerida: {
      inicio: 'Reto "Coreografía bailable" practicando depuración de pasos repetidos.',
      desarrollo: 'Construcción de un diagrama de flujo para decidir qué hacer ante una situación escolar ("si llueve, entonces...").',
      cierre: 'Prueba en parejas siguiendo el diagrama de flujo de otro equipo.',
      evidencia: 'Diagrama de flujo funcional con decisión lógica.',
      criterio: 'Secuencia clara, decisión correcta y simbología coherente.',
      instrumento: 'Rúbrica',
    },
  },
  // --- FAMILIA Y DESARROLLO COMUNITARIO (5 áreas oficiales MEDUCA 2026) ---
  {
    id: 'g4-fdc-01',
    codigo: 'TEC-4-FDC-01',
    grado: 4,
    asignaturaId: 'tecnologia',
    trimestre: 1,
    area: 'Familia y Desarrollo Comunitario — Administración del Hogar',
    objetivo:
      'Emplea la higiene postural en actividades cotidianas, analiza el concepto de compra y los tipos de transacciones, e investiga las consecuencias de los hábitos de consumo (necesidades, deseos, oferta y demanda) para realizar compras responsables.',
    competencias: ['Social y Ciudadana', 'Autonomía e Iniciativa Personal', 'Emprendimiento'],
    dfa: [
      'Aplica higiene postural y asertividad al corregir posturas en la escuela y el hogar.',
      'Diferencia necesidades de deseos, reconoce tipos de transacciones y analiza la influencia de oferta y demanda en los precios.',
    ],
    contenidos: {
      conceptual:
        'Higiene postural: concepto, proceso para adoptar posturas correctas, asertividad; Las compras: conceptos básicos, tipos de transacciones; Hábitos de consumo: necesidades y deseos, oferta y demanda y su influencia en los precios',
      procedimental:
        'Reconocimiento y aplicación de posturas correctas en contextos escolares y domésticos; Descripción de los elementos básicos de una compra e identificación de distintos tipos de transacciones; Clasificación de necesidades y deseos e interpretación de la oferta y la demanda en los precios del mercado',
      actitudinal:
        'Disposición por mantener hábitos posturales saludables y cuidado colectivo; Responsabilidad, reflexión crítica y transparencia en las compras y pagos; Valoración de priorizar necesidades sobre deseos para cuidar los recursos familiares',
    },
    indicadores: [
      'Aplica los pasos necesarios para mantener una postura correcta y demuestra asertividad al promover prácticas de higiene postural.',
      'Utiliza los elementos básicos de una compra y reconoce diferentes tipos de transacciones en situaciones cotidianas.',
      'Diferencia entre necesidades y deseos para realizar un consumo sostenible y responsable.',
      'Utiliza el concepto de oferta y demanda para analizar su influencia en los precios de productos cotidianos.',
    ],
    evaluacion: {
      diagnostica: ['Observación de posturas cotidianas y conversación sobre compras frecuentes en casa.'],
      formativa: ['Diario ilustrado de hábitos posturales, esquema de compra/transacciones y simulación de compras en el aula.'],
      sumativa: ['Campaña escolar de higiene postural, tríptico de consumo responsable y feria simulada de oferta y demanda.'],
    },
    ejesTransversalesSugeridos: ['Educación Económica y Financiera', 'Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Diario de observación', 'Billete y productos simulados', 'Cartulina o recursos digitales para tríptico'],
    semanaSugerida: {
      inicio: 'Verificación grupal de postura correcta al sentarse, agacharse y cargar la mochila.',
      desarrollo: 'Simulación de compras distinguiendo transacciones, necesidades vs. deseos y efecto de oferta y demanda.',
      cierre: 'Puesta en común sobre decisiones de compra informada y bienestar postural.',
      evidencia: 'Diario de higiene postural y registro grupal de feria simulada.',
      criterio: 'Aplicación postural asertiva y análisis práctico de transacciones y consumo.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g4-fdc-02',
    codigo: 'TEC-4-FDC-02',
    grado: 4,
    asignaturaId: 'tecnologia',
    trimestre: 1,
    area: 'Familia y Desarrollo Comunitario — Alimentación y Nutrición',
    objetivo:
      'Identifica los nutrientes y sus funciones al elegir alimentos saludables, y crea menús equilibrados utilizando el Plato del Buen Comer y sus porciones diarias.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Clasifica los nutrientes según su función y fuentes en la alimentación diaria.',
      'Elabora menús equilibrados aplicando el Plato del Buen Comer y sus porciones recomendadas.',
    ],
    contenidos: {
      conceptual:
        'Los nutrientes: concepto, funciones en el cuerpo, fuentes alimenticias; Planificación de la dieta y menú: Plato del Buen Comer, porciones diarias de los alimentos, elaboración de menú equilibrado',
      procedimental:
        'Definición y agrupación de los nutrientes según sus funciones y elección de alimentos por nutriente que aportan; Aplicación de los principios y porciones del Plato del Buen Comer en la elaboración de menús equilibrados para la familia',
      actitudinal:
        'Conciencia sobre incluir alimentos variados, nutritivos y frescos en la dieta diaria; Valoración del Plato del Buen Comer y compromiso con planificar comidas balanceadas',
    },
    indicadores: [
      'Define los nutrientes básicos y explica sus funciones y fuentes alimenticias para una alimentación equilibrada.',
      'Clasifica los nutrientes según sus funciones y los aplica en la selección de alimentos variados y frescos.',
      'Distribuye adecuadamente las porciones diarias según el Plato del Buen Comer.',
      'Elabora menús equilibrados adaptados a las necesidades familiares aplicando el Plato del Buen Comer.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas: ¿Qué alimentos nos ayudan a crecer, tener energía y protegernos de enfermedades?'],
      formativa: ['Mapa gráfico de nutrientes/fuentes y bitácora semanal de alimentos consumidos en el hogar.'],
      sumativa: ['Menú diario o familiar ilustrado aplicando el Plato del Buen Comer con justificación oral y escrita.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Lámina del Plato del Buen Comer', 'Cuaderno para bitácora', 'Carteles o herramientas digitales'],
    semanaSugerida: {
      inicio: 'Observación del Plato del Buen Comer e identificación de sus grupos y proporciones.',
      desarrollo: 'Mapa de nutrientes con ejemplos locales y diseño de un menú equilibrado para un día completo.',
      cierre: 'Socialización y justificación de las porciones elegidas en cada menú.',
      evidencia: 'Mapa de nutrientes y menú familiar equilibrado.',
      criterio: 'Exactitud en función de nutrientes y proporción del Plato del Buen Comer.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g4-fdc-03',
    codigo: 'TEC-4-FDC-03',
    grado: 4,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Familia y Desarrollo Comunitario — Desarrollo Humano',
    objetivo:
      'Explica el concepto de personalidad y su importancia, valorando su propia forma de ser y la de los demás, e incorpora hábitos de higiene y cuidado personal para convivir en armonía.',
    competencias: ['Social y Ciudadana', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Reconoce las características de la personalidad y su influencia en las relaciones interpersonales.',
      'Integra hábitos diarios de higiene y apariencia personal como expresión de respeto propio.',
    ],
    contenidos: {
      conceptual:
        'La personalidad: concepto, importancia en las relaciones interpersonales y toma de decisiones; Apariencia personal: hábitos de higiene, cuidado personal e imagen positiva',
      procedimental:
        'Definición del concepto de personalidad e identificación de sus características en relaciones interpersonales y decisiones; Interiorización de hábitos de higiene y cuidado personal como parte de la imagen diaria',
      actitudinal:
        'Valoración de su forma de ser y respeto por las diferencias individuales; Reconocimiento de la importancia de una personalidad equilibrada y del cuidado de su apariencia para la sana convivencia',
    },
    indicadores: [
      'Explica el concepto de personalidad y reconoce sus características principales en situaciones de convivencia.',
      'Analiza la importancia de la personalidad en las relaciones interpersonales y en la toma de decisiones.',
      'Integra hábitos de higiene y cuidado personal en su rutina diaria fortaleciendo una imagen positiva y respeto propio.',
    ],
    evaluacion: {
      diagnostica: ['Lectura comentada individual sobre qué nos hace únicos y cómo nos relacionamos.'],
      formativa: ['Mapa mental (manual o digital) sobre componentes de la personalidad e influencia en la convivencia.'],
      sumativa: ['Diseño y presentación oral de una rutina diaria de hábitos de higiene y cuidado personal (cartel o infografía).'],
    },
    ejesTransversalesSugeridos: ['Salud Mental y Bienestar Socioemocional', 'Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Lectura breve', 'Cartulina o herramienta digital para mapa mental e infografía'],
    semanaSugerida: {
      inicio: 'Diálogo sobre rasgos que admiramos en las personas y cómo influyen en nuestra amistad.',
      desarrollo: 'Mapa mental de la personalidad y construcción de una rutina ilustrada de higiene y cuidado personal.',
      cierre: 'Presentación de rutinas destacando respeto por las diferencias individuales.',
      evidencia: 'Mapa mental de personalidad e infografía de rutina personal.',
      criterio: 'Comprensión del concepto, respeto a la diversidad e hábitos concretos de cuidado.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g4-fdc-04',
    codigo: 'TEC-4-FDC-04',
    grado: 4,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Familia y Desarrollo Comunitario — Vivienda y Ambiente',
    objetivo:
      'Distingue los espacios interiores y exteriores de la vivienda y los equipos y mobiliarios esenciales de cada área para promover su cuidado responsable y el orden en el hogar.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Identifica los espacios interiores y exteriores de una vivienda y relaciona equipos/mobiliario con su función y cuidado.',
    ],
    contenidos: {
      conceptual:
        'Composición de la residencia: espacios interiores y exteriores y su función en el hogar; Equipos y mobiliario: mobiliario y equipos esenciales de cada espacio, uso responsable y cuidado',
      procedimental:
        'Reconocimiento de los espacios interiores y exteriores de la vivienda y sus funciones; Elección y descripción de equipos y mobiliario esenciales requeridos por cada espacio de la casa',
      actitudinal:
        'Demostración de hábitos de orden y respeto por los ambientes compartidos; Responsabilidad en el uso y cuidado del mobiliario y los equipos del hogar',
    },
    indicadores: [
      'Identifica los espacios interiores y exteriores de una vivienda y explica las funciones que cumplen dentro del hogar.',
      'Distingue y explica los cuidados de los equipos y mobiliarios esenciales relacionándolos con cada espacio.',
    ],
    evaluacion: {
      diagnostica: ['Conversación guiada enumerando espacios interiores y exteriores de una residencia típica.'],
      formativa: ['Mapa o maqueta sencilla de una vivienda con materiales reciclados y etiquetas explicativas de sus espacios.'],
      sumativa: ['Presentación (manual o digital en PowerPoint/Canva/Google Slides) de equipos, mobiliario, función y cuidados de cada espacio.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Material reciclable para maqueta', 'Etiquetas', 'Presentador digital o cartulina'],
    semanaSugerida: {
      inicio: 'Clasificación rápida en pizarra de espacios interiores (sala, cocina, baño, dormitorios) y exteriores (patio, jardín, portal).',
      desarrollo: 'Elaboración de mapa/maqueta con etiquetas y ficha de mobiliario/equipos esenciales y su cuidado.',
      cierre: 'Socialización destacando hábitos de orden y ahorro de energía en cada área de la casa.',
      evidencia: 'Maqueta/mapa de vivienda rotulado y presentación de mobiliario y cuidados.',
      criterio: 'Diferenciación clara de espacios y recomendaciones responsables de cuidado.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g4-fdc-05',
    codigo: 'TEC-4-FDC-05',
    grado: 4,
    asignaturaId: 'tecnologia',
    trimestre: 3,
    area: 'Familia y Desarrollo Comunitario — Vestuario y Textiles',
    objetivo:
      'Elige el vestuario adecuado aplicando principios básicos del diseño (colores, formas y estilos), reconoce el uso seguro del equipo básico de costura y registra medidas corporales esenciales.',
    competencias: ['Autonomía e Iniciativa Personal', 'Cultural y Artística', 'Pensamiento Lógico-Matemático'],
    dfa: [
      'Aplica criterios de color, forma y estilo para seleccionar vestuario adecuado.',
      'Identifica implementos básicos de costura y registra medidas corporales esenciales con cinta métrica.',
    ],
    contenidos: {
      conceptual:
        'El vestuario y principios del diseño: colores, formas y estilos según la ocasión; Equipo básico de costura: implementos esenciales, uso correcto y cuidados responsables; Las medidas: registro de medidas corporales básicas con cinta métrica',
      procedimental:
        'Selección de vestuario aplicando guías basadas en colores, formas y estilos; Reconocimiento y explicación del uso seguro de implementos básicos de costura; Registro práctico en parejas de medidas corporales esenciales usando cinta métrica',
      actitudinal:
        'Valoración de elegir vestuario apropiado para cada ocasión; Compromiso con el uso seguro y cuidado del equipo de costura; Responsabilidad y respeto al registrar medidas corporales básicas',
    },
    indicadores: [
      'Utiliza guías de colores, formas y estilos para seleccionar prendas adecuadas a distintas ocasiones.',
      'Nombra implementos básicos de costura y describe su uso correcto y cuidado responsable.',
      'Registra medidas corporales básicas con cinta métrica y explica su importancia para el ajuste de prendas.',
    ],
    evaluacion: {
      diagnostica: ['Análisis de imágenes de vestuario comparando colores, formas y estilos según la actividad.'],
      formativa: ['Esquema creativo (cartulina o digital) del equipo básico de costura y sus cuidados.'],
      sumativa: ['Manual o catálogo de selección de vestuario y tabla de datos con medidas corporales básicas en taller de parejas.'],
    },
    ejesTransversalesSugeridos: ['Autonomía e Iniciativa Personal'],
    recursosSugeridos: ['Cinta métrica de costura', 'Láminas de equipo básico de costura', 'Revistas o herramientas digitales'],
    semanaSugerida: {
      inicio: 'Repaso de colores, formas y estilos adecuados para distintas ocasiones escolares y familiares.',
      desarrollo: 'Esquema del equipo básico de costura y taller en parejas registrando medidas corporales con cinta métrica.',
      cierre: 'Reflexión sobre la precisión al medir y la seguridad al guardar implementos de costura.',
      evidencia: 'Catálogo de vestuario, esquema de costura y tabla de medidas corporales.',
      criterio: 'Aplicación de principios de diseño, seguridad y exactitud al medir.',
      instrumento: 'Lista de cotejo',
    },
  },
  // --- AGRICULTURA (4 áreas oficiales MEDUCA 2026) ---
  {
    id: 'g4-agr-01',
    codigo: 'TEC-4-AGR-01',
    grado: 4,
    asignaturaId: 'tecnologia',
    trimestre: 1,
    area: 'Agricultura — Jardín y Especies Vegetales',
    objetivo:
      'Clasifica los jardines ornamentales (con flores y follaje) y los hábitos de crecimiento de las plantas (erguidas, trepadoras, colgantes y rastreras), valorando su importancia estética y de biodiversidad.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Cultural y Artística'],
    dfa: [
      'Diferencia jardines ornamentales con flores y de follaje y explica su importancia estética.',
      'Clasifica plantas según su hábito de crecimiento: erguidas, trepadoras, colgantes y rastreras.',
    ],
    contenidos: {
      conceptual:
        'Jardines ornamentales: concepto, tipos (con flores, follaje), características e importancia estética; Hábitos de crecimiento de las plantas: erguidas, trepadoras, colgantes y rastreras',
      procedimental:
        'Descripción del concepto de jardín ornamental y clasificación de plantas en jardines o láminas según tengan flores o follaje; Observación directa o con imágenes para clasificar plantas según su hábito de crecimiento y participación en actividades de jardinería',
      actitudinal:
        'Interés por los jardines como medio de conservación de especies y embellecimiento escolar; Responsabilidad en el cuidado de plantas asignadas y valoración de la diversidad vegetal',
    },
    indicadores: [
      'Define el concepto de jardín ornamental a partir de imágenes o espacios observados.',
      'Clasifica plantas ornamentales (con flores y con follaje) mediante observación en jardines o láminas.',
      'Explica la importancia estética de los jardines ornamentales y demuestra responsabilidad en su cuidado.',
      'Distingue los cuatro hábitos de crecimiento de las plantas (erguidas, trepadoras, colgantes y rastreras).',
    ],
    evaluacion: {
      diagnostica: ['Recorrido o visualización de fotografías de jardines escolares y comunitarios.'],
      formativa: ['Cuadro de clasificación de plantas ornamentales (flores vs. follaje) y tabla de observación de cuidado.'],
      sumativa: ['Cartel sobre importancia estética de jardines ornamentales y mural colaborativo de los cuatro hábitos de crecimiento.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Láminas de plantas ornamentales', 'Material reciclable o digital para mural', 'Jardín escolar'],
    semanaSugerida: {
      inicio: 'Observación de plantas del entorno distinguiendo cuáles destacan por flores o por follaje.',
      desarrollo: 'Elaboración del cuadro comparativo de jardines ornamentales y mural de hábitos (erguidas, trepadoras, colgantes y rastreras).',
      cierre: 'Puesta en común sobre cómo diseñar un rincón ornamental en la escuela.',
      evidencia: 'Cuadro de clasificación y mural colaborativo de hábitos de crecimiento.',
      criterio: 'Clasificación precisa de tipos ornamentales y los cuatro hábitos de crecimiento.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'g4-agr-02',
    codigo: 'TEC-4-AGR-02',
    grado: 4,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Agricultura — Tecnología Práctica y Funcional',
    objetivo:
      'Clasifica herramientas manuales agrícolas según su uso y función y demuestra técnicas correctas y seguras de agarre durante prácticas guiadas en el huerto escolar.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Identifica y clasifica herramientas manuales agrícolas (machete, hacha, azadón, piqueta, rastrillo, azada, pala y coa) y demuestra agarre seguro.',
    ],
    contenidos: {
      conceptual:
        'Herramientas manuales agrícolas: tipos (machete, hacha, azadón, piqueta, rastrillo, azada, pala, coa), uso específico y técnicas seguras de agarre',
      procedimental:
        'Explicación y clasificación de las clases de herramientas manuales agrícolas según su función; Manipulación y demostración supervisada del agarre correcto de cada herramienta en el aula o huerto escolar',
      actitudinal:
        'Interés por aprender sobre el uso adecuado y seguro de herramientas manuales; Responsabilidad, respeto y disposición para el trabajo colaborativo en el huerto',
    },
    indicadores: [
      'Clasifica las herramientas manuales agrícolas según su uso en actividades prácticas del huerto escolar.',
      'Demuestra el agarre correcto y seguro de herramientas manuales durante la manipulación supervisada.',
    ],
    evaluacion: {
      diagnostica: ['Presentación de láminas o herramientas del huerto para identificar cuáles conocen.'],
      formativa: ['Cuadro comparativo (físico o digital) de herramientas manuales y su función específica.'],
      sumativa: ['Selección de la herramienta correcta para una tarea dada y demostración individual supervisada de agarre seguro.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Láminas y herramientas agrícolas seguras', 'Área de huerto escolar', 'Lista de cotejo de seguridad'],
    semanaSugerida: {
      inicio: 'Repaso de normas de seguridad antes de manipular o simular herramientas manuales.',
      desarrollo: 'Armado del cuadro comparativo (machete, hacha, azadón, piqueta, rastrillo, azada, pala y coa) y demostración de agarre.',
      cierre: 'Verificación de limpieza y almacenamiento seguro de las herramientas.',
      evidencia: 'Cuadro comparativo y demostración guiada de agarre.',
      criterio: 'Clasificación correcta por función y cumplimiento estricto de normas de seguridad.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'g4-agr-03',
    codigo: 'TEC-4-AGR-03',
    grado: 4,
    asignaturaId: 'tecnologia',
    trimestre: 2,
    area: 'Agricultura — Producción de Alimentos para Consumo Humano',
    objetivo:
      'Identifica los beneficios económicos, nutritivos y comunitarios del huerto escolar y comprende los métodos tradicionales de producción agrícola (corta y quema, chuzo y otros) y sus efectos en la naturaleza.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Emprendimiento', 'Social y Ciudadana'],
    dfa: [
      'Clasifica los beneficios del huerto escolar en económicos, nutritivos y comunitarios.',
      'Analiza métodos tradicionales de producción agrícola (corta y quema, chuzo) valorando la cultura y analizando su impacto ambiental.',
    ],
    contenidos: {
      conceptual:
        'Beneficios del huerto escolar: concepto (beneficios económicos, beneficios nutritivos, beneficio a la comunidad educativa), importancia en la vida estudiantil; Métodos de producción agrícola: método tradicional (corta y quema, chuzo, otros) y sus efectos en la naturaleza',
      procedimental:
        'Clasificación de los beneficios del huerto escolar en categorías (económicos, nutritivos y comunitarios) e implementación de actividades guiadas; Explicación y análisis de las técnicas del método tradicional y sus efectos positivos y negativos en el entorno',
      actitudinal:
        'Reconocimiento y valoración del huerto escolar y de la calidad de sus alimentos para la comunidad educativa; Respeto por las prácticas agrícolas tradicionales comunitarias e interés por aprender técnicas sostenibles',
    },
    indicadores: [
      'Clasifica los beneficios del huerto escolar en económicos, nutritivos y comunitarios mediante un cuadro comparativo.',
      'Explica la importancia del huerto escolar como espacio de aprendizaje, nutrición y aporte a la comunidad educativa.',
      'Identifica métodos tradicionales de producción (corta y quema, chuzo) y explica sus efectos sobre la naturaleza.',
    ],
    evaluacion: {
      diagnostica: ['Ficha individual definiendo con sus palabras qué es un huerto escolar y qué aporta.'],
      formativa: ['Cuadro comparativo de beneficios (económicos, nutritivos, comunitarios) y simulación de siembra con herramientas tradicionales.'],
      sumativa: ['Exposición grupal sobre importancia del huerto y afiche de efectos positivos y negativos del método tradicional en la naturaleza.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición', 'Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Imágenes de métodos tradicionales', 'Cartulina y marcadores', 'Huerto escolar'],
    semanaSugerida: {
      inicio: 'Diálogo sobre cómo ayuda el huerto escolar a las familias y qué métodos de siembra usan en la comunidad.',
      desarrollo: 'Cuadro de beneficios económicos/nutritivos/comunitarios y análisis visual de corta y quema vs. chuzo.',
      cierre: 'Reflexión grupal sobre cómo conservar las prácticas culturales respetando el ambiente.',
      evidencia: 'Cuadro de beneficios del huerto y afiche sobre métodos tradicionales.',
      criterio: 'Distinción de los tres tipos de beneficios y análisis equilibrado del método tradicional.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g4-agr-04',
    codigo: 'TEC-4-AGR-04',
    grado: 4,
    asignaturaId: 'tecnologia',
    trimestre: 3,
    area: 'Agricultura — Ambiente y Agricultura Sostenible',
    objetivo:
      'Distingue entre materia orgánica e inorgánica para clasificar residuos escolares en el marco de la agricultura agro sostenible e identifica los horizontes del perfil del suelo (A, B, C y roca madre).',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Social y Ciudadana'],
    dfa: [
      'Clasifica residuos escolares en orgánicos e inorgánicos promoviendo el reciclaje y compostaje.',
      'Identifica y modela los horizontes del perfil del suelo: A, B, C y roca madre.',
    ],
    contenidos: {
      conceptual:
        'Agricultura agro sostenible y cuidados del medio ambiente: concepto de ambiente, importancia, uso equilibrado de materia orgánica e inorgánica; Perfil del suelo: horizontes (Horizonte A, Horizonte B, Horizonte C, Roca Madre)',
      procedimental:
        'Clasificación de residuos escolares en materia orgánica e inorgánica y valoración de impactos ambientales; Identificación e interpretación de esquemas y muestras reales de los horizontes del perfil del suelo',
      actitudinal:
        'Interés por el cuidado del ambiente escolar y responsabilidad en la separación de residuos; Curiosidad, respeto y valoración por la estructura y diversidad del suelo para su conservación',
    },
    indicadores: [
      'Distingue y clasifica residuos escolares en materia orgánica e inorgánica en actividades grupales y de reciclaje.',
      'Identifica los horizontes del perfil del suelo (A, B, C y roca madre) mediante observación directa o esquemas.',
      'Manifiesta interés por explorar y respetar la diversidad y conservación del suelo.',
    ],
    evaluacion: {
      diagnostica: ['Observación de muestras de suelo y residuos comunes del aula o patio.'],
      formativa: ['Clasificación práctica de residuos orgánicos e inorgánicos en estaciones escolares.'],
      sumativa: ['Campaña escolar "Guardianes del Ambiente" y modelo físico o digital del perfil del suelo (Horizontes A, B, C y Roca Madre).'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Frasco transparente o materiales de maqueta', 'Muestras de suelo, piedras y hojas', 'Recipientes de clasificación'],
    semanaSugerida: {
      inicio: 'Observación de capas en un corte o imagen del perfil del suelo.',
      desarrollo: 'Separación de residuos orgánicos/inorgánicos y construcción del modelo de horizontes (A, B, C y roca madre).',
      cierre: 'Puesta en común de la campaña "Guardianes del Ambiente" para cuidar el suelo escolar.',
      evidencia: 'Modelo rotulado del perfil del suelo y tabla de clasificación de residuos.',
      criterio: 'Separación orgánica/inorgánica correcta y rotulación exacta de los cuatro horizontes.',
      instrumento: 'Rúbrica',
    },
  },
  {
    id: 'g4-tec-t3-02',
    codigo: 'TEC-4-T3-02',
    grado: 4,
    asignaturaId: 'tecnologia',
    trimestre: 3,
    area: 'Artes Industriales',
    objetivo:
      'Diseña y construye un objeto funcional sencillo integrando medición precisa, materiales accesibles y normas básicas de seguridad industrial escolar.',
    competencias: ['Autonomía e Iniciativa Personal', 'Emprendimiento', 'Cultural y Artística'],
    dfa: [
      'Planifica, mide y ensambla un prototipo funcional aplicando normas de seguridad.',
    ],
    contenidos: {
      conceptual:
        'Seguridad básica en el taller escolar. Materiales accesibles (madera blanda, cartón prensado, alambre forrado o reciclables). Diseño funcional y acabado.',
      procedimental:
        'Dibujo de plano simple con medidas en cm; trazado, corte, unión y acabado de una pieza útil para el aula o el hogar.',
      actitudinal:
        'Orden, responsabilidad en el cuidado de herramientas y creatividad resolutiva.',
    },
    indicadores: [
      'Aplica normas de seguridad y orden durante la elaboración del objeto.',
      'Mide y ensambla un prototipo funcional coherente con su plano inicial.',
    ],
    evaluacion: {
      diagnostica: ['Revisión de objetos útiles del aula e identificación de sus materiales.'],
      formativa: ['Validación del plano simple con medidas antes de cortar.'],
      sumativa: ['Objeto funcional terminado y breve exposición de su proceso de fabricación.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Regla y escuadra', 'Cartón o madera liviana', 'Tijera escolar y pegamento'],
    semanaSugerida: {
      inicio: 'Repaso de normas de seguridad y definición de una necesidad del aula.',
      desarrollo: 'Elaboración del plano, trazado de medidas y ensamblaje del prototipo.',
      cierre: 'Presentación del objeto funcional evaluando resistencia, orden y utilidad.',
      evidencia: 'Plano simple y prototipo terminado.',
      criterio: 'Exactitud de medidas, seguridad y funcionalidad del acabado.',
      instrumento: 'Rúbrica',
    },
  },
];
