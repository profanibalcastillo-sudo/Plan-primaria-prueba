import { useState } from 'react';
import {
  Compass,
  ArrowLeft,
  ClipboardList,
  Clock,
  FileDown,
  Layers,
  Plus,
  Printer,
  Save,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  BIBLIOGRAFIA_MEDUCA_DEFAULT,
  COMPETENCIAS_BASICAS,
  EJES_TRANSVERSALES,
  FASES_ANDAMIAJE,
  FASES_INDAGACION_ECBI,
  INSTRUMENTOS_EVALUACION,
  PLANTILLAS_NEE,
} from '../data/catalogs';
import { CURRICULUM_PRIMARIA_MEDUCA } from '../data/curriculum';
import {
  AndamiajePedagogico,
  EnfoqueMetodologico,
  FaseIndagacion,
  NivelAndamiaje,
  ObjetivoCurricular,
  PlanificacionGuardada,
  RutaIndagacion,
  SemanaPlan,
} from '../types/meduca';

interface PlanEditorProps {
  planInicial: PlanificacionGuardada;
  onGuardar: (plan: PlanificacionGuardada) => Promise<PlanificacionGuardada>;
  onExportarPDF: (plan: PlanificacionGuardada) => void;
  onVolver: () => void;
  onIrACentro: () => void;
  onCrearInstrumento: (plan: PlanificacionGuardada) => void;
}

const DEFAULT_ANDAMIAJE: AndamiajePedagogico = {
  prerrequisitos: '',
  nivel1Modelado: '',
  nivel2PracticaGuiada: '',
  nivel3PracticaIndependiente: '',
  diferenciacionApoyo: '',
  diferenciacionReto: '',
};

function crearRutaIndagacionInicial(
  plan: PlanificacionGuardada,
  objetivoRef?: ObjetivoCurricular
): RutaIndagacion {
  const temaCorto = plan.contenidos.conceptual.split(';')[0]?.trim() || plan.area;
  const accionProc =
    plan.contenidos.procedimental.split('.')[0]?.trim() ||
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
  onVolver,
  onIrACentro,
  onCrearInstrumento,
}: PlanEditorProps) {
  const objetivoRefInicial = CURRICULUM_PRIMARIA_MEDUCA.find(
    (o) => o.id === planInicial.objetivoId
  );
  const [plan, setPlan] = useState<PlanificacionGuardada>(() => ({
    ...planInicial,
    duracionSesionMin: planInicial.duracionSesionMin || planInicial.perfilSnapshot.duracionHoraClase || 45,
    correlacionAsignaturas: planInicial.correlacionAsignaturas ?? '',
    bibliografia: planInicial.bibliografia ?? BIBLIOGRAFIA_MEDUCA_DEFAULT,
    andamiaje: planInicial.andamiaje || { ...DEFAULT_ANDAMIAJE },
    metodologia: planInicial.metodologia || 'Andamiaje progresivo',
    rutaIndagacion:
      planInicial.rutaIndagacion ||
      crearRutaIndagacionInicial(planInicial, objetivoRefInicial),
    semanas: planInicial.semanas.map((s) => ({
      ...s,
      sesionesSemana: s.sesionesSemana || planInicial.horasSemanales || 2,
      minutosInicio: s.minutosInicio ?? 10,
      minutosDesarrollo: s.minutosDesarrollo ?? 25,
      minutosCierre: s.minutosCierre ?? 10,
      tipoEvidencia: s.tipoEvidencia || 'Desempeño',
    })),
  }));
  const [guardando, setGuardando] = useState(false);

  const objetivoRef = objetivoRefInicial;
  const semanasTrimestre = plan.perfilSnapshot.semanasTrimestre || 13;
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

  const aplicarDistribucionBase = (index: number, duracion: 40 | 45) => {
    if (duracion === 40) {
      actualizarSemana(index, {
        minutosInicio: 8,
        minutosDesarrollo: 24,
        minutosCierre: 8,
      });
    } else {
      actualizarSemana(index, {
        minutosInicio: 10,
        minutosDesarrollo: 25,
        minutosCierre: 10,
      });
    }
  };

  const agregarSemana = () => {
    const num = plan.semanas.length + 1;
    const faseSugerida: NivelAndamiaje =
      num === 1
        ? 'Modelado explícito (Yo hago)'
        : num === 2
          ? 'Práctica guiada (Hacemos juntos)'
          : 'Práctica independiente (Tú haces)';
    const minInit = plan.duracionSesionMin === 40 ? 8 : 10;
    const minDes = plan.duracionSesionMin === 40 ? 24 : 25;
    const minCie = plan.duracionSesionMin === 40 ? 8 : 10;

    setPlan((prev) => ({
      ...prev,
      semanas: [
        ...prev.semanas,
        {
          id: `sem-${Date.now()}-${num}`,
          semana: num,
          fechaRango: '',
          sesionesSemana: prev.horasSemanales,
          minutosInicio: minInit,
          minutosDesarrollo: minDes,
          minutosCierre: minCie,
          faseAndamiaje: faseSugerida,
          inicio: '',
          desarrollo: '',
          cierre: '',
          apoyosVisualesConcretos: objetivoRef?.recursosSugeridos.join(', ') || '',
          recursos: objetivoRef?.recursosSugeridos.join(', ') || '',
          evidencia: '',
          tipoEvidencia: 'Desempeño',
          criterio: '',
          instrumento: 'Lista de cotejo',
        },
      ],
    }));
  };

  const generarSecuenciaAndamiada3Semanas = () => {
    const rec = objetivoRef?.recursosSugeridos.join(', ') || 'Material concreto y láminas';
    const base = Date.now();
    const andam = plan.andamiaje;
    const minInit = plan.duracionSesionMin === 40 ? 8 : 10;
    const minDes = plan.duracionSesionMin === 40 ? 24 : 25;
    const minCie = plan.duracionSesionMin === 40 ? 8 : 10;

    const semanasAndamiadas: SemanaPlan[] = [
      {
        id: `sem-${base}-1`,
        semana: 1,
        fechaRango: 'Semana 1 (Exploración y modelado)',
        sesionesSemana: plan.horasSemanales,
        minutosInicio: minInit,
        minutosDesarrollo: minDes,
        minutosCierre: minCie,
        faseAndamiaje: 'Modelado explícito (Yo hago)',
        inicio:
          plan.evaluacion.diagnostica ||
          objetivoRef?.semanaSugerida.inicio ||
          'Activación de saberes previos mediante pregunta generadora y exploración concreta.',
        desarrollo:
          andam.nivel1Modelado ||
          objetivoRef?.semanaSugerida.desarrollo ||
          'Demostración explícita paso a paso por parte del docente con apoyo visual.',
        cierre: 'Verificación oral inmediata en plenaria aclarando dudas iniciales.',
        apoyosVisualesConcretos: `Apoyo máximo: ${andam.diferenciacionApoyo || 'Modelado visual y material concreto'}`,
        recursos: rec,
        evidencia: 'Participación oral y ejercicio guiado inicial.',
        tipoEvidencia: 'Conocimiento',
        criterio: plan.indicadores[0] || 'Comprende el procedimiento modelado.',
        instrumento: 'Guía de observación',
      },
      {
        id: `sem-${base}-2`,
        semana: 2,
        fechaRango: 'Semana 2 (Práctica guiada)',
        sesionesSemana: plan.horasSemanales,
        minutosInicio: minInit,
        minutosDesarrollo: minDes,
        minutosCierre: minCie,
        faseAndamiaje: 'Práctica guiada (Hacemos juntos)',
        inicio: 'Repaso rápido en 5 minutos del ancla visual trabajada en la Semana 1.',
        desarrollo:
          andam.nivel2PracticaGuiada ||
          'Práctica colaborativa en parejas o equipos pequeños con acompañamiento cercano y retroalimentación formativa.',
        cierre:
          plan.evaluacion.formativa ||
          'Socialización de avances por parejas y corrección constructiva grupal.',
        apoyosVisualesConcretos: 'Retiro gradual: tarjetas guía en mesa y trabajo entre pares.',
        recursos: rec,
        evidencia: 'Producto formativo desarrollado en parejas o subgrupos.',
        tipoEvidencia: 'Desempeño',
        criterio: plan.indicadores[1] || plan.indicadores[0] || 'Aplica el saber con guía.',
        instrumento: 'Lista de cotejo',
      },
      {
        id: `sem-${base}-3`,
        semana: 3,
        fechaRango: 'Semana 3 (Autonomía y cierre)',
        sesionesSemana: plan.horasSemanales,
        minutosInicio: minInit,
        minutosDesarrollo: minDes,
        minutosCierre: minCie,
        faseAndamiaje: 'Práctica independiente (Tú haces)',
        inicio: 'Recordatorio breve de criterios de logro sin resolver ejemplos previos.',
        desarrollo:
          andam.nivel3PracticaIndependiente ||
          'Resolución o ejecución individual autónoma aplicando lo aprendido a una situación nueva.',
        cierre:
          objetivoRef?.semanaSugerida.cierre ||
          'Metacognición: ¿Qué aprendí y cómo lo apliqué hoy?',
        apoyosVisualesConcretos: `Sin apoyo permanente · Reto: ${andam.diferenciacionReto || 'Transferencia a nueva situación'}`,
        recursos: rec,
        evidencia:
          plan.evaluacion.sumativa ||
          objetivoRef?.semanaSugerida.evidencia ||
          'Producción individual final.',
        tipoEvidencia: 'Producto',
        criterio:
          objetivoRef?.semanaSugerida.criterio ||
          'Demuestra dominio autónomo del indicador de logro.',
        instrumento: plan.evaluacion.instrumentoSumativo || 'Escala estimativa',
      },
    ];

    setPlan((prev) => ({
      ...prev,
      metodologia: 'Andamiaje progresivo',
      semanas: semanasAndamiadas,
    }));
  };

  const generarSecuenciaIndagacion4Fases = () => {
    const rec =
      objetivoRef?.recursosSugeridos.join(', ') ||
      'Material concreto de bajo costo y cuaderno de registro';
    const base = Date.now();
    const ruta =
      plan.rutaIndagacion || crearRutaIndagacionInicial(plan, objetivoRef);
    const minInit = plan.duracionSesionMin === 40 ? 8 : 10;
    const minDes = plan.duracionSesionMin === 40 ? 24 : 25;
    const minCie = plan.duracionSesionMin === 40 ? 8 : 10;

    const semanasIndagacion: SemanaPlan[] = [
      {
        id: `sem-ind-${base}-1`,
        semana: 1,
        fechaRango: 'Fase 1 · Focalización',
        sesionesSemana: plan.horasSemanales,
        minutosInicio: minInit,
        minutosDesarrollo: minDes,
        minutosCierre: minCie,
        faseAndamiaje: 'Modelado explícito (Yo hago)',
        faseIndagacion: FASES_INDAGACION_ECBI[0],
        inicio:
          plan.evaluacion.diagnostica ||
          'Situación desencadenante o demostración breve para despertar curiosidad sobre el fenómeno o problema.',
        desarrollo: `Planteamiento de la pregunta investigable: "${ruta.preguntaInvestigable}". ${ruta.prediccionHipotesis}`,
        cierre:
          'Socialización de predicciones iniciales sin juzgar errores, registrándolas como punto de partida.',
        apoyosVisualesConcretos: `Pregunta guía visible en tablero · ${plan.andamiaje.diferenciacionApoyo || 'Apoyo visual inicial'}`,
        recursos: rec,
        evidencia: 'Registro de pregunta investigable y predicción/hipótesis inicial.',
        tipoEvidencia: 'Conocimiento',
        criterio: 'Formula una predicción coherente relacionada con la pregunta investigable.',
        instrumento: 'Guía de observación',
      },
      {
        id: `sem-ind-${base}-2`,
        semana: 2,
        fechaRango: 'Fase 2 · Exploración',
        sesionesSemana: plan.horasSemanales,
        minutosInicio: minInit,
        minutosDesarrollo: minDes,
        minutosCierre: minCie,
        faseAndamiaje: 'Práctica guiada (Hacemos juntos)',
        faseIndagacion: FASES_INDAGACION_ECBI[1],
        inicio:
          'Revisión rápida de la pregunta investigable y normas de manejo seguro de materiales o fuentes.',
        desarrollo: `${ruta.exploracionEvidencias} El docente acompaña formulando preguntas mediadoras ("¿Qué observas si cambias...?") sin adelantar la respuesta.`,
        cierre:
          'Organización ordenada de datos, dibujos o tablas de observación obtenidos por equipo.',
        apoyosVisualesConcretos: `Tabla de registro guiada · ${plan.andamiaje.nivel2PracticaGuiada || 'Trabajo colaborativo en equipos'}`,
        recursos: rec,
        evidencia: 'Tabla, bitácora o dibujo de evidencias recolectadas en la exploración.',
        tipoEvidencia: 'Desempeño',
        criterio: plan.indicadores[0] || 'Registra observaciones o datos fieles durante la exploración.',
        instrumento: 'Lista de cotejo',
      },
      {
        id: `sem-ind-${base}-3`,
        semana: 3,
        fechaRango: 'Fase 3 · Reflexión',
        sesionesSemana: plan.horasSemanales,
        minutosInicio: minInit,
        minutosDesarrollo: minDes,
        minutosCierre: minCie,
        faseAndamiaje: 'Práctica guiada (Hacemos juntos)',
        faseIndagacion: FASES_INDAGACION_ECBI[2],
        inicio:
          'Comparación directa entre las predicciones escritas en la Fase 1 y los datos recogidos en la Fase 2.',
        desarrollo: `${ruta.conclusionesComunicacion} Formalización de conceptos clave (${plan.contenidos.conceptual.split(';')[0] || plan.area}) a partir de la evidencia.`,
        cierre:
          plan.evaluacion.formativa ||
          'Redacción colectiva de una explicación con la estructura: "Afirmamos que... porque observamos...".',
        apoyosVisualesConcretos: 'Estructura guía de argumento (Afirmación + Evidencia + Razón).',
        recursos: rec,
        evidencia: 'Explicación oral o escrita sustentada con evidencias.',
        tipoEvidencia: 'Conocimiento',
        criterio: plan.indicadores[1] || plan.indicadores[0] || 'Explica el fenómeno usando evidencias.',
        instrumento: 'Escala estimativa',
      },
      {
        id: `sem-ind-${base}-4`,
        semana: 4,
        fechaRango: 'Fase 4 · Aplicación',
        sesionesSemana: plan.horasSemanales,
        minutosInicio: minInit,
        minutosDesarrollo: minDes,
        minutosCierre: minCie,
        faseAndamiaje: 'Práctica independiente (Tú haces)',
        faseIndagacion: FASES_INDAGACION_ECBI[3],
        inicio:
          'Presentación de un nuevo reto o caso cotidiano vinculado a la comunidad para transferir lo investigado.',
        desarrollo: `${plan.andamiaje.nivel3PracticaIndependiente || 'Resolución autónoma de la situación problema aplicando la conclusión construida.'}`,
        cierre:
          'Autoevaluación de indagación: ¿Qué cambió en lo que pensaba al inicio y qué nueva pregunta surgió?',
        apoyosVisualesConcretos: `Transferencia autónoma · Reto: ${plan.andamiaje.diferenciacionReto || 'Nueva situación problema'}`,
        recursos: rec,
        evidencia:
          plan.evaluacion.sumativa ||
          objetivoRef?.semanaSugerida.evidencia ||
          'Producto o demostración aplicada.',
        tipoEvidencia: 'Producto',
        criterio:
          objetivoRef?.semanaSugerida.criterio ||
          'Transfiere con autonomía la explicación construida a un contexto nuevo.',
        instrumento: plan.evaluacion.instrumentoSumativo || 'Rúbrica analítica',
      },
    ];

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
    actualizarSemana(index, {
      inicio: objetivoRef.semanaSugerida.inicio,
      desarrollo: objetivoRef.semanaSugerida.desarrollo,
      cierre: objetivoRef.semanaSugerida.cierre,
      apoyosVisualesConcretos: objetivoRef.andamiaje.nivel2PracticaGuiada,
      recursos: objetivoRef.recursosSugeridos.join(', '),
      evidencia: objetivoRef.semanaSugerida.evidencia,
      criterio: objetivoRef.semanaSugerida.criterio,
      instrumento: objetivoRef.semanaSugerida.instrumento,
    });
  };

  const handleSave = async () => {
    setGuardando(true);
    try {
      const saved = await onGuardar(plan);
      setPlan(saved);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Barra superior del editor */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onVolver}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al catálogo curricular</span>
          </button>
          <h1 className="text-xl font-bold text-slate-900">
            {plan.asignaturaNombre} · {plan.trimestre}.º Trimestre · {plan.grado}.º Grado
          </h1>
          <div className="text-xs text-slate-500 font-mono tabular-nums">
            {plan.codigo} · {plan.area} · {plan.horasSemanales} h/sem ({plan.duracionSesionMin} min/sesión)
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onCrearInstrumento(plan)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>Crear rúbrica</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Imprimir</span>
          </button>
          <button
            type="button"
            onClick={() => onExportarPDF(plan)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Exportar PDF</span>
          </button>
          <button
            type="button"
            disabled={guardando}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{guardando ? 'Guardando...' : 'Guardar planificación'}</span>
          </button>
        </div>
      </div>

      {/* Resumen de Manejo del Tiempo MEDUCA */}
      <div className="bg-white border border-slate-200 rounded-xl grid grid-cols-1 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
        <div className="p-4">
          <div className="text-xs font-medium text-slate-500">
            Duración planificada
          </div>
          <div className="mt-1 text-lg font-bold text-slate-900 font-mono tabular-nums">
            {plan.semanas.length} semana(s)
          </div>
          <div className="text-xs text-slate-500 font-mono tabular-nums">
            {porcentajeTrimestre}% de {semanasTrimestre} sem. del trimestre
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs font-medium text-slate-500">
            Total de horas clase
          </div>
          <div className="mt-1 text-lg font-bold text-slate-900 font-mono tabular-nums">
            {totalSesionesPlan} sesiones
          </div>
          <div className="text-xs text-slate-500 font-mono tabular-nums">
            {(totalMinutosPlan / 60).toFixed(1)} horas reales ({totalMinutosPlan} min)
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs font-medium text-slate-500">
            Carga semanal oficial
          </div>
          <div className="mt-1 text-lg font-bold text-slate-900 font-mono tabular-nums">
            {plan.horasSemanales} h/sem
          </div>
          <div className="text-xs text-slate-500 font-mono tabular-nums">
            {plan.horasSemanales * plan.duracionSesionMin} min semanales
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs font-medium text-slate-500">
            Regla de sesión ({plan.duracionSesionMin} min)
          </div>
          <div className="mt-1 text-sm font-semibold text-slate-900 font-mono tabular-nums">
            {plan.duracionSesionMin === 45 ? '10\' Inicio · 25\' Des. · 10\' Cie.' : '8\' Inicio · 24\' Des. · 8\' Cie.'}
          </div>
          <div className="text-xs text-slate-500">
            Jornada {plan.perfilSnapshot.jornada || 'Matutina'}
          </div>
        </div>
      </div>

      {/* Hoja de planificación oficial */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-8">
        {/* 1. Encabezado Institucional y Tipo */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                1. Datos Generales, Jornada y Correlación MEDUCA
              </h2>
              <p className="text-xs text-slate-500">
                {plan.perfilSnapshot.centroEducativo} · Regional {plan.perfilSnapshot.direccionRegional} · SIACE {plan.perfilSnapshot.codigoSiace} · Docente: {plan.perfilSnapshot.docente}
              </p>
            </div>
            <button
              type="button"
              onClick={onIrACentro}
              className="no-print text-xs font-medium text-blue-700 hover:underline whitespace-nowrap shrink-0"
            >
              Editar datos del centro
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Formato oficial
              </label>
              <select
                value={plan.tipo}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    tipo: e.target.value as 'trimestral' | 'semanal',
                  }))
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
              >
                <option value="trimestral">Planificación Trimestral</option>
                <option value="semanal">Secuencia Didáctica Semanal</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Hora clase (min)
              </label>
              <select
                value={plan.duracionSesionMin}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    duracionSesionMin: Number(e.target.value) as 40 | 45,
                  }))
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white font-mono tabular-nums"
              >
                <option value={45}>45 minutos</option>
                <option value={40}>40 minutos</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Fecha de inicio
              </label>
              <input
                type="date"
                value={plan.fechaInicio}
                onChange={(e) => setPlan((p) => ({ ...p, fechaInicio: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Fecha de cierre
              </label>
              <input
                type="date"
                value={plan.fechaFin}
                onChange={(e) => setPlan((p) => ({ ...p, fechaFin: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
              >
                <option value="Borrador">Borrador</option>
                <option value="Lista para entrega">Lista para entrega</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Correlación con otras asignaturas (Interdisciplinariedad MEDUCA)
              </label>
              <input
                type="text"
                value={plan.correlacionAsignaturas}
                onChange={(e) =>
                  setPlan((p) => ({ ...p, correlacionAsignaturas: e.target.value }))
                }
                placeholder="Ej. Español (vocabulario oral), Expresiones Artísticas (dibujo), Religión (valores)..."
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Bibliografía / Fuentes de referencia
              </label>
              <input
                type="text"
                value={plan.bibliografia}
                onChange={(e) =>
                  setPlan((p) => ({ ...p, bibliografia: e.target.value }))
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>
          </div>
        </section>

        {/* 2. Objetivo, DFA, Competencias y Ejes Transversales */}
        <section className="space-y-4 border-t border-slate-200 pt-6">
          <h2 className="text-base font-bold text-slate-900">
            2. Objetivo de Aprendizaje, DFA, Competencias y Ejes Transversales
          </h2>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Objetivo de aprendizaje (Programa Oficial)
            </label>
            <textarea
              rows={2}
              value={plan.objetivo}
              onChange={(e) => setPlan((p) => ({ ...p, objetivo: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Derechos Fundamentales de Aprendizaje (DFA)
              </label>
              <button
                type="button"
                onClick={() =>
                  setPlan((p) => ({ ...p, dfa: [...p.dfa, ''] }))
                }
                className="no-print text-xs font-medium text-blue-700 hover:underline inline-flex items-center gap-1"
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
                    className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg"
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
                      className="no-print p-2 text-slate-400 hover:text-red-600"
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
              <div className="text-xs font-semibold text-slate-700 mb-2">
                Competencias Básicas (EBG)
              </div>
              <div className="space-y-1.5">
                {COMPETENCIAS_BASICAS.map((comp) => (
                  <label
                    key={comp}
                    className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer"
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
                      className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                    />
                    <span>{comp}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-slate-700 mb-2">
                Ejes Transversales MEDUCA
              </div>
              <div className="space-y-1.5">
                {EJES_TRANSVERSALES.map((eje) => (
                  <label
                    key={eje}
                    className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer"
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
                      className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                    />
                    <span>{eje}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Tres Saberes */}
        <section className="space-y-4 border-t border-slate-200 pt-6">
          <h2 className="text-base font-bold text-slate-900">
            3. Contenidos Programáticos (Los Tres Saberes)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>
          </div>
        </section>

        {/* 4. Andamiaje Pedagógico Progresivo */}
        <section className="space-y-4 border-t border-slate-200 pt-6">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              4. Andamiaje Pedagógico y Diferenciación en el Aula ({plan.grado}.º Grado)
            </h2>
            <p className="text-xs text-slate-500">
              Gradúa la transferencia de responsabilidad desde el modelado docente hasta la autonomía del estudiante, retirando apoyos progresivamente.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Prerrequisitos / Saberes previos necesarios
            </label>
            <input
              type="text"
              value={plan.andamiaje.prerrequisitos}
              onChange={(e) =>
                setPlan((p) => ({
                  ...p,
                  andamiaje: { ...p.andamiaje, prerrequisitos: e.target.value },
                }))
              }
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nivel 1 · Modelado explícito (Yo hago)
              </label>
              <textarea
                rows={3}
                value={plan.andamiaje.nivel1Modelado}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    andamiaje: { ...p.andamiaje, nivel1Modelado: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nivel 2 · Práctica guiada (Hacemos juntos)
              </label>
              <textarea
                rows={3}
                value={plan.andamiaje.nivel2PracticaGuiada}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    andamiaje: {
                      ...p.andamiaje,
                      nivel2PracticaGuiada: e.target.value,
                    },
                  }))
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nivel 3 · Autonomía gradual (Tú haces)
              </label>
              <textarea
                rows={3}
                value={plan.andamiaje.nivel3PracticaIndependiente}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    andamiaje: {
                      ...p.andamiaje,
                      nivel3PracticaIndependiente: e.target.value,
                    },
                  }))
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Andamiaje de apoyo adicional (Estudiantes que requieren refuerzo)
              </label>
              <textarea
                rows={2}
                value={plan.andamiaje.diferenciacionApoyo}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    andamiaje: {
                      ...p.andamiaje,
                      diferenciacionApoyo: e.target.value,
                    },
                  }))
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Extensión / Reto (Estudiantes que avanzan con rapidez)
              </label>
              <textarea
                rows={2}
                value={plan.andamiaje.diferenciacionReto}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    andamiaje: {
                      ...p.andamiaje,
                      diferenciacionReto: e.target.value,
                    },
                  }))
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>
          </div>
        </section>

        {/* 5. Indicadores y Evaluación */}
        <section className="space-y-4 border-t border-slate-200 pt-6">
          <h2 className="text-base font-bold text-slate-900">
            5. Indicadores de Logro y Evaluación (Diagnóstica, Formativa y Sumativa)
          </h2>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Indicadores de Logro Observables
              </label>
              <button
                type="button"
                onClick={() =>
                  setPlan((p) => ({ ...p, indicadores: [...p.indicadores, ''] }))
                }
                className="no-print text-xs font-medium text-blue-700 hover:underline inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                Añadir indicador
              </button>
            </div>
            <div className="space-y-2">
              {plan.indicadores.map((ind, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-400 w-5">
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
                    className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg"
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
                      className="no-print p-2 text-slate-400 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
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
                      className="no-print text-xs text-blue-700 hover:underline text-left"
                    >
                      Usar sugerencia {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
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
                      className="no-print text-xs text-blue-700 hover:underline text-left"
                    >
                      Usar sugerencia {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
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

        {/* 6. Adecuaciones Curriculares NEE (Decreto N.º 1) */}
        <section className="space-y-4 border-t border-slate-200 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                6. Adecuaciones Curriculares e Inclusión (Decreto Ejecutivo N.º 1 de 2000)
              </h2>
              <p className="text-xs text-slate-500">
                Registro obligatorio cuando el grupo cuenta con estudiantes con Necesidades Educativas Especiales (NEE).
              </p>
            </div>
            <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={plan.adecuacionNEE.aplica}
                onChange={(e) =>
                  setPlan((p) => ({
                    ...p,
                    adecuacionNEE: { ...p.adecuacionNEE, aplica: e.target.checked },
                  }))
                }
                className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
              />
              <span>Requiere adecuación para este grupo</span>
            </label>
          </div>

          {plan.adecuacionNEE.aplica && (
            <div className="space-y-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                  >
                    <option value="Acceso">De Acceso</option>
                    <option value="No significativa">No significativa</option>
                    <option value="Significativa">Significativa (PIAR)</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <div className="text-xs font-semibold text-slate-700 mb-1">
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
                        className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-100"
                      >
                        {tpl.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                />
              </div>
            </div>
          )}
        </section>

        {/* 7. Desglose Semanal (Inicio, Desarrollo, Cierre + Andamiaje / Indagación + Tiempo) */}
        <section className="space-y-4 border-t border-slate-200 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                7. Secuencia Didáctica Semanal y Manejo del Tiempo
              </h2>
              <p className="text-xs text-slate-500">
                Elige entre andamiaje progresivo o el ciclo de indagación guiada ECBI (MEDUCA / SENACYT), ajustando minutos por momento y evidencias.
              </p>
            </div>
            <div className="no-print flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(['Andamiaje progresivo', 'Indagación guiada (ECBI)'] as EnfoqueMetodologico[]).map(
                  (modo) => {
                    const active = (plan.metodologia || 'Andamiaje progresivo') === modo;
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
                            ? 'bg-white text-blue-700 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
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
                onClick={generarSecuenciaAndamiada3Semanas}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-blue-700 border border-blue-200 bg-white rounded-lg hover:bg-blue-50 whitespace-nowrap shrink-0"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Generar andamiaje (3 sem.)</span>
              </button>
              <button
                type="button"
                onClick={generarSecuenciaIndagacion4Fases}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 whitespace-nowrap shrink-0"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Generar por indagación (4 fases ECBI)</span>
              </button>
              <button
                type="button"
                onClick={agregarSemana}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Añadir semana</span>
              </button>
            </div>
          </div>

          {plan.metodologia === 'Indagación guiada (ECBI)' && plan.rutaIndagacion && (
            <div className="bg-blue-50/50 border border-blue-200 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Ruta del Método de Indagación (Enfoque ECBI · MEDUCA / SENACYT)
                  </h3>
                  <p className="text-xs text-slate-600">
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
                  className="no-print text-xs font-medium text-blue-700 hover:underline whitespace-nowrap shrink-0"
                >
                  Sugerir preguntas según objetivo
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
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
                  className="border border-slate-200 rounded-xl p-5 space-y-4 bg-slate-50/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-sm font-bold text-slate-900 font-mono">
                        Semana {sem.semana}
                      </h3>
                      <input
                        type="text"
                        value={sem.fechaRango}
                        onChange={(e) =>
                          actualizarSemana(idx, { fechaRango: e.target.value })
                        }
                        placeholder="Ej. 9 al 13 de marzo"
                        className="px-2.5 py-1 text-xs border border-slate-200 rounded-md bg-white w-48"
                      />
                      <select
                        value={sem.faseAndamiaje || FASES_ANDAMIAJE[0]}
                        onChange={(e) =>
                          actualizarSemana(idx, {
                            faseAndamiaje: e.target.value as NivelAndamiaje,
                          })
                        }
                        className="px-2.5 py-1 text-xs font-medium border border-slate-200 rounded-md bg-white text-blue-800"
                      >
                        {FASES_ANDAMIAJE.map((fase) => (
                          <option key={fase} value={fase}>
                            {fase}
                          </option>
                        ))}
                      </select>
                      {plan.metodologia === 'Indagación guiada (ECBI)' && (
                        <select
                          aria-label="Fase de indagación ECBI"
                          value={sem.faseIndagacion || FASES_INDAGACION_ECBI[Math.min(idx, 3)]}
                          onChange={(e) =>
                            actualizarSemana(idx, {
                              faseIndagacion: e.target.value as FaseIndagacion,
                            })
                          }
                          className="px-2.5 py-1 text-xs font-medium border border-blue-200 rounded-md bg-blue-50 text-blue-900"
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
                      {objetivoRef && (
                        <button
                          type="button"
                          onClick={() => cargarSugerenciaSemana(idx)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-blue-700 bg-white border border-blue-200 rounded-md hover:bg-blue-50"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Cargar sugerencia</span>
                        </button>
                      )}
                      {plan.semanas.length > 1 && (
                        <button
                          type="button"
                          onClick={() => eliminarSemana(idx)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-700 bg-white border border-slate-200 rounded-md hover:bg-red-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Quitar</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Control de Tiempo de la Semana */}
                  <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-4 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                        <Clock className="w-3.5 h-3.5 text-blue-700" />
                        Tiempo semanal:
                      </span>
                      <label className="inline-flex items-center gap-1.5 text-slate-600">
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
                          className="w-14 px-2 py-1 border border-slate-200 rounded font-mono tabular-nums text-slate-900"
                        />
                      </label>
                      <label className="inline-flex items-center gap-1.5 text-slate-600">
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
                          className="w-14 px-2 py-1 border border-slate-200 rounded font-mono tabular-nums text-slate-900"
                        />
                        <span>min</span>
                      </label>
                      <label className="inline-flex items-center gap-1.5 text-slate-600">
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
                          className="w-14 px-2 py-1 border border-slate-200 rounded font-mono tabular-nums text-slate-900"
                        />
                        <span>min</span>
                      </label>
                      <label className="inline-flex items-center gap-1.5 text-slate-600">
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
                          className="w-14 px-2 py-1 border border-slate-200 rounded font-mono tabular-nums text-slate-900"
                        />
                        <span>min</span>
                      </label>
                    </div>

                    <div className="flex items-center gap-3 text-xs">
                      <span
                        className={`font-mono tabular-nums font-semibold ${
                          tiempoCuadra ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {sumaMin}/{plan.duracionSesionMin} min por sesión · {sem.sesionesSemana * sumaMin} min/sem
                      </span>
                      {!tiempoCuadra && (
                        <button
                          type="button"
                          onClick={() => aplicarDistribucionBase(idx, plan.duracionSesionMin)}
                          className="no-print text-blue-700 font-medium hover:underline"
                        >
                          Ajustar a {plan.duracionSesionMin} min
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Inicio ({sem.minutosInicio} min · Motivación / Saberes previos)
                      </label>
                      <textarea
                        rows={3}
                        value={sem.inicio}
                        onChange={(e) =>
                          actualizarSemana(idx, { inicio: e.target.value })
                        }
                        placeholder="Dinámica, preguntas exploratorias o canción..."
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Desarrollo ({sem.minutosDesarrollo} min · Construcción / Práctica)
                      </label>
                      <textarea
                        rows={3}
                        value={sem.desarrollo}
                        onChange={(e) =>
                          actualizarSemana(idx, { desarrollo: e.target.value })
                        }
                        placeholder="Explicación guiada, manipulación concreta, práctica..."
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Cierre ({sem.minutosCierre} min · Síntesis / Comprobación)
                      </label>
                      <textarea
                        rows={3}
                        value={sem.cierre}
                        onChange={(e) =>
                          actualizarSemana(idx, { cierre: e.target.value })
                        }
                        placeholder="Puesta en común, metacognición o verificación..."
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Apoyos del andamiaje (Visuales, manipulativos o retiro gradual de guías)
                    </label>
                    <input
                      type="text"
                      value={sem.apoyosVisualesConcretos || ''}
                      onChange={(e) =>
                        actualizarSemana(idx, {
                          apoyosVisualesConcretos: e.target.value,
                        })
                      }
                      placeholder="Ej. Tarjetas silábicas con código de color, trabajo en parejas..."
                      className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Recursos didácticos
                      </label>
                      <input
                        type="text"
                        value={sem.recursos}
                        onChange={(e) =>
                          actualizarSemana(idx, { recursos: e.target.value })
                        }
                        className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                        className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-white"
                      >
                        <option value="Conocimiento">De conocimiento</option>
                        <option value="Desempeño">De desempeño</option>
                        <option value="Producto">De producto</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Evidencia de aprendizaje
                      </label>
                      <input
                        type="text"
                        value={sem.evidencia}
                        onChange={(e) =>
                          actualizarSemana(idx, { evidencia: e.target.value })
                        }
                        placeholder="Producto o actuación"
                        className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Criterio de evaluación
                      </label>
                      <input
                        type="text"
                        value={sem.criterio}
                        onChange={(e) =>
                          actualizarSemana(idx, { criterio: e.target.value })
                        }
                        placeholder="Criterio observable"
                        className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Instrumento
                      </label>
                      <select
                        value={sem.instrumento}
                        onChange={(e) =>
                          actualizarSemana(idx, { instrumento: e.target.value })
                        }
                        className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-white"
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

        {/* 8. Observaciones y firmas */}
        <section className="space-y-4 border-t border-slate-200 pt-6">
          <h2 className="text-base font-bold text-slate-900">
            8. Observaciones del Docente y Validación Institucional
          </h2>
          <textarea
            rows={2}
            value={plan.observacionesDocente}
            onChange={(e) =>
              setPlan((p) => ({ ...p, observacionesDocente: e.target.value }))
            }
            placeholder="Anotaciones de seguimiento, actividades extracurriculares, feriados o ajustes posteriores..."
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 text-center text-xs text-slate-600">
            <div className="border-t border-slate-300 pt-2">
              <div className="font-semibold text-slate-800">Firma del Docente</div>
              <div>{plan.perfilSnapshot.docente}</div>
            </div>
            <div className="border-t border-slate-300 pt-2">
              <div className="font-semibold text-slate-800">Vo. Bo. Dirección</div>
              <div>{plan.perfilSnapshot.director}</div>
            </div>
            <div className="border-t border-slate-300 pt-2">
              <div className="font-semibold text-slate-800">Coordinación / Supervisión</div>
              <div>{plan.perfilSnapshot.coordinadorSupervisor}</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
