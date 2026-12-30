import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CalendarRange,
  Copy,
  Download,
  Edit3,
  FileDown,
  FileText,
  Plus,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { ASIGNATURAS_MEDUCA, GRADOS_PRIMARIA } from '../data/catalogs';
import {
  GradoId,
  InstrumentoEvaluacion,
  PerfilCentro,
  PlanificacionGuardada,
  SubjectId,
  TipoPlanificacion,
} from '../types/meduca';
import { exportarRespaldoJSON } from '../utils/storage';

interface SavedPlansViewProps {
  tipoPlan: TipoPlanificacion;
  planes: PlanificacionGuardada[];
  planesTrimestralesDisponibles?: PlanificacionGuardada[];
  instrumentos: InstrumentoEvaluacion[];
  perfil: PerfilCentro;
  onAbrirPlan: (plan: PlanificacionGuardada) => void;
  onDerivarSemanal?: (planTrimestral: PlanificacionGuardada, semanaIdx?: number) => void;
  onDuplicarPlan: (plan: PlanificacionGuardada) => Promise<void>;
  onEliminarPlan: (id: number) => Promise<void>;
  onExportarPDF: (plan: PlanificacionGuardada) => void;
  onExportarDOCX?: (plan: PlanificacionGuardada) => void;
  onImportarRespaldo: (file: File) => Promise<void>;
  onIrACatalogo: () => void;
}

export function SavedPlansView({
  tipoPlan,
  planes,
  planesTrimestralesDisponibles = [],
  instrumentos,
  perfil,
  onAbrirPlan,
  onDerivarSemanal,
  onDuplicarPlan,
  onEliminarPlan,
  onExportarPDF,
  onExportarDOCX,
  onImportarRespaldo,
  onIrACatalogo,
}: SavedPlansViewProps) {
  const [filtroGrado, setFiltroGrado] = useState<'todos' | GradoId>('todos');
  const [filtroAsig, setFiltroAsig] = useState<'todas' | SubjectId>('todas');
  const [filtroTrim, setFiltroTrim] = useState<'todos' | '1' | '2' | '3'>('todos');
  const [busqueda, setBusqueda] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [mostrarSelectorDerivacion, setMostrarSelectorDerivacion] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const esTrimestral = tipoPlan === 'trimestral';

  const planesPorTipo = useMemo(
    () => planes.filter((p) => (p.tipo || 'trimestral') === tipoPlan),
    [planes, tipoPlan]
  );

  const planesFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return planesPorTipo.filter((p) => {
      if (filtroGrado !== 'todos' && p.grado !== filtroGrado) return false;
      if (filtroAsig !== 'todas' && p.asignaturaId !== filtroAsig) return false;
      if (filtroTrim !== 'todos' && String(p.trimestre) !== filtroTrim) return false;
      if (q) {
        return (
          p.objetivo.toLowerCase().includes(q) ||
          p.asignaturaNombre.toLowerCase().includes(q) ||
          p.codigo.toLowerCase().includes(q) ||
          p.area.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [planesPorTipo, filtroGrado, filtroAsig, filtroTrim, busqueda]);

  const totalListos = planesPorTipo.filter(
    (p) => p.estado === 'Lista para entrega'
  ).length;
  const totalBorradores = planesPorTipo.length - totalListos;

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-petrol/12 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-petrol">
            {esTrimestral ? 'Planning Trimestral' : 'Planning Semanal'}
          </h1>
          <p className="mt-1 text-sm text-petrol-muted max-w-2xl">
            {esTrimestral
              ? 'Organiza objetivos, DFA, tres saberes, evaluación diagnóstica/formativa/sumativa, NEE y dosificación del trimestre.'
              : 'Gestiona tus secuencias semanales de aula con distribución exacta de minutos (Inicio, Desarrollo, Cierre), metodología y evidencias.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                onImportarRespaldo(file);
                e.target.value = '';
              }
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-medium text-petrol bg-paper border border-petrol/20 rounded-xl hover:bg-aqua/35 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Importar JSON</span>
          </button>
          <button
            type="button"
            onClick={() => exportarRespaldoJSON(planes, instrumentos, perfil)}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-medium text-petrol bg-paper border border-petrol/20 rounded-xl hover:bg-aqua/35 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Respaldo JSON</span>
          </button>
          {!esTrimestral &&
            onDerivarSemanal &&
            planesTrimestralesDisponibles.length > 0 && (
              <button
                type="button"
                onClick={() => setMostrarSelectorDerivacion((v) => !v)}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-semibold text-petrol bg-aqua border border-petrol/15 rounded-xl hover:bg-aqua-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
              >
                <CalendarRange className="w-3.5 h-3.5" />
                <span>Derivar de un Trimestral</span>
              </button>
            )}
          <button
            type="button"
            onClick={onIrACatalogo}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 text-xs font-semibold text-cream bg-petrol rounded-xl hover:bg-petrol-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>
              {esTrimestral ? 'Nuevo Planning Trimestral' : 'Nuevo Planning Semanal'}
            </span>
          </button>
        </div>
      </div>

      {/* Resumen numérico sobrio */}
      <div className="bg-paper border border-petrol/12 rounded-2xl shadow-xs overflow-hidden grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-petrol/12">
        <div className="p-4">
          <div className="text-xs font-medium text-petrol-subtle">
            {esTrimestral ? 'Planes trimestrales guardados' : 'Planes semanales guardados'}
          </div>
          <div className="mt-1 text-xl font-bold text-petrol font-mono tabular-nums">
            {planesPorTipo.length}
          </div>
        </div>
        <div className="p-4 bg-aqua-soft/50">
          <div className="text-xs font-medium text-petrol/85">Listos para entrega</div>
          <div className="mt-1 text-xl font-bold text-petrol font-mono tabular-nums">
            {totalListos}
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs font-medium text-petrol-subtle">En borrador</div>
          <div className="mt-1 text-xl font-bold text-amber-900 font-mono tabular-nums">
            {totalBorradores}
          </div>
        </div>
      </div>

      {/* Panel rápido para derivar un semanal desde un trimestral existente */}
      {!esTrimestral &&
        mostrarSelectorDerivacion &&
        onDerivarSemanal &&
        planesTrimestralesDisponibles.length > 0 && (
          <div className="bg-aqua-soft/60 border border-petrol/12 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-petrol">
                  Crear Planning Semanal a partir de un Planning Trimestral
                </h2>
                <p className="text-xs text-petrol-muted">
                  Elige un plan trimestral guardado para copiar su objetivo, saberes, indicadores y generar su secuencia semanal lista para el aula.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMostrarSelectorDerivacion(false)}
                className="text-xs font-semibold text-petrol hover:underline"
              >
                Cerrar
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {planesTrimestralesDisponibles.slice(0, 6).map((pt) => (
                <button
                  key={pt.id ?? pt.codigo}
                  type="button"
                  onClick={() => {
                    setMostrarSelectorDerivacion(false);
                    onDerivarSemanal(pt, 0);
                  }}
                  className="text-left bg-paper border border-petrol/12 rounded-xl p-3 hover:border-petrol hover:bg-cream transition-colors flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-petrol-subtle">
                      {pt.grado}.º Grado · {pt.asignaturaNombre} · {pt.trimestre}.º Trimestre
                    </div>
                    <div className="text-xs font-semibold text-petrol truncate mt-0.5">
                      {pt.objetivo}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-petrol shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}

      {/* Filtros */}
      <div className="bg-paper border border-petrol/12 rounded-2xl shadow-xs p-4 grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-4 relative">
          <Search className="w-4 h-4 text-petrol-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder={
              esTrimestral
                ? 'Buscar en planning trimestral...'
                : 'Buscar en planning semanal...'
            }
            className="w-full min-h-[40px] pl-9 pr-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol placeholder:text-petrol-subtle focus:outline-none focus:ring-2 focus:ring-petrol"
          />
        </div>
        <div className="md:col-span-2">
          <select
            value={filtroGrado}
            onChange={(e) =>
              setFiltroGrado(
                e.target.value === 'todos' ? 'todos' : (Number(e.target.value) as GradoId)
              )
            }
            className="w-full min-h-[40px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
          >
            <option value="todos">Todos los grados</option>
            {GRADOS_PRIMARIA.map((g) => (
              <option key={g.id} value={g.id}>
                {g.nombre}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            value={filtroAsig}
            onChange={(e) => setFiltroAsig(e.target.value as 'todas' | SubjectId)}
            className="w-full min-h-[40px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
          >
            <option value="todas">Todas las asignaturas</option>
            {ASIGNATURAS_MEDUCA.map((a) => (
              <option key={a.id} value={a.id}>
                {a.nombre}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            value={filtroTrim}
            onChange={(e) =>
              setFiltroTrim(e.target.value as 'todos' | '1' | '2' | '3')
            }
            className="w-full min-h-[40px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
          >
            <option value="todos">Todos los trimestres</option>
            <option value="1">I Trimestre</option>
            <option value="2">II Trimestre</option>
            <option value="3">III Trimestre</option>
          </select>
        </div>
      </div>

      {/* Lista */}
      {planesFiltrados.length === 0 ? (
        <div className="bg-paper border border-petrol/12 rounded-2xl shadow-xs p-10 text-center space-y-3">
          <h2 className="text-base font-semibold text-petrol">
            {planesPorTipo.length === 0
              ? esTrimestral
                ? 'Aún no tienes planificaciones trimestrales guardadas'
                : 'Aún no tienes planificaciones semanales guardadas'
              : 'Ninguna planificación coincide con los filtros actuales'}
          </h2>
          <p className="text-sm text-petrol-subtle max-w-md mx-auto">
            {esTrimestral
              ? 'Selecciona un objetivo o proyecto en el Banco Curricular y pulsa "Planning Trimestral" para estructurar el trimestre.'
              : 'Selecciona un objetivo del Banco Curricular y pulsa "Planning Semanal", o deriva una semana desde tu Planning Trimestral.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={onIrACatalogo}
              className="min-h-[40px] px-4 py-2 text-xs font-semibold text-cream bg-petrol rounded-xl hover:bg-petrol-hover active:scale-[0.98] transition-all"
            >
              Ir al Banco Curricular
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-paper border border-petrol/12 rounded-2xl shadow-xs overflow-hidden divide-y divide-petrol/12">
          {planesFiltrados.map((plan) => (
            <article
              key={plan.id}
              className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-aqua/10 transition-colors"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-petrol-subtle">
                  <span className="font-semibold text-petrol">
                    {plan.esProyectoInterdisciplinario || plan.codigo.startsWith('PROY-')
                      ? `Proyecto Interdisciplinario · ${plan.grado}.º Grado`
                      : `${plan.grado}.º Grado · ${plan.asignaturaNombre}`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{plan.trimestre}.º Trimestre</span>
                  {!esTrimestral && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono font-semibold text-petrol bg-aqua px-2 py-0.5 rounded">
                        Semana {plan.numeroSemanaTrimestre || plan.semanas[0]?.semana || 1} de{' '}
                        {plan.totalSemanasTrimestre ||
                          plan.perfilSnapshot.semanasTrimestre ||
                          plan.numeroSemanaTrimestre ||
                          plan.semanas[0]?.semana ||
                          1}
                      </span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{plan.codigo}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {esTrimestral
                      ? `${plan.semanas.length} semana(s) dosificadas`
                      : `${plan.semanas[0]?.sesionesSemana || plan.horasSemanales} ses. (${plan.duracionSesionMin || 45} min)`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      plan.estado === 'Lista para entrega'
                        ? 'text-petrol bg-aqua px-2 py-0.5 rounded font-semibold'
                        : 'text-amber-900 bg-amber-100 px-2 py-0.5 rounded font-medium'
                    }
                  >
                    {plan.estado}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-petrol leading-snug">
                  {!esTrimestral
                    ? plan.tema || plan.semanas[0]?.tema || plan.area
                    : plan.objetivo}
                </h3>

                <p className="text-xs text-petrol-muted truncate">
                  Área: {plan.area}
                  {!esTrimestral && plan.objetivo ? ` · ${plan.objetivo}` : ''}
                </p>

                <div className="text-xs text-petrol-subtle font-mono tabular-nums">
                  {!esTrimestral && plan.semanas[0]?.fechaRango
                    ? `${plan.semanas[0].fechaRango} · `
                    : ''}
                  Actualizado:{' '}
                  {new Date(plan.actualizadoEn).toLocaleDateString('es-PA', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                  {plan.adecuacionNEE.aplica
                    ? ` · Incluye adecuación NEE (${plan.adecuacionNEE.tipo})`
                    : ''}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onAbrirPlan(plan)}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-semibold text-cream bg-petrol rounded-xl hover:bg-petrol-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Editar</span>
                </button>
                {esTrimestral && onDerivarSemanal && (
                  <button
                    type="button"
                    onClick={() => onDerivarSemanal(plan, 0)}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-semibold text-petrol bg-aqua border border-petrol/15 rounded-xl hover:bg-aqua-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                  >
                    <CalendarDays className="w-3.5 h-3.5" />
                    <span>Derivar Semanal</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onExportarPDF(plan)}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-medium text-petrol bg-cream border border-petrol/20 rounded-xl hover:bg-aqua/35 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>PDF</span>
                </button>
                {onExportarDOCX && (
                  <button
                    type="button"
                    onClick={() => onExportarDOCX(plan)}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-medium text-petrol bg-cream border border-petrol/20 rounded-xl hover:bg-aqua/35 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>DOCX</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onDuplicarPlan(plan)}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-medium text-petrol bg-cream border border-petrol/20 rounded-xl hover:bg-aqua/35 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Duplicar</span>
                </button>

                {confirmDeleteId === plan.id ? (
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        if (plan.id !== undefined) {
                          onEliminarPlan(plan.id);
                        }
                        setConfirmDeleteId(null);
                      }}
                      className="min-h-[38px] px-2.5 py-2 text-xs font-semibold text-cream bg-red-700 rounded-xl hover:bg-red-800 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                    >
                      Confirmar
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="min-h-[38px] px-2.5 py-2 text-xs font-medium text-petrol bg-cream border border-petrol/20 rounded-xl hover:bg-aqua/35 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                    >
                      Cancelar
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(plan.id ?? null)}
                    aria-label="Eliminar planificación"
                    className="h-9 w-9 flex items-center justify-center text-petrol-subtle hover:text-red-700 border border-petrol/20 rounded-xl hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
