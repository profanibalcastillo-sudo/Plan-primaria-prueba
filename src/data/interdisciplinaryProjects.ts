import { ProyectoInterdisciplinario } from '../types/meduca';
import { PROYECTOS_INTERDISCIPLINARIOS_EXTRA } from './interdisciplinaryProjectsExtra';

const PROYECTOS_INTERDISCIPLINARIOS_BASE: ProyectoInterdisciplinario[] = [
  // ============================================================================
  // 1.º GRADO (3 PROYECTOS · I, II Y III TRIMESTRE)
  // ============================================================================
  {
    id: 'proy-1-t1',
    codigo: 'PROY-1-T1',
    grado: 1,
    trimestre: 1,
    titulo: 'Mi escuela saludable y segura',
    preguntaRetadora:
      '¿Cómo podemos cuidar nuestro cuerpo, mantener limpia nuestra aula y convivir con respeto todos los días?',
    objetivoIntegrador:
      'Integra hábitos de higiene, normas de convivencia escolar y expresión oral/gráfica inicial para promover un aula saludable y segura.',
    asignaturaPrincipalId: 'naturales',
    asignaturasArticuladas: [
      {
        asignaturaId: 'naturales',
        asignaturaNombre: 'Ciencias Naturales',
        area: 'Ciencias de la Vida',
        aporte: 'Identificación de partes externas del cuerpo, órganos de los sentidos y hábitos de higiene personal.',
      },
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Interacción del Ser Humano con el Ambiente Natural y Social',
        aporte: 'Construcción de acuerdos de convivencia, respeto de turnos y cuidado del salón.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Fórmulas de cortesía, vocabulario cotidiano y rotulación de carteles con vocales y sílabas iniciales.',
      },
      {
        asignaturaId: 'edfisica',
        asignaturaNombre: 'Educación Física',
        area: 'Fisiología e Higiene para la Salud y la Actividad Física',
        aporte: 'Lavado correcto de manos, hidratación después del juego y postura corporal saludable.',
      },
    ],
    ejeTransversal: 'Educación para la Salud y Nutrición',
    competencias: [
      'Conocimiento e Interacción con el Mundo Físico',
      'Comunicativa',
      'Social y Ciudadana',
    ],
    dfaClave: [
      'Practica hábitos básicos de higiene personal y cuidado del entorno escolar.',
      'Expresa ideas y normas de convivencia con claridad y respeto hacia sus compañeros.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Partes del cuerpo e higiene personal; normas de convivencia en el aula; rótulos y palabras cortas de cortesía.',
      procedimental:
        'Recorrido diagnóstico por el aula, demostración práctica de lavado de manos, dibujo y rotulación de normas.',
      actitudinal:
        'Responsabilidad compartida por el aseo del salón y trato amable hacia todos los compañeros.',
    },
    productoFinal:
      'Mural ilustrado del aula "Nuestra Escuela Saludable y Segura" con acuerdos gráficos de higiene y convivencia.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Papel manila o cartulina',
      'Jabón, agua y toalla limpia',
      'Láminas del cuerpo humano',
      'Crayones, marcadores y tarjetas de palabras',
    ],
    criteriosEvaluacion: [
      'Demuestra los pasos correctos del lavado de manos y explica su importancia.',
      'Participa en la elaboración de un cartel con dibujo y palabra clave legible.',
      'Respeta turnos al exponer su norma de convivencia ante el grupo.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Exploración del aula y del cuerpo',
        inicio: 'Recorrido guiado por el salón identificando zonas seguras y rincones que requieren orden.',
        desarrollo: 'Dinámica de los sentidos y taller práctico de lavado de manos con canción guía.',
        cierre: 'Lluvia de ideas oral sobre 4 hábitos que mantienen el aula limpia y sana.',
        evidencia: 'Dibujo diagnóstico de su hábito de higiene favorito.',
        instrumento: 'Guía de observación',
      },
      {
        semana: 2,
        fase: 'Producción de carteles y normas',
        inicio: 'Lectura guiada de tarjetas visuales con palabras clave (agua, jabón, orden, gracias).',
        desarrollo: 'En parejas ilustran una norma de salud o convivencia y copian o completan su rótulo.',
        cierre: 'Ensayo breve en parejas para explicar qué significa su lámina.',
        evidencia: 'Lámina ilustrada y rotulada por pareja.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 3,
        fase: 'Montaje del mural y socialización',
        inicio: 'Organización colectiva de las láminas en el mural del aula.',
        desarrollo: 'Presentación oral breve de cada equipo mostrando su compromiso diario.',
        cierre: 'Firma simbólica con huella de color comprometiéndose a cuidar el aula.',
        evidencia: 'Mural colectivo terminado y exposición oral breve.',
        instrumento: 'Escala estimativa',
      },
    ],
  },
  {
    id: 'proy-1-t2',
    codigo: 'PROY-1-T2',
    grado: 1,
    trimestre: 2,
    titulo: 'Cuentos, semillas y números del huerto',
    preguntaRetadora:
      '¿Qué necesitan las semillas para germinar y cómo podemos contar, medir y narrar su crecimiento?',
    objetivoIntegrador:
      'Relaciona la observación científica de la germinación con el conteo numérico, la medición básica y la narración ilustrada.',
    asignaturaPrincipalId: 'naturales',
    asignaturasArticuladas: [
      {
        asignaturaId: 'naturales',
        asignaturaNombre: 'Ciencias Naturales',
        area: 'Ciencias de la Vida',
        aporte: 'Necesidades básicas de las plantas (agua, luz, suelo) y observación del proceso de germinación.',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Aritmética',
        aporte: 'Conteo de semillas hasta 50, suma de brotes y medición no convencional con palitos o clips.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Apreciación y Creación Literaria',
        aporte: 'Lectura de cuento sobre semillas y creación de una historia corta secuenciada en 3 escenas.',
      },
      {
        asignaturaId: 'artistica',
        asignaturaNombre: 'Expresiones Artísticas',
        area: 'Creatividad y Artes Visuales',
        aporte: 'Elaboración y decoración con material reutilizado de los envases del semillero y del álbum ilustrado.',
      },
    ],
    ejeTransversal: 'Educación Ambiental y Desarrollo Sostenible',
    competencias: [
      'Conocimiento e Interacción con el Mundo Físico',
      'Pensamiento Lógico-Matemático',
      'Comunicativa',
    ],
    dfaClave: [
      'Identifica los cambios observables en el crecimiento de una planta a partir de la semilla.',
      'Resuelve conteos y comparaciones sencillas de longitud usando unidades concretas.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Partes de la planta y germinación; conteo y comparación de cantidades; secuencia narrativa (inicio, desarrollo, final).',
      procedimental:
        'Siembra de semilla de poroto o maíz en envase reciclado, registro semanal de conteo/medida e ilustración de diario.',
      actitudinal:
        'Cuidado paciente de los seres vivos y valoración del trabajo agrícola familiar.',
    },
    productoFinal:
      'Germinador escolar etiquetado y mini-álbum ilustrado "Diario de mi semilla" con registros de conteo y cuento breve.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Semillas de poroto o maíz',
      'Vasos plásticos reutilizados y algodón o tierra abonada',
      'Clips o palitos de paleta para medir',
      'Hojas blancas engrapadas en formato álbum',
    ],
    criteriosEvaluacion: [
      'Prepara su germinador y explica qué necesita la semilla para crecer.',
      'Registra correctamente la cantidad de semillas o altura del brote en unidades no convencionales.',
      'Ordena al menos tres dibujos que narran el cambio de su planta.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Siembra y predicción inicial',
        inicio: 'Lectura en voz alta de un cuento corto sobre una semilla viajera.',
        desarrollo: 'Conteo de semillas por equipo y preparación del germinador en envases reutilizados.',
        cierre: 'Dibujo de predicción: ¿Cómo se verá nuestra semilla en una semana?',
        evidencia: 'Germinador sembrado y página 1 del diario.',
        instrumento: 'Guía de observación',
      },
      {
        semana: 2,
        fase: 'Observación y medición',
        inicio: 'Observación con lupa de los primeros brotes y comparación con la predicción.',
        desarrollo: 'Medición de la altura del tallo usando clips o palitos y suma total de brotes por mesa.',
        cierre: 'Registro escrito de palabras cortas (raíz, tallo, hoja) junto al dibujo.',
        evidencia: 'Tabla gráfica de conteo y medición semanal.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 3,
        fase: 'Cuento final y exposición',
        inicio: 'Ordenamiento cronológico de las 3 escenas del crecimiento de la planta.',
        desarrollo: 'Decoración de la portada del álbum y ensayo oral en parejas.',
        cierre: 'Exhibición de plantas y lectura de cuentos cortos del huerto.',
        evidencia: 'Álbum ilustrado "Diario de mi semilla".',
        instrumento: 'Escala estimativa',
      },
    ],
  },
  {
    id: 'proy-1-t3',
    codigo: 'PROY-1-T3',
    grado: 1,
    trimestre: 3,
    titulo: 'Panamá en colores, ritmos y tradiciones',
    preguntaRetadora:
      '¿Cómo celebramos los símbolos patrios y las tradiciones folclóricas de nuestra comunidad panameña?',
    objetivoIntegrador:
      'Fortalece la identidad nacional panameña articulando símbolos patrios, expresión artística, rondas folclóricas y valores cívicos.',
    asignaturaPrincipalId: 'sociales',
    asignaturasArticuladas: [
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Acontecimientos Cívicos, Ciudadanos e Históricos de los Pueblos',
        aporte: 'Reconocimiento respetuoso de la Bandera Nacional, Escudo, Himno y fechas patrias de noviembre.',
      },
      {
        asignaturaId: 'artistica',
        asignaturaNombre: 'Expresiones Artísticas',
        area: 'Lenguaje Corporal en la Danza y Expresión Teatral',
        aporte: 'Elaboración de artesanía sencilla en papel y acompañamiento rítmico con palmas o claves.',
      },
      {
        asignaturaId: 'edfisica',
        asignaturaNombre: 'Educación Física',
        area: 'Bailes y Danzas Folklóricos',
        aporte: 'Desplazamientos básicos en ronda y coordinación rítmica de pasos folclóricos infantiles.',
      },
      {
        asignaturaId: 'religion',
        asignaturaNombre: 'Religión, Moral y Valores',
        area: 'Familia, Comunidad, Escuela e Iglesia',
        aporte: 'Actitudes de respeto durante los actos cívicos y gratitud por la comunidad.',
      },
    ],
    ejeTransversal: 'Cultura Nacional y Folklore Panameño',
    competencias: [
      'Cultural y Artística',
      'Social y Ciudadana',
      'Comunicativa',
    ],
    dfaClave: [
      'Identifica los símbolos patrios de la República de Panamá y demuestra respeto durante su uso.',
      'Participa en rondas y expresiones rítmicas tradicionales siguiendo el pulso grupal.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Símbolos patrios panameños; elementos básicos del folclore local; valores de respeto y pertenencia.',
      procedimental:
        'Confección de banderín patrio con figuras geométricas, práctica de ronda folclórica y recitación coral.',
      actitudinal:
        'Amor por la patria, respeto en las formaciones cívicas y alegría al compartir tradiciones.',
    },
    productoFinal:
      'Muestra cultural infantil "Mi Pequeño Panamá" con banderines confeccionados, copla coral y ronda folclórica.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Papel construcción rojo, azul y blanco',
      'Palitos de madera o carrizos seguros',
      'Audio de tamborito o punto infantil',
      'Claves o maracas elaboradas con material reciclado',
    ],
    criteriosEvaluacion: [
      'Nombra correctamente los colores y significado básico de la Bandera Nacional.',
      'Mantiene el ritmo básico y respeto espacial durante la ronda grupal.',
      'Colabora con orden y entusiasmo en la confección del trabajo artístico.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Nuestros símbolos patrios',
        inicio: 'Observación guiada de la Bandera Nacional y conversación sobre cómo saludarla con respeto.',
        desarrollo: 'Armado de banderín patrio recortando y pegando rectángulos y estrellas con guía.',
        cierre: 'Repaso oral de valores de respeto hacia los símbolos de Panamá.',
        evidencia: 'Banderín elaborado con proporciones básicas correctas.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Ritmos y coplas panameñas',
        inicio: 'Audición de música folclórica panameña marcando el pulso con las palmas.',
        desarrollo: 'Ensayo de ronda folclórica infantil y memorización de una copla o rima corta.',
        cierre: 'Reflexión sobre el trabajo en equipo para que la ronda salga coordinada.',
        evidencia: 'Participación rítmica en ensayo de ronda.',
        instrumento: 'Guía de observación',
      },
      {
        semana: 3,
        fase: 'Muestra cultural del grado',
        inicio: 'Ambientación del aula con los banderines y trabajos artísticos elaborados.',
        desarrollo: 'Presentación de la ronda folclórica y lectura coral de la copla aprendida.',
        cierre: 'Círculo de cierre compartiendo qué tradición panameña disfrutan más en familia.',
        evidencia: 'Presentación cultural grupal "Mi Pequeño Panamá".',
        instrumento: 'Escala estimativa',
      },
    ],
  },

  // ============================================================================
  // 2.º GRADO (3 PROYECTOS · I, II Y III TRIMESTRE)
  // ============================================================================
  {
    id: 'proy-2-t1',
    codigo: 'PROY-2-T1',
    grado: 2,
    trimestre: 1,
    titulo: 'Detectives de la lonchera saludable',
    preguntaRetadora:
      '¿Cómo elegir alimentos nutritivos de nuestra comunidad y calcular el costo de una merienda saludable?',
    objetivoIntegrador:
      'Combina clasificación de alimentos, operaciones con dinero en balboas y redacción de instrucciones breves para promover meriendas sanas.',
    asignaturaPrincipalId: 'naturales',
    asignaturasArticuladas: [
      {
        asignaturaId: 'naturales',
        asignaturaNombre: 'Ciencias Naturales',
        area: 'Ciencias de la Vida',
        aporte: 'Clasificación de alimentos según su función (energéticos, constructores, reguladores) e higiene.',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Sistema de Medidas',
        aporte: 'Uso de monedas y precios sencillos en balboas/centésimos para sumar el costo de una merienda.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Redacción de listas de ingredientes y oraciones imperativas breves en formato receta.',
      },
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Interacción del Ser Humano con el Ambiente Natural y Social',
        aporte: 'Alimentos producidos en la comunidad y hábitos familiares de consumo saludable evitando envases desechables.',
      },
    ],
    ejeTransversal: 'Educación para la Salud y Nutrición',
    competencias: [
      'Conocimiento e Interacción con el Mundo Físico',
      'Pensamiento Lógico-Matemático',
      'Autonomía e Iniciativa Personal',
      'Emprendimiento',
    ],
    dfaClave: [
      'Distingue alimentos naturales nutritivos de productos ultraprocesados para su bienestar.',
      'Resuelve sumas y restas cotidianas utilizando monedas nacionales de hasta un balboa.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Grupos de alimentos e higiene; monedas panameñas y precios; estructura básica de la receta.',
      procedimental:
        'Clasificación de empaques y alimentos locales, cálculo de presupuesto en tiendita simulada y redacción de receta.',
      actitudinal:
        'Preferencia por alimentos frescos de la región y consumo responsable.',
    },
    productoFinal:
      'Recetario ilustrado del grupo "Loncheras Saludables de 2.º Grado" con costo estimado en balboas.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Recortes o láminas de frutas y alimentos locales',
      'Monedas didácticas de 1, 5, 10, 25 y 50 centésimos',
      'Plantillas de receta ilustrada',
    ],
    criteriosEvaluacion: [
      'Clasifica correctamente alimentos saludables y justifica su elección.',
      'Suma con exactitud el costo de 3 ingredientes en centésimos o balboas.',
      'Redacta una receta breve con título, ingredientes y pasos ordenados.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Exploración nutricional',
        inicio: 'Análisis grupal de qué traemos habitualmente en la lonchera y clasificación por colores.',
        desarrollo: 'Identificación de alimentos constructores, energéticos y reguladores disponibles en Panamá.',
        cierre: 'Selección de una fruta o alimento natural favorito para investigar su precio.',
        evidencia: 'Cuadro clasificado de alimentos.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'La tiendita matemática',
        inicio: 'Presentación de precios reales de frutas, queso, pan, agua y golosinas.',
        desarrollo: 'Simulación de compra calculando el total y el vuelto con monedas didácticas.',
        cierre: 'Comparación entre el costo de una merienda natural y una procesada.',
        evidencia: 'Hoja de cálculo de presupuesto de merienda.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Edición y feria del recetario',
        inicio: 'Redacción final e ilustración de cada ficha de receta saludable.',
        desarrollo: 'Armado del recetario del salón y exposición breve por equipos.',
        cierre: 'Degustación o muestra simbólica de meriendas saludables con frutas locales.',
        evidencia: 'Ficha de receta completa integrada al recetario.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-2-t2',
    codigo: 'PROY-2-T2',
    grado: 2,
    trimestre: 2,
    titulo: 'Guardianes del agua y la vida en el barrio',
    preguntaRetadora:
      '¿Cómo circula el agua en la naturaleza y qué acciones concretas podemos tomar para protegerla en casa y la escuela?',
    objetivoIntegrador:
      'Articula el conocimiento del ciclo del agua y los hábitats locales con la creación de mensajes gráficos de conservación ambiental.',
    asignaturaPrincipalId: 'naturales',
    asignaturasArticuladas: [
      {
        asignaturaId: 'naturales',
        asignaturaNombre: 'Ciencias Naturales',
        area: 'Ciencias Físicas y Químicas',
        aporte: 'Estados del agua (líquido, sólido, gaseoso) y protección de fuentes hídricas.',
      },
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Interacción del Ser Humano con el Ambiente Natural y Social',
        aporte: 'Uso responsable del agua en la comunidad y cuidado de quebradas o ríos cercanos.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comprensión Lectora',
        aporte: 'Lectura de textos informativos breves sobre el agua y redacción de lemas preventivos.',
      },
      {
        asignaturaId: 'artistica',
        asignaturaNombre: 'Expresiones Artísticas',
        area: 'Creatividad y Artes Visuales',
        aporte: 'Elaboración de maqueta o afiche con materiales reciclados representando el ciclo del agua.',
      },
    ],
    ejeTransversal: 'Educación Ambiental y Desarrollo Sostenible',
    competencias: [
      'Conocimiento e Interacción con el Mundo Físico',
      'Social y Ciudadana',
      'Cultural y Artística',
    ],
    dfaClave: [
      'Describe los cambios de estado del agua en la naturaleza y su importancia para los seres vivos.',
      'Propone acciones cotidianas verificables para evitar el desperdicio de agua.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Estados y ciclo del agua; uso comunitario del recurso hídrico; el afiche informativo y su mensaje.',
      procedimental:
        'Experimento demostrativo de evaporación/condensación, diseño de afiches y armado de maqueta grupal.',
      actitudinal:
        'Compromiso activo por cerrar llaves y evitar la contaminación del entorno.',
    },
    productoFinal:
      'Campaña escolar "Guardianes del Agua" con maqueta del ciclo hídrico y afiches colocados cerca de los grifos del centro.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Frasco transparente, agua tibia, hielo y plato (demostración docente)',
      'Cartulina reciclada, tapas plásticas y témperas',
      'Lectura corta sobre ríos de Panamá',
    ],
    criteriosEvaluacion: [
      'Explica con sus palabras qué ocurre durante la evaporación y la lluvia.',
      'Redacta un lema claro sin errores ortográficos básicos sobre el ahorro de agua.',
      'Participa responsablemente en la construcción de la maqueta o afiche.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Indagación sobre el agua',
        inicio: 'Observación de una bolsa o frasco sellado al sol para descubrir cómo sube y cae el agua.',
        desarrollo: 'Lectura dialogada sobre de dónde viene el agua que llega a la escuela y cómo evitar fugas.',
        cierre: 'Inspección rápida de los grifos de la escuela para detectar desperdicios.',
        evidencia: 'Esquema rotulado del ciclo del agua.',
        instrumento: 'Guía de observación',
      },
      {
        semana: 2,
        fase: 'Diseño de campaña y maqueta',
        inicio: 'Creación de frases cortas de impacto para cuidar el agua.',
        desarrollo: 'Elaboración de afiches y maqueta por subgrupos usando material reutilizable.',
        cierre: 'Revisión grupal de ortografía y claridad visual de los mensajes.',
        evidencia: 'Afiche informativo terminado.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 3,
        fase: 'Colocación y brigada escolar',
        inicio: 'Ubicación estratégica de los afiches en pasillos y fuentes de agua.',
        desarrollo: 'Presentación de la maqueta ante otro grupo de primer ciclo.',
        cierre: 'Evaluación del compromiso semanal de cuidado del agua en casa y aula.',
        evidencia: 'Exposición de maqueta y campaña instalada.',
        instrumento: 'Escala estimativa',
      },
    ],
  },
  {
    id: 'proy-2-t3',
    codigo: 'PROY-2-T3',
    grado: 2,
    trimestre: 3,
    titulo: 'Mapa vivo de mi distrito y sus oficios',
    preguntaRetadora:
      '¿Qué lugares, instituciones y oficios hacen funcionar a nuestro distrito y cómo nos orientamos en él?',
    objetivoIntegrador:
      'Integra nociones espaciales y figuras geométricas con el reconocimiento de instituciones comunitarias, oficios y expresión oral.',
    asignaturaPrincipalId: 'sociales',
    asignaturasArticuladas: [
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Naturaleza y Sociedad en el Espacio',
        aporte: 'Puntos cardinales básicos, instituciones del corregimiento/distrito y oficios de la comunidad.',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Geometría',
        aporte: 'Representación de calles, plazas y edificios mediante rectas, triángulos, cuadrados y rectángulos.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Formulación de preguntas sencillas para entrevista a un trabajador o familiar de la comunidad.',
      },
      {
        asignaturaId: 'religion',
        asignaturaNombre: 'Religión, Moral y Valores',
        area: 'Familia, Comunidad, Escuela e Iglesia',
        aporte: 'Respeto y gratitud hacia todos los oficios que sirven al bien común.',
      },
    ],
    ejeTransversal: 'Educación en Valores y Derechos Humanos',
    competencias: [
      'Social y Ciudadana',
      'Pensamiento Lógico-Matemático',
      'Comunicativa',
    ],
    dfaClave: [
      'Ubica lugares de referencia de su comunidad usando puntos cardinales básicos.',
      'Valora la contribución de distintos oficios y profesiones al bienestar colectivo.',
    ],
    contenidosIntegrados: {
      conceptual:
        'El distrito y sus instituciones; puntos cardinales y croquis; polígonos básicos; la entrevista corta.',
      procedimental:
        'Entrevista guiada a un miembro de la comunidad y trazado de croquis geométrico del entorno escolar.',
      actitudinal:
        'Aprecio por el trabajo digno y sentido de pertenencia comunitaria.',
    },
    productoFinal:
      'Plano geométrico del entorno del distrito con tarjetas de oficios entrevistados.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Pliego de cartón o cartulina cuadriculada',
      'Regla y figuras geométricas recortables',
      'Guía impresa de 3 preguntas de entrevista',
    ],
    criteriosEvaluacion: [
      'Ubica al menos cuatro puntos de referencia respecto a la escuela usando norte, sur, este y oeste.',
      'Identifica correctamente las figuras geométricas utilizadas en su croquis.',
      'Presenta oralmente la información obtenida en su entrevista breve.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Orientación y exploración del entorno',
        inicio: 'Juego en el patio ubicando por dónde sale el sol para reconocer Este y Oeste.',
        desarrollo: 'Listado de instituciones cercanas (escuela, centro de salud, parque, corregiduría) y sus servicios.',
        cierre: 'Preparación de 3 preguntas para entrevistar a un trabajador del barrio o familiar.',
        evidencia: 'Guion de entrevista y lista de instituciones.',
        instrumento: 'Guía de observación',
      },
      {
        semana: 2,
        fase: 'Construcción del plano geométrico',
        inicio: 'Asociación de techos, canchas y cuadras con cuadrados, rectángulos y triángulos.',
        desarrollo: 'Dibujo grupal del croquis del entorno escolar indicando puntos cardinales y símbolos.',
        cierre: 'Revisión de ubicación relativa (arriba/norte, derecha/este, cerca/lejos).',
        evidencia: 'Croquis rotulado en cartulina.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 3,
        fase: 'Galería de oficios de mi distrito',
        inicio: 'Colocación de fichas ilustradas de los oficios alrededor del plano.',
        desarrollo: 'Relato oral de cada estudiante agradeciendo la labor del oficio investigado.',
        cierre: 'Reflexión sobre cómo cada persona ayuda a construir una comunidad justa.',
        evidencia: 'Plano integrado con tarjetas de entrevista y exposición.',
        instrumento: 'Escala estimativa',
      },
    ],
  },

  // ============================================================================
  // 3.º GRADO (3 PROYECTOS · I, II Y III TRIMESTRE)
  // ============================================================================
  {
    id: 'proy-3-t1',
    codigo: 'PROY-3-T1',
    grado: 3,
    trimestre: 1,
    titulo: 'Compostera escolar y geometría del huerto',
    preguntaRetadora:
      '¿Cómo podemos transformar residuos orgánicos en abono fértil y diseñar canteros calculando su perímetro?',
    objetivoIntegrador:
      'Une el estudio de suelos y compostaje con la medición de perímetros en centímetros/metros y la redacción de manuales instructivos.',
    asignaturaPrincipalId: 'tecnologia',
    asignaturasArticuladas: [
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Agricultura — Ambiente y Agricultura Sostenible',
        aporte: 'Clasificación de residuos orgánicos y montaje de compostera escolar por capas.',
      },
      {
        asignaturaId: 'naturales',
        asignaturaNombre: 'Ciencias Naturales',
        area: 'Ciencias de la Vida',
        aporte: 'Descomposición orgánica, organismos del suelo y conservación de la fertilidad.',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Sistema de Medidas',
        aporte: 'Medición exacta con cinta métrica en centímetros y cálculo de perímetro de cajas o canteros.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Redacción de instructivo secuenciado con verbos de acción para usar la compostera.',
      },
    ],
    ejeTransversal: 'Educación Ambiental y Desarrollo Sostenible',
    competencias: [
      'Conocimiento e Interacción con el Mundo Físico',
      'Pensamiento Lógico-Matemático',
      'Aprender a Aprender',
    ],
    dfaClave: [
      'Calcula el perímetro de polígonos sencillos midiendo sus lados con precisión.',
      'Aplica prácticas sostenibles de manejo de residuos orgánicos en su escuela.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Compostaje y tipos de suelo; perímetro de rectángulos y cuadrados; estructura del texto instructivo.',
      procedimental:
        'Medición del área de siembra, armado de compostera por capas y registro semanal de temperatura/humedad.',
      actitudinal:
        'Cultura de cero desperdicio y colaboración en tareas prácticas del huerto.',
    },
    productoFinal:
      'Compostera escolar en funcionamiento acompañada de plano con perímetros medidos y guía de uso.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Caja o recipiente perforado reciclado',
      'Restos vegetales de cáscaras, hojas secas y tierra',
      'Cinta métrica o regla escolar',
      'Cartulina plastificada para letreros',
    ],
    criteriosEvaluacion: [
      'Diferencia correctamente residuos orgánicos compostables de plásticos o metales.',
      'Calcula el perímetro del cantero o caja sumando las longitudes medidas.',
      'Redacta pasos claros en orden lógico dentro del instructivo.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Medición y diagnóstico de residuos',
        inicio: 'Auditoría breve de qué tipo de basura genera el salón durante el recreo.',
        desarrollo: 'Medición en centímetros del espacio o caja asignada y cálculo de su perímetro.',
        cierre: 'Diseño del croquis acotado del rincón ecológico.',
        evidencia: 'Croquis con medidas y cálculo de perímetro.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Montaje de la compostera',
        inicio: 'Revisión de la proporción equilibrada entre material seco (marrón) y húmedo (verde).',
        desarrollo: 'Armado de capas en la compostera y redacción del instructivo ilustrado para otros grados.',
        cierre: 'Registro inicial de observaciones en la bitácora del huerto.',
        evidencia: 'Compostera montada e instructivo redactado.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Seguimiento y difusión escolar',
        inicio: 'Volteo y verificación de humedad tras una semana de descomposición.',
        desarrollo: 'Presentación del proyecto a estudiantes de 1.º y 2.º grado explicando cómo separar cáscaras.',
        cierre: 'Balance de aprendizajes ambientales y matemáticos obtenidos.',
        evidencia: 'Bitácora de seguimiento y exposición del instructivo.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-3-t2',
    codigo: 'PROY-3-T2',
    grado: 3,
    trimestre: 2,
    titulo: 'Mi provincia cuenta su historia y relieve',
    preguntaRetadora:
      '¿Cómo se relacionan el relieve, los ríos y el clima de nuestra provincia con su historia y tradiciones?',
    objetivoIntegrador:
      'Articula geografía provincial, historia local, creación de presentaciones digitales y apreciación artística tradicional.',
    asignaturaPrincipalId: 'sociales',
    asignaturasArticuladas: [
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Naturaleza y Sociedad en el Espacio',
        aporte: 'Límites, distritos, accidentes geográficos y hechos históricos clave de la provincia.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Apreciación y Creación Literaria',
        aporte: 'Lectura y reescritura de una leyenda o relato tradicional de la provincia.',
      },
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Herramientas Digitales Creativas',
        aporte: 'Creación de presentación electrónica (3 diapositivas con texto breve, imagen y transiciones) para apoyar la exposición oral.',
      },
      {
        asignaturaId: 'artistica',
        asignaturaNombre: 'Expresiones Artísticas',
        area: 'Creatividad y Artes Visuales',
        aporte: 'Elaboración de mapa en relieve con pasta de sal, plastilina o cartón reciclado.',
      },
    ],
    ejeTransversal: 'Cultura Nacional y Folklore Panameño',
    competencias: [
      'Social y Ciudadana',
      'Tratamiento de la Información y Competencia Digital',
      'Cultural y Artística',
    ],
    dfaClave: [
      'Reconoce las características geográficas e históricas fundamentales de su provincia.',
      'Comunica información organizada en apoyos visuales o digitales respetando reglas de claridad.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Geografía e historia de la provincia; estructura de la leyenda tradicional; diseño limpio de diapositivas.',
      procedimental:
        'Modelado de mapa en relieve, selección de ideas clave y creación de presentación guiada.',
      actitudinal:
        'Orgullo por el patrimonio regional y trabajo colaborativo en equipo.',
    },
    productoFinal:
      'Exposición "Mi Provincia Viva" con mapa en relieve, leyenda ilustrada y presentación de 3 diapositivas o láminas.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Mapa político y físico de la provincia',
      'Cartón, papel maché o plastilina',
      'Computadoras/tabletas o formato de guion gráfico en papel',
    ],
    criteriosEvaluacion: [
      'Señala correctamente ríos, elevaciones o costas principales de la provincia.',
      'Resume la leyenda o dato histórico manteniendo secuencia y ortografía básica.',
      'Diseña láminas o diapositivas legibles sin sobrecarga de texto.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Investigación geográfica e histórica',
        inicio: 'Exploración del mapa de Panamá ubicando la provincia y sus distritos.',
        desarrollo: 'Lectura de datos históricos locales y recopilación de una leyenda tradicional.',
        cierre: 'Bosquejo del mapa provincial en cartón base.',
        evidencia: 'Ficha de datos geográficos e históricos.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Modelado y producción visual',
        inicio: 'Revisión de convenciones de color (azul ríos, verde llanuras, marrón cordilleras).',
        desarrollo: 'Construcción del relieve en mapa y diseño de 3 diapositivas o láminas organizadas.',
        cierre: 'Prueba de exposición por parejas verificando claridad y pronunciación.',
        evidencia: 'Mapa en relieve y borrador de presentación.',
        instrumento: 'Guía de observación',
      },
      {
        semana: 3,
        fase: 'Feria provincial del grado',
        inicio: 'Instalación de mesas expositivas por subgrupos temáticos (relieve, historia, tradiciones).',
        desarrollo: 'Exposición oral apoyada en el mapa y la presentación visual.',
        cierre: 'Autoevaluación grupal sobre qué descubrieron nuevo de su provincia.',
        evidencia: 'Exposición final integrada.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-3-t3',
    codigo: 'PROY-3-T3',
    grado: 3,
    trimestre: 3,
    titulo: 'Circuito vial y juegos tradicionales seguros',
    preguntaRetadora:
      '¿Cómo aplicar el conocimiento de la luz, el sonido y las señales viales en un circuito escolar seguro y recreativo?',
    objetivoIntegrador:
      'Integra propiedades físicas de la luz y el sonido, educación vial, mediciones de tiempo y juegos tradicionales panameños.',
    asignaturaPrincipalId: 'edfisica',
    asignaturasArticuladas: [
      {
        asignaturaId: 'edfisica',
        asignaturaNombre: 'Educación Física',
        area: 'Recreación y Desarrollo Motor',
        aporte: 'Organización de circuitos motrices y rescate de juegos tradicionales panameños en el patio.',
      },
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Interacción del Ser Humano con el Ambiente Natural y Social',
        aporte: 'Normas de educación vial para peatones y pasajeros, y significado de señales de tránsito.',
      },
      {
        asignaturaId: 'naturales',
        asignaturaNombre: 'Ciencias Naturales',
        area: 'Ciencias Físicas y Químicas',
        aporte: 'Propagación de la luz y el sonido aplicados a semáforos, chalecos reflectantes y silbatos.',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Estadística y Probabilidad',
        aporte: 'Registro de tiempos en segundos y elaboración de tabla de frecuencias de puntos en el circuito.',
      },
    ],
    ejeTransversal: 'Educación Vial y Prevención de Riesgos',
    competencias: [
      'Social y Ciudadana',
      'Conocimiento e Interacción con el Mundo Físico',
      'Autonomía e Iniciativa Personal',
    ],
    dfaClave: [
      'Identifica y respeta señales preventivas, reglamentarias e informativas como peatón.',
      'Organiza datos sencillos de actividades prácticas en tablas de conteo y barras.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Señales de tránsito; luz y sonido en la seguridad; reglas de juegos tradicionales; tablas de registro.',
      procedimental:
        'Fabricación de señales viales con cartón, recorrido en circuito práctico y tabulación de resultados.',
      actitudinal:
        'Prudencia en la vía pública, juego limpio y respeto por las reglas.',
    },
    productoFinal:
      'Circuito escolar interactivo de educación vial y juegos tradicionales con tablero estadístico del grado.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Cartón reciclado y pintura para señales viales',
      'Conos o botellas con arena, tiza para pasos peatonales',
      'Cronómetro y tablas de registro impresas',
    ],
    criteriosEvaluacion: [
      'Interpreta correctamente las señales de Alto, Ceda el Paso y Cruce Peatonal.',
      'Explica por qué los colores luminosos o reflectantes mejoran la visibilidad vial.',
      'Completa la tabla estadística con los resultados reales de su equipo.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Ciencia y señales de prevención',
        inicio: 'Observación de cómo reflejan la luz distintos materiales y colores en el aula.',
        desarrollo: 'Clasificación de señales viales (preventivas, reglamentarias, informativas) y confección en cartón.',
        cierre: 'Puesta en común de conductas seguras al cruzar calles frente a la escuela.',
        evidencia: 'Set de señales viales elaboradas por equipo.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Diseño del circuito y reglas de juego',
        inicio: 'Trazado con tiza en el patio de pasos peatonales y estaciones de juegos tradicionales.',
        desarrollo: 'Práctica guiada del circuito midiendo turnos y respetando las señales.',
        cierre: 'Diseño de la tabla de registro de aciertos y tiempos.',
        evidencia: 'Croquis de circuito y tabla de recolección.',
        instrumento: 'Guía de observación',
      },
      {
        semana: 3,
        fase: 'Jornada de circuito seguro',
        inicio: 'Activación de estaciones con roles rotativos (peatón, guía vial, anotador).',
        desarrollo: 'Ejecución del circuito, anotación de datos y graficación simple en el tablero.',
        cierre: 'Compromiso personal de seguridad vial y juego limpio.',
        evidencia: 'Circuito ejecutado y gráfica comparativa del grupo.',
        instrumento: 'Escala estimativa',
      },
    ],
  },

  // ============================================================================
  // 4.º GRADO (3 PROYECTOS · I, II Y III TRIMESTRE)
  // ============================================================================
  {
    id: 'proy-4-t1',
    codigo: 'PROY-4-T1',
    grado: 4,
    trimestre: 1,
    titulo: 'Panamá diverso: 10 provincias y 6 comarcas',
    preguntaRetadora:
      '¿Qué características geográficas, culturales y numéricas distinguen a las 10 provincias y 6 comarcas indígenas de Panamá?',
    objetivoIntegrador:
      'Consolida la división político-administrativa de Panamá (incluyendo Naso Tjër Di) junto con lectura numérica avanzada, folclore y redacción expositiva.',
    asignaturaPrincipalId: 'sociales',
    asignaturasArticuladas: [
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Naturaleza y Sociedad en el Espacio',
        aporte: 'Ubicación de las 10 provincias y 6 comarcas (Emberá-Wounaan, Guna Yala, Ngäbe-Buglé, Madugandí, Wargandí, Naso Tjër Di).',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Aritmética',
        aporte: 'Lectura, comparación y ordenamiento de cifras de superficie y población hasta centenas de millar y números romanos en fechas históricas.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comprensión Lectora',
        aporte: 'Redacción de fichas informativas con párrafos coherentes, idea principal y uso correcto de mayúsculas.',
      },
      {
        asignaturaId: 'artistica',
        asignaturaNombre: 'Expresiones Artísticas',
        area: 'Lenguaje Corporal en la Danza y Expresión Teatral',
        aporte: 'Apreciación de vestuarios, artesanías (molas, chácaras, sombreros) y expresiones culturales regionales.',
      },
    ],
    ejeTransversal: 'Inclusión y Atención a la Diversidad',
    competencias: [
      'Social y Ciudadana',
      'Cultural y Artística',
      'Pensamiento Lógico-Matemático',
    ],
    dfaClave: [
      'Ubica las 10 provincias y 6 comarcas indígenas en el mapa político de la República de Panamá.',
      'Lee, compara y ordena números naturales de hasta seis cifras en contextos reales.',
    ],
    contenidosIntegrados: {
      conceptual:
        'División política de Panamá; lectura y comparación hasta 999 999 y números romanos; texto expositivo breve.',
      procedimental:
        'Elaboración de fichas técnicas por provincia/comarca, comparación estadística y armado de atlas colaborativo.',
      actitudinal:
        'Respeto intercultural hacia los pueblos originarios y valoración de la unidad nacional.',
    },
    productoFinal:
      'Atlas Escolar "Panamá: 10 Provincias y 6 Comarcas" con mapa interactivo de aula y fichas comparativas.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Mapa político actualizado de Panamá',
      'Datos oficiales de superficie y cabeceras',
      'Carpeta o cartapacio grupal para el atlas',
    ],
    criteriosEvaluacion: [
      'Ubica sin errores las 10 provincias y las 6 comarcas indígenas en el mapa.',
      'Ordena correctamente cantidades de superficie o población de mayor a menor.',
      'Redacta su ficha expositiva con estructura clara y respeto cultural.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Cartografía nacional actualizada',
        inicio: 'Diagnóstico del mapa de Panamá identificando provincias conocidas y comarcas indígenas.',
        desarrollo: 'Localización guiada de las 10 provincias y 6 comarcas con sus cabeceras y fechas en números romanos.',
        cierre: 'Asignación de 2 territorios por equipo para investigar en profundidad.',
        evidencia: 'Mapa político completo y rotulado.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Fichas expositivas y comparación numérica',
        inicio: 'Análisis de cifras de extensión territorial (km²) de distintas provincias.',
        desarrollo: 'Redacción de fichas informativas incluyendo economía local, artesanía y comparación numérica.',
        cierre: 'Coevaluación de ortografía, acentuación y exactitud de los datos.',
        evidencia: 'Fichas técnicas revisadas.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Presentación del Atlas Nacional',
        inicio: 'Encuadernación y diseño de portada artística inspirada en motivos culturales de Panamá.',
        desarrollo: 'Exposición oral rotativa sobre la diversidad geográfica y cultural del país.',
        cierre: 'Síntesis reflexiva sobre el respeto a todas las culturas del territorio panameño.',
        evidencia: 'Atlas colaborativo completo y exposición.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-4-t2',
    codigo: 'PROY-4-T2',
    grado: 4,
    trimestre: 2,
    titulo: 'Ecosistemas de Panamá en datos y código',
    preguntaRetadora:
      '¿Qué especies habitan los bosques y manglares de Panamá y cómo comunicar datos ambientales usando gráficas y programación por bloques?',
    objetivoIntegrador:
      'Articula cadenas tróficas y conservación de ecosistemas panameños con fracciones, gráficas estadísticas y lógica de programación.',
    asignaturaPrincipalId: 'naturales',
    asignaturasArticuladas: [
      {
        asignaturaId: 'naturales',
        asignaturaNombre: 'Ciencias Naturales',
        area: 'Ciencias de la Vida',
        aporte: 'Componentes de ecosistemas panameños (manglar, bosque tropical, arrecife) y cadenas alimentarias.',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Estadística y Probabilidad',
        aporte: 'Construcción e interpretación de gráficas de barras y fracciones simples de cobertura vegetal.',
      },
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Pensamiento Computacional',
        aporte: 'Creación de secuencia interactiva o trivia con condicionales ("si... entonces") sobre cuidado ambiental.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Estructura de la Lengua',
        aporte: 'Redacción precisa de preguntas, argumentos y conectores causales (porque, por lo tanto).',
      },
    ],
    ejeTransversal: 'Educación Ambiental y Desarrollo Sostenible',
    competencias: [
      'Conocimiento e Interacción con el Mundo Físico',
      'Tratamiento de la Información y Competencia Digital',
      'Pensamiento Lógico-Matemático',
    ],
    dfaClave: [
      'Explica las relaciones alimentarias entre productores, consumidores y descomponedores en un ecosistema.',
      'Interpreta y construye gráficos de barras a partir de datos reales recolectados.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Ecosistemas de Panamá y redes tróficas; gráficos estadísticos y fracciones; condicionales en programación.',
      procedimental:
        'Modelado de cadena alimentaria, graficación de datos de biodiversidad y programación de trivia ecológica.',
      actitudinal:
        'Responsabilidad ambiental y rigor al verificar información científica.',
    },
    productoFinal:
      'Infografía estadística impresa + mini-juego o secuencia lógica interactiva de conservación de ecosistemas.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Fichas ilustradas de fauna y flora panameña (águila harpía, rana dorada, mangle rojo)',
      'Papel cuadriculado o software de gráficos',
      'Entorno de programación por bloques (o tarjetas de algoritmo offline)',
    ],
    criteriosEvaluacion: [
      'Representa correctamente al menos cuatro eslabones de una cadena trófica local.',
      'Construye una gráfica de barras con ejes titulados y escala uniforme.',
      'Aplica una regla condicional correcta ("si acierta / si falla") en su flujo lógico.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Ecosistemas y redes tróficas',
        inicio: 'Análisis de casos de especies emblemáticas de Panamá y sus hábitats.',
        desarrollo: 'Armado de cadenas alimentarias por ecosistema identificando amenazas humanas.',
        cierre: 'Recolección de datos numéricos de referencia para graficar.',
        evidencia: 'Diagrama de cadena trófica de un ecosistema panameño.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Gráficas y diseño lógico',
        inicio: 'Conversión de tablas de conteo en gráficas de barras y fracciones simples.',
        desarrollo: 'Diseño de la infografía y planificación en papel del algoritmo condicional para una trivia de 4 preguntas.',
        cierre: 'Prueba de escritorio en parejas verificando la lógica de respuesta.',
        evidencia: 'Infografía estadística y diagrama de flujo lógico.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Implementación y muestra ecológica',
        inicio: 'Programación por bloques (o demostración con tarjetas de decisión) de la trivia ambiental.',
        desarrollo: 'Intercambio entre equipos para probar las trivias y leer las infografías.',
        cierre: 'Propuesta grupal de una acción escolar a favor de las áreas verdes.',
        evidencia: 'Trivia lógica funcional e infografía final.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-4-t3',
    codigo: 'PROY-4-T3',
    grado: 4,
    trimestre: 3,
    titulo: 'Presupuesto familiar y diseño útil a escala',
    preguntaRetadora:
      '¿Cómo administrar un presupuesto semanal en balboas y diseñar un organizador útil midiendo con exactitud?',
    objetivoIntegrador:
      'Aplica operaciones con números decimales al ahorro familiar, hábitos saludables y construcción práctica en artes industriales.',
    asignaturaPrincipalId: 'tecnologia',
    asignaturasArticuladas: [
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Familia y Desarrollo Comunitario — Administración del Hogar',
        aporte: 'Distinción entre necesidades básicas y deseos; confección de presupuesto y organizador reciclado (Artes Industriales).',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Aritmética',
        aporte: 'Suma y resta de números decimales hasta centésimos (balboas) y cálculo de perímetro/área del prototipo.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Exposición clara de la propuesta técnica y justificación de ahorro.',
      },
      {
        asignaturaId: 'religion',
        asignaturaNombre: 'Religión, Moral y Valores',
        area: 'Familia, Comunidad, Escuela e Iglesia',
        aporte: 'Solidaridad familiar, austeridad responsable y cuidado de los bienes del hogar.',
      },
    ],
    ejeTransversal: 'Educación en Valores y Derechos Humanos',
    competencias: [
      'Autonomía e Iniciativa Personal',
      'Pensamiento Lógico-Matemático',
      'Social y Ciudadana',
    ],
    dfaClave: [
      'Resuelve situaciones cotidianas utilizando suma y resta de números decimales.',
      'Diseña y construye objetos funcionales sencillos aplicando medición exacta y normas de seguridad.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Presupuesto familiar básico; operaciones con decimales hasta centésimos; diseño y ensamblaje con cartón/madera liviana.',
      procedimental:
        'Elaboración de tabla de gastos e ingresos ficticios, trazado con escuadra y armado de organizador de escritorio.',
      actitudinal:
        'Valoración del ahorro, consumo consciente y orden en las herramientas de trabajo.',
    },
    productoFinal:
      'Feria de economía familiar con organizador escolar funcional y tabla presupuestaria equilibrada.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Cajas de cartón resistente, regla, escuadra y tijeras seguras',
      'Recibos simulados o folletos de supermercado',
      'Pegamento blanco y papel decorativo reciclado',
    ],
    criteriosEvaluacion: [
      'Calcula con exactitud sumas y restas en balboas sin exceder el presupuesto límite.',
      'Mide y corta las piezas del organizador respetando simetría y ángulos rectos.',
      'Argumenta qué gasto priorizó y por qué contribuye al bienestar familiar.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Presupuesto con decimales',
        inicio: 'Clasificación de una lista de compras entre necesidades esenciales y gastos opcionales.',
        desarrollo: 'Cálculo de un presupuesto semanal de B/. 25.00 usando precios reales en centésimos.',
        cierre: 'Balance de cuánto se logró destinar al ahorro.',
        evidencia: 'Tabla de presupuesto calculada y verificada.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Plano y construcción del organizador',
        inicio: 'Dibujo técnico sencillo con medidas en centímetros de un portalápices o archivador.',
        desarrollo: 'Trazado, corte seguro y ensamblaje de piezas recicladas.',
        cierre: 'Revisión de estabilidad y acabados limpios.',
        evidencia: 'Prototipo funcional ensamblado.',
        instrumento: 'Guía de observación',
      },
      {
        semana: 3,
        fase: 'Feria de ahorro y diseño',
        inicio: 'Preparación de etiqueta técnica con dimensiones y costo de producción casi nulo.',
        desarrollo: 'Exposición en estaciones presentando el presupuesto y la utilidad del objeto.',
        cierre: 'Reflexión sobre cómo el orden y el ahorro ayudan a la familia.',
        evidencia: 'Presentación integral del proyecto.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },

  // ============================================================================
  // 5.º GRADO (3 PROYECTOS · I, II Y III TRIMESTRE)
  // ============================================================================
  {
    id: 'proy-5-t1',
    codigo: 'PROY-5-T1',
    grado: 5,
    trimestre: 1,
    titulo: 'Cuenca del Canal: agua, ciencia y país',
    preguntaRetadora:
      '¿Por qué la cuenca hidrográfica del Canal de Panamá es indispensable para el país y cómo operan sus esclusas con agua dulce?',
    objetivoIntegrador:
      'Integra el funcionamiento hidrológico del Canal de Panamá, el cálculo de volúmenes/proporciones, su contexto histórico y la redacción argumentativa.',
    asignaturaPrincipalId: 'naturales',
    asignaturasArticuladas: [
      {
        asignaturaId: 'naturales',
        asignaturaNombre: 'Ciencias Naturales',
        area: 'Ciencias de la Tierra y el Universo',
        aporte: 'Ciclo hidrológico en cuencas, boscosidad protectora y principios de flotabilidad/nivelación del agua.',
      },
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Interacción del Ser Humano con el Ambiente Natural y Social',
        aporte: 'Importancia geoestratégica del Canal de Panamá, lagos Gatún/Alhajuela y su rol económico y ambiental.',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Sistema de Medidas',
        aporte: 'Cálculo de áreas y volumen aproximado de prismas rectangulares simulando cámaras de esclusas.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Redacción de ensayo breve o informe explicativo con introducción, desarrollo y conclusión.',
      },
    ],
    ejeTransversal: 'Educación Ambiental y Desarrollo Sostenible',
    competencias: [
      'Conocimiento e Interacción con el Mundo Físico',
      'Social y Ciudadana',
      'Pensamiento Lógico-Matemático',
    ],
    dfaClave: [
      'Explica la relación entre la conservación de los bosques de la cuenca y la disponibilidad de agua potable y tránsito canalero.',
      'Calcula el volumen de prismas rectangulares en situaciones aplicadas.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Cuenca hidrográfica del Canal de Panamá; funcionamiento de esclusas por gravedad; volumen de prismas; informe explicativo.',
      procedimental:
        'Simulación física del nivel de agua entre cámaras, cálculo de capacidad en litros/cm³ y redacción de informe.',
      actitudinal:
        'Conciencia nacional sobre la protección de los recursos hídricos del Istmo.',
    },
    productoFinal:
      'Modelo esquemático o funcional de esclusas del Canal de Panamá con ficha matemática de capacidad y propuesta de cuidado de la cuenca.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Mapa de la Cuenca Hidrográfica del Canal',
      'Botellas o recipientes transparentes comunicados o cartón maqueta',
      'Regla, calculadora de verificación y guía de informe',
    ],
    criteriosEvaluacion: [
      'Explica correctamente cómo sube y baja un barco entre cámaras usando agua por gravedad.',
      'Calcula el volumen de un prisma rectangular aplicando largo × ancho × alto.',
      'Sustenta en su informe por qué reforestar la cuenca protege el agua de las ciudades.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Geografía y física de la cuenca',
        inicio: 'Observación de mapa del Canal identificando el lago Gatún, lago Alhajuela y vertientes.',
        desarrollo: 'Comprensión del papel del bosque tropical para retener lluvias y alimentar esclusas y potabilizadoras.',
        cierre: 'Síntesis en mapa conceptual grupal.',
        evidencia: 'Mapa conceptual de la cuenca hidrográfica.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Cálculo de cámaras y diseño del modelo',
        inicio: 'Planteamiento de dimensiones de una cámara a escala (largo, ancho y profundidad).',
        desarrollo: 'Cálculo de volumen y construcción de esquema o maqueta demostrativa con nivelación de agua.',
        cierre: 'Redacción del borrador de informe técnico.',
        evidencia: 'Hoja de cálculo de volumen y prototipo en prueba.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Simposio escolar "Agua y Canal"',
        inicio: 'Revisión final de redacción e ilustración de propuestas de ahorro hídrico.',
        desarrollo: 'Demostración del funcionamiento de esclusas y lectura de conclusiones por equipo.',
        cierre: 'Debate respetuoso sobre retos actuales del agua en Panamá.',
        evidencia: 'Modelo demostrado e informe final.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-5-t2',
    codigo: 'PROY-5-T2',
    grado: 5,
    trimestre: 2,
    titulo: 'Prensa escolar digital y ciudadanía ética',
    preguntaRetadora:
      '¿Cómo producir un boletín informativo veraz que promueva los derechos humanos, la buena convivencia y el uso responsable de internet?',
    objetivoIntegrador:
      'Une producción periodística en Español, ciudadanía digital en Tecnologías, derechos ciudadanos en Sociales y ética en Valores.',
    asignaturaPrincipalId: 'espanol',
    asignaturasArticuladas: [
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Redacción de noticias, entrevistas y artículos de opinión respondiendo qué, quién, cuándo, dónde y por qué.',
      },
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Herramientas Digitales Creativas',
        aporte: 'Estructuración de encabezado, contenido y pie de página en un blog o boletín digital escolar con información confiable y ética.',
      },
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Acontecimientos Cívicos, Ciudadanos e Históricos de los Pueblos',
        aporte: 'Derechos y deberes de la niñez y participación estudiantil democrática.',
      },
      {
        asignaturaId: 'religion',
        asignaturaNombre: 'Religión, Moral y Valores',
        area: 'Persona',
        aporte: 'Ética de la verdad, prevención del ciberacoso y comunicación constructiva.',
      },
    ],
    ejeTransversal: 'Educación en Población y Convivencia Pacífica',
    competencias: [
      'Comunicativa',
      'Tratamiento de la Información y Competencia Digital',
      'Social y Ciudadana',
    ],
    dfaClave: [
      'Produce textos informativos y periodísticos coherentes respetando la estructura y normas ortográficas.',
      'Aplica criterios críticos para verificar información y mantener un trato respetuoso en entornos digitales.',
    ],
    contenidosIntegrados: {
      conceptual:
        'La noticia y la entrevista; netiqueta y prevención de noticias falsas; derechos del niño y dignidad humana.',
      procedimental:
        'Reportería dentro del centro educativo, contraste de fuentes, edición de textos y diagramación en columnas.',
      actitudinal:
        'Honestidad informativa, respeto a la privacidad de las personas entrevistadas y trabajo editorial en equipo.',
    },
    productoFinal:
      'Edición N.º 1 del Boletín Escolar "Voz de 5.º Grado" (impreso o digital) con sección de ciudadanía digital.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Ejemplares de periódicos nacionales o boletines escolares',
      'Procesador de texto / plantilla de dos columnas en papel',
      'Lista de verificación de noticias confiables',
    ],
    criteriosEvaluacion: [
      'Redacta una nota periodística completa con titular claro y las preguntas básicas resueltas.',
      'Aplica reglas de verificación de datos y cita correctamente a la persona entrevistada.',
      'Participa en el diseño limpio y organizado del boletín grupal.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Consejo de redacción y verificación',
        inicio: 'Análisis de dos titulares reales vs. un bulo o rumor escolar para aprender a verificar hechos.',
        desarrollo: 'Distribución de roles (reporteros, entrevistadores, editores, ilustradores) y agenda de temas escolares.',
        cierre: 'Elaboración de guiones de entrevista con permiso previo.',
        evidencia: 'Plan editorial y cuestionario de entrevista.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Redacción y edición ortográfica',
        inicio: 'Repaso de acentuación y uso de signos de puntuación en citas textuales.',
        desarrollo: 'Redacción de notas informativas, entrevista y columna de consejos de ciudadanía digital.',
        cierre: 'Corrección cruzada entre parejas editoriales.',
        evidencia: 'Borradores corregidos de los textos.',
        instrumento: 'Guía de observación',
      },
      {
        semana: 3,
        fase: 'Diagramación y publicación',
        inicio: 'Maquetación del boletín en procesador de texto o cartulina mural en columnas.',
        desarrollo: 'Distribución o lectura compartida del boletín con la dirección y otros grupos.',
        cierre: 'Evaluación del impacto positivo de comunicar noticias constructivas.',
        evidencia: 'Boletín escolar terminado y socializado.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-5-t3',
    codigo: 'PROY-5-T3',
    grado: 5,
    trimestre: 3,
    titulo: 'Ritmo vital: movimiento, cuerpo y arte',
    preguntaRetadora:
      '¿Cómo responden nuestro corazón y pulmones durante el ejercicio y cómo convertir el ritmo corporal en una expresión artística?',
    objetivoIntegrador:
      'Conecta el sistema circulatorio y respiratorio con la medición de frecuencia cardíaca, gráficas estadísticas, educación física y expresión musical/dancística.',
    asignaturaPrincipalId: 'edfisica',
    asignaturasArticuladas: [
      {
        asignaturaId: 'edfisica',
        asignaturaNombre: 'Educación Física',
        area: 'Fisiología e Higiene para la Salud y la Actividad Física',
        aporte: 'Toma manual del pulso antes y después de circuitos aeróbicos y calentamiento seguro.',
      },
      {
        asignaturaId: 'naturales',
        asignaturaNombre: 'Ciencias Naturales',
        area: 'Ciencias de la Vida',
        aporte: 'Funcionamiento del corazón, circulación sanguínea e intercambio gaseoso en los pulmones.',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Estadística y Probabilidad',
        aporte: 'Cálculo de promedio aritmético de pulsaciones y gráfico lineal de recuperación física.',
      },
      {
        asignaturaId: 'artistica',
        asignaturaNombre: 'Expresiones Artísticas',
        area: 'Lenguaje Musical',
        aporte: 'Relación entre pulso cardíaco, tempo musical y creación de secuencia rítmico-corporal.',
      },
    ],
    ejeTransversal: 'Educación para la Salud y Nutrición',
    competencias: [
      'Conocimiento e Interacción con el Mundo Físico',
      'Pensamiento Lógico-Matemático',
      'Cultural y Artística',
    ],
    dfaClave: [
      'Describe cómo los sistemas circulatorio y respiratorio trabajan coordinadamente durante la actividad física.',
      'Representa variaciones de datos medidos en gráficos lineales y calcula su promedio.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Sistemas circulatorio y respiratorio; pulso y frecuencia cardíaca; media aritmética y gráfico lineal; pulso y compás musical.',
      procedimental:
        'Medición cronometrada del pulso en reposo, actividad y recuperación; graficación y montaje rítmico grupal.',
      actitudinal:
        'Autocuidado físico, respeto por los ritmos propios y disfrute artístico.',
    },
    productoFinal:
      'Bitácora fisiológica con gráficas lineales de pulso + presentación de secuencia rítmica corporal del grupo.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Cronómetros o reloj con segundero',
      'Hojas milimetradas o cuadriculadas',
      'Instrumentos de percusión menor o pistas folclóricas',
    ],
    criteriosEvaluacion: [
      'Localiza y registra su pulso en reposo y tras actividad moderada con coherencia.',
      'Construye correctamente el gráfico lineal de recuperación y calcula el promedio del equipo.',
      'Coordina desplazamientos y percusión corporal siguiendo el compás musical.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'El motor del cuerpo',
        inicio: 'Audición del latido cardíaco y aprendizaje guiado para tomar el pulso radial o carotídeo en 15 segundos (×4).',
        desarrollo: 'Estudio gráfico de los sistemas circulatorio y respiratorio y toma de datos basales en reposo.',
        cierre: 'Comparación de pulsaciones en reposo del subgrupo.',
        evidencia: 'Tabla de línea base fisiológica.',
        instrumento: 'Guía de observación',
      },
      {
        semana: 2,
        fase: 'Experimentación física y gráficas',
        inicio: 'Calentamiento articular guiado de 8 minutos.',
        desarrollo: 'Circuito de trote suave/saltos midiendo el pulso al terminar y a los 2 y 5 minutos de reposo.',
        cierre: 'Elaboración de gráfica lineal y cálculo del promedio grupal.',
        evidencia: 'Gráfica lineal y cálculos de promedio.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 3,
        fase: 'Festival de ritmo y salud',
        inicio: 'Ensayo de secuencia rítmico-corporal asociando tiempos lentos (reposo) y rápidos (actividad).',
        desarrollo: 'Presentación artística y exposición de conclusiones sobre por qué el ejercicio fortalece el corazón.',
        cierre: 'Hidratación, vuelta a la calma y autoevaluación.',
        evidencia: 'Bitácora científica y presentación rítmica.',
        instrumento: 'Escala estimativa',
      },
    ],
  },

  // ============================================================================
  // 6.º GRADO (3 PROYECTOS · I, II Y III TRIMESTRE)
  // ============================================================================
  {
    id: 'proy-6-t1',
    codigo: 'PROY-6-T1',
    grado: 6,
    trimestre: 1,
    titulo: 'Energías limpias y prototipos sostenibles',
    preguntaRetadora:
      '¿Cómo aprovechar la energía solar o eólica en nuestro centro educativo y modelar el ahorro energético con ecuaciones simples?',
    objetivoIntegrador:
      'Integra transformaciones de energía limpia, diseño de prototipos en Artes Industriales/Programación, ecuaciones de primer grado e informe científico.',
    asignaturaPrincipalId: 'naturales',
    asignaturasArticuladas: [
      {
        asignaturaId: 'naturales',
        asignaturaNombre: 'Ciencias Naturales',
        area: 'Ciencias Físicas y Químicas',
        aporte: 'Fuentes de energía renovables (solar, eólica, hidráulica) y principio de conservación y transformación energética.',
      },
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Artes Industriales',
        aporte: 'Construcción de horno solar simple o molino eólico a escala (y diagrama lógico de control automático).',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Aritmética',
        aporte: 'Modelado con lenguaje algebraico inicial y ecuaciones simples (x + a = b, ax = b) para calcular consumo o ahorro.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Redacción de informe científico formal con hipótesis, procedimiento, resultados y bibliografía.',
      },
    ],
    ejeTransversal: 'Educación Ambiental y Desarrollo Sostenible',
    competencias: [
      'Conocimiento e Interacción con el Mundo Físico',
      'Pensamiento Lógico-Matemático',
      'Aprender a Aprender',
    ],
    dfaClave: [
      'Analiza ventajas ambientales y técnicas de las energías renovables frente a los combustibles fósiles.',
      'Traduce situaciones problema a ecuaciones simples de primer grado y determina el valor desconocido.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Energías renovables y transformación energética; ecuaciones simples; estructura del informe técnico-científico.',
      procedimental:
        'Construcción y prueba experimental de prototipo solar o eólico, resolución algebraica de ahorro y redacción de informe.',
      actitudinal:
        'Innovación responsable, rigor experimental y compromiso ante el cambio climático.',
    },
    productoFinal:
      'Prototipo funcional a escala (horno solar de caja o rotor eólico) acompañado de informe técnico-matemático.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Cajas de cartón, papel aluminio, plástico transparente, cartulina negra (opción solar)',
      'Botellas, palitos, cartón ligero o pequeño dinamo/hélice (opción eólica)',
      'Termómetro ambiental o cronómetro',
    ],
    criteriosEvaluacion: [
      'Explica con precisión científica la transformación de energía ocurrida en su prototipo.',
      'Plantea y resuelve correctamente al menos dos ecuaciones simples aplicadas al consumo energético.',
      'Presenta un informe ordenado con evidencia real de prueba experimental.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Diagnóstico energético y diseño',
        inicio: 'Observación de luminarias y equipos de la escuela identificando oportunidades de ahorro.',
        desarrollo: 'Comparación de energías limpias en Panamá y diseño acotado del prototipo (solar o eólico).',
        cierre: 'Planteamiento de hipótesis sobre el rendimiento esperado del modelo.',
        evidencia: 'Plano del prototipo e hipótesis escrita.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Construcción, prueba y ecuaciones',
        inicio: 'Revisión de medidas de seguridad al cortar materiales.',
        desarrollo: 'Armado del prototipo, medición de temperatura o giro bajo sol/viento y resolución de ecuaciones de ahorro.',
        cierre: 'Ajuste de fallas detectadas en la primera prueba.',
        evidencia: 'Prototipo probado y hoja de ecuaciones resueltas.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Feria científica de 6.º grado',
        inicio: 'Redacción final del informe científico con conclusiones basadas en las mediciones reales.',
        desarrollo: 'Demostración práctica de los prototipos y defensa oral ante la comunidad escolar.',
        cierre: 'Acuerdo grupal de medidas de eficiencia energética en el aula.',
        evidencia: 'Prototipo e informe científico completo.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-6-t2',
    codigo: 'PROY-6-T2',
    grado: 6,
    trimestre: 2,
    titulo: 'Memoria republicana y ciudadanía ética',
    preguntaRetadora:
      '¿Qué lecciones históricas de la República de Panamá orientan nuestro compromiso ciudadano al egresar de la primaria?',
    objetivoIntegrador:
      'Conecta hitos de la historia republicana panameña con oratoria, teatro documental, análisis ético y valores democráticos.',
    asignaturaPrincipalId: 'sociales',
    asignaturasArticuladas: [
      {
        asignaturaId: 'sociales',
        asignaturaNombre: 'Ciencias Sociales',
        area: 'Acontecimientos Cívicos, Ciudadanos e Históricos de los Pueblos',
        aporte: 'Análisis crítico de hitos republicanos (1903, 1964, Tratados Torrijos-Carter, reversión del Canal y democracia).',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Redacción de discurso breve o guion dramático y técnicas de oratoria y argumentación.',
      },
      {
        asignaturaId: 'artistica',
        asignaturaNombre: 'Expresiones Artísticas',
        area: 'Lenguaje Corporal en la Danza y Expresión Teatral',
        aporte: 'Escenificación breve o lectura dramatizada de episodios históricos con escenografía sencilla.',
      },
      {
        asignaturaId: 'religion',
        asignaturaNombre: 'Religión, Moral y Valores',
        area: 'Persona',
        aporte: 'Discernimiento ético, cultura de paz, honestidad ciudadana y proyecto de vida hacia premedia.',
      },
    ],
    ejeTransversal: 'Educación en Valores y Derechos Humanos',
    competencias: [
      'Social y Ciudadana',
      'Comunicativa',
      'Cultural y Artística',
    ],
    dfaClave: [
      'Analiza causas y consecuencias de los acontecimientos fundamentales de la época republicana de Panamá.',
      'Expone argumentos fundamentados respetando normas de oratoria y escuchando posturas diversas.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Hitos de la época republicana panameña; estructura del discurso y guion teatral; ciudadanía ética.',
      procedimental:
        'Construcción de línea de tiempo comentada, redacción de guion/discurso y presentación en foro estudiantil.',
      actitudinal:
        'Respeto por la memoria histórica nacional, diálogo democrático e integridad personal.',
    },
    productoFinal:
      'Foro estudiantil y cuadro escénico "Panamá en Nuestra Voz" con línea de tiempo ilustrada y manifiesto ciudadano de 6.º grado.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Fuentes históricas y fotografías documentales de Panamá',
      'Rollo de papel o cartulinas para línea de tiempo',
      'Guía de oratoria y expresión corporal',
    ],
    criteriosEvaluacion: [
      'Sitúa cronológicamente los hitos republicanos explicando su significado para la soberanía.',
      'Expresa su discurso o diálogo teatral con entonación, postura y vocabulario formal.',
      'Formula compromisos ciudadanos concretos vinculados a la honestidad y convivencia.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Línea de tiempo histórica',
        inicio: 'Lectura dialogada de crónicas breves sobre 1903, el 9 de enero de 1964 y la reversión del Canal.',
        desarrollo: 'Elaboración grupal de una línea de tiempo ilustrada identificando protagonistas y valores.',
        cierre: 'Selección de episodio histórico o tema ciudadano por equipo.',
        evidencia: 'Línea de tiempo cronológica anotada.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Guion dramático y oratoria',
        inicio: 'Taller breve de estructura del discurso y diálogo teatral respetuoso.',
        desarrollo: 'Redacción de piezas cortas (3–4 minutos) y ensayo de proyección de voz y expresión corporal.',
        cierre: 'Retroalimentación entre compañeros sobre claridad del mensaje.',
        evidencia: 'Guion o discurso revisado.',
        instrumento: 'Guía de observación',
      },
      {
        semana: 3,
        fase: 'Foro ciudadano de egreso',
        inicio: 'Ambientación del salón con la línea de tiempo y frases históricas.',
        desarrollo: 'Presentación de los cuadros escénicos y lectura del Manifiesto Ciudadano hacia Premedia.',
        cierre: 'Reflexión personal sobre qué ciudadano desea ser cada estudiante.',
        evidencia: 'Presentación en foro y manifiesto firmado.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
  {
    id: 'proy-6-t3',
    codigo: 'PROY-6-T3',
    grado: 6,
    trimestre: 3,
    titulo: 'Emprendimiento agroecológico y proyecto real',
    preguntaRetadora:
      '¿Cómo planificar y evaluar un proyecto productivo agroecológico escolar calculando porcentajes, proporciones y beneficios comunitarios?',
    objetivoIntegrador:
      'Integra producción sostenible en Agropecuaria y Familia, matemáticas financieras (porcentajes, razones y proporciones), nutrición y trabajo cooperativo.',
    asignaturaPrincipalId: 'tecnologia',
    asignaturasArticuladas: [
      {
        asignaturaId: 'tecnologia',
        asignaturaNombre: 'Tecnologías e Informática',
        area: 'Agricultura — Alimentos para Consumo Humano',
        aporte: 'Planificación de cultivo de ciclo corto o producto casero sostenible, control orgánico de plagas y empaque.',
      },
      {
        asignaturaId: 'matematica',
        asignaturaNombre: 'Matemática',
        area: 'Aritmética',
        aporte: 'Cálculo de costos unitarios, razones, proporciones y porcentajes de ganancia o ahorro en balboas.',
      },
      {
        asignaturaId: 'naturales',
        asignaturaNombre: 'Ciencias Naturales',
        area: 'Ciencias de la Vida',
        aporte: 'Conservación del suelo sin agroquímicos dañinos y aprovechamiento equilibrado de recursos.',
      },
      {
        asignaturaId: 'espanol',
        asignaturaNombre: 'Español',
        area: 'Comunicación Oral y Escrita',
        aporte: 'Elaboración de etiqueta informativa y presentación persuasiva del proyecto productivo.',
      },
    ],
    ejeTransversal: 'Educación Ambiental y Desarrollo Sostenible',
    competencias: [
      'Autonomía e Iniciativa Personal',
      'Pensamiento Lógico-Matemático',
      'Social y Ciudadana',
    ],
    dfaClave: [
      'Resuelve problemas reales de proporcionalidad directa y porcentajes en contextos financieros cotidianos.',
      'Planifica acciones productivas sostenibles evaluando costos, impacto ambiental y beneficio comunitario.',
    ],
    contenidosIntegrados: {
      conceptual:
        'Agroecología y control biológico; razones, proporciones y porcentajes; presupuesto de emprendimiento escolar.',
      procedimental:
        'Preparación de muestra agrícola/culinaria sostenible, cálculo de costos y porcentajes, y presentación comercial ética.',
      actitudinal:
        'Cultura emprendedora honesta, cooperación y respeto por el ambiente.',
    },
    productoFinal:
      'Carpeta de emprendimiento sostenible + muestra de producto agroecológico escolar con ficha de costos y porcentajes.',
    duracionSemanas: 3,
    recursosSugeridos: [
      'Plantines de culantro, ají o abono orgánico envasado (o receta saludable)',
      'Etiquetas diseñadas por el equipo',
      'Plantilla de costos, precio sugerido y porcentaje de margen',
    ],
    criteriosEvaluacion: [
      'Calcula con exactitud porcentajes de costo, descuento o ganancia en su ficha financiera.',
      'Aplica al menos dos prácticas agroecológicas libres de químicos tóxicos.',
      'Presenta su producto con etiqueta completa, claridad oral y trato amable.',
    ],
    etapas: [
      {
        semana: 1,
        fase: 'Idea productiva y cálculo de insumos',
        inicio: 'Selección en equipo de un cultivo corto o producto natural viable en la escuela o comunidad.',
        desarrollo: 'Cotización de insumos y cálculo proporcional de costo para 1, 5 y 10 unidades.',
        cierre: 'Validación matemática de las proporciones y costos unitarios.',
        evidencia: 'Tabla de costos y proporciones.',
        instrumento: 'Lista de cotejo',
      },
      {
        semana: 2,
        fase: 'Producción sostenible y porcentajes',
        inicio: 'Aplicación de técnicas agroecológicas (compost, repelente natural de ajo/ají o empaque reutilizable).',
        desarrollo: 'Cálculo de precio justo aplicando porcentajes simples (10%, 20%, 25%) y diseño de etiqueta informativa.',
        cierre: 'Ensayo breve de presentación del proyecto.',
        evidencia: 'Muestra etiquetada y hoja de porcentajes.',
        instrumento: 'Escala estimativa',
      },
      {
        semana: 3,
        fase: 'Expo-Emprende 6.º Grado',
        inicio: 'Montaje ordenado de los puestos expositivos por equipos.',
        desarrollo: 'Presentación de la ficha financiera, el manejo ambiental y la muestra ante docentes o familias.',
        cierre: 'Reflexión sobre el valor del trabajo honesto y sostenible.',
        evidencia: 'Carpeta de proyecto y sustentación en feria.',
        instrumento: 'Rúbrica analítica',
      },
    ],
  },
];

export const PROYECTOS_INTERDISCIPLINARIOS_MEDUCA: ProyectoInterdisciplinario[] = [
  ...PROYECTOS_INTERDISCIPLINARIOS_BASE,
  ...PROYECTOS_INTERDISCIPLINARIOS_EXTRA,
].sort((a, b) => a.grado - b.grado || a.trimestre - b.trimestre);
