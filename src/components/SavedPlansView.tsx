import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CalendarRange,
  Copy,
  Download,
  Edit3,
  FileDown,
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
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700 mb-1">
            {esTrimestral ? (
              <CalendarRange className="w-4 h-4" />
            ) : (
              <CalendarDays className="w-4 h-4" />
            )}
            <span>
              {esTrimestral
                ? 'Macro-planificación · Alcance del Trimestre'
                : 'Micro-planificación · Secuencia de Aula'}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {esTrimestral ? 'Planning Trimestral' : 'Planning Semanal'}
          </h1>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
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
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Importar JSON</span>
          </button>
          <button
            type="button"
            onClick={() => exportarRespaldoJSON(planes, instrumentos, perfil)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0"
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
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-blue-700 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 whitespace-nowrap shrink-0"
              >
                <CalendarRange className="w-3.5 h-3.5" />
                <span>Derivar de un Trimestral</span>
              </button>
            )}
          <button
            type="button"
            onClick={onIrACatalogo}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>
              {esTrimestral ? 'Nuevo Planning Trimestral' : 'Nuevo Planning Semanal'}
            </span>
          </button>
        </div>
      </div>

      {/* Resumen numérico sobrio */}
      <div className="bg-white border border-slate-200 rounded-xl grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
        <div className="p-4">
          <div className="text-xs font-medium text-slate-500">
            {esTrimestral ? 'Planes trimestrales guardados' : 'Planes semanales guardados'}
          </div>
          <div className="mt-1 text-xl font-bold text-slate-900 font-mono tabular-nums">
            {planesPorTipo.length}
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs font-medium text-slate-500">Listos para entrega</div>
          <div className="mt-1 text-xl font-bold text-emerald-700 font-mono tabular-nums">
            {totalListos}
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs font-medium text-slate-500">En borrador</div>
          <div className="mt-1 text-xl font-bold text-amber-700 font-mono tabular-nums">
            {totalBorradores}
          </div>
        </div>
      </div>

      {/* Panel rápido para derivar un semanal desde un trimestral existente */}
      {!esTrimestral &&
        mostrarSelectorDerivacion &&
        onDerivarSemanal &&
        planesTrimestralesDisponibles.length > 0 && (
          <div className="bg-blue-50/50 border border-blue-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Crear Planning Semanal a partir de un Planning Trimestral
                </h2>
                <p className="text-xs text-slate-600">
                  Elige un plan trimestral guardado para copiar su objetivo, saberes, indicadores y generar su secuencia semanal lista para el aula.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMostrarSelectorDerivacion(false)}
                className="text-xs font-medium text-slate-600 hover:text-slate-900"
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
                  className="text-left bg-white border border-slate-200 rounded-lg p-3 hover:border-blue-300 hover:bg-blue-50/40 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-slate-500">
                      {pt.grado}.º Grado · {pt.asignaturaNombre} · {pt.trimestre}.º Trimestre
                    </div>
                    <div className="text-xs font-semibold text-slate-900 truncate mt-0.5">
                      {pt.objetivo}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-blue-700 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}

      {/* Filtros */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-4 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder={
              esTrimestral
                ? 'Buscar en planning trimestral...'
                : 'Buscar en planning semanal...'
            }
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg"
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
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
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
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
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
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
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
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <h2 className="text-base font-semibold text-slate-900">
            {planesPorTipo.length === 0
              ? esTrimestral
                ? 'Aún no tienes planificaciones trimestrales guardadas'
                : 'Aún no tienes planificaciones semanales guardadas'
              : 'Ninguna planificación coincide con los filtros actuales'}
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            {esTrimestral
              ? 'Selecciona un objetivo o proyecto en el Banco Curricular y pulsa "Planning Trimestral" para estructurar el trimestre.'
              : 'Selecciona un objetivo del Banco Curricular y pulsa "Planning Semanal", o deriva una semana desde tu Planning Trimestral.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={onIrACatalogo}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
            >
              Ir al Banco Curricular
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {planesFiltrados.map((plan) => (
            <article
              key={plan.id}
              className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-800">
                    {plan.esProyectoInterdisciplinario || plan.codigo.startsWith('PROY-')
                      ? `Proyecto Interdisciplinario · ${plan.grado}.º Grado`
                      : `${plan.grado}.º Grado · ${plan.asignaturaNombre}`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{plan.trimestre}.º Trimestre</span>
                  {!esTrimestral && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono font-semibold text-blue-700">
                        Semana {plan.numeroSemanaTrimestre || plan.semanas[0]?.semana || 1}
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
                        ? 'text-emerald-700 font-medium'
                        : 'text-amber-700 font-medium'
                    }
                  >
                    {plan.estado}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-slate-900 leading-snug">
                  {plan.objetivo}
                </h3>

                <div className="text-xs text-slate-500 font-mono tabular-nums">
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
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 whitespace-nowrap shrink-0"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Editar</span>
                </button>
                {esTrimestral && onDerivarSemanal && (
                  <button
                    type="button"
                    onClick={() => onDerivarSemanal(plan, 0)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 whitespace-nowrap shrink-0"
                  >
                    <CalendarDays className="w-3.5 h-3.5" />
                    <span>Derivar Semanal</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onExportarPDF(plan)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDuplicarPlan(plan)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0"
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
                      className="px-2.5 py-2 text-xs font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 whitespace-nowrap shrink-0"
                    >
                      Confirmar
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-2.5 py-2 text-xs font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      Cancelar
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(plan.id ?? null)}
                    aria-label="Eliminar planificación"
                    className="p-2 text-slate-400 hover:text-red-600 border border-slate-200 rounded-lg hover:bg-red-50"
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
