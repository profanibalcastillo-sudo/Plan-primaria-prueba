import { useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  FileDown,
  FileText,
  RotateCcw,
} from 'lucide-react';
import {
  ASIGNATURAS_MEDUCA,
  DIAS_SEMANA,
  ETIQUETAS_BLOQUE,
  GRADOS_PRIMARIA,
  generarHorarioPorGrado,
  getHorasAsignatura,
  getAreasAsignatura,
} from '../data/catalogs';
import { CURRICULUM_PRIMARIA_MEDUCA } from '../data/curriculum';
import {
  BloqueActividad,
  DiaSemana,
  GradoId,
  HorarioSemanal,
  PerfilCentro,
  PlanificacionGuardada,
  SubjectId,
  Trimestre,
} from '../types/meduca';
import { exportarHorarioPDF } from '../utils/pdfExporter';
import { exportarHorarioDOCX } from '../utils/docxExporter';

interface CoverageTrackerProps {
  gradoActivo: GradoId;
  onChangeGrado: (g: GradoId) => void;
  planes: PlanificacionGuardada[];
  horario: HorarioSemanal;
  perfil: PerfilCentro;
  onGuardarHorario: (horario: HorarioSemanal) => void;
  onAbrirFiltroCatalogo: (grado: GradoId, asignaturaId: SubjectId, trimestre: Trimestre) => void;
}

const OPCIONES_BLOQUE: BloqueActividad[] = [
  'espanol',
  'matematica',
  'sociales',
  'naturales',
  'religion',
  'artistica',
  'edfisica',
  'tecnologia',
  'civico',
  'consejeria',
  'libre',
];

export function CoverageTracker({
  gradoActivo,
  onChangeGrado,
  planes,
  horario,
  perfil,
  onGuardarHorario,
  onAbrirFiltroCatalogo,
}: CoverageTrackerProps) {
  const [subvista, setSubvista] = useState<'cobertura' | 'horario'>('cobertura');

  const asignaturasDelGrado = ASIGNATURAS_MEDUCA.filter(
    (a) => getHorasAsignatura(a, gradoActivo) > 0
  );

  const objetivosGrado = CURRICULUM_PRIMARIA_MEDUCA.filter(
    (o) => o.grado === gradoActivo
  );
  const planesGrado = planes.filter((p) => p.grado === gradoActivo);
  const totalObjetivos = objetivosGrado.length;
  const objetivosPlanificadosIds = new Set(planesGrado.map((p) => p.objetivoId));
  const totalCubiertos = objetivosGrado.filter((o) =>
    objetivosPlanificadosIds.has(o.id)
  ).length;
  const planesListos = planesGrado.filter((p) => p.estado === 'Lista para entrega').length;
  const totalHorasSemanales = ASIGNATURAS_MEDUCA.reduce(
    (sum, a) => sum + getHorasAsignatura(a, gradoActivo),
    0
  );
  const porcentajeCobertura = totalObjetivos > 0 ? Math.round((totalCubiertos / totalObjetivos) * 100) : 0;
  const totalSemanasPlanificadas = planesGrado.reduce(
    (sum, p) => sum + p.semanas.length,
    0
  );

  const contarBloquesAsignatura = (asigId: SubjectId): number => {
    let count = 0;
    for (const dia of DIAS_SEMANA) {
      for (const b of horario.bloques[dia]) {
        if (b === asigId) count++;
      }
    }
    return count;
  };

  const cambiarBloque = (
    dia: DiaSemana,
    slotIndex: number,
    nuevo: BloqueActividad
  ) => {
    const actualizado: HorarioSemanal = {
      ...horario,
      bloques: {
        ...horario.bloques,
        [dia]: horario.bloques[dia].map((item, i) =>
          i === slotIndex ? nuevo : item
        ),
      },
    };
    onGuardarHorario(actualizado);
  };

  const horasLabels =
    horario.turno === 'Matutina'
      ? [
          '7:00 – 7:45',
          '7:45 – 8:30',
          '8:30 – 9:15',
          '9:45 – 10:30',
          '10:30 – 11:15',
          '11:15 – 12:00',
          '12:00 – 12:45',
        ]
      : [
          '12:30 – 1:15',
          '1:15 – 2:00',
          '2:00 – 2:45',
          '3:15 – 4:00',
          '4:00 – 4:45',
          '4:45 – 5:30',
          '5:30 – 6:15',
        ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-petrol/12 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-petrol">
            Cobertura Curricular y Gestión del Tiempo · {gradoActivo}.º Grado
          </h1>
          <p className="mt-1.5 text-sm text-petrol-muted max-w-3xl">
            Verifica la dosificación trimestral por asignatura y área oficial MEDUCA (1.º a 6.º grado), y administra tu horario semanal en bloques de {horario.duracionBloqueMin} minutos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <select
            aria-label="Seleccionar grado"
            value={gradoActivo}
            onChange={(e) => onChangeGrado(Number(e.target.value) as GradoId)}
            className="min-h-[40px] px-3 py-2 text-xs font-semibold border border-petrol/20 rounded-xl bg-paper text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
          >
            {GRADOS_PRIMARIA.map((g) => (
              <option key={g.id} value={g.id}>
                {g.nombre} ({g.ciclo})
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 p-1 bg-aqua-soft/60 border border-petrol/12 rounded-xl shrink-0">
            <button
              type="button"
              onClick={() => setSubvista('cobertura')}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                subvista === 'cobertura'
                  ? 'bg-paper text-petrol shadow-xs border border-petrol/12'
                  : 'text-petrol/80 hover:text-petrol'
              }`}
            >
              Cobertura y Dosificación
            </button>
            <button
              type="button"
              onClick={() => setSubvista('horario')}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                subvista === 'horario'
                  ? 'bg-paper text-petrol shadow-xs border border-petrol/12'
                  : 'text-petrol/80 hover:text-petrol'
              }`}
            >
              Horario Semanal (L–V)
            </button>
          </div>
        </div>
      </div>

      {subvista === 'cobertura' ? (
        <>
          {/* Resumen cuantitativo tabular */}
          <div className="bg-paper border border-petrol/12 rounded-2xl shadow-xs overflow-hidden grid grid-cols-1 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-petrol/12">
            <div className="p-5">
              <div className="flex items-center justify-between text-xs font-medium text-petrol-subtle">
                <span>Objetivos cubiertos ({gradoActivo}.º)</span>
                <span className="font-mono tabular-nums font-bold text-petrol bg-aqua-soft px-2 py-0.5 rounded-md">
                  {porcentajeCobertura}%
                </span>
              </div>
              <div className="mt-1 text-2xl font-bold text-petrol font-mono tabular-nums">
                {totalCubiertos} / {totalObjetivos}
              </div>
              <div className="mt-2 h-1.5 w-full bg-aqua/40 rounded-full overflow-hidden">
                <div
                  className="h-full bg-petrol transition-all"
                  style={{ width: `${porcentajeCobertura}%` }}
                />
              </div>
            </div>
            <div className="p-5">
              <div className="text-xs font-medium text-petrol-subtle">
                Planes listos ({gradoActivo}.º / Total)
              </div>
              <div className="mt-1 text-2xl font-bold text-petrol font-mono tabular-nums">
                {planesListos} / {planesGrado.length}
              </div>
            </div>
            <div className="p-5">
              <div className="text-xs font-medium text-petrol-subtle">
                Semanas secuenciadas
              </div>
              <div className="mt-1 text-2xl font-bold text-petrol font-mono tabular-nums">
                {totalSemanasPlanificadas} sem.
              </div>
            </div>
            <div className="p-5">
              <div className="text-xs font-medium text-petrol-subtle">
                Carga horaria ({asignaturasDelGrado.length} materias)
              </div>
              <div className="mt-1 text-2xl font-bold text-petrol font-mono tabular-nums">
                {totalHorasSemanales} h/sem
              </div>
            </div>
          </div>

          {/* Tabla de cobertura por asignatura y trimestre */}
          <div className="bg-paper border border-petrol/12 rounded-2xl shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-petrol/20 bg-aqua text-xs font-bold text-petrol">
                    <th className="py-3 px-4">Asignatura</th>
                    <th className="py-3 px-4 text-right">Horas/Sem</th>
                    <th className="py-3 px-4 text-center">I Trimestre</th>
                    <th className="py-3 px-4 text-center">II Trimestre</th>
                    <th className="py-3 px-4 text-center">III Trimestre</th>
                    <th className="py-3 px-4 text-right">Avance Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-petrol/15 text-sm">
                  {asignaturasDelGrado.map((asig) => {
                    const objsAsig = objetivosGrado.filter(
                      (o) => o.asignaturaId === asig.id
                    );
                    const cubiertosAsig = objsAsig.filter((o) =>
                      objetivosPlanificadosIds.has(o.id)
                    ).length;

                    return (
                      <tr key={asig.id} className="hover:bg-aqua/15 transition-colors">
                        <td className="py-3 px-4">
                          <div className="font-semibold text-petrol">
                            {asig.nombre}
                          </div>
                          <div className="text-xs text-petrol-subtle">
                            {getAreasAsignatura(asig, gradoActivo).length} áreas: {getAreasAsignatura(asig, gradoActivo).join(' · ')}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-petrol-muted">
                          {getHorasAsignatura(asig, gradoActivo)} h
                        </td>
                        {([1, 2, 3] as Trimestre[]).map((t) => {
                          const objsTrim = objsAsig.filter((o) => o.trimestre === t);
                          const cubiertosTrim = objsTrim.filter((o) =>
                            objetivosPlanificadosIds.has(o.id)
                          ).length;
                          const completo =
                            objsTrim.length > 0 && cubiertosTrim === objsTrim.length;

                          return (
                            <td key={t} className="py-3 px-4 text-center">
                              <button
                                type="button"
                                onClick={() => onAbrirFiltroCatalogo(gradoActivo, asig.id, t)}
                                className={`inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded-xl text-xs font-mono tabular-nums border transition-colors ${
                                  completo
                                    ? 'border-petrol bg-petrol text-cream hover:bg-petrol-hover'
                                    : cubiertosTrim > 0
                                      ? 'border-petrol/15 bg-aqua text-petrol font-semibold hover:bg-aqua-hover'
                                      : 'border-petrol/15 bg-cream text-petrol hover:bg-aqua/35'
                                }`}
                              >
                                {completo && <CheckCircle2 className="w-3.5 h-3.5 text-aqua" />}
                                <span>
                                  {cubiertosTrim}/{objsTrim.length}
                                </span>
                                <ArrowUpRight className="w-3 h-3 opacity-80" />
                              </button>
                            </td>
                          );
                        })}
                        <td className="py-3 px-4 text-right font-mono tabular-nums font-bold text-petrol">
                          {objsAsig.length > 0
                            ? Math.round((cubiertosAsig / objsAsig.length) * 100)
                            : 0}
                          %
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Desglose completo por todas las áreas de cada asignatura */}
          <div className="bg-paper border border-petrol/12 rounded-2xl shadow-xs p-5 sm:p-6 space-y-4">
            <div className="border-b border-petrol/12 pb-3">
              <h2 className="text-base font-bold text-petrol">
                Cobertura por Áreas Oficiales de Cada Asignatura
              </h2>
              <p className="text-xs text-petrol-subtle mt-0.5">
                Verificación curricular de todas las áreas contempladas en cada materia de {gradoActivo}.º grado.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {asignaturasDelGrado.map((asig) => (
                <div key={asig.id} className="space-y-2 border-b border-petrol/10 pb-4 last:border-b-0">
                  <div className="text-sm font-bold text-petrol">
                    {asig.nombre}
                  </div>
                  <div className="space-y-1.5">
                    {getAreasAsignatura(asig, gradoActivo).map((area) => {
                      const objsArea = objetivosGrado.filter(
                        (o) => o.asignaturaId === asig.id && o.area === area
                      );
                      const cubiertosArea = objsArea.filter((o) =>
                        objetivosPlanificadosIds.has(o.id)
                      ).length;

                      return (
                        <div
                          key={area}
                          className="flex items-center justify-between gap-3 text-xs text-petrol-muted"
                        >
                          <span className="truncate">{area}</span>
                          <span
                            className={`font-mono tabular-nums shrink-0 ${
                              cubiertosArea > 0
                                ? 'text-petrol bg-aqua-soft px-2 py-0.5 rounded-md font-semibold'
                                : 'text-petrol-subtle'
                            }`}
                          >
                            {cubiertosArea}/{objsArea.length} plan.
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="space-y-6">
          {/* Controles del horario semanal */}
          <div className="bg-paper border border-petrol/12 rounded-2xl shadow-xs p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-petrol">
                <Calendar className="w-4 h-4 text-petrol" />
                <span>Horario Semanal · {perfil.grado || `${gradoActivo}.º Grado`} ({perfil.seccion})</span>
              </div>

              <select
                value={horario.turno}
                onChange={(e) =>
                  onGuardarHorario({
                    ...horario,
                    turno: e.target.value as 'Matutina' | 'Vespertina',
                  })
                }
                className="min-h-[40px] px-3 py-1.5 text-xs font-medium border border-petrol/20 rounded-xl bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
              >
                <option value="Matutina">Jornada Matutina</option>
                <option value="Vespertina">Jornada Vespertina</option>
              </select>

              <select
                value={horario.duracionBloqueMin}
                onChange={(e) =>
                  onGuardarHorario({
                    ...horario,
                    duracionBloqueMin: Number(e.target.value) as 40 | 45,
                  })
                }
                className="min-h-[40px] px-3 py-1.5 text-xs font-medium border border-petrol/20 rounded-xl bg-cream text-petrol font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-petrol"
              >
                <option value={45}>Bloques de 45 min</option>
                <option value={40}>Bloques de 40 min</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onGuardarHorario(
                    generarHorarioPorGrado(
                      gradoActivo,
                      horario.turno,
                      horario.duracionBloqueMin
                    )
                  )
                }
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-semibold text-petrol bg-aqua border border-petrol/15 rounded-xl hover:bg-aqua-hover active:scale-[0.98] transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Aplicar horario oficial ({gradoActivo}.º grado)</span>
              </button>
              <button
                type="button"
                onClick={() => exportarHorarioPDF(horario, perfil)}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-2 text-xs font-semibold text-cream bg-petrol rounded-xl hover:bg-petrol-hover active:scale-[0.98] transition-all"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>Exportar Horario PDF</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  void exportarHorarioDOCX(horario, perfil).catch(() => undefined);
                }}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 text-xs font-semibold text-petrol bg-cream border border-petrol/20 rounded-xl hover:bg-aqua-soft active:scale-[0.98] transition-all"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Word (.docx)</span>
              </button>
            </div>
          </div>

          {/* Cuadrícula de Horario Lunes a Viernes */}
          <div className="bg-paper border border-petrol/12 rounded-2xl shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-petrol/20 bg-aqua text-xs font-bold text-petrol">
                    <th className="py-3 px-4 w-36">Bloque / Hora</th>
                    {DIAS_SEMANA.map((dia) => (
                      <th key={dia} className="py-3 px-3">
                        {dia}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-petrol/15 text-xs">
                  {[0, 1, 2].map((slotIdx) => (
                    <tr key={slotIdx}>
                      <td className="py-2.5 px-4 font-mono tabular-nums text-petrol-muted bg-aqua/20">
                        <div className="font-semibold text-petrol">
                          Bloque {slotIdx + 1}
                        </div>
                        <div>{horasLabels[slotIdx]}</div>
                      </td>
                      {DIAS_SEMANA.map((dia) => (
                        <td key={dia} className="py-2 px-2">
                          <select
                            value={horario.bloques[dia][slotIdx] || 'libre'}
                            onChange={(e) =>
                              cambiarBloque(
                                dia,
                                slotIdx,
                                e.target.value as BloqueActividad
                              )
                            }
                            className="w-full min-h-[38px] px-2 py-2 text-xs border border-petrol/20 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                          >
                            {OPCIONES_BLOQUE.filter(
                              (opt) =>
                                opt !== 'tecnologia' ||
                                gradoActivo >= 3 ||
                                (horario.bloques[dia][slotIdx] || 'libre') === 'tecnologia'
                            ).map((opt) => (
                              <option key={opt} value={opt}>
                                {ETIQUETAS_BLOQUE[opt]}
                              </option>
                            ))}
                          </select>
                        </td>
                      ))}
                    </tr>
                  ))}

                  {/* Recreo oficial */}
                  <tr className="bg-aqua/45 text-petrol">
                    <td className="py-2 px-4 font-mono tabular-nums font-semibold">
                      {horario.turno === 'Matutina' ? '9:15 – 9:45' : '2:45 – 3:15'}
                    </td>
                    <td
                      colSpan={5}
                      className="py-2 px-4 text-center font-semibold text-petrol"
                    >
                      Merienda Escolar y Recreo Supervisado (30 minutos)
                    </td>
                  </tr>

                  {[3, 4, 5, 6].map((slotIdx) => (
                    <tr key={slotIdx}>
                      <td className="py-2.5 px-4 font-mono tabular-nums text-petrol-muted bg-aqua/20">
                        <div className="font-semibold text-petrol">
                          Bloque {slotIdx + 1}
                        </div>
                        <div>{horasLabels[slotIdx]}</div>
                      </td>
                      {DIAS_SEMANA.map((dia) => (
                        <td key={dia} className="py-2 px-2">
                          <select
                            value={horario.bloques[dia][slotIdx] || 'libre'}
                            onChange={(e) =>
                              cambiarBloque(
                                dia,
                                slotIdx,
                                e.target.value as BloqueActividad
                              )
                            }
                            className="w-full min-h-[38px] px-2 py-2 text-xs border border-petrol/20 rounded-lg bg-cream text-petrol focus:outline-none focus:ring-2 focus:ring-petrol"
                          >
                            {OPCIONES_BLOQUE.filter(
                              (opt) =>
                                opt !== 'tecnologia' ||
                                gradoActivo >= 3 ||
                                (horario.bloques[dia][slotIdx] || 'libre') === 'tecnologia'
                            ).map((opt) => (
                              <option key={opt} value={opt}>
                                {ETIQUETAS_BLOQUE[opt]}
                              </option>
                            ))}
                          </select>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Verificación automática de carga horaria semanal */}
          <div className="bg-paper border border-petrol/12 rounded-2xl shadow-xs p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-petrol">
                Balance de Horas Semanales Asignadas vs. Plan de Estudio MEDUCA ({gradoActivo}.º Grado)
              </h2>
              <span className="text-xs font-mono tabular-nums text-petrol-subtle">
                Total plan oficial (sin Inglés): {totalHorasSemanales} h/sem
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {asignaturasDelGrado.map((asig) => {
                const asignadas = contarBloquesAsignatura(asig.id);
                const requeridas = getHorasAsignatura(asig, gradoActivo);
                const coincide = asignadas === requeridas;
                return (
                  <div
                    key={asig.id}
                    className={`border rounded-xl p-3 flex items-center justify-between gap-2 ${
                      coincide
                        ? 'bg-aqua-soft/50 border-petrol/12'
                        : 'bg-amber-50 border-amber-300'
                    }`}
                  >
                    <span className="text-xs font-medium text-petrol truncate">
                      {asig.nombre}
                    </span>
                    <span
                      className={`text-xs font-mono tabular-nums font-bold shrink-0 ${
                        coincide ? 'text-petrol' : 'text-amber-900'
                      }`}
                    >
                      {asignadas}/{requeridas} h
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
