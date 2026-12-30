import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  CalendarRange,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Clock,
  Compass,
  FileDown,
  FileText,
  Plus,
  Printer,
  RefreshCw,
  Save,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  BIBLIOGRAFIA_MEDUCA_DEFAULT,
  CALENDARIO_ESCOLAR_2026,
  COMPETENCIAS_BASICAS,
  EJES_TRANSVERSALES,
  FASES_INDAGACION_ECBI,
  getFechasSemana2026,
  INSTRUMENTOS_EVALUACION,
  PLANTILLAS_NEE,
} from '../data/catalogs';
import { CURRICULUM_PRIMARIA_MEDUCA, getObjetivosPorFiltro } from '../data/curriculum';
import {
  construirSemanasRealesGrado1,
  getDescripcionRitmoSemanal,
  getDistribucionMinutosReal,
  getDuracionSugeridaGrado1,
} from '../data/grade1WeeklySequences';
import {
  EnfoqueMetodologico,
  FaseIndagacion,
  ObjetivoCurricular,
  PlanificacionGuardada,
  RutaIndagacion,
  SemanaPlan,
  TemaSemanal,
} from '../types/meduca';
import {
  alinearSemanasExistentes,
  calcularFechasSemanaDinamica,
  desglosarContenidosEnTemas,
  desglosarContenidosEnTemasConGemini,
  extraerFocoSemanal,
  generarPlanSemanalPorTemas,
  generarSecuencia3SemanasAlineada,
  generarSecuenciaIndagacion4FasesAlineada,
  necesitaGeminiParaDesglose,
  obtenerTemaParaSemana,
  segmentarContenidos,
  sincronizarSemanaConContenidos,
} from '../utils/weeklyAlignment';
import { WeeklyThemeView } from './WeeklyThemeView';

interface PlanEditorProps {
  planInicial: PlanificacionGuardada;
  onGuardar: (plan: PlanificacionGuardada) => Promise<PlanificacionGuardada>;
  onExportarPDF: (plan: PlanificacionGuardada) => void;
  onExportarDOCX?: (plan: PlanificacionGuardada) => void;
  onVolver: () => void;
  labelVolver?: string;
  onIrACentro: () => void;
  onCrearInstrumento: (plan: PlanificacionGuardada) => void;
  onDerivarSemanal?: (planTrimestral: PlanificacionGuardada, semanaIdx?: number) => void;
}

function crearRutaIndagacionInicial(
  plan: PlanificacionGuardada,
  objetivoRef?: ObjetivoCurricular
): RutaIndagacion {
  const temaCorto =
    segmentarContenidos(plan.contenidos.conceptual)[0]?.trim() || plan.area;
  const accionProc =
    segmentarContenidos(plan.contenidos.procedimental)[0]?.trim() ||
    'exploración práctica guiada';

  if (plan.asignaturaId === 'naturales') {
    return {
      preguntaInvestigable: `¿Cómo podemos comprobar y explicar qué ocurre con ${temaCorto.toLowerCase()} en nuestro entorno?`,
      prediccionHipotesis:
        'Antes de experimentar, los estudiantes registran en su cuaderno o dibujo qué creen que sucederá y por qué (hipótesis inicial).',
      exploracionEvidencias: `${accionProc}. Registro de observaciones, mediciones o cambios visibles con ${
        objetivoRef?.recursosSugeridos.join(', ') || 'material concreto del aula'
      }.`,
      conclusionesComunicacion:
        'Contrastación de sus predicciones iniciales con las evidencias obtenidas y comunicación oral o gráfica de sus conclusiones.',
    };
  }

  if (plan.asignaturaId === 'matematica') {
    return {
      preguntaInvestigable: `¿Qué patrones o estrategias nos permiten resolver situaciones reales sobre ${temaCorto.toLowerCase()}?`,
      prediccionHipotesis:
        'Estimación previa del resultado y formulación de conjeturas antes de ejecutar el cálculo o la medición.',
      exploracionEvidencias: `${accionProc}. Comprobación manipulativa o gráfica comparando dos caminos de solución.`,
      conclusionesComunicacion:
        'Validación grupal de la estrategia más clara, verbalización de la regla descubierta y aplicación a un reto cotidiano.',
    };
  }

  return {
    preguntaInvestigable: `¿Por qué es importante comprender y aplicar ${temaCorto.toLowerCase()} en nuestra vida diaria y comunidad?`,
    prediccionHipotesis:
      'Activación de ideas previas y supuestos iniciales del grupo mediante lluvia de ideas o pregunta generadora.',
    exploracionEvidencias: `${accionProc}. Búsqueda de pistas, análisis de casos o producción colaborativa con apoyo de ${
      objetivoRef?.recursosSugeridos.join(', ') || 'recursos del aula'
    }.`,
    conclusionesComunicacion:
      'Síntesis colectiva basada en evidencias del trabajo realizado y transferencia del aprendizaje a una situación nueva.',
  };
}

export function PlanEditor({
  planInicial,
  onGuardar,
  onExportarPDF,
  onExportarDOCX,
  onVolver,
  labelVolver,
  onIrACentro,
  onCrearInstrumento,
  onDerivarSemanal,
}: PlanEditorProps) {
  const objetivoRefInicial = CURRICULUM_PRIMARIA_MEDUCA.find(
    (o) => o.id === planInicial.objetivoId
  );
  const metodologiaNormalizada: EnfoqueMetodologico =
    planInicial.metodologia === 'Indagación guiada (ECBI)'
      ? 'Indagación guiada (ECBI)'
      : 'Secuencia didáctica MEDUCA';

  const duracionInicial =
    planInicial.duracionSesionMin || planInicial.perfilSnapshot.duracionHoraClase || 45;
  const ritmoInicial = getDistribucionMinutosReal(planInicial.asignaturaId, duracionInicial);

  const construirEstadoInicial = (): PlanificacionGuardada => {
    const esSemanalInicial = (planInicial.tipo || 'trimestral') === 'semanal';
    const totalSemanasInicial = Math.max(
      1,
      Math.min(
        30,
        planInicial.totalSemanasTrimestre ||
          planInicial.perfilSnapshot.semanasTrimestre ||
          12
      )
    );
    const numSemanaInicial = Math.max(
      1,
      Math.min(
        totalSemanasInicial,
        planInicial.numeroSemanaTrimestre || planInicial.semanas[0]?.semana || 1
      )
    );

    if (esSemanalInicial) {
      const objetivosCatalogoInicial = getObjetivosPorFiltro(
        planInicial.grado,
        planInicial.asignaturaId,
        planInicial.trimestre
      );
      const contenidosOrigen = objetivoRefInicial?.contenidos || planInicial.contenidos;
      const indicadoresOrigen =
        objetivoRefInicial?.indicadores?.length
          ? objetivoRefInicial.indicadores
          : planInicial.indicadores;
      const anioLectivoInicial = String(
        planInicial.perfilSnapshot.anioLectivo || new Date().getFullYear()
      ).trim();

      const resSemInicial = generarPlanSemanalPorTemas({
        idSemana: planInicial.semanas[0]?.id || `sem-${Date.now()}-${numSemanaInicial}`,
        grado: planInicial.grado,
        objetivoId: planInicial.objetivoId,
        objetivosCatalogo: objetivosCatalogoInicial,
        area: planInicial.area,
        contenidosTrimestre: contenidosOrigen,
        indicadoresTrimestre: indicadoresOrigen,
        semanasTrimestre: totalSemanasInicial,
        numeroSemana: numSemanaInicial,
        anioLectivo: anioLectivoInicial,
        trimestre: planInicial.trimestre,
        fechaInicioTrimestre:
          planInicial.fechaInicio ||
          (anioLectivoInicial.includes('2026')
            ? CALENDARIO_ESCOLAR_2026[planInicial.trimestre].fechaInicio
            : undefined),
        horasSemanales: planInicial.horasSemanales || 2,
        asignaturaId: planInicial.asignaturaId,
        duracionSesionMin: duracionInicial,
        recursos: planInicial.semanas[0]?.recursos || '',
        evaluacion: planInicial.evaluacion,
        temasExistentes:
          planInicial.temasDesglosados && planInicial.temasDesglosados.length > 0
            ? planInicial.temasDesglosados
            : undefined,
      });

      const temasBase = resSemInicial.temasDesglosados;
      const temaActivo = obtenerTemaParaSemana(
        temasBase,
        numSemanaInicial,
        totalSemanasInicial
      );
      const contenidosTema = {
        conceptual: temaActivo.contenidoConceptual || resSemInicial.contenidos.conceptual,
        procedimental:
          temaActivo.contenidoProcedimental || resSemInicial.contenidos.procedimental,
        actitudinal: temaActivo.contenidoActitudinal || resSemInicial.contenidos.actitudinal,
      };
      const indicadoresTema =
        temaActivo.indicadores.length > 0
          ? temaActivo.indicadores
          : resSemInicial.indicadores;
      const semanaBase = planInicial.semanas[0];
      const semanaAlineada: SemanaPlan = {
        ...resSemInicial.semanaPlan,
        ...(semanaBase || {}),
        semana: numSemanaInicial,
        fechaRango:
          semanaBase?.fechaRango ||
          resSemInicial.semanaPlan.fechaRango ||
          `${planInicial.fechaInicio} – ${planInicial.fechaFin}`,
        tema: planInicial.tema || temaActivo.titulo,
        temaNumero: planInicial.temaNumero || temaActivo.numero,
        subtema: planInicial.subtema || semanaBase?.subtema || resSemInicial.subtema,
        nivelComplejidad:
          semanaBase?.nivelComplejidad ||
          planInicial.nivelComplejidad ||
          resSemInicial.nivelComplejidad,
        etapaCognitiva:
          semanaBase?.etapaCognitiva ||
          planInicial.etapaCognitiva ||
          resSemInicial.etapaCognitiva,
        faseProgresion:
          semanaBase?.faseProgresion || resSemInicial.faseProgresion,
        conexionAnterior:
          semanaBase?.conexionAnterior || resSemInicial.conexionAnterior,
        enfoqueEdad: semanaBase?.enfoqueEdad || resSemInicial.enfoqueEdad,
        origenCatalogo:
          semanaBase?.origenCatalogo ?? resSemInicial.origenCatalogo,
        areaAlineada: planInicial.area,
        contenidoConceptual: contenidosTema.conceptual,
        contenidoProcedimental: contenidosTema.procedimental,
        contenidoActitudinal: contenidosTema.actitudinal,
        indicadorAlineado: indicadoresTema[0] || '',
        inicio: semanaBase?.inicio?.trim() || resSemInicial.semanaPlan.inicio,
        desarrollo:
          semanaBase?.desarrollo?.trim() || resSemInicial.semanaPlan.desarrollo,
        cierre: semanaBase?.cierre?.trim() || resSemInicial.semanaPlan.cierre,
        evidencia: semanaBase?.evidencia?.trim() || resSemInicial.semanaPlan.evidencia,
        criterio: semanaBase?.criterio?.trim() || resSemInicial.semanaPlan.criterio,
        instrumento:
          semanaBase?.instrumento?.trim() || resSemInicial.semanaPlan.instrumento,
        recursos: semanaBase?.recursos?.trim() || resSemInicial.semanaPlan.recursos,
        sesionesSemana: semanaBase?.sesionesSemana || planInicial.horasSemanales || 2,
        minutosInicio: semanaBase?.minutosInicio ?? ritmoInicial.inicio,
        minutosDesarrollo: semanaBase?.minutosDesarrollo ?? ritmoInicial.desarrollo,
        minutosCierre: semanaBase?.minutosCierre ?? ritmoInicial.cierre,
        tipoEvidencia:
          semanaBase?.tipoEvidencia || resSemInicial.semanaPlan.tipoEvidencia || 'Desempeño',
      };

      return {
        ...planInicial,
        numeroSemanaTrimestre: numSemanaInicial,
        totalSemanasTrimestre: totalSemanasInicial,
        tema: planInicial.tema || temaActivo.titulo,
        temaNumero: planInicial.temaNumero || temaActivo.numero,
        subtema: planInicial.subtema || resSemInicial.subtema,
        nivelComplejidad:
          planInicial.nivelComplejidad || resSemInicial.nivelComplejidad,
        etapaCognitiva: planInicial.etapaCognitiva || resSemInicial.etapaCognitiva,
        temasDesglosados: temasBase,
        objetivo: temaActivo.objetivoEspecifico || resSemInicial.objetivo || planInicial.objetivo,
        contenidos: contenidosTema,
        indicadores: indicadoresTema,
        duracionSesionMin: duracionInicial,
        correlacionAsignaturas: planInicial.correlacionAsignaturas ?? '',
        bibliografia: planInicial.bibliografia ?? BIBLIOGRAFIA_MEDUCA_DEFAULT,
        metodologia: metodologiaNormalizada,
        rutaIndagacion:
          planInicial.rutaIndagacion ||
          crearRutaIndagacionInicial(
            { ...planInicial, contenidos: contenidosTema },
            objetivoRefInicial
          ),
        semanas: [semanaAlineada],
      };
    }

    return {
      ...planInicial,
      numeroSemanaTrimestre: numSemanaInicial,
      duracionSesionMin: duracionInicial,
      correlacionAsignaturas: planInicial.correlacionAsignaturas ?? '',
      bibliografia: planInicial.bibliografia ?? BIBLIOGRAFIA_MEDUCA_DEFAULT,
      metodologia: metodologiaNormalizada,
      rutaIndagacion:
        planInicial.rutaIndagacion ||
        crearRutaIndagacionInicial(planInicial, objetivoRefInicial),
      semanas: alinearSemanasExistentes(
        planInicial.semanas.map((s) => ({
          ...s,
          sesionesSemana: s.sesionesSemana || planInicial.horasSemanales || 2,
          minutosInicio: s.minutosInicio ?? ritmoInicial.inicio,
          minutosDesarrollo: s.minutosDesarrollo ?? ritmoInicial.desarrollo,
          minutosCierre: s.minutosCierre ?? ritmoInicial.cierre,
          tipoEvidencia: s.tipoEvidencia || 'Desempeño',
        })),
        planInicial.area,
        planInicial.contenidos,
        planInicial.indicadores
      ),
    };
  };

  const [plan, setPlan] = useState<PlanificacionGuardada>(construirEstadoInicial);
  const [guardando, setGuardando] = useState(false);
  const [savedSnapshot, setSavedSnapshot] = useState<string>(() =>
    JSON.stringify(construirEstadoInicial())
  );
  const [confirmarSalir, setConfirmarSalir] = useState(false);
  const [mostrarReferenciaTrimestral, setMostrarReferenciaTrimestral] = useState(false);
  const [optimizandoTemas, setOptimizandoTemas] = useState(false);
  const [avisoDesglose, setAvisoDesglose] = useState<string | null>(null);

  const esTrimestral = (plan.tipo || 'trimestral') === 'trimestral';
  const esSemanal = !esTrimestral;

  const isDirty = useMemo(
    () => JSON.stringify(plan) !== savedSnapshot,
    [plan, savedSnapshot]
  );

  const seccionesNav = esTrimestral
    ? [
        { id: 'sec-generales', label: '1. Generales' },
        { id: 'sec-objetivo', label: '2. Objetivo y DFA' },
        { id: 'sec-saberes', label: '3. Saberes' },
        { id: 'sec-evaluacion', label: '4. Evaluación' },
        { id: 'sec-nee', label: '5. Inclusión NEE' },
        { id: 'sec-secuencia', label: '6. Dosificación Semanal' },
        { id: 'sec-firmas', label: '7. Firmas' },
      ]
    : [
        { id: 'sec-generales', label: '1. Semana y Tema' },
        { id: 'sec-secuencia', label: '2. Secuencia de Aula' },
        { id: 'sec-objetivo', label: '3. Objetivo y DFA' },
        { id: 'sec-evaluacion', label: '4. Evaluación' },
        { id: 'sec-nee', label: '5. Ajustes NEE' },
        { id: 'sec-firmas', label: '6. Firmas' },
      ];

  const irASeccion = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const objetivoRef = objetivoRefInicial;
  const semanasTrimestre = Math.max(
    1,
    Math.min(
      30,
      plan.totalSemanasTrimestre || plan.perfilSnapshot.semanasTrimestre || 12
    )
  );
  const anioLectivoPlan = String(
    plan.perfilSnapshot.anioLectivo || new Date().getFullYear()
  ).trim();
  const objetivosCatalogoPlan = useMemo(
    () => getObjetivosPorFiltro(plan.grado, plan.asignaturaId, plan.trimestre),
    [plan.grado, plan.asignaturaId, plan.trimestre]
  );
  const temasPlan = useMemo(() => {
    if (plan.temasDesglosados && plan.temasDesglosados.length > 0) {
      return plan.temasDesglosados;
    }
    return generarPlanSemanalPorTemas({
      grado: plan.grado,
      objetivoId: plan.objetivoId,
      objetivosCatalogo: objetivosCatalogoPlan,
      area: plan.area,
      contenidosTrimestre: objetivoRef?.contenidos || plan.contenidos,
      indicadoresTrimestre: objetivoRef?.indicadores || plan.indicadores,
      semanasTrimestre,
      numeroSemana: 1,
      anioLectivo: anioLectivoPlan,
      trimestre: plan.trimestre,
      horasSemanales: plan.horasSemanales || 2,
      asignaturaId: plan.asignaturaId,
      duracionSesionMin: plan.duracionSesionMin || 45,
      recursos: plan.semanas[0]?.recursos || '',
      evaluacion: plan.evaluacion,
    }).temasDesglosados;
  }, [
    plan.temasDesglosados,
    plan.grado,
    plan.objetivoId,
    plan.area,
    plan.contenidos,
    plan.indicadores,
    plan.trimestre,
    plan.horasSemanales,
    plan.asignaturaId,
    plan.duracionSesionMin,
    plan.semanas,
    plan.evaluacion,
    objetivosCatalogoPlan,
    objetivoRef,
    semanasTrimestre,
    anioLectivoPlan,
  ]);
  const numSemanaActiva = Math.max(
    1,
    Math.min(
      semanasTrimestre,
      plan.numeroSemanaTrimestre || plan.semanas[0]?.semana || 1
    )
  );
  const temaActivoActual = obtenerTemaParaSemana(
    temasPlan,
    numSemanaActiva,
    semanasTrimestre
  );
  const requiereSugerenciaIA = necesitaGeminiParaDesglose(
    objetivoRef?.contenidos || plan.contenidos,
    objetivoRef?.indicadores || plan.indicadores,
    semanasTrimestre
  );
  const totalSesionesPlan = plan.semanas.reduce(
    (sum, s) => sum + (Number(s.sesionesSemana) || 0),
    0
  );
  const totalMinutosPlan = plan.semanas.reduce(
    (sum, s) =>
      sum +
      (Number(s.sesionesSemana) || 0) *
        ((Number(s.minutosInicio) || 0) +
          (Number(s.minutosDesarrollo) || 0) +
          (Number(s.minutosCierre) || 0)),
    0
  );
  const porcentajeTrimestre = Math.min(
    100,
    Math.round((plan.semanas.length / semanasTrimestre) * 100)
  );

  const toggleItem = (arr: string[], item: string): string[] =>
    arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];

  const actualizarSemana = (index: number, patch: Partial<SemanaPlan>) => {
    setPlan((prev) => ({
      ...prev,
      semanas: prev.semanas.map((s, idx) => (idx === index ? { ...s, ...patch } : s)),
    }));
  };

  const handleCambiarSemanaSemanal = (semNum: number) => {
    setPlan((p) => {
      const totalSem = Math.max(
        1,
        Math.min(30, p.totalSemanasTrimestre || p.perfilSnapshot.semanasTrimestre || 12)
      );
      const clamped = Math.max(1, Math.min(totalSem, Math.round(semNum) || 1));
      const anioLectivo = String(
        p.perfilSnapshot.anioLectivo || new Date().getFullYear()
      ).trim();
      const usa2026 =
        anioLectivo.includes('2026') &&
        (!p.fechaInicio || p.fechaInicio.startsWith('2026-'));
      const nuevasFechas = usa2026
        ? getFechasSemana2026(p.trimestre, clamped)
        : calcularFechasSemanaDinamica(anioLectivo, p.trimestre, clamped, totalSem);
      const resSem = generarPlanSemanalPorTemas({
        idSemana: p.semanas[0]?.id || `sem-${Date.now()}-${clamped}`,
        grado: p.grado,
        objetivoId: p.objetivoId,
        objetivosCatalogo: getObjetivosPorFiltro(p.grado, p.asignaturaId, p.trimestre),
        area: p.area,
        contenidosTrimestre: objetivoRef?.contenidos || p.contenidos,
        indicadoresTrimestre: objetivoRef?.indicadores || p.indicadores,
        semanasTrimestre: totalSem,
        numeroSemana: clamped,
        anioLectivo,
        trimestre: p.trimestre,
        fechaInicioTrimestre: usa2026
          ? CALENDARIO_ESCOLAR_2026[p.trimestre].fechaInicio
          : undefined,
        horasSemanales: p.horasSemanales || 2,
        asignaturaId: p.asignaturaId,
        duracionSesionMin: p.duracionSesionMin || 45,
        recursos: p.semanas[0]?.recursos || '',
        evaluacion: p.evaluacion,
        temasExistentes:
          p.temasDesglosados && p.temasDesglosados.length > 0
            ? p.temasDesglosados
            : undefined,
      });
      const fechaRangoNueva = `${nuevasFechas.fechaInicio} – ${nuevasFechas.fechaFin}`;

      return {
        ...p,
        numeroSemanaTrimestre: clamped,
        totalSemanasTrimestre: totalSem,
        tema: resSem.tema,
        temaNumero: resSem.temaNumero,
        subtema: resSem.subtema,
        nivelComplejidad: resSem.nivelComplejidad,
        etapaCognitiva: resSem.etapaCognitiva,
        temasDesglosados: resSem.temasDesglosados,
        objetivo: resSem.objetivo || p.objetivo,
        contenidos: resSem.contenidos,
        indicadores: resSem.indicadores,
        fechaInicio: nuevasFechas.fechaInicio,
        fechaFin: nuevasFechas.fechaFin,
        semanas: p.semanas.map((s, idx) =>
          idx === 0
            ? {
                ...s,
                ...resSem.semanaPlan,
                id: s.id || resSem.semanaPlan.id,
                semana: clamped,
                fechaRango: fechaRangoNueva,
              }
            : s
        ),
      };
    });
  };

  const handleActualizarTemaSemanal = (temaEditado: TemaSemanal) => {
    setPlan((p) => {
      const listaBase =
        p.temasDesglosados && p.temasDesglosados.length > 0
          ? p.temasDesglosados
          : temasPlan;
      const actualizados = listaBase.map((t) =>
        t.numero === temaEditado.numero &&
        (!t.semanasAsignadas?.length ||
          !temaEditado.semanasAsignadas?.length ||
          t.semanasAsignadas[0] === temaEditado.semanasAsignadas[0])
          ? temaEditado
          : t
      );
      const contenidosTema = {
        conceptual: temaEditado.contenidoConceptual,
        procedimental: temaEditado.contenidoProcedimental,
        actitudinal: temaEditado.contenidoActitudinal,
      };
      const indicadoresTema = temaEditado.indicadores.filter((i) => i.trim());
      return {
        ...p,
        tema: temaEditado.titulo,
        temaNumero: temaEditado.numero,
        subtema: temaEditado.subtema ?? p.subtema,
        temasDesglosados: actualizados,
        objetivo: temaEditado.objetivoEspecifico || p.objetivo,
        contenidos: contenidosTema,
        indicadores: indicadoresTema.length > 0 ? indicadoresTema : p.indicadores,
        semanas: p.semanas.map((s, idx) =>
          idx === 0
            ? {
                ...s,
                tema: temaEditado.titulo,
                temaNumero: temaEditado.numero,
                subtema: temaEditado.subtema ?? s.subtema,
                contenidoConceptual: contenidosTema.conceptual,
                contenidoProcedimental: contenidosTema.procedimental,
                contenidoActitudinal: contenidosTema.actitudinal,
                indicadorAlineado: indicadoresTema[0] || s.indicadorAlineado,
                inicio: temaEditado.inicio ?? s.inicio,
                desarrollo: temaEditado.desarrollo ?? s.desarrollo,
                cierre: temaEditado.cierre ?? s.cierre,
                evidencia: temaEditado.evidencia ?? s.evidencia,
                tipoEvidencia: temaEditado.tipoEvidencia ?? s.tipoEvidencia,
                criterio: temaEditado.criterio ?? indicadoresTema[0] ?? s.criterio,
                instrumento: temaEditado.instrumento ?? s.instrumento,
                recursos: temaEditado.recursos ?? s.recursos,
              }
            : s
        ),
      };
    });
  };

  const handleOptimizarDesgloseIA = async () => {
    setOptimizandoTemas(true);
    setAvisoDesglose(null);
    try {
      const res = await desglosarContenidosEnTemasConGemini(
        objetivoRef?.contenidos || plan.contenidos,
        objetivoRef?.indicadores || plan.indicadores,
        semanasTrimestre,
        {
          area: plan.area,
          asignatura: plan.asignaturaNombre,
          grado: plan.grado,
          objetivoGeneral: objetivoRef?.objetivo,
          forzarGemini: true,
        }
      );
      setPlan((p) => {
        const temaActivo = obtenerTemaParaSemana(
          res.temas,
          numSemanaActiva,
          semanasTrimestre
        );
        const contenidosTema = {
          conceptual: temaActivo.contenidoConceptual,
          procedimental: temaActivo.contenidoProcedimental,
          actitudinal: temaActivo.contenidoActitudinal,
        };
        const indicadoresTema =
          temaActivo.indicadores.length > 0 ? temaActivo.indicadores : p.indicadores;
        return {
          ...p,
          tema: temaActivo.titulo,
          temaNumero: temaActivo.numero,
          temasDesglosados: res.temas,
          objetivo: temaActivo.objetivoEspecifico || p.objetivo,
          contenidos: contenidosTema,
          indicadores: indicadoresTema,
          semanas: p.semanas.map((s, idx) =>
            idx === 0
              ? {
                  ...s,
                  tema: temaActivo.titulo,
                  temaNumero: temaActivo.numero,
                  areaAlineada: p.area,
                  contenidoConceptual: contenidosTema.conceptual,
                  contenidoProcedimental: contenidosTema.procedimental,
                  contenidoActitudinal: contenidosTema.actitudinal,
                  indicadorAlineado: indicadoresTema[0] || '',
                  criterio: indicadoresTema[0] || s.criterio,
                }
              : s
          ),
        };
      });
      setAvisoDesglose(res.aviso || null);
    } finally {
      setOptimizandoTemas(false);
    }
  };

  const aplicarDistribucionBase = (index: number, duracion: 40 | 45) => {
    const ritmo = getDistribucionMinutosReal(plan.asignaturaId, duracion);
    actualizarSemana(index, {
      minutosInicio: ritmo.inicio,
      minutosDesarrollo: ritmo.desarrollo,
      minutosCierre: ritmo.cierre,
    });
  };

  const ajustarTodasLasSemanas = (duracion: 40 | 45) => {
    const ritmo = getDistribucionMinutosReal(plan.asignaturaId, duracion);
    const patch = {
      minutosInicio: ritmo.inicio,
      minutosDesarrollo: ritmo.desarrollo,
      minutosCierre: ritmo.cierre,
    };
    setPlan((prev) => ({
      ...prev,
      semanas: prev.semanas.map((s) => ({ ...s, ...patch })),
    }));
  };

  const agregarSemana = () => {
    const num = plan.semanas.length + 1;
    const ritmo = getDistribucionMinutosReal(plan.asignaturaId, plan.duracionSesionMin);
    const foco = extraerFocoSemanal(
      plan.area,
      plan.contenidos,
      plan.indicadores,
      num - 1,
      num
    );

    setPlan((prev) => ({
      ...prev,
      semanas: [
        ...prev.semanas,
        {
          id: `sem-${Date.now()}-${num}`,
          semana: num,
          fechaRango: '',
          sesionesSemana: prev.horasSemanales,
          minutosInicio: ritmo.inicio,
          minutosDesarrollo: ritmo.desarrollo,
          minutosCierre: ritmo.cierre,
          inicio: '',
          desarrollo: '',
          cierre: '',
          recursos: objetivoRef?.recursosSugeridos.join(', ') || '',
          evidencia: '',
          tipoEvidencia: 'Desempeño',
          criterio: foco.indicadorAlineado,
          instrumento: 'Lista de cotejo',
          ...foco,
        },
      ],
    }));
  };

  const semanasRealesGrado1Count =
    plan.grado === 1 ? getDuracionSugeridaGrado1(plan.objetivoId) : null;

  const generarSecuencia3Semanas = () => {
    if (plan.grado === 1) {
      const reales = construirSemanasRealesGrado1(
        plan.objetivoId,
        plan.horasSemanales,
        plan.asignaturaId,
        plan.duracionSesionMin
      );
      if (reales) {
        setPlan((prev) => ({
          ...prev,
          metodologia: 'Secuencia didáctica MEDUCA',
          semanas: alinearSemanasExistentes(
            reales,
            prev.area,
            prev.contenidos,
            prev.indicadores
          ),
        }));
        return;
      }
    }

    const rec = objetivoRef?.recursosSugeridos.join(', ') || 'Material concreto y láminas';
    const semanasSecuencia = generarSecuencia3SemanasAlineada({
      area: plan.area,
      contenidos: plan.contenidos,
      indicadores: plan.indicadores,
      horasSemanales: plan.horasSemanales,
      asignaturaId: plan.asignaturaId,
      duracionSesionMin: plan.duracionSesionMin,
      recursos: rec,
      grado: plan.grado,
      semanaSugerida: objetivoRef?.semanaSugerida,
      evaluacion: plan.evaluacion,
    });

    setPlan((prev) => ({
      ...prev,
      metodologia: 'Secuencia didáctica MEDUCA',
      semanas: semanasSecuencia,
    }));
  };

  const generarSecuenciaIndagacion4Fases = () => {
    const rec =
      objetivoRef?.recursosSugeridos.join(', ') ||
      'Material concreto de bajo costo y cuaderno de registro';
    const ruta =
      plan.rutaIndagacion || crearRutaIndagacionInicial(plan, objetivoRef);

    const semanasIndagacion = generarSecuenciaIndagacion4FasesAlineada({
      area: plan.area,
      contenidos: plan.contenidos,
      indicadores: plan.indicadores,
      horasSemanales: plan.horasSemanales,
      asignaturaId: plan.asignaturaId,
      duracionSesionMin: plan.duracionSesionMin,
      recursos: rec,
      grado: plan.grado,
      rutaIndagacion: ruta,
      semanaSugerida: objetivoRef?.semanaSugerida,
      evaluacion: plan.evaluacion,
    });

    setPlan((prev) => ({
      ...prev,
      metodologia: 'Indagación guiada (ECBI)',
      rutaIndagacion: ruta,
      semanas: semanasIndagacion,
    }));
  };

  const eliminarSemana = (index: number) => {
    if (plan.semanas.length <= 1) return;
    setPlan((prev) => ({
      ...prev,
      semanas: prev.semanas
        .filter((_, idx) => idx !== index)
        .map((s, idx) => ({ ...s, semana: idx + 1 })),
    }));
  };

  const cargarSugerenciaSemana = (index: number) => {
    if (!objetivoRef) return;
    const foco = extraerFocoSemanal(
      plan.area,
      plan.contenidos,
      plan.indicadores,
      index,
      plan.semanas.length
    );
    actualizarSemana(index, {
      inicio: objetivoRef.semanaSugerida.inicio,
      desarrollo: objetivoRef.semanaSugerida.desarrollo,
      cierre: objetivoRef.semanaSugerida.cierre,
      recursos: objetivoRef.recursosSugeridos.join(', '),
      evidencia: objetivoRef.semanaSugerida.evidencia,
      criterio: objetivoRef.semanaSugerida.criterio,
      instrumento: objetivoRef.semanaSugerida.instrumento,
      ...foco,
    });
  };

  const handleSave = async (): Promise<PlanificacionGuardada | null> => {
    setGuardando(true);
    try {
      const saved = await onGuardar(plan);
      setPlan(saved);
      setSavedSnapshot(JSON.stringify(saved));
      setConfirmarSalir(false);
      return saved;
    } finally {
      setGuardando(false);
    }
  };

  const handleIntentarVolver = () => {
    if (isDirty) {
      setConfirmarSalir(true);
    } else {
      onVolver();
    }
  };

  const hayDesajusteTiempo = plan.semanas.some(
    (s) =>
      (Number(s.minutosInicio) || 0) +
        (Number(s.minutosDesarrollo) || 0) +
        (Number(s.minutosCierre) || 0) !==
      plan.duracionSesionMin
  );

  const renderSecuenciaSection = () => (
    <section id="sec-secuencia" className="scroll-mt-24 space-y-4 border-t border-petrol/15 pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-petrol">
            {esTrimestral
              ? '6. Dosificación Macro por Semanas del Trimestre'
              : '2. Secuencia Didáctica Semanal (Inicio, Desarrollo y Cierre)'}
          </h2>
          <p className="text-xs text-petrol-subtle">
            Ritmo real aplicado: {getDescripcionRitmoSemanal(plan.asignaturaId, plan.horasSemanales, plan.duracionSesionMin)}.
          </p>
        </div>
        <div className="no-print flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-1 bg-aqua/45 border border-petrol/15 rounded-lg">
            {(['Secuencia didáctica MEDUCA', 'Indagación guiada (ECBI)'] as EnfoqueMetodologico[]).map(
              (modo) => {
                const active = (plan.metodologia || 'Secuencia didáctica MEDUCA') === modo;
                return (
                  <button
                    key={modo}
                    type="button"
                    onClick={() =>
                      setPlan((prev) => ({
                        ...prev,
                        metodologia: modo,
                        rutaIndagacion:
                          prev.rutaIndagacion ||
                          crearRutaIndagacionInicial(prev, objetivoRef),
                      }))
                    }
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-paper text-petrol shadow-xs border border-petrol/15'
                        : 'text-petrol/80 hover:text-petrol'
                    }`}
                  >
                    {modo}
                  </button>
                );
              }
            )}
          </div>
          <button
            type="button"
            onClick={generarSecuencia3Semanas}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-petrol border border-petrol/15 bg-aqua rounded-lg hover:bg-aqua-hover whitespace-nowrap shrink-0 transition-colors"
          >
            <CalendarRange className="w-3.5 h-3.5" />
            <span>
              {semanasRealesGrado1Count
                ? `Restaurar secuencia real (${semanasRealesGrado1Count} sem.)`
                : 'Generar secuencia (3 sem.)'}
            </span>
          </button>
          <button
            type="button"
            onClick={generarSecuenciaIndagacion4Fases}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-cream bg-petrol rounded-lg hover:bg-petrol-hover whitespace-nowrap shrink-0 transition-colors"
          >
            <Compass className="w-3.5 h-3.5 text-aqua" />
            <span>Generar por indagación (4 fases ECBI)</span>
          </button>
          <button
            type="button"
            onClick={agregarSemana}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-petrol border border-petrol/20 bg-paper rounded-lg hover:bg-aqua-soft whitespace-nowrap shrink-0 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Añadir semana</span>
          </button>
          {hayDesajusteTiempo && (
            <button
              type="button"
              onClick={() => ajustarTodasLasSemanas(plan.duracionSesionMin)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-amber-900 border border-amber-300 bg-amber-50 rounded-lg hover:bg-amber-100 whitespace-nowrap shrink-0 transition-colors"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Ajustar semanas a {plan.duracionSesionMin} min</span>
            </button>
          )}
        </div>
      </div>

      {plan.metodologia === 'Indagación guiada (ECBI)' && plan.rutaIndagacion && (
        <div className="bg-aqua/30 border border-petrol/15 rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-petrol">
                Ruta del Método de Indagación (Enfoque ECBI · MEDUCA / SENACYT)
              </h3>
              <p className="text-xs text-petrol-muted">
                El estudiante formula preguntas y predicciones, experimenta o busca evidencias y construye explicaciones fundamentadas.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setPlan((prev) => ({
                  ...prev,
                  rutaIndagacion: crearRutaIndagacionInicial(prev, objetivoRef),
                }))
              }
              className="no-print text-xs font-semibold text-petrol underline decoration-petrol/40 hover:decoration-petrol whitespace-nowrap shrink-0"
            >
              Sugerir preguntas según objetivo
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                1. Focalización · Pregunta investigable
              </label>
              <textarea
                rows={2}
                value={plan.rutaIndagacion.preguntaInvestigable}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    rutaIndagacion: {
                      ...(p.rutaIndagacion || crearRutaIndagacionInicial(p, objetivoRef)),
                      preguntaInvestigable: e.target.value,
                    },
                  }))
                }
                className="w-full px-3 py-2 text-xs border border-petrol/20 rounded-lg bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                2. Predicción / Hipótesis inicial del estudiante
              </label>
              <textarea
                rows={2}
                value={plan.rutaIndagacion.prediccionHipotesis}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    rutaIndagacion: {
                      ...(p.rutaIndagacion || crearRutaIndagacionInicial(p, objetivoRef)),
                      prediccionHipotesis: e.target.value,
                    },
                  }))
                }
                className="w-full px-3 py-2 text-xs border border-petrol/20 rounded-lg bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                3. Exploración y registro de evidencias
              </label>
              <textarea
                rows={2}
                value={plan.rutaIndagacion.exploracionEvidencias}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    rutaIndagacion: {
                      ...(p.rutaIndagacion || crearRutaIndagacionInicial(p, objetivoRef)),
                      exploracionEvidencias: e.target.value,
                    },
                  }))
                }
                className="w-full px-3 py-2 text-xs border border-petrol/20 rounded-lg bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                4. Reflexión, explicación con evidencias y transferencia
              </label>
              <textarea
                rows={2}
                value={plan.rutaIndagacion.conclusionesComunicacion}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    rutaIndagacion: {
                      ...(p.rutaIndagacion || crearRutaIndagacionInicial(p, objetivoRef)),
                      conclusionesComunicacion: e.target.value,
                    },
                  }))
                }
                className="w-full px-3 py-2 text-xs border border-petrol/20 rounded-lg bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              />
            </div>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {plan.semanas.map((sem, idx) => {
          const sumaMin =
            (Number(sem.minutosInicio) || 0) +
            (Number(sem.minutosDesarrollo) || 0) +
            (Number(sem.minutosCierre) || 0);
          const tiempoCuadra = sumaMin === plan.duracionSesionMin;

          return (
            <div
              key={sem.id}
              className="border border-petrol/15 rounded-xl p-5 space-y-4 bg-aqua/20"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-petrol/15 pb-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-sm font-bold text-petrol font-mono">
                    Semana {sem.semana}
                  </h3>
                  <input
                    type="text"
                    value={sem.fechaRango}
                    onChange={(e) =>
                      actualizarSemana(idx, { fechaRango: e.target.value })
                    }
                    placeholder="Ej. 9 al 13 de marzo"
                    className="px-2.5 py-1 text-xs border border-petrol/20 rounded-md bg-paper text-petrol w-48 focus:outline-none focus:ring-2 focus:ring-petrol"
                  />
                  {plan.metodologia === 'Indagación guiada (ECBI)' && (
                    <select
                      aria-label="Fase de indagación ECBI"
                      value={sem.faseIndagacion || FASES_INDAGACION_ECBI[Math.min(idx, 3)]}
                      onChange={(e) =>
                        actualizarSemana(idx, {
                          faseIndagacion: e.target.value as FaseIndagacion,
                        })
                      }
                      className="px-2.5 py-1 text-xs font-semibold border border-petrol/20 rounded-md bg-aqua text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                    >
                      {FASES_INDAGACION_ECBI.map((fase) => (
                        <option key={fase} value={fase}>
                          {fase}
                        </option>
                      ))}
                    </select>
                  )}
                </div>

                <div className="no-print flex items-center gap-2">
                  {esTrimestral && onDerivarSemanal && (
                    <button
                      type="button"
                      onClick={() => onDerivarSemanal(plan, idx)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-petrol bg-aqua border border-petrol/15 rounded-md hover:bg-aqua-hover transition-colors"
                    >
                      <CalendarDays className="w-3.5 h-3.5" />
                      <span>Pasar a Semanal</span>
                    </button>
                  )}
                  {objetivoRef && (
                    <button
                      type="button"
                      onClick={() => cargarSugerenciaSemana(idx)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-petrol bg-paper border border-petrol/20 rounded-md hover:bg-aqua-soft transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Cargar sugerencia</span>
                    </button>
                  )}
                  {plan.semanas.length > 1 && (
                    <button
                      type="button"
                      onClick={() => eliminarSemana(idx)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-700 bg-paper border border-petrol/15 rounded-md hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Quitar</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="bg-paper border border-petrol/15 rounded-lg p-3 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-petrol">
                    <Clock className="w-3.5 h-3.5 text-petrol" />
                    Tiempo semanal:
                  </span>
                  <label className="inline-flex items-center gap-1.5 text-petrol-muted">
                    <span>Sesiones:</span>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={sem.sesionesSemana}
                      onChange={(e) =>
                        actualizarSemana(idx, {
                          sesionesSemana: Math.max(1, Number(e.target.value) || 1),
                        })
                      }
                      className="w-14 px-2 py-1 border border-petrol/20 rounded font-mono tabular-nums bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                    />
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-petrol-muted">
                    <span>Inicio:</span>
                    <input
                      type="number"
                      min={3}
                      max={25}
                      value={sem.minutosInicio}
                      onChange={(e) =>
                        actualizarSemana(idx, {
                          minutosInicio: Number(e.target.value) || 0,
                        })
                      }
                      className="w-14 px-2 py-1 border border-petrol/20 rounded font-mono tabular-nums bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                    />
                    <span>min</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-petrol-muted">
                    <span>Desarrollo:</span>
                    <input
                      type="number"
                      min={10}
                      max={60}
                      value={sem.minutosDesarrollo}
                      onChange={(e) =>
                        actualizarSemana(idx, {
                          minutosDesarrollo: Number(e.target.value) || 0,
                        })
                      }
                      className="w-14 px-2 py-1 border border-petrol/20 rounded font-mono tabular-nums bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                    />
                    <span>min</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-petrol-muted">
                    <span>Cierre:</span>
                    <input
                      type="number"
                      min={3}
                      max={25}
                      value={sem.minutosCierre}
                      onChange={(e) =>
                        actualizarSemana(idx, {
                          minutosCierre: Number(e.target.value) || 0,
                        })
                      }
                      className="w-14 min-h-[36px] px-2 py-1 border border-petrol/15 rounded-lg font-mono tabular-nums bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                    />
                    <span>min</span>
                  </label>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <span
                    className={`font-mono tabular-nums font-semibold px-2 py-0.5 rounded ${
                      tiempoCuadra
                        ? 'bg-aqua-soft/60 text-petrol'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {sumaMin}/{plan.duracionSesionMin} min por sesión · {sem.sesionesSemana * sumaMin} min/sem
                  </span>
                  {!tiempoCuadra && (
                    <button
                      type="button"
                      onClick={() => aplicarDistribucionBase(idx, plan.duracionSesionMin)}
                      className="no-print text-petrol font-semibold underline decoration-petrol/40 hover:decoration-petrol"
                    >
                      Ajustar a {plan.duracionSesionMin} min
                    </button>
                  )}
                </div>
              </div>

              <div className="bg-paper border border-petrol/12 rounded-xl p-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-petrol-subtle">
                      Alineación con el Área y Contenidos (MEDUCA)
                    </span>
                    <span className="text-xs font-semibold text-petrol bg-aqua-soft/60 px-2 py-0.5 rounded truncate max-w-xs sm:max-w-md">
                      Área: {sem.areaAlineada || plan.area}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      actualizarSemana(
                        idx,
                        sincronizarSemanaConContenidos(
                          sem,
                          plan.area,
                          plan.contenidos,
                          plan.indicadores,
                          idx,
                          plan.semanas.length
                        )
                      )
                    }
                    className="no-print inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 text-xs font-semibold text-petrol bg-aqua-soft/75 hover:bg-aqua-hover rounded-lg active:scale-[0.98] transition-all shrink-0"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Sincronizar con área</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-semibold text-petrol-muted mb-1">
                      Contenido conceptual de la semana
                    </label>
                    <textarea
                      rows={2}
                      value={sem.contenidoConceptual ?? ''}
                      onChange={(e) =>
                        actualizarSemana(idx, { contenidoConceptual: e.target.value })
                      }
                      placeholder="Saber conceptual del área abordado esta semana..."
                      className="w-full px-2.5 py-1.5 text-xs border border-petrol/15 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-petrol-muted mb-1">
                      Contenido procedimental
                    </label>
                    <textarea
                      rows={2}
                      value={sem.contenidoProcedimental ?? ''}
                      onChange={(e) =>
                        actualizarSemana(idx, { contenidoProcedimental: e.target.value })
                      }
                      placeholder="Saber hacer o práctica guiada del área..."
                      className="w-full px-2.5 py-1.5 text-xs border border-petrol/15 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-petrol-muted mb-1">
                      Contenido actitudinal
                    </label>
                    <input
                      type="text"
                      value={sem.contenidoActitudinal ?? ''}
                      onChange={(e) =>
                        actualizarSemana(idx, { contenidoActitudinal: e.target.value })
                      }
                      placeholder="Valor o actitud del área..."
                      className="w-full min-h-[38px] px-2.5 py-1.5 text-xs border border-petrol/15 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-petrol-muted mb-1">
                      Indicador de logro de la semana
                    </label>
                    <input
                      type="text"
                      value={sem.indicadorAlineado ?? ''}
                      onChange={(e) =>
                        actualizarSemana(idx, { indicadorAlineado: e.target.value })
                      }
                      placeholder="Indicador verificable del área..."
                      className="w-full min-h-[38px] px-2.5 py-1.5 text-xs border border-petrol/15 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-petrol mb-1">
                    Inicio ({sem.minutosInicio} min · Motivación / Saberes previos)
                  </label>
                  <textarea
                    rows={3}
                    value={sem.inicio}
                    onChange={(e) =>
                      actualizarSemana(idx, { inicio: e.target.value })
                    }
                    placeholder="Dinámica, preguntas exploratorias o canción..."
                    className="w-full px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-petrol mb-1">
                    Desarrollo ({sem.minutosDesarrollo} min · Construcción / Práctica)
                  </label>
                  <textarea
                    rows={3}
                    value={sem.desarrollo}
                    onChange={(e) =>
                      actualizarSemana(idx, { desarrollo: e.target.value })
                    }
                    placeholder="Explicación guiada, manipulación concreta, práctica..."
                    className="w-full px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-petrol mb-1">
                    Cierre ({sem.minutosCierre} min · Síntesis / Comprobación)
                  </label>
                  <textarea
                    rows={3}
                    value={sem.cierre}
                    onChange={(e) =>
                      actualizarSemana(idx, { cierre: e.target.value })
                    }
                    placeholder="Puesta en común, metacognición o verificación..."
                    className="w-full px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-petrol mb-1">
                    Recursos didácticos
                  </label>
                  <input
                    type="text"
                    value={sem.recursos}
                    onChange={(e) =>
                      actualizarSemana(idx, { recursos: e.target.value })
                    }
                    className="w-full min-h-[40px] px-3 py-1.5 text-sm border border-petrol/15 rounded-xl bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-petrol mb-1">
                    Tipo evidencia (MEDUCA)
                  </label>
                  <select
                    value={sem.tipoEvidencia || 'Desempeño'}
                    onChange={(e) =>
                      actualizarSemana(idx, {
                        tipoEvidencia: e.target.value as
                          | 'Conocimiento'
                          | 'Desempeño'
                          | 'Producto',
                      })
                    }
                    className="w-full min-h-[40px] px-3 py-1.5 text-sm border border-petrol/15 rounded-xl bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                  >
                    <option value="Conocimiento">De conocimiento</option>
                    <option value="Desempeño">De desempeño</option>
                    <option value="Producto">De producto</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-petrol mb-1">
                    Evidencia de aprendizaje
                  </label>
                  <input
                    type="text"
                    value={sem.evidencia}
                    onChange={(e) =>
                      actualizarSemana(idx, { evidencia: e.target.value })
                    }
                    placeholder="Producto o actuación"
                    className="w-full min-h-[40px] px-3 py-1.5 text-sm border border-petrol/15 rounded-xl bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-petrol mb-1">
                    Criterio de evaluación
                  </label>
                  <input
                    type="text"
                    value={sem.criterio}
                    onChange={(e) =>
                      actualizarSemana(idx, { criterio: e.target.value })
                    }
                    placeholder="Criterio observable"
                    className="w-full min-h-[40px] px-3 py-1.5 text-sm border border-petrol/15 rounded-xl bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-petrol mb-1">
                    Instrumento
                  </label>
                  <select
                    value={sem.instrumento}
                    onChange={(e) =>
                      actualizarSemana(idx, { instrumento: e.target.value })
                    }
                    className="w-full min-h-[40px] px-3 py-1.5 text-sm border border-petrol/15 rounded-xl bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                  >
                    {INSTRUMENTOS_EVALUACION.map((inst) => (
                      <option key={inst} value={inst}>
                        {inst}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="space-y-6">
      {/* Barra superior del editor */}
      <div className="no-print space-y-3 border-b border-petrol/12 pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <button
              type="button"
              onClick={handleIntentarVolver}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-petrol-muted hover:text-petrol"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                {labelVolver ||
                  (esTrimestral ? 'Volver a Planning Trimestral' : 'Volver a Planning Semanal')}
              </span>
            </button>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-aqua text-petrol text-xs font-semibold">
                {esTrimestral ? (
                  <CalendarRange className="w-3.5 h-3.5" />
                ) : (
                  <CalendarDays className="w-3.5 h-3.5" />
                )}
                <span>
                  {esTrimestral
                    ? 'Planning Trimestral'
                    : `Planning Semanal · Semana ${plan.numeroSemanaTrimestre || 1}`}
                </span>
              </span>
              {esSemanal && plan.planTrimestralId && (
                <span className="text-xs text-petrol-subtle">
                  · Vinculado al plan trimestral
                </span>
              )}
            </div>
            <h1 className="text-xl font-bold text-petrol">
              {plan.asignaturaNombre} · {plan.trimestre}.º Trimestre · {plan.grado}.º Grado
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-xs text-petrol-subtle font-mono tabular-nums">
              <span>
                {plan.codigo} · {plan.area} · {plan.horasSemanales} h/sem ({plan.duracionSesionMin} min/sesión)
              </span>
              {isDirty && (
                <span className="inline-flex items-center gap-1 text-amber-800 bg-amber-100 px-2 py-0.5 rounded font-sans font-semibold">
                  <AlertCircle className="w-3.5 h-3.5" />
                  Cambios sin guardar
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setPlan((p) => ({
                  ...p,
                  estado: p.estado === 'Borrador' ? 'Lista para entrega' : 'Borrador',
                }))
              }
              className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-semibold rounded-xl border whitespace-nowrap shrink-0 active:scale-[0.98] transition-all ${
                plan.estado === 'Lista para entrega'
                  ? 'border-petrol/20 bg-aqua text-petrol hover:bg-aqua-hover'
                  : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{plan.estado}</span>
            </button>
            {esTrimestral && onDerivarSemanal && (
              <button
                type="button"
                onClick={() => onDerivarSemanal(plan, 0)}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-semibold text-petrol bg-aqua border border-petrol/15 rounded-xl hover:bg-aqua-hover whitespace-nowrap shrink-0 active:scale-[0.98] transition-all"
              >
                <CalendarDays className="w-3.5 h-3.5" />
                <span>Derivar a Semanal</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onCrearInstrumento(plan)}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-medium text-petrol bg-paper border border-petrol/20 rounded-xl hover:bg-aqua-soft whitespace-nowrap shrink-0 active:scale-[0.98] transition-all"
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>Crear rúbrica</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-medium text-petrol bg-paper border border-petrol/20 rounded-xl hover:bg-aqua-soft whitespace-nowrap shrink-0 active:scale-[0.98] transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir</span>
            </button>
            <button
              type="button"
              onClick={() => onExportarPDF(plan)}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-medium text-petrol bg-paper border border-petrol/20 rounded-xl hover:bg-aqua-soft whitespace-nowrap shrink-0 active:scale-[0.98] transition-all"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Exportar PDF</span>
            </button>
            {onExportarDOCX && (
              <button
                type="button"
                onClick={() => onExportarDOCX(plan)}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-medium text-petrol bg-paper border border-petrol/20 rounded-xl hover:bg-aqua-soft whitespace-nowrap shrink-0 active:scale-[0.98] transition-all"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Word (.docx)</span>
              </button>
            )}
            <button
              type="button"
              disabled={guardando}
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-2 text-xs font-semibold text-cream bg-petrol rounded-xl hover:bg-petrol-hover disabled:opacity-60 whitespace-nowrap shrink-0 active:scale-[0.98] transition-all"
            >
              <Save className="w-3.5 h-3.5 text-aqua" />
              <span>{guardando ? 'Guardando...' : 'Guardar planificación'}</span>
            </button>
          </div>
        </div>

        {confirmarSalir && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium text-amber-900">
              Tienes cambios sin guardar en esta planificación. ¿Qué deseas hacer?
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={async () => {
                  await handleSave();
                  onVolver();
                }}
                className="min-h-[38px] px-3 py-1.5 text-xs font-semibold text-cream bg-petrol rounded-xl hover:bg-petrol-hover active:scale-[0.98] transition-all"
              >
                Guardar y salir
              </button>
              <button
                type="button"
                onClick={onVolver}
                className="min-h-[38px] px-3 py-1.5 text-xs font-medium text-amber-900 border border-amber-300 bg-paper rounded-xl hover:bg-amber-100 active:scale-[0.98] transition-all"
              >
                Salir sin guardar
              </button>
              <button
                type="button"
                onClick={() => setConfirmarSalir(false)}
                className="px-3 py-1.5 text-xs font-semibold text-petrol hover:underline"
              >
                Seguir editando
              </button>
            </div>
          </div>
        )}

        {/* Índice de navegación rápida entre las 7 secciones */}
        <nav
          aria-label="Secciones de la planificación"
          className="flex flex-nowrap overflow-x-auto no-scrollbar items-center gap-1.5 pt-1 pb-1"
        >
          {seccionesNav.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => irASeccion(sec.id)}
              className="min-h-[34px] px-3 py-1 text-xs font-semibold text-petrol bg-paper border border-petrol/12 rounded-lg hover:bg-aqua active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
            >
              {sec.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Resumen de Manejo del Tiempo MEDUCA */}
      <div className="bg-paper border border-petrol/12 rounded-2xl shadow-xs grid grid-cols-1 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-petrol/12 overflow-hidden">
        <div className="p-4">
          <div className="text-xs font-medium text-petrol-subtle">
            {esTrimestral ? 'Duración dosificada' : 'Ubicación en el trimestre'}
          </div>
          <div className="mt-1 text-lg font-bold text-petrol font-mono tabular-nums">
            {esTrimestral
              ? `${plan.semanas.length} semana(s)`
              : `Semana ${plan.numeroSemanaTrimestre || 1} de ${semanasTrimestre}`}
          </div>
          <div className="text-xs text-petrol-subtle font-mono tabular-nums">
            {esTrimestral
              ? `${porcentajeTrimestre}% de ${semanasTrimestre} sem. del trimestre`
              : `${plan.semanas.length} bloque(s) semanal(es) detallado(s)`}
          </div>
        </div>
        <div className="p-4 bg-aqua-soft/50">
          <div className="text-xs font-medium text-petrol-muted">
            {esTrimestral ? 'Total de horas clase' : 'Sesiones de la semana'}
          </div>
          <div className="mt-1 text-lg font-bold text-petrol font-mono tabular-nums">
            {totalSesionesPlan} sesiones
          </div>
          <div className="text-xs text-petrol-muted font-mono tabular-nums">
            {(totalMinutosPlan / 60).toFixed(1)} horas reales ({totalMinutosPlan} min)
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs font-medium text-petrol-subtle">
            Carga semanal oficial
          </div>
          <div className="mt-1 text-lg font-bold text-petrol font-mono tabular-nums">
            {plan.horasSemanales} h/sem
          </div>
          <div className="text-xs text-petrol-subtle font-mono tabular-nums">
            {plan.horasSemanales * plan.duracionSesionMin} min semanales
          </div>
        </div>
        <div className="p-4 bg-aqua-soft/50">
          <div className="text-xs font-medium text-petrol-muted">
            Regla de sesión ({plan.duracionSesionMin} min)
          </div>
          <div className="mt-1 text-sm font-semibold text-petrol font-mono tabular-nums">
            {getDistribucionMinutosReal(plan.asignaturaId, plan.duracionSesionMin).etiqueta}
          </div>
          <div className="text-xs text-petrol-muted">
            Jornada {plan.perfilSnapshot.jornada || 'Matutina'}
          </div>
        </div>
      </div>

      {/* Hoja de planificación oficial */}
      <div className="bg-paper border border-petrol/12 rounded-2xl shadow-xs p-5 sm:p-6 space-y-8">
        {/* 1. Encabezado Institucional */}
        <section id="sec-generales" className="scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-petrol/12 pb-3">
            <div>
              <h2 className="text-base font-bold text-petrol">
                {esTrimestral
                  ? '1. Datos Generales del Trimestre y Correlación MEDUCA'
                  : '1. Datos de la Semana, Horario y Correlación MEDUCA'}
              </h2>
              <p className="text-xs text-petrol-subtle">
                {plan.perfilSnapshot.centroEducativo} · Regional {plan.perfilSnapshot.direccionRegional} · SIACE {plan.perfilSnapshot.codigoSiace} · Docente: {plan.perfilSnapshot.docente}
              </p>
            </div>
            <button
              type="button"
              onClick={onIrACentro}
              className="no-print text-xs font-semibold text-petrol underline decoration-petrol/40 hover:decoration-petrol whitespace-nowrap shrink-0"
            >
              Editar datos del centro
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {esSemanal ? (
              <div>
                <label className="block text-xs font-semibold text-petrol mb-1">
                  Semana del trimestre
                </label>
                <input
                  type="number"
                  min={1}
                  max={semanasTrimestre}
                  value={numSemanaActiva}
                  onChange={(e) =>
                    handleCambiarSemanaSemanal(Number(e.target.value) || 1)
                  }
                  className="w-full min-h-[40px] px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-petrol"
                />
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-petrol mb-1">
                  Documento oficial
                </label>
                <div className="w-full min-h-[40px] flex items-center px-3 py-2 text-sm border border-petrol/12 rounded-xl bg-aqua-soft/60 text-petrol font-semibold">
                  Planning Trimestral
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                Hora clase (min)
              </label>
              <select
                value={plan.duracionSesionMin}
                onChange={(e) => {
                  const nuevaDur = Number(e.target.value) as 40 | 45;
                  const viejoRitmo = getDistribucionMinutosReal(plan.asignaturaId, plan.duracionSesionMin);
                  const nuevoRitmo = getDistribucionMinutosReal(plan.asignaturaId, nuevaDur);
                  setPlan((p) => ({
                    ...p,
                    duracionSesionMin: nuevaDur,
                    semanas: p.semanas.map((s) =>
                      s.minutosInicio === viejoRitmo.inicio &&
                      s.minutosDesarrollo === viejoRitmo.desarrollo &&
                      s.minutosCierre === viejoRitmo.cierre
                        ? {
                            ...s,
                            minutosInicio: nuevoRitmo.inicio,
                            minutosDesarrollo: nuevoRitmo.desarrollo,
                            minutosCierre: nuevoRitmo.cierre,
                          }
                        : s
                    ),
                  }));
                }}
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-petrol"
              >
                <option value={45}>45 minutos</option>
                <option value={40}>40 minutos</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                Fecha de inicio
              </label>
              <input
                type="date"
                value={plan.fechaInicio}
                onChange={(e) => setPlan((p) => ({ ...p, fechaInicio: e.target.value }))}
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol font-mono focus:outline-none focus:ring-2 focus:ring-petrol"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                Fecha de cierre
              </label>
              <input
                type="date"
                value={plan.fechaFin}
                onChange={(e) => setPlan((p) => ({ ...p, fechaFin: e.target.value }))}
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol font-mono focus:outline-none focus:ring-2 focus:ring-petrol"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                Estado de entrega
              </label>
              <select
                value={plan.estado}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    estado: e.target.value as 'Borrador' | 'Lista para entrega',
                  }))
                }
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              >
                <option value="Borrador">Borrador</option>
                <option value="Lista para entrega">Lista para entrega</option>
              </select>
            </div>
          </div>

          {(() => {
            const esAnio2026 = anioLectivoPlan.includes('2026');
            const cal = CALENDARIO_ESCOLAR_2026[plan.trimestre];
            const aplicarFechasCalendario = () => {
              const fechas = esAnio2026
                ? esSemanal
                  ? getFechasSemana2026(plan.trimestre, numSemanaActiva)
                  : { fechaInicio: cal.fechaInicio, fechaFin: cal.fechaFin }
                : esSemanal
                  ? calcularFechasSemanaDinamica(
                      anioLectivoPlan,
                      plan.trimestre,
                      numSemanaActiva,
                      semanasTrimestre
                    )
                  : {
                      fechaInicio: calcularFechasSemanaDinamica(
                        anioLectivoPlan,
                        plan.trimestre,
                        1,
                        semanasTrimestre
                      ).fechaInicio,
                      fechaFin: calcularFechasSemanaDinamica(
                        anioLectivoPlan,
                        plan.trimestre,
                        semanasTrimestre,
                        semanasTrimestre
                      ).fechaFin,
                    };
              setPlan((p) => ({
                ...p,
                fechaInicio: fechas.fechaInicio,
                fechaFin: fechas.fechaFin,
                semanas: esSemanal
                  ? p.semanas.map((s, idx) =>
                      idx === 0
                        ? {
                            ...s,
                            fechaRango: `${fechas.fechaInicio} – ${fechas.fechaFin}`,
                          }
                        : s
                    )
                  : p.semanas,
              }));
            };
            return (
              <div className="bg-aqua-soft/60 border border-petrol/12 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-petrol">
                <div>
                  {esAnio2026 ? (
                    <>
                      <span className="font-semibold text-petrol">
                        Calendario Escolar 2026 (Decreto Ejecutivo N.° 49):
                      </span>{' '}
                      {cal.nombre} · {cal.etiquetaFechas} ({cal.semanas} sem. · {cal.receso}).
                    </>
                  ) : (
                    <>
                      <span className="font-semibold text-petrol">
                        Calendario Lectivo {anioLectivoPlan}:
                      </span>{' '}
                      Trimestre {plan.trimestre} ({semanasTrimestre} sem. configuradas).
                    </>
                  )}
                </div>
                <button
                  type="button"
                  onClick={aplicarFechasCalendario}
                  className="no-print font-semibold text-petrol underline decoration-petrol/40 hover:decoration-petrol whitespace-nowrap shrink-0"
                >
                  {esSemanal
                    ? `Aplicar Semana ${numSemanaActiva} (${anioLectivoPlan})`
                    : `Aplicar fechas (${anioLectivoPlan})`}
                </button>
              </div>
            );
          })()}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                Correlación con otras asignaturas (Interdisciplinariedad MEDUCA)
              </label>
              <input
                type="text"
                value={plan.correlacionAsignaturas}
                onChange={(e) =>
                  setPlan((p) => ({ ...p, correlacionAsignaturas: e.target.value }))
                }
                placeholder="Ej. Español (vocabulario oral), Expresiones Artísticas (dibujo), Religión (valores)..."
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                Bibliografía / Fuentes de referencia
              </label>
              <input
                type="text"
                value={plan.bibliografia}
                onChange={(e) =>
                  setPlan((p) => ({ ...p, bibliografia: e.target.value }))
                }
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              />
            </div>
          </div>
        </section>

        {esSemanal && (
          <WeeklyThemeView
            area={plan.area}
            asignaturaNombre={plan.asignaturaNombre}
            grado={`${plan.grado}° Grado`}
            gradoNumero={plan.grado}
            trimestre={plan.trimestre}
            anioLectivo={anioLectivoPlan}
            numeroSemana={numSemanaActiva}
            totalSemanas={semanasTrimestre}
            fechaRango={
              plan.semanas[0]?.fechaRango || `${plan.fechaInicio} – ${plan.fechaFin}`
            }
            temaActual={temaActivoActual}
            temasDesglosados={temasPlan}
            semanaActual={plan.semanas[0]}
            requiereSugerenciaIA={requiereSugerenciaIA}
            optimizandoIA={optimizandoTemas}
            avisoIA={avisoDesglose}
            onCambiarSemana={handleCambiarSemanaSemanal}
            onActualizarTema={handleActualizarTemaSemanal}
            onOptimizarConIA={handleOptimizarDesgloseIA}
          />
        )}

        {esSemanal && renderSecuenciaSection()}

        {/* Objetivo, DFA, Competencias y Ejes Transversales */}
        <section id="sec-objetivo" className="scroll-mt-24 space-y-4 border-t border-petrol/12 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-petrol">
              {esTrimestral
                ? '2. Objetivo de Aprendizaje, DFA, Competencias y Ejes Transversales'
                : '3. Propósito Semanal, Referencia DFA y Competencias'}
            </h2>
            {esSemanal && (
              <button
                type="button"
                onClick={() => setMostrarReferenciaTrimestral((v) => !v)}
                className="no-print inline-flex items-center gap-1 text-xs font-semibold text-petrol underline decoration-petrol/40 hover:decoration-petrol"
              >
                {mostrarReferenciaTrimestral ? (
                  <>
                    <ChevronUp className="w-3.5 h-3.5" />
                    <span>Ocultar DFA, Competencias y Matriz</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" />
                    <span>Ver DFA, Competencias y Ejes ({plan.dfa.length})</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-petrol mb-1">
              {esSemanal
                ? 'Objetivo específico del tema de la semana'
                : 'Objetivo de aprendizaje (Programa Oficial)'}
            </label>
            <textarea
              rows={2}
              value={plan.objetivo}
              onChange={(e) => {
                const nuevoObjetivo = e.target.value;
                setPlan((p) => ({
                  ...p,
                  objetivo: nuevoObjetivo,
                  temasDesglosados: esSemanal && p.temasDesglosados
                    ? p.temasDesglosados.map((t) =>
                        t.numero === (p.temaNumero || temaActivoActual.numero)
                          ? { ...t, objetivoEspecifico: nuevoObjetivo }
                          : t
                      )
                    : p.temasDesglosados,
                }));
              }}
              className="w-full px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
            />
          </div>

          {(esTrimestral || mostrarReferenciaTrimestral) && (
            <>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-petrol">
                    Derechos Fundamentales de Aprendizaje (DFA)
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setPlan((p) => ({ ...p, dfa: [...p.dfa, ''] }))
                    }
                    className="no-print text-xs font-semibold text-petrol underline decoration-petrol/40 hover:decoration-petrol inline-flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Añadir DFA
                  </button>
                </div>
                <div className="space-y-2">
                  {plan.dfa.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <input
                        type="text"
                        value={item}
                        onChange={(e) =>
                          setPlan((p) => ({
                            ...p,
                            dfa: p.dfa.map((d, i) => (i === idx ? e.target.value : d)),
                          }))
                        }
                        className="flex-1 min-h-[40px] px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                      />
                      {plan.dfa.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setPlan((p) => ({
                              ...p,
                              dfa: p.dfa.filter((_, i) => i !== idx),
                            }))
                          }
                          aria-label="Eliminar DFA"
                          className="no-print h-10 w-10 flex items-center justify-center rounded-xl text-petrol-subtle hover:text-red-700 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div>
                  <div className="text-xs font-semibold text-petrol mb-2">
                    Competencias Básicas (EBG)
                  </div>
                  <div className="space-y-1.5">
                    {COMPETENCIAS_BASICAS.map((comp) => (
                      <label
                        key={comp}
                        className="flex items-center gap-2 text-sm text-petrol-muted cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={plan.competencias.includes(comp)}
                          onChange={() =>
                            setPlan((p) => ({
                              ...p,
                              competencias: toggleItem(p.competencias, comp),
                            }))
                          }
                          className="rounded border-petrol/30 accent-petrol focus:ring-petrol"
                        />
                        <span>{comp}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold text-petrol mb-2">
                    Ejes Transversales MEDUCA
                  </div>
                  <div className="space-y-1.5">
                    {EJES_TRANSVERSALES.map((eje) => (
                      <label
                        key={eje}
                        className="flex items-center gap-2 text-sm text-petrol-muted cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={plan.ejesTransversales.includes(eje)}
                          onChange={() =>
                            setPlan((p) => ({
                              ...p,
                              ejesTransversales: toggleItem(p.ejesTransversales, eje),
                            }))
                          }
                          className="rounded border-petrol/30 accent-petrol focus:ring-petrol"
                        />
                        <span>{eje}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </section>

        {/* Tres Saberes (solo vista trimestral; el plan semanal muestra únicamente el tema de la semana) */}
        {esTrimestral && (
          <section id="sec-saberes" className="scroll-mt-24 space-y-4 border-t border-petrol/12 pt-6">
            <h2 className="text-base font-bold text-petrol">
              3. Contenidos Programáticos (Los Tres Saberes)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-petrol mb-1">
                  Conceptual (Saber)
                </label>
                <textarea
                  rows={4}
                  value={plan.contenidos.conceptual}
                  onChange={(e) =>
                    setPlan((p) => ({
                      ...p,
                      contenidos: { ...p.contenidos, conceptual: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-petrol mb-1">
                  Procedimental (Saber Hacer)
                </label>
                <textarea
                  rows={4}
                  value={plan.contenidos.procedimental}
                  onChange={(e) =>
                    setPlan((p) => ({
                      ...p,
                      contenidos: { ...p.contenidos, procedimental: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-petrol mb-1">
                  Actitudinal (Saber Ser / Convivir)
                </label>
                <textarea
                  rows={4}
                  value={plan.contenidos.actitudinal}
                  onChange={(e) =>
                    setPlan((p) => ({
                      ...p,
                      contenidos: { ...p.contenidos, actitudinal: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                />
              </div>
            </div>
          </section>
        )}

        {/* Indicadores y Evaluación */}
        <section id="sec-evaluacion" className="scroll-mt-24 space-y-4 border-t border-petrol/12 pt-6">
          <h2 className="text-base font-bold text-petrol">
            {esTrimestral
              ? '4. Indicadores de Logro y Evaluación (Diagnóstica, Formativa y Sumativa)'
              : '4. Evaluación Semanal'}
          </h2>

          {esTrimestral && (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-petrol">
                  Indicadores de Logro Observables
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setPlan((p) => ({ ...p, indicadores: [...p.indicadores, ''] }))
                  }
                  className="no-print text-xs font-semibold text-petrol underline decoration-petrol/40 hover:decoration-petrol inline-flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Añadir indicador
                </button>
              </div>
              <div className="space-y-2">
                {plan.indicadores.map((ind, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-xs font-mono text-petrol-subtle w-5">
                      {idx + 1}.
                    </span>
                    <input
                      type="text"
                      value={ind}
                      onChange={(e) =>
                        setPlan((p) => ({
                          ...p,
                          indicadores: p.indicadores.map((item, i) =>
                            i === idx ? e.target.value : item
                          ),
                        }))
                      }
                      className="flex-1 min-h-[40px] px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                    />
                    {plan.indicadores.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setPlan((p) => ({
                            ...p,
                            indicadores: p.indicadores.filter((_, i) => i !== idx),
                          }))
                        }
                        aria-label="Eliminar indicador"
                        className="no-print h-10 w-10 flex items-center justify-center rounded-xl text-petrol-subtle hover:text-red-700 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                Evaluación Diagnóstica (Inicio / Saberes previos)
              </label>
              <textarea
                rows={2}
                value={plan.evaluacion.diagnostica}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    evaluacion: { ...p.evaluacion, diagnostica: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              />
              {objetivoRef && objetivoRef.evaluacion.diagnostica.length > 1 && (
                <div className="mt-1 flex flex-wrap gap-2">
                  {objetivoRef.evaluacion.diagnostica.map((sug, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() =>
                        setPlan((p) => ({
                          ...p,
                          evaluacion: { ...p.evaluacion, diagnostica: sug },
                        }))
                      }
                      className="no-print text-xs font-semibold text-petrol underline decoration-petrol/40 hover:decoration-petrol text-left"
                    >
                      Usar sugerencia {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                Evaluación Formativa (Durante el proceso)
              </label>
              <textarea
                rows={2}
                value={plan.evaluacion.formativa}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    evaluacion: { ...p.evaluacion, formativa: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              />
              {objetivoRef && objetivoRef.evaluacion.formativa.length > 1 && (
                <div className="mt-1 flex flex-wrap gap-2">
                  {objetivoRef.evaluacion.formativa.map((sug, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() =>
                        setPlan((p) => ({
                          ...p,
                          evaluacion: { ...p.evaluacion, formativa: sug },
                        }))
                      }
                      className="no-print text-xs font-semibold text-petrol underline decoration-petrol/40 hover:decoration-petrol text-left"
                    >
                      Usar sugerencia {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                Evaluación Sumativa (Comprobación final)
              </label>
              <textarea
                rows={2}
                value={plan.evaluacion.sumativa}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    evaluacion: { ...p.evaluacion, sumativa: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                Instrumento de Evaluación Sumativa
              </label>
              <select
                value={plan.evaluacion.instrumentoSumativo}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    evaluacion: {
                      ...p.evaluacion,
                      instrumentoSumativo: e.target.value,
                    },
                  }))
                }
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              >
                {INSTRUMENTOS_EVALUACION.map((inst) => (
                  <option key={inst} value={inst}>
                    {inst}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Adecuaciones Curriculares NEE (Decreto N.º 1) */}
        <section id="sec-nee" className="scroll-mt-24 space-y-4 border-t border-petrol/12 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-petrol">
                5. Adecuaciones Curriculares e Inclusión (Decreto Ejecutivo N.º 1 de 2000)
              </h2>
              <p className="text-xs text-petrol-subtle">
                Registro obligatorio cuando el grupo cuenta con estudiantes con Necesidades Educativas Especiales (NEE).
              </p>
            </div>
            <label className="inline-flex items-center gap-2 text-sm font-medium text-petrol cursor-pointer">
              <input
                type="checkbox"
                checked={plan.adecuacionNEE.aplica}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    adecuacionNEE: { ...p.adecuacionNEE, aplica: e.target.checked },
                  }))
                }
                className="rounded border-petrol/30 accent-petrol focus:ring-petrol"
              />
              <span>Requiere adecuación para este grupo</span>
            </label>
          </div>

          {plan.adecuacionNEE.aplica && (
            <div className="space-y-3 bg-aqua-soft/55 border border-petrol/12 rounded-xl p-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-petrol mb-1">
                    Tipo de adecuación
                  </label>
                  <select
                    value={plan.adecuacionNEE.tipo}
                    onChange={(e) =>
                      setPlan((p) => ({
                        ...p,
                        adecuacionNEE: {
                          ...p.adecuacionNEE,
                          tipo: e.target.value as 'Acceso' | 'No significativa' | 'Significativa',
                        },
                      }))
                    }
                    className="w-full min-h-[40px] px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                  >
                    <option value="Acceso">De Acceso</option>
                    <option value="No significativa">No significativa</option>
                    <option value="Significativa">Significativa (PIAR)</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <div className="text-xs font-semibold text-petrol mb-1">
                    Plantillas rápidas MEDUCA / SAE
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {PLANTILLAS_NEE.map((tpl) => (
                      <button
                        key={tpl.label}
                        type="button"
                        onClick={() =>
                          setPlan((p) => ({
                            ...p,
                            adecuacionNEE: {
                              aplica: true,
                              tipo: tpl.tipo,
                              descripcion: tpl.texto,
                            },
                          }))
                        }
                        className="min-h-[34px] px-2.5 py-1.5 text-xs font-semibold text-petrol bg-paper border border-petrol/15 rounded-lg hover:bg-aqua active:scale-[0.98] transition-all"
                      >
                        {tpl.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-petrol mb-1">
                  Estrategia y apoyos específicos aplicados
                </label>
                <textarea
                  rows={2}
                  value={plan.adecuacionNEE.descripcion}
                  onChange={(e) =>
                    setPlan((p) => ({
                      ...p,
                      adecuacionNEE: {
                        ...p.adecuacionNEE,
                        descripcion: e.target.value,
                      },
                    }))
                  }
                  placeholder="Describe los ajustes metodológicos, materiales concretos o de tiempo..."
                  className="w-full px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                />
              </div>
            </div>
          )}
        </section>

        {esTrimestral && renderSecuenciaSection()}

        {/* 7. Observaciones y firmas */}
        <section id="sec-firmas" className="scroll-mt-24 space-y-4 border-t border-petrol/12 pt-6">
          <h2 className="text-base font-bold text-petrol">
            {esTrimestral ? '7.' : '6.'} Observaciones del Docente y Validación Institucional
          </h2>
          <textarea
            rows={2}
            value={plan.observacionesDocente}
            onChange={(e) =>
              setPlan((p) => ({ ...p, observacionesDocente: e.target.value }))
            }
            placeholder="Anotaciones de seguimiento, actividades extracurriculares, feriados o ajustes posteriores..."
            className="w-full px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 text-center text-xs text-petrol-muted">
            <div className="border-t border-petrol/35 pt-2">
              <div className="font-semibold text-petrol">Firma del Docente</div>
              <div>{plan.perfilSnapshot.docente}</div>
            </div>
            <div className="border-t border-petrol/35 pt-2">
              <div className="font-semibold text-petrol">Vo. Bo. Dirección</div>
              <div>{plan.perfilSnapshot.director}</div>
            </div>
            <div className="border-t border-petrol/35 pt-2">
              <div className="font-semibold text-petrol">Coordinación / Supervisión</div>
              <div>{plan.perfilSnapshot.coordinadorSupervisor}</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
