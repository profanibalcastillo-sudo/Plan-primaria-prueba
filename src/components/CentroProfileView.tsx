import { useEffect, useState } from 'react';
import { CheckCircle2, Save } from 'lucide-react';
import {
  CALENDARIO_ESCOLAR_2026,
  DIRECCIONES_REGIONALES,
  GRADOS_PRIMARIA,
  ORGANIZACION_DOCENTE_2026,
} from '../data/catalogs';
import { GradoId, PerfilCentro, TurnoEscolar } from '../types/meduca';

interface CentroProfileViewProps {
  perfil: PerfilCentro;
  onGuardarPerfil: (perfil: PerfilCentro) => void;
}

export function CentroProfileView({
  perfil,
  onGuardarPerfil,
}: CentroProfileViewProps) {
  const [form, setForm] = useState<PerfilCentro>(perfil);
  const [guardado, setGuardado] = useState(false);

  useEffect(() => {
    setForm(perfil);
  }, [perfil]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGuardarPerfil(form);
    setGuardado(true);
    window.setTimeout(() => setGuardado(false), 2600);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="border-b border-petrol/12 pb-5">
        <h1 className="text-2xl font-bold tracking-tight text-petrol">
          Datos Oficiales del Centro Educativo, Docente y Tiempo Escolar
        </h1>
        <p className="mt-1.5 text-sm text-petrol-muted">
          Configura los datos institucionales, jornada escolar, duración de hora clase MEDUCA (40 o 45 minutos) y semanas del trimestre según el Calendario Escolar 2026 (Decreto Ejecutivo N.° 49). Se aplican automáticamente a tus planificaciones y PDF.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-paper border border-petrol/12 rounded-2xl shadow-xs p-5 sm:p-6 space-y-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-petrol mb-1">
              Dirección Regional de Educación
            </label>
            <select
              value={form.direccionRegional}
              onChange={(e) =>
                setForm((p) => ({ ...p, direccionRegional: e.target.value }))
              }
              className="w-full min-h-[42px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
            >
              {DIRECCIONES_REGIONALES.map((reg) => (
                <option key={reg} value={reg}>
                  {reg}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-petrol mb-1">
              Código SIACE del plantel
            </label>
            <input
              type="text"
              value={form.codigoSiace}
              onChange={(e) =>
                setForm((p) => ({ ...p, codigoSiace: e.target.value }))
              }
              className="w-full min-h-[42px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol font-mono focus:outline-none focus:ring-2 focus:ring-petrol"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-petrol mb-1">
              Nombre del Centro Educativo
            </label>
            <input
              type="text"
              required
              value={form.centroEducativo}
              onChange={(e) =>
                setForm((p) => ({ ...p, centroEducativo: e.target.value }))
              }
              className="w-full min-h-[42px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-petrol mb-1">
              Nombre completo del Docente
            </label>
            <input
              type="text"
              required
              value={form.docente}
              onChange={(e) =>
                setForm((p) => ({ ...p, docente: e.target.value }))
              }
              className="w-full min-h-[42px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                Grado principal
              </label>
              <select
                value={form.gradoId || 1}
                onChange={(e) => {
                  const id = Number(e.target.value) as GradoId;
                  const gInfo = GRADOS_PRIMARIA.find((g) => g.id === id);
                  setForm((p) => ({
                    ...p,
                    gradoId: id,
                    grado: gInfo?.nombre || `${id}.º Grado`,
                    seccion: p.seccion.match(/^\d\.º\s/) ? `${id}.º ${p.seccion.split(' ')[1] || 'A'}` : p.seccion,
                  }));
                }}
                className="w-full min-h-[42px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              >
                {GRADOS_PRIMARIA.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.nombre}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                Sección
              </label>
              <input
                type="text"
                value={form.seccion}
                onChange={(e) =>
                  setForm((p) => ({ ...p, seccion: e.target.value }))
                }
                className="w-full min-h-[42px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                Año
              </label>
              <input
                type="text"
                value={form.anioLectivo}
                onChange={(e) =>
                  setForm((p) => ({ ...p, anioLectivo: e.target.value }))
                }
                className="w-full min-h-[42px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-petrol"
              />
            </div>
          </div>

          {/* Parámetros de jornada y manejo de tiempo MEDUCA */}
          <div>
            <label className="block text-xs font-semibold text-petrol mb-1">
              Jornada / Turno
            </label>
            <select
              value={form.jornada || 'Matutina'}
              onChange={(e) =>
                setForm((p) => ({
                  ...p,
                  jornada: e.target.value as TurnoEscolar,
                }))
              }
              className="w-full min-h-[42px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
            >
              <option value="Matutina">Jornada Matutina</option>
              <option value="Vespertina">Jornada Vespertina</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                Hora clase (min)
              </label>
              <select
                value={form.duracionHoraClase || 45}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    duracionHoraClase: Number(e.target.value) as 40 | 45,
                  }))
                }
                className="w-full min-h-[42px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-petrol"
              >
                <option value={45}>45 min (Estándar)</option>
                <option value={40}>40 min</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-petrol mb-1">
                Sem. / Trimestre
              </label>
              <input
                type="number"
                min={8}
                max={16}
                value={form.semanasTrimestre || 13}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    semanasTrimestre: Math.max(8, Math.min(16, Number(e.target.value) || 13)),
                  }))
                }
                className="w-full min-h-[42px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-petrol"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-petrol mb-1">
              Director(a) del Centro (Vo. Bo.)
            </label>
            <input
              type="text"
              value={form.director}
              onChange={(e) =>
                setForm((p) => ({ ...p, director: e.target.value }))
              }
              className="w-full min-h-[42px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-petrol mb-1">
              Coordinador(a) / Supervisor(a)
            </label>
            <input
              type="text"
              value={form.coordinadorSupervisor}
              onChange={(e) =>
                setForm((p) => ({
                  ...p,
                  coordinadorSupervisor: e.target.value,
                }))
              }
              className="w-full min-h-[42px] px-3 py-2 text-sm border border-petrol/20 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
            />
          </div>
        </div>

        <div className="bg-aqua-soft/60 border border-petrol/12 rounded-xl p-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-petrol">
              Referencia Oficial MEDUCA · Calendario Escolar 2026 (Decreto Ejecutivo N.° 49)
            </span>
            <span className="text-petrol/80 font-medium">
              Org. Docente: {ORGANIZACION_DOCENTE_2026}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            {([1, 2, 3] as const).map((t) => {
              const cal = CALENDARIO_ESCOLAR_2026[t];
              return (
                <div key={t} className="bg-paper border border-petrol/12 rounded-xl p-3">
                  <div className="font-semibold text-petrol">
                    {cal.nombre} ({cal.semanas} sem.)
                  </div>
                  <div className="text-petrol-muted mt-0.5">{cal.etiquetaFechas}</div>
                  <div className="text-petrol-subtle mt-0.5">{cal.receso}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-end gap-4">
          {guardado && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-petrol bg-aqua px-3 py-1.5 rounded-xl">
              <CheckCircle2 className="w-4 h-4" />
              <span>Cambios guardados y aplicados a tus plantillas</span>
            </span>
          )}
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-cream bg-petrol rounded-xl hover:bg-petrol-hover active:scale-[0.98] transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Guardar datos del centro</span>
          </button>
        </div>
      </form>
    </div>
  );
}
