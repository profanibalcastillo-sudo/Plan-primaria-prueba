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
  Plus,
  Printer,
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
import { CURRICULUM_PRIMARIA_MEDUCA } from '../data/curriculum';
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
} from '../types/meduca';

interface PlanEditorProps {
  planInicial: PlanificacionGuardada;
  onGuardar: (plan: PlanificacionGuardada) => Promise<PlanificacionGuardada>;
  onExportarPDF: (plan: PlanificacionGuardada) => void;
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

  const construirEstadoInicial = (): PlanificacionGuardada => ({
    ...planInicial,
    numeroSemanaTrimestre:
      planInicial.numeroSemanaTrimestre || planInicial.semanas[0]?.semana || 1,
    duracionSesionMin: duracionInicial,
    correlacionAsignaturas: planInicial.correlacionAsignaturas ?? '',
    bibliografia: planInicial.bibliografia ?? BIBLIOGRAFIA_MEDUCA_DEFAULT,
    metodologia: metodologiaNormalizada,
    rutaIndagacion:
      planInicial.rutaIndagacion ||
      crearRutaIndagacionInicial(planInicial, objetivoRefInicial),
    semanas: planInicial.semanas.map((s) => ({
      ...s,
      sesionesSemana: s.sesionesSemana || planInicial.horasSemanales || 2,
      minutosInicio: s.minutosInicio ?? ritmoInicial.inicio,
      minutosDesarrollo: s.minutosDesarrollo ?? ritmoInicial.desarrollo,
      minutosCierre: s.minutosCierre ?? ritmoInicial.cierre,
      tipoEvidencia: s.tipoEvidencia || 'Desempeño',
    })),
  });

  const [plan, setPlan] = useState<PlanificacionGuardada>(construirEstadoInicial);
  const [guardando, setGuardando] = useState(false);
  const [savedSnapshot, setSavedSnapshot] = useState<string>(() =>
    JSON.stringify(construirEstadoInicial())
  );
  const [confirmarSalir, setConfirmarSalir] = useState(false);
  const [mostrarReferenciaTrimestral, setMostrarReferenciaTrimestral] = useState(false);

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
        { id: 'sec-generales', label: '1. Semana y Tiempo' },
        { id: 'sec-secuencia', label: '2. Secuencia de Aula' },
        { id: 'sec-objetivo', label: '3. Objetivo y DFA' },
        { id: 'sec-saberes', label: '4. Saberes' },
        { id: 'sec-evaluacion', label: '5. Indicadores y Eval.' },
        { id: 'sec-nee', label: '6. Ajustes NEE' },
        { id: 'sec-firmas', label: '7. Firmas' },
      ];

  const irASeccion = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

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
          criterio: '',
          instrumento: 'Lista de cotejo',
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
          semanas: reales,
        }));
        return;
      }
    }

    const rec = objetivoRef?.recursosSugeridos.join(', ') || 'Material concreto y láminas';
    const base = Date.now();
    const ritmo = getDistribucionMinutosReal(plan.asignaturaId, plan.duracionSesionMin);

    const semanasSecuencia: SemanaPlan[] = [
      {
        id: `sem-${base}-1`,
        semana: 1,
        fechaRango: 'Semana 1 (Introducción y exploración)',
        sesionesSemana: plan.horasSemanales,
        minutosInicio: ritmo.inicio,
        minutosDesarrollo: ritmo.desarrollo,
        minutosCierre: ritmo.cierre,
        inicio:
          plan.evaluacion.diagnostica ||
          objetivoRef?.semanaSugerida.inicio ||
          'Activación de saberes previos mediante pregunta generadora y diálogo inicial.',
        desarrollo:
          objetivoRef?.semanaSugerida.desarrollo ||
          `Presentación y desarrollo inicial del contenido: ${plan.contenidos.conceptual}`,
        cierre: 'Puesta en común en plenaria aclarando dudas e ideas iniciales.',
        recursos: rec,
        evidencia: 'Participación oral y ejercicio diagnóstico inicial.',
        tipoEvidencia: 'Conocimiento',
        criterio: plan.indicadores[0] || 'Identifica los conceptos básicos del tema.',
        instrumento: 'Guía de observación',
      },
      {
        id: `sem-${base}-2`,
        semana: 2,
        fechaRango: 'Semana 2 (Desarrollo y práctica)',
        sesionesSemana: plan.horasSemanales,
        minutosInicio: ritmo.inicio,
        minutosDesarrollo: ritmo.desarrollo,
        minutosCierre: ritmo.cierre,
        inicio: 'Repaso breve de los conceptos abordados en la Semana 1.',
        desarrollo:
          plan.contenidos.procedimental ||
          'Ejecución de actividades prácticas individuales y colaborativas aplicando el contenido programático.',
        cierre:
          plan.evaluacion.formativa ||
          'Revisión formativa de avances y retroalimentación grupal.',
        recursos: rec,
        evidencia: 'Actividad práctica o taller formativo en aula.',
        tipoEvidencia: 'Desempeño',
        criterio: plan.indicadores[1] || plan.indicadores[0] || 'Aplica el procedimiento esperado.',
        instrumento: 'Lista de cotejo',
      },
      {
        id: `sem-${base}-3`,
        semana: 3,
        fechaRango: 'Semana 3 (Consolidación y evaluación)',
        sesionesSemana: plan.horasSemanales,
        minutosInicio: ritmo.inicio,
        minutosDesarrollo: ritmo.desarrollo,
        minutosCierre: ritmo.cierre,
        inicio: 'Organización de materiales y socialización de criterios de evaluación.',
        desarrollo:
          'Integración y aplicación del aprendizaje en situaciones cotidianas del contexto escolar y comunitario.',
        cierre:
          objetivoRef?.semanaSugerida.cierre ||
          'Síntesis final y reflexión sobre lo aprendido durante el período.',
        recursos: rec,
        evidencia:
          plan.evaluacion.sumativa ||
          objetivoRef?.semanaSugerida.evidencia ||
          'Producción o prueba final.',
        tipoEvidencia: 'Producto',
        criterio:
          objetivoRef?.semanaSugerida.criterio ||
          'Demuestra dominio del indicador de logro.',
        instrumento: plan.evaluacion.instrumentoSumativo || 'Escala estimativa',
      },
    ];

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
    const base = Date.now();
    const ruta =
      plan.rutaIndagacion || crearRutaIndagacionInicial(plan, objetivoRef);
    const ritmo = getDistribucionMinutosReal(plan.asignaturaId, plan.duracionSesionMin);
    const esGrado1 = plan.grado === 1;
    const prefijoSesiones =
      plan.horasSemanales <= 2
        ? `Sesiones 1–2 (${plan.duracionSesionMin}' c/u): `
        : `Sesiones 1–${plan.horasSemanales} (ritmo con pausas activas): `;

    const semanasIndagacion: SemanaPlan[] = [
      {
        id: `sem-ind-${base}-1`,
        semana: 1,
        fechaRango: 'Fase 1 · Focalización',
        sesionesSemana: plan.horasSemanales,
        minutosInicio: ritmo.inicio,
        minutosDesarrollo: ritmo.desarrollo,
        minutosCierre: ritmo.cierre,
        faseIndagacion: FASES_INDAGACION_ECBI[0],
        inicio:
          plan.evaluacion.diagnostica ||
          'Situación desencadenante o demostración breve para despertar curiosidad sobre el tema.',
        desarrollo: `${prefijoSesiones}Planteamiento guiado de la pregunta investigable: "${ruta.preguntaInvestigable}". ${
          esGrado1
            ? 'Los estudiantes dibujan o expresan oralmente lo que creen que ocurrirá (predicción inicial de 6–7 años).'
            : ruta.prediccionHipotesis
        }`,
        cierre:
          'Socialización de predicciones iniciales sin juzgar errores, registrándolas en el mural o cuaderno.',
        recursos: rec,
        evidencia: esGrado1
          ? 'Dibujo o expresión oral de su predicción inicial.'
          : 'Registro de pregunta investigable y predicción/hipótesis inicial.',
        tipoEvidencia: 'Conocimiento',
        criterio: 'Formula una predicción coherente relacionada con la pregunta investigable.',
        instrumento: 'Guía de observación',
      },
      {
        id: `sem-ind-${base}-2`,
        semana: 2,
        fechaRango: 'Fase 2 · Exploración',
        sesionesSemana: plan.horasSemanales,
        minutosInicio: ritmo.inicio,
        minutosDesarrollo: ritmo.desarrollo,
        minutosCierre: ritmo.cierre,
        faseIndagacion: FASES_INDAGACION_ECBI[1],
        inicio:
          'Revisión rápida de la pregunta investigable y normas de manejo seguro de materiales concretos.',
        desarrollo: `${prefijoSesiones}${ruta.exploracionEvidencias} El docente media con preguntas cortas ("¿Qué observas si cambias...?") cuidando pausas de atención.`,
        cierre: esGrado1
          ? 'Registro ordenado con dibujos, marcas de conteo o palabras clave obtenidas en equipo.'
          : 'Organización ordenada de datos, dibujos o tablas de observación obtenidos por equipo.',
        recursos: rec,
        evidencia: 'Dibujo, tabla o bitácora gráfica de evidencias recolectadas.',
        tipoEvidencia: 'Desempeño',
        criterio: plan.indicadores[0] || 'Registra observaciones fieles durante la exploración.',
        instrumento: 'Lista de cotejo',
      },
      {
        id: `sem-ind-${base}-3`,
        semana: 3,
        fechaRango: 'Fase 3 · Reflexión',
        sesionesSemana: plan.horasSemanales,
        minutosInicio: ritmo.inicio,
        minutosDesarrollo: ritmo.desarrollo,
        minutosCierre: ritmo.cierre,
        faseIndagacion: FASES_INDAGACION_ECBI[2],
        inicio:
          'Comparación directa entre las predicciones de la Fase 1 y las evidencias recogidas en la Fase 2.',
        desarrollo: `${prefijoSesiones}${ruta.conclusionesComunicacion} Formalización sencilla (${plan.contenidos.conceptual.split(';')[0] || plan.area}) a partir de lo observado.`,
        cierre:
          plan.evaluacion.formativa ||
          (esGrado1
            ? 'Dictado al docente en el tablero de una conclusión colectiva ("Descubrimos que... porque vimos...").'
            : 'Redacción colectiva de una explicación con la estructura: "Afirmamos que... porque observamos...".'),
        recursos: rec,
        evidencia: 'Explicación oral o gráfica sustentada con evidencias.',
        tipoEvidencia: 'Conocimiento',
        criterio: plan.indicadores[1] || plan.indicadores[0] || 'Explica el fenómeno usando evidencias.',
        instrumento: 'Escala estimativa',
      },
      {
        id: `sem-ind-${base}-4`,
        semana: 4,
        fechaRango: 'Fase 4 · Aplicación',
        sesionesSemana: plan.horasSemanales,
        minutosInicio: ritmo.inicio,
        minutosDesarrollo: ritmo.desarrollo,
        minutosCierre: ritmo.cierre,
        faseIndagacion: FASES_INDAGACION_ECBI[3],
        inicio:
          'Presentación de un nuevo reto o caso cotidiano vinculado a la escuela o familia para transferir lo aprendido.',
        desarrollo: `${prefijoSesiones}${
          objetivoRef?.semanaSugerida.desarrollo ||
          `Resolución práctica aplicando el saber procedimental: ${plan.contenidos.procedimental}`
        }`,
        cierre:
          'Autoevaluación amigable de indagación: ¿Qué descubrí que antes no sabía y qué nueva pregunta tengo?',
        recursos: rec,
        evidencia:
          plan.evaluacion.sumativa ||
          objetivoRef?.semanaSugerida.evidencia ||
          'Producto o demostración aplicada.',
        tipoEvidencia: 'Producto',
        criterio:
          objetivoRef?.semanaSugerida.criterio ||
          'Aplica la explicación construida a una situación cotidiana nueva.',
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
      recursos: objetivoRef.recursosSugeridos.join(', '),
      evidencia: objetivoRef.semanaSugerida.evidencia,
      criterio: objetivoRef.semanaSugerida.criterio,
      instrumento: objetivoRef.semanaSugerida.instrumento,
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
                      className="w-14 px-2 py-1 border border-petrol/20 rounded font-mono tabular-nums bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                    />
                    <span>min</span>
                  </label>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <span
                    className={`font-mono tabular-nums font-semibold px-2 py-0.5 rounded ${
                      tiempoCuadra
                        ? 'bg-aqua/40 text-petrol'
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
                    className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                    className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                    className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                    className="w-full px-3 py-1.5 text-sm border border-petrol/20 rounded-lg bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                    className="w-full px-3 py-1.5 text-sm border border-petrol/20 rounded-lg bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                    className="w-full px-3 py-1.5 text-sm border border-petrol/20 rounded-lg bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                    className="w-full px-3 py-1.5 text-sm border border-petrol/20 rounded-lg bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                    className="w-full px-3 py-1.5 text-sm border border-petrol/20 rounded-lg bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
      <div className="no-print space-y-3 border-b border-petrol/15 pb-4">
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
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border whitespace-nowrap shrink-0 transition-colors ${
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
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-petrol bg-aqua border border-petrol/15 rounded-lg hover:bg-aqua-hover whitespace-nowrap shrink-0 transition-colors"
              >
                <CalendarDays className="w-3.5 h-3.5" />
                <span>Derivar a Semanal</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onCrearInstrumento(plan)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-petrol bg-paper border border-petrol/20 rounded-lg hover:bg-aqua-soft whitespace-nowrap shrink-0 transition-colors"
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>Crear rúbrica</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-petrol bg-paper border border-petrol/20 rounded-lg hover:bg-aqua-soft whitespace-nowrap shrink-0 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir</span>
            </button>
            <button
              type="button"
              onClick={() => onExportarPDF(plan)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-petrol bg-paper border border-petrol/20 rounded-lg hover:bg-aqua-soft whitespace-nowrap shrink-0 transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Exportar PDF</span>
            </button>
            <button
              type="button"
              disabled={guardando}
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-cream bg-petrol rounded-lg hover:bg-petrol-hover disabled:opacity-60 whitespace-nowrap shrink-0 transition-colors"
            >
              <Save className="w-3.5 h-3.5 text-aqua" />
              <span>{guardando ? 'Guardando...' : 'Guardar planificación'}</span>
            </button>
          </div>
        </div>

        {confirmarSalir && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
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
                className="px-3 py-1.5 text-xs font-semibold text-cream bg-petrol rounded-lg hover:bg-petrol-hover transition-colors"
              >
                Guardar y salir
              </button>
              <button
                type="button"
                onClick={onVolver}
                className="px-3 py-1.5 text-xs font-medium text-amber-900 border border-amber-300 bg-paper rounded-lg hover:bg-amber-100 transition-colors"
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
          className="flex flex-wrap items-center gap-1.5 pt-1"
        >
          {seccionesNav.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => irASeccion(sec.id)}
              className="px-2.5 py-1 text-xs font-semibold text-petrol bg-paper border border-petrol/15 rounded-md hover:bg-aqua transition-colors whitespace-nowrap shrink-0"
            >
              {sec.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Resumen de Manejo del Tiempo MEDUCA */}
      <div className="bg-paper border border-petrol/15 rounded-xl grid grid-cols-1 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-petrol/15 overflow-hidden">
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
        <div className="p-4 bg-aqua/20">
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
        <div className="p-4 bg-aqua/20">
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
      <div className="bg-paper border border-petrol/15 rounded-xl p-6 space-y-8">
        {/* 1. Encabezado Institucional */}
        <section id="sec-generales" className="scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-petrol/15 pb-3">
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
                  max={16}
                  value={plan.numeroSemanaTrimestre || 1}
                  onChange={(e) => {
                    const semNum = Math.max(1, Math.min(16, Number(e.target.value) || 1));
                    setPlan((p) => {
                      const usa2026 =
                        (p.perfilSnapshot.anioLectivo || '2026').includes('2026') &&
                        (!p.fechaInicio || p.fechaInicio.startsWith('2026-'));
                      const nuevasFechas = usa2026
                        ? getFechasSemana2026(p.trimestre, semNum)
                        : null;
                      return {
                        ...p,
                        numeroSemanaTrimestre: semNum,
                        fechaInicio: nuevasFechas ? nuevasFechas.fechaInicio : p.fechaInicio,
                        fechaFin: nuevasFechas ? nuevasFechas.fechaFin : p.fechaFin,
                        semanas: p.semanas.map((s, idx) =>
                          idx === 0 ? { ...s, semana: semNum } : s
                        ),
                      };
                    });
                  }}
                  className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-petrol"
                />
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-petrol mb-1">
                  Documento oficial
                </label>
                <div className="w-full px-3 py-2 text-sm border border-petrol/15 rounded-lg bg-aqua/35 text-petrol font-semibold">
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
                className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-petrol"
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
                className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol font-mono focus:outline-none focus:ring-2 focus:ring-petrol"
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
                className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol font-mono focus:outline-none focus:ring-2 focus:ring-petrol"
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
                className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              >
                <option value="Borrador">Borrador</option>
                <option value="Lista para entrega">Lista para entrega</option>
              </select>
            </div>
          </div>

          {(() => {
            const cal = CALENDARIO_ESCOLAR_2026[plan.trimestre];
            const aplicarFechasOficiales2026 = () => {
              const fechas = esSemanal
                ? getFechasSemana2026(plan.trimestre, plan.numeroSemanaTrimestre || 1)
                : { fechaInicio: cal.fechaInicio, fechaFin: cal.fechaFin };
              setPlan((p) => ({
                ...p,
                fechaInicio: fechas.fechaInicio,
                fechaFin: fechas.fechaFin,
              }));
            };
            return (
              <div className="bg-aqua/35 border border-petrol/15 rounded-lg px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-petrol">
                <div>
                  <span className="font-semibold text-petrol">
                    Calendario Escolar 2026 (Decreto Ejecutivo N.° 49):
                  </span>{' '}
                  {cal.nombre} · {cal.etiquetaFechas} ({cal.semanas} sem. · {cal.receso}).
                </div>
                <button
                  type="button"
                  onClick={aplicarFechasOficiales2026}
                  className="no-print font-semibold text-petrol underline decoration-petrol/40 hover:decoration-petrol whitespace-nowrap shrink-0"
                >
                  {esSemanal
                    ? `Aplicar Semana ${plan.numeroSemanaTrimestre || 1} (2026)`
                    : 'Aplicar fechas oficiales 2026'}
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
                className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              />
            </div>
          </div>
        </section>

        {esSemanal && renderSecuenciaSection()}

        {/* Objetivo, DFA, Competencias y Ejes Transversales */}
        <section id="sec-objetivo" className="scroll-mt-24 space-y-4 border-t border-petrol/15 pt-6">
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
              Objetivo de aprendizaje (Programa Oficial)
            </label>
            <textarea
              rows={2}
              value={plan.objetivo}
              onChange={(e) => setPlan((p) => ({ ...p, objetivo: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                        className="flex-1 px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                          className="no-print p-2 text-petrol-subtle hover:text-red-700"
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

        {/* Tres Saberes */}
        <section id="sec-saberes" className="scroll-mt-24 space-y-4 border-t border-petrol/15 pt-6">
          <h2 className="text-base font-bold text-petrol">
            {esTrimestral
              ? '3. Contenidos Programáticos (Los Tres Saberes)'
              : '4. Contenidos Programáticos (Los Tres Saberes)'}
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
                className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              />
            </div>
          </div>
        </section>

        {/* Indicadores y Evaluación */}
        <section id="sec-evaluacion" className="scroll-mt-24 space-y-4 border-t border-petrol/15 pt-6">
          <h2 className="text-base font-bold text-petrol">
            {esTrimestral
              ? '4. Indicadores de Logro y Evaluación (Diagnóstica, Formativa y Sumativa)'
              : '5. Indicadores de Logro y Evaluación Semanal'}
          </h2>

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
                    className="flex-1 px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                      className="no-print p-2 text-petrol-subtle hover:text-red-700"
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
                className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
        <section id="sec-nee" className="scroll-mt-24 space-y-4 border-t border-petrol/15 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-petrol">
                {esTrimestral
                  ? '5. Adecuaciones Curriculares e Inclusión (Decreto Ejecutivo N.º 1 de 2000)'
                  : '6. Adecuaciones Curriculares e Inclusión (Decreto Ejecutivo N.º 1 de 2000)'}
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
            <div className="space-y-3 bg-aqua/25 border border-petrol/15 rounded-lg p-4">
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
                    className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                        className="px-2.5 py-1.5 text-xs font-semibold text-petrol bg-paper border border-petrol/20 rounded-md hover:bg-aqua transition-colors"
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
                  className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                />
              </div>
            </div>
          )}
        </section>

        {esTrimestral && renderSecuenciaSection()}

        {/* 7. Observaciones y firmas */}
        <section id="sec-firmas" className="scroll-mt-24 space-y-4 border-t border-petrol/15 pt-6">
          <h2 className="text-base font-bold text-petrol">
            7. Observaciones del Docente y Validación Institucional
          </h2>
          <textarea
            rows={2}
            value={plan.observacionesDocente}
            onChange={(e) =>
              setPlan((p) => ({ ...p, observacionesDocente: e.target.value }))
            }
            placeholder="Anotaciones de seguimiento, actividades extracurriculares, feriados o ajustes posteriores..."
            className="w-full px-3 py-2 text-sm border border-petrol/20 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
