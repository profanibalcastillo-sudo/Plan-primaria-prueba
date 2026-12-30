import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CalendarRange,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  FileDown,
  FileText,
  Layers3,
  Search,
  X,
} from 'lucide-react';
import {
  ASIGNATURAS_MEDUCA,
  GRADOS_PRIMARIA,
  getHorasAsignatura,
  getAreasAsignatura,
} from '../data/catalogs';
import { CURRICULUM_PRIMARIA_MEDUCA } from '../data/curriculum';
import { getDuracionSugeridaGrado1 } from '../data/grade1WeeklySequences';
import { PROYECTOS_INTERDISCIPLINARIOS_MEDUCA } from '../data/interdisciplinaryProjects';
import { construirFormatoOficialProyecto } from '../utils/interdisciplinaryFormat';
import {
  GradoId,
  ObjetivoCurricular,
  PerfilCentro,
  PlanificacionGuardada,
  ProyectoInterdisciplinario,
  SubjectId,
  TipoPlanificacion,
  Trimestre,
} from '../types/meduca';

interface CatalogBrowserProps {
  gradoActivo: GradoId;
  asignaturaActiva: SubjectId;
  trimestreActivo: Trimestre;
  onChangeGrado: (g: GradoId) => void;
  onChangeAsignatura: (id: SubjectId) => void;
  onChangeTrimestre: (t: Trimestre) => void;
  planesGuardados: PlanificacionGuardada[];
  perfil?: PerfilCentro;
  onIrACentro?: () => void;
  onSeleccionarObjetivo: (obj: ObjetivoCurricular, tipo: TipoPlanificacion) => void;
  onCrearInstrumentoDesdeObjetivo: (obj: ObjetivoCurricular) => void;
  onSeleccionarProyecto: (proy: ProyectoInterdisciplinario, tipo: TipoPlanificacion) => void;
  onExportarProyectoPDF: (proy: ProyectoInterdisciplinario) => void;
  onExportarProyectoDOCX?: (proy: ProyectoInterdisciplinario) => void;
  onCrearInstrumentoDesdeProyecto: (proy: ProyectoInterdisciplinario) => void;
}

export function CatalogBrowser({
  gradoActivo,
  asignaturaActiva,
  trimestreActivo,
  onChangeGrado,
  onChangeAsignatura,
  onChangeTrimestre,
  planesGuardados,
  perfil,
  onIrACentro,
  onSeleccionarObjetivo,
  onCrearInstrumentoDesdeObjetivo,
  onSeleccionarProyecto,
  onExportarProyectoPDF,
  onExportarProyectoDOCX,
  onCrearInstrumentoDesdeProyecto,
}: CatalogBrowserProps) {
  const [modoVista, setModoVista] = useState<'asignaturas' | 'proyectos'>('asignaturas');
  const [trimestreProyecto, setTrimestreProyecto] = useState<'todos' | Trimestre>('todos');
  const [busquedaProyecto, setBusquedaProyecto] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [areaFiltro, setAreaFiltro] = useState<string>('todas');
  const [expandidos, setExpandidos] = useState<Record<string, boolean>>({});

  const toggleDetalle = (id: string) => {
    setExpandidos((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const gradoInfo = useMemo(
    () => GRADOS_PRIMARIA.find((g) => g.id === gradoActivo)!,
    [gradoActivo]
  );

  const asignaturasDelGrado = useMemo(
    () => ASIGNATURAS_MEDUCA.filter((a) => getHorasAsignatura(a, gradoActivo) > 0),
    [gradoActivo]
  );

  const infoAsignatura = useMemo(
    () =>
      asignaturasDelGrado.find((a) => a.id === asignaturaActiva) ??
      asignaturasDelGrado[0] ??
      ASIGNATURAS_MEDUCA[0],
    [asignaturasDelGrado, asignaturaActiva]
  );

  const objetivosGrado = useMemo(
    () => CURRICULUM_PRIMARIA_MEDUCA.filter((o) => o.grado === gradoActivo),
    [gradoActivo]
  );

  const objetivosAsignatura = useMemo(
    () => objetivosGrado.filter((o) => o.asignaturaId === infoAsignatura.id),
    [objetivosGrado, infoAsignatura.id]
  );

  const objetivosFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return objetivosAsignatura.filter((obj) => {
      if (areaFiltro !== 'todas' && obj.area !== areaFiltro) return false;
      if (areaFiltro === 'todas' && obj.trimestre !== trimestreActivo) return false;
      if (q) {
        return (
          obj.objetivo.toLowerCase().includes(q) ||
          obj.area.toLowerCase().includes(q) ||
          obj.codigo.toLowerCase().includes(q) ||
          obj.dfa.some((d) => d.toLowerCase().includes(q)) ||
          obj.contenidos.conceptual.toLowerCase().includes(q) ||
          obj.contenidos.procedimental.toLowerCase().includes(q) ||
          obj.contenidos.actitudinal.toLowerCase().includes(q) ||
          obj.indicadores.some((ind) => ind.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [objetivosAsignatura, areaFiltro, trimestreActivo, busqueda]);

  const objetivosGlobalesBusqueda = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    if (q.length < 3) return [];
    return CURRICULUM_PRIMARIA_MEDUCA.filter(
      (obj) =>
        (obj.grado !== gradoActivo || obj.asignaturaId !== infoAsignatura.id) &&
        (obj.objetivo.toLowerCase().includes(q) ||
          obj.contenidos.conceptual.toLowerCase().includes(q) ||
          obj.contenidos.procedimental.toLowerCase().includes(q) ||
          obj.area.toLowerCase().includes(q) ||
          obj.indicadores.some((ind) => ind.toLowerCase().includes(q)))
    ).slice(0, 6);
  }, [busqueda, gradoActivo, infoAsignatura.id]);

  const totalHoras = ASIGNATURAS_MEDUCA.reduce(
    (sum, a) => sum + getHorasAsignatura(a, gradoActivo),
    0
  );
  const horasAsignaturaActual = getHorasAsignatura(infoAsignatura, gradoActivo);

  const totalProyectosGrado = useMemo(
    () => PROYECTOS_INTERDISCIPLINARIOS_MEDUCA.filter((p) => p.grado === gradoActivo).length,
    [gradoActivo]
  );

  const proyectosGrado = useMemo(() => {
    const q = busquedaProyecto.trim().toLowerCase();
    return PROYECTOS_INTERDISCIPLINARIOS_MEDUCA.filter((p) => {
      if (p.grado !== gradoActivo) return false;
      if (trimestreProyecto !== 'todos' && p.trimestre !== trimestreProyecto) return false;
      if (!q) return true;
      return (
        p.titulo.toLowerCase().includes(q) ||
        p.preguntaRetadora.toLowerCase().includes(q) ||
        p.ejeTransversal.toLowerCase().includes(q) ||
        p.objetivoIntegrador.toLowerCase().includes(q) ||
        p.asignaturasArticuladas.some(
          (a) =>
            a.asignaturaNombre.toLowerCase().includes(q) ||
            a.area.toLowerCase().includes(q) ||
            a.aporte.toLowerCase().includes(q)
        )
      );
    });
  }, [gradoActivo, trimestreProyecto, busquedaProyecto]);

  return (
    <div className="space-y-6">
      <div className="border-b border-petrol/12 pb-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-petrol text-balance">
              Banco Curricular · {gradoInfo.nombre} MEDUCA Panamá (2026)
            </h1>
            <p className="mt-1.5 text-sm text-petrol-muted max-w-3xl">
              Actualización Curricular 2026 (Fase de Validación) de 1.º a 6.º grado con todas las áreas oficiales por asignatura (sin Inglés), Derechos Fundamentales de Aprendizaje (DFA) y {totalProyectosGrado} proyectos interdisciplinarios por grado (2 opciones por trimestre).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div
              role="tablist"
              aria-label="Modo del banco curricular"
              className="inline-flex items-center gap-1 p-1 bg-aqua-soft/65 border border-petrol/12 rounded-xl shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={modoVista === 'asignaturas'}
                onClick={() => setModoVista('asignaturas')}
                className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg active:scale-[0.98] transition-all whitespace-nowrap shrink-0 ${
                  modoVista === 'asignaturas'
                    ? 'bg-paper text-petrol shadow-xs border border-petrol/12'
                    : 'text-petrol/80 hover:text-petrol'
                }`}
              >
                Por Asignatura ({asignaturasDelGrado.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={modoVista === 'proyectos'}
                onClick={() => setModoVista('proyectos')}
                className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg active:scale-[0.98] transition-all whitespace-nowrap shrink-0 ${
                  modoVista === 'proyectos'
                    ? 'bg-paper text-petrol shadow-xs border border-petrol/12'
                    : 'text-petrol/80 hover:text-petrol'
                }`}
              >
                Proyectos por Trimestre ({totalProyectosGrado})
              </button>
            </div>

            <div
              role="tablist"
              aria-label="Seleccionar grado escolar"
              className="inline-flex flex-nowrap overflow-x-auto no-scrollbar max-w-full items-center gap-1 p-1 bg-aqua-soft/65 border border-petrol/12 rounded-xl shrink-0"
            >
              {GRADOS_PRIMARIA.map((g) => {
                const active = g.id === gradoActivo;
                return (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      onChangeGrado(g.id);
                      setAreaFiltro('todas');
                    }}
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg active:scale-[0.98] transition-all whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-petrol text-cream shadow-xs'
                        : 'text-petrol/85 hover:text-petrol hover:bg-cream/50'
                    }`}
                  >
                    {g.nombre}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Guía rápida de flujo y datos activos del centro */}
        <div className="bg-aqua-soft/60 border border-petrol/12 rounded-2xl px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-petrol">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-bold text-petrol">Cómo planificar:</span>
            <span>1. Selecciona grado y materia o proyecto</span>
            <span aria-hidden="true" className="text-petrol/40">·</span>
            <span>2. Revisa los saberes y ajusta tiempos</span>
            <span aria-hidden="true" className="text-petrol/40">·</span>
            <span>3. Guarda o descarga el PDF oficial</span>
          </div>
          {perfil && (
            <div className="flex flex-wrap items-center gap-2 shrink-0 text-petrol/85">
              <span className="truncate max-w-[260px]">
                {perfil.docente} · {perfil.centroEducativo} · {perfil.duracionHoraClase || 45} min/clase
              </span>
              {onIrACentro && (
                <>
                  <span aria-hidden="true" className="text-petrol/40">·</span>
                  <button
                    type="button"
                    onClick={onIrACentro}
                    className="font-bold text-petrol underline decoration-petrol/40 hover:decoration-petrol whitespace-nowrap shrink-0"
                  >
                    Editar centro
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {modoVista === 'proyectos' ? (
        <section className="space-y-4">
          <div className="bg-paper border border-petrol/12 rounded-2xl shadow-xs p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-petrol">
                  Proyectos Interdisciplinarios · {gradoInfo.nombre}
                </h2>
                <p className="text-xs text-petrol-muted mt-0.5">
                  {totalProyectosGrado} proyectos integradores por grado (2 propuestas por trimestre) articulando asignaturas oficiales del grado, ejes transversales MEDUCA 2026 y Tecnologías desde 3.º grado.
                </p>
              </div>

              <div className="flex flex-nowrap overflow-x-auto no-scrollbar max-w-full items-center gap-1 p-1 bg-aqua-soft/65 border border-petrol/12 rounded-xl shrink-0">
                {(['todos', 1, 2, 3] as const).map((t) => {
                  const active = trimestreProyecto === t;
                  return (
                    <button
                      key={String(t)}
                      type="button"
                      onClick={() => setTrimestreProyecto(t)}
                      className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg active:scale-[0.98] transition-all whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-paper text-petrol shadow-xs border border-petrol/12'
                          : 'text-petrol/80 hover:text-petrol'
                      }`}
                    >
                      {t === 'todos'
                        ? `Todos (${totalProyectosGrado})`
                        : t === 1
                          ? 'I Trimestre (2)'
                          : t === 2
                            ? 'II Trimestre (2)'
                            : 'III Trimestre (2)'}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-petrol-subtle absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={busquedaProyecto}
                onChange={(e) => setBusquedaProyecto(e.target.value)}
                placeholder="Buscar proyecto por tema, eje transversal o asignatura (ej. Informática, vial, Big Data, lectura)..."
                className="w-full pl-9 pr-9 min-h-[40px] py-2 text-xs bg-cream text-petrol placeholder:text-petrol-subtle border border-petrol/20 rounded-xl focus:outline-none focus:bg-paper focus:ring-2 focus:ring-petrol"
              />
              {busquedaProyecto && (
                <button
                  type="button"
                  onClick={() => setBusquedaProyecto('')}
                  aria-label="Limpiar búsqueda de proyectos"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 w-9 flex items-center justify-center rounded-lg text-petrol-subtle hover:text-petrol"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="space-y-4">
            {proyectosGrado.length === 0 ? (
              <div className="bg-paper border border-petrol/12 rounded-2xl shadow-xs p-8 text-center text-sm text-petrol-subtle">
                No hay proyectos que coincidan con "{busquedaProyecto}". Limpia el filtro para ver las {totalProyectosGrado} propuestas de {gradoInfo.nombre}.
              </div>
            ) : (
              proyectosGrado.map((proy) => {
              const planesExistentes = planesGuardados.filter(
                (p) => p.objetivoId === proy.id
              );

              return (
                <article
                  key={proy.id}
                  className="bg-paper border border-petrol/12 rounded-2xl shadow-xs p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-petrol-subtle">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono font-semibold text-petrol">
                        {proy.codigo}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-petrol bg-aqua px-2 py-0.5 rounded">
                        {proy.trimestre === 1
                          ? 'I Trimestre'
                          : proy.trimestre === 2
                            ? 'II Trimestre'
                            : 'III Trimestre'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {proy.duracionSemanas} semanas
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Eje: {proy.ejeTransversal}</span>
                    </div>
                    {planesExistentes.length > 0 && (
                      <span className="inline-flex items-center gap-1 text-petrol bg-aqua px-2.5 py-0.5 rounded font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Planificado ({planesExistentes.length})
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-petrol">
                      {proy.titulo}
                    </h3>
                    <p className="mt-1 text-sm text-petrol-muted">
                      <span className="font-semibold text-petrol">Pregunta retadora:</span>{' '}
                      {proy.preguntaRetadora}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-petrol-muted pt-1">
                    <div>
                      <span className="font-semibold text-petrol">Objetivo integrador:</span>{' '}
                      {proy.objetivoIntegrador}
                    </div>
                    <div>
                      <span className="font-semibold text-petrol">Producto final integrador:</span>{' '}
                      {proy.productoFinal}
                    </div>
                  </div>

                  <div className="border-t border-petrol/12 pt-4 space-y-2">
                    <div className="text-xs font-semibold text-petrol">
                      Articulación por asignaturas ({proy.asignaturasArticuladas.length} materias MEDUCA)
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {proy.asignaturasArticuladas.map((item) => (
                        <div
                          key={`${proy.id}-${item.asignaturaId}`}
                          className="bg-aqua-soft/50 border border-petrol/12 rounded-xl p-3 text-xs space-y-1"
                        >
                          <div className="font-semibold text-petrol">
                            {item.asignaturaNombre} · <span className="font-normal text-petrol-muted">{item.area}</span>
                          </div>
                          <p className="text-petrol-muted leading-relaxed">{item.aporte}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-petrol/12 pt-4 space-y-2">
                    <div className="text-xs font-semibold text-petrol">
                      Fases semanales del proyecto
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {proy.etapas.map((et) => (
                        <div
                          key={`${proy.id}-s${et.semana}`}
                          className="bg-cream/65 border border-petrol/12 rounded-xl p-3 text-xs space-y-1"
                        >
                          <div className="font-semibold text-petrol font-mono">
                            Semana {et.semana} · {et.fase}
                          </div>
                          <p className="text-petrol-muted leading-relaxed">{et.desarrollo}</p>
                          <div className="text-petrol-subtle pt-1">
                            Evidencia: {et.evidencia}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {expandidos[proy.id] && (() => {
                    const fmt = construirFormatoOficialProyecto(proy);
                    return (
                      <div className="bg-aqua-soft/45 border border-petrol/12 rounded-xl p-4 space-y-4 text-xs text-petrol">
                        <div>
                          <div className="font-semibold text-petrol mb-1">
                            Justificación (Formato Oficial MEDUCA)
                          </div>
                          <p className="text-petrol-muted leading-relaxed">{fmt.justificacion}</p>
                        </div>

                        <div className="border-t border-petrol/12 pt-3 space-y-2">
                          <div className="font-semibold text-petrol">
                            Elementos del currículo por asignatura (extraídos del programa oficial 2026)
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {fmt.elementosPorAsignatura.map((el) => (
                              <div
                                key={`${proy.id}-fmt-${el.asignaturaId}`}
                                className="bg-paper border border-petrol/12 rounded-lg p-3 space-y-1.5"
                              >
                                <div className="font-semibold text-petrol">
                                  {el.etiqueta}: {el.asignaturaNombre}{' '}
                                  <span className="font-normal text-petrol-subtle">({el.area})</span>
                                </div>
                                <p className="text-petrol-muted">
                                  <span className="font-semibold text-petrol">Competencias:</span>{' '}
                                  {el.competencias.join('; ')}
                                </p>
                                <p className="text-petrol-muted">
                                  <span className="font-semibold text-petrol">Objetivo:</span>{' '}
                                  {el.objetivoAprendizaje}
                                </p>
                                <p className="text-petrol-muted">
                                  <span className="font-semibold text-petrol">Indicadores:</span>{' '}
                                  {el.indicadoresLogro.join(' · ')}
                                </p>
                                <p className="text-petrol-muted">
                                  <span className="font-semibold text-petrol">Temas/Contenidos:</span>{' '}
                                  {el.temasContenidos}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="border-t border-petrol/12 pt-3">
                          <div className="font-semibold text-petrol mb-1">
                            Herramientas tecnológicas de apoyo
                          </div>
                          <p className="text-petrol-muted">{fmt.herramientasTecnologicas.join(' · ')}</p>
                        </div>

                        <div className="border-t border-petrol/12 pt-3 space-y-2 overflow-x-auto">
                          <div className="font-semibold text-petrol">
                            Fases oficiales del proyecto
                          </div>
                          <table className="w-full min-w-[600px] text-left border-collapse text-xs">
                            <thead>
                              <tr className="bg-aqua/60 text-petrol">
                                <th className="border border-petrol/15 px-2 py-1.5 font-semibold w-40">Fase</th>
                                {fmt.semanasEncabezado.map((sem) => (
                                  <th key={sem} className="border border-petrol/15 px-2 py-1.5 font-semibold">
                                    {sem}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {fmt.fasesOficiales.map((row) => (
                                <tr key={row.fase} className="bg-paper">
                                  <td className="border border-petrol/15 px-2 py-1.5 align-top">
                                    <div className="font-semibold text-petrol">{row.fase}</div>
                                    <div className="text-petrol-subtle">{row.proposito}</div>
                                  </td>
                                  {row.actividadesPorSemana.map((act, idx) => (
                                    <td
                                      key={`${row.fase}-${idx}`}
                                      className="border border-petrol/15 px-2 py-1.5 align-top text-petrol-muted leading-relaxed"
                                    >
                                      {act}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="border-t border-petrol/12 pt-3 space-y-2 overflow-x-auto">
                          <div className="font-semibold text-petrol">
                            Cronograma ({fmt.mesesCronograma.join(' · ')})
                          </div>
                          <table className="w-full min-w-[540px] text-left border-collapse text-xs">
                            <thead>
                              <tr className="bg-aqua/60 text-petrol">
                                <th className="border border-petrol/15 px-2 py-1 font-semibold">Actividad</th>
                                {fmt.mesesCronograma.map((mes) => (
                                  <th
                                    key={mes}
                                    colSpan={4}
                                    className="border border-petrol/15 px-1 py-1 text-center font-semibold"
                                  >
                                    {mes}
                                  </th>
                                ))}
                              </tr>
                              <tr className="bg-cream text-petrol-subtle">
                                <th className="border border-petrol/15 px-2 py-0.5" />
                                {Array.from({ length: 12 }, (_, idx) => (
                                  <th
                                    key={idx}
                                    className="border border-petrol/15 px-1 py-0.5 text-center font-mono"
                                  >
                                    S-{(idx % 4) + 1}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {fmt.cronograma.map((row) => (
                                <tr key={row.numero} className="bg-paper">
                                  <td className="border border-petrol/15 px-2 py-1 text-petrol-muted">
                                    {row.numero}. {row.actividad}
                                  </td>
                                  {Array.from({ length: 12 }, (_, idx) => {
                                    const activa = row.semanasActivas.includes(idx);
                                    return (
                                      <td
                                        key={idx}
                                        className={`border border-petrol/15 px-1 py-1 text-center font-bold ${
                                          activa ? 'bg-aqua text-petrol' : ''
                                        }`}
                                      >
                                        {activa ? 'X' : ''}
                                      </td>
                                    );
                                  })}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="border-t border-petrol/12 pt-3 space-y-1.5">
                          <div className="font-semibold text-petrol">
                            Instrumentos de evaluación y criterios
                          </div>
                          <ul className="list-disc pl-4 space-y-1 text-petrol-muted">
                            {fmt.instrumentosYCriterios.map((item) => (
                              <li key={`${proy.id}-inst-${item.semana}`}>
                                <span className="font-semibold text-petrol">
                                  Sem. {item.semana} ({item.instrumento}):
                                </span>{' '}
                                {item.evidencia}. <span className="text-petrol">Criterio:</span> {item.criterio}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="border-t border-petrol/12 pt-3 text-petrol-muted">
                          <span className="font-semibold text-petrol">Referencias bibliográficas:</span>{' '}
                          {fmt.referenciasBibliograficas}
                        </div>
                      </div>
                    );
                  })()}

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => onSeleccionarProyecto(proy, 'trimestral')}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 text-xs font-semibold text-cream bg-petrol rounded-xl hover:bg-petrol-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                    >
                      <CalendarRange className="w-3.5 h-3.5" />
                      <span>Planning Trimestral</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSeleccionarProyecto(proy, 'semanal')}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 text-xs font-semibold text-petrol bg-aqua border border-petrol/15 rounded-xl hover:bg-aqua-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                    >
                      <CalendarDays className="w-3.5 h-3.5" />
                      <span>Planning Semanal</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onExportarProyectoPDF(proy)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-medium text-petrol bg-cream border border-petrol/20 rounded-xl hover:bg-aqua-soft/60 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      <span>Descargar guía PDF</span>
                    </button>
                    {onExportarProyectoDOCX && (
                      <button
                        type="button"
                        onClick={() => onExportarProyectoDOCX(proy)}
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-medium text-petrol bg-cream border border-petrol/20 rounded-xl hover:bg-aqua-soft/60 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Word (.docx)</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onCrearInstrumentoDesdeProyecto(proy)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-medium text-petrol bg-cream border border-petrol/20 rounded-xl hover:bg-aqua-soft/60 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                    >
                      <ClipboardList className="w-3.5 h-3.5" />
                      <span>Crear rúbrica</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleDetalle(proy.id)}
                      className="inline-flex items-center gap-1 min-h-[38px] px-2.5 py-2 text-xs font-medium text-petrol-muted hover:text-petrol rounded-xl transition-all whitespace-nowrap shrink-0"
                    >
                      {expandidos[proy.id] ? (
                        <>
                          <ChevronUp className="w-3.5 h-3.5" />
                          <span>Ocultar formato oficial</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3.5 h-3.5" />
                          <span>Ver formato oficial MEDUCA</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            }))}
          </div>
        </section>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Columna izquierda: selector de asignaturas */}
        <aside className="lg:col-span-4 bg-paper border border-petrol/12 rounded-2xl shadow-xs p-4">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-petrol/12">
            <h2 className="text-sm font-semibold text-petrol">
              Asignaturas ({asignaturasDelGrado.length} áreas curriculares)
            </h2>
            <span className="text-xs font-mono tabular-nums text-petrol-subtle">
              {totalHoras} h/sem
            </span>
          </div>

          <div className="space-y-1">
            {asignaturasDelGrado.map((asig) => {
              const active = asig.id === infoAsignatura.id;
              const horasAsig = getHorasAsignatura(asig, gradoActivo);
              const totalObjs = objetivosGrado.filter(
                (o) => o.asignaturaId === asig.id
              ).length;
              const plannedCount = planesGuardados.filter(
                (p) => p.grado === gradoActivo && p.asignaturaId === asig.id
              ).length;

              return (
                <button
                  key={asig.id}
                  type="button"
                  onClick={() => {
                    onChangeAsignatura(asig.id);
                    setAreaFiltro('todas');
                  }}
                  className={`w-full text-left min-h-[44px] px-3 py-2.5 rounded-xl active:scale-[0.99] transition-all flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-petrol text-cream'
                      : 'text-petrol hover:bg-aqua-soft/60'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">
                      {asig.nombre}
                    </div>
                    <div
                      className={`text-xs font-mono tabular-nums ${
                        active ? 'text-aqua' : 'text-petrol-subtle'
                      }`}
                    >
                      {horasAsig} h/sem · {getAreasAsignatura(asig, gradoActivo).length} áreas · {totalObjs} obj.
                    </div>
                  </div>
                  {plannedCount > 0 && (
                    <span
                      className={`text-xs font-mono tabular-nums shrink-0 ${
                        active
                          ? 'text-petrol bg-aqua px-2 py-0.5 rounded font-semibold'
                          : 'text-petrol bg-aqua-soft px-2 py-0.5 rounded font-medium'
                      }`}
                    >
                      {plannedCount} plan.
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {gradoActivo <= 2 && (
            <p className="mt-3 text-xs text-petrol bg-aqua-soft/55 border border-petrol/12 rounded-xl px-3 py-2 leading-relaxed">
              Plan Oficial EBG 2026 (Decreto Ejecutivo N.° 14 de 2025): Tecnologías e Informática se imparte formalmente desde 3.º grado (en 1.º y 2.º sus habilidades digitales se integran de forma transversal).
            </p>
          )}

          <div className="mt-4 pt-4 border-t border-petrol/12">
            <button
              type="button"
              onClick={() => setModoVista('proyectos')}
              className="w-full text-left min-h-[44px] px-3 py-2.5 rounded-xl bg-aqua hover:bg-aqua-hover text-petrol border border-petrol/15 active:scale-[0.98] transition-all flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Layers3 className="w-4 h-4 text-petrol shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate">
                    Proyectos Interdisciplinarios
                  </div>
                  <div className="text-xs text-petrol/80">
                    2 por trimestre (6 en total) · {gradoInfo.nombre}
                  </div>
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 shrink-0 text-petrol" />
            </button>
          </div>
        </aside>

        {/* Columna derecha: trimestre, áreas, búsqueda y lista de objetivos */}
        <section className="lg:col-span-8 space-y-4">
          <div className="bg-paper border border-petrol/12 rounded-2xl shadow-xs p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-petrol/12 pb-4">
              <div>
                <h2 className="text-lg font-bold text-petrol">
                  {infoAsignatura.nombre} · {gradoInfo.nombre}
                </h2>
                <p className="text-xs text-petrol-subtle mt-0.5">
                  {gradoInfo.ciclo} · {horasAsignaturaActual} horas semanales (Plan Oficial MEDUCA) · {getAreasAsignatura(infoAsignatura, gradoActivo).length} áreas del programa oficial
                </p>
                {infoAsignatura.notaPlanEstudio && (
                  <p className="text-xs text-petrol-subtle mt-1">
                    Nota del plan de estudio: {infoAsignatura.notaPlanEstudio}
                  </p>
                )}
              </div>

              <div className="flex flex-nowrap overflow-x-auto no-scrollbar max-w-full items-center gap-1 p-1 bg-aqua-soft/65 border border-petrol/12 rounded-xl shrink-0">
                {([1, 2, 3] as Trimestre[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      onChangeTrimestre(t);
                      setAreaFiltro('todas');
                    }}
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg active:scale-[0.98] transition-all whitespace-nowrap shrink-0 ${
                      areaFiltro === 'todas' && trimestreActivo === t
                        ? 'bg-paper text-petrol shadow-xs border border-petrol/12'
                        : 'text-petrol/80 hover:text-petrol'
                    }`}
                  >
                    {t === 1 ? 'I Trimestre' : t === 2 ? 'II Trimestre' : 'III Trimestre'}
                  </button>
                ))}
              </div>
            </div>

            {/* Selector por Área oficial de la asignatura */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-petrol">
                Áreas de {infoAsignatura.nombre}
              </div>
              <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar pb-1 gap-1.5">
                <button
                  type="button"
                  onClick={() => setAreaFiltro('todas')}
                  className={`whitespace-nowrap shrink-0 min-h-[34px] px-3 py-1.5 text-xs font-medium rounded-lg border active:scale-[0.98] transition-all ${
                    areaFiltro === 'todas'
                      ? 'bg-petrol text-cream border-petrol'
                      : 'bg-cream text-petrol border-petrol/20 hover:bg-aqua-soft/60'
                  }`}
                >
                  Por trimestre ({trimestreActivo}.º)
                </button>
                {getAreasAsignatura(infoAsignatura, gradoActivo).map((area) => {
                  const countArea = objetivosAsignatura.filter(
                    (o) => o.area === area
                  ).length;
                  const active = areaFiltro === area;
                  return (
                    <button
                      key={area}
                      type="button"
                      onClick={() => setAreaFiltro(area)}
                      className={`whitespace-nowrap shrink-0 min-h-[34px] px-3 py-1.5 text-xs font-medium rounded-lg border active:scale-[0.98] transition-all ${
                        active
                          ? 'bg-petrol text-cream border-petrol'
                          : 'bg-cream text-petrol border-petrol/20 hover:bg-aqua-soft/60'
                      }`}
                    >
                      {area} ({countArea})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-petrol-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar por tema, objetivo, indicador, DFA o área..."
                className="w-full pl-9 pr-9 min-h-[40px] py-2 text-sm bg-cream text-petrol placeholder:text-petrol-subtle border border-petrol/20 rounded-xl focus:outline-none focus:bg-paper focus:ring-2 focus:ring-petrol"
              />
              {busqueda && (
                <button
                  type="button"
                  aria-label="Limpiar búsqueda"
                  onClick={() => setBusqueda('')}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 w-9 flex items-center justify-center rounded-lg text-petrol-subtle hover:text-petrol"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {objetivosFiltrados.length === 0 ? (
              <div className="py-10 text-center space-y-3">
                <p className="text-sm text-petrol-subtle">
                  No se encontraron objetivos con los filtros actuales.
                </p>
                {(busqueda || areaFiltro !== 'todas') && (
                  <button
                    type="button"
                    onClick={() => {
                      setBusqueda('');
                      setAreaFiltro('todas');
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-semibold text-petrol bg-aqua border border-petrol/15 rounded-xl hover:bg-aqua-hover active:scale-[0.98] transition-all"
                  >
                    Limpiar búsqueda y filtros
                  </button>
                )}
              </div>
            ) : (
              <div className="divide-y divide-petrol/12">
                {objetivosFiltrados.map((obj) => {
                  const planesExistentes = planesGuardados.filter(
                    (p) => p.objetivoId === obj.id
                  );
                  const abierto = Boolean(expandidos[obj.id]);

                  return (
                    <article key={obj.id} className="py-5 first:pt-1 last:pb-1 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-petrol-subtle">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono font-semibold text-petrol">
                            {obj.codigo}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{obj.trimestre}.º Trimestre</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-petrol">{obj.area}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {obj.dfa.length} DFA · {obj.indicadores.length} indicadores
                            {obj.grado === 1 && getDuracionSugeridaGrado1(obj.id)
                              ? ` · ${getDuracionSugeridaGrado1(obj.id)} sem. sugeridas`
                              : ''}
                          </span>
                        </div>
                        {planesExistentes.length > 0 && (
                          <span className="inline-flex items-center gap-1 text-petrol bg-aqua px-2.5 py-0.5 rounded font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Planificado ({planesExistentes.length})
                          </span>
                        )}
                      </div>

                      <h3 className="text-base font-semibold text-petrol leading-snug">
                        {obj.objetivo}
                      </h3>

                      <div className="text-xs text-petrol-muted space-y-1.5">
                        <p>
                          <span className="font-semibold text-petrol">DFA clave:</span>{' '}
                          {obj.dfa[0]}
                        </p>
                        <p>
                          <span className="font-semibold text-petrol">Contenidos:</span>{' '}
                          {obj.contenidos.conceptual}
                        </p>
                      </div>

                      {abierto && (
                        <div className="bg-aqua-soft/50 border border-petrol/12 rounded-xl p-4 space-y-3 text-xs text-petrol">
                          <div>
                            <div className="font-semibold text-petrol mb-1">
                              Derechos Fundamentales de Aprendizaje (DFA)
                            </div>
                            <ul className="list-disc pl-4 space-y-0.5 text-petrol-muted">
                              {obj.dfa.map((d, i) => (
                                <li key={i}>{d}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 border-t border-petrol/12 pt-3">
                            <div>
                              <div className="font-semibold text-petrol mb-0.5">
                                Saber Conceptual
                              </div>
                              <p className="text-petrol-muted">{obj.contenidos.conceptual}</p>
                            </div>
                            <div>
                              <div className="font-semibold text-petrol mb-0.5">
                                Saber Procedimental
                              </div>
                              <p className="text-petrol-muted">{obj.contenidos.procedimental}</p>
                            </div>
                            <div>
                              <div className="font-semibold text-petrol mb-0.5">
                                Saber Actitudinal
                              </div>
                              <p className="text-petrol-muted">{obj.contenidos.actitudinal}</p>
                            </div>
                          </div>

                          <div className="border-t border-petrol/12 pt-3">
                            <div className="font-semibold text-petrol mb-1">
                              Indicadores de logro observables
                            </div>
                            <ul className="list-disc pl-4 space-y-0.5 text-petrol-muted">
                              {obj.indicadores.map((ind, i) => (
                                <li key={i}>{ind}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 border-t border-petrol/12 pt-3">
                            <div>
                              <span className="font-semibold text-petrol">Evaluación diagnóstica:</span>{' '}
                              <span className="text-petrol-muted">{obj.evaluacion.diagnostica[0]}</span>
                            </div>
                            <div>
                              <span className="font-semibold text-petrol">Evaluación formativa:</span>{' '}
                              <span className="text-petrol-muted">{obj.evaluacion.formativa[0]}</span>
                            </div>
                            <div>
                              <span className="font-semibold text-petrol">Evaluación sumativa:</span>{' '}
                              <span className="text-petrol-muted">{obj.evaluacion.sumativa[0]}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => onSeleccionarObjetivo(obj, 'trimestral')}
                          className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 text-xs font-semibold text-cream bg-petrol rounded-xl hover:bg-petrol-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                        >
                          <CalendarRange className="w-3.5 h-3.5" />
                          <span>Planning Trimestral</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onSeleccionarObjetivo(obj, 'semanal')}
                          className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 text-xs font-semibold text-petrol bg-aqua border border-petrol/15 rounded-xl hover:bg-aqua-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                        >
                          <CalendarDays className="w-3.5 h-3.5" />
                          <span>Planning Semanal</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onCrearInstrumentoDesdeObjetivo(obj)}
                          className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-medium text-petrol bg-cream border border-petrol/20 rounded-xl hover:bg-aqua-soft/60 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                        >
                          <ClipboardList className="w-3.5 h-3.5" />
                          <span>Crear instrumento</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleDetalle(obj.id)}
                          className="inline-flex items-center gap-1 min-h-[38px] px-2.5 py-2 text-xs font-medium text-petrol-muted hover:text-petrol rounded-xl transition-all whitespace-nowrap shrink-0"
                        >
                          {abierto ? (
                            <>
                              <ChevronUp className="w-3.5 h-3.5" />
                              <span>Ocultar detalle</span>
                            </>
                          ) : (
                            <>
                              <ChevronDown className="w-3.5 h-3.5" />
                              <span>Ver saberes e indicadores</span>
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {objetivosGlobalesBusqueda.length > 0 && (
            <div className="bg-paper border border-petrol/12 rounded-2xl shadow-xs p-4 space-y-2">
              <div className="text-xs font-semibold text-petrol">
                También encontrado en otros grados o asignaturas:
              </div>
              <div className="divide-y divide-petrol/12">
                {objetivosGlobalesBusqueda.map((obj) => (
                  <div
                    key={obj.id}
                    className="py-2 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="text-xs text-petrol-subtle">
                        {obj.grado}.º Grado · {obj.codigo} · Trimestre {obj.trimestre} · {obj.area}
                      </div>
                      <div className="text-sm font-medium text-petrol truncate">
                        {obj.objetivo}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSeleccionarObjetivo(obj, 'trimestral')}
                        className="min-h-[34px] px-3 py-1.5 text-xs font-semibold text-cream bg-petrol rounded-lg hover:bg-petrol-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                      >
                        Trimestral
                      </button>
                      <button
                        type="button"
                        onClick={() => onSeleccionarObjetivo(obj, 'semanal')}
                        className="min-h-[34px] px-3 py-1.5 text-xs font-semibold text-petrol border border-petrol/15 bg-aqua rounded-lg hover:bg-aqua-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                      >
                        Semanal
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
      )}
    </div>
  );
}
