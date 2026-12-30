import { useState } from 'react';
import { FileDown, FileText, Plus, Save, Trash2 } from 'lucide-react';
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
import { exportarInstrumentoDOCX } from '../utils/docxExporter';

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
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-petrol/12 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-petrol">
            Generador de Instrumentos de Evaluación · MEDUCA
          </h1>
          <p className="mt-1 text-sm text-petrol-muted">
            Crea listas de cotejo, escalas estimativas y rúbricas analíticas alineadas con los indicadores de logro de 1.º a 6.º grado.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => exportarInstrumentoPDF(inst, perfil)}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-semibold text-petrol bg-aqua border border-petrol/15 rounded-xl hover:bg-aqua-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Exportar PDF</span>
          </button>
          <button
            type="button"
            onClick={() => {
              void exportarInstrumentoDOCX(inst, perfil).catch(() => undefined);
            }}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-semibold text-petrol bg-cream border border-petrol/20 rounded-xl hover:bg-aqua-soft active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Word (.docx)</span>
          </button>
          <button
            type="button"
            disabled={guardando}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-2 text-xs font-semibold text-cream bg-petrol rounded-xl hover:bg-petrol-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{guardando ? 'Guardando...' : 'Guardar instrumento'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Editor de instrumento */}
        <section className="lg:col-span-8 bg-paper border border-petrol/12 rounded-2xl shadow-xs p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-petrol mb-1">
                Título de la actividad o instrumento
              </label>
              <input
                type="text"
                value={inst.titulo}
                onChange={(e) => setInst((p) => ({ ...p, titulo: e.target.value }))}
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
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
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              >
                <option value="Lista de cotejo">Lista de cotejo (Sí / En proceso / No)</option>
                <option value="Escala estimativa">Escala estimativa (Siempre / A veces / Apoyo)</option>
                <option value="Rúbrica analítica">Rúbrica analítica (3 niveles)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                Grado, Asignatura y Trimestre
              </label>
              <div className="flex flex-wrap sm:flex-nowrap gap-2">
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
                  className="w-28 min-h-[40px] px-2 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                  className="flex-1 min-w-[140px] min-h-[40px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
                  className="w-24 min-h-[40px] px-2 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                >
                  <option value={1}>I Trim.</option>
                  <option value={2}>II Trim.</option>
                  <option value={3}>III Trim.</option>
                </select>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-petrol mb-1">
                Importar indicadores desde objetivo o proyecto MEDUCA ({gradoActual}.º grado)
              </label>
              <select
                value=""
                onChange={(e) => cargarDesdeFuente(e.target.value)}
                className="w-full min-h-[40px] px-3 py-2 text-sm border border-petrol/15 rounded-xl bg-aqua-soft/45 text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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

          <div className="border-t border-petrol/12 pt-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-bold text-petrol">
                Criterios observables ·{' '}
                <span className="font-mono tabular-nums text-petrol bg-aqua-soft px-2 py-0.5 rounded-md">
                  Total: {totalPuntos} pts
                </span>
              </div>
              <button
                type="button"
                onClick={agregarCriterio}
                className="inline-flex items-center gap-1 min-h-[38px] px-3 py-1.5 text-xs font-semibold text-petrol bg-aqua border border-petrol/15 rounded-xl hover:bg-aqua-hover active:scale-[0.98] transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Añadir criterio</span>
              </button>
            </div>

            <div className="space-y-4">
              {inst.criterios.map((crit, idx) => (
                <div
                  key={crit.id}
                  className="border border-petrol/12 rounded-xl p-4 space-y-3 bg-cream/65"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xs font-mono font-semibold text-petrol pt-2">
                      {idx + 1}.
                    </span>
                    <div className="flex-1">
                      <label className="block text-xs font-semibold text-petrol mb-1">
                        Criterio / Indicador observable
                      </label>
                      <input
                        type="text"
                        value={crit.criterio}
                        onChange={(e) =>
                          actualizarCriterio(idx, { criterio: e.target.value })
                        }
                        placeholder="Ej. Lee y escribe números del 1 al 50..."
                        className="w-full min-h-[40px] px-3 py-1.5 text-sm border border-petrol/20 rounded-xl bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                      />
                    </div>
                    <div className="w-20">
                      <label className="block text-xs font-semibold text-petrol mb-1">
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
                        className="w-full min-h-[40px] px-2.5 py-1.5 text-sm border border-petrol/20 rounded-xl bg-paper text-petrol font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-petrol"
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
                        className="mt-5 h-10 w-10 flex items-center justify-center rounded-xl text-petrol-subtle hover:text-red-700 hover:bg-red-50 transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {inst.tipo === 'Rúbrica analítica' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1">
                      <div>
                        <label className="block text-xs font-bold text-petrol mb-1">
                          Nivel Logrado
                        </label>
                        <textarea
                          rows={2}
                          value={crit.nivelLogrado}
                          onChange={(e) =>
                            actualizarCriterio(idx, { nivelLogrado: e.target.value })
                          }
                          className="w-full px-2.5 py-1.5 text-xs border border-petrol/15 rounded-lg bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-petrol-muted mb-1">
                          En Proceso
                        </label>
                        <textarea
                          rows={2}
                          value={crit.nivelEnProceso}
                          onChange={(e) =>
                            actualizarCriterio(idx, { nivelEnProceso: e.target.value })
                          }
                          className="w-full px-2.5 py-1.5 text-xs border border-petrol/15 rounded-lg bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-petrol-subtle mb-1">
                          Por Iniciar
                        </label>
                        <textarea
                          rows={2}
                          value={crit.nivelInicial}
                          onChange={(e) =>
                            actualizarCriterio(idx, { nivelInicial: e.target.value })
                          }
                          className="w-full px-2.5 py-1.5 text-xs border border-petrol/15 rounded-lg bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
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
        <aside className="lg:col-span-4 bg-paper border border-petrol/12 rounded-2xl shadow-xs p-5 space-y-4">
          <div className="border-b border-petrol/12 pb-3">
            <h2 className="text-sm font-bold text-petrol">
              Instrumentos guardados ({instrumentosGuardados.length})
            </h2>
          </div>

          {instrumentosGuardados.length === 0 ? (
            <p className="text-xs text-petrol-subtle py-4">
              Todavía no has guardado instrumentos. Configura uno a la izquierda y presiona Guardar instrumento.
            </p>
          ) : (
            <div className="divide-y divide-petrol/15">
              {instrumentosGuardados.map((item) => (
                <div key={item.id} className="py-3 first:pt-0 last:pb-0 space-y-2">
                  <div className="text-xs text-petrol-subtle">
                    {item.grado || 1}.º · {item.tipo} · {item.asignaturaNombre} · T{item.trimestre}
                  </div>
                  <div className="text-sm font-semibold text-petrol">
                    {item.titulo}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setInst(item)}
                      className="text-xs font-bold text-petrol bg-aqua px-2.5 py-1 rounded-lg hover:bg-aqua-hover transition-colors"
                    >
                      Cargar
                    </button>
                    <span aria-hidden="true" className="text-petrol/30">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={() => exportarInstrumentoPDF(item, perfil)}
                      className="text-xs font-medium text-petrol-muted hover:text-petrol"
                    >
                      PDF
                    </button>
                    <span aria-hidden="true" className="text-petrol/30">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        void exportarInstrumentoDOCX(item, perfil).catch(() => undefined);
                      }}
                      className="text-xs font-medium text-petrol-muted hover:text-petrol"
                    >
                      DOCX
                    </button>
                    {item.id !== undefined && (
                      <>
                        <span aria-hidden="true" className="text-petrol/30">
                          ·
                        </span>
                        <button
                          type="button"
                          onClick={() => onEliminarInstrumento(item.id!)}
                          className="text-xs font-medium text-red-700 hover:underline"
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
