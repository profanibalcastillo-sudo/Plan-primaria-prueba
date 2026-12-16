import { ProyectoInterdisciplinario } from '../types/meduca';

export const PROYECTOS_INTERDISCIPLINARIOS_EXTRA: ProyectoInterdisciplinario[] = [
  // ============================================================================
  // 1.º GRADO · PROYECTOS ADICIONALES (T1B, T2B, T3B)
  // ============================================================================
  {
    id: 'proy-1-t1b',
    codigo: 'PROY-1-T1B',
    grado: 1,
    trimestre: 1,
    titulo: 'Lectores viajeros y diccionario digital del aula',
    preguntaRetadora:
      '¿Cómo podemos aprender nuevas palabras de nuestra escuela, ilustrarlas a mano y escribirlas en la computadora?',
    objetivoIntegrador:
      'Articula la iniciación lectoescritora con el reconocimiento básico del teclado, ratón y procesador de texto para crear un diccionario visual del grupo.',
    asignaturaPrincipalId: 'espanol',
    asignaturasArticuladas: [
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Discriminación de vocales y sílabas directas iniciales (m, p, s, l) para formar palabras significativas.',
      },
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Manejo de Programas',
        aporte: 'Uso básico del teclado, ratón y procesador de texto (tamaño, color y tipo de letra; abrir y guardar).',
      },
      {
        asignaturaId: 'artistica',
        asignaturaNombre: 'Expresiones Artísticas',
        area: 'Artes Plásticas',
        aporte: 'Ilustración con crayones y recorte ordenado de las palabras seleccionadas.',
      },
      {
        asignaturaId: 'religion',
        asignaturaNombre: 'Religión, Moral y Valores',
        area: 'Familia y Convivencia',
        aporte: 'Cooperación en parejas y cuidado respetuoso del equipo escolar.',
      },
    ],
    ejeTransversal: 'Educación en Valores y Derechos Humanos',
    competencias: [
      'Comunicativa',
      'Tratamiento de la Información y Competencia Digital',
      'Aprender a Aprender',
    ],
    dfaClave: [
      'Asocia grafemas iniciales con su sonido y forma palabras cortas del entorno escolar.',
      'Utiliza de forma elemental el teclado y botones esenciales del procesador de texto.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Vocales y sílabas iniciales; partes del teclado y botones esenciales del procesador de texto (abrir, guardar, formato).',
      procedimental:
        'Selección de palabras del aula, dibujo ilustrativo, transcripción asistida en procesador de texto y armado de diccionario.',
      actitudinal:
        'Entusiasmo por leer y escribir, paciencia en el turno de teclado y cuidado de los equipos.',
    },
    productoFinal:
      'Diccionario ilustrado impreso y digital "Nuestras Primeras Palabras de 1.º Grado" con 15 términos ilustrados y digitados.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Tarjetas alfabéticas móviles y cartelera de sílabas',
      'Computadoras o tabletas con procesador de texto sencillo',
      'Hojas blancas, lápices de colores y carpeta archivadora',
    ],
    criteriosEvaluacion: [
      'Identifica y lee en voz alta las vocales y sílabas de sus tarjetas.',
      'Ubica teclas de letras y barra espaciadora para transcribir palabras cortas.',
      'Colabora con su pareja respetando los tiempos de uso del computador.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Caza de palabras del salón',
        inicio: 'Juego sonoro "Veo, veo" con objetos del aula que inician con vocales y letras m, p, s, l.',
        desarrollo: 'Formación de palabras cortas con tarjetas móviles e ilustración en hojas de dibujo.',
        cierre: 'Lectura compartida de tres palabras por equipo.',
        evidencia: 'Tarjetas ilustradas con palabra manuscrita.',
        instrumento: 'Guía de observación',
      },
      {
        semana: 2,
        fase: 'Del papel a la pantalla',
        inicio: 'Exploración guiada de la interfaz del procesador de texto y postura correcta frente al teclado.',
        desarrollo: 'En parejas digitan sus palabras cambiando tamaño y color de letra, y practican guardar el archivo.',
        cierre: 'Verificación de lectura entre pares comparando tarjeta física y pantalla.',
        evidencia: 'Documento digital guardado con palabras formateadas.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 3,
        fase: 'Armado y lectura del diccionario',
        inicio: 'Ordenamiento alfabético inicial de las láminas impresas o dibujadas.',
        desarrollo: 'Encuadernación del diccionario del salón y lectura guiada por mesas.',
        cierre: 'Celebración lectora llevando una ficha de lectura a casa.',
        evidencia: 'Diccionario del aula completo y lectura oral breve.',
        instrumento: 'Escala estimativa',
      },
    ],
  },
  {
    id: 'proy-1-t2b',
    codigo: 'PROY-1-T2B',
    grado: 1,
    trimestre: 2,
    titulo: 'Camino seguro a la escuela: señales y figuras',
    preguntaRetadora:
      '¿Qué figuras geométricas tienen las señales de tránsito cerca de nuestra escuela y cómo debemos cruzar la calle con seguridad?',
    objetivoIntegrador:
      'Integra normas básicas de educación vial, reconocimiento de figuras geométricas planas y coordinación motriz en desplazamientos seguros.',
    asignaturaPrincipalId: 'sociales',
    asignaturasArticuladas: [
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Convivencia Armónica con el Medio Natural y Social',
        aporte: 'Normas del peatón responsable, paso de cebra, semáforo y señales preventivas escolares.',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Geometría',
        aporte: 'Identificación de círculo, cuadrado, rectángulo y triángulo en las señales del entorno.',
      },
      {
        asignaturaId: 'edfisica',
        asignaturaNombre: 'Educación Física',
        area: 'Educación Corporal y del Movimiento',
        aporte: 'Lateralidad (izquierda-derecha), freno motor ante señal roja y marcha ordenada.',
      },
      {
        asignaturaId: 'artistica',
        asignaturaNombre: 'Expresiones Artísticas',
        area: 'Artes Plásticas',
        aporte: 'Construcción de señales viales y semáforo con cartón y papel de colores.',
      },
    ],
    ejeTransversal: 'Educación Vial y Prevención de Riesgos',
    competencias: [
      'Social y Ciudadana',
      'Pensamiento Lógico-Matemático',
      'Autonomía e Iniciativa Personal',
    ],
    dfaClave: [
      'Reconoce normas elementales de seguridad vial como peatón en su comunidad.',
      'Clasifica figuras geométricas planas (círculo, triángulo, cuadrado, rectángulo) en objetos reales.',
    ],
    contenidosIntegrados: {
      conceptual:
        'El semáforo, paso peatonal y señales escolares; figuras geométricas planas; lateralidad izquierda y derecha.',
      procedimental:
        'Clasificación de señales por forma y color, confección de maqueta vial y simulación práctica en patio.',
      actitudinal:
        'Prudencia, atención en la vía pública y respeto por las indicaciones de adultos y agentes viales.',
    },
    productoFinal:
      'Circuito peatonal en el patio escolar y galería de señales geométricas elaboradas con material reciclado.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Cartón reciclado, palitos de madera y papel construcción rojo, amarillo y verde',
      'Tiza o cinta adhesiva para trazar paso de cebra en el patio',
      'Láminas reales de señales de tránsito de Panamá',
    ],
    criteriosEvaluacion: [
      'Asocia correctamente cada señal elaborada con su figura geométrica y significado.',
      'Demuestra mirar a izquierda y derecha antes de cruzar en la simulación.',
      'Responde con precisión a las señales del semáforo durante la actividad motriz.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Observadores del camino escolar',
        inicio: 'Conversatorio sobre cómo llegan a la escuela y qué señales observan en la calle.',
        desarrollo: 'Clasificación de láminas viales según su forma (triángulo, círculo, rectángulo) y conteo por color.',
        cierre: 'Juego de lateralidad "Izquierda-derecha-alto" en el aula.',
        evidencia: 'Ficha de clasificación geométrica de señales.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Taller de señales y semáforos',
        inicio: 'Repaso del significado de los tres colores del semáforo peatonal y vehicular.',
        desarrollo: 'Elaboración en equipos de señales escolares y semáforos de cartón con figuras medidas.',
        cierre: 'Presentación breve de la función de cada señal construida.',
        evidencia: 'Señal vial construida en material reciclado.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Circuito peatonal seguro en el patio',
        inicio: 'Demarcación conjunta del paso de cebra y colocación de señales en el patio.',
        desarrollo: 'Recorrido rotativo por roles (peatones, conductores simbólicos y vigilantes escolares).',
        cierre: 'Compromiso verbal de caminar siempre por la acera y dar la mano al cruzar.',
        evidencia: 'Desempeño práctico en el circuito vial.',
        instrumento: 'Guía de observación',
      },
    ],
  },
  {
    id: 'proy-1-t3b',
    codigo: 'PROY-1-T3B',
    grado: 1,
    trimestre: 3,
    titulo: 'Retos lógicos y convivencia segura en pantalla',
    preguntaRetadora:
      '¿Cómo resolvemos laberintos paso a paso usando lógica y qué reglas debemos seguir al navegar con nuestra familia?',
    objetivoIntegrador:
      'Introduce el pensamiento algorítmico inicial mediante juegos de secuencias y fortalece hábitos de navegación segura y respeto.',
    asignaturaPrincipalId: 'tecnologia',
    asignaturasArticuladas: [
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Lógica y Programación',
        aporte: 'Secuencias lógicas ordenadas en laberintos/rompecabezas y normas de navegación segura (Área 3 y 4).',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Aritmética',
        aporte: 'Secuencias numéricas, conteo de pasos y relaciones espaciales (arriba, abajo, adelante).',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comprensión Lectora',
        aporte: 'Seguimiento de instrucciones breves orales y escritas en orden secuencial.',
      },
      {
        asignaturaId: 'religion',
        asignaturaNombre: 'Religión, Moral y Valores',
        area: 'Persona y Dignidad Humana',
        aporte: 'Uso honesto y respetuoso de dispositivos pidiendo permiso a madres, padres o docentes.',
      },
    ],
    ejeTransversal: 'Educación en Población y Convivencia Pacífica',
    competencias: [
      'Tratamiento de la Información y Competencia Digital',
      'Pensamiento Lógico-Matemático',
      'Socioemocional',
    ],
    dfaClave: [
      'Ordena secuencias simples de instrucciones para resolver un reto espacial o lógico.',
      'Identifica reglas básicas de seguridad al utilizar computadoras o tabletas con supervisión.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Instrucciones secuenciales y patrones; sitios seguros y normas de uso responsable de internet en 1.º grado.',
      procedimental:
        'Resolución de laberintos con tarjetas de flechas, conteo de pasos y creación de decálogo ilustrado de uso seguro.',
      actitudinal:
        'Perseverancia ante el error, trabajo cooperativo y cuidado del bienestar al usar pantallas.',
    },
    productoFinal:
      'Cuadernillo de retos lógicos resueltos y semáforo familiar de "Uso Seguro de Computadora e Internet".',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Tarjetas impresas con flechas direccionales (avanzar, girar)',
      'Cuadrícula en el piso con cinta adhesiva o tapete lógico',
      'Juegos educativos digitales de lógica o fichas de rompecabezas',
    ],
    criteriosEvaluacion: [
      'Construye secuencias correctas de al menos 4 pasos para superar un laberinto.',
      'Menciona dos reglas concretas de seguridad antes de usar internet.',
      'Corrige un error en su secuencia con ayuda de su equipo.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'El robot de nuestro salón',
        inicio: 'Juego guiado donde un estudiante da órdenes cortas ("2 pasos adelante, gira") a un compañero.',
        desarrollo: 'Resolución en cuadrícula del aula usando tarjetas de flechas para llegar a una meta evitando obstáculos.',
        cierre: 'Conversatorio sobre qué pasa cuando una instrucción está desordenada.',
        evidencia: 'Secuencia de flechas ordenada en mesa.',
        instrumento: 'Guía de observación',
      },
      {
        semana: 2,
        fase: 'Laberintos digitales y sitios seguros',
        inicio: 'Diálogo sobre qué sitios son seguros y por qué nunca compartir datos ni abrir enlaces solos.',
        desarrollo: 'Práctica guiada en software educativo o juegos de lógica (seriar, parear, laberintos).',
        cierre: 'Registro de tres acuerdos de navegación segura en cuaderno.',
        evidencia: 'Ficha gráfica de acuerdos digitales.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 3,
        fase: 'Reto STEAM y compromiso familiar',
        inicio: 'Presentación del desafío integrador: crear un mini-laberinto propio para que otro equipo lo resuelva.',
        desarrollo: 'Intercambio de retos entre mesas y elaboración del semáforo de uso responsable para llevar a casa.',
        cierre: 'Autoevaluación con caritas sobre cómo trabajaron en equipo.',
        evidencia: 'Mini-laberinto resuelto y semáforo familiar.',
        instrumento: 'Escala estimativa',
      },
    ],
  },

  // ============================================================================
  // 2.º GRADO · PROYECTOS ADICIONALES (T1B, T2B, T3B)
  // ============================================================================
  {
    id: 'proy-2-t1b',
    codigo: 'PROY-2-T1B',
    grado: 2,
    trimestre: 1,
    titulo: 'Fábrica de cuentos y listas en el procesador de texto',
    preguntaRetadora:
      '¿Cómo podemos escribir cuentos cortos sin errores ortográficos y organizarlos con listas y estilos en la computadora?',
    objetivoIntegrador:
      'Combina la producción escrita de cuentos y descripciones en Español con herramientas de edición, viñetas y corrector ortográfico de Informática 2.º.',
    asignaturaPrincipalId: 'espanol',
    asignaturasArticuladas: [
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Apreciación y Creación Literaria',
        aporte: 'Redacción de cuento breve con inicio, nudo y desenlace; uso de mayúscula inicial y punto final.',
      },
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Manejo de Programas',
        aporte: 'Opciones de fuente/estilo, listas con viñetas y numeración, y uso del corrector ortográfico (2.º grado).',
      },
      {
        asignaturaId: 'artistica',
        asignaturaNombre: 'Expresiones Artísticas',
        area: 'Artes Plásticas',
        aporte: 'Diseño de portada ilustrada y personajes en papel para acompañar la antología.',
      },
      {
        asignaturaId: 'religion',
        asignaturaNombre: 'Religión, Moral y Valores',
        area: 'Persona y Dignidad Humana',
        aporte: 'Mensajes positivos sobre amistad, perdón y respeto en las historias creadas.',
      },
    ],
    ejeTransversal: 'Educación en Valores y Derechos Humanos',
    competencias: [
      'Comunicativa',
      'Tratamiento de la Información y Competencia Digital',
      'Cultural y Artística',
    ],
    dfaClave: [
      'Escribe textos narrativos breves respetando secuencia lógica y uso básico de mayúsculas y signos.',
      'Aplica herramientas de formato, listas y corrector ortográfico para mejorar un documento.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Partes del cuento y ortografía básica; herramientas de edición, listas/viñetas y corrector ortográfico.',
      procedimental:
        'Borrador manuscrito, digitación en procesador de texto, revisión ortográfica guiada e ilustración de portada.',
      actitudinal:
        'Cuidado por la buena escritura y valoración creativa del trabajo propio y ajeno.',
    },
    productoFinal:
      'Antología digital e impresa "Cuentos de Valores de 2.º Grado" con lista de personajes en viñetas.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Hojas de borrador con guía de inicio-nudo-desenlace',
      'Computadoras con procesador de texto',
      'Cartulina, marcadores y colores para portada de la antología',
    ],
    criteriosEvaluacion: [
      'Redacta un cuento coherente con sus tres partes y moraleja de convivencia.',
      'Aplica formato de título, lista con viñetas y corrige errores subrayados en el procesador.',
      'Presenta su historia con claridad y respeto al escuchar a sus compañeros.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Borrador creativo del cuento',
        inicio: 'Lectura modelo de un cuento breve panameño identificando personajes, problema y solución.',
        desarrollo: 'Planificación y escritura en borrador de un cuento corto sobre amistad o respeto en parejas.',
        cierre: 'Lista de personajes y objetos clave del cuento en cuaderno.',
        evidencia: 'Borrador revisado en cuaderno.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Edición digital y corrector ortográfico',
        inicio: 'Demostración de fuentes, viñetas/numeración y cómo funciona el corrector ortográfico.',
        desarrollo: 'Digitación del cuento y de la lista de personajes con viñetas; corrección de palabras marcadas.',
        cierre: 'Guardado seguro del documento en carpeta del grado.',
        evidencia: 'Archivo digital corregido y formateado.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Ilustración y café literario',
        inicio: 'Elaboración de la portada artística e integración de los cuentos.',
        desarrollo: 'Lectura expresiva de los cuentos en un "Café Literario" del salón.',
        cierre: 'Intercambio de comentarios positivos entre pares.',
        evidencia: 'Antología grupal ilustrada.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-2-t2b',
    codigo: 'PROY-2-T2B',
    grado: 2,
    trimestre: 2,
    titulo: 'El mercadito escolar: monedas, medidas y ahorro',
    preguntaRetadora:
      '¿Cómo usamos las monedas y billetes de Panamá, medimos productos y practicamos el ahorro en un mercadito escolar?',
    objetivoIntegrador:
      'Vincula el manejo de dinero, sumas/restas y medidas de masa/capacidad con los sectores productivos del distrito y hábitos de consumo responsable.',
    asignaturaPrincipalId: 'matematica',
    asignaturasArticuladas: [
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Sistemas de Medidas',
        aporte: 'Equivalencias de monedas panameñas (centésimos y balboa), sumas con reagrupación y noción de libra/litro.',
      },
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Dinámica e Interacción del Ser Humano con el Ambiente',
        aporte: 'Productos agrícolas, artesanales y comerciales de la comunidad y valor del trabajo honesto.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Elaboración de etiquetas de precios, diálogos corteses de compra-venta y recibos sencillos.',
      },
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Familia y Desarrollo Comunitario',
        aporte: 'Diferenciación entre necesidades y deseos, y confección de alcancía con material reutilizable.',
      },
    ],
    ejeTransversal: 'Educación en Valores y Derechos Humanos',
    competencias: [
      'Pensamiento Lógico-Matemático',
      'Emprendedurismo',
      'Social y Ciudadana',
    ],
    dfaClave: [
      'Resuelve situaciones cotidianas de compra, pago y vuelto utilizando monedas nacionales.',
      'Distingue necesidades básicas de gastos innecesarios promoviendo el ahorro.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Monedas y billetes de curso legal; medidas básicas; oficios productivos locales; ahorro escolar.',
      procedimental:
        'Montaje de puestos de venta simulados, cálculo de totales y vueltos, y confección de alcancía reciclada.',
      actitudinal:
        'Honestidad al dar el vuelto, trato amable y hábito del ahorro.',
    },
    productoFinal:
      'Feria simulada "Mercadito del Saber de 2.º Grado" con alcancías recicladas y etiquetas de precios reales.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Monedas didácticas impresas (1¢, 5¢, 10¢, 25¢, 50¢ y B/.1.00)',
      'Envases limpios etiquetados (frutas de papel/cartón, libros usados, útiles)',
      'Botellas plásticas o latas forradas para alcancías',
    ],
    criteriosEvaluacion: [
      'Calcula correctamente el total de dos artículos y el vuelto de B/.1.00 o B/.5.00.',
      'Clasifica productos locales explicando quién los produce en su comunidad.',
      'Participa en el mercadito aplicando normas de cortesía y honestidad.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Conocemos monedas y productos locales',
        inicio: 'Exploración con monedas didácticas comparando equivalencias hasta un Balboa.',
        desarrollo: 'Clasificación de productos del distrito y fijación de precios realistas en etiquetas.',
        cierre: 'Conversatorio: ¿qué cosas son indispensables y cuáles pueden esperar para ahorrar?',
        evidencia: 'Etiquetas de precios y hoja de equivalencias.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Alcancías recicladas y cuentas de vuelto',
        inicio: 'Taller práctico de cálculo de sumas y restas simulando compras pequeñas.',
        desarrollo: 'Confección y decoración de una alcancía personal con envases reutilizados.',
        cierre: 'Registro de una meta sencilla de ahorro personal.',
        evidencia: 'Alcancía terminada y ejercicios de vuelto.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Jornada del Mercadito Escolar',
        inicio: 'Organización de puestos por equipos rotando roles de vendedores y compradores.',
        desarrollo: 'Simulación de compras reales con factura dibujada, cálculo de pago y verificación de vuelto.',
        cierre: 'Reflexión grupal sobre la honestidad y la importancia de ahorrar.',
        evidencia: 'Recibos de compra y desempeño en la feria.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-2-t3b',
    codigo: 'PROY-2-T3B',
    grado: 2,
    trimestre: 3,
    titulo: 'Juegos lógicos, hardware y danzas de mi tierra',
    preguntaRetadora:
      '¿Cómo funcionan las piezas internas y externas de la computadora y qué patrones lógicos encontramos en los juegos y bailes panameños?',
    objetivoIntegrador:
      'Une el conocimiento de dispositivos de entrada/salida y patrones de juegos lógicos (Informática 2.º) con secuencias rítmicas folclóricas.',
    asignaturaPrincipalId: 'tecnologia',
    asignaturasArticuladas: [
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Conceptos Básicos de la Informática y la Computadora',
        aporte: 'Diferencias entre dispositivos de entrada y salida, hardware interno básico y patrones en juegos de lógica.',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Geometría',
        aporte: 'Identificación y continuación de patrones gráficos, numéricos y secuencias ordenadas.',
      },
      {
        asignaturaId: 'edfisica',
        asignaturaNombre: 'Educación Física',
        area: 'Danzas y Bailes Folklóricos',
        aporte: 'Ejecución de secuencias repetitivas de pasos folclóricos siguiendo el ritmo.',
      },
      {
        asignaturaId: 'artistica',
        asignaturaNombre: 'Expresiones Artísticas',
        area: 'Educación Musical',
        aporte: 'Acompañamiento de patrones rítmicos con palmas, tambor o claves.',
      },
    ],
    ejeTransversal: 'Cultura Nacional y Folklore Panameño',
    competencias: [
      'Tratamiento de la Información y Competencia Digital',
      'Cultural y Artística',
      'Pensamiento Lógico-Matemático',
    ],
    dfaClave: [
      'Distingue dispositivos de entrada y salida explicando su función en el computador.',
      'Identifica y reproduce patrones lógicos y rítmicos en juegos y danzas tradicionales.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Dispositivos de entrada/salida y componentes internos básicos; patrones lógicos; compás y pasos folclóricos.',
      procedimental:
        'Clasificación de fichas de hardware, resolución de sudokus/laberintos simples y práctica de patrón coreográfico.',
      actitudinal:
        'Curiosidad tecnológica, aprecio por el folclore nacional y trabajo en equipo.',
    },
    productoFinal:
      'Estación STEAM-Folclore: collage de hardware + tablero lógico resuelto + muestra rítmica de patrón folclórico.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Tarjetas ilustradas de hardware (ratón, teclado, pantalla, impresora, CPU, memoria)',
      'Tableros impresos de sudoku infantil 4x4 y laberintos de patrones',
      'Música folclórica panameña (punto, cumbia o tamborito)',
    ],
    criteriosEvaluacion: [
      'Clasifica correctamente dispositivos de entrada y salida en un collage grupal.',
      'Resuelve un reto lógico explicando el patrón utilizado.',
      'Sigue el patrón rítmico y secuencia de pasos junto a su grupo.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Entrada, salida y patrones',
        inicio: 'Exploración práctica comparando cómo entran y salen datos en una computadora y en un instrumento musical.',
        desarrollo: 'Clasificación de tarjetas de entrada/salida y elaboración de collage colaborativo por equipos.',
        cierre: 'Socialización rápida de tres ejemplos de cada tipo.',
        evidencia: 'Collage de dispositivos de entrada y salida.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Estrategias en juegos lógicos y ritmo',
        inicio: 'Presentación de retos de lógica (sudoku 4x4 de figuras y secuencias de laberintos).',
        desarrollo: 'Resolución en parejas identificando patrones y traslado del concepto de "patrón" a palmas y pasos de baile.',
        cierre: 'Registro de la estrategia que mejor les funcionó.',
        evidencia: 'Ficha de retos lógicos resueltos.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Muestra STEAM-Folclore de 2.º Grado',
        inicio: 'Montaje de la galería de collages y tableros lógicos en el salón.',
        desarrollo: 'Presentación grupal explicando su juego lógico y ejecutando una secuencia breve de danza folclórica.',
        cierre: 'Reconocimiento colectivo del esfuerzo y creatividad.',
        evidencia: 'Exhibición de trabajos y presentación rítmica.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },

  // ============================================================================
  // 3.º GRADO · PROYECTOS ADICIONALES (T1B, T2B, T3B)
  // ============================================================================
  {
    id: 'proy-3-t1b',
    codigo: 'PROY-3-T1B',
    grado: 3,
    trimestre: 1,
    titulo: 'Historias animadas en bloques y netiqueta digital',
    preguntaRetadora:
      '¿Cómo podemos programar en bloques una historia animada que enseñe respeto en internet y prevención del ciberbullying?',
    objetivoIntegrador:
      'Integra la programación por bloques e instrucciones éticas de internet (Informática 3.º) con escritura de diálogos, artes visuales y valores.',
    asignaturaPrincipalId: 'tecnologia',
    asignaturasArticuladas: [
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Lógica y Programación',
        aporte: 'Bloques de movimiento, apariencia, sonido y control para animar historias; netiqueta y prevención del ciberbullying.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Redacción de diálogos breves respetuosos usando signos de interrogación, exclamación y raya de diálogo.',
      },
      {
        asignaturaId: 'religion',
        asignaturaNombre: 'Religión, Moral y Valores',
        area: 'Persona y Dignidad Humana',
        aporte: 'Empatía, trato digno y defensa pacífica ante burlas o exclusiones en entornos físicos y digitales.',
      },
      {
        asignaturaId: 'artistica',
        asignaturaNombre: 'Expresiones Artísticas',
        area: 'Teatro y Expresión Corporal',
        aporte: 'Diseño de personajes y escenarios expresivos con intención comunicativa.',
      },
    ],
    ejeTransversal: 'Educación en Población y Convivencia Pacífica',
    competencias: [
      'Tratamiento de la Información y Competencia Digital',
      'Comunicativa',
      'Socioemocional',
    ],
    dfaClave: [
      'Manipula bloques básicos de programación para secuenciar diálogos y acciones de personajes.',
      'Identifica prácticas de netiqueta y acciones concretas para prevenir el ciberbullying.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Netiqueta y ciberbullying; bloques de movimiento, apariencia, sonido y control; estructura del guion dialogado.',
      procedimental:
        'Elaboración de guion gráfico, programación de historia animada en software gratuito por bloques y exposición grupal.',
      actitudinal:
        'Respeto, empatía en entornos digitales y uso creativo de la programación.',
    },
    productoFinal:
      'Historia animada por bloques (o guion gráfico interactivo) sobre netiqueta y buen trato escolar.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Software gratuito de programación por bloques (Scratch / ScratchJr / equivalente offline)',
      'Plantilla de guion gráfico (storyboard) de 4 escenas',
      'Cuadro comparativo de netiquetas correctas e incorrectas',
    ],
    criteriosEvaluacion: [
      'Utiliza al menos tres tipos de bloques (movimiento, apariencia, control/sonido) de manera coherente.',
      'Incluye un mensaje claro de netiqueta y respeto digital sin faltas graves de ortografía.',
      'Explica a sus compañeros cómo resolvió un fallo en su secuencia de bloques.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Netiqueta y guion gráfico',
        inicio: 'Lluvia de ideas sobre situaciones de burla en línea y creación de cuadro de netiquetas.',
        desarrollo: 'Redacción en equipos de un guion corto de 4 escenas donde los personajes resuelven un conflicto con respeto.',
        cierre: 'Revisión ortográfica de los diálogos cortos.',
        evidencia: 'Guion gráfico (storyboard) completo.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Programación por bloques',
        inicio: 'Exploración de bloques de movimiento, apariencia, sonido y eventos de control.',
        desarrollo: 'Armado de la historia animada arrastrando y probando secuencias de bloques por escenas.',
        cierre: 'Prueba de ejecución y depuración de tiempos entre diálogos.',
        evidencia: 'Prototipo funcional de historia animada.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Estreno digital y decálogo ético',
        inicio: 'Preparación de una breve introducción oral por cada equipo.',
        desarrollo: 'Proyección de las animaciones y diálogo sobre cómo cuidar la privacidad y evitar el ciberbullying.',
        cierre: 'Firma del decálogo de netiqueta del salón.',
        evidencia: 'Historia animada final y exposición.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-3-t2b',
    codigo: 'PROY-3-T2B',
    grado: 3,
    trimestre: 2,
    titulo: 'Brigada escolar ante riesgos naturales en mi provincia',
    preguntaRetadora:
      '¿Qué riesgos naturales pueden ocurrir en nuestra provincia y cómo organizamos un plan escolar preventivo con rutas seguras?',
    objetivoIntegrador:
      'Articula geografía provincial y prevención de desastres con cálculo de distancias/tiempos, croquis seguro y educación física.',
    asignaturaPrincipalId: 'naturales',
    asignaturasArticuladas: [
      {
        asignaturaId: 'naturales',
        asignaturaNombre: 'Ciencias Naturales',
        area: 'El Planeta Tierra y el Universo',
        aporte: 'Fenómenos atmosféricos y geológicos locales (lluvias intensas, inundaciones, sismos) y medidas de autoprotección.',
      },
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Naturaleza y Sociedad en el Espacio',
        aporte: 'Ubicación de zonas vulnerables del distrito/provincia, rol de SINAPROC y mapa de riesgos.',
      },
      {
        asignaturaId: 'edfisica',
        asignaturaNombre: 'Educación Física',
        area: 'Recreación y Vida al Aire Libre',
        aporte: 'Desplazamiento calmado en fila, posturas de protección y evacuación ordenada hacia punto de encuentro.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Redacción de instructivos claros y señalética preventiva para los pasillos del centro.',
      },
    ],
    ejeTransversal: 'Educación Vial y Prevención de Riesgos',
    competencias: [
      'Conocimiento e Interacción con el Mundo Físico',
      'Social y Ciudadana',
      'Autonomía e Iniciativa Personal',
    ],
    dfaClave: [
      'Identifica los principales riesgos naturales de su provincia y las acciones preventivas antes, durante y después.',
      'Interpreta y sigue instrucciones escritas en mapas o señalética de evacuación escolar.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Fenómenos naturales y prevención de riesgos; croquis de evacuación y punto de encuentro; texto instructivo.',
      procedimental:
        'Inspección del plantel, diseño del croquis de ruta segura, armado de botiquín/mochila modelo y simulacro cronometrado.',
      actitudinal:
        'Calma, solidaridad con compañeros más pequeños o con movilidad reducida y cultura preventiva.',
    },
    productoFinal:
      'Mapa escolar de rutas seguras, lista ilustrada de mochila de emergencia y simulacro cronometrado de evacuación.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Plano sencillo de la escuela y guía básica de prevención SINAPROC',
      'Cartulinas verdes y rojas para señalética de salida y punto de encuentro',
      'Cronómetro y elementos modelo de mochila de emergencia',
    ],
    criteriosEvaluacion: [
      'Explica al menos tres acciones concretas qué hacer antes, durante y después de un sismo o inundación.',
      'Traza correctamente la ruta desde su aula hasta el punto de encuentro seguro.',
      'Participa en el simulacro sin correr ni empujar, cuidando a sus compañeros.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Diagnóstico de amenazas locales',
        inicio: 'Conversación sobre lluvias fuertes, crecidas de ríos o temblores vividos en la comunidad.',
        desarrollo: 'Recorrido de observación por la escuela identificando pasillos amplios, salidas y zonas de precaución.',
        cierre: 'Elaboración de listado de artículos esenciales de una mochila de emergencia.',
        evidencia: 'Lista ilustrada de mochila de emergencia.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Croquis y señalética preventiva',
        inicio: 'Lectura de ejemplos de señalética internacional de salida y zona segura.',
        desarrollo: 'Dibujo del croquis de evacuación del aula y redacción de instructivo en 4 pasos breves.',
        cierre: 'Ubicación simbólica de carteles en el aula.',
        evidencia: 'Croquis de evacuación e instructivo escrito.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Simulacro escolar ordenado',
        inicio: 'Repaso de las reglas de oro: no corro, no grito, no empujo.',
        desarrollo: 'Ejecución de simulacro cronometrado hacia el punto de encuentro y registro del tiempo logrado.',
        cierre: 'Evaluación grupal de qué salió bien y qué mejorar.',
        evidencia: 'Bitácora de simulacro y desempeño práctico.',
        instrumento: 'Guía de observación',
      },
    ],
  },
  {
    id: 'proy-3-t3b',
    codigo: 'PROY-3-T3B',
    grado: 3,
    trimestre: 3,
    titulo: 'Presentación multimedia de fauna y música panameña',
    preguntaRetadora:
      '¿Cómo podemos investigar sobre animales propios de Panamá y sus sonidos, y presentarlos usando diapositivas digitales?',
    objetivoIntegrador:
      'Desarrolla presentaciones electrónicas con transiciones y exposición oral efectiva (Informática 3.º) integrando biodiversidad panameña y apreciación musical.',
    asignaturaPrincipalId: 'artistica',
    asignaturasArticuladas: [
      {
        asignaturaId: 'artistica',
        asignaturaNombre: 'Expresiones Artísticas',
        area: 'Educación Musical',
        aporte: 'Apreciación de paisajes sonoros naturales e instrumentos tradicionales panameños (mejorana, tambor, caja).',
      },
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Manejo de Programas',
        aporte: 'Creación de presentaciones electrónicas simples, transiciones visuales y exposición oral con apoyo digital.',
      },
      {
        asignaturaId: 'naturales',
        asignaturaNombre: 'Ciencias Naturales',
        area: 'Los Seres Vivos y su Ambiente',
        aporte: 'Características, hábitat y conservación de fauna emblemática de Panamá (águila harpía, rana dorada, perezoso).',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Síntesis de ficha informativa, citas responsables de fuente y técnicas de exposición oral clara.',
      },
    ],
    ejeTransversal: 'Cultura Nacional y Folklore Panameño',
    competencias: [
      'Cultural y Artística',
      'Tratamiento de la Información y Competencia Digital',
      'Comunicativa',
    ],
    dfaClave: [
      'Elabora presentaciones electrónicas sencillas con texto breve, imágenes y transiciones coherentes.',
      'Expone oralmente información investigada sobre la naturaleza y cultura panameña con postura y voz claras.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Fauna endémica de Panamá y sonidos musicales; entorno de presentaciones electrónicas y transiciones; exposición oral.',
      procedimental:
        'Búsqueda ética de datos cortos, diseño de 4 diapositivas ordenadas, ensayo de voz y presentación ante la clase.',
      actitudinal:
        'Orgullo por la biodiversidad y cultura panameña, y respeto por el trabajo de otros autores.',
    },
    productoFinal:
      'Presentación electrónica de 4 diapositivas "Sonidos y Fauna de Mi Panamá" con exposición oral en clase.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Programa gratuito de presentaciones electrónicas (LibreOffice Impress / PowerPoint / Canva escolar)',
      'Fichas impresas sobre fauna panameña e instrumentos folclóricos',
      'Audios cortos de cantos de aves y música típica panameña',
    ],
    criteriosEvaluacion: [
      'Incluye datos verificados del animal o instrumento panameño con textos breves (no párrafos largos).',
      'Aplica transiciones suaves entre diapositivas sin distraer la lectura.',
      'Expone mirando al público sin leer literalmente toda la pantalla.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Investigación y guion de diapositivas',
        inicio: 'Audición de sonidos naturales de bosques panameños y ritmos de tambor y mejorana.',
        desarrollo: 'Selección de una especie panameña o instrumento tradicional y síntesis de 3 datos clave en borrador.',
        cierre: 'Planificación en papel de qué irá en cada una de las 4 diapositivas.',
        evidencia: 'Borrador de guion de 4 diapositivas.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Diseño digital y transiciones',
        inicio: 'Reconocimiento de las partes del programa de presentaciones (diapositiva, título, objetos, transición).',
        desarrollo: 'Montaje de la presentación electrónica aplicando diseño legible, imagen y transiciones sobrias.',
        cierre: 'Revisión ortográfica y guardado del archivo.',
        evidencia: 'Archivo de presentación electrónica.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Exposición oral en sala audiovisual',
        inicio: 'Recordatorio de principios de exposición efectiva (saludo, postura, volumen de voz).',
        desarrollo: 'Presentación de los trabajos por equipos con ronda de dos preguntas respetuosas del grupo.',
        cierre: 'Síntesis sobre cómo cuidar nuestra fauna y valorar nuestra música.',
        evidencia: 'Exposición oral apoyada en diapositivas.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },

  // ============================================================================
  // 4.º GRADO · PROYECTOS ADICIONALES (T1B, T2B, T3B)
  // ============================================================================
  {
    id: 'proy-4-t1b',
    codigo: 'PROY-4-T1B',
    grado: 4,
    trimestre: 1,
    titulo: 'Correo institucional seguro y correspondencia escolar',
    preguntaRetadora:
      '¿Cómo redactar mensajes claros mediante el correo electrónico institucional protegiendo nuestros datos sensibles de riesgos digitales?',
    objetivoIntegrador:
      'Articula el uso seguro de gestores de correo electrónico e identificación de amenazas (Informática 4.º) con redacción formal epistolar y valores ciudadanos.',
    asignaturaPrincipalId: 'tecnologia',
    asignaturasArticuladas: [
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Comunicación y Ciudadanía Digital',
        aporte: 'Uso del correo institucional (sesión, asunto, destinatario), datos sensibles y prevención de phishing o riesgos.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Estructura de la Lengua',
        aporte: 'Estructura de la carta/correo formal (saludo, cuerpo, despedida), acentuación de agudas/graves y cortesía.',
      },
      {
        asignaturaId: 'religion',
        asignaturaNombre: 'Religión, Moral y Valores',
        area: 'Comunidad y Servicio',
        aporte: 'Veracidad, prudencia al comunicarse y respeto por la privacidad propia y ajena.',
      },
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Convivencia Armónica con el Medio Natural y Social',
        aporte: 'Derechos de la niñez a la protección e identidad segura en la comunidad.',
      },
    ],
    ejeTransversal: 'Educación en Valores y Derechos Humanos',
    competencias: [
      'Tratamiento de la Información y Competencia Digital',
      'Comunicativa',
      'Social y Ciudadana',
    ],
    dfaClave: [
      'Redacta mensajes formales breves aplicando normas de ortografía, estructura epistolar y cortesía.',
      'Distingue riesgos y amenazas asociadas al correo electrónico y resguarda sus datos sensibles.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Gestores de correo e interfaz; riesgos/amenazas (enlaces sospechosos, contraseñas débiles); estructura epistolar y acentuación.',
      procedimental:
        'Clasificación de correos seguros vs. riesgosos, redacción e intercambio guiado de correo institucional escolar.',
      actitudinal:
        'Prudencia digital, honestidad comunicativa y respeto mutuo.',
    },
    productoFinal:
      'Intercambio supervisado de correos institucionales entre compañeros y guía gráfica "Escudo contra Riesgos Digitales".',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Cuentas institucionales MEDUCA o simulador escolar de correo en aula',
      'Fichas de casos de correos reales vs. fraudulentos para clasificar',
      'Lista de verificación ortográfica y de estructura del mensaje',
    ],
    criteriosEvaluacion: [
      'Completa correctamente asunto, saludo, cuerpo coherente y despedida en su correo.',
      'Identifica al menos tres señales de alerta en correos sospechosos o de riesgo.',
      'Evita compartir contraseñas o datos personales sensibles en sus prácticas.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Detectives de riesgos en línea',
        inicio: 'Análisis grupal de ejemplos impresos de mensajes engañosos ("ganaste un premio", pide contraseña).',
        desarrollo: 'Juego de fichas para distinguir qué datos son públicos y cuáles sensibles (cédula, dirección, clave).',
        cierre: 'Diseño de cuadro resumen "Reglas de Oro del Correo Seguro".',
        evidencia: 'Cuadro comparativo de riesgos y datos sensibles.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Redacción formal en borrador',
        inicio: 'Comparación entre mensaje informal de chat y correo escolar formal.',
        desarrollo: 'Redacción en cuaderno de un correo dirigido a un compañero o directivo proponiendo una mejora escolar.',
        cierre: 'Revisión de tildes en palabras agudas y graves y signos de puntuación.',
        evidencia: 'Borrador corregido del correo escolar.',
        instrumento: 'Guía de observación',
      },
      {
        semana: 3,
        fase: 'Envío guiado y guía de seguridad',
        inicio: 'Inicio de sesión supervisado y reconocimiento de botones (Redactar, Para, Asunto, Enviar, Cerrar sesión).',
        desarrollo: 'Envío e intercambio respetuoso de correos y cierre correcto de sesión en el equipo compartido.',
        cierre: 'Presentación de la guía "Escudo Digital" de 4.º grado.',
        evidencia: 'Correo enviado correctamente y guía ilustrada.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-4-t2b',
    codigo: 'PROY-4-T2B',
    grado: 4,
    trimestre: 2,
    titulo: 'Museo vivo de culturas indígenas y afrocoloniales',
    preguntaRetadora:
      '¿Qué aportes históricos, artísticos y lingüísticos de los pueblos originarios y afrodescendientes enriquecen nuestra identidad panameña?',
    objetivoIntegrador:
      'Valora la diversidad cultural de Panamá articulando historia/geografía comarcal, relatos literarios, artesanía y música tradicional.',
    asignaturaPrincipalId: 'sociales',
    asignaturasArticuladas: [
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Acontecimientos Históricos de los Pueblos',
        aporte: 'Ubicación y aportes de los pueblos indígenas (Guna, Ngäbe, Buglé, Emberá, Wounaan, Bri Bri, Naso Tjër Di) y herencia afro.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Apreciación y Creación Literaria',
        aporte: 'Lectura y recopilación de leyendas, cuentos o biografías de referentes culturales panameños.',
      },
      {
        asignaturaId: 'artistica',
        asignaturaNombre: 'Expresiones Artísticas',
        area: 'Artes Plásticas',
        aporte: 'Representación plástica inspirada en diseños de mola, chaquira, cestería o vestuario congo.',
      },
      {
        asignaturaId: 'religion',
        asignaturaNombre: 'Religión, Moral y Valores',
        area: 'Persona y Dignidad Humana',
        aporte: 'Respeto intercultural, rechazo a toda forma de discriminación y valoración de la igualdad humana.',
      },
    ],
    ejeTransversal: 'Inclusión y Atención a la Diversidad',
    competencias: [
      'Cultural y Artística',
      'Social y Ciudadana',
      'Comunicativa',
    ],
    dfaClave: [
      'Reconoce aportes culturales, territoriales e históricos de los grupos étnicos que conforman Panamá.',
      'Demuestra actitudes de respeto e inclusión hacia la diversidad cultural en exposiciones orales y escritas.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Grupos humanos de Panamá y sus comarcas/provincias; tradiciones literarias orales; artes plásticas interculturales.',
      procedimental:
        'Investigación en equipo por grupo cultural, confección de pieza artística alusiva y guía de museo escolar.',
      actitudinal:
        'Orgullo por la Panamá pluriétnica, empatía y rechazo a los prejuicios.',
    },
    productoFinal:
      'Museo Vivo Escolar "Panamá Pluriétnico y Multicultural" con estaciones informativas, piezas plásticas y narración de leyendas.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Mapa físico-político de Panamá con provincias y comarcas',
      'Papel construcción, fibras recicladas, temperas y cartulina para réplicas artísticas',
      'Textos breves de tradiciones orales y biografías panameñas',
    ],
    criteriosEvaluacion: [
      'Ubica correctamente en el mapa la región vinculada a la cultura asignada.',
      'Explica con respeto al menos dos aportes culturales, históricos o gastronómicos.',
      'Elabora una pieza visual cuidada y narra con claridad una breve reseña o leyenda.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Mapa de culturas y tradiciones',
        inicio: 'Observación de imágenes de expresiones culturales de distintas provincias y comarcas.',
        desarrollo: 'Asignación por equipos de un grupo cultural o herencia histórica para investigar ubicación, lengua, arte y aportes.',
        cierre: 'Puesta en común de tres datos valiosos descubiertos por equipo.',
        evidencia: 'Ficha informativa intercultural.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Taller artístico y relato oral',
        inicio: 'Exploración de patrones geométricos (mola, cestería) y símbolos culturales con significado.',
        desarrollo: 'Confección de pieza artística en papel o material reciclado y redacción de cédula museográfica.',
        cierre: 'Ensayo de narración corta de una leyenda o biografía cultural.',
        evidencia: 'Pieza plástica con cédula explicativa.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Apertura del Museo Vivo',
        inicio: 'Organización de estaciones alrededor del aula con mapa central.',
        desarrollo: 'Recorrido guiado donde los estudiantes actúan como curadores explicando cada estación.',
        cierre: 'Reflexión escrita: ¿qué aprendí a valorar más de la diversidad de Panamá?',
        evidencia: 'Exposición en el Museo Vivo y reflexión personal.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-4-t3b',
    codigo: 'PROY-4-T3B',
    grado: 4,
    trimestre: 3,
    titulo: 'Inteligencia artificial, bucles y fracciones en acción',
    preguntaRetadora:
      '¿Cómo funcionan los ciclos de repetición (bucles) y la inteligencia artificial en nuestra vida diaria, y cómo nos ayudan a practicar fracciones?',
    objetivoIntegrador:
      'Conecta principios de Inteligencia Artificial y ciclos de repetición en bloques (Informática 4.º) con fracciones equivalentes y resolución de problemas.',
    asignaturaPrincipalId: 'tecnologia',
    asignaturasArticuladas: [
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Lógica y Programación',
        aporte: 'Conceptos y aplicaciones cotidianas de IA y programación de personajes usando ciclos de repetición (bucles).',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Aritmética',
        aporte: 'Fracciones propias, equivalencia y suma homogénea usando giros y repeticiones fraccionadas.',
      },
      {
        asignaturaId: 'naturales',
        asignaturaNombre: 'Ciencias Naturales',
        area: 'La Materia, la Energía y sus Interacciones',
        aporte: 'Clasificación de materiales reciclables como ejemplo de cómo un sistema inteligente ordena objetos.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comprensión Lectora',
        aporte: 'Análisis crítico de usos responsables y límites de herramientas tecnológicas.',
      },
    ],
    ejeTransversal: 'Educación Ambiental y Desarrollo Sostenible',
    competencias: [
      'Tratamiento de la Información y Competencia Digital',
      'Pensamiento Lógico-Matemático',
      'Aprender a Aprender',
    ],
    dfaClave: [
      'Explica con ejemplos cotidianos qué es la inteligencia artificial y cómo se diferencia de un programa con bucles fijos.',
      'Aplica ciclos de repetición en programación por bloques resolviendo retos matemáticos de fracciones o polígonos.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Aplicaciones de IA; ciclos de repetición (bucles) en bloques; fracciones propias y equivalentes.',
      procedimental:
        'Debate sobre ejemplos de IA en la vida diaria, programación de personaje con bucle y trazado fraccionado de figuras.',
      actitudinal:
        'Curiosidad científica, pensamiento crítico ante la tecnología y colaboración.',
    },
    productoFinal:
      'Programa interactivo con ciclos de repetición (bucles) en bloques y mural comparativo "IA y Bucles en Mi Vida".',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Entorno de programación por bloques (Scratch o equivalente)',
      'Tarjetas de fracciones equivalentes y círculos fraccionarios',
      'Ejemplos visuales cotidianos de IA (asistentes de voz, traductores, recomendaciones)',
    ],
    criteriosEvaluacion: [
      'Identifica al menos tres aplicaciones cotidianas de IA explicando para qué sirven y qué precauciones requieren.',
      'Programa un personaje que usa un ciclo "repetir" reduciendo instrucciones redundantes.',
      'Relaciona el número de repeticiones con partes fraccionarias de un giro o recorrido.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Descubriendo la IA y los patrones repetitivos',
        inicio: 'Exploración de ejemplos reales: ¿cómo reconoce una app una canción o traduce palabras?',
        desarrollo: 'Diferenciación entre seguir pasos repetitivos (bucle) y aprender con ejemplos (IA), y uso de fracciones en giros.',
        cierre: 'Tabla comparativa en parejas sobre ventajas y cuidados al usar IA.',
        evidencia: 'Mapa conceptual sobre aplicaciones de IA.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Programando con ciclos de repetición',
        inicio: 'Comparación entre 8 bloques sueltos vs. 1 bloque "repetir" para dibujar un cuadrado o mover un personaje.',
        desarrollo: 'Programación grupal de un personaje que clasifica objetos o recorre pistas fraccionadas usando bucles.',
        cierre: 'Depuración de errores ajustando el número de repeticiones.',
        evidencia: 'Proyecto en bloques con ciclos de repetición.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Feria lógica de 4.º Grado',
        inicio: 'Preparación de una ficha técnica breve explicando cómo usaron el bucle y las fracciones.',
        desarrollo: 'Demostración de los proyectos ante compañeros y respuesta a preguntas sobre uso ético de la IA.',
        cierre: 'Síntesis grupal de aprendizajes.',
        evidencia: 'Demostración del programa y ficha técnica.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },

  // ============================================================================
  // 5.º GRADO · PROYECTOS ADICIONALES (T1B, T2B, T3B)
  // ============================================================================
  {
    id: 'proy-5-t1b',
    codigo: 'PROY-5-T1B',
    grado: 5,
    trimestre: 1,
    titulo: 'Realidad aumentada y datos del universo y la Tierra',
    preguntaRetadora:
      '¿Cómo diferenciamos la realidad virtual de la realidad aumentada para explorar el sistema solar y medir sus archivos digitales?',
    objetivoIntegrador:
      'Integra realidad virtual/aumentada y unidades de almacenamiento digital (Informática 5.º) con contenidos de la Tierra, el universo y conversiones métricas.',
    asignaturaPrincipalId: 'tecnologia',
    asignaturasArticuladas: [
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Conceptos Básicos de la Informática y la Computadora',
        aporte: 'Unidades de almacenamiento (bit, byte, KB, MB, GB, TB) y diferencia práctica entre RV y RA (Cubo Merge).',
      },
      {
        asignaturaId: 'naturales',
        asignaturaNombre: 'Ciencias Naturales',
        area: 'El Planeta Tierra y el Universo',
        aporte: 'Estructura interna de la Tierra, movimientos de rotación/traslación y componentes del Sistema Solar.',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Sistemas de Medidas',
        aporte: 'Conversiones proporcionales entre unidades de medida y lectura de grandes números.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comprensión Lectora',
        aporte: 'Síntesis de textos científicos expositivos y elaboración de fichas técnicas.',
      },
    ],
    ejeTransversal: 'Educación Ambiental y Desarrollo Sostenible',
    competencias: [
      'Tratamiento de la Información y Competencia Digital',
      'Conocimiento e Interacción con el Mundo Físico',
      'Pensamiento Lógico-Matemático',
    ],
    dfaClave: [
      'Distingue realidad virtual y realidad aumentada describiendo sus usos educativos y científicos.',
      'Realiza conversiones básicas entre unidades de almacenamiento digital y explica movimientos terrestres.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Unidades de almacenamiento (B, KB, MB, GB, TB); realidad virtual vs. realidad aumentada; sistema solar y capas terrestres.',
      procedimental:
        'Construcción de cubo de papel para RA (Cubo Merge), visita virtual guiada y tabla comparativa de tamaños de archivos.',
      actitudinal:
        'Asombro científico, rigor en las conversiones y trabajo cooperativo.',
    },
    productoFinal:
      'Cubo de realidad aumentada en papel armado, ficha científica del planeta o capa terrestre y tabla de almacenamiento digital.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Plantilla impresa de Cubo Merge en cartulina, tijeras y goma',
      'Tableta/computador con visor educativo de RA/RV o láminas 3D interactivas',
      'Tabla de equivalencias de bits, bytes, KB, MB, GB y TB',
    ],
    criteriosEvaluacion: [
      'Explica con precisión la diferencia entre realidad virtual y realidad aumentada.',
      'Convierte correctamente cantidades sencillas entre MB y GB en ejercicios contextualizados.',
      'Presenta información científica veraz sobre un astro del sistema solar o capa terrestre.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Unidades digitales y exploración del universo',
        inicio: 'Comparación de pesos de fotos, audios y videos espaciales para introducir KB, MB y GB.',
        desarrollo: 'Ejercicios de conversión de unidades y lectura científica sobre capas de la Tierra o planetas.',
        cierre: 'Cuadro comparativo: ¿cuántas fotos espaciales caben en una memoria USB de 8 GB?',
        evidencia: 'Tabla de conversiones y ficha del planeta.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Construcción de Cubo RA y experiencia virtual',
        inicio: 'Demostración de cómo la realidad aumentada superpone un modelo 3D sobre un objeto físico.',
        desarrollo: 'Armado cuidadoso del cubo de papel (Cubo Merge) y observación guiada de modelos planetarios o recorridos virtuales.',
        cierre: 'Registro en cuaderno de tres diferencias entre RV y RA.',
        evidencia: 'Cubo armado y cuadro comparativo RV vs. RA.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Observatorio escolar inmersivo',
        inicio: 'Preparación de estaciones con las fichas científicas y cubos RA.',
        desarrollo: 'Exposición demostrativa explicando el fenómeno astronómico y los datos técnicos de los archivos usados.',
        cierre: 'Reflexión sobre el cuidado de nuestro planeta como hogar único.',
        evidencia: 'Sustentación en el Observatorio Escolar.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-5-t2b',
    codigo: 'PROY-5-T2B',
    grado: 5,
    trimestre: 2,
    titulo: 'Semáforos inteligentes y geometría vial comunitaria',
    preguntaRetadora:
      '¿Cómo programamos bloques de condición y acción para simular un semáforo seguro frente a nuestra escuela y calcular sus perímetros?',
    objetivoIntegrador:
      'Une la programación de bloques condicionales (Informática 5.º) con cálculo de perímetros y áreas, seguridad vial y prevención en comunidad.',
    asignaturaPrincipalId: 'tecnologia',
    asignaturasArticuladas: [
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Lógica y Programación',
        aporte: 'Uso de bloques de condición y acción ("si... entonces...") para programar el cambio de colores de un semáforo.',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Geometría',
        aporte: 'Cálculo de perímetro y área de aceras, zonas escolares y cruces peatonales a escala.',
      },
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Convivencia Armónica con el Medio Natural y Social',
        aporte: 'Derechos y deberes viales en la comunidad panameña y respeto a personas con movilidad reducida.',
      },
      {
        asignaturaId: 'edfisica',
        asignaturaNombre: 'Educación Física',
        area: 'Educación Corporal y del Movimiento',
        aporte: 'Tiempos de reacción, desplazamiento seguro y coordinación motora en cruces simulados.',
      },
    ],
    ejeTransversal: 'Educación Vial y Prevención de Riesgos',
    competencias: [
      'Tratamiento de la Información y Competencia Digital',
      'Pensamiento Lógico-Matemático',
      'Social y Ciudadana',
    ],
    dfaClave: [
      'Aplica estructuras condicionales ("si-entonces") en programación por bloques para automatizar una secuencia.',
      'Calcula perímetros y áreas de polígonos en croquis reales de su entorno escolar.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Bloques de condición y acción; perímetro y área de rectángulos/cuadrados; accesibilidad y normativa vial.',
      procedimental:
        'Medición del entorno escolar, trazado de plano con áreas/perímetros y programación de semáforo interactivo en bloques.',
      actitudinal:
        'Empatía hacia peatones vulnerables, precisión lógica y responsabilidad ciudadana.',
    },
    productoFinal:
      'Simulador programado de semáforo escolar con condiciones y plano geométrico de zona vial segura.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Software de programación por bloques (Scratch / equivalente)',
      'Cinta métrica o regla graduada y papel cuadriculado',
      'Guía de tiempos reales de cruce peatonal',
    ],
    criteriosEvaluacion: [
      'Programa correctamente transiciones condicionales (verde, amarillo, rojo) con tiempos lógicos.',
      'Calcula con exactitud perímetro y área de la zona escolar en su plano.',
      'Propone al menos una mejora de accesibilidad para adultos mayores o personas con discapacidad.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Medición del cruce y diseño en plano',
        inicio: 'Análisis de la entrada del centro educativo: ¿cuántos segundos tarda un niño o adulto mayor en cruzar?',
        desarrollo: 'Medición simulada o a escala del frente escolar y cálculo de perímetro y área del cruce peatonal.',
        cierre: 'Definición de tiempos ideales para cada luz del semáforo.',
        evidencia: 'Plano cuadriculado con perímetros y áreas calculados.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Condición y acción en el semáforo digital',
        inicio: 'Explicación práctica de las sentencias condicionales ("Si presiona botón peatonal, entonces...").',
        desarrollo: 'Programación en bloques del semáforo interactivo que cambia de estado según condición y tiempo.',
        cierre: 'Pruebas cruzadas entre equipos verificando que no ocurran choques lógicos.',
        evidencia: 'Archivo programado del semáforo funcional.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Propuesta vial para la comunidad',
        inicio: 'Elaboración de una breve presentación con los hallazgos geométricos y tecnológicos.',
        desarrollo: 'Demostración del semáforo inteligente y entrega simbólica de recomendaciones de seguridad escolar.',
        cierre: 'Coevaluación sobre claridad y utilidad social del proyecto.',
        evidencia: 'Demostración del simulador y propuesta comunitaria.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-5-t3b',
    codigo: 'PROY-5-T3B',
    grado: 5,
    trimestre: 3,
    titulo: 'Blog nutricional y gráficos en hoja de cálculo',
    preguntaRetadora:
      '¿Qué revelan los datos sobre la alimentación y bebidas de nuestro salón y cómo comunicarlo responsablemente en un blog escolar?',
    objetivoIntegrador:
      'Combina encuesta estadística en hoja de cálculo con fórmulas/gráficos y diseño de un blog educativo (Informática 5.º) sobre nutrición equilibrada.',
    asignaturaPrincipalId: 'tecnologia',
    asignaturasArticuladas: [
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Comunicación y Ciudadanía Digital',
        aporte: 'Fórmulas, funciones y gráficos en hoja de cálculo; estructura de página web (encabezado, contenido, pie) y blog.',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Estadística y Probabilidad',
        aporte: 'Recolección de encuesta, frecuencias absolutas, promedio y lectura crítica de gráficos de barras/pastel.',
      },
      {
        asignaturaId: 'naturales',
        asignaturaNombre: 'Ciencias Naturales',
        area: 'Los Seres Vivos y sus Funciones',
        aporte: 'Grupos alimenticios, hidratación saludable y prevención de consumo excesivo de azúcares.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Redacción de artículo breve informativo con título atractivo, datos verificados y fuente.',
      },
    ],
    ejeTransversal: 'Educación para la Salud y Nutrición',
    competencias: [
      'Tratamiento de la Información y Competencia Digital',
      'Pensamiento Lógico-Matemático',
      'Comunicativa',
    ],
    dfaClave: [
      'Organiza datos de una encuesta en hoja de cálculo aplicando fórmulas y gráficos para interpretarlos.',
      'Redacta y estructura entradas informativas tipo blog citando datos reales de forma ética.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Elementos de una página web y blog; fórmulas, funciones y gráficos; grupos de alimentos y frecuencia estadística.',
      procedimental:
        'Aplicación de encuesta escolar, procesamiento en hoja de cálculo con gráfico y publicación de entrada de blog.',
      actitudinal:
        'Veracidad en la comunicación digital, hábitos alimenticios sanos y respeto al opinar.',
    },
    productoFinal:
      'Entrada de blog escolar (digital o en maqueta web) con gráfico estadístico real y recomendaciones nutricionales.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Programa de hoja de cálculo (Calc / Excel)',
      'Plantilla educativa de blog o maqueta web impresa (encabezado, cuerpo, pie)',
      'Guías alimentarias para Panamá (MINSA)',
    ],
    criteriosEvaluacion: [
      'Aplica correctamente fórmulas de suma/promedio y genera un gráfico legible de su encuesta.',
      'Identifica encabezado, contenido principal y pie de página en la estructura de su blog.',
      'Redacta conclusiones basadas en los datos recolectados y no en suposiciones.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Encuesta de preferencias alimentarias',
        inicio: 'Revisión de los grupos alimenticios y formulación de 4 preguntas claras para la encuesta.',
        desarrollo: 'Aplicación de la encuesta a compañeros de otros salones o del grupo y tabulación inicial.',
        cierre: 'Verificación de que todos los conteos cuadren con el total de encuestados.',
        evidencia: 'Tabla de frecuencias recolectada.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Hoja de cálculo y gráficos estadísticos',
        inicio: 'Exploración de fórmulas básicas (SUMA, PROMEDIO) y tipos de gráficos adecuados.',
        desarrollo: 'Ingreso de datos en la hoja de cálculo, aplicación de fórmulas y diseño de gráfico rotulado.',
        cierre: 'Redacción de dos conclusiones numéricas a partir del gráfico.',
        evidencia: 'Hoja de cálculo con fórmulas y gráfico.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Publicación en el blog del grado',
        inicio: 'Análisis de partes de una página web (encabezado, contenido, pie de página y autoría).',
        desarrollo: 'Montaje de la entrada del blog integrando el artículo breve, el gráfico y consejos saludables.',
        cierre: 'Lectura comentada de los blogs entre equipos.',
        evidencia: 'Entrada de blog publicada o maquetada.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },

  // ============================================================================
  // 6.º GRADO · PROYECTOS ADICIONALES (T1B, T2B, T3B)
  // ============================================================================
  {
    id: 'proy-6-t1b',
    codigo: 'PROY-6-T1B',
    grado: 6,
    trimestre: 1,
    titulo: 'Big Data escolar y análisis estadístico en hojas de cálculo',
    preguntaRetadora:
      '¿Cómo se recopilan grandes volúmenes de datos en el mundo actual (Big Data) y cómo analizamos encuestas escolares usando CONTAR, MODA, MEDIA y filtros?',
    objetivoIntegrador:
      'Integra fundamentos de Big Data y funciones estadísticas avanzadas en hoja de cálculo (Informática 6.º) con estadística matemática e informe analítico.',
    asignaturaPrincipalId: 'tecnologia',
    asignaturasArticuladas: [
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Manejo de Programas',
        aporte: 'Concepto de Big Data, formularios digitales, formato condicional, ordenar/filtrar y funciones CONTAR, MODA y MEDIA.',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Estadística y Probabilidad',
        aporte: 'Cálculo e interpretación de medidas de tendencia central (media, mediana, moda) en problemas reales.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Redacción de conclusiones objetivas y reporte ejecutivo de resultados estadísticos.',
      },
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Dinámica e Interacción del Ser Humano con el Ambiente',
        aporte: 'Uso ético de encuestas sobre movilidad, uso del tiempo o hábitos comunitarios.',
      },
    ],
    ejeTransversal: 'Educación en Población y Convivencia Pacífica',
    competencias: [
      'Tratamiento de la Información y Competencia Digital',
      'Pensamiento Lógico-Matemático',
      'Aprender a Aprender',
    ],
    dfaClave: [
      'Explica qué es Big Data y cómo las organizaciones transforman datos masivos en decisiones.',
      'Utiliza funciones estadísticas (CONTAR, MODA, MEDIA), filtros y formato condicional para analizar información.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Big Data (características y aplicaciones); formato condicional, ordenación/filtrado; funciones CONTAR, MODA y MEDIA.',
      procedimental:
        'Diseño de formulario/encuesta, limpieza de base de datos en hoja de cálculo, aplicación de fórmulas y presentación ejecutiva.',
      actitudinal:
        'Rigor analítico, ética en el manejo de datos personales (anonimato) y pensamiento crítico.',
    },
    productoFinal:
      'Tablero estadístico en hoja de cálculo con formato condicional, filtros aplicados e informe de hallazgos.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Hoja de cálculo (Excel / LibreOffice Calc / Google Sheets)',
      'Formulario digital o boletas estandarizadas de encuesta anónima',
      'Casos breves de aplicación de Big Data (clima, transporte, salud pública)',
    ],
    criteriosEvaluacion: [
      'Aplica correctamente las funciones CONTAR, MODA y PROMEDIO/MEDIA sobre un rango de datos.',
      'Configura formato condicional y filtros útiles para resaltar tendencias o valores extremos.',
      'Interpreta los resultados respetando la privacidad de los encuestados.',
    ],
    etapas: [
      {
        semana: 1,
        fase: '¿Qué es Big Data? y diseño del formulario',
        inicio: 'Análisis de ejemplos reales: cómo Waze o los hospitales analizan miles de datos en tiempo real.',
        desarrollo: 'Diseño de encuesta escolar anónima (hábitos de lectura, traslado o reciclaje) y recolección de al menos 30 respuestas.',
        cierre: 'Verificación ética: eliminar nombres para proteger privacidad.',
        evidencia: 'Base de datos bruta recolectada.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Análisis con funciones avanzadas y filtros',
        inicio: 'Taller práctico de funciones CONTAR, MODA y PROMEDIO, más ordenación y filtrado de columnas.',
        desarrollo: 'Aplicación de formato condicional por umbrales y creación de gráfico resumen.',
        cierre: 'Validación manual de al menos un cálculo de media y moda.',
        evidencia: 'Libro de hoja de cálculo con análisis completo.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Informe ejecutivo y toma de decisiones',
        inicio: 'Redacción en equipo de 3 recomendaciones concretas basadas en la evidencia numérica.',
        desarrollo: 'Presentación oral del tablero ante el grupo comparando Big Data global con datos locales.',
        cierre: 'Reflexión sobre el valor de decidir con datos reales y no rumores.',
        evidencia: 'Informe ejecutivo y presentación de tablero.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-6-t2b',
    codigo: 'PROY-6-T2B',
    grado: 6,
    trimestre: 2,
    titulo: 'Videojuegos por bloques y salud preventiva integral',
    preguntaRetadora:
      '¿Cómo diseñar y programar un videojuego de circuito de obstáculos donde el jugador supere retos para mantener un cuerpo sano?',
    objetivoIntegrador:
      'Articula diseño y programación de videojuegos por bloques con sensores/variables (Informática 6.º) con fisiología preventiva y educación física.',
    asignaturaPrincipalId: 'tecnologia',
    asignaturasArticuladas: [
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Lógica y Programación',
        aporte: 'Programación avanzada en bloques (bucles, condición, sensores) y diseño de videojuegos (personajes, sonidos, escenarios).',
      },
      {
        asignaturaId: 'naturales',
        asignaturaNombre: 'Ciencias Naturales',
        area: 'Los Seres Vivos y sus Funciones',
        aporte: 'Sistema inmunológico, vacunación, hidratación y prevención de enfermedades transmisibles y crónicas.',
      },
      {
        asignaturaId: 'edfisica',
        asignaturaNombre: 'Educación Física',
        area: 'Fisiología e Higiene de la Actividad Física',
        aporte: 'Beneficios del ejercicio aeróbico, frecuencia cardíaca y pausas activas frente al sedentarismo.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Redacción de manual de jugador, reglas claras y retroalimentación educativa dentro del juego.',
      },
    ],
    ejeTransversal: 'Educación para la Salud y Nutrición',
    competencias: [
      'Tratamiento de la Información y Competencia Digital',
      'Conocimiento e Interacción con el Mundo Físico',
      'Emprendedurismo',
    ],
    dfaClave: [
      'Diseña y programa un prototipo de videojuego integrando escenarios, sonidos, bucles y sensores condicionales.',
      'Explica medidas concretas de prevención de enfermedades y promoción de actividad física diaria.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Componentes de videojuegos y sensores en bloques; sistema inmunológico y salud preventiva; pausas activas.',
      procedimental:
        'Diseño de niveles y reglas, programación del prototipo con puntaje/vidas y prueba de usabilidad entre compañeros.',
      actitudinal:
        'Creatividad lógica, perseverancia ante fallos de código y estilo de vida activo.',
    },
    productoFinal:
      'Prototipo de videojuego educativo "Misión Cuerpo Sano" en bloques con manual de usuario y guía de salud.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Entorno de programación por bloques (Scratch o equivalente)',
      'Plantilla de diseño de videojuego (GDD básico: personaje, meta, obstáculos, puntaje)',
      'Material informativo sobre hábitos saludables y sistema inmune',
    ],
    criteriosEvaluacion: [
      'El videojuego incluye personaje controlable, obstáculos, sonidos y condición de victoria o reinicio.',
      'Integra correctamente contenidos reales de prevención en salud dentro de los retos o mensajes del juego.',
      'Redacta instrucciones claras y acepta sugerencias de mejora tras la prueba entre pares.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Diseño del juego y reto de salud',
        inicio: 'Análisis de componentes de un videojuego (mecánica, escenario, personaje, objetivo, reglas).',
        desarrollo: 'Elaboración del diseño en papel integrando obstáculos (sedentarismo, comida ultraprocesada) y bonos (agua, frutas, vacuna).',
        cierre: 'Validación científica de los mensajes de salud incluidos.',
        evidencia: 'Hoja de diseño del videojuego.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Programación de sensores y niveles',
        inicio: 'Demostración de sensores ("tocando color / tocando objeto") y variables de puntaje.',
        desarrollo: 'Programación del circuito de obstáculos con bucles, condicionales y efectos de sonido.',
        cierre: 'Depuración técnica comprobando que el puntaje sume y reinicie correctamente.',
        evidencia: 'Prototipo programado funcional.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Arcade educativo de 6.º Grado',
        inicio: 'Redacción final del manual breve de controles y pausas activas entre partidas.',
        desarrollo: 'Sesión de prueba cruzada ("beta testing") donde compañeros juegan y evalúan jugabilidad y aprendizaje.',
        cierre: 'Pausa activa guiada de 5 minutos y cierre reflexivo.',
        evidencia: 'Videojuego final, manual y ficha de pruebas.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-6-t3b',
    codigo: 'PROY-6-T3B',
    grado: 6,
    trimestre: 3,
    titulo: 'Redes, nube colaborativa y anuario de egreso',
    preguntaRetadora:
      '¿Cómo funcionan las redes de computadoras y las herramientas en la nube para crear en equipo nuestro anuario de egreso de Primaria?',
    objetivoIntegrador:
      'Integra arquitectura de redes e intercambio seguro en la nube (Informática 6.º) con escritura reflexiva, artes visuales y proyecto de vida.',
    asignaturaPrincipalId: 'tecnologia',
    asignaturasArticuladas: [
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Comunicación y Ciudadanía Digital',
        aporte: 'Topologías y dispositivos de red (switch, módem, cables), conectividad móvil y uso seguro de carpetas en la nube.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Apreciación y Creación Literaria',
        aporte: 'Redacción de crónicas escolares, semblanzas y carta de despedida de 6.º grado con corrección estilística.',
      },
      {
        asignaturaId: 'artistica',
        asignaturaNombre: 'Expresiones Artísticas',
        area: 'Artes Plásticas',
        aporte: 'Maquetación visual, fotografía escolar autorizada y diseño de portada conmemorativa.',
      },
      {
        asignaturaId: 'religion',
        asignaturaNombre: 'Religión, Moral y Valores',
        area: 'Comunidad y Servicio',
        aporte: 'Gratitud hacia docentes y familias, ética en redes sociales y metas responsables hacia Premedia.',
      },
    ],
    ejeTransversal: 'Educación en Valores y Derechos Humanos',
    competencias: [
      'Tratamiento de la Información y Competencia Digital',
      'Comunicativa',
      'Socioemocional',
    ],
    dfaClave: [
      'Representa los componentes y topologías básicas de una red de computadoras y utiliza la nube con permisos seguros.',
      'Produce textos conmemorativos y composiciones visuales coherentes expresando gratitud y proyección personal.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Redes de computadoras (topologías y dispositivos); herramientas en la nube y ética en redes sociales; crónica y semblanza.',
      procedimental:
        'Maqueta de red escolar, intercambio organizado de archivos en carpeta compartida y edición colaborativa del anuario.',
      actitudinal:
        'Responsabilidad al compartir información ajena, gratitud y compañerismo en el cierre de ciclo.',
    },
    productoFinal:
      'Maqueta explicativa de red escolar y Anuario Digital/Impreso de Egreso "Generación 6.º Grado".',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Material reciclado o simulador para maqueta de topología de red (estrella, bus, anillo)',
      'Carpeta compartida en la nube con permisos restringidos al grupo o repositorio local organizado',
      'Plantilla de semblanzas, fotos escolares autorizadas y crónicas',
    ],
    criteriosEvaluacion: [
      'Identifica los dispositivos de red (módem, switch, tarjeta de red, cableado) y su función en la maqueta.',
      'Organiza y comparte archivos respetando permisos de privacidad y nombres de archivo ordenados.',
      'Redacta su crónica o semblanza sin errores graves y con mensaje respetuoso hacia sus compañeros.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Arquitectura de red y organización en la nube',
        inicio: 'Observación de cómo viajan los datos desde el laboratorio escolar hasta internet.',
        desarrollo: 'Construcción de maqueta de red en equipos y creación de estructura ordenada de carpetas compartidas.',
        cierre: 'Debate sobre uso seguro y permisos en redes sociales y servicios en la nube.',
        evidencia: 'Maqueta de red escolar y estructura de carpetas.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Crónicas, semblanzas y diseño visual',
        inicio: 'Taller de redacción afectiva y respetuosa de recuerdos escolares y metas hacia 7.º grado.',
        desarrollo: 'Redacción y edición colaborativa de páginas del anuario integrando textos y arte visual.',
        cierre: 'Revisión ética: verificar que nadie sea ridiculizado y todos estén incluidos.',
        evidencia: 'Páginas del anuario editadas y revisadas.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Presentación del anuario de despedida',
        inicio: 'Compilación final de todas las secciones y descarga de copia de respaldo.',
        desarrollo: 'Presentación del anuario ante el grupo y lectura de mensajes de gratitud a docentes y familias.',
        cierre: 'Brindis simbólico y cierre emotivo de la etapa primaria.',
        evidencia: 'Anuario completo compilado y sustentación.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
];
