import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, ClipboardList, Search } from 'lucide-react';
import { ASIGNATURAS_MEDUCA, GRADOS_PRIMARIA } from '../data/catalogs';
import { CURRICULUM_PRIMARIA_MEDUCA } from '../data/curriculum';
import {
  GradoId,
  ObjetivoCurricular,
  PlanificacionGuardada,
  SubjectId,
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
  onSeleccionarObjetivo: (obj: ObjetivoCurricular) => void;
  onCrearInstrumentoDesdeObjetivo: (obj: ObjetivoCurricular) => void;
}

export function CatalogBrowser({
  gradoActivo,
  asignaturaActiva,
  trimestreActivo,
  onChangeGrado,
  onChangeAsignatura,
  onChangeTrimestre,
  planesGuardados,
  onSeleccionarObjetivo,
  onCrearInstrumentoDesdeObjetivo,
}: CatalogBrowserProps) {
  const [busqueda, setBusqueda] = useState('');
  const [areaFiltro, setAreaFiltro] = useState<string>('todas');

  const gradoInfo = useMemo(
    () => GRADOS_PRIMARIA.find((g) => g.id === gradoActivo)!,
    [gradoActivo]
  );

  const infoAsignatura = useMemo(
    () => ASIGNATURAS_MEDUCA.find((a) => a.id === asignaturaActiva)!,
    [asignaturaActiva]
  );

  const objetivosGrado = useMemo(
    () => CURRICULUM_PRIMARIA_MEDUCA.filter((o) => o.grado === gradoActivo),
    [gradoActivo]
  );

  const objetivosAsignatura = useMemo(
    () => objetivosGrado.filter((o) => o.asignaturaId === asignaturaActiva),
    [objetivosGrado, asignaturaActiva]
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
          obj.andamiaje.nivel1Modelado.toLowerCase().includes(q)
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
        (obj.grado !== gradoActivo || obj.asignaturaId !== asignaturaActiva) &&
        (obj.objetivo.toLowerCase().includes(q) ||
          obj.contenidos.conceptual.toLowerCase().includes(q) ||
          obj.area.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [busqueda, gradoActivo, asignaturaActiva]);

  const totalHoras = ASIGNATURAS_MEDUCA.reduce(
    (sum, a) => sum + a.horasSemanales,
    0
  );

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 text-balance">
              Banco Curricular y Andamiaje · {gradoInfo.nombre} MEDUCA Panamá (2024)
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 max-w-3xl">
              Contenidos de 1.º a 6.º grado con todas las áreas oficiales por asignatura (sin Inglés), Derechos Fundamentales de Aprendizaje (DFA) y andamiaje pedagógico progresivo.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Seleccionar grado escolar"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0"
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
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-blue-700 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {g.nombre}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Columna izquierda: selector de asignaturas */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
            <h2 className="text-sm font-semibold text-slate-900">
              Asignaturas (8 áreas curriculares)
            </h2>
            <span className="text-xs font-mono tabular-nums text-slate-500">
              {totalHoras} h/sem
            </span>
          </div>

          <div className="space-y-1">
            {ASIGNATURAS_MEDUCA.map((asig) => {
              const active = asig.id === asignaturaActiva;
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
                  className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">
                      {asig.nombre}
                    </div>
                    <div
                      className={`text-xs font-mono tabular-nums ${
                        active ? 'text-blue-100' : 'text-slate-500'
                      }`}
                    >
                      {asig.horasSemanales} h/sem · {asig.areasPrincipales.length} áreas · {totalObjs} obj.
                    </div>
                  </div>
                  {plannedCount > 0 && (
                    <span
                      className={`text-xs font-mono tabular-nums shrink-0 ${
                        active ? 'text-white' : 'text-emerald-700'
                      }`}
                    >
                      {plannedCount} plan.
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Columna derecha: trimestre, áreas, búsqueda y lista de objetivos */}
        <section className="lg:col-span-8 space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {infoAsignatura.nombre} · {gradoInfo.nombre}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {gradoInfo.ciclo} · {infoAsignatura.horasSemanales} horas semanales · {infoAsignatura.areasPrincipales.length} áreas del programa oficial
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
                {([1, 2, 3] as Trimestre[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      onChangeTrimestre(t);
                      setAreaFiltro('todas');
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      areaFiltro === 'todas' && trimestreActivo === t
                        ? 'bg-white text-blue-700 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t === 1 ? 'I Trimestre' : t === 2 ? 'II Trimestre' : 'III Trimestre'}
                  </button>
                ))}
              </div>
            </div>

            {/* Selector por Área oficial de la asignatura */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-700">
                Áreas de {infoAsignatura.nombre}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setAreaFiltro('todas')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                    areaFiltro === 'todas'
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Por trimestre ({trimestreActivo}.º)
                </button>
                {infoAsignatura.areasPrincipales.map((area) => {
                  const countArea = objetivosAsignatura.filter(
                    (o) => o.area === area
                  ).length;
                  const active = areaFiltro === area;
                  return (
                    <button
                      key={area}
                      type="button"
                      onClick={() => setAreaFiltro(area)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                        active
                          ? 'bg-blue-700 text-white border-blue-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {area} ({countArea})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar por objetivo, DFA, área, contenido o estrategia de andamiaje..."
                className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              />
            </div>

            {objetivosFiltrados.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-500">
                No se encontraron objetivos con "{busqueda}" en la vista seleccionada.
              </div>
            ) : (
              <div className="divide-y divide-slate-200">
                {objetivosFiltrados.map((obj) => {
                  const planesExistentes = planesGuardados.filter(
                    (p) => p.objetivoId === obj.id
                  );

                  return (
                    <article key={obj.id} className="py-5 first:pt-1 last:pb-1 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono font-medium text-slate-700">
                            {obj.codigo}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{obj.trimestre}.º Trimestre</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-slate-700">{obj.area}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {obj.dfa.length} DFA · {obj.indicadores.length} indicadores
                          </span>
                        </div>
                        {planesExistentes.length > 0 && (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Planificado ({planesExistentes.length})
                          </span>
                        )}
                      </div>

                      <h3 className="text-base font-semibold text-slate-900 leading-snug">
                        {obj.objetivo}
                      </h3>

                      <div className="text-xs text-slate-600 space-y-1.5">
                        <p>
                          <span className="font-semibold text-slate-700">DFA clave:</span>{' '}
                          {obj.dfa[0]}
                        </p>
                        <p>
                          <span className="font-semibold text-slate-700">Prerrequisitos:</span>{' '}
                          {obj.andamiaje.prerrequisitos}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3">
                          <div>
                            <div className="font-semibold text-slate-800">
                              1. Yo hago (Modelado)
                            </div>
                            <p className="mt-0.5 leading-relaxed">
                              {obj.andamiaje.nivel1Modelado}
                            </p>
                          </div>
                          <div>
                            <div className="font-semibold text-slate-800">
                              2. Hacemos juntos (Guía)
                            </div>
                            <p className="mt-0.5 leading-relaxed">
                              {obj.andamiaje.nivel2PracticaGuiada}
                            </p>
                          </div>
                          <div>
                            <div className="font-semibold text-slate-800">
                              3. Tú haces (Autonomía)
                            </div>
                            <p className="mt-0.5 leading-relaxed">
                              {obj.andamiaje.nivel3PracticaIndependiente}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => onSeleccionarObjetivo(obj)}
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Planificar con andamiaje</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onCrearInstrumentoDesdeObjetivo(obj)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                        >
                          <ClipboardList className="w-3.5 h-3.5" />
                          <span>Crear instrumento</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {objetivosGlobalesBusqueda.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
              <div className="text-xs font-semibold text-slate-700">
                También encontrado en otros grados o asignaturas:
              </div>
              <div className="divide-y divide-slate-200">
                {objetivosGlobalesBusqueda.map((obj) => (
                  <div
                    key={obj.id}
                    className="py-2 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500">
                        {obj.grado}.º Grado · {obj.codigo} · Trimestre {obj.trimestre} · {obj.area}
                      </div>
                      <div className="text-sm font-medium text-slate-800 truncate">
                        {obj.objetivo}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSeleccionarObjetivo(obj)}
                      className="px-3 py-1.5 text-xs font-semibold text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-50 whitespace-nowrap shrink-0"
                    >
                      Abrir
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
