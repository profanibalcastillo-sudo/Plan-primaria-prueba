import {
  AsignaturaInfo,
  BloqueActividad,
  DiaSemana,
  FaseIndagacion,
  GradoId,
  HorarioSemanal,
  NivelAndamiaje,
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
    horasSemanales: 7,
    areasPrincipales: [
      'Comunicación Oral y Escrita',
      'Estructura de la Lengua',
      'Comprensión Lectora',
      'Apreciación y Creación Literaria',
    ],
    descripcion: 'Comunicación oral, estructura gramatical y ortográfica, comprensión lectora y creación literaria.',
  },
  {
    id: 'matematica',
    nombre: 'Matemática',
    horasSemanales: 6,
    areasPrincipales: [
      'Aritmética',
      'Sistemas de Medidas',
      'Geometría',
      'Estadística y Probabilidad',
    ],
    descripcion: 'Numeración, operaciones, fracciones y decimales, geometría, medidas y análisis de datos.',
  },
  {
    id: 'sociales',
    nombre: 'Ciencias Sociales',
    horasSemanales: 3,
    areasPrincipales: [
      'Naturaleza y Sociedad en el Espacio',
      'Dinámica e Interacción del Ser Humano con el Ambiente',
      'Convivencia Armónica con el Medio Natural y Social',
      'Acontecimientos Históricos de los Pueblos',
    ],
    descripcion: 'Geografía de Panamá y el mundo, economía, civismo, derechos humanos e historia nacional.',
  },
  {
    id: 'naturales',
    nombre: 'Ciencias Naturales',
    horasSemanales: 3,
    areasPrincipales: [
      'Los Seres Vivos y sus Funciones',
      'Los Seres Vivos y su Ambiente',
      'La Materia, la Energía y sus Interacciones',
      'El Planeta Tierra y el Universo',
    ],
    descripcion: 'Sistemas del cuerpo humano, ecosistemas de Panamá, materia, energía, Tierra y universo.',
  },
  {
    id: 'religion',
    nombre: 'Religión, Moral y Valores',
    horasSemanales: 2,
    areasPrincipales: [
      'Dios - Naturaleza',
      'Persona y Dignidad Humana',
      'Familia y Convivencia',
      'Comunidad y Servicio',
    ],
    descripcion: 'Aprecio por la creación, dignidad humana, ética cotidiana, familia, cultura de paz y servicio.',
  },
  {
    id: 'artistica',
    nombre: 'Expresiones Artísticas',
    horasSemanales: 2,
    areasPrincipales: [
      'Artes Plásticas',
      'Educación Musical',
      'Teatro y Expresión Corporal',
      'Danza y Folklore Nacional',
    ],
    descripcion: 'Artes plásticas, lectura y apreciación musical, teatro escolar y danzas folclóricas de Panamá.',
  },
  {
    id: 'edfisica',
    nombre: 'Educación Física',
    horasSemanales: 2,
    areasPrincipales: [
      'Educación Corporal y del Movimiento',
      'Fisiología e Higiene de la Actividad Física',
      'Recreación y Vida al Aire Libre',
      'Danzas y Bailes Folklóricos',
      'Educación Deportiva',
    ],
    descripcion: 'Esquema corporal, fisiología e higiene, recreación y juegos tradicionales, danzas folclóricas y educación deportiva.',
  },
  {
    id: 'tecnologia',
    nombre: 'Tecnologías e Informática',
    horasSemanales: 2,
    areasPrincipales: [
      'Conocimiento Básico del Equipo',
      'Uso Seguro y Creativo de Recursos Digitales',
      'Lógica y Programación',
      'Ciudadanía Digital y Convivencia Tecnológica',
      'Familia y Desarrollo Comunitario',
      'Agropecuaria',
      'Artes Industriales',
    ],
    descripcion: 'Informática educativa (equipo, recursos digitales, lógica/programación, ciudadanía digital) y Tecnologías prácticas (Familia, Agropecuaria y Artes Industriales).',
  },
];

export const FASES_ANDAMIAJE: NivelAndamiaje[] = [
  'Modelado explícito (Yo hago)',
  'Práctica guiada (Hacemos juntos)',
  'Práctica independiente (Tú haces)',
  'Consolidación y transferencia',
];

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
];

export const EJES_TRANSVERSALES: string[] = [
  'Educación en Valores y Derechos Humanos',
  'Educación para la Salud y Nutrición',
  'Educación Ambiental y Desarrollo Sostenible',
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

export const BIBLIOGRAFIA_MEDUCA_DEFAULT =
  'MEDUCA Panamá (2024). Programas de Estudio de Educación Básica General (1.º a 6.º Grado), Programas de Informática Educativa (2024) y Guías de Derechos Fundamentales de Aprendizaje (DFA) MEDUCA.';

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

export const HORARIO_DEFAULT: HorarioSemanal = {
  turno: 'Matutina',
  duracionBloqueMin: 45,
  bloques: {
    Lunes: ['civico', 'espanol', 'espanol', 'matematica', 'sociales', 'religion'],
    Martes: ['espanol', 'matematica', 'matematica', 'naturales', 'artistica', 'tecnologia'],
    Miércoles: ['espanol', 'espanol', 'matematica', 'sociales', 'edfisica', 'consejeria'],
    Jueves: ['espanol', 'matematica', 'naturales', 'naturales', 'religion', 'artistica'],
    Viernes: ['espanol', 'matematica', 'sociales', 'edfisica', 'tecnologia', 'consejeria'],
  },
};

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
