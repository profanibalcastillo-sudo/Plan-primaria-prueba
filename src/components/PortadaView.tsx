import {
  ArrowRight,
  Building2,
  Layers3,
} from 'lucide-react';
import { GRADOS_PRIMARIA } from '../data/catalogs';
import { CURRICULUM_PRIMARIA_MEDUCA } from '../data/curriculum';
import { PROYECTOS_INTERDISCIPLINARIOS_MEDUCA } from '../data/interdisciplinaryProjects';
import {
  GradoId,
  InstrumentoEvaluacion,
  PerfilCentro,
  PlanificacionGuardada,
} from '../types/meduca';

export type DestinoPortada =
  | 'catalogo'
  | 'trimestral'
  | 'semanal'
  | 'cobertura'
  | 'instrumentos'
  | 'centro';

interface PortadaViewProps {
  perfil: PerfilCentro;
  gradoActivo: GradoId;
  planes: PlanificacionGuardada[];
  instrumentos: InstrumentoEvaluacion[];
  onIrAVista: (destino: DestinoPortada) => void;
  onEntrarConGrado: (grado: GradoId) => void;
}

export function PortadaView({
  perfil,
  gradoActivo,
  planes,
  instrumentos,
  onIrAVista,
  onEntrarConGrado,
}: PortadaViewProps) {
  const totalObjetivos = CURRICULUM_PRIMARIA_MEDUCA.length;
  const totalProyectos = PROYECTOS_INTERDISCIPLINARIOS_MEDUCA.length;
  const trimestrales = planes.filter((p) => (p.tipo || 'trimestral') === 'trimestral').length;
  const semanales = planes.filter((p) => p.tipo === 'semanal').length;

  return (
    <div>
      {/* Portada institucional */}
      <section
        aria-labelledby="portada-titulo"
        className="bg-paper border border-petrol/15 rounded-2xl p-5 sm:p-7 lg:p-9 shadow-xs"
      >
        <div className="grid grid-cols-1 md:grid-cols-[1.35fr_1fr] gap-6 lg:gap-8 items-start">
          <div className="space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-petrol-subtle">
              República de Panamá · MEDUCA · Educación Básica General
            </p>

            <h1
              id="portada-titulo"
              className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-tight text-petrol leading-[1.15] text-balance"
            >
              Banco Curricular Primaria y Planificación Docente
            </h1>

            <p className="text-sm sm:text-[15px] text-petrol-muted leading-relaxed max-w-2xl">
              Consulta el currículo oficial de 1.º a 6.º grado, estructura tu planning trimestral
              y semanal por temas y elabora instrumentos de evaluación desde un mismo espacio de
              trabajo.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onIrAVista('catalogo')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-petrol text-cream text-sm font-semibold hover:bg-petrol-hover active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
              >
                <span>Explorar Banco Curricular</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onIrAVista('centro')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-cream text-petrol border border-petrol/18 text-sm font-semibold hover:bg-aqua-soft/70 active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
              >
                <Building2 className="w-4 h-4 shrink-0 text-petrol-subtle" />
                <span>Datos del Centro</span>
              </button>
            </div>

            <div className="pt-2 border-t border-petrol/10">
              <p className="text-xs font-semibold text-petrol-subtle mb-2">
                Ir directo por grado al catálogo oficial:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {GRADOS_PRIMARIA.map((g) => {
                  const esActivo = g.id === gradoActivo;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => onEntrarConGrado(g.id)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap active:scale-[0.98] ${
                        esActivo
                          ? 'bg-aqua text-petrol border border-petrol/20 shadow-xs'
                          : 'bg-cream/80 text-petrol border border-petrol/12 hover:bg-aqua-soft/70'
                      }`}
                    >
                      {g.nombre}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Ficha institucional y resumen vivo */}
          <div className="bg-cream/70 border border-petrol/12 rounded-xl p-4 sm:p-5 space-y-4">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-petrol/10">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-petrol-subtle">
                  Centro y docente activo
                </p>
                <p className="text-sm font-bold text-petrol mt-0.5 truncate font-display">
                  {perfil.centroEducativo || 'Centro Educativo'}
                </p>
                <p className="text-xs text-petrol-muted truncate mt-0.5">
                  {perfil.docente || 'Docente Titular'} · {perfil.grado || `${gradoActivo}.º Grado`}
                </p>
                <p className="text-[11px] text-petrol-subtle truncate mt-0.5">
                  Regional {perfil.direccionRegional || 'Panamá Centro'} · Año lectivo{' '}
                  <span className="font-mono tabular-nums">{perfil.anioLectivo || '2026'}</span>
                </p>
              </div>
              <span className="w-9 h-9 rounded-xl bg-aqua text-petrol flex items-center justify-center shrink-0 border border-petrol/12">
                <Layers3 className="w-4.5 h-4.5" />
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-paper border border-petrol/10 rounded-xl p-3">
                <p className="text-[11px] font-medium text-petrol-subtle">Objetivos oficiales</p>
                <p className="text-xl font-bold text-petrol font-display tabular-nums mt-0.5">
                  {totalObjetivos}
                </p>
                <p className="text-[11px] text-petrol-subtle mt-0.5">1.º a 6.º grado</p>
              </div>

              <div className="bg-paper border border-petrol/10 rounded-xl p-3">
                <p className="text-[11px] font-medium text-petrol-subtle">Proyectos ABP</p>
                <p className="text-xl font-bold text-petrol font-display tabular-nums mt-0.5">
                  {totalProyectos}
                </p>
                <p className="text-[11px] text-petrol-subtle mt-0.5">Interdisciplinarios</p>
              </div>

              <div className="bg-paper border border-petrol/10 rounded-xl p-3">
                <p className="text-[11px] font-medium text-petrol-subtle">Planificaciones</p>
                <p className="text-xl font-bold text-petrol font-display tabular-nums mt-0.5">
                  {planes.length}
                </p>
                <p className="text-[11px] text-petrol-subtle mt-0.5 tabular-nums">
                  {trimestrales} trim. · {semanales} sem.
                </p>
              </div>

              <div className="bg-paper border border-petrol/10 rounded-xl p-3">
                <p className="text-[11px] font-medium text-petrol-subtle">Instrumentos</p>
                <p className="text-xl font-bold text-petrol font-display tabular-nums mt-0.5">
                  {instrumentos.length}
                </p>
                <p className="text-[11px] text-petrol-subtle mt-0.5">Rúbricas y cotejo</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
