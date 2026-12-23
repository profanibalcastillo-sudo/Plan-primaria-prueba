import React, { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ClipboardCheck,
  Compass,
  GitBranch,
  Layers,
  Plus,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { GradoId, SemanaPlan, TemaSemanal, Trimestre } from '../types/meduca';
import {
  META_NIVEL_COMPLEJIDAD,
  NivelComplejidad,
  PERFILES_COGNITIVOS_POR_GRADO,
} from '../utils/cognitiveProgression';

interface WeeklyThemeViewProps {
  area: string;
  asignaturaNombre: string;
  grado: string;
  gradoNumero?: number;
  trimestre: Trimestre;
  anioLectivo: string;
  numeroSemana: number;
  totalSemanas: number;
  fechaRango: string;
  temaActual: TemaSemanal;
  temasDesglosados: TemaSemanal[];
  semanaActual?: SemanaPlan;
  requiereSugerenciaIA: boolean;
  optimizandoIA: boolean;
  avisoIA: string | null;
  onCambiarSemana: (sem: number) => void;
  onActualizarTema: (tema: TemaSemanal) => void;
  onOptimizarConIA: () => void;
}

const ETIQUETA_ORIGEN: Record<
  'catalogo' | 'separadores' | 'gemini' | 'cache',
  string
> = {
  catalogo: 'Catálogo MEDUCA',
  separadores: 'Desglose por separadores',
  cache: 'Caché local',
  gemini: 'Optimizado con IA',
};

const CLASE_NIVEL_CHIP: Record<NivelComplejidad, string> = {
  1: 'bg-cream text-petrol border-petrol/20',
  2: 'bg-aqua-soft text-petrol border-petrol/25',
  3: 'bg-aqua text-petrol border-petrol/35',
  4: 'bg-petrol text-cream border-petrol',
};

function extraerNumeroGrado(gradoStr: string, gradoNumero?: number): GradoId {
  if (typeof gradoNumero === 'number' && gradoNumero >= 1 && gradoNumero <= 6) {
    return Math.round(gradoNumero) as GradoId;
  }
  const match = (gradoStr || '').match(/[1-6]/);
  return (match ? Number(match[0]) : 1) as GradoId;
}

export const WeeklyThemeView: React.FC<WeeklyThemeViewProps> = ({
  area,
  asignaturaNombre,
  grado,
  gradoNumero,
  trimestre,
  anioLectivo,
  numeroSemana,
  totalSemanas,
  fechaRango,
  temaActual,
  temasDesglosados,
  semanaActual,
  requiereSugerenciaIA,
  optimizandoIA,
  avisoIA,
  onCambiarSemana,
  onActualizarTema,
  onOptimizarConIA,
}) => {
  const [nuevoIndicador, setNuevoIndicador] = useState('');

  const semanaSegura = Math.max(1, Math.min(totalSemanas, numeroSemana));
  const gradoId = extraerNumeroGrado(grado, gradoNumero);
  const perfilEdad = PERFILES_COGNITIVOS_POR_GRADO[gradoId];
  const origen =
    temaActual.origen ||
    (temaActual.origenCatalogo || semanaActual?.origenCatalogo
      ? 'catalogo'
      : 'separadores');

  const nivelActual: NivelComplejidad =
    temaActual.nivelComplejidad || semanaActual?.nivelComplejidad || 1;
  const metaNivel = META_NIVEL_COMPLEJIDAD[nivelActual];
  const etapaCognitiva =
    temaActual.etapaCognitiva ||
    semanaActual?.etapaCognitiva ||
    metaNivel.descripcion;
  const faseProgresion =
    temaActual.faseProgresion || semanaActual?.faseProgresion || '';
  const conexionAnterior =
    temaActual.conexionAnterior || semanaActual?.conexionAnterior || '';
  const subtemaValor =
    temaActual.subtema ?? semanaActual?.subtema ?? '';

  const minInicio = semanaActual?.minutosInicio ?? 10;
  const minDesarrollo = semanaActual?.minutosDesarrollo ?? 25;
  const minCierre = semanaActual?.minutosCierre ?? 10;
  const totalMinSesion = minInicio + minDesarrollo + minCierre;

  const inicioTexto = temaActual.inicio ?? semanaActual?.inicio ?? '';
  const desarrolloTexto =
    temaActual.desarrollo ?? semanaActual?.desarrollo ?? '';
  const cierreTexto = temaActual.cierre ?? semanaActual?.cierre ?? '';
  const evidenciaTexto = temaActual.evidencia ?? semanaActual?.evidencia ?? '';
  const tipoEvidencia =
    temaActual.tipoEvidencia ?? semanaActual?.tipoEvidencia ?? 'Desempeño';
  const criterioTexto = temaActual.criterio ?? semanaActual?.criterio ?? '';
  const instrumentoTexto =
    temaActual.instrumento ?? semanaActual?.instrumento ?? 'Lista de cotejo';

  const progresoPct = Math.round((semanaSegura / Math.max(1, totalSemanas)) * 100);

  const obtenerTemaDeSemana = (sem: number): TemaSemanal | undefined =>
    temasDesglosados.find((t) => t.semanasAsignadas?.includes(sem)) ||
    temasDesglosados[Math.min(temasDesglosados.length - 1, Math.max(0, sem - 1))];

  const actualizarCampo = <K extends keyof TemaSemanal>(
    campo: K,
    valor: TemaSemanal[K]
  ) => {
    onActualizarTema({
      ...temaActual,
      [campo]: valor,
    });
  };

  const actualizarIndicador = (index: number, valor: string) => {
    const copia = [...temaActual.indicadores];
    copia[index] = valor;
    actualizarCampo('indicadores', copia);
  };

  const eliminarIndicador = (index: number) => {
    const copia = temaActual.indicadores.filter((_, idx) => idx !== index);
    actualizarCampo('indicadores', copia);
  };

  const agregarIndicador = () => {
    const limpio = nuevoIndicador.trim();
    if (!limpio) return;
    actualizarCampo('indicadores', [...temaActual.indicadores, limpio]);
    setNuevoIndicador('');
  };

  return (
    <section
      aria-label="Planeamiento semanal por tema y progresión cognitiva"
      className="bg-paper border border-petrol/12 rounded-2xl shadow-xs overflow-hidden"
    >
      {/* Cabecera aqua (texto siempre petrol) */}
      <div className="bg-aqua text-petrol px-5 py-4 border-b border-petrol/12">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-wide text-petrol/85">
              <span className="inline-flex items-center gap-1">
                <Layers className="w-3.5 h-3.5" />
                {asignaturaNombre} · {grado}
              </span>
              <span aria-hidden="true">•</span>
              <span>
                {trimestre} Trimestre {anioLectivo}
              </span>
              <span aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {fechaRango}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-petrol/80">
                Área:
              </span>
              <span className="text-sm font-bold text-petrol">
                {area || 'Área curricular'}
              </span>
            </div>

            <h3 className="mt-1 text-lg sm:text-xl font-extrabold text-petrol leading-snug">
              Semana {semanaSegura} de {totalSemanas} — Tema {temaActual.numero}:{' '}
              {temaActual.titulo || 'Sin título'}
            </h3>

            {subtemaValor && (
              <p className="mt-0.5 text-sm font-semibold text-petrol/90">
                Subtema: {subtemaValor}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="px-2.5 py-1 rounded-lg bg-cream border border-petrol/20 text-[11px] font-bold text-petrol">
              {ETIQUETA_ORIGEN[origen]}
            </span>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-extrabold ${CLASE_NIVEL_CHIP[nivelActual]}`}
              title={metaNivel.descripcion}
            >
              <TrendingUp className="w-3 h-3" />
              {metaNivel.corto} · {metaNivel.etiqueta}
            </span>
            <button
              type="button"
              onClick={onOptimizarConIA}
              disabled={optimizandoIA}
              className="no-print inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-petrol hover:bg-petrol-hover disabled:opacity-60 text-cream text-xs font-bold active:scale-[0.98] transition-all cursor-pointer"
              title={
                requiereSugerenciaIA
                  ? 'Se detectó contenido extenso o sin separadores claros; la IA puede refinar la secuencia.'
                  : 'Reorganizar los temas del trimestre con IA y guardar en caché local.'
              }
            >
              <Sparkles className="w-3.5 h-3.5" />
              {optimizandoIA ? 'Optimizando…' : 'Optimizar con IA'}
            </button>
          </div>
        </div>

        {/* Barra de progresión del trimestre */}
        <div className="mt-4 pt-3 border-t border-petrol/12 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-petrol">
            <span className="inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              Progresión: Semana {semanaSegura} de {totalSemanas} ({progresoPct}%)
            </span>
            <span className="text-petrol/85 font-semibold">
              {faseProgresion ? `${faseProgresion} · ` : ''}
              {etapaCognitiva}
            </span>
          </div>

          <div
            className="w-full h-2 rounded-full bg-cream/90 border border-petrol/15 overflow-hidden"
            role="progressbar"
            aria-valuenow={progresoPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Avance semanal ${progresoPct}%`}
          >
            <div
              className="h-full bg-petrol transition-all duration-300"
              style={{ width: `${progresoPct}%` }}
            />
          </div>

          {/* Mapa visual de semanas (chips navegables) */}
          <div className="no-print flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-1.5 pt-0.5 pb-1">
            {Array.from({ length: totalSemanas }, (_, idx) => {
              const num = idx + 1;
              const temaSem = obtenerTemaDeSemana(num);
              const nivelSem: NivelComplejidad = temaSem?.nivelComplejidad || 1;
              const activa = num === semanaSegura;
              const completada = num < semanaSegura;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => onCambiarSemana(num)}
                  title={`Semana ${num}: ${temaSem?.titulo || 'Sin título'} (${META_NIVEL_COMPLEJIDAD[nivelSem].etiqueta})`}
                  className={`whitespace-nowrap shrink-0 min-h-[32px] px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-all active:scale-[0.97] cursor-pointer ${
                    activa
                      ? 'bg-petrol text-cream border-petrol shadow-xs'
                      : completada
                        ? 'bg-cream text-petrol border-petrol/30 hover:bg-aqua-soft'
                        : 'bg-cream/65 text-petrol/85 border-petrol/15 hover:bg-cream'
                  }`}
                >
                  S{num}{' '}
                  <span
                    className={
                      activa
                        ? 'text-aqua font-semibold'
                        : 'text-petrol/65 font-semibold'
                    }
                  >
                    N{nivelSem}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Controles prev / select / next */}
          <div className="no-print flex flex-col sm:flex-row sm:items-center gap-2 pt-1">
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onCambiarSemana(Math.max(1, semanaSegura - 1))}
                disabled={semanaSegura <= 1}
                aria-label="Semana anterior"
                className="h-10 w-10 flex items-center justify-center rounded-xl bg-cream hover:bg-aqua-soft disabled:opacity-40 border border-petrol/12 text-petrol transition-all active:scale-[0.96] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onCambiarSemana(Math.min(totalSemanas, semanaSegura + 1))
                }
                disabled={semanaSegura >= totalSemanas}
                aria-label="Semana siguiente"
                className="h-10 w-10 flex items-center justify-center rounded-xl bg-cream hover:bg-aqua-soft disabled:opacity-40 border border-petrol/12 text-petrol transition-all active:scale-[0.96] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <select
              aria-label="Seleccionar semana y tema"
              value={semanaSegura}
              onChange={(e) => onCambiarSemana(Number(e.target.value) || 1)}
              className="flex-1 min-w-0 min-h-[40px] px-3 py-1.5 rounded-xl bg-cream border border-petrol/15 text-sm font-semibold text-petrol focus:outline-none focus:ring-2 focus:ring-petrol/30"
            >
              {Array.from({ length: totalSemanas }, (_, idx) => {
                const num = idx + 1;
                const temaDeSem = obtenerTemaDeSemana(num);
                const nivelSem = temaDeSem?.nivelComplejidad || 1;
                const etiquetaTema = temaDeSem?.titulo
                  ? `Tema ${temaDeSem.numero}: ${temaDeSem.titulo}`
                  : `Semana ${num}`;
                return (
                  <option key={num} value={num}>
                    Semana {num} de {totalSemanas} [N{nivelSem}] — {etiquetaTema}
                  </option>
                );
              })}
            </select>
          </div>
        </div>
      </div>

      {/* Avisos */}
      {(avisoIA || (requiereSugerenciaIA && origen === 'separadores')) && (
        <div className="px-5 py-3 bg-aqua-soft border-b border-petrol/12 flex items-start gap-2.5 text-xs text-petrol">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-petrol" />
          <p className="leading-relaxed">
            {avisoIA ||
              'Este registro usa desglose por separadores porque no se encontraron unidades diferenciadas en el catálogo. Pulsa «Optimizar con IA» si deseas afinar la secuencia.'}
          </p>
        </div>
      )}

      {/* Cuerpo jerárquico: Adaptación edad → Conexión previa → Tema/Subtema → Objetivo → C/P/A → Indicador → Actividades → Evidencia */}
      <div className="p-5 space-y-5 bg-paper">
        {/* Perfil cognitivo y edad real */}
        <div className="rounded-xl bg-cream/70 border border-petrol/12 p-3.5 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-petrol">
          <div>
            <p className="font-extrabold uppercase tracking-wide text-petrol-muted">
              Desarrollo cognitivo ({grado})
            </p>
            <p className="mt-1 font-semibold text-petrol">
              {perfilEdad.edadAproximada} · {perfilEdad.etapaDesarrollo}
            </p>
          </div>
          <div>
            <p className="font-extrabold uppercase tracking-wide text-petrol-muted">
              Atención sostenida y ritmo
            </p>
            <p className="mt-1 font-semibold text-petrol">
              Bloques de {perfilEdad.atencionSostenidaMin} min · Pausa activa:{' '}
              {perfilEdad.pausaActivaSugerida}
            </p>
          </div>
          <div>
            <p className="font-extrabold uppercase tracking-wide text-petrol-muted">
              Enfoque pedagógico
            </p>
            <p className="mt-1 text-petrol/90 leading-snug">
              {perfilEdad.enfoqueAprendizaje}
            </p>
          </div>
        </div>

        {/* Conexión con la semana anterior */}
        {semanaSegura >= 2 && conexionAnterior && (
          <div className="rounded-xl bg-aqua-soft border border-petrol/12 px-4 py-3 flex items-start gap-2.5 text-xs text-petrol">
            <GitBranch className="w-4 h-4 mt-0.5 shrink-0 text-petrol" />
            <div>
              <span className="font-extrabold uppercase tracking-wide">
                Retoma de la semana anterior:{' '}
              </span>
              <span className="leading-relaxed">{conexionAnterior}</span>
            </div>
          </div>
        )}

        {/* Tema y Subtema */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-petrol-muted mb-1.5">
              <BookOpen className="w-3.5 h-3.5 text-petrol" />
              Tema (Semana {semanaSegura})
            </label>
            <input
              type="text"
              value={temaActual.titulo}
              onChange={(e) => actualizarCampo('titulo', e.target.value)}
              placeholder="Título del tema de esta semana"
              className="w-full min-h-[42px] px-3.5 py-2.5 rounded-xl bg-cream border border-petrol/12 text-sm font-bold text-petrol placeholder:text-petrol-subtle focus:outline-none focus:ring-2 focus:ring-aqua-hover"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-petrol-muted mb-1.5">
              <Layers className="w-3.5 h-3.5 text-petrol" />
              Subtema / foco específico
            </label>
            <input
              type="text"
              value={subtemaValor}
              onChange={(e) => actualizarCampo('subtema', e.target.value)}
              placeholder="Subtema concreto abordado esta semana"
              className="w-full min-h-[42px] px-3.5 py-2.5 rounded-xl bg-cream border border-petrol/12 text-sm font-semibold text-petrol placeholder:text-petrol-subtle focus:outline-none focus:ring-2 focus:ring-aqua-hover"
            />
          </div>
        </div>

        {/* Objetivo específico */}
        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-petrol-muted mb-1.5">
            <Target className="w-3.5 h-3.5 text-petrol" />
            Objetivo específico y alcanzable de la semana
          </label>
          <textarea
            rows={2}
            value={temaActual.objetivoEspecifico}
            onChange={(e) =>
              actualizarCampo('objetivoEspecifico', e.target.value)
            }
            placeholder="Describe el objetivo específico correspondiente únicamente a esta semana…"
            className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-petrol/12 text-sm text-petrol placeholder:text-petrol-subtle focus:outline-none focus:ring-2 focus:ring-aqua-hover resize-y"
          />
        </div>

        {/* Conceptual / Procedimental / Actitudinal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-cream/70 border border-petrol/12 rounded-xl p-3.5">
            <label className="block text-xs font-extrabold uppercase tracking-wide text-petrol mb-2">
              Conceptual
            </label>
            <textarea
              rows={4}
              value={temaActual.contenidoConceptual}
              onChange={(e) =>
                actualizarCampo('contenidoConceptual', e.target.value)
              }
              placeholder="Concepto específico de esta semana…"
              className="w-full px-3 py-2 rounded-xl bg-paper border border-petrol/12 text-sm text-petrol placeholder:text-petrol-subtle focus:outline-none focus:ring-2 focus:ring-aqua-hover resize-y"
            />
          </div>

          <div className="bg-cream/70 border border-petrol/12 rounded-xl p-3.5">
            <label className="block text-xs font-extrabold uppercase tracking-wide text-petrol mb-2">
              Procedimental
            </label>
            <textarea
              rows={4}
              value={temaActual.contenidoProcedimental}
              onChange={(e) =>
                actualizarCampo('contenidoProcedimental', e.target.value)
              }
              placeholder="Habilidad o procedimiento de esta semana…"
              className="w-full px-3 py-2 rounded-xl bg-paper border border-petrol/12 text-sm text-petrol placeholder:text-petrol-subtle focus:outline-none focus:ring-2 focus:ring-aqua-hover resize-y"
            />
          </div>

          <div className="bg-cream/70 border border-petrol/12 rounded-xl p-3.5">
            <label className="block text-xs font-extrabold uppercase tracking-wide text-petrol mb-2">
              Actitudinal
            </label>
            <textarea
              rows={4}
              value={temaActual.contenidoActitudinal}
              onChange={(e) =>
                actualizarCampo('contenidoActitudinal', e.target.value)
              }
              placeholder="Actitud o valor vinculado a este tema…"
              className="w-full px-3 py-2 rounded-xl bg-paper border border-petrol/12 text-sm text-petrol placeholder:text-petrol-subtle focus:outline-none focus:ring-2 focus:ring-aqua-hover resize-y"
            />
          </div>
        </div>

        {/* Indicadores de logro alineados */}
        <div className="bg-cream/70 border border-petrol/12 rounded-xl p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h4 className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-petrol">
              <CheckCircle2 className="w-4 h-4 text-petrol" />
              Indicador(es) de logro alineados ({temaActual.indicadores.length})
            </h4>
            {temaActual.semanasAsignadas?.length > 1 && (
              <span className="text-[11px] font-semibold text-petrol-muted">
                Unidad distribuida en semanas:{' '}
                {temaActual.semanasAsignadas.join(', ')}
              </span>
            )}
          </div>

          <div className="space-y-2">
            {temaActual.indicadores.length === 0 ? (
              <p className="text-xs italic text-petrol-subtle">
                Agrega al menos un indicador observable alineado a este tema.
              </p>
            ) : (
              temaActual.indicadores.map((ind, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <span className="mt-2.5 text-xs font-bold text-petrol-muted w-5 shrink-0 text-right">
                    {idx + 1}.
                  </span>
                  <textarea
                    rows={2}
                    value={ind}
                    onChange={(e) => actualizarIndicador(idx, e.target.value)}
                    className="flex-1 min-w-0 px-3 py-1.5 rounded-xl bg-paper border border-petrol/12 text-sm text-petrol focus:outline-none focus:ring-2 focus:ring-aqua-hover resize-y"
                  />
                  <button
                    type="button"
                    onClick={() => eliminarIndicador(idx)}
                    aria-label={`Eliminar indicador ${idx + 1}`}
                    className="no-print mt-1 h-9 w-9 flex items-center justify-center rounded-xl text-petrol-subtle hover:text-petrol hover:bg-aqua-soft transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="no-print mt-3 flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={nuevoIndicador}
              onChange={(e) => setNuevoIndicador(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  agregarIndicador();
                }
              }}
              placeholder="Añadir indicador alineado únicamente a este tema…"
              className="flex-1 min-h-[40px] px-3 py-2 rounded-xl bg-paper border border-petrol/12 text-sm text-petrol placeholder:text-petrol-subtle focus:outline-none focus:ring-2 focus:ring-aqua-hover"
            />
            <button
              type="button"
              onClick={agregarIndicador}
              disabled={!nuevoIndicador.trim()}
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-aqua hover:bg-aqua-hover disabled:opacity-50 border border-petrol/15 text-petrol text-xs font-bold active:scale-[0.98] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Agregar indicador
            </button>
          </div>
        </div>

        {/* Actividades de clase adaptadas a la edad (Inicio / Desarrollo / Cierre) */}
        <div className="bg-cream/70 border border-petrol/12 rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-petrol">
              <Clock className="w-4 h-4 text-petrol" />
              Actividades adaptadas a la edad ({totalMinSesion} min por sesión)
            </h4>
            <span className="text-[11px] font-semibold text-petrol-muted">
              Inicio {minInicio} min · Desarrollo {minDesarrollo} min · Cierre{' '}
              {minCierre} min
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div className="bg-paper border border-petrol/12 rounded-xl p-3">
              <label className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wide text-petrol mb-1.5">
                <span>Inicio</span>
                <span className="text-[11px] font-bold text-petrol-muted">
                  {minInicio} min
                </span>
              </label>
              <textarea
                rows={4}
                value={inicioTexto}
                onChange={(e) => actualizarCampo('inicio', e.target.value)}
                placeholder="Activación de saberes previos y motivación acorde a la edad…"
                className="w-full px-2.5 py-2 rounded-lg bg-cream border border-petrol/12 text-sm text-petrol focus:outline-none focus:ring-2 focus:ring-aqua-hover resize-y"
              />
            </div>

            <div className="bg-paper border border-petrol/12 rounded-xl p-3">
              <label className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wide text-petrol mb-1.5">
                <span>Desarrollo</span>
                <span className="text-[11px] font-bold text-petrol-muted">
                  {minDesarrollo} min
                </span>
              </label>
              <textarea
                rows={4}
                value={desarrolloTexto}
                onChange={(e) => actualizarCampo('desarrollo', e.target.value)}
                placeholder="Exploración concreta y práctica guiada del subtema…"
                className="w-full px-2.5 py-2 rounded-lg bg-cream border border-petrol/12 text-sm text-petrol focus:outline-none focus:ring-2 focus:ring-aqua-hover resize-y"
              />
            </div>

            <div className="bg-paper border border-petrol/12 rounded-xl p-3">
              <label className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wide text-petrol mb-1.5">
                <span>Cierre</span>
                <span className="text-[11px] font-bold text-petrol-muted">
                  {minCierre} min
                </span>
              </label>
              <textarea
                rows={4}
                value={cierreTexto}
                onChange={(e) => actualizarCampo('cierre', e.target.value)}
                placeholder="Síntesis, verificación del indicador y reflexión breve…"
                className="w-full px-2.5 py-2 rounded-lg bg-cream border border-petrol/12 text-sm text-petrol focus:outline-none focus:ring-2 focus:ring-aqua-hover resize-y"
              />
            </div>
          </div>
        </div>

        {/* Evidencia, tipo, criterio e instrumento */}
        <div className="bg-cream/70 border border-petrol/12 rounded-xl p-4 space-y-3">
          <h4 className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-petrol">
            <ClipboardCheck className="w-4 h-4 text-petrol" />
            Evidencia de aprendizaje y evaluación semanal
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wide text-petrol-muted mb-1">
                Evidencia observable
              </label>
              <textarea
                rows={2}
                value={evidenciaTexto}
                onChange={(e) => actualizarCampo('evidencia', e.target.value)}
                placeholder="Producto, desempeño o respuesta observable del estudiante…"
                className="w-full px-3 py-2 rounded-xl bg-paper border border-petrol/12 text-sm text-petrol focus:outline-none focus:ring-2 focus:ring-aqua-hover resize-y"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wide text-petrol-muted mb-1">
                Criterio alineado al indicador
              </label>
              <textarea
                rows={2}
                value={criterioTexto}
                onChange={(e) => actualizarCampo('criterio', e.target.value)}
                placeholder="Criterio observable para valorar la evidencia…"
                className="w-full px-3 py-2 rounded-xl bg-paper border border-petrol/12 text-sm text-petrol focus:outline-none focus:ring-2 focus:ring-aqua-hover resize-y"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wide text-petrol-muted mb-1">
                Tipo de evidencia
              </label>
              <select
                value={tipoEvidencia}
                onChange={(e) =>
                  actualizarCampo(
                    'tipoEvidencia',
                    e.target.value as 'Conocimiento' | 'Desempeño' | 'Producto'
                  )
                }
                className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-paper border border-petrol/12 text-sm font-semibold text-petrol focus:outline-none focus:ring-2 focus:ring-aqua-hover"
              >
                <option value="Conocimiento">Conocimiento</option>
                <option value="Desempeño">Desempeño</option>
                <option value="Producto">Producto</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wide text-petrol-muted mb-1">
                Instrumento de evaluación
              </label>
              <input
                type="text"
                value={instrumentoTexto}
                onChange={(e) => actualizarCampo('instrumento', e.target.value)}
                placeholder="Lista de cotejo, escala estimativa, rúbrica…"
                className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-paper border border-petrol/12 text-sm font-semibold text-petrol focus:outline-none focus:ring-2 focus:ring-aqua-hover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
