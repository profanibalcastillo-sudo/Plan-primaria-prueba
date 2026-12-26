import { ObjetivoCurricular } from '../types/meduca';

// Grado 1.° — MEDUCA Panamá (Actualización 2026, Fase de Validación)
// Ciencias Sociales (6 objetivos) y Ciencias Naturales (6 objetivos)
export const CURRICULUM_SCIENCES: Omit<ObjetivoCurricular, 'grado'>[] = [
  // =========================================================================
  // CIENCIAS SOCIALES — 1.º GRADO (2 sesiones/sem · 3 áreas oficiales 2026)
  // =========================================================================
  {
    id: 'soc-t1-01',
    codigo: 'SOC-1-T1-01',
    asignaturaId: 'sociales',
    trimestre: 1,
    area: 'Naturaleza y Sociedad en el Espacio',
    objetivo:
      'Distinguir con respeto los conceptos de familia, hogar y comunidad, los valores que los fortalecen y los tipos de familia (nuclear, desintegrada y otras) para favorecer la convivencia armónica.',
    competencias: ['Social y ciudadana', 'Socioemocional'],
    dfa: [
      'Define de manera sencilla familia, hogar y comunidad.',
      'Reconoce los diferentes tipos de familia y los valores que fortalecen la convivencia.',
    ],
    contenidos: {
      conceptual:
        'La familia: concepto, el hogar, comunidad, valores que la fortalecen, roles de sus miembros; Tipos y características de la familia: nuclear, desintegrada y otras',
      procedimental:
        'Diálogo sobre quiénes integran su hogar y su comunidad y los roles de sus miembros; Definición oral de familia, hogar y comunidad; Elaboración de árbol genealógico, dibujo de un momento feliz y minimural o collage familiar',
      actitudinal: 'Participación con respeto, empatía y tolerancia hacia la diversidad de familias de su comunidad',
    },
    indicadores: [
      'Define de manera sencilla los términos familia, hogar y comunidad.',
      'Nombra con respeto los tipos de familia (nuclear, desintegrada y otras) y describe los roles de sus miembros en la comunidad.',
      'Identifica valores que fortalecen la convivencia en el hogar.',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio: ¿quiénes viven en mi casa y cómo nos ayudamos?'],
      formativa: ['Árbol genealógico sencillo y dibujo de un momento feliz en familia'],
      sumativa: ['Minimural o collage familiar presentado oralmente destacando valores del hogar'],
    },
    ejesTransversalesSugeridos: ['Educación en valores', 'Derechos humanos'],
    recursosSugeridos: [
      'Plantilla de árbol genealógico',
      'Fotos o dibujos de la familia',
      'Cartulina, goma y recortes',
    ],
    semanaSugerida: {
      inicio: 'Diálogo afectivo sobre las personas que nos cuidan en casa y en la comunidad.',
      desarrollo: 'Armado del árbol genealógico y reconocimiento respetuoso de los distintos tipos de familia.',
      cierre: 'Exposición breve de un valor que hace feliz a su hogar.',
      evidencia: 'Minimural o árbol genealógico ilustrado con valores familiares.',
      criterio: 'Diferencia familia, hogar y comunidad y muestra respeto por la diversidad familiar.',
      instrumento: 'Lista de cotejo socioemocional',
    },
  },
  {
    id: 'soc-t1-02',
    codigo: 'SOC-1-T1-02',
    asignaturaId: 'sociales',
    trimestre: 1,
    area: 'Naturaleza y Sociedad en el Espacio',
    objetivo:
      'Describir los tipos de vivienda según sus materiales de construcción, su ubicación espacial respecto a la escuela y su importancia para la seguridad y protección frente a las inclemencias del tiempo.',
    competencias: ['Social y ciudadana', 'Conocimiento e interacción con el mundo físico'],
    dfa: [
      'Diferencia tipos de vivienda según sus materiales de construcción.',
      'Ubica su vivienda en un croquis sencillo tomando la escuela como referencia y valora medidas de seguridad.',
    ],
    contenidos: {
      conceptual:
        'La vivienda: concepto, ubicación espacial respecto a la escuela, tipos y características según material de construcción, importancia, seguridad, protección de las inclemencias del tiempo',
      procedimental:
        'Observación de videos e imágenes de viviendas panameñas; Elaboración de un miniálbum acordeón y muestrario colaborativo "Así construyo mi vivienda"; Trazado en un croquis comunitario de la vivienda respecto a la escuela y recreación de medidas de seguridad en el hogar',
      actitudinal:
        'Interés por conocer los materiales de una vivienda segura y responsabilidad al aplicar medidas de protección familiar',
    },
    indicadores: [
      'Diferencia los tipos de vivienda de acuerdo con los materiales utilizados en su construcción.',
      'Ubica su vivienda con referencia a la escuela en un croquis sencillo de la comunidad.',
      'Recrea y explica medidas de seguridad y protección frente a las inclemencias del tiempo en el hogar.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas: ¿de qué materiales está hecha mi casa y por qué nos protege?'],
      formativa: ['Miniálbum acordeón de viviendas y croquis camino a la escuela'],
      sumativa: ['Muestrario colaborativo "Así construyo mi vivienda" con medidas de seguridad'],
    },
    ejesTransversalesSugeridos: ['Educación ambiental', 'Educación en valores'],
    recursosSugeridos: [
      'Imágenes/videos de viviendas de Panamá (bloque, madera, quincha, bambú, paja)',
      'Hoja de croquis sencillo con punto de referencia escolar',
      'Muestras seguras de materiales o papel/cartón para acordeón',
    ],
    semanaSugerida: {
      inicio: 'Observación de imágenes de viviendas de distintas regiones de Panamá y sus materiales.',
      desarrollo: 'Elaboración del miniálbum acordeón y trazo de la ruta casa–escuela en un croquis sencillo.',
      cierre: 'Socialización oral de una regla de seguridad para protegerse dentro de la vivienda ante lluvia o viento.',
      evidencia: 'Miniálbum acordeón y croquis básico casa–escuela.',
      criterio: 'Clasifica viviendas por material, orienta su ubicación respecto a la escuela y nombra medidas de seguridad.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'soc-t2-01',
    codigo: 'SOC-1-T2-01',
    asignaturaId: 'sociales',
    trimestre: 2,
    area: 'Interacción del Ser Humano con el Ambiente Natural y Social',
    objetivo:
      'Apreciar la diversidad de los grupos étnicos, el valor del trabajo y ocupaciones de la comunidad, así como los medios de transporte, vías de comunicación y normas básicas de seguridad vial.',
    competencias: ['Social y ciudadana', 'Cultural y artística'],
    dfa: [
      'Identifica los grupos étnicos de la comunidad y respeta sus aportes culturales.',
      'Reconoce ocupaciones comunitarias y clasifica medios y vías de transporte aplicando seguridad vial.',
    ],
    contenidos: {
      conceptual:
        'Los grupos étnicos: originarios, afrodescendientes y otros, importancia y características, aportes culturales, tradiciones y costumbres; El trabajo en la comunidad: ocupaciones (maestra, bombero, agricultor, médico); Medios de transporte y vías de comunicación: concepto, importancia, terrestres, acuáticos y aéreos; Medidas de seguridad de usuarios: en medios de transporte, elementos básicos de tránsito (señales, pasos peatonales y semáforos)',
      procedimental:
        'Observación de videos y participación en miniferia cultural de grupos étnicos destacando sus aportes culturales; Dibujo libre "Así trabaja mi comunidad" y proyecto "Miniferia del trabajo"; Clasificación con tarjetas ilustradas de transportes terrestres, acuáticos y aéreos; Participación en circuito vial en el aula o patio como peatones y conductores',
      actitudinal:
        'Valoración respetuosa de las culturas, tradiciones, aportes étnicos y trabajos de la comunidad; Cumplimiento de normas de seguridad vial que protegen a todos',
    },
    indicadores: [
      'Identifica grupos étnicos (originarios, afrodescendientes y otros), sus aportes culturales, tradiciones y costumbres con respeto.',
      'Explica qué es el trabajo, las ocupaciones (maestra, bombero, agricultor, médico) y su importancia para el desarrollo de la comunidad.',
      'Identifica el concepto, importancia y clasificación de vías y medios de transporte (terrestres, acuáticos y aéreos).',
      'Aplica medidas básicas de seguridad en medios de transporte y reconoce elementos de tránsito (señales, pasos peatonales y semáforos).',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio: ¿en qué trabajan mis familiares y cómo llego a la escuela?'],
      formativa: ['Collage de ocupaciones y juego de clasificación de medios de transporte'],
      sumativa: ['Participación en miniferia del trabajo y circuito vial aplicando señales básicas'],
    },
    ejesTransversalesSugeridos: ['Derechos humanos', 'Educación en valores'],
    recursosSugeridos: [
      'Tarjetas de grupos étnicos, ocupaciones y transportes',
      'Señales de tránsito y semáforo de cartulina',
      'Cinta adhesiva para marcar pasos peatonales',
    ],
    semanaSugerida: {
      inicio: 'Muestra visual de aportes de grupos étnicos y oficios esenciales de la comunidad.',
      desarrollo: 'Clasificación de transportes (terrestres, acuáticos, aéreos) y montaje de circuito vial en el aula.',
      cierre: 'Recorrido como peatones responsables y reflexión oral sobre la importancia de cada ocupación.',
      evidencia: 'Mural clasificatorio de transportes y desempeño en el circuito vial.',
      criterio: 'Respeta la diversidad étnica y laboral, clasifica transportes y sigue señales viales básicas.',
      instrumento: 'Lista de cotejo de desempeño',
    },
  },
  {
    id: 'soc-t2-02',
    codigo: 'SOC-1-T2-02',
    asignaturaId: 'sociales',
    trimestre: 2,
    area: 'Interacción del Ser Humano con el Ambiente Natural y Social',
    objetivo:
      'Reconocer los recursos naturales de la comunidad (agua, suelo, flora y fauna), su clasificación en renovables y no renovables, las medidas de conservación y las actividades económicas primarias (agricultura, pesca y ganadería).',
    competencias: ['Conocimiento e interacción con el mundo físico', 'Social y ciudadana', 'Emprendimiento'],
    dfa: [
      'Distingue recursos naturales renovables y no renovables y propone acciones para conservarlos.',
      'Clasifica actividades económicas primarias (agricultura, pesca y ganadería) de su comunidad.',
    ],
    contenidos: {
      conceptual:
        'Los recursos naturales de la comunidad: concepto, beneficios (agua, suelo, flora y fauna), renovables y no renovables, medidas de conservación; Actividades económicas primarias: concepto, importancia, agricultura, pesca y ganadería',
      procedimental:
        'Caminata guiada alrededor de la escuela para identificar recursos naturales visibles; Diseño de un lapbook sobre recursos naturales, clasificación y medidas de conservación; Elaboración de un friso desplegable e ilustrativo sobre agricultura, pesca y ganadería',
      actitudinal:
        'Interés y responsabilidad hacia el cuidado de los recursos naturales y valoración del trabajo productivo primario',
    },
    indicadores: [
      'Describe los recursos naturales (agua, suelo, flora, fauna) y los clasifica en renovables y no renovables.',
      'Ejemplifica medidas concretas para conservar los recursos naturales de su comunidad.',
      'Clasifica y valora las actividades económicas primarias (agricultura, pesca y ganadería).',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas: ¿qué alimentos vienen de la tierra, del mar o de las fincas?'],
      formativa: ['Caminata de observación y registro de recursos naturales del entorno escolar'],
      sumativa: ['Lapbook de recursos naturales y friso ilustrado de actividades primarias'],
    },
    ejesTransversalesSugeridos: ['Educación ambiental', 'Emprendimiento'],
    recursosSugeridos: [
      'Cartulinas dobladas para lapbook y friso',
      'Recortes de agua, suelo, plantas, animales y faenas agrícolas/pesqueras/ganaderas',
      'Colores y goma',
    ],
    semanaSugerida: {
      inicio: 'Caminata corta por los alrededores escolares identificando agua, suelo, flora y fauna.',
      desarrollo: 'Armado del lapbook (renovables / no renovables + conservación) y friso de agricultura, pesca y ganadería.',
      cierre: 'Compromiso oral de una acción diaria para cuidar un recurso natural de la comunidad.',
      evidencia: 'Lapbook y friso desplegable ilustrados.',
      criterio: 'Clasifica recursos naturales, propone medidas de cuidado y distingue agricultura, pesca y ganadería.',
      instrumento: 'Rúbrica de producto gráfico',
    },
  },
  {
    id: 'soc-t3-01',
    codigo: 'SOC-1-T3-01',
    asignaturaId: 'sociales',
    trimestre: 3,
    area: 'Acontecimientos Cívicos, Ciudadanos e Históricos de los Pueblos',
    objetivo:
      'Describir con respeto los principales hechos históricos de Panamá, los Símbolos de la Nación y los elementos representativos de la nacionalidad para fortalecer la identidad y el orgullo patrio.',
    competencias: ['Social y ciudadana', 'Cultural y artística'],
    dfa: [
      'Ordena hechos históricos clave y reconoce la Bandera, el Himno y el Escudo Nacional.',
      'Identifica los elementos representativos de la nacionalidad panameña.',
    ],
    contenidos: {
      conceptual:
        'Hechos históricos de la nación: Fundación de Panamá (15 de agosto de 1519), Inauguración del Canal (15 de agosto de 1914), Fiestas de noviembre (3, 5, 10 y 28); Símbolos Patrios: Día de los símbolos patrios, Bandera Nacional, Himno Nacional y Escudo Nacional; Elementos representativos de la nacionalidad: Flor del Espíritu Santo, la moneda, la pollera y el montuno, el águila arpía',
      procedimental:
        'Observación de videos infantiles de historia patria; Ordenamiento cronológico de tarjetas ilustrativas de hechos históricos; Coloreado y exposición mural de los Símbolos de la Nación; Elaboración de un lapbook de los elementos representativos de la nacionalidad',
      actitudinal: 'Respeto, orgullo y participación cívica en los actos y celebraciones de los días patrios',
    },
    indicadores: [
      'Describe y ordena hechos históricos relevantes de Panamá (Fundación de Panamá en 1519, Canal en 1914 y fechas de noviembre 3, 5, 10 y 28).',
      'Identifica con respeto los Símbolos de la Nación: Bandera Nacional, Himno Nacional y Escudo Nacional.',
      'Reconoce los elementos representativos de la nacionalidad: Flor del Espíritu Santo, la moneda, la pollera y el montuno, y el águila arpía.',
    ],
    evaluacion: {
      diagnostica: ['Reconocimiento visual de la Bandera y preguntas sobre fiestas patrias en noviembre'],
      formativa: ['Ordenamiento cronológico de tarjetas de fechas patrias y canto respetuoso del Himno'],
      sumativa: ['Lapbook "Elementos representativos de Panamá" y mural de los Símbolos Patrios'],
    },
    ejesTransversalesSugeridos: ['Educación en valores', 'Derechos humanos'],
    recursosSugeridos: [
      'Tarjetas cronológicas de hechos históricos (1519, 1914 y fechas de noviembre)',
      'Láminas de la Bandera, Escudo y letra del Himno Nacional',
      'Imágenes de la Flor del Espíritu Santo, la moneda, la pollera, el montuno y el águila arpía',
    ],
    semanaSugerida: {
      inicio: 'Video corto sobre nuestra historia patria y postura de respeto ante los Símbolos Nacionales.',
      desarrollo: 'Línea de tiempo con tarjetas (15 de agosto de 1519, 1914; 3, 5, 10 y 28 de noviembre) y creación de lapbook de elementos representativos.',
      cierre: 'Muestra cívica en el aula presentando su lapbook y cantando una estrofa del Himno con respeto.',
      evidencia: 'Lapbook de nacionalidad y secuencia cronológica correcta.',
      criterio: 'Reconoce fechas patrias (sin errores), los 3 Símbolos Patrios y los 4 elementos representativos.',
      instrumento: 'Lista de cotejo cívica',
    },
  },
  {
    id: 'soc-t3-02',
    codigo: 'SOC-1-T3-02',
    asignaturaId: 'sociales',
    trimestre: 3,
    area: 'Acontecimientos Cívicos, Ciudadanos e Históricos de los Pueblos',
    objetivo:
      'Reconocer la evolución y tradiciones culturales de la comunidad (antes y ahora) y relacionar situaciones cotidianas con los deberes y derechos de los niños para fomentar la convivencia respetuosa.',
    competencias: ['Social y ciudadana', 'Socioemocional', 'Cultural y artística'],
    dfa: [
      'Compara cómo era su comunidad antes y ahora e identifica sus tradiciones y folklore.',
      'Distingue deberes y derechos básicos de los niños en la familia, escuela y comunidad.',
    ],
    contenidos: {
      conceptual:
        'Evolución de la comunidad: concepto, características, fundación de la comunidad, forma de vida de antepasados (folklore, juegos, cuentos y leyendas); Deberes y derechos de los niños: antecedentes, acontecimientos vividos en el hogar, la escuela y la comunidad, normas de convivencia',
      procedimental:
        'Entrevista sencilla a un familiar sobre cómo era la comunidad antes; Cuadro comparativo ilustrado "antes y ahora" y juego de roles "Así vivían antes"; Clasificación de tarjetas ilustradas de deberes y derechos y sociodrama de convivencia',
      actitudinal:
        'Aceptación de los cambios positivos de la comunidad, aprecio por las tradiciones y responsabilidad en el cumplimiento de deberes y respeto de derechos',
    },
    indicadores: [
      'Describe la evolución de la comunidad (viviendas, transporte, servicios) comparando antes y ahora.',
      'Identifica elementos culturales locales (vestidos, bailes, juegos, comidas, cuentos y leyendas).',
      'Explica antecedentes, acontecimientos cotidianos, derechos y deberes de los niños en el hogar, la escuela y la comunidad.',
    ],
    evaluacion: {
      diagnostica: ['Comparación de fotos antiguas y actuales de una escuela o calle'],
      formativa: ['Clasificación de tarjetas ("Tengo derecho a..." / "Debo...")'],
      sumativa: ['Cuadro comparativo "Antes y ahora" + sociodrama breve de deberes y derechos'],
    },
    ejesTransversalesSugeridos: ['Derechos humanos', 'Educación en valores'],
    recursosSugeridos: [
      'Imágenes comparativas antiguo/moderno',
      'Tarjetas ilustradas de deberes y derechos',
      'Guía breve de entrevista familiar',
    ],
    semanaSugerida: {
      inicio: 'Diálogo sobre fotos antiguas y actuales: ¿qué cambió y qué sigue igual en la comunidad?',
      desarrollo: 'Elaboración del cuadro "antes y ahora", relato de un juego tradicional y clasificación de deberes/derechos.',
      cierre: 'Sociodrama en grupos mostrando un derecho junto al deber correspondiente.',
      evidencia: 'Cuadro comparativo ilustrado y participación en sociodrama.',
      criterio: 'Compara cambios temporales de la comunidad y distingue deberes de derechos.',
      instrumento: 'Escala estimativa de convivencia',
    },
  },

  // =========================================================================
  // CIENCIAS NATURALES — 1.º GRADO (2 sesiones/sem · 3 áreas oficiales 2026)
  // =========================================================================
  {
    id: 'nat-t1-01',
    codigo: 'NAT-1-T1-01',
    asignaturaId: 'naturales',
    trimestre: 1,
    area: 'Ciencias de la Vida',
    objetivo:
      'Explorar el entorno utilizando los cinco sentidos con hábitos de cuidado e higiene, y distinguir hábitos de vida saludable (plato de la alimentación saludable, consumo de agua, actividad física e higiene) para cuidar la salud.',
    competencias: ['Conocimiento e interacción con el mundo físico', 'Socioemocional'],
    dfa: [
      'Asocia cada uno de los cinco sentidos con su órgano y practica su cuidado e higiene.',
      'Clasifica alimentos del plato saludable y valora la hidratación, el ejercicio, el descanso y la higiene.',
    ],
    contenidos: {
      conceptual:
        'Los sentidos: vista, audición, olfato, gusto y tacto, cuidado e higiene de los sentidos; Hábitos de vida saludable: plato de la alimentación saludable (MINSA), consumo de agua e hidratación, actividades físicas y consecuencias del sedentarismo, hábitos de higiene (lavado, ropa limpia, descanso y sueño)',
      procedimental:
        'Exploración sensorial guiada en el aula y patio y juego digital de asociación de imágenes, sonidos y texturas; Clasificación de alimentos según el plato de la alimentación saludable (más, menos, ocasional); Registro gráfico de vasos de agua diarios, actividades al aire libre y práctica de lavado de manos y dientes',
      actitudinal:
        'Curiosidad respetuosa al explorar el entorno, autocuidado de los órganos de los sentidos y responsabilidad por su salud física y bienestar emocional',
    },
    indicadores: [
      'Identifica los órganos de los cinco sentidos, describe el entorno mediante ellos y practica hábitos para cuidarlos.',
      'Reconoce y clasifica alimentos según el plato de la alimentación saludable (más, menos, ocasional) y registra su consumo de agua.',
      'Predice consecuencias del sedentarismo (aumento de peso, falta de agilidad y coordinación, corazón menos fuerte).',
      'Aplica hábitos de higiene antes y después de la actividad física (lavado de manos y dientes, uso de ropa limpia e hidratación).',
    ],
    evaluacion: {
      diagnostica: ['Tarjetas flash de los 5 sentidos y preguntas sobre lo que desayunaron'],
      formativa: ['Estaciones sensoriales, juego digital de asociación y clasificación de recortes en el plato saludable'],
      sumativa: ['Rutina ilustrada de cuidado de los sentidos, plato saludable y registro de agua e higiene'],
    },
    ejesTransversalesSugeridos: ['Educación en valores'],
    recursosSugeridos: [
      'Tarjetas de los 5 sentidos y objetos con texturas/olores seguros',
      'Lámina del plato de la alimentación saludable (MINSA)',
      'Recortes de alimentos y registro gráfico de vasos de agua',
    ],
    semanaSugerida: {
      inicio: 'Exploración sensorial guiada asociando cada percepción con el órgano del sentido.',
      desarrollo: 'Armado del plato saludable (más, menos, ocasional), registro de vasos de agua y práctica de lavado de manos.',
      cierre: 'Reflexión sobre cómo el ejercicio, el descanso y la higiene fortalecen nuestro cuerpo.',
      evidencia: 'Plato de la alimentación saludable clasificado y rutina ilustrada de higiene.',
      criterio: 'Relaciona sentidos-órganos-cuidado y clasifica correctamente alimentos saludables e hidratación.',
      instrumento: 'Lista de cotejo de salud',
    },
  },
  {
    id: 'nat-t1-02',
    codigo: 'NAT-1-T1-02',
    asignaturaId: 'naturales',
    trimestre: 1,
    area: 'Ciencias de la Vida',
    objetivo:
      'Distinguir los seres vivos de los elementos no vivos en el entorno escolar y describir sus necesidades básicas (refugio, agua, aire y alimento) para promover el cuidado de su hábitat.',
    competencias: ['Conocimiento e interacción con el mundo físico', 'Aprender a aprender'],
    dfa: [
      'Diferencia seres vivos y elementos no vivos según características observables.',
      'Reconoce que los seres vivos necesitan agua, aire, alimento y refugio para sobrevivir.',
    ],
    contenidos: {
      conceptual:
        'Necesidades básicas de los seres vivos: lugar donde habita o refugio, agua, aire y alimento; Vivo y no vivo: características observables, comparación de seres vivos y objetos sin vida',
      procedimental:
        'Exploración del patio escolar para identificar plantas, animales y objetos inertes; Comparación de las características de seres vivos con objetos sin vida; Clasificación de recortes en dos grupos (vivos y no vivos) y dibujo de un ser vivo en su hábitat con sus cuatro necesidades básicas',
      actitudinal: 'Interés, curiosidad y respeto hacia todos los seres vivos y el cuidado de su entorno natural',
    },
    indicadores: [
      'Distingue, compara y clasifica correctamente seres vivos y objetos sin vida mediante observación directa o imágenes.',
      'Identifica agua, aire, alimento y refugio como necesidades básicas de los seres vivos en su hábitat.',
    ],
    evaluacion: {
      diagnostica: ['Comparación rápida entre una planta real y una piedra del patio'],
      formativa: ['Clasificación de recortes en "Vivos" y "No vivos" justificando oralmente'],
      sumativa: ['Dibujo rotulado de un ser vivo mostrando agua, aire, alimento y refugio'],
    },
    ejesTransversalesSugeridos: ['Educación ambiental'],
    recursosSugeridos: [
      'Revistas y recortes de seres vivos y objetos inertes',
      'Lupas escolares para exploración de patio',
      'Hojas de trabajo de hábitats',
    ],
    semanaSugerida: {
      inicio: 'Caminata corta al patio para listar cosas vivas y no vivas que observan.',
      desarrollo: 'Clasificación de recortes y discusión guiada sobre qué necesitan los animales y plantas para vivir.',
      cierre: 'Presentación del dibujo de un ser vivo señalando sus 4 necesidades: agua, aire, alimento y refugio.',
      evidencia: 'Clasificación correcta (vivo/no vivo) e ilustración de necesidades básicas.',
      criterio: 'Diferencia vivos de inertes y representa agua, aire, alimento y refugio.',
      instrumento: 'Escala estimativa',
    },
  },
  {
    id: 'nat-t2-01',
    codigo: 'NAT-1-T2-01',
    asignaturaId: 'naturales',
    trimestre: 2,
    area: 'Ciencias de la Vida',
    objetivo:
      'Describir y secuenciar las etapas del ciclo de vida de plantas y animales (nacimiento, crecimiento, reproducción y muerte) mediante observación directa y experimentos sencillos como la germinación.',
    competencias: ['Conocimiento e interacción con el mundo físico', 'Aprender a aprender'],
    dfa: [
      'Ordena las etapas del ciclo de vida de una planta y de un animal.',
      'Observa y registra los cambios en la germinación de una semilla.',
    ],
    contenidos: {
      conceptual:
        'Ciclo de vida de los seres vivos: etapas de plantas y animales (nacimiento, crecimiento, reproducción y muerte), similitudes y diferencias entre ciclos, germinación de una semilla',
      procedimental:
        'Observación de secuencias visuales y comparación de similitudes y diferencias entre ciclos de vida de plantas y animales; Ordenamiento de tarjetas secuenciales; Experimento sencillo de germinación de semilla en algodón húmedo con registro semanal de cambios',
      actitudinal: 'Curiosidad científica, paciencia y respeto por las plantas y animales durante la observación experimental',
    },
    indicadores: [
      'Identifica y nombra las etapas principales del ciclo de vida (nacimiento, crecimiento, reproducción, muerte).',
      'Ordena secuencias visuales e identifica similitudes y diferencias en el desarrollo de plantas y animales.',
      'Registra mediante dibujos los cambios observados en una semilla durante la germinación.',
    ],
    evaluacion: {
      diagnostica: ['Conversación: ¿cómo era un árbol grande antes de crecer?'],
      formativa: ['Ordenamiento de tarjetas del ciclo de una planta y de un animal'],
      sumativa: ['Diario gráfico de germinación (antes, durante y después) y explicación oral del ciclo'],
    },
    ejesTransversalesSugeridos: ['Educación ambiental'],
    recursosSugeridos: [
      'Vasos transparentes, algodón, agua y semillas de frijol',
      'Tarjetas secuenciales de ciclos de vida',
      'Hojas de registro de observación semanal',
    ],
    semanaSugerida: {
      inicio: 'Observación de tarjetas mezcladas de una semilla y una planta grande para anticipar el orden.',
      desarrollo: 'Montaje del vaso de germinación y comparación de ciclos de plantas y animales en equipo.',
      cierre: 'Dibujo y explicación de los cambios observados y de las 4 etapas del ciclo de vida.',
      evidencia: 'Rueda del ciclo de vida y bitácora gráfica de germinación.',
      criterio: 'Secuencia nacimiento, crecimiento, reproducción y muerte y registra cambios reales de la semilla.',
      instrumento: 'Rúbrica de observación experimental',
    },
  },
  {
    id: 'nat-t3-01',
    codigo: 'NAT-1-T3-01',
    asignaturaId: 'naturales',
    trimestre: 3,
    area: 'Ciencias Físicas y Químicas',
    objetivo:
      'Comparar las características físicas observables de distintos materiales del entorno (brillo, textura, flotabilidad y dureza) mediante la exploración sensorial y experiencias prácticas sencillas.',
    competencias: ['Conocimiento e interacción con el mundo físico', 'Aprender a aprender'],
    dfa: [
      'Describe objetos cotidianos según su brillo, textura, dureza y flotabilidad.',
      'Predice y comprueba experimentalmente qué objetos flotan o se hunden en el agua.',
    ],
    contenidos: {
      conceptual:
        'Características físicas de los materiales: brillo (brillante y opaco), textura (liso y rugoso), flotabilidad (flota o se hunde), dureza (duro y suave)',
      procedimental:
        'Exploración con vista y tacto de objetos del aula y hogar; Predicción y comprobación en un recipiente con agua para registrar cuáles flotan y cuáles se hunden; Clasificación de objetos según brillo, textura, dureza y flotabilidad',
      actitudinal:
        'Curiosidad por experimentar con materiales, cuidado de los implementos usados y respeto por las observaciones de sus compañeros',
    },
    indicadores: [
      'Describe características físicas (brillo, textura, dureza, flotabilidad) de diversos materiales.',
      'Predice y comprueba experimentalmente si un objeto flota o se hunde, registrando sus resultados.',
      'Clasifica objetos o imágenes según sus propiedades físicas observables.',
    ],
    evaluacion: {
      diagnostica: ['Tocar dos objetos distintos (esponja y piedra) y describir qué sienten'],
      formativa: ['Predicción oral antes de sumergir objetos en la bandeja de agua'],
      sumativa: ['Tabla ilustrada de clasificación: brillante/opaco, liso/rugoso, duro/suave, flota/se hunde'],
    },
    ejesTransversalesSugeridos: ['Educación ambiental'],
    recursosSugeridos: [
      'Recipiente plástico grande con agua',
      'Objetos seguros: piedra, esponja, hoja, tapa plástica, cuchara metálica, trozo de madera',
      'Tabla pictórica de registro',
    ],
    semanaSugerida: {
      inicio: 'Caja de exploración táctil y visual para comparar brillo, textura y dureza.',
      desarrollo: 'Experimento "¿flota o se hunde?" formulando predicciones previas y registrando resultados.',
      cierre: 'Socialización de los hallazgos agrupando los objetos en las 4 propiedades físicas.',
      evidencia: 'Tabla experimental completada con dibujos y símbolos.',
      criterio: 'Predice, comprueba y clasifica correctamente brillo, textura, dureza y flotabilidad.',
      instrumento: 'Lista de cotejo experimental',
    },
  },
  {
    id: 'nat-t3-03',
    codigo: 'NAT-1-T3-03',
    asignaturaId: 'naturales',
    trimestre: 3,
    area: 'Ciencias Físicas y Químicas',
    objetivo:
      'Experimentar la importancia de la luz para ver, distinguir fuentes naturales y artificiales, clasificar materiales transparentes, traslúcidos y opacos, y observar cómo se forman y cambian las sombras según la distancia y posición de la fuente de luz.',
    competencias: ['Conocimiento e interacción con el mundo físico', 'Aprender a aprender'],
    dfa: [
      'Reconoce la importancia de la luz para ver y distingue fuentes naturales y artificiales.',
      'Clasifica materiales en transparentes, traslúcidos y opacos y explica la formación de sombras.',
    ],
    contenidos: {
      conceptual:
        'Luz y sombra: importancia de la luz para ver, fuentes naturales y artificiales; Paso de la luz en materiales: transparentes, traslúcidos y opacos; Formación de sombras: distancia y posición de la fuente de luz',
      procedimental:
        'Observación y comparación de fuentes de luz (Sol, lámpara, linterna); Experimento frente a una linterna con vidrio o plástico claro, papel y cartón para clasificar paso de la luz; Práctica en rincón oscurecido moviendo la linterna para comprobar cómo cambia el tamaño y forma de la sombra',
      actitudinal:
        'Curiosidad por investigar la luz y la sombra, trabajo ordenado durante experimentos y cuidado de la vista ante luces intensas',
    },
    indicadores: [
      'Reconoce que la luz es necesaria para ver y diferencia fuentes naturales y artificiales.',
      'Clasifica materiales en transparentes, traslúcidos y opacos mediante experimentos sencillos.',
      'Explica cómo se forman las sombras y cómo cambian de tamaño o forma según distancia y posición de la fuente de luz.',
    ],
    evaluacion: {
      diagnostica: ['Conversatorio: ¿qué vemos cuando está todo oscuro y qué usamos para alumbrar?'],
      formativa: ['Prueba de la linterna con materiales transparentes, traslúcidos y opacos'],
      sumativa: ['Registro dibujado de fuentes de luz, clasificación de 3 materiales y cambio de sombra'],
    },
    ejesTransversalesSugeridos: ['Educación ambiental'],
    recursosSugeridos: [
      'Linternas seguras (sin apuntar a los ojos)',
      'Láminas de plástico transparente, papel mantequilla/hoja blanca y cartón',
      'Siluetas de cartón para proyectar sombras',
    ],
    semanaSugerida: {
      inicio: 'Identificación visual de fuentes naturales (Sol) y artificiales (linterna, lámpara).',
      desarrollo: 'Experimento de paso de luz (transparente, traslúcido, opaco) y juego de sombras cambiando distancia/posición de la linterna.',
      cierre: 'Conclusión grupal sobre por qué se forman las sombras y cuidado de los ojos frente a luces fuertes.',
      evidencia: 'Ficha ilustrada de clasificación óptica y observación de sombras.',
      criterio: 'Distingue fuentes, clasifica paso de la luz y relaciona posición de la luz con tamaño de sombra.',
      instrumento: 'Escala estimativa de indagación',
    },
  },
  {
    id: 'nat-t3-02',
    codigo: 'NAT-1-T3-02',
    asignaturaId: 'naturales',
    trimestre: 3,
    area: 'Ciencias de la Tierra y el Universo',
    objetivo:
      'Distinguir los principales cuerpos celestes (el planeta Tierra, el Sol, la Luna y las estrellas) y relacionar la presencia o ausencia del Sol con el día y la noche, la luminosidad y la sensación térmica.',
    competencias: ['Conocimiento e interacción con el mundo físico', 'Aprender a aprender'],
    dfa: [
      'Identifica la Tierra, el Sol, la Luna y las estrellas como cuerpos celestes.',
      'Compara el día y la noche considerando luminosidad, sensación térmica y cuerpos celestes visibles.',
    ],
    contenidos: {
      conceptual:
        'Cuerpos celestes: el planeta Tierra, el Sol, la Luna y las estrellas; Día y noche: amanecer, día, anochecer y noche, cambios de luminosidad y sensación térmica',
      procedimental:
        'Observación guiada del cielo diurno y comparación con imágenes del cielo nocturno; Construcción de un modelo de los cuerpos celestes y sus características; Registro en dibujos de las características del día y la noche (luz, calor y astros visibles)',
      actitudinal: 'Curiosidad y asombro por los cuerpos celestes y disposición para participar en observaciones y diálogos',
    },
    indicadores: [
      'Identifica los cuerpos celestes (planeta Tierra, Sol, Luna y estrellas), construye un modelo sencillo y explica su relación con la vida.',
      'Asocia la salida del Sol con el amanecer/día y su puesta con el anochecer/noche, notando cambios de luminosidad.',
      'Compara el día y la noche según los astros visibles, la luz y la sensación térmica mediante dibujos o descripciones.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas: ¿qué vemos en el cielo cuando vamos a la escuela y cuando dormimos?'],
      formativa: ['Clasificación de imágenes de cielo diurno y nocturno y sensaciones de luz/calor'],
      sumativa: ['Modelo o mural partido "Día y noche" destacando Tierra, Sol, Luna y estrellas'],
    },
    ejesTransversalesSugeridos: ['Educación ambiental'],
    recursosSugeridos: [
      'Imágenes/videos del planeta Tierra, Sol, Luna y estrellas',
      'Cartulina azul oscura/celeste, papel amarillo y plateado',
      'Plastilina para modelo sencillo de astros',
    ],
    semanaSugerida: {
      inicio: 'Observación guiada del cielo real (sin mirar directo al Sol) e imágenes del cielo nocturno.',
      desarrollo: 'Construcción de un modelo/mural de la Tierra, Sol, Luna y estrellas comparando día y noche (luz y calor).',
      cierre: 'Explicación oral de qué cambia en luminosidad y sensación térmica del amanecer al anochecer.',
      evidencia: 'Modelo o mural comparativo día/noche con los 4 cuerpos celestes.',
      criterio: 'Identifica Tierra, Sol, Luna y estrellas y compara correctamente luminosidad y calor entre día y noche.',
      instrumento: 'Lista de cotejo de ciencias de la Tierra',
    },
  },
];
