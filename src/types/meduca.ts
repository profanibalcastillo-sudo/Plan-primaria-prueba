export type GradoId = 1 | 2 | 3 | 4 | 5 | 6;

export type SubjectId =
  | 'espanol'
  | 'matematica'
  | 'sociales'
  | 'naturales'
  | 'religion'
  | 'artistica'
  | 'edfisica'
  | 'tecnologia';

export type Trimestre = 1 | 2 | 3;

export type TipoPlanificacion = 'trimestral' | 'semanal';

export type TurnoEscolar = 'Matutina' | 'Vespertina';

export type NivelAndamiaje =
  | 'Modelado explícito (Yo hago)'
  | 'Práctica guiada (Hacemos juntos)'
  | 'Práctica independiente (Tú haces)'
  | 'Consolidación y transferencia';

export type EnfoqueMetodologico =
  | 'Andamiaje progresivo'
  | 'Indagación guiada (ECBI)';

export type FaseIndagacion =
  | '1. Focalización (Pregunta investigable)'
  | '2. Exploración (Predicción y prueba)'
  | '3. Reflexión (Evidencias y explicación)'
  | '4. Aplicación (Transferencia)';

export interface RutaIndagacion {
  preguntaInvestigable: string;
  prediccionHipotesis: string;
  exploracionEvidencias: string;
  conclusionesComunicacion: string;
}

export interface AndamiajePedagogico {
  prerrequisitos: string;
  nivel1Modelado: string;
  nivel2PracticaGuiada: string;
  nivel3PracticaIndependiente: string;
  diferenciacionApoyo: string;
  diferenciacionReto: string;
}

export interface AsignaturaInfo {
  id: SubjectId;
  nombre: string;
  horasSemanales: number;
  areasPrincipales: string[];
  descripcion: string;
}

export interface Saberes {
  conceptual: string;
  procedimental: string;
  actitudinal: string;
}

export interface EvaluacionSugerida {
  diagnostica: string[];
  formativa: string[];
  sumativa: string[];
}

export interface SemanaPlan {
  id: string;
  semana: number;
  fechaRango: string;
  sesionesSemana: number;
  minutosInicio: number;
  minutosDesarrollo: number;
  minutosCierre: number;
  faseAndamiaje: NivelAndamiaje;
  faseIndagacion?: FaseIndagacion;
  inicio: string;
  desarrollo: string;
  cierre: string;
  apoyosVisualesConcretos: string;
  recursos: string;
  evidencia: string;
  tipoEvidencia: 'Conocimiento' | 'Desempeño' | 'Producto';
  criterio: string;
  instrumento: string;
}

export interface ObjetivoCurricular {
  id: string;
  codigo: string;
  grado: GradoId;
  asignaturaId: SubjectId;
  trimestre: Trimestre;
  area: string;
  objetivo: string;
  competencias: string[];
  dfa: string[];
  contenidos: Saberes;
  indicadores: string[];
  evaluacion: EvaluacionSugerida;
  ejesTransversalesSugeridos: string[];
  recursosSugeridos: string[];
  andamiaje: AndamiajePedagogico;
  semanaSugerida: {
    inicio: string;
    desarrollo: string;
    cierre: string;
    evidencia: string;
    criterio: string;
    instrumento: string;
  };
}

export interface PerfilCentro {
  direccionRegional: string;
  centroEducativo: string;
  codigoSiace: string;
  jornada: TurnoEscolar;
  duracionHoraClase: 40 | 45;
  semanasTrimestre: number;
  docente: string;
  gradoId: GradoId;
  grado: string;
  seccion: string;
  anioLectivo: string;
  director: string;
  coordinadorSupervisor: string;
}

export interface AdecuacionNEE {
  aplica: boolean;
  tipo: 'Acceso' | 'No significativa' | 'Significativa';
  descripcion: string;
}

export interface PlanificacionGuardada {
  id?: number;
  tipo: TipoPlanificacion;
  grado: GradoId;
  objetivoId: string;
  codigo: string;
  asignaturaId: SubjectId;
  asignaturaNombre: string;
  trimestre: Trimestre;
  area: string;
  horasSemanales: number;
  duracionSesionMin: 40 | 45;
  fechaInicio: string;
  fechaFin: string;
  correlacionAsignaturas: string;
  bibliografia: string;
  objetivo: string;
  competencias: string[];
  dfa: string[];
  contenidos: Saberes;
  indicadores: string[];
  ejesTransversales: string[];
  andamiaje: AndamiajePedagogico;
  metodologia?: EnfoqueMetodologico;
  rutaIndagacion?: RutaIndagacion;
  evaluacion: {
    diagnostica: string;
    formativa: string;
    sumativa: string;
    instrumentoSumativo: string;
  };
  adecuacionNEE: AdecuacionNEE;
  semanas: SemanaPlan[];
  observacionesDocente: string;
  perfilSnapshot: PerfilCentro;
  estado: 'Borrador' | 'Lista para entrega';
  creadoEn: string;
  actualizadoEn: string;
}

export type TipoInstrumento = 'Lista de cotejo' | 'Escala estimativa' | 'Rúbrica analítica';

export interface CriterioInstrumento {
  id: string;
  criterio: string;
  ponderacion: number;
  nivelLogrado: string;
  nivelEnProceso: string;
  nivelInicial: string;
}

export interface InstrumentoEvaluacion {
  id?: number;
  titulo: string;
  tipo: TipoInstrumento;
  grado: GradoId;
  asignaturaId: SubjectId;
  asignaturaNombre: string;
  trimestre: Trimestre;
  objetivoCodigo: string;
  criterios: CriterioInstrumento[];
  creadoEn: string;
}

export type DiaSemana = 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes';

export type BloqueActividad = SubjectId | 'consejeria' | 'civico' | 'libre';

export interface HorarioSemanal {
  turno: TurnoEscolar;
  duracionBloqueMin: 40 | 45;
  bloques: Record<DiaSemana, BloqueActividad[]>;
}
