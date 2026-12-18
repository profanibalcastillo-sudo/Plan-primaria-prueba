import { useState } from 'react';
import { FileDown, Plus, Save, Trash2 } from 'lucide-react';
import {
  ASIGNATURAS_MEDUCA,
  GRADOS_PRIMARIA,
  getHorasAsignatura,
} from '../data/catalogs';
import { CURRICULUM_PRIMARIA_MEDUCA } from '../data/curriculum';
import { PROYECTOS_INTERDISCIPLINARIOS_MEDUCA } from '../data/interdisciplinaryProjects';
import {
  CriterioInstrumento,
  GradoId,
  InstrumentoEvaluacion,
  PerfilCentro,
  SubjectId,
  TipoInstrumento,
  Trimestre,
} from '../types/meduca';
import { exportarInstrumentoPDF } from '../utils/pdfExporter';

interface RubricBuilderProps {
  instrumentoInicial: InstrumentoEvaluacion;
  instrumentosGuardados: InstrumentoEvaluacion[];
  perfil: PerfilCentro;
  onGuardarInstrumento: (
    inst: InstrumentoEvaluacion
  ) => Promise<InstrumentoEvaluacion>;
  onEliminarInstrumento: (id: number) => Promise<void>;
}

export function RubricBuilder({
  instrumentoInicial,
  instrumentosGuardados,
  perfil,
  onGuardarInstrumento,
  onEliminarInstrumento,
}: RubricBuilderProps) {
  const [inst, setInst] = useState<InstrumentoEvaluacion>(instrumentoInicial);
  const [guardando, setGuardando] = useState(false);

  const totalPuntos = inst.criterios.reduce(
    (sum, c) => sum + (Number(c.ponderacion) || 0),
    0
  );

  const agregarCriterio = () => {
    setInst((prev) => ({
      ...prev,
      criterios: [
        ...prev.criterios,
        {
          id: `crit-${Date.now()}`,
          criterio: '',
          ponderacion: 5,
          nivelLogrado: 'Demuestra dominio completo del criterio de forma autónoma.',
          nivelEnProceso: 'Requiere guía ocasional del docente para completar el criterio.',
          nivelInicial: 'Requiere apoyo continuo y modelado paso a paso.',
        },
      ],
    }));
  };

  const actualizarCriterio = (
    idx: number,
    patch: Partial<CriterioInstrumento>
  ) => {
    setInst((prev) => ({
      ...prev,
      criterios: prev.criterios.map((c, i) => (i === idx ? { ...c, ...patch } : c)),
    }));
  };

  const cargarDesdeFuente = (valor: string) => {
    if (!valor) return;
    if (valor.startsWith('proy:')) {
      const proyId = valor.slice(5);
      const proy = PROYECTOS_INTERDISCIPLINARIOS_MEDUCA.find((p) => p.id === proyId);
      if (!proy) return;
      const asigNombre =
        ASIGNATURAS_MEDUCA.find((a) => a.id === proy.asignaturaPrincipalId)?.nombre ||
        'Proyecto Interdisciplinario';
      setInst((prev) => ({
        ...prev,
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
      }));
      return;
    }

    const obj = CURRICULUM_PRIMARIA_MEDUCA.find((o) => o.id === valor);
    if (!obj) return;
    const asigNombre =
      ASIGNATURAS_MEDUCA.find((a) => a.id === obj.asignaturaId)?.nombre ||
      inst.asignaturaNombre;
    setInst((prev) => ({
      ...prev,
      titulo: `Evaluación · ${obj.area}`,
      grado: obj.grado,
      asignaturaId: obj.asignaturaId,
      asignaturaNombre: asigNombre,
      trimestre: obj.trimestre,
      objetivoCodigo: obj.codigo,
      criterios: obj.indicadores.map((ind, idx) => ({
        id: `crit-${Date.now()}-${idx}`,
        criterio: ind,
        ponderacion: 5,
        nivelLogrado: 'Logra el indicador con seguridad y precisión.',
        nivelEnProceso: 'Logra el indicador parcialmente con orientación docente.',
        nivelInicial: 'En inicio; requiere refuerzo práctico y apoyo visual.',
      })),
    }));
  };

  const handleSave = async () => {
    setGuardando(true);
    try {
      const saved = await onGuardarInstrumento(inst);
      setInst(saved);
    } finally {
      setGuardando(false);
    }
  };

  const gradoActual = inst.grado || 1;
  const objetivosMismaAsig = CURRICULUM_PRIMARIA_MEDUCA.filter(
    (o) => o.grado === gradoActual && o.asignaturaId === inst.asignaturaId
  );
  const proyectosGrado = PROYECTOS_INTERDISCIPLINARIOS_MEDUCA.filter(
    (p) => p.grado === gradoActual
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Generador de Instrumentos de Evaluación · MEDUCA
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Crea listas de cotejo, escalas estimativas y rúbricas analíticas alineadas con los indicadores de logro de 1.º a 6.º grado.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => exportarInstrumentoPDF(inst, perfil)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Exportar PDF</span>
          </button>
          <button
            type="button"
            disabled={guardando}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 whitespace-nowrap shrink-0"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{guardando ? 'Guardando...' : 'Guardar instrumento'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Editor de instrumento */}
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Título de la actividad o instrumento
              </label>
              <input
                type="text"
                value={inst.titulo}
                onChange={(e) => setInst((p) => ({ ...p, titulo: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tipo de instrumento
              </label>
              <select
                value={inst.tipo}
                onChange={(e) =>
                  setInst((p) => ({
                    ...p,
                    tipo: e.target.value as TipoInstrumento,
                  }))
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
              >
                <option value="Lista de cotejo">Lista de cotejo (Sí / En proceso / No)</option>
                <option value="Escala estimativa">Escala estimativa (Siempre / A veces / Apoyo)</option>
                <option value="Rúbrica analítica">Rúbrica analítica (3 niveles)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Grado, Asignatura y Trimestre
              </label>
              <div className="flex gap-2">
                <select
                  aria-label="Grado del instrumento"
                  value={inst.grado || 1}
                  onChange={(e) => {
                    const nuevoGrado = Number(e.target.value) as GradoId;
                    setInst((p) => {
                      const resetTecnologia =
                        nuevoGrado <= 2 && p.asignaturaId === 'tecnologia';
                      return {
                        ...p,
                        grado: nuevoGrado,
                        ...(resetTecnologia
                          ? { asignaturaId: 'espanol', asignaturaNombre: 'Español' }
                          : {}),
                      };
                    });
                  }}
                  className="w-28 px-2 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                >
                  {GRADOS_PRIMARIA.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.nombre}
                    </option>
                  ))}
                </select>
                <select
                  value={inst.asignaturaId}
                  onChange={(e) => {
                    const id = e.target.value as SubjectId;
                    const nombre =
                      ASIGNATURAS_MEDUCA.find((a) => a.id === id)?.nombre || '';
                    setInst((p) => ({
                      ...p,
                      asignaturaId: id,
                      asignaturaNombre: nombre,
                    }));
                  }}
                  className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                >
                  {ASIGNATURAS_MEDUCA.filter(
                    (a) =>
                      getHorasAsignatura(a, gradoActual) > 0 ||
                      a.id === inst.asignaturaId
                  ).map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.nombre}
                    </option>
                  ))}
                </select>
                <select
                  value={inst.trimestre}
                  onChange={(e) =>
                    setInst((p) => ({
                      ...p,
                      trimestre: Number(e.target.value) as Trimestre,
                    }))
                  }
                  className="w-24 px-2 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                >
                  <option value={1}>I Trim.</option>
                  <option value={2}>II Trim.</option>
                  <option value={3}>III Trim.</option>
                </select>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Importar indicadores desde objetivo o proyecto MEDUCA ({gradoActual}.º grado)
              </label>
              <select
                value=""
                onChange={(e) => cargarDesdeFuente(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50"
              >
                <option value="">Selecciona un objetivo o proyecto para cargar sus criterios...</option>
                <optgroup label={`Objetivos de ${inst.asignaturaNombre} (${gradoActual}.º grado)`}>
                  {objetivosMismaAsig.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.codigo} · T{o.trimestre} — {o.objetivo.slice(0, 82)}...
                    </option>
                  ))}
                </optgroup>
                <optgroup label={`Proyectos Interdisciplinarios (${gradoActual}.º grado)`}>
                  {proyectosGrado.map((p) => (
                    <option key={p.id} value={`proy:${p.id}`}>
                      {p.codigo} · T{p.trimestre} — {p.titulo}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-sm font-bold text-slate-900">
                Criterios observables ·{' '}
                <span className="font-mono tabular-nums text-blue-700">
                  Total: {totalPuntos} pts
                </span>
              </div>
              <button
                type="button"
                onClick={agregarCriterio}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-50"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Añadir criterio</span>
              </button>
            </div>

            <div className="space-y-4">
              {inst.criterios.map((crit, idx) => (
                <div
                  key={crit.id}
                  className="border border-slate-200 rounded-lg p-4 space-y-3 bg-slate-50/50"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xs font-mono text-slate-400 pt-2">
                      {idx + 1}.
                    </span>
                    <div className="flex-1">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Criterio / Indicador observable
                      </label>
                      <input
                        type="text"
                        value={crit.criterio}
                        onChange={(e) =>
                          actualizarCriterio(idx, { criterio: e.target.value })
                        }
                        placeholder="Ej. Lee y escribe números del 1 al 50..."
                        className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <div className="w-20">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Puntos
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={crit.ponderacion}
                        onChange={(e) =>
                          actualizarCriterio(idx, {
                            ponderacion: Number(e.target.value) || 0,
                          })
                        }
                        className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-lg bg-white font-mono tabular-nums"
                      />
                    </div>
                    {inst.criterios.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setInst((p) => ({
                            ...p,
                            criterios: p.criterios.filter((_, i) => i !== idx),
                          }))
                        }
                        aria-label="Eliminar criterio"
                        className="mt-6 p-1.5 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {inst.tipo === 'Rúbrica analítica' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1">
                      <div>
                        <label className="block text-xs font-medium text-emerald-800 mb-1">
                          Nivel Logrado
                        </label>
                        <textarea
                          rows={2}
                          value={crit.nivelLogrado}
                          onChange={(e) =>
                            actualizarCriterio(idx, { nivelLogrado: e.target.value })
                          }
                          className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-amber-800 mb-1">
                          En Proceso
                        </label>
                        <textarea
                          rows={2}
                          value={crit.nivelEnProceso}
                          onChange={(e) =>
                            actualizarCriterio(idx, { nivelEnProceso: e.target.value })
                          }
                          className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          Por Iniciar
                        </label>
                        <textarea
                          rows={2}
                          value={crit.nivelInicial}
                          onChange={(e) =>
                            actualizarCriterio(idx, { nivelInicial: e.target.value })
                          }
                          className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md bg-white"
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lista de instrumentos guardados */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-sm font-bold text-slate-900">
              Instrumentos guardados ({instrumentosGuardados.length})
            </h2>
          </div>

          {instrumentosGuardados.length === 0 ? (
            <p className="text-xs text-slate-500 py-4">
              Todavía no has guardado instrumentos. Configura uno a la izquierda y presiona Guardar instrumento.
            </p>
          ) : (
            <div className="divide-y divide-slate-200">
              {instrumentosGuardados.map((item) => (
                <div key={item.id} className="py-3 first:pt-0 last:pb-0 space-y-2">
                  <div className="text-xs text-slate-500">
                    {item.grado || 1}.º · {item.tipo} · {item.asignaturaNombre} · T{item.trimestre}
                  </div>
                  <div className="text-sm font-semibold text-slate-900">
                    {item.titulo}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setInst(item)}
                      className="text-xs font-semibold text-blue-700 hover:underline"
                    >
                      Cargar
                    </button>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={() => exportarInstrumentoPDF(item, perfil)}
                      className="text-xs font-medium text-slate-600 hover:text-slate-900"
                    >
                      PDF
                    </button>
                    {item.id !== undefined && (
                      <>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <button
                          type="button"
                          onClick={() => onEliminarInstrumento(item.id!)}
                          className="text-xs font-medium text-red-600 hover:underline"
                        >
                          Eliminar
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
