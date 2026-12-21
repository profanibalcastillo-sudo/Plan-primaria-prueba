import React, { useState } from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Plus,
  Sparkles,
  Target,
  Trash2,
  AlertCircle,
  Layers,
} from 'lucide-react';
import { TemaSemanal, Trimestre } from '../types/meduca';

interface WeeklyThemeViewProps {
  area: string;
  asignaturaNombre: string;
  grado: string;
  trimestre: Trimestre;
  anioLectivo: string;
  numeroSemana: number;
  totalSemanas: number;
  fechaRango: string;
  temaActual: TemaSemanal;
  temasDesglosados: TemaSemanal[];
  requiereSugerenciaIA: boolean;
  optimizandoIA: boolean;
  avisoIA: string | null;
  onCambiarSemana: (sem: number) => void;
  onActualizarTema: (tema: TemaSemanal) => void;
  onOptimizarConIA: () => void;
}

const ETIQUETA_ORIGEN: Record<'separadores' | 'gemini' | 'cache', string> = {
  separadores: 'Desglose por separadores',
  cache: 'Caché local',
  gemini: 'Optimizado con IA',
};

export const WeeklyThemeView: React.FC<WeeklyThemeViewProps> = ({
  area,
  asignaturaNombre,
  grado,
  trimestre,
  anioLectivo,
  numeroSemana,
  totalSemanas,
  fechaRango,
  temaActual,
  temasDesglosados,
  requiereSugerenciaIA,
  optimizandoIA,
  avisoIA,
  onCambiarSemana,
  onActualizarTema,
  onOptimizarConIA,
}) => {
  const [nuevoIndicador, setNuevoIndicador] = useState('');

  const semanaSegura = Math.max(1, Math.min(totalSemanas, numeroSemana));
  const origen = temaActual.origen || 'separadores';

  const obtenerTemaDeSemana = (sem: number): TemaSemanal | undefined =>
    temasDesglosados.find((t) => t.semanasAsignadas?.includes(sem)) ||
    temasDesglosados[Math.min(temasDesglosados.length - 1, Math.max(0, sem - 1))];

  const actualizarCampo = <K extends keyof TemaSemanal>(campo: K, valor: TemaSemanal[K]) => {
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
      aria-label="Planeamiento semanal por tema"
      className="bg-paper border border-petrol/15 rounded-2xl shadow-sm overflow-hidden"
    >
      {/* Cabecera: Área -> Tema de la semana */}
      <div className="bg-aqua text-petrol px-5 py-4 border-b border-petrol/15">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-wide text-petrol/80">
              <span className="inline-flex items-center gap-1">
                <Layers className="w-3.5 h-3.5" />
                {asignaturaNombre} · {grado}
              </span>
              <span aria-hidden="true">•</span>
              <span>{trimestre} Trimestre {anioLectivo}</span>
              <span aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {fechaRango}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2">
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
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="px-2.5 py-1 rounded-lg bg-cream/85 border border-petrol/15 text-[11px] font-bold text-petrol">
              {ETIQUETA_ORIGEN[origen]}
            </span>
            <button
              type="button"
              onClick={onOptimizarConIA}
              disabled={optimizandoIA}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-petrol hover:bg-petrol-hover disabled:opacity-60 text-cream text-xs font-bold transition-colors cursor-pointer"
              title={
                requiereSugerenciaIA
                  ? 'Se detectó contenido extenso o sin separadores claros; la IA puede refinar el desglose.'
                  : 'Reorganizar los temas del trimestre con IA y guardar en caché local.'
              }
            >
              <Sparkles className="w-3.5 h-3.5" />
              {optimizandoIA ? 'Desglosando…' : 'Optimizar desglose con IA'}
            </button>
          </div>
        </div>

        {/* Selector dinámico de semanas (1..totalSemanas) */}
        <div className="mt-4 pt-3 border-t border-petrol/15 flex flex-col sm:flex-row sm:items-center gap-2">
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onCambiarSemana(Math.max(1, semanaSegura - 1))}
              disabled={semanaSegura <= 1}
              aria-label="Semana anterior"
              className="p-1.5 rounded-lg bg-cream/85 hover:bg-cream disabled:opacity-40 border border-petrol/15 text-petrol transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onCambiarSemana(Math.min(totalSemanas, semanaSegura + 1))}
              disabled={semanaSegura >= totalSemanas}
              aria-label="Semana siguiente"
              className="p-1.5 rounded-lg bg-cream/85 hover:bg-cream disabled:opacity-40 border border-petrol/15 text-petrol transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <select
            aria-label="Seleccionar semana y tema"
            value={semanaSegura}
            onChange={(e) => onCambiarSemana(Number(e.target.value) || 1)}
            className="flex-1 min-w-0 px-3 py-1.5 rounded-lg bg-cream border border-petrol/20 text-sm font-semibold text-petrol focus:outline-none focus:ring-2 focus:ring-petrol/30"
          >
            {Array.from({ length: totalSemanas }, (_, idx) => {
              const num = idx + 1;
              const temaDeSem = obtenerTemaDeSemana(num);
              const etiquetaTema = temaDeSem?.titulo
                ? `Tema ${temaDeSem.numero}: ${temaDeSem.titulo}`
                : `Semana ${num}`;
              return (
                <option key={num} value={num}>
                  Semana {num} de {totalSemanas} — {etiquetaTema}
                </option>
              );
            })}
          </select>
        </div>
      </div>

      {/* Avisos */}
      {(avisoIA || (requiereSugerenciaIA && origen === 'separadores')) && (
        <div className="px-5 py-3 bg-aqua-soft border-b border-petrol/15 flex items-start gap-2.5 text-xs text-petrol">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-petrol" />
          <p className="leading-relaxed">
            {avisoIA ||
              'Este trimestre contiene pocos separadores explícitos para la cantidad de semanas configurada. El desglose actual se generó automáticamente en modo offline; si deseas afinarlo, pulsa «Optimizar desglose con IA».'}
          </p>
        </div>
      )}

      {/* Cuerpo: Tema editable -> Objetivo específico -> C / P / A -> Indicadores alineados */}
      <div className="p-5 space-y-5 bg-paper">
        {/* Título del tema */}
        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-petrol-muted mb-1.5">
            <BookOpen className="w-3.5 h-3.5 text-petrol" />
            Tema asignado a la Semana {semanaSegura}
          </label>
          <input
            type="text"
            value={temaActual.titulo}
            onChange={(e) => actualizarCampo('titulo', e.target.value)}
            placeholder="Título del tema de esta semana"
            className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-petrol/15 text-sm font-bold text-petrol placeholder:text-petrol-subtle focus:outline-none focus:ring-2 focus:ring-aqua-hover"
          />
        </div>

        {/* Objetivo específico del tema */}
        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-petrol-muted mb-1.5">
            <Target className="w-3.5 h-3.5 text-petrol" />
            Objetivo específico del tema (no el general del trimestre)
          </label>
          <textarea
            rows={2}
            value={temaActual.objetivoEspecifico}
            onChange={(e) => actualizarCampo('objetivoEspecifico', e.target.value)}
            placeholder="Describe el objetivo específico correspondiente únicamente a este tema semanal…"
            className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-petrol/15 text-sm text-petrol placeholder:text-petrol-subtle focus:outline-none focus:ring-2 focus:ring-aqua-hover resize-y"
          />
        </div>

        {/* Saberes alineados: Conceptual / Procedimental / Actitudinal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-cream border border-petrol/15 rounded-xl p-3.5">
            <label className="block text-xs font-extrabold uppercase tracking-wide text-petrol mb-2">
              Conceptual
            </label>
            <textarea
              rows={4}
              value={temaActual.contenidoConceptual}
              onChange={(e) => actualizarCampo('contenidoConceptual', e.target.value)}
              placeholder="Concepto específico de esta semana…"
              className="w-full px-3 py-2 rounded-lg bg-paper border border-petrol/15 text-sm text-petrol placeholder:text-petrol-subtle focus:outline-none focus:ring-2 focus:ring-aqua-hover resize-y"
            />
          </div>

          <div className="bg-cream border border-petrol/15 rounded-xl p-3.5">
            <label className="block text-xs font-extrabold uppercase tracking-wide text-petrol mb-2">
              Procedimental
            </label>
            <textarea
              rows={4}
              value={temaActual.contenidoProcedimental}
              onChange={(e) => actualizarCampo('contenidoProcedimental', e.target.value)}
              placeholder="Habilidad o procedimiento de esta semana…"
              className="w-full px-3 py-2 rounded-lg bg-paper border border-petrol/15 text-sm text-petrol placeholder:text-petrol-subtle focus:outline-none focus:ring-2 focus:ring-aqua-hover resize-y"
            />
          </div>

          <div className="bg-cream border border-petrol/15 rounded-xl p-3.5">
            <label className="block text-xs font-extrabold uppercase tracking-wide text-petrol mb-2">
              Actitudinal
            </label>
            <textarea
              rows={4}
              value={temaActual.contenidoActitudinal}
              onChange={(e) => actualizarCampo('contenidoActitudinal', e.target.value)}
              placeholder="Actitud o valor vinculado a este tema…"
              className="w-full px-3 py-2 rounded-lg bg-paper border border-petrol/15 text-sm text-petrol placeholder:text-petrol-subtle focus:outline-none focus:ring-2 focus:ring-aqua-hover resize-y"
            />
          </div>
        </div>

        {/* Indicadores de logro alineados al tema */}
        <div className="bg-cream border border-petrol/15 rounded-xl p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h4 className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-petrol">
              <CheckCircle2 className="w-4 h-4 text-petrol" />
              Indicadores de logro de este tema ({temaActual.indicadores.length})
            </h4>
            {temaActual.semanasAsignadas?.length > 1 && (
              <span className="text-[11px] font-semibold text-petrol-muted">
                Tema asignado a las semanas: {temaActual.semanasAsignadas.join(', ')}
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
                    className="flex-1 min-w-0 px-3 py-1.5 rounded-lg bg-paper border border-petrol/15 text-sm text-petrol focus:outline-none focus:ring-2 focus:ring-aqua-hover resize-y"
                  />
                  <button
                    type="button"
                    onClick={() => eliminarIndicador(idx)}
                    aria-label={`Eliminar indicador ${idx + 1}`}
                    className="mt-1 p-1.5 rounded-lg text-petrol-subtle hover:text-petrol hover:bg-aqua-soft transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="mt-3 flex flex-col sm:flex-row gap-2">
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
              className="flex-1 px-3 py-2 rounded-lg bg-paper border border-petrol/15 text-sm text-petrol placeholder:text-petrol-subtle focus:outline-none focus:ring-2 focus:ring-aqua-hover"
            />
            <button
              type="button"
              onClick={agregarIndicador}
              disabled={!nuevoIndicador.trim()}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-aqua hover:bg-aqua-hover disabled:opacity-50 border border-petrol/15 text-petrol text-xs font-bold transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Agregar indicador
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
