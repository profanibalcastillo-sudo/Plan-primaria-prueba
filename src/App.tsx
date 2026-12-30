import { useEffect, useState } from 'react';
import {
  BookOpen,
  Building2,
  CalendarDays,
  CalendarRange,
  CheckCircle2,
  ClipboardList,
  Clock,
  Home,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  X,
} from 'lucide-react';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import {
  ASIGNATURAS_MEDUCA,
  BIBLIOGRAFIA_MEDUCA_DEFAULT,
  CALENDARIO_ESCOLAR_2026,
  getFechasSemana2026,
  getHorasAsignatura,
} from './data/catalogs';
import { CURRICULUM_PRIMARIA_MEDUCA, getObjetivosPorFiltro } from './data/curriculum';
import {
  construirSemanasRealesGrado1,
  getDistribucionMinutosReal,
} from './data/grade1WeeklySequences';
import {
  GradoId,
  HorarioSemanal,
  InstrumentoEvaluacion,
  ObjetivoCurricular,
  PerfilCentro,
  PlanificacionGuardada,
  ProyectoInterdisciplinario,
  SubjectId,
  TipoPlanificacion,
  Trimestre,
} from './types/meduca';
import {
  cargarHorarioSemanal,
  cargarPerfilCentro,
  eliminarInstrumento,
  eliminarPlanificacion,
  guardarHorarioSemanal,
  guardarInstrumento,
  guardarPerfilCentro,
  guardarPlanificacion,
  listarInstrumentos,
  listarPlanificaciones,
} from './utils/storage';
import {
  exportarPlanificacionPDF,
  exportarProyectoInterdisciplinarioPDF,
} from './utils/pdfExporter';
import {
  exportarPlanificacionDOCX,
  exportarProyectoInterdisciplinarioDOCX,
} from './utils/docxExporter';
import {
  alinearSemanasExistentes,
  calcularFechasSemanaDinamica,
  generarPlanSemanalPorTemas,
  generarSecuencia3SemanasAlineada,
} from './utils/weeklyAlignment';
import { CatalogBrowser } from './components/CatalogBrowser';
import { PlanEditor } from './components/PlanEditor';
import { SavedPlansView } from './components/SavedPlansView';
import { CoverageTracker } from './components/CoverageTracker';
import { RubricBuilder } from './components/RubricBuilder';
import { CentroProfileView } from './components/CentroProfileView';
import { PortadaView } from './components/PortadaView';

type VistaActiva =
  | 'portada'
  | 'catalogo'
  | 'trimestral'
  | 'semanal'
  | 'cobertura'
  | 'instrumentos'
  | 'centro';

function crearPlanDesdeObjetivo(
  obj: ObjetivoCurricular,
  perfil: PerfilCentro,
  tipo: TipoPlanificacion = 'trimestral'
): PlanificacionGuardada {
  const asigInfo = ASIGNATURAS_MEDUCA.find((a) => a.id === obj.asignaturaId);
  const horas = getHorasAsignatura(asigInfo, obj.grado);
  const duracion = perfil.duracionHoraClase || 45;
  const semanasGrado1Raw =
    obj.grado === 1
      ? construirSemanasRealesGrado1(obj.id, horas, obj.asignaturaId, duracion)
      : null;
  const semanasGrado1 = semanasGrado1Raw
    ? alinearSemanasExistentes(
        semanasGrado1Raw,
        obj.area,
        obj.contenidos,
        obj.indicadores
      )
    : null;
  const now = new Date().toISOString();

  const evaluacionBase = {
    diagnostica: obj.evaluacion.diagnostica[0],
    formativa: obj.evaluacion.formativa[0],
    sumativa: obj.evaluacion.sumativa[0],
    instrumentoSumativo: obj.semanaSugerida.instrumento,
  };

  const anioLectivo = perfil.anioLectivo || String(new Date().getFullYear());
  const es2026 = anioLectivo.includes('2026');
  const semanasTrimestreReal = Math.max(
    1,
    Math.min(30, perfil.semanasTrimestre || semanasGrado1?.length || 12)
  );

  if (tipo === 'semanal') {
    const planSem = generarPlanSemanalPorTemas({
      idSemana: `sem-${Date.now()}-1`,
      grado: obj.grado,
      objetivoId: obj.id,
      objetivosCatalogo: getObjetivosPorFiltro(obj.grado, obj.asignaturaId, obj.trimestre),
      area: obj.area,
      contenidosTrimestre: obj.contenidos,
      indicadoresTrimestre: obj.indicadores,
      semanasTrimestre: semanasTrimestreReal,
      numeroSemana: 1,
      anioLectivo,
      trimestre: obj.trimestre,
      fechaInicioTrimestre: es2026
        ? CALENDARIO_ESCOLAR_2026[obj.trimestre].fechaInicio
        : undefined,
      horasSemanales: horas,
      asignaturaId: obj.asignaturaId,
      duracionSesionMin: duracion,
      recursos: obj.recursosSugeridos.join(', '),
      semanaSugerida: obj.semanaSugerida,
      evaluacion: evaluacionBase,
    });

    return {
      tipo: 'semanal',
      numeroSemanaTrimestre: 1,
      totalSemanasTrimestre: planSem.totalSemanasTrimestre,
      tema: planSem.tema,
      temaNumero: planSem.temaNumero,
      subtema: planSem.subtema,
      nivelComplejidad: planSem.nivelComplejidad,
      etapaCognitiva: planSem.etapaCognitiva,
      temasDesglosados: planSem.temasDesglosados,
      grado: obj.grado,
      objetivoId: obj.id,
      codigo: obj.codigo,
      asignaturaId: obj.asignaturaId,
      asignaturaNombre: asigInfo?.nombre || 'Asignatura',
      trimestre: obj.trimestre,
      area: obj.area,
      horasSemanales: horas,
      duracionSesionMin: duracion,
      fechaInicio: planSem.fechaInicio,
      fechaFin: planSem.fechaFin,
      correlacionAsignaturas: '',
      bibliografia: BIBLIOGRAFIA_MEDUCA_DEFAULT,
      objetivo: planSem.objetivo,
      competencias: [...obj.competencias],
      dfa: [...obj.dfa],
      contenidos: planSem.contenidos,
      indicadores: planSem.indicadores,
      ejesTransversales: [...obj.ejesTransversalesSugeridos],
      metodologia: 'Secuencia didáctica MEDUCA',
      evaluacion: {
        diagnostica: obj.evaluacion.diagnostica[0] || '',
        formativa: obj.evaluacion.formativa[0] || '',
        sumativa: obj.evaluacion.sumativa[0] || '',
        instrumentoSumativo: obj.semanaSugerida.instrumento || 'Lista de cotejo',
      },
      adecuacionNEE: {
        aplica: false,
        tipo: 'Acceso',
        descripcion: '',
      },
      semanas: [planSem.semanaPlan],
      observacionesDocente: '',
      perfilSnapshot: { ...perfil, anioLectivo, semanasTrimestre: semanasTrimestreReal },
      estado: 'Borrador',
      creadoEn: now,
      actualizadoEn: now,
    };
  }

  const semanasIniciales =
    semanasGrado1 ||
    generarSecuencia3SemanasAlineada({
      area: obj.area,
      contenidos: obj.contenidos,
      indicadores: obj.indicadores,
      horasSemanales: horas,
      asignaturaId: obj.asignaturaId,
      duracionSesionMin: duracion,
      recursos: obj.recursosSugeridos.join(', '),
      grado: obj.grado,
      semanaSugerida: obj.semanaSugerida,
      evaluacion: evaluacionBase,
    });

  const fechasTrimestre = es2026
    ? {
        fechaInicio: CALENDARIO_ESCOLAR_2026[obj.trimestre].fechaInicio,
        fechaFin: CALENDARIO_ESCOLAR_2026[obj.trimestre].fechaFin,
      }
    : {
        fechaInicio: calcularFechasSemanaDinamica(
          anioLectivo,
          obj.trimestre,
          1,
          semanasTrimestreReal
        ).fechaInicio,
        fechaFin: calcularFechasSemanaDinamica(
          anioLectivo,
          obj.trimestre,
          semanasTrimestreReal,
          semanasTrimestreReal
        ).fechaFin,
      };

  return {
    tipo,
    totalSemanasTrimestre: semanasTrimestreReal,
    grado: obj.grado,
    objetivoId: obj.id,
    codigo: obj.codigo,
    asignaturaId: obj.asignaturaId,
    asignaturaNombre: asigInfo?.nombre || 'Asignatura',
    trimestre: obj.trimestre,
    area: obj.area,
    horasSemanales: horas,
    duracionSesionMin: duracion,
    fechaInicio: fechasTrimestre.fechaInicio,
    fechaFin: fechasTrimestre.fechaFin,
    correlacionAsignaturas: '',
    bibliografia: BIBLIOGRAFIA_MEDUCA_DEFAULT,
    objetivo: obj.objetivo,
    competencias: [...obj.competencias],
    dfa: [...obj.dfa],
    contenidos: { ...obj.contenidos },
    indicadores: [...obj.indicadores],
    ejesTransversales: [...obj.ejesTransversalesSugeridos],
    metodologia: 'Secuencia didáctica MEDUCA',
    evaluacion: {
      diagnostica: obj.evaluacion.diagnostica[0] || '',
      formativa: obj.evaluacion.formativa[0] || '',
      sumativa: obj.evaluacion.sumativa[0] || '',
      instrumentoSumativo: obj.semanaSugerida.instrumento || 'Lista de cotejo',
    },
    adecuacionNEE: {
      aplica: false,
      tipo: 'Acceso',
      descripcion: '',
    },
    semanas: semanasIniciales,
    observacionesDocente: '',
    perfilSnapshot: { ...perfil, anioLectivo, semanasTrimestre: semanasTrimestreReal },
    estado: 'Borrador',
    creadoEn: now,
    actualizadoEn: now,
  };
}

function crearInstrumentoBase(
  obj?: ObjetivoCurricular,
  plan?: PlanificacionGuardada
): InstrumentoEvaluacion {
  if (plan) {
    return {
      titulo: `Evaluación · ${plan.area}`,
      tipo: 'Lista de cotejo',
      grado: plan.grado,
      asignaturaId: plan.asignaturaId,
      asignaturaNombre: plan.asignaturaNombre,
      trimestre: plan.trimestre,
      objetivoCodigo: plan.codigo,
      criterios: plan.indicadores.map((ind, idx) => ({
        id: `crit-${Date.now()}-${idx}`,
        criterio: ind,
        ponderacion: 5,
        nivelLogrado: 'Logra el indicador con seguridad y precisión.',
        nivelEnProceso: 'Logra el indicador parcialmente con orientación docente.',
        nivelInicial: 'En inicio; requiere refuerzo práctico y apoyo visual.',
      })),
      creadoEn: new Date().toISOString(),
    };
  }

  const targetObj = obj || CURRICULUM_PRIMARIA_MEDUCA[0];
  const asigNombre =
    ASIGNATURAS_MEDUCA.find((a) => a.id === targetObj.asignaturaId)?.nombre ||
    'Español';

  return {
    titulo: `Evaluación · ${targetObj.area}`,
    tipo: 'Lista de cotejo',
    grado: targetObj.grado,
    asignaturaId: targetObj.asignaturaId,
    asignaturaNombre: asigNombre,
    trimestre: targetObj.trimestre,
    objetivoCodigo: targetObj.codigo,
    criterios: targetObj.indicadores.map((ind, idx) => ({
      id: `crit-${Date.now()}-${idx}`,
      criterio: ind,
      ponderacion: 5,
      nivelLogrado: 'Logra el indicador con seguridad y precisión.',
      nivelEnProceso: 'Logra el indicador parcialmente con orientación docente.',
      nivelInicial: 'En inicio; requiere refuerzo práctico y apoyo visual.',
    })),
    creadoEn: new Date().toISOString(),
  };
}

function crearPlanDesdeProyecto(
  proy: ProyectoInterdisciplinario,
  perfil: PerfilCentro,
  tipo: TipoPlanificacion = 'trimestral'
): PlanificacionGuardada {
  const asigInfo = ASIGNATURAS_MEDUCA.find((a) => a.id === proy.asignaturaPrincipalId);
  const horas = getHorasAsignatura(asigInfo, proy.grado);
  const duracion = perfil.duracionHoraClase || 45;
  const ritmo = getDistribucionMinutosReal(proy.asignaturaPrincipalId, duracion);
  const minInit = ritmo.inicio;
  const minDes = ritmo.desarrollo;
  const minCie = ritmo.cierre;
  const now = new Date().toISOString();

  const etapasMapeadas = proy.etapas.map((et, idx) => ({
    id: `sem-proy-${Date.now()}-${idx + 1}`,
    semana: et.semana,
    fechaRango: et.fase,
    sesionesSemana: horas,
    minutosInicio: minInit,
    minutosDesarrollo: minDes,
    minutosCierre: minCie,
    inicio: et.inicio,
    desarrollo: et.desarrollo,
    cierre: et.cierre,
    recursos: proy.recursosSugeridos.join(', '),
    evidencia: et.evidencia,
    tipoEvidencia: (idx === proy.etapas.length - 1 ? 'Producto' : 'Desempeño') as
      | 'Producto'
      | 'Desempeño',
    criterio:
      proy.criteriosEvaluacion[Math.min(idx, proy.criteriosEvaluacion.length - 1)] || '',
    instrumento: et.instrumento,
  }));

  const anioLectivo = perfil.anioLectivo || String(new Date().getFullYear());
  const es2026 = anioLectivo.includes('2026');
  const semanasTrimestreReal = Math.max(
    1,
    Math.min(30, perfil.semanasTrimestre || etapasMapeadas.length || 12)
  );
  const evaluacionProyecto = {
    diagnostica: proy.etapas[0]?.inicio || 'Exploración inicial de saberes previos.',
    formativa: proy.etapas[1]?.evidencia || 'Seguimiento formativo del avance por equipos.',
    sumativa: proy.productoFinal,
    instrumentoSumativo:
      proy.etapas[proy.etapas.length - 1]?.instrumento || 'Rúbrica analítica',
  };

  if (tipo === 'semanal') {
    const planSem = generarPlanSemanalPorTemas({
      idSemana: `sem-proy-${Date.now()}-1`,
      grado: proy.grado,
      area: `Proyecto Interdisciplinario · ${proy.titulo}`,
      contenidosTrimestre: proy.contenidosIntegrados,
      indicadoresTrimestre: proy.criteriosEvaluacion,
      semanasTrimestre: semanasTrimestreReal,
      numeroSemana: 1,
      anioLectivo,
      trimestre: proy.trimestre,
      fechaInicioTrimestre: es2026
        ? CALENDARIO_ESCOLAR_2026[proy.trimestre].fechaInicio
        : undefined,
      horasSemanales: horas,
      asignaturaId: proy.asignaturaPrincipalId,
      duracionSesionMin: duracion,
      recursos: proy.recursosSugeridos.join(', '),
      evaluacion: evaluacionProyecto,
    });

    return {
      tipo: 'semanal',
      numeroSemanaTrimestre: 1,
      totalSemanasTrimestre: planSem.totalSemanasTrimestre,
      tema: planSem.tema,
      temaNumero: planSem.temaNumero,
      subtema: planSem.subtema,
      nivelComplejidad: planSem.nivelComplejidad,
      etapaCognitiva: planSem.etapaCognitiva,
      temasDesglosados: planSem.temasDesglosados,
      esProyectoInterdisciplinario: true,
      grado: proy.grado,
      objetivoId: proy.id,
      codigo: proy.codigo,
      asignaturaId: proy.asignaturaPrincipalId,
      asignaturaNombre: asigInfo?.nombre || 'Proyecto Interdisciplinario',
      trimestre: proy.trimestre,
      area: `Proyecto Interdisciplinario · ${proy.titulo}`,
      horasSemanales: horas,
      duracionSesionMin: duracion,
      fechaInicio: planSem.fechaInicio,
      fechaFin: planSem.fechaFin,
      correlacionAsignaturas: proy.asignaturasArticuladas
        .map((a) => `${a.asignaturaNombre} (${a.area})`)
        .join(', '),
      bibliografia: BIBLIOGRAFIA_MEDUCA_DEFAULT,
      objetivo: planSem.objetivo,
      competencias: [...proy.competencias],
      dfa: [...proy.dfaClave],
      contenidos: planSem.contenidos,
      indicadores: planSem.indicadores,
      ejesTransversales: [proy.ejeTransversal],
      metodologia: 'Indagación guiada (ECBI)',
      rutaIndagacion: {
        preguntaInvestigable: proy.preguntaRetadora,
        prediccionHipotesis:
          'Activación de saberes previos del grupo e hipótesis inicial sobre cómo resolver el reto interdisciplinario.',
        exploracionEvidencias: proy.asignaturasArticuladas
          .map((a) => `${a.asignaturaNombre}: ${a.aporte}`)
          .join(' '),
        conclusionesComunicacion: `Socialización y defensa del producto integrador: ${proy.productoFinal}`,
      },
      evaluacion: evaluacionProyecto,
      adecuacionNEE: {
        aplica: false,
        tipo: 'Acceso',
        descripcion: '',
      },
      semanas: [planSem.semanaPlan],
      observacionesDocente: `Producto final integrador: ${proy.productoFinal}`,
      perfilSnapshot: { ...perfil, anioLectivo, semanasTrimestre: semanasTrimestreReal },
      estado: 'Borrador',
      creadoEn: now,
      actualizadoEn: now,
    };
  }

  const fechasTrimestre = es2026
    ? {
        fechaInicio: CALENDARIO_ESCOLAR_2026[proy.trimestre].fechaInicio,
        fechaFin: CALENDARIO_ESCOLAR_2026[proy.trimestre].fechaFin,
      }
    : {
        fechaInicio: calcularFechasSemanaDinamica(
          anioLectivo,
          proy.trimestre,
          1,
          semanasTrimestreReal
        ).fechaInicio,
        fechaFin: calcularFechasSemanaDinamica(
          anioLectivo,
          proy.trimestre,
          semanasTrimestreReal,
          semanasTrimestreReal
        ).fechaFin,
      };

  return {
    tipo,
    totalSemanasTrimestre: semanasTrimestreReal,
    esProyectoInterdisciplinario: true,
    grado: proy.grado,
    objetivoId: proy.id,
    codigo: proy.codigo,
    asignaturaId: proy.asignaturaPrincipalId,
    asignaturaNombre: asigInfo?.nombre || 'Proyecto Interdisciplinario',
    trimestre: proy.trimestre,
    area: `Proyecto Interdisciplinario · ${proy.titulo}`,
    horasSemanales: horas,
    duracionSesionMin: duracion,
    fechaInicio: fechasTrimestre.fechaInicio,
    fechaFin: fechasTrimestre.fechaFin,
    correlacionAsignaturas: proy.asignaturasArticuladas
      .map((a) => `${a.asignaturaNombre} (${a.area})`)
      .join(', '),
    bibliografia: BIBLIOGRAFIA_MEDUCA_DEFAULT,
    objetivo: `${proy.titulo}: ${proy.objetivoIntegrador}`,
    competencias: [...proy.competencias],
    dfa: [...proy.dfaClave],
    contenidos: { ...proy.contenidosIntegrados },
    indicadores: [...proy.criteriosEvaluacion],
    ejesTransversales: [proy.ejeTransversal],
    metodologia: 'Indagación guiada (ECBI)',
    rutaIndagacion: {
      preguntaInvestigable: proy.preguntaRetadora,
      prediccionHipotesis:
        'Activación de saberes previos del grupo e hipótesis inicial sobre cómo resolver el reto interdisciplinario.',
      exploracionEvidencias: proy.asignaturasArticuladas
        .map((a) => `${a.asignaturaNombre}: ${a.aporte}`)
        .join(' '),
      conclusionesComunicacion: `Socialización y defensa del producto integrador: ${proy.productoFinal}`,
    },
    evaluacion: evaluacionProyecto,
    adecuacionNEE: {
      aplica: false,
      tipo: 'Acceso',
      descripcion: '',
    },
    semanas: etapasMapeadas,
    observacionesDocente: `Producto final integrador: ${proy.productoFinal}`,
    perfilSnapshot: { ...perfil, anioLectivo, semanasTrimestre: semanasTrimestreReal },
    estado: 'Borrador',
    creadoEn: now,
    actualizadoEn: now,
  };
}

function crearInstrumentoDesdeProyecto(
  proy: ProyectoInterdisciplinario
): InstrumentoEvaluacion {
  const asigNombre =
    ASIGNATURAS_MEDUCA.find((a) => a.id === proy.asignaturaPrincipalId)?.nombre ||
    'Proyecto Interdisciplinario';

  return {
    titulo: `Evaluación Proyecto · ${proy.titulo}`,
    tipo: 'Rúbrica analítica',
    grado: proy.grado,
    asignaturaId: proy.asignaturaPrincipalId,
    asignaturaNombre: asigNombre,
    trimestre: proy.trimestre,
    objetivoCodigo: proy.codigo,
    criterios: proy.criteriosEvaluacion.map((crit, idx) => ({
      id: `crit-proy-${Date.now()}-${idx}`,
      criterio: crit,
      ponderacion: 5,
      nivelLogrado: 'Cumple con precisión e integra aportes de todas las asignaturas.',
      nivelEnProceso: 'Cumple parcialmente con orientación docente o de equipo.',
      nivelInicial: 'Requiere acompañamiento cercano para completar la evidencia.',
    })),
    creadoEn: new Date().toISOString(),
  };
}

export default function App() {
  const [vista, setVista] = useState<VistaActiva>('portada');
  const [perfil, setPerfil] = useState<PerfilCentro>(() => cargarPerfilCentro());
  const [gradoActivo, setGradoActivo] = useState<GradoId>(() => perfil.gradoId || 1);
  const [asignaturaActiva, setAsignaturaActiva] = useState<SubjectId>('espanol');
  const [trimestreActivo, setTrimestreActivo] = useState<Trimestre>(1);
  const [horario, setHorario] = useState<HorarioSemanal>(() =>
    cargarHorarioSemanal()
  );
  const [planes, setPlanes] = useState<PlanificacionGuardada[]>([]);
  const [instrumentos, setInstrumentos] = useState<InstrumentoEvaluacion[]>([]);
  const [planEnEdicion, setPlanEnEdicion] =
    useState<PlanificacionGuardada | null>(null);
  const [instrumentoEnEdicion, setInstrumentoEnEdicion] =
    useState<InstrumentoEvaluacion>(() => crearInstrumentoBase());
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);
  const [menuColapsado, setMenuColapsado] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('meduca_menu_colapsado') === '1';
    } catch {
      return false;
    }
  });

  const toggleMenuColapsado = () => {
    setMenuColapsado((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('meduca_menu_colapsado', next ? '1' : '0');
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  useEffect(() => {
    if (!menuMovilAbierto) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuMovilAbierto(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [menuMovilAbierto]);

  const notificar = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  useEffect(() => {
    Promise.all([listarPlanificaciones(), listarInstrumentos()])
      .then(([loadedPlans, loadedInsts]) => {
        const validSubjects = new Set(ASIGNATURAS_MEDUCA.map((a) => a.id));
        setPlanes(loadedPlans.filter((p) => validSubjects.has(p.asignaturaId)));
        setInstrumentos(
          loadedInsts.filter((i) => validSubjects.has(i.asignaturaId))
        );
      })
      .catch(() => {
        notificar('Modo de almacenamiento local activo.');
      });
  }, []);

  const handleChangeGrado = (nuevoGrado: GradoId) => {
    setGradoActivo(nuevoGrado);
    if (nuevoGrado <= 2 && asignaturaActiva === 'tecnologia') {
      setAsignaturaActiva('espanol');
    }
  };

  const irAVista = (target: VistaActiva, limpiarEdicion = true) => {
    if (limpiarEdicion) {
      setPlanEnEdicion(null);
    }
    setVista(target);
    setMenuMovilAbierto(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSeleccionarObjetivo = (
    obj: ObjetivoCurricular,
    tipo: TipoPlanificacion
  ) => {
    const borrador = crearPlanDesdeObjetivo(obj, perfil, tipo);
    setPlanEnEdicion(borrador);
    irAVista(tipo === 'semanal' ? 'semanal' : 'trimestral', false);
  };

  const handleSeleccionarProyecto = (
    proy: ProyectoInterdisciplinario,
    tipo: TipoPlanificacion
  ) => {
    const borrador = crearPlanDesdeProyecto(proy, perfil, tipo);
    setPlanEnEdicion(borrador);
    irAVista(tipo === 'semanal' ? 'semanal' : 'trimestral', false);
  };

  const handleDerivarSemanalDesdeTrimestral = (
    planTrimestral: PlanificacionGuardada,
    semanaIdx = 0
  ) => {
    const semOrigen = planTrimestral.semanas[semanaIdx] || planTrimestral.semanas[0];
    const now = new Date().toISOString();
    const totalSemanasTrimestre = Math.max(
      1,
      Math.min(
        30,
        planTrimestral.totalSemanasTrimestre ||
          planTrimestral.perfilSnapshot.semanasTrimestre ||
          planTrimestral.semanas.length ||
          12
      )
    );
    const numSemana = Math.max(
      1,
      Math.min(totalSemanasTrimestre, semOrigen?.semana || semanaIdx + 1)
    );
    const anioLectivo =
      planTrimestral.perfilSnapshot.anioLectivo || String(new Date().getFullYear());
    const es2026 = anioLectivo.includes('2026');

    const planSem = generarPlanSemanalPorTemas({
      idSemana: `sem-der-${Date.now()}`,
      grado: planTrimestral.grado,
      objetivoId: planTrimestral.objetivoId,
      objetivosCatalogo: getObjetivosPorFiltro(
        planTrimestral.grado,
        planTrimestral.asignaturaId,
        planTrimestral.trimestre
      ),
      area: planTrimestral.area,
      contenidosTrimestre: planTrimestral.contenidos,
      indicadoresTrimestre: planTrimestral.indicadores,
      semanasTrimestre: totalSemanasTrimestre,
      numeroSemana: numSemana,
      anioLectivo,
      trimestre: planTrimestral.trimestre,
      fechaInicioTrimestre:
        planTrimestral.fechaInicio ||
        (es2026
          ? CALENDARIO_ESCOLAR_2026[planTrimestral.trimestre].fechaInicio
          : undefined),
      horasSemanales: planTrimestral.horasSemanales,
      asignaturaId: planTrimestral.asignaturaId,
      duracionSesionMin: planTrimestral.duracionSesionMin || 45,
      recursos: semOrigen?.recursos || '',
      evaluacion: planTrimestral.evaluacion,
      temasExistentes: planTrimestral.temasDesglosados,
    });

    const derivado: PlanificacionGuardada = {
      ...planTrimestral,
      id: undefined,
      tipo: 'semanal',
      planTrimestralId: planTrimestral.id,
      numeroSemanaTrimestre: numSemana,
      totalSemanasTrimestre: planSem.totalSemanasTrimestre,
      tema: planSem.tema,
      temaNumero: planSem.temaNumero,
      subtema: planSem.subtema,
      nivelComplejidad: planSem.nivelComplejidad,
      etapaCognitiva: planSem.etapaCognitiva,
      temasDesglosados: planSem.temasDesglosados,
      fechaInicio: planSem.fechaInicio,
      fechaFin: planSem.fechaFin,
      objetivo: planSem.objetivo,
      competencias: [...planTrimestral.competencias],
      dfa: [...planTrimestral.dfa],
      contenidos: planSem.contenidos,
      indicadores: planSem.indicadores,
      ejesTransversales: [...planTrimestral.ejesTransversales],
      evaluacion: { ...planTrimestral.evaluacion },
      adecuacionNEE: { ...planTrimestral.adecuacionNEE },
      rutaIndagacion: planTrimestral.rutaIndagacion
        ? { ...planTrimestral.rutaIndagacion }
        : undefined,
      semanas: [planSem.semanaPlan],
      estado: 'Borrador',
      creadoEn: now,
      actualizadoEn: now,
    };

    setPlanEnEdicion(derivado);
    irAVista('semanal', false);
    notificar(
      `Planning semanal (Semana ${numSemana} de ${totalSemanasTrimestre}: ${planSem.tema}) derivado por temas.`
    );
  };

  const handleExportarProyectoPDF = (proy: ProyectoInterdisciplinario) => {
    exportarProyectoInterdisciplinarioPDF(proy, perfil);
    notificar('Ficha de proyecto interdisciplinario descargada en PDF.');
  };

  const handleExportarProyectoDOCX = (proy: ProyectoInterdisciplinario) => {
    void exportarProyectoInterdisciplinarioDOCX(proy, perfil)
      .then(() => {
        notificar('Guía de proyecto descargada en Word (.docx) editable.');
      })
      .catch(() => {
        notificar('No se pudo generar el archivo Word (.docx).');
      });
  };

  const handleGuardarPlan = async (
    plan: PlanificacionGuardada
  ): Promise<PlanificacionGuardada> => {
    const actualizado = {
      ...plan,
      perfilSnapshot: { ...perfil },
    };
    const saved = await guardarPlanificacion(actualizado);
    setPlanes((prev) => {
      const exists = prev.some((p) => p.id === saved.id);
      return exists
        ? prev.map((p) => (p.id === saved.id ? saved : p))
        : [saved, ...prev];
    });
    setPlanEnEdicion(saved);
    notificar('Planificación guardada correctamente.');
    return saved;
  };

  const handleDuplicarPlan = async (plan: PlanificacionGuardada) => {
    const copia: PlanificacionGuardada = {
      ...plan,
      id: undefined,
      estado: 'Borrador',
      creadoEn: new Date().toISOString(),
      actualizadoEn: new Date().toISOString(),
    };
    const saved = await guardarPlanificacion(copia);
    setPlanes((prev) => [saved, ...prev]);
    notificar('Planificación duplicada como borrador.');
  };

  const handleEliminarPlan = async (id: number) => {
    await eliminarPlanificacion(id);
    setPlanes((prev) => prev.filter((p) => p.id !== id));
    notificar('Planificación eliminada.');
  };

  const handleExportarPlanPDF = (plan: PlanificacionGuardada) => {
    exportarPlanificacionPDF(plan);
    notificar('PDF oficial MEDUCA descargado.');
  };

  const handleExportarPlanDOCX = (plan: PlanificacionGuardada) => {
    void exportarPlanificacionDOCX(plan)
      .then(() => {
        notificar('Planificación descargada en Word (.docx) editable.');
      })
      .catch(() => {
        notificar('No se pudo generar el archivo Word (.docx).');
      });
  };

  const handleGuardarInstrumento = async (
    inst: InstrumentoEvaluacion
  ): Promise<InstrumentoEvaluacion> => {
    const saved = await guardarInstrumento(inst);
    setInstrumentos((prev) => {
      const exists = prev.some((item) => item.id === saved.id);
      return exists
        ? prev.map((item) => (item.id === saved.id ? saved : item))
        : [saved, ...prev];
    });
    notificar('Instrumento de evaluación guardado.');
    return saved;
  };

  const handleEliminarInstrumento = async (id: number) => {
    await eliminarInstrumento(id);
    setInstrumentos((prev) => prev.filter((item) => item.id !== id));
    notificar('Instrumento eliminado.');
  };

  const handleGuardarPerfil = (nuevoPerfil: PerfilCentro) => {
    setPerfil(nuevoPerfil);
    if (nuevoPerfil.gradoId) {
      handleChangeGrado(nuevoPerfil.gradoId);
    }
    guardarPerfilCentro(nuevoPerfil);
    if (planEnEdicion) {
      setPlanEnEdicion((prev) =>
        prev
          ? {
              ...prev,
              duracionSesionMin: nuevoPerfil.duracionHoraClase,
              perfilSnapshot: { ...nuevoPerfil },
            }
          : prev
      );
    }
    notificar('Datos del centro y parámetros de tiempo actualizados.');
  };

  const handleGuardarHorario = (nuevoHorario: HorarioSemanal) => {
    setHorario(nuevoHorario);
    guardarHorarioSemanal(nuevoHorario);
  };

  const handleImportarRespaldo = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      let importedCount = 0;

      if (parsed.perfil) {
        handleGuardarPerfil(parsed.perfil);
      }
      if (Array.isArray(parsed.planificaciones)) {
        const validSubjects = new Set(ASIGNATURAS_MEDUCA.map((a) => a.id));
        for (const p of parsed.planificaciones) {
          if (!validSubjects.has(p.asignaturaId)) continue;
          const clean = { ...p, id: undefined };
          const saved = await guardarPlanificacion(clean);
          setPlanes((prev) => [saved, ...prev]);
          importedCount++;
        }
      }
      if (Array.isArray(parsed.instrumentos)) {
        const validSubjects = new Set(ASIGNATURAS_MEDUCA.map((a) => a.id));
        for (const inst of parsed.instrumentos) {
          if (!validSubjects.has(inst.asignaturaId)) continue;
          const clean = { ...inst, id: undefined };
          const saved = await guardarInstrumento(clean);
          setInstrumentos((prev) => [saved, ...prev]);
        }
      }
      notificar(`Respaldo restaurado (${importedCount} planificaciones).`);
    } catch {
      notificar('El archivo no tiene un formato de respaldo válido.');
    }
  };

  const planesTrimestrales = planes.filter(
    (p) => (p.tipo || 'trimestral') === 'trimestral'
  );
  const planesSemanales = planes.filter((p) => p.tipo === 'semanal');

  const navGrupos: {
    titulo: string;
    items: {
      id: VistaActiva;
      label: string;
      icon: typeof BookOpen;
      count?: number;
    }[];
  }[] = [
    {
      titulo: 'Planificación',
      items: [
        { id: 'portada', label: 'Portada', icon: Home },
        { id: 'catalogo', label: 'Banco Curricular', icon: BookOpen },
        {
          id: 'trimestral',
          label: 'Planning Trimestral',
          icon: CalendarRange,
          count: planesTrimestrales.length,
        },
        {
          id: 'semanal',
          label: 'Planning Semanal',
          icon: CalendarDays,
          count: planesSemanales.length,
        },
      ],
    },
    {
      titulo: 'Gestión y Centro',
      items: [
        { id: 'cobertura', label: 'Tiempo y Cobertura', icon: Clock },
        {
          id: 'instrumentos',
          label: 'Instrumentos',
          icon: ClipboardList,
          count: instrumentos.length,
        },
        { id: 'centro', label: 'Datos del Centro', icon: Building2 },
      ],
    },
  ];

  const vistaTitulos: Record<VistaActiva, string> = {
    portada: 'Portada',
    catalogo: 'Banco Curricular MEDUCA',
    trimestral: 'Planning Trimestral',
    semanal: 'Planning Semanal',
    cobertura: 'Tiempo y Cobertura',
    instrumentos: 'Instrumentos de Evaluación',
    centro: 'Datos del Centro',
  };

  const editandoTrimestral =
    vista === 'trimestral' &&
    planEnEdicion !== null &&
    (planEnEdicion.tipo || 'trimestral') === 'trimestral';

  const editandoSemanal =
    vista === 'semanal' &&
    planEnEdicion !== null &&
    planEnEdicion.tipo === 'semanal';

  const inicialesDocente = (perfil.docente || 'DT')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('') || 'DT';

  const renderSidebarContenido = (esMovil = false, colapsado = false) => {
    const compact = !esMovil && colapsado;
    return (
      <div className="flex flex-col h-full">
        <div
          className={`py-3.5 border-b border-petrol/15 flex items-center gap-2 ${
            compact ? 'px-2 justify-center' : 'px-4 justify-between'
          }`}
        >
          {compact ? (
            <button
              type="button"
              onClick={toggleMenuColapsado}
              title="Expandir menú lateral"
              aria-label="Expandir menú lateral"
              aria-expanded={false}
              className="h-10 w-10 flex items-center justify-center text-petrol bg-cream/65 hover:bg-cream rounded-xl border border-petrol/15 transition-colors shrink-0"
            >
              <PanelLeftOpen className="w-4.5 h-4.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => irAVista('portada')}
              className="flex items-center gap-2.5 text-left min-w-0 group"
              title="Ir a la Portada"
            >
              <span className="w-9 h-9 rounded-xl bg-petrol text-aqua flex items-center justify-center shrink-0 shadow-xs">
                <BookOpen className="w-4.5 h-4.5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-bold leading-tight tracking-tight text-petrol font-display truncate">
                  Banco Curricular Primaria
                </span>
                <span className="block text-[11px] font-medium text-petrol/80 mt-0.5 truncate">
                  MEDUCA Panamá · 1.º a 6.º
                </span>
              </span>
            </button>
          )}

          {esMovil ? (
            <button
              type="button"
              onClick={() => setMenuMovilAbierto(false)}
              aria-label="Cerrar menú"
              className="h-10 w-10 flex items-center justify-center text-petrol hover:bg-aqua-hover rounded-xl border border-petrol/15 transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            !compact && (
              <button
                type="button"
                onClick={toggleMenuColapsado}
                title="Colapsar menú lateral"
                aria-label="Colapsar menú lateral"
                aria-expanded={true}
                className="h-9 w-9 flex items-center justify-center text-petrol/80 hover:text-petrol hover:bg-cream/55 rounded-xl border border-transparent hover:border-petrol/15 transition-colors shrink-0"
              >
                <PanelLeftClose className="w-4 h-4" />
              </button>
            )
          )}
        </div>

        <nav
          aria-label="Menú principal"
          className={`flex-1 overflow-y-auto landscape-compact-nav ${
            compact ? 'px-2 py-3 space-y-3' : 'px-3 py-4 space-y-5'
          }`}
        >
          {navGrupos.map((grupo) => (
            <div key={grupo.titulo}>
              {!compact && (
                <p className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-petrol/70">
                  {grupo.titulo}
                </p>
              )}
              <div className="space-y-1">
                {grupo.items.map((item) => {
                  const Icon = item.icon;
                  const active = vista === item.id;
                  const labelConConteo =
                    typeof item.count === 'number'
                      ? `${item.label} (${item.count})`
                      : item.label;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => irAVista(item.id)}
                      title={compact ? labelConConteo : undefined}
                      aria-label={labelConConteo}
                      className={`w-full min-h-[42px] flex items-center rounded-xl text-sm transition-all active:scale-[0.99] ${
                        compact
                          ? 'justify-center px-0 py-2'
                          : 'justify-between gap-2.5 px-3 py-2 text-left'
                      } ${
                        active
                          ? 'bg-cream text-petrol font-semibold border border-petrol/15 shadow-xs'
                          : 'text-petrol hover:bg-cream/55 font-medium border border-transparent'
                      }`}
                    >
                      <span
                        className={`flex items-center min-w-0 ${
                          compact ? 'justify-center' : 'gap-2.5'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0 text-petrol" />
                        {!compact && <span className="truncate">{item.label}</span>}
                      </span>
                      {!compact && typeof item.count === 'number' && (
                        <span
                          className={`text-[11px] font-mono tabular-nums shrink-0 px-1.5 py-0.5 rounded-md ${
                            active
                              ? 'bg-aqua-soft text-petrol font-semibold'
                              : 'text-petrol/80 font-medium'
                          }`}
                        >
                          {item.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div
          className={`border-t border-petrol/15 bg-aqua-hover/35 ${
            compact ? 'p-2' : 'p-3.5'
          }`}
        >
          <button
            type="button"
            onClick={() => irAVista('centro')}
            title={
              compact
                ? `${perfil.docente || 'Docente Titular'} · ${perfil.centroEducativo}`
                : undefined
            }
            aria-label="Datos del Centro"
            className={`w-full flex items-center rounded-xl hover:bg-cream/45 transition-colors ${
              compact ? 'justify-center p-1.5' : 'gap-3 p-2 text-left'
            }`}
          >
            <span className="w-9 h-9 rounded-full bg-petrol text-aqua font-display font-bold text-xs flex items-center justify-center shrink-0">
              {inicialesDocente}
            </span>
            {!compact && (
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold text-petrol truncate">
                  {perfil.docente || 'Docente Titular'}
                </span>
                <span className="block text-[11px] text-petrol/80 truncate">
                  {perfil.centroEducativo}
                </span>
                <span className="block text-[10px] font-mono tabular-nums text-petrol/75 mt-0.5 truncate">
                  {perfil.grado || `${gradoActivo}.º Grado`} · {perfil.jornada || 'Matutina'}
                </span>
              </span>
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-dvh flex bg-cream text-petrol">
      {/* Menú lateral colapsable en escritorio y tablet landscape */}
      <aside
        className={`no-print hidden lg:flex lg:flex-col lg:shrink-0 bg-aqua text-petrol border-r border-petrol/15 sticky top-0 h-dvh transition-[width] duration-200 ${
          menuColapsado ? 'lg:w-[76px]' : 'lg:w-[256px]'
        }`}
      >
        {renderSidebarContenido(false, menuColapsado)}
      </aside>

      {/* Menú lateral deslizable en móvil y landscape compacto */}
      {menuMovilAbierto && (
        <div className="no-print lg:hidden fixed inset-0 z-40 flex">
          <div
            onClick={() => setMenuMovilAbierto(false)}
            className="fixed inset-0 bg-petrol/45 backdrop-blur-xs"
            aria-hidden="true"
          />
          <aside className="relative z-50 w-[272px] max-w-[84vw] bg-aqua text-petrol h-full border-r border-petrol/15 rounded-r-2xl shadow-2xl flex flex-col pt-safe pb-safe pl-safe overflow-hidden">
            {renderSidebarContenido(true, false)}
          </aside>
        </div>
      )}

      {/* Columna principal */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Cabecera limpia de espacio de trabajo */}
        <header className="no-print bg-paper/90 backdrop-blur-md border-b border-petrol/12 sticky top-0 z-20 pt-safe pl-safe pr-safe">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-14 landscape-compact-header-row flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setMenuMovilAbierto((prev) => !prev)}
                aria-label={menuMovilAbierto ? 'Cerrar menú lateral' : 'Abrir menú lateral'}
                aria-expanded={menuMovilAbierto}
                className="lg:hidden h-10 w-10 flex items-center justify-center text-petrol bg-aqua border border-petrol/15 rounded-xl hover:bg-aqua-hover active:scale-[0.97] transition-all shrink-0"
              >
                <Menu className="w-4.5 h-4.5" />
              </button>
              <button
                type="button"
                onClick={toggleMenuColapsado}
                aria-label={menuColapsado ? 'Expandir menú lateral' : 'Colapsar menú lateral'}
                aria-expanded={!menuColapsado}
                title={menuColapsado ? 'Expandir menú' : 'Colapsar menú'}
                className="hidden lg:inline-flex h-9 w-9 items-center justify-center text-petrol bg-cream/80 border border-petrol/15 rounded-xl hover:bg-aqua-soft active:scale-[0.97] transition-all shrink-0"
              >
                {menuColapsado ? (
                  <PanelLeftOpen className="w-4 h-4" />
                ) : (
                  <PanelLeftClose className="w-4 h-4" />
                )}
              </button>
              <div className="flex items-center gap-2 text-sm min-w-0">
                <button
                  type="button"
                  onClick={() => irAVista('portada')}
                  className="hidden sm:inline text-petrol-subtle hover:text-petrol font-medium whitespace-nowrap transition-colors"
                >
                  Banco Curricular Primaria
                </button>
                <span className="hidden sm:inline text-petrol/25">/</span>
                <span className="font-semibold text-petrol truncate">
                  {vistaTitulos[vista]}
                </span>
                {(editandoTrimestral || editandoSemanal) && planEnEdicion && (
                  <>
                    <span className="text-petrol/25 hidden sm:inline">/</span>
                    <span className="text-xs font-semibold text-petrol bg-aqua px-2.5 py-1 rounded-lg truncate max-w-[180px] sm:max-w-[320px]">
                      {editandoSemanal
                        ? `Semana ${planEnEdicion.numeroSemanaTrimestre || 1} de ${
                            planEnEdicion.totalSemanasTrimestre ||
                            perfil.semanasTrimestre ||
                            12
                          } · ${planEnEdicion.tema || planEnEdicion.asignaturaNombre}`
                        : `${planEnEdicion.asignaturaNombre} · ${planEnEdicion.grado}.º`}
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <PWAInstallButton />
              {vista !== 'catalogo' && (
                <button
                  type="button"
                  onClick={() => irAVista('catalogo')}
                  className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 min-h-[38px] text-xs font-semibold text-cream bg-petrol rounded-xl hover:bg-petrol-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Nueva Planificación</span>
                  <span className="sm:hidden">Nueva</span>
                </button>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 lg:py-7 pb-24 lg:pb-8 landscape-compact-main pl-safe pr-safe">
          {vista === 'portada' && (
            <PortadaView
              perfil={perfil}
              gradoActivo={gradoActivo}
              planes={planes}
              instrumentos={instrumentos}
              onIrAVista={(destino) => irAVista(destino)}
              onEntrarConGrado={(g) => {
                handleChangeGrado(g);
                irAVista('catalogo');
              }}
            />
          )}

          {vista === 'catalogo' && (
            <CatalogBrowser
              gradoActivo={gradoActivo}
              asignaturaActiva={asignaturaActiva}
              trimestreActivo={trimestreActivo}
              onChangeGrado={handleChangeGrado}
              onChangeAsignatura={setAsignaturaActiva}
              onChangeTrimestre={setTrimestreActivo}
              planesGuardados={planes}
              perfil={perfil}
              onIrACentro={() => irAVista('centro')}
              onSeleccionarObjetivo={handleSeleccionarObjetivo}
              onCrearInstrumentoDesdeObjetivo={(obj) => {
                setInstrumentoEnEdicion(crearInstrumentoBase(obj));
                irAVista('instrumentos');
              }}
              onSeleccionarProyecto={handleSeleccionarProyecto}
              onExportarProyectoPDF={handleExportarProyectoPDF}
              onExportarProyectoDOCX={handleExportarProyectoDOCX}
              onCrearInstrumentoDesdeProyecto={(proy) => {
                setInstrumentoEnEdicion(crearInstrumentoDesdeProyecto(proy));
                irAVista('instrumentos');
              }}
            />
          )}

          {vista === 'trimestral' &&
            (editandoTrimestral && planEnEdicion ? (
              <PlanEditor
                key={`trim-${planEnEdicion.id ?? planEnEdicion.objetivoId}-${planEnEdicion.creadoEn}`}
                planInicial={planEnEdicion}
                onGuardar={handleGuardarPlan}
                onExportarPDF={handleExportarPlanPDF}
                onExportarDOCX={handleExportarPlanDOCX}
                onVolver={() => setPlanEnEdicion(null)}
                labelVolver="Volver a Planning Trimestral"
                onIrACentro={() => irAVista('centro', false)}
                onCrearInstrumento={(plan) => {
                  setInstrumentoEnEdicion(crearInstrumentoBase(undefined, plan));
                  irAVista('instrumentos');
                }}
                onDerivarSemanal={handleDerivarSemanalDesdeTrimestral}
              />
            ) : (
              <SavedPlansView
                tipoPlan="trimestral"
                planes={planes}
                instrumentos={instrumentos}
                perfil={perfil}
                onAbrirPlan={(plan) => {
                  setPlanEnEdicion(plan);
                  irAVista('trimestral', false);
                }}
                onDerivarSemanal={handleDerivarSemanalDesdeTrimestral}
                onDuplicarPlan={handleDuplicarPlan}
                onEliminarPlan={handleEliminarPlan}
                onExportarPDF={handleExportarPlanPDF}
                onExportarDOCX={handleExportarPlanDOCX}
                onImportarRespaldo={handleImportarRespaldo}
                onIrACatalogo={() => irAVista('catalogo')}
              />
            ))}

          {vista === 'semanal' &&
            (editandoSemanal && planEnEdicion ? (
              <PlanEditor
                key={`sem-${planEnEdicion.id ?? planEnEdicion.objetivoId}-${planEnEdicion.creadoEn}`}
                planInicial={planEnEdicion}
                onGuardar={handleGuardarPlan}
                onExportarPDF={handleExportarPlanPDF}
                onExportarDOCX={handleExportarPlanDOCX}
                onVolver={() => setPlanEnEdicion(null)}
                labelVolver="Volver a Planning Semanal"
                onIrACentro={() => irAVista('centro', false)}
                onCrearInstrumento={(plan) => {
                  setInstrumentoEnEdicion(crearInstrumentoBase(undefined, plan));
                  irAVista('instrumentos');
                }}
              />
            ) : (
              <SavedPlansView
                tipoPlan="semanal"
                planes={planes}
                planesTrimestralesDisponibles={planesTrimestrales}
                instrumentos={instrumentos}
                perfil={perfil}
                onAbrirPlan={(plan) => {
                  setPlanEnEdicion(plan);
                  irAVista('semanal', false);
                }}
                onDerivarSemanal={handleDerivarSemanalDesdeTrimestral}
                onDuplicarPlan={handleDuplicarPlan}
                onEliminarPlan={handleEliminarPlan}
                onExportarPDF={handleExportarPlanPDF}
                onExportarDOCX={handleExportarPlanDOCX}
                onImportarRespaldo={handleImportarRespaldo}
                onIrACatalogo={() => irAVista('catalogo')}
              />
            ))}

          {vista === 'cobertura' && (
            <CoverageTracker
              gradoActivo={gradoActivo}
              onChangeGrado={handleChangeGrado}
              planes={planes}
              horario={horario}
              perfil={perfil}
              onGuardarHorario={handleGuardarHorario}
              onAbrirFiltroCatalogo={(grado, asigId, trim) => {
                setGradoActivo(grado);
                setAsignaturaActiva(
                  grado <= 2 && asigId === 'tecnologia' ? 'espanol' : asigId
                );
                setTrimestreActivo(trim);
                irAVista('catalogo');
              }}
            />
          )}

          {vista === 'instrumentos' && (
            <RubricBuilder
              key={instrumentoEnEdicion.objetivoCodigo + instrumentoEnEdicion.creadoEn}
              instrumentoInicial={instrumentoEnEdicion}
              instrumentosGuardados={instrumentos}
              perfil={perfil}
              onGuardarInstrumento={handleGuardarInstrumento}
              onEliminarInstrumento={handleEliminarInstrumento}
            />
          )}

          {vista === 'centro' && (
            <CentroProfileView
              perfil={perfil}
              onGuardarPerfil={handleGuardarPerfil}
            />
          )}
        </main>

        <footer className="hidden lg:block no-print border-t border-petrol/12 bg-paper/70 mt-8">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 text-xs text-petrol-subtle font-medium">
            <span>
              Banco Curricular Primaria · 1.º a 6.º Grado · Educación Básica General · República de Panamá
            </span>
            <span className="truncate">
              {perfil.centroEducativo} · Jornada {perfil.jornada || 'Matutina'} · Regional{' '}
              {perfil.direccionRegional}
            </span>
          </div>
        </footer>
      </div>

      {/* Barra de navegación inferior fija en móvil vertical (oculta en landscape compacto) */}
      <nav
        aria-label="Navegación rápida móvil"
        className="no-print lg:hidden landscape-hide-bottom-nav fixed bottom-0 left-0 right-0 z-30 bg-paper/95 backdrop-blur-md border-t border-petrol/15 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 h-16 px-1">
          {[
            { id: 'catalogo' as const, label: 'Catálogo', icon: BookOpen },
            { id: 'trimestral' as const, label: 'Trimestral', icon: CalendarRange },
            { id: 'semanal' as const, label: 'Semanal', icon: CalendarDays },
            { id: 'instrumentos' as const, label: 'Rúbricas', icon: ClipboardList },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = vista === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => irAVista(tab.id)}
                className="flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-petrol active:scale-95 transition-transform"
              >
                <span
                  className={`flex items-center justify-center h-7 w-11 rounded-full transition-colors ${
                    active ? 'bg-aqua text-petrol' : 'text-petrol-subtle'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5" />
                </span>
                <span
                  className={`text-[10px] leading-tight truncate max-w-full px-1 ${
                    active ? 'font-bold text-petrol' : 'font-medium text-petrol-subtle'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setMenuMovilAbierto(true)}
            aria-label="Más opciones"
            className="flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-petrol active:scale-95 transition-transform"
          >
            <span
              className={`flex items-center justify-center h-7 w-11 rounded-full transition-colors ${
                vista === 'portada' || vista === 'cobertura' || vista === 'centro'
                  ? 'bg-aqua text-petrol'
                  : 'text-petrol-subtle'
              }`}
            >
              <Menu className="w-4.5 h-4.5" />
            </span>
            <span
              className={`text-[10px] leading-tight ${
                vista === 'portada' || vista === 'cobertura' || vista === 'centro'
                  ? 'font-bold text-petrol'
                  : 'font-medium text-petrol-subtle'
              }`}
            >
              Más
            </span>
          </button>
        </div>
      </nav>

      <OfflineIndicator />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-20 landscape-compact-toast lg:bottom-5 right-4 lg:right-5 left-4 sm:left-auto max-w-sm z-50 inline-flex items-center gap-2 bg-petrol/95 backdrop-blur-md text-cream border border-aqua/35 text-xs font-medium px-4 py-2.5 rounded-full shadow-lg"
        >
          <CheckCircle2 className="w-4 h-4 text-aqua shrink-0" />
          <span className="truncate">{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
