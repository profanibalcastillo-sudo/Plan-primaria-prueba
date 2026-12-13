import { useMemo, useRef, useState } from 'react';
import {
  Copy,
  Download,
  Edit3,
  FileDown,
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
} from '../types/meduca';
import { exportarRespaldoJSON } from '../utils/storage';

interface SavedPlansViewProps {
  planes: PlanificacionGuardada[];
  instrumentos: InstrumentoEvaluacion[];
  perfil: PerfilCentro;
  onAbrirPlan: (plan: PlanificacionGuardada) => void;
  onDuplicarPlan: (plan: PlanificacionGuardada) => Promise<void>;
  onEliminarPlan: (id: number) => Promise<void>;
  onExportarPDF: (plan: PlanificacionGuardada) => void;
  onImportarRespaldo: (file: File) => Promise<void>;
  onIrACatalogo: () => void;
}

export function SavedPlansView({
  planes,
  instrumentos,
  perfil,
  onAbrirPlan,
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
  const fileInputRef = useRef<HTMLInputElement>(null);

  const planesFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return planes.filter((p) => {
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
  }, [planes, filtroGrado, filtroAsig, filtroTrim, busqueda]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Mis Planificaciones Guardadas
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Almacenamiento local sin conexión. Exporta tus planificaciones en PDF oficial o guarda una copia de respaldo.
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
            <span>Importar respaldo</span>
          </button>
          <button
            type="button"
            onClick={() => exportarRespaldoJSON(planes, instrumentos, perfil)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Respaldo JSON</span>
          </button>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-4 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar en tus planes guardados..."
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
            {planes.length === 0
              ? 'Aún no tienes planificaciones guardadas'
              : 'Ninguna planificación coincide con los filtros actuales'}
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Selecciona cualquier objetivo del banco curricular de 1.º a 6.º grado para generar tu secuencia didáctica trimestral o semanal.
          </p>
          <div>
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
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{plan.codigo}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {plan.semanas.length} semana(s)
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
