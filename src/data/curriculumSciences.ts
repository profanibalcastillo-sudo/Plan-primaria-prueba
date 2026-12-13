import { ObjetivoCurricular } from '../types/meduca';

export const CURRICULUM_SCIENCES: Omit<ObjetivoCurricular, 'grado'>[] = [
  // ================= CIENCIAS SOCIALES — TRIMESTRE 1 =================
  {
    id: 'soc-t1-01',
    codigo: 'SOC-1-T1-01',
    asignaturaId: 'sociales',
    trimestre: 1,
    area: 'Convivencia Armónica con el Medio Natural y Social',
    objetivo: 'Valora su identidad personal y familiar reconociendo sus datos básicos, deberes y derechos dentro del hogar y la escuela.',
    competencias: ['Social y Ciudadana', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Se identifica como persona única con nombre, historia familiar, derechos y responsabilidades.',
    ],
    contenidos: {
      conceptual: 'Identidad personal (nombre completo, edad, fecha de nacimiento), la familia: miembros, roles y normas de convivencia.',
      procedimental: 'Elaboración de árbol genealógico sencillo y descripción de tareas colaborativas en casa.',
      actitudinal: 'Amor, respeto y gratitud hacia los miembros de su familia y compañeros.',
    },
    indicadores: [
      'Menciona su nombre completo y el de sus padres o acudientes.',
      'Identifica acciones de colaboración y respeto dentro de la familia y el aula.',
    ],
    evaluacion: {
      diagnostica: ['Ronda oral: ¿Quiénes viven en mi casa?'],
      formativa: ['Dibujo de la familia señalando cómo ayuda cada integrante.'],
      sumativa: ['Presentación de mini-álbum o ficha de identidad personal y familiar.'],
    },
    ejesTransversalesSugeridos: ['Educación en Valores y Derechos Humanos', 'Educación en Población y Convivencia Pacífica'],
    recursosSugeridos: ['Cartulina', 'Fotografías o dibujos familiares', 'Lámina de derechos del niño'],
    semanaSugerida: {
      inicio: 'Cuento corto sobre la diversidad de familias y su importancia.',
      desarrollo: 'Elaboración guiada de la ficha "Así soy yo y esta es mi familia".',
      cierre: 'Compartir en círculo una cualidad positiva de un compañero.',
      evidencia: 'Ficha ilustrada de identidad y familia.',
      criterio: 'Identifica datos personales básicos y al menos dos deberes en el hogar.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'soc-t1-02',
    codigo: 'SOC-1-T1-02',
    asignaturaId: 'sociales',
    trimestre: 1,
    area: 'Naturaleza y Sociedad en el Espacio',
    objetivo: 'Reconoce la escuela como espacio de aprendizaje y convivencia, identificando sus dependencias, personal y normas de orden y seguridad.',
    competencias: ['Social y Ciudadana', 'Conocimiento e Interacción con el Mundo Físico'],
    dfa: [
      'Ubica los principales espacios de su centro educativo y practica las normas escolares.',
    ],
    contenidos: {
      conceptual: 'La escuela: nombre, dependencias (dirección, aulas, biblioteca, comedor, sanitarios), personal escolar y reglamento de convivencia.',
      procedimental: 'Recorrido guiado por el centro educativo y ubicación espacial básica (cerca, lejos, derecha, izquierda).',
      actitudinal: 'Cuidado de las instalaciones escolares y trato respetuoso a todo el personal.',
    },
    indicadores: [
      'Dice el nombre completo de su escuela y el de su maestro(a).',
      'Cumple normas básicas de seguridad y aseo en las áreas del plantel.',
    ],
    evaluacion: {
      diagnostica: ['Preguntas previas sobre los lugares que ya conocen en la escuela.'],
      formativa: ['Recorrido exploratorio y dibujo del lugar favorito de la escuela.'],
      sumativa: ['Asociación ilustrada entre trabajadores escolares y su labor.'],
    },
    ejesTransversalesSugeridos: ['Educación Vial y Prevención de Riesgos'],
    recursosSugeridos: ['Croquis sencillo de la escuela', 'Láminas de servidores escolares'],
    semanaSugerida: {
      inicio: 'Conversación sobre cómo cuidar nuestra escuela para mantenerla limpia y segura.',
      desarrollo: 'Recorrido organizado por dirección, biblioteca, patio y zonas seguras de evacuación.',
      cierre: 'Elaboración de un mural con tres acuerdos de convivencia del salón.',
      evidencia: 'Dibujo de una dependencia escolar y acuerdos firmados con huella.',
      criterio: 'Reconoce funciones del personal y expresa normas claras.',
      instrumento: 'Guía de observación',
    },
  },

  // ================= CIENCIAS SOCIALES — TRIMESTRE 2 =================
  {
    id: 'soc-t2-01',
    codigo: 'SOC-1-T2-01',
    asignaturaId: 'sociales',
    trimestre: 2,
    area: 'Dinámica e Interacción del Ser Humano con el Ambiente',
    objetivo: 'Identifica las características de su comunidad o corregimiento, sus instituciones, oficios y medios de transporte y comunicación.',
    competencias: ['Social y Ciudadana', 'Conocimiento e Interacción con el Mundo Físico'],
    dfa: [
      'Reconoce servidores públicos, oficios y servicios básicos de su comunidad.',
    ],
    contenidos: {
      conceptual: 'La comunidad y el corregimiento: servicios públicos, oficios y profesiones; medios de transporte (terrestre, acuático, aéreo) y comunicación.',
      procedimental: 'Clasificación de medios de transporte y representación de oficios comunitarios.',
      actitudinal: 'Respeto por todas las profesiones y oficios que benefician a la comunidad.',
    },
    indicadores: [
      'Nombra al menos tres servidores públicos de su comunidad y su labor.',
      'Clasifica medios de transporte en terrestres, acuáticos y aéreos.',
    ],
    evaluacion: {
      diagnostica: ['¿Cómo llegamos a la escuela hoy? Lluvia de ideas.'],
      formativa: ['Clasificación de recortes en mural de transportes y medios de comunicación.'],
      sumativa: ['Exposición breve "Cuando sea grande quiero servir a mi comunidad como...".'],
    },
    ejesTransversalesSugeridos: ['Educación Vial y Prevención de Riesgos'],
    recursosSugeridos: ['Revistas para recortar', 'Láminas de oficios', 'Semáforo didáctico'],
    semanaSugerida: {
      inicio: 'Adivinanzas sobre bomberos, enfermeras, agricultores, maestros y policías.',
      desarrollo: 'Clasificación de medios de transporte y normas básicas al cruzar la calle.',
      cierre: 'Presentación oral con dibujo del oficio elegido.',
      evidencia: 'Mural de clasificación y dibujo expuesto.',
      criterio: 'Distingue medios de transporte y explica el servicio de cada oficio.',
      instrumento: 'Escala estimativa',
    },
  },

  // ================= CIENCIAS SOCIALES — TRIMESTRE 3 =================
  {
    id: 'soc-t3-01',
    codigo: 'SOC-1-T3-01',
    asignaturaId: 'sociales',
    trimestre: 3,
    area: 'Acontecimientos Históricos de los Pueblos',
    objetivo: 'Reconoce y respeta los símbolos patrios de la República de Panamá, fechas históricas de noviembre y expresiones culturales de su país.',
    competencias: ['Social y Ciudadana', 'Cultural y Artística'],
    dfa: [
      'Identifica los símbolos de la Nación panameña y demuestra respeto en actos cívicos.',
    ],
    contenidos: {
      conceptual: 'Símbolos de la Nación: Bandera Nacional (colores y estrellas), Escudo Nacional e Himno Nacional; elementos representativos (Flor del Espíritu Santo, Águila Arpía, Pollera); fiestas patrias (3, 4, 5, 10 y 28 de noviembre).',
      procedimental: 'Interpretación respetuosa del Himno Nacional, confección de la Bandera y narración sencilla de fechas patrias.',
      actitudinal: 'Civismo, postura respetuosa durante los actos cívicos y orgullo por la identidad panameña.',
    },
    indicadores: [
      'Explica el significado sencillo de los colores y estrellas de la Bandera panameña.',
      'Mantiene postura de respeto al entonar el Himno Nacional.',
      'Identifica las principales fechas patrias del mes de noviembre.',
    ],
    evaluacion: {
      diagnostica: ['Observación de los símbolos patrios presentes en el acto cívico escolar.'],
      formativa: ['Confección guiada de la Bandera Nacional con papel construcción respetando sus cuadrantes.'],
      sumativa: ['Muestra cívica oral y ficha ilustrada de símbolos patrios y elementos representativos.'],
    },
    ejesTransversalesSugeridos: ['Cultura Nacional y Folklore Panameño', 'Educación en Valores y Derechos Humanos'],
    recursosSugeridos: ['Bandera Nacional', 'Audio del Himno Nacional', 'Láminas de la Flor del Espíritu Santo y Águila Arpía'],
    semanaSugerida: {
      inicio: 'Audición atenta del Himno Nacional practicando la postura cívica.',
      desarrollo: 'Explicación ilustrada de los colores blanco, azul y rojo de la Bandera y armado paso a paso.',
      cierre: 'Recorrido por las fechas de noviembre en una línea de tiempo ilustrada.',
      evidencia: 'Bandera armada correctamente y ficha de símbolos.',
      criterio: 'Ubica sin error los cuadrantes y estrellas de la Bandera Nacional.',
      instrumento: 'Lista de cotejo',
    },
  },

  // ================= CIENCIAS NATURALES — TRIMESTRE 1 =================
  {
    id: 'nat-t1-01',
    codigo: 'NAT-1-T1-01',
    asignaturaId: 'naturales',
    trimestre: 1,
    area: 'Los Seres Vivos y sus Funciones',
    objetivo: 'Identifica las partes externas del cuerpo humano y los órganos de los sentidos, practicando hábitos diarios de higiene y alimentación saludable.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Autonomía e Iniciativa Personal'],
    dfa: [
      'Reconoce las partes principales de su cuerpo, los cinco sentidos y medidas básicas de autocuidado.',
    ],
    contenidos: {
      conceptual: 'Partes del cuerpo humano (cabeza, tronco, extremidades); los cinco sentidos (vista, oído, olfato, gusto, tacto); higiene personal y lonchera saludable.',
      procedimental: 'Exploración sensorial guiada con objetos seguros y clasificación de alimentos nutritivos.',
      actitudinal: 'Cuidado y respeto por su propio cuerpo y práctica del lavado de manos y cepillado dental.',
    },
    indicadores: [
      'Señala cabeza, tronco y extremidades en su propio cuerpo y en láminas.',
      'Relaciona cada sentido con su órgano y función principal.',
      'Distingue hábitos diarios de aseo y alimentos saludables.',
    ],
    evaluacion: {
      diagnostica: ['Canción "Cabeza, hombros, rodillas y pies" para explorar conocimientos previos.'],
      formativa: ['Caja misteriosa de los sentidos para adivinar olores, texturas y sonidos.'],
      sumativa: ['Silueta corporal etiquetada y clasificación de alimentos en plato saludable.'],
    },
    ejesTransversalesSugeridos: ['Educación para la Salud y Nutrición'],
    recursosSugeridos: ['Lámina del cuerpo humano', 'Caja sensorial (algodón, lija, campana, fruta)', 'Plato del buen comer'],
    semanaSugerida: {
      inicio: 'Dinámica "Simón dice" señalando partes del cuerpo y órganos de los sentidos.',
      desarrollo: 'Estaciones sensoriales para experimentar tacto, olfato y oído con los ojos vendados.',
      cierre: 'Compromiso gráfico de higiene diaria (lavado de manos antes de merendar).',
      evidencia: 'Ficha de asociación sentido-órgano y dibujo de rutina de aseo.',
      criterio: 'Relaciona correctamente los 5 sentidos con sus órganos.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'nat-t1-02',
    codigo: 'NAT-1-T1-02',
    asignaturaId: 'naturales',
    trimestre: 1,
    area: 'Los Seres Vivos y su Ambiente',
    objetivo: 'Diferencia entre seres vivos (personas, animales, plantas) y elementos inertes de la naturaleza según sus características vitales.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Aprender a Aprender'],
    dfa: [
      'Distingue seres vivos de elementos no vivos por su ciclo de vida (nacen, crecen, se reproducen y mueren).',
    ],
    contenidos: {
      conceptual: 'Seres vivos y materia inerte; ciclo vital y necesidades básicas (agua, aire, luz, alimento).',
      procedimental: 'Observación directa en el patio escolar y clasificación en tabla comparativa ilustrada.',
      actitudinal: 'Respeto y protección hacia toda forma de vida en el entorno escolar.',
    },
    indicadores: [
      'Clasifica imágenes u objetos en seres vivos y seres no vivos.',
      'Menciona las etapas básicas del ciclo de vida.',
    ],
    evaluacion: {
      diagnostica: ['Comparación entre una planta del jardín y una piedra del patio.'],
      formativa: ['Recorrido de observación con lupa por el jardín de la escuela.'],
      sumativa: ['Cuadro ilustrado de clasificación (vivo / inerte) con 6 ejemplos.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Lupas escolares', 'Tarjetas de flora, fauna y objetos inertes'],
    semanaSugerida: {
      inicio: 'Observación en el patio: ¿Qué cosas respiran, crecen o necesitan agua?',
      desarrollo: 'Clasificación guiada en el tablero comparando una mariposa, una planta y una mochila.',
      cierre: 'Explicación oral de por qué debemos cuidar los seres vivos.',
      evidencia: 'Tabla gráfica de seres vivos y elementos inertes.',
      criterio: 'Clasifica correctamente al menos 5 de 6 elementos.',
      instrumento: 'Escala estimativa',
    },
  },

  // ================= CIENCIAS NATURALES — TRIMESTRE 2 =================
  {
    id: 'nat-t2-01',
    codigo: 'NAT-1-T2-01',
    asignaturaId: 'naturales',
    trimestre: 2,
    area: 'Los Seres Vivos y su Ambiente',
    objetivo: 'Reconoce las partes principales de una planta y las características de los animales según su hábitat, cubierta corporal y utilidad para el ser humano.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico'],
    dfa: [
      'Identifica las partes de la planta (raíz, tallo, hojas, flor, fruto) y clasifica animales domésticos y silvestres.',
    ],
    contenidos: {
      conceptual: 'La planta y sus partes; germinación; animales domésticos, silvestres y de granja; hábitat terrestre y acuático.',
      procedimental: 'Experimento de germinación de semilla de poroto/frijol y registro de crecimiento.',
      actitudinal: 'Cuidado de las plantas del huerto escolar y trato compasivo hacia los animales.',
    },
    indicadores: [
      'Señala raíz, tallo, hojas, flor y fruto en un dibujo o planta real.',
      'Clasifica animales según vivan en tierra o agua y según su utilidad o cuidado.',
    ],
    evaluacion: {
      diagnostica: ['Observación de una planta completa traída al salón.'],
      formativa: ['Bitácora ilustrada de germinación de una semilla en vasito transparente.'],
      sumativa: ['Maqueta o lámina rotulada de la planta y clasificación de fauna panameña.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible', 'Cultura Nacional y Folklore Panameño'],
    recursosSugeridos: ['Semillas de poroto', 'Algodón y vasos transparentes', 'Láminas de fauna de Panamá'],
    semanaSugerida: {
      inicio: 'Exploración de semillas y preguntas sobre qué necesita una planta para nacer.',
      desarrollo: 'Siembra experimental en vaso con algodón húmedo y etiquetado de las partes de la planta.',
      cierre: 'Registro del día 1 en su cuaderno de observación.',
      evidencia: 'Experimento de germinación y esquema rotulado.',
      criterio: 'Identifica las cinco partes de la planta y cuida su experimento.',
      instrumento: 'Rúbrica analítica',
    },
  },

  // ================= CIENCIAS NATURALES — TRIMESTRE 3 =================
  {
    id: 'nat-t3-01',
    codigo: 'NAT-1-T3-01',
    asignaturaId: 'naturales',
    trimestre: 3,
    area: 'La Materia, la Energía y sus Interacciones',
    objetivo: 'Identifica propiedades básicas de la materia, los estados físicos del agua (sólido, líquido, gaseoso) y la importancia de su uso racional.',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Social y Ciudadana'],
    dfa: [
      'Identifica los estados del agua (líquido, sólido, gaseoso) mediante observación de cambios cotidianos.',
    ],
    contenidos: {
      conceptual: 'La materia en objetos del entorno (duro, blando, liso, áspero); el agua: estados sólido, líquido y gaseoso; ahorro y cuidado del agua.',
      procedimental: 'Observación directa del derretimiento de hielo y comparación sensorial de materiales.',
      actitudinal: 'Ahorro consciente del agua en la escuela y el hogar.',
    },
    indicadores: [
      'Nombra los tres estados del agua con ejemplos cotidianos.',
      'Propone acciones sencillas para evitar el desperdicio de agua potable.',
    ],
    evaluacion: {
      diagnostica: ['¿Dónde encontramos agua en la naturaleza y en qué formas la hemos visto?'],
      formativa: ['Registro ilustrado del experimento "Del hielo al agua líquida".'],
      sumativa: ['Ficha de asociación de estados del agua y compromiso gráfico de ahorro.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible'],
    recursosSugeridos: ['Cubos de hielo en vaso transparente', 'Agua líquida', 'Láminas de vapor y nubes'],
    semanaSugerida: {
      inicio: 'Observación de un cubo de hielo en un vaso transparente y predicción de lo que sucederá.',
      desarrollo: 'Registro visual del cambio de sólido a líquido y diálogo sobre el cuidado del agua potable.',
      cierre: 'Elaboración de un recordatorio ilustrado sobre cerrar la llave del agua.',
      evidencia: 'Registro experimental del agua en sus estados.',
      criterio: 'Identifica ejemplos de agua sólida, líquida y gaseosa y propone una acción de ahorro.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'nat-t3-02',
    codigo: 'NAT-1-T3-02',
    asignaturaId: 'naturales',
    trimestre: 3,
    area: 'El Planeta Tierra y el Universo',
    objetivo: 'Reconoce el Sol como fuente principal de luz y calor para la Tierra, la sucesión del día y la noche y las estaciones climáticas de Panamá (seca y lluviosa).',
    competencias: ['Conocimiento e Interacción con el Mundo Físico', 'Aprender a Aprender'],
    dfa: [
      'Diferencia características del día y la noche y relaciona las estaciones seca y lluviosa de Panamá con hábitos cotidianos.',
    ],
    contenidos: {
      conceptual: 'El planeta Tierra, el Sol y la Luna; el día y la noche; estaciones climáticas de Panamá: estación seca (verano) y estación lluviosa (invierno).',
      procedimental: 'Demostración concreta con linterna y esfera (Tierra-Sol) y registro semanal del estado del tiempo.',
      actitudinal: 'Cuidado ante la exposición solar y prevención durante lluvias fuertes.',
    },
    indicadores: [
      'Identifica el Sol, la Luna y la Tierra en esquemas sencillos.',
      'Distingue actividades y vestimenta adecuadas para la estación seca y la estación lluviosa en Panamá.',
    ],
    evaluacion: {
      diagnostica: ['¿Qué observamos en el cielo de día y qué vemos de noche?'],
      formativa: ['Calendario del clima dibujado diariamente durante una semana en el rincón de ciencias.'],
      sumativa: ['Cuadro comparativo ilustrado de las estaciones seca y lluviosa de Panamá.'],
    },
    ejesTransversalesSugeridos: ['Educación Ambiental y Desarrollo Sostenible', 'Educación Vial y Prevención de Riesgos'],
    recursosSugeridos: ['Linterna', 'Pelota o globo terráqueo', 'Ruleta del clima', 'Imágenes de vestimenta'],
    semanaSugerida: {
      inicio: 'Experimento demostrativo con linterna y pelota sobre cómo se produce el día y la noche.',
      desarrollo: 'Observación de imágenes sobre la estación seca y la lluviosa en Panamá y clasificación de vestimenta.',
      cierre: 'Socialización del registro semanal del clima en el salón.',
      evidencia: 'Cuadro comparativo de día/noche y estaciones de Panamá.',
      criterio: 'Diferencia las dos estaciones climáticas panameñas y reconoce la función del Sol.',
      instrumento: 'Escala estimativa',
    },
  },
];
