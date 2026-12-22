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

export type EnfoqueMetodologico =
  | 'Secuencia didáctica MEDUCA'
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

export interface AsignaturaInfo {
  id: SubjectId;
  nombre: string;
  horasSemanales: number;
  horasPorGrado: Record<GradoId, number>;
  notaPlanEstudio?: string;
  areasPrincipales: string[];
  areasPorGrado?: Partial<Record<GradoId, string[]>>;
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

export interface TemaSemanal {
  numero: number;
  titulo: string;
  subtema?: string;
  area?: string;
  objetivoId?: string;
  codigoObjetivo?: string;
  objetivoEspecifico: string;
  contenidoConceptual: string;
  contenidoProcedimental: string;
  contenidoActitudinal: string;
  indicadores: string[];
  semanasAsignadas: number[];
  nivelComplejidad?: 1 | 2 | 3 | 4;
  etapaCognitiva?: string;
  faseProgresion?: string;
  conexionAnterior?: string;
  enfoqueEdad?: string;
  inicio?: string;
  desarrollo?: string;
  cierre?: string;
  evidencia?: string;
  tipoEvidencia?: 'Conocimiento' | 'Desempeño' | 'Producto';
  criterio?: string;
  instrumento?: string;
  recursos?: string;
  origenCatalogo?: boolean;
  origen?: 'catalogo' | 'separadores' | 'gemini' | 'cache';
}

export interface SemanaPlan {
  id: string;
  semana: number;
  fechaRango: string;
  sesionesSemana: number;
  minutosInicio: number;
  minutosDesarrollo: number;
  minutosCierre: number;
  faseIndagacion?: FaseIndagacion;
  inicio: string;
  desarrollo: string;
  cierre: string;
  recursos: string;
  evidencia: string;
  tipoEvidencia: 'Conocimiento' | 'Desempeño' | 'Producto';
  criterio: string;
  instrumento: string;
  areaAlineada?: string;
  tema?: string;
  temaNumero?: number;
  subtema?: string;
  objetivoId?: string;
  codigoObjetivo?: string;
  nivelComplejidad?: 1 | 2 | 3 | 4;
  etapaCognitiva?: string;
  faseProgresion?: string;
  conexionAnterior?: string;
  enfoqueEdad?: string;
  origenCatalogo?: boolean;
  contenidoConceptual?: string;
  contenidoProcedimental?: string;
  contenidoActitudinal?: string;
  indicadorAlineado?: string;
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
  planTrimestralId?: number;
  numeroSemanaTrimestre?: number;
  totalSemanasTrimestre?: number;
  tema?: string;
  temaNumero?: number;
  subtema?: string;
  nivelComplejidad?: 1 | 2 | 3 | 4;
  etapaCognitiva?: string;
  temasDesglosados?: TemaSemanal[];
  esProyectoInterdisciplinario?: boolean;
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

export interface ProyectoAporteAsignatura {
  asignaturaId: SubjectId;
  asignaturaNombre: string;
  area: string;
  aporte: string;
}

export interface ProyectoEtapaSemanal {
  semana: number;
  fase: string;
  inicio: string;
  desarrollo: string;
  cierre: string;
  evidencia: string;
  instrumento: string;
}

export interface ProyectoInterdisciplinario {
  id: string;
  codigo: string;
  grado: GradoId;
  trimestre: Trimestre;
  titulo: string;
  preguntaRetadora: string;
  objetivoIntegrador: string;
  asignaturaPrincipalId: SubjectId;
  asignaturasArticuladas: ProyectoAporteAsignatura[];
  ejeTransversal: string;
  competencias: string[];
  dfaClave: string[];
  contenidosIntegrados: Saberes;
  productoFinal: string;
  duracionSemanas: number;
  recursosSugeridos: string[];
  criteriosEvaluacion: string[];
  etapas: ProyectoEtapaSemanal[];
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
