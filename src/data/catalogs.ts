import {
  AsignaturaInfo,
  BloqueActividad,
  DiaSemana,
  FaseIndagacion,
  GradoId,
  HorarioSemanal,
  PerfilCentro,
} from '../types/meduca';

export const GRADOS_PRIMARIA: { id: GradoId; nombre: string; corto: string; ciclo: string }[] = [
  { id: 1, nombre: '1.º Grado', corto: '1.º', ciclo: 'Ciclo Inicial' },
  { id: 2, nombre: '2.º Grado', corto: '2.º', ciclo: 'Ciclo Inicial' },
  { id: 3, nombre: '3.º Grado', corto: '3.º', ciclo: 'Ciclo Inicial' },
  { id: 4, nombre: '4.º Grado', corto: '4.º', ciclo: 'Ciclo Intermedio' },
  { id: 5, nombre: '5.º Grado', corto: '5.º', ciclo: 'Ciclo Intermedio' },
  { id: 6, nombre: '6.º Grado', corto: '6.º', ciclo: 'Ciclo Intermedio' },
];

export const ASIGNATURAS_MEDUCA: AsignaturaInfo[] = [
  {
    id: 'espanol',
    nombre: 'Español',
    horasSemanales: 8,
    horasPorGrado: { 1: 8, 2: 8, 3: 7, 4: 7, 5: 7, 6: 7 },
    areasPrincipales: [
      'Comunicación Oral y Escrita',
      'Estructura de la Lengua',
      'Comprensión Lectora',
      'Apreciación y Creación Literaria',
    ],
    areasPorGrado: {
      1: [
        'Fase de Apresto',
        'Comunicación Oral y Escrita',
        'Estructura de la Lengua',
        'Comprensión Lectora',
        'Apreciación y Creación Literaria',
      ],
      2: [
        'Comunicación Oral y Escrita',
        'Estructura de la Lengua',
        'Comprensión Lectora',
        'Apreciación y Creación Literaria',
      ],
      3: [
        'Comunicación Oral y Escrita',
        'Estructura de la Lengua',
        'Comprensión Lectora',
        'Apreciación y Creación Literaria',
      ],
      4: [
        'Comunicación Oral y Escrita',
        'Estructura de la Lengua',
        'Comprensión Lectora',
        'Apreciación y Creación Literaria',
      ],
      5: [
        'Comunicación Oral y Escrita',
        'Estructura de la Lengua',
        'Comprensión Lectora',
        'Apreciación y Creación Literaria',
      ],
      6: [
        'Comunicación Oral y Escrita',
        'Estructura de la Lengua',
        'Comprensión Lectora',
        'Apreciación y Creación Literaria',
      ],
    },
    descripcion: 'Comunicación oral, estructura gramatical y ortográfica, comprensión lectora y creación literaria.',
  },
  {
    id: 'matematica',
    nombre: 'Matemática',
    horasSemanales: 7,
    horasPorGrado: { 1: 7, 2: 7, 3: 6, 4: 6, 5: 5, 6: 5 },
    areasPrincipales: [
      'Aritmética',
      'Sistemas de Medidas',
      'Geometría',
      'Estadística y Probabilidad',
    ],
    areasPorGrado: {
      1: [
        'Aritmética',
        'Álgebra',
        'Sistema de Medidas',
        'Geometría',
        'Estadística y Probabilidad',
      ],
      2: [
        'Aritmética',
        'Álgebra',
        'Sistema de Medidas',
        'Geometría',
        'Estadística y Probabilidad',
      ],
      3: [
        'Aritmética',
        'Álgebra',
        'Sistema de Medidas',
        'Geometría',
        'Estadística y Probabilidad',
      ],
      4: [
        'Aritmética',
        'Álgebra',
        'Sistema de Medidas',
        'Geometría',
        'Estadística y Probabilidad',
      ],
      5: [
        'Aritmética',
        'Álgebra',
        'Sistema de Medidas',
        'Geometría',
        'Estadística y Probabilidad',
      ],
      6: [
        'Aritmética',
        'Álgebra',
        'Sistema de Medidas',
        'Geometría',
        'Estadística y Probabilidad',
      ],
    },
    descripcion: 'Numeración, operaciones, fracciones y decimales, geometría, medidas y análisis de datos.',
  },
  {
    id: 'sociales',
    nombre: 'Ciencias Sociales',
    horasSemanales: 2,
    horasPorGrado: { 1: 2, 2: 2, 3: 4, 4: 4, 5: 4, 6: 4 },
    areasPrincipales: [
      'Naturaleza y Sociedad en el Espacio',
      'Dinámica e Interacción del Ser Humano con el Ambiente',
      'Convivencia Armónica con el Medio Natural y Social',
      'Acontecimientos Históricos de los Pueblos',
    ],
    areasPorGrado: {
      1: [
        'Naturaleza y Sociedad en el Espacio',
        'Interacción del Ser Humano con el Ambiente Natural y Social',
        'Acontecimientos Cívicos, Ciudadanos e Históricos de los Pueblos',
      ],
      2: [
        'Naturaleza y Sociedad en el Espacio',
        'Interacción del Ser Humano con el Ambiente Natural y Social',
        'Acontecimientos Cívicos, Ciudadanos e Históricos de los Pueblos',
      ],
      3: [
        'Naturaleza y Sociedad en el Espacio',
        'Interacción del Ser Humano con el Ambiente Natural y Social',
        'Acontecimientos Cívicos, Ciudadanos e Históricos de los Pueblos',
      ],
      4: [
        'Naturaleza y Sociedad en el Espacio',
        'Interacción del Ser Humano con el Ambiente Natural y Social',
        'Acontecimientos Cívicos, Ciudadanos e Históricos de los Pueblos',
      ],
      5: [
        'Naturaleza y Sociedad en el Espacio',
        'Interacción del Ser Humano con el Ambiente Natural y Social',
        'Acontecimientos Cívicos, Ciudadanos e Históricos de los Pueblos',
      ],
      6: [
        'Naturaleza y Sociedad en el Espacio',
        'Interacción del Ser Humano con el Ambiente Natural y Social',
        'Acontecimientos Cívicos, Ciudadanos e Históricos de los Pueblos',
      ],
    },
    descripcion: 'Geografía de Panamá y el mundo, economía, civismo, derechos humanos e historia nacional.',
  },
  {
    id: 'naturales',
    nombre: 'Ciencias Naturales',
    horasSemanales: 2,
    horasPorGrado: { 1: 2, 2: 2, 3: 4, 4: 4, 5: 4, 6: 4 },
    areasPrincipales: [
      'Los Seres Vivos y sus Funciones',
      'Los Seres Vivos y su Ambiente',
      'La Materia, la Energía y sus Interacciones',
      'El Planeta Tierra y el Universo',
    ],
    areasPorGrado: {
      1: [
        'Ciencias de la Vida',
        'Ciencias Físicas y Químicas',
        'Ciencias de la Tierra y el Universo',
      ],
      2: [
        'Ciencias de la Vida',
        'Ciencias Físicas y Químicas',
        'Ciencias de la Tierra y el Universo',
      ],
      3: [
        'Ciencias de la Vida',
        'Ciencias Físicas y Químicas',
        'Ciencias de la Tierra y el Universo',
      ],
      4: [
        'Ciencias de la Vida',
        'Ciencias Físicas y Químicas',
        'Ciencias de la Tierra y el Universo',
      ],
      5: [
        'Ciencias de la Vida',
        'Ciencias Físicas y Químicas',
        'Ciencias de la Tierra y el Universo',
      ],
      6: [
        'Ciencias de la Vida',
        'Ciencias Físicas y Químicas',
        'Ciencias de la Tierra y el Universo',
      ],
    },
    descripcion: 'Sistemas del cuerpo humano, ecosistemas de Panamá, materia, energía, Tierra y universo.',
  },
  {
    id: 'religion',
    nombre: 'Religión, Moral y Valores',
    horasSemanales: 2,
    horasPorGrado: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 2 },
    areasPrincipales: [
      'Dios - Naturaleza',
      'Persona y Dignidad Humana',
      'Familia y Convivencia',
      'Comunidad y Servicio',
    ],
    areasPorGrado: {
      1: [
        'Persona',
        'Familia, Comunidad, Escuela e Iglesia',
        'Naturaleza - Dios',
      ],
      2: [
        'Persona',
        'Familia, Comunidad, Escuela e Iglesia',
        'Naturaleza - Dios',
      ],
      3: [
        'Persona',
        'Familia, Comunidad, Escuela e Iglesia',
        'Naturaleza - Dios',
      ],
      4: [
        'Persona',
        'Familia, Comunidad, Escuela e Iglesia',
        'Naturaleza - Dios',
      ],
      5: [
        'Persona',
        'Familia y Desarrollo – Escuela e Iglesia',
        'Naturaleza – Dios',
      ],
      6: [
        'Persona',
        'Familia Comunidad – Escuela e Iglesia',
        'Naturaleza – Dios',
      ],
    },
    descripcion: 'Aprecio por la creación, dignidad humana, ética cotidiana, familia, cultura de paz y servicio.',
  },
  {
    id: 'artistica',
    nombre: 'Expresiones Artísticas',
    horasSemanales: 3,
    horasPorGrado: { 1: 3, 2: 3, 3: 3, 4: 3, 5: 3, 6: 3 },
    areasPrincipales: [
      'Artes Plásticas',
      'Educación Musical',
      'Teatro y Expresión Corporal',
      'Danza y Folklore Nacional',
    ],
    areasPorGrado: {
      1: [
        'Creatividad y Artes Visuales',
        'Lenguaje Corporal en la Danza y Expresión Teatral',
        'Lenguaje Musical',
      ],
      2: [
        'Creatividad y Artes Visuales',
        'Lenguaje Corporal en la Danza y Expresión Teatral',
        'Lenguaje Musical',
      ],
      3: [
        'Creatividad y Artes Visuales',
        'Lenguaje Corporal en la Danza y Expresión Teatral',
        'Lenguaje Musical',
      ],
      4: [
        'Creatividad y Artes Visuales',
        'Lenguaje Corporal en la Danza y Expresión Teatral',
        'Lenguaje Musical',
      ],
      5: [
        'Creatividad y Artes Visuales',
        'Lenguaje Corporal en la Danza y Expresión Teatral',
        'Lenguaje Musical',
      ],
      6: [
        'Creatividad y Artes Visuales',
        'Lenguaje Corporal en la Danza y Expresión Teatral',
        'Lenguaje Musical',
      ],
    },
    descripcion: 'Artes plásticas, lectura y apreciación musical, teatro escolar y danzas folclóricas de Panamá.',
  },
  {
    id: 'edfisica',
    nombre: 'Educación Física',
    horasSemanales: 2,
    horasPorGrado: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 2 },
    areasPrincipales: [
      'Educación Corporal y del Movimiento',
      'Fisiología e Higiene de la Actividad Física',
      'Recreación y Vida al Aire Libre',
      'Danzas y Bailes Folklóricos',
      'Educación Deportiva',
    ],
    areasPorGrado: {
      1: [
        'Recreación y Desarrollo Motor',
        'Fisiología e Higiene para la Salud y la Actividad Física',
        'Educación Corporal y del Movimiento',
        'Bailes y Danzas Folklóricos',
        'Educación Deportiva',
      ],
      2: [
        'Recreación y Desarrollo Motor',
        'Fisiología e Higiene para la Salud y la Actividad Física',
        'Educación Corporal y del Movimiento',
        'Bailes y Danzas Folklóricos',
        'Educación Deportiva',
      ],
      3: [
        'Recreación y Desarrollo Motor',
        'Fisiología e Higiene para la Salud y la Actividad Física',
        'Educación Corporal y del Movimiento',
        'Bailes y Danzas Folklóricos',
        'Educación Deportiva',
      ],
      4: [
        'Recreación y Desarrollo Motor',
        'Fisiología e Higiene para la Salud y la Actividad Física',
        'Educación Corporal y del Movimiento',
        'Bailes y Danzas Folklóricos',
        'Educación Deportiva',
      ],
      5: [
        'Recreación y Desarrollo Motor',
        'Fisiología e Higiene para la Salud y la Actividad Física',
        'Educación Corporal y del Movimiento',
        'Bailes y Danzas Folklóricos',
        'Educación Deportiva',
      ],
      6: [
        'Recreación y Desarrollo Motor',
        'Fisiología e Higiene para la Salud y la Actividad Física',
        'Educación Corporal y del Movimiento',
        'Bailes y Danzas Folklóricos',
        'Educación Deportiva',
      ],
    },
    descripcion: 'Esquema corporal, fisiología e higiene, recreación y juegos tradicionales, danzas folclóricas y educación deportiva.',
  },
  {
    id: 'tecnologia',
    nombre: 'Tecnologías e Informática',
    horasSemanales: 3,
    horasPorGrado: { 1: 0, 2: 0, 3: 3, 4: 3, 5: 5, 6: 5 },
    notaPlanEstudio:
      'Según el Plan de Estudio EBG (Decreto Ejecutivo N.° 14 de 2025), Tecnologías e Informática se imparte formalmente desde 3.º a 6.º grado (3 h en 3.º–4.º y 5 h en 5.º–6.º). En 1.º y 2.º grado sus competencias digitales se abordan de manera transversal.',
    areasPrincipales: [
      'Conceptos Básicos de la Informática y la Computadora',
      'Manejo de Programas',
      'Comunicación y Ciudadanía Digital',
      'Lógica y Programación',
      'Familia y Desarrollo Comunitario',
      'Agropecuaria',
      'Artes Industriales',
    ],
    areasPorGrado: {
      3: [
        'Ciudadanía y Cultura Digital',
        'Herramientas Digitales Creativas',
        'Pensamiento Computacional',
        'Familia y Desarrollo Comunitario — Administración del Hogar',
        'Familia y Desarrollo Comunitario — Alimentación y Nutrición',
        'Familia y Desarrollo Comunitario — Desarrollo Humano',
        'Familia y Desarrollo Comunitario — Vivienda y Ambiente',
        'Familia y Desarrollo Comunitario — Vestuario y Textiles',
        'Agricultura — Jardín y Especies Vegetales',
        'Agricultura — Tecnología Práctica y Funcional',
        'Agricultura — Producción de Alimentos para Consumo Humano',
        'Agricultura — Ambiente y Agricultura Sostenible',
        'Artes Industriales',
      ],
      4: [
        'Ciudadanía y Cultura Digital',
        'Herramientas Digitales Creativas',
        'Pensamiento Computacional',
        'Familia y Desarrollo Comunitario — Administración del Hogar',
        'Familia y Desarrollo Comunitario — Alimentación y Nutrición',
        'Familia y Desarrollo Comunitario — Desarrollo Humano',
        'Familia y Desarrollo Comunitario — Vivienda y Ambiente',
        'Familia y Desarrollo Comunitario — Vestuario y Textiles',
        'Agricultura — Jardín y Especies Vegetales',
        'Agricultura — Tecnología Práctica y Funcional',
        'Agricultura — Producción de Alimentos para Consumo Humano',
        'Agricultura — Ambiente y Agricultura Sostenible',
        'Artes Industriales',
      ],
      5: [
        'Ciudadanía y Cultura Digital',
        'Herramientas Digitales Creativas',
        'Pensamiento Computacional',
        'Familia y Desarrollo Comunitario — Administración del Hogar',
        'Familia y Desarrollo Comunitario — Alimentación y Nutrición',
        'Familia y Desarrollo Comunitario — Desarrollo Humano',
        'Familia y Desarrollo Comunitario — Vivienda y Ambiente',
        'Familia y Desarrollo Comunitario — Vestuario y Textiles',
        'Agricultura — Jardín y Especies Vegetales',
        'Agricultura — Tecnología Práctica y Funcional',
        'Agricultura — Producción de Alimentos para Consumo Humano',
        'Agricultura — Agricultura Agrosostenible',
        'Artes Industriales',
      ],
      6: [
        'Ciudadanía y Cultura Digital',
        'Herramientas Digitales Creativas',
        'Pensamiento Computacional',
        'Familia y Desarrollo Comunitario — Administración del Hogar',
        'Familia y Desarrollo Comunitario — Alimentación y Nutrición',
        'Familia y Desarrollo Comunitario — Desarrollo Humano',
        'Familia y Desarrollo Comunitario — Vivienda y Ambiente',
        'Familia y Desarrollo Comunitario — Vestuario y Textiles',
        'Agricultura — Jardín y Especies Vegetales',
        'Agricultura — Tecnología Práctica y Funcional',
        'Agricultura — Alimentos para Consumo Humano',
        'Agricultura — Ambiente y Agricultura Sostenible',
        'Artes Industriales',
      ],
    },
    descripcion: 'Actualización Curricular 2026 de Tecnologías e Informática (3.º a 6.º): Informática (Ciudadanía y Cultura Digital, Herramientas Digitales Creativas y Pensamiento Computacional), Familia y Desarrollo Comunitario (5 áreas en 3.º a 6.º), Agricultura (4 áreas en 3.º a 6.º) y Artes Industriales.',
  },
];

export function getHorasAsignatura(
  asig: AsignaturaInfo | undefined,
  grado: GradoId
): number {
  if (!asig) return 2;
  return asig.horasPorGrado?.[grado] ?? asig.horasSemanales;
}

export function getAreasAsignatura(
  asig: AsignaturaInfo | undefined,
  grado: GradoId
): string[] {
  if (!asig) return [];
  return asig.areasPorGrado?.[grado] ?? asig.areasPrincipales;
}

export const FASES_INDAGACION_ECBI: FaseIndagacion[] = [
  '1. Focalización (Pregunta investigable)',
  '2. Exploración (Predicción y prueba)',
  '3. Reflexión (Evidencias y explicación)',
  '4. Aplicación (Transferencia)',
];

export const DIRECCIONES_REGIONALES: string[] = [
  'Panamá Centro',
  'Panamá Oeste',
  'Panamá Norte',
  'Panamá Este',
  'San Miguelito',
  'Colón',
  'Coclé',
  'Herrera',
  'Los Santos',
  'Veraguas',
  'Chiriquí',
  'Bocas del Toro',
  'Darién',
  'Comarca Ngäbe-Buglé',
  'Comarca Guna Yala',
  'Comarca Emberá-Wounaan',
];

export const COMPETENCIAS_BASICAS: string[] = [
  'Comunicativa',
  'Pensamiento Lógico-Matemático',
  'Conocimiento e Interacción con el Mundo Físico',
  'Tratamiento de la Información y Competencia Digital',
  'Social y Ciudadana',
  'Cultural y Artística',
  'Aprender a Aprender',
  'Autonomía e Iniciativa Personal',
  'Socioemocional',
  'Emprendimiento',
];

export const EJES_TRANSVERSALES: string[] = [
  'Educación en Valores y Derechos Humanos',
  'Educación para la Salud y Nutrición',
  'Salud Mental y Bienestar Socioemocional',
  'Educación Ambiental y Desarrollo Sostenible',
  'Inteligencia Artificial y Ciudadanía Digital',
  'Cultura Nacional y Folklore Panameño',
  'Educación Vial y Prevención de Riesgos',
  'Inclusión y Atención a la Diversidad',
  'Educación en Población y Convivencia Pacífica',
];

export const INSTRUMENTOS_EVALUACION: string[] = [
  'Lista de cotejo',
  'Escala estimativa',
  'Rúbrica analítica',
  'Guía de observación',
  'Prueba oral o práctica',
  'Prueba escrita ilustrada',
  'Portafolio de evidencias',
  'Registro anecdótico',
];

export const PLANTILLAS_NEE: { label: string; tipo: 'Acceso' | 'No significativa' | 'Significativa'; texto: string }[] = [
  {
    label: 'Apoyo visual y consignas breves',
    tipo: 'Acceso',
    texto: 'Ubicación preferencial cerca del tablero, apoyo con pictogramas e instrucciones orales paso a paso con verificación individual.',
  },
  {
    label: 'Dosificación de actividades y tiempo adicional',
    tipo: 'No significativa',
    texto: 'Reducción de la cantidad de reactivos por hoja manteniendo el indicador esencial; tiempo adicional de 15 minutos y uso de material concreto manipulable.',
  },
  {
    label: 'Evaluación oral o demostrativa asistida',
    tipo: 'No significativa',
    texto: 'Sustitución de dictado extenso por reconocimiento con tarjetas ilustradas y demostración práctica guiada por el docente.',
  },
  {
    label: 'Ajuste curricular individualizado (PIAR)',
    tipo: 'Significativa',
    texto: 'Priorización de habilidades funcionales básicas según Plan Individual de Ajustes Razonables en coordinación con el equipo SAE / IPHE.',
  },
];

export interface TrimestreCalendario2026 {
  trimestre: 1 | 2 | 3;
  nombre: string;
  fechaInicio: string;
  fechaFin: string;
  etiquetaFechas: string;
  receso: string;
  semanas: number;
}

export const ORGANIZACION_DOCENTE_2026 =
  '23 al 27 de febrero de 2026 (Decreto Ejecutivo N.° 49 de 2025)';

export const CALENDARIO_ESCOLAR_2026: Record<1 | 2 | 3, TrimestreCalendario2026> = {
  1: {
    trimestre: 1,
    nombre: 'I Trimestre 2026',
    fechaInicio: '2026-03-02',
    fechaFin: '2026-05-29',
    etiquetaFechas: '2 de marzo al 29 de mayo de 2026',
    receso: 'Receso: 1 al 5 de junio de 2026',
    semanas: 13,
  },
  2: {
    trimestre: 2,
    nombre: 'II Trimestre 2026',
    fechaInicio: '2026-06-08',
    fechaFin: '2026-09-04',
    etiquetaFechas: '8 de junio al 4 de septiembre de 2026',
    receso: 'Receso: 7 al 11 de septiembre de 2026',
    semanas: 13,
  },
  3: {
    trimestre: 3,
    nombre: 'III Trimestre 2026',
    fechaInicio: '2026-09-14',
    fechaFin: '2026-12-11',
    etiquetaFechas: '14 de septiembre al 11 de diciembre de 2026',
    receso: 'Balance y graduaciones: 14 al 18 de diciembre de 2026',
    semanas: 13,
  },
};

export function getFechasSemana2026(
  trimestre: 1 | 2 | 3,
  numeroSemana = 1
): { fechaInicio: string; fechaFin: string } {
  const cal = CALENDARIO_ESCOLAR_2026[trimestre];
  const [y, m, d] = cal.fechaInicio.split('-').map(Number);
  const semanaSegura = Math.max(1, Math.min(cal.semanas, Math.floor(numeroSemana) || 1));
  const inicioMs = Date.UTC(y, m - 1, d) + (semanaSegura - 1) * 7 * 86400000;
  const finMs = inicioMs + 4 * 86400000;
  return {
    fechaInicio: new Date(inicioMs).toISOString().slice(0, 10),
    fechaFin: new Date(finMs).toISOString().slice(0, 10),
  };
}

export const BIBLIOGRAFIA_MEDUCA_DEFAULT =
  'MEDUCA Panamá (2026). Actualización Curricular 2026 – Fase de Validación (Resuelto N.° 425-AL, feb. 2026), Plan de Estudio EBG (Decreto Ejecutivo N.° 14 de 2025), Calendario Escolar 2026 (Decreto Ejecutivo N.° 49 de 2025), Programa Curricular de Informática 3.º–6.º (2025–2026) y Guías de Derechos Fundamentales de Aprendizaje (DFA).';

export const PERFIL_CENTRO_DEFAULT: PerfilCentro = {
  direccionRegional: 'Panamá Centro',
  centroEducativo: 'Escuela Primaria República de Panamá',
  codigoSiace: '0801-01',
  jornada: 'Matutina',
  duracionHoraClase: 45,
  semanasTrimestre: 13,
  docente: 'Prof. Aníbal Castillo',
  gradoId: 1,
  grado: '1.º Grado',
  seccion: '1.º A',
  anioLectivo: '2026',
  director: 'Mgtr. Dirección Escolar',
  coordinadorSupervisor: 'Coordinación Académica / Supervisión Escolar',
};

export const DIAS_SEMANA: DiaSemana[] = [
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
];

export function generarHorarioPorGrado(
  grado: GradoId,
  turno: 'Matutina' | 'Vespertina' = 'Matutina',
  duracionBloqueMin: 40 | 45 = 45
): HorarioSemanal {
  if (grado <= 2) {
    // 1.º y 2.º Grado: Esp 8, Mat 7, Soc 2, Nat 2, Rel 2, Art 3, EdFis 2 = 26h oficiales (sin Inglés ni Tecnologías) + Cívico 1 + Consejería/ECA 3 + Libre 5 (35 bloques)
    return {
      turno,
      duracionBloqueMin,
      bloques: {
        Lunes: ['civico', 'espanol', 'espanol', 'matematica', 'matematica', 'sociales', 'artistica'],
        Martes: ['espanol', 'espanol', 'matematica', 'naturales', 'religion', 'consejeria', 'libre'],
        Miércoles: ['espanol', 'matematica', 'matematica', 'sociales', 'edfisica', 'artistica', 'consejeria'],
        Jueves: ['espanol', 'espanol', 'matematica', 'naturales', 'religion', 'libre', 'libre'],
        Viernes: ['espanol', 'matematica', 'artistica', 'edfisica', 'consejeria', 'libre', 'libre'],
      },
    };
  }
  if (grado <= 4) {
    // 3.º y 4.º Grado: Esp 7, Mat 6, Soc 4, Nat 4, Rel 2, Art 3, EdFis 2, Tec 3 = 31h + Cívico 1 + Consejería/ECA 2 + Libre 1 (35 bloques)
    return {
      turno,
      duracionBloqueMin,
      bloques: {
        Lunes: ['civico', 'espanol', 'espanol', 'matematica', 'sociales', 'naturales', 'religion'],
        Martes: ['espanol', 'matematica', 'matematica', 'sociales', 'naturales', 'artistica', 'tecnologia'],
        Miércoles: ['espanol', 'espanol', 'matematica', 'sociales', 'edfisica', 'artistica', 'consejeria'],
        Jueves: ['espanol', 'matematica', 'naturales', 'naturales', 'religion', 'tecnologia', 'libre'],
        Viernes: ['espanol', 'matematica', 'sociales', 'artistica', 'edfisica', 'tecnologia', 'consejeria'],
      },
    };
  }
  // 5.º y 6.º Grado: Esp 7, Mat 5, Soc 4, Nat 4, Rel 2, Art 3, EdFis 2, Tec 5 = 32h + Cívico 1 + Consejería/ECA 1 + Libre 1 (35 bloques)
  return {
    turno,
    duracionBloqueMin,
    bloques: {
      Lunes: ['civico', 'espanol', 'espanol', 'matematica', 'sociales', 'naturales', 'tecnologia'],
      Martes: ['espanol', 'matematica', 'sociales', 'naturales', 'religion', 'artistica', 'tecnologia'],
      Miércoles: ['espanol', 'espanol', 'matematica', 'sociales', 'edfisica', 'tecnologia', 'consejeria'],
      Jueves: ['espanol', 'matematica', 'naturales', 'naturales', 'religion', 'artistica', 'tecnologia'],
      Viernes: ['espanol', 'matematica', 'sociales', 'artistica', 'edfisica', 'tecnologia', 'libre'],
    },
  };
}

export const HORARIO_DEFAULT: HorarioSemanal = generarHorarioPorGrado(1);

export const ETIQUETAS_BLOQUE: Record<BloqueActividad, string> = {
  espanol: 'Español',
  matematica: 'Matemática',
  sociales: 'Ciencias Sociales',
  naturales: 'Ciencias Naturales',
  religion: 'Religión y Valores',
  artistica: 'Exp. Artísticas',
  edfisica: 'Educación Física',
  tecnologia: 'Tecnología',
  civico: 'Acto Cívico / Valores',
  consejeria: 'Consejería / Refuerzo',
  libre: 'Disponible',
};
