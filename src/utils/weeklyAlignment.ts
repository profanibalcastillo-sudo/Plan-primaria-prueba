import { CALENDARIO_ESCOLAR_2026, FASES_INDAGACION_ECBI } from '../data/catalogs';
import {
  construirSemanasRealesGrado1,
  getDistribucionMinutosReal,
} from '../data/grade1WeeklySequences';
import {
  construirActividadesAdecuadasEdad,
  evaluarComplejidadCognitiva,
  extraerUnidadesDelCatalogo,
  FASES_PROGRESION,
  NivelComplejidad,
  ordenarYDistribuirTemasPorProgresion,
  PERFILES_COGNITIVOS_POR_GRADO,
} from './cognitiveProgression';
import {
  GradoId,
  ObjetivoCurricular,
  RutaIndagacion,
  Saberes,
  SemanaPlan,
  SubjectId,
  TemaSemanal,
  Trimestre,
} from '../types/meduca';

export interface FocoSemanalAlineado {
  areaAlineada: string;
  contenidoConceptual: string;
  contenidoProcedimental: string;
  contenidoActitudinal: string;
  indicadorAlineado: string;
}

const TEMAS_CACHE_PREFIX = 'meduca_temas_cache_v2:';

const STOPWORDS_ES = new Set([
  'para', 'como', 'entre', 'sobre', 'desde', 'hasta', 'donde', 'cuando',
  'esta', 'este', 'estos', 'estas', 'unos', 'unas', 'cada', 'todo', 'toda',
  'todos', 'todas', 'con', 'sin', 'por', 'del', 'las', 'los', 'una', 'uno',
  'que', 'sus', 'mas', 'más', 'pero', 'sino', 'solo', 'sólo', 'ante', 'bajo',
  'tras', 'hacia', 'mediante', 'segun', 'según', 'traves', 'través', 'forma',
  'partir', 'nivel', 'grado', 'area', 'área', 'tema', 'uso', 'usos', 'tipo',
  'tipos', 'base', 'valor', 'ejemplo', 'ejemplos', 'aula', 'clase', 'escolar',
]);

function normalizarTextoClave(texto: string): string[] {
  return (texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((tok) => tok.length >= 4 && !STOPWORDS_ES.has(tok));
}

function hashDeterministic(input: string): string {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

function limpiarTituloTema(raw: string, numero: number, areaFallback?: string): string {
  const limpio = (raw || '')
    .replace(/^(\d+(?:\.\d+)*[.)\-–—:\s]+)+/, '')
    .replace(/^[-–—•▪·\s]+/, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.;:,]+$/, '');

  if (!limpio) {
    return areaFallback?.trim() ? `${areaFallback.trim()} · Tema ${numero}` : `Tema ${numero}`;
  }

  // Tomar la primera cláusula significativa si viene con explicación larga
  const primeraClausula = limpio.split(/(?:\s*:\s*|\s+–\s+|\s+—\s+)/)[0].trim();
  const base = primeraClausula.length >= 6 ? primeraClausula : limpio;
  if (base.length <= 92) return base;
  const corte = base.slice(0, 92);
  const idx = corte.lastIndexOf(' ');
  return `${(idx > 36 ? corte.slice(0, idx) : corte).trim()}…`;
}

function toIsoDateUTC(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseIsoDateUTC(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec((iso || '').trim());
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (
    date.getUTCFullYear() !== y ||
    date.getUTCMonth() !== m - 1 ||
    date.getUTCDate() !== d
  ) {
    return null;
  }
  return date;
}

function addDaysUTC(date: Date, days: number): Date {
  const next = new Date(date.getTime());
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

function primerLunesDeMesUTC(year: number, monthIndex: number): Date {
  const first = new Date(Date.UTC(year, monthIndex, 1));
  const day = first.getUTCDay(); // 0=Dom, 1=Lun
  const offset = day === 1 ? 0 : day === 0 ? 1 : 8 - day;
  return addDaysUTC(first, offset);
}

/**
 * Calcula dinámicamente la fecha de inicio (lunes) y fin (viernes) de cualquier
 * semana del trimestre para cualquier año lectivo (sin hardcodear un año fijo).
 * Si el año es 2026 y no se entrega fechaInicioBase, usa el calendario oficial 2026.
 */
export function calcularFechasSemanaDinamica(
  anioLectivo: string | number,
  trimestre: Trimestre,
  numeroSemana: number,
  semanasTrimestre: number,
  fechaInicioBase?: string
): { fechaInicio: string; fechaFin: string; etiquetaRango: string } {
  const safeTotal = Math.max(1, Math.min(30, Math.floor(Number(semanasTrimestre) || 1)));
  const safeSem = Math.max(1, Math.min(safeTotal, Math.floor(Number(numeroSemana) || 1)));
  const anioStr = String(anioLectivo || new Date().getFullYear()).trim();
  const parsedYear = Number(anioStr.match(/\d{4}/)?.[0]);
  const year =
    Number.isInteger(parsedYear) && parsedYear >= 2000 && parsedYear <= 2100
      ? parsedYear
      : new Date().getFullYear();

  let baseDate: Date | null = fechaInicioBase ? parseIsoDateUTC(fechaInicioBase) : null;

  if (!baseDate) {
    if (year === 2026 && CALENDARIO_ESCOLAR_2026[trimestre]) {
      baseDate = parseIsoDateUTC(CALENDARIO_ESCOLAR_2026[trimestre].fechaInicio);
    }
    if (!baseDate) {
      // Referencia universal por trimestre: Mar (T1), Jun (T2), Sep (T3)
      const monthIdx = trimestre === 1 ? 2 : trimestre === 2 ? 5 : 8;
      baseDate = primerLunesDeMesUTC(year, monthIdx);
    }
  }

  const start = addDaysUTC(baseDate, (safeSem - 1) * 7);
  const end = addDaysUTC(start, 4);
  const fechaInicio = toIsoDateUTC(start);
  const fechaFin = toIsoDateUTC(end);

  const meses = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const f1 = `${start.getUTCDate()} ${meses[start.getUTCMonth()]}`;
  const f2 = `${end.getUTCDate()} ${meses[end.getUTCMonth()]} ${end.getUTCFullYear()}`;
  return {
    fechaInicio,
    fechaFin,
    etiquetaRango: `${f1} – ${f2}`,
  };
}

export function construirObjetivoEspecificoTema(
  titulo: string,
  contenidoConceptual: string,
  contenidoProcedimental: string,
  area?: string
): string {
  const foco = (titulo || contenidoConceptual || area || 'el tema de la semana').trim();
  const proc = (contenidoProcedimental || '')
    .replace(/^[-–—•▪·\d.)\s]+/, '')
    .replace(/[.]+$/, '')
    .trim();

  if (proc.length >= 10) {
    const procCorto = resumirTexto(proc, 125);
    const procMinus = procCorto.charAt(0).toLowerCase() + procCorto.slice(1);
    return `Comprender y aplicar "${foco}" mediante ${procMinus}${
      area?.trim() ? `, en el área de ${area.trim()}` : ''
    }.`;
  }

  return `Explicar y aplicar los conceptos esenciales de "${foco}" en situaciones prácticas${
    area?.trim() ? ` del área de ${area.trim()}` : ''
  }.`;
}

function leerTemasCache(key: string): TemaSemanal[] | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(TEMAS_CACHE_PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as TemaSemanal[];
    if (!Array.isArray(parsed) || parsed.length === 0) return null;
    return parsed.map((t, i) => ({
      ...t,
      numero: i + 1,
      origen: 'cache' as const,
    }));
  } catch {
    return null;
  }
}

function guardarTemasCache(key: string, temas: TemaSemanal[]): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(TEMAS_CACHE_PREFIX + key, JSON.stringify(temas));
  } catch {
    // Ignorar errores de cuota de almacenamiento local
  }
}

export function generarClaveCacheTemas(
  contenidos: Saberes,
  indicadores: string[],
  semanasTrimestre: number,
  area?: string
): string {
  const payload = JSON.stringify({
    a: (area || '').trim(),
    c: (contenidos?.conceptual || '').trim(),
    p: (contenidos?.procedimental || '').trim(),
    t: (contenidos?.actitudinal || '').trim(),
    i: (indicadores || []).map((x) => x.trim()).filter(Boolean),
    s: Math.max(1, Math.floor(Number(semanasTrimestre) || 1)),
  });
  return hashDeterministic(payload);
}

/**
 * Determina si los contenidos vienen en un bloque sin separadores claros
 * y conviene ofrecer refinamiento opcional con Gemini.
 */
export function necesitaGeminiParaDesglose(
  contenidos: Saberes,
  indicadores: string[],
  semanasTrimestre: number
): boolean {
  const safeSemanas = Math.max(1, Math.floor(Number(semanasTrimestre) || 1));
  if (safeSemanas <= 1) return false;
  const concSegs = segmentarContenidos(contenidos?.conceptual);
  const indSegs = (indicadores || []).map((i) => i.trim()).filter(Boolean);
  const conceptualTexto = (contenidos?.conceptual || '').trim();

  if (concSegs.length <= 1 && (indSegs.length >= 2 || conceptualTexto.length > 120)) {
    return true;
  }
  if (concSegs.some((seg) => seg.length > 180)) {
    return true;
  }
  return false;
}

function repartirSecuencial<T>(items: T[], buckets: number): T[][] {
  const out: T[][] = Array.from({ length: buckets }, () => []);
  if (items.length === 0 || buckets <= 0) return out;
  if (items.length >= buckets) {
    for (let b = 0; b < buckets; b += 1) {
      const start = Math.floor((b * items.length) / buckets);
      const end = Math.floor(((b + 1) * items.length) / buckets);
      out[b] = items.slice(start, Math.max(start + 1, end));
    }
    return out;
  }
  for (let b = 0; b < buckets; b += 1) {
    out[b] = [items[b % items.length]];
  }
  return out;
}

function asignarIndicadoresPorAfinidad(
  indicadores: string[],
  temasBase: Array<{ conceptual: string; procedimental: string; actitudinal: string }>
): string[][] {
  const n = temasBase.length;
  const resultado: string[][] = Array.from({ length: n }, () => []);
  const indLimpios = (indicadores || []).map((i) => i.trim()).filter(Boolean);
  if (indLimpios.length === 0 || n === 0) return resultado;
  if (n === 1) {
    resultado[0] = indLimpios;
    return resultado;
  }

  const tokensPorTema = temasBase.map((t) =>
    new Set(normalizarTextoClave(`${t.conceptual} ${t.procedimental} ${t.actitudinal}`))
  );

  indLimpios.forEach((ind, idx) => {
    const indTokens = normalizarTextoClave(ind);
    let bestIdx = -1;
    let bestScore = 0;

    for (let t = 0; t < n; t += 1) {
      let score = 0;
      for (const tok of indTokens) {
        if (tokensPorTema[t].has(tok)) score += 1;
      }
      if (score > bestScore) {
        bestScore = score;
        bestIdx = t;
      }
    }

    if (bestIdx >= 0 && bestScore > 0) {
      resultado[bestIdx].push(ind);
    } else {
      const fallbackIdx = Math.min(n - 1, Math.floor((idx * n) / indLimpios.length));
      resultado[fallbackIdx].push(ind);
    }
  });

  // Garantizar que ningún tema quede sin indicador si hay al menos 1 por tema
  for (let t = 0; t < n; t += 1) {
    if (resultado[t].length === 0) {
      const fallbackInd = indLimpios[Math.min(indLimpios.length - 1, Math.floor((t * indLimpios.length) / n))];
      resultado[t].push(fallbackInd);
    }
  }

  return resultado;
}

export interface OpcionesDesgloseTemas {
  area?: string;
  asignatura?: string;
  grado?: GradoId | string;
  objetivoGeneral?: string;
  usarCache?: boolean;
  forzarGemini?: boolean;
}

/**
 * Desglosa los contenidos generales del trimestre en TEMAS coherentes
 * (conceptual + procedimental + actitudinal + indicadores alineados)
 * usando separadores locales y afinidad léxica. 100% offline y síncrona.
 */
export function desglosarContenidosEnTemas(
  contenidos: Saberes,
  indicadores: string[],
  semanasTrimestre: number,
  opciones?: Pick<OpcionesDesgloseTemas, 'area' | 'usarCache'>
): TemaSemanal[] {
  const safeSemanas = Math.max(1, Math.min(30, Math.floor(Number(semanasTrimestre) || 1)));
  const area = (opciones?.area || '').trim();
  const indLimpios = (indicadores || []).map((i) => i.trim()).filter(Boolean);

  if (opciones?.usarCache !== false) {
    const cacheKey = generarClaveCacheTemas(contenidos, indLimpios, safeSemanas, area);
    const cached = leerTemasCache(cacheKey);
    if (cached && cached.length > 0) {
      return cached;
    }
  }

  let concSegs = segmentarContenidos(contenidos?.conceptual);
  const procSegs = segmentarContenidos(contenidos?.procedimental);
  const actSegs = segmentarContenidos(contenidos?.actitudinal);

  // Si conceptual viene en un solo bloque con comas y hay varias semanas, dividir suavemente
  if (concSegs.length === 1 && safeSemanas >= 2 && concSegs[0].includes(',')) {
    const porComa = splitTopLevelCommas(concSegs[0]).filter((p) => p.length >= 4);
    if (porComa.length >= 2) {
      concSegs = porComa;
    }
  }

  const baseCount = Math.max(
    concSegs.length,
    concSegs.length === 0 ? procSegs.length : 0,
    concSegs.length === 0 && procSegs.length === 0 ? indLimpios.length : 0,
    1
  );
  const numTemas = Math.max(1, Math.min(baseCount, safeSemanas));

  const concBuckets = repartirSecuencial(
    concSegs.length > 0 ? concSegs : [(contenidos?.conceptual || area || 'Tema principal').trim()],
    numTemas
  );
  const procBuckets = repartirSecuencial(
    procSegs.length > 0 ? procSegs : [contenidos?.procedimental?.trim() || ''],
    numTemas
  );
  const actBuckets = repartirSecuencial(
    actSegs.length > 0 ? actSegs : [contenidos?.actitudinal?.trim() || ''],
    numTemas
  );

  const temasBase = Array.from({ length: numTemas }, (_, idx) => ({
    conceptual: concBuckets[idx].filter(Boolean).join('; '),
    procedimental: procBuckets[idx].filter(Boolean).join('; '),
    actitudinal: actBuckets[idx].filter(Boolean).join('; '),
  }));

  const indBuckets = asignarIndicadoresPorAfinidad(indLimpios, temasBase);

  // Distribuir semanas reales 1..safeSemanas de forma dinámica y equitativa
  const semanasPorTema: number[][] = Array.from({ length: numTemas }, () => []);
  for (let semana = 1; semana <= safeSemanas; semana += 1) {
    const temaIdx = Math.min(numTemas - 1, Math.floor(((semana - 1) * numTemas) / safeSemanas));
    semanasPorTema[temaIdx].push(semana);
  }

  return temasBase.map((base, idx) => {
    const numero = idx + 1;
    const rawTitulo = concBuckets[idx][0] || procBuckets[idx][0] || area || `Tema ${numero}`;
    const titulo = limpiarTituloTema(rawTitulo, numero, area);
    const objetivoEspecifico = construirObjetivoEspecificoTema(
      titulo,
      base.conceptual,
      base.procedimental,
      area
    );

    return {
      numero,
      titulo,
      objetivoEspecifico,
      contenidoConceptual: base.conceptual,
      contenidoProcedimental: base.procedimental,
      contenidoActitudinal: base.actitudinal,
      indicadores:
        indBuckets[idx].length > 0
          ? indBuckets[idx]
          : [`Evidencia el logro esperado sobre "${titulo}".`],
      semanasAsignadas: semanasPorTema[idx],
      origen: 'separadores',
    };
  });
}

/**
 * Fallback asíncrono con caché hacia /api/desglosar-temas (Gemini plan gratuito).
 * Nunca se llama en cada render: solo cuando el docente lo solicita o cuando
 * no hay separadores claros y se invoca explícitamente desde una acción.
 */
export async function desglosarContenidosEnTemasConGemini(
  contenidos: Saberes,
  indicadores: string[],
  semanasTrimestre: number,
  opciones?: OpcionesDesgloseTemas
): Promise<{ temas: TemaSemanal[]; origen: 'cache' | 'separadores' | 'gemini'; aviso?: string }> {
  const safeSemanas = Math.max(1, Math.min(30, Math.floor(Number(semanasTrimestre) || 1)));
  const indLimpios = (indicadores || []).map((i) => i.trim()).filter(Boolean);
  const area = (opciones?.area || '').trim();
  const cacheKey = generarClaveCacheTemas(contenidos, indLimpios, safeSemanas, area);

  if (opciones?.usarCache !== false && !opciones?.forzarGemini) {
    const cached = leerTemasCache(cacheKey);
    if (cached && cached.length > 0) {
      return { temas: cached, origen: 'cache' };
    }
  }

  const requiereIA =
    Boolean(opciones?.forzarGemini) ||
    necesitaGeminiParaDesglose(contenidos, indLimpios, safeSemanas);

  if (!requiereIA) {
    const locales = desglosarContenidosEnTemas(contenidos, indLimpios, safeSemanas, {
      area,
      usarCache: false,
    });
    guardarTemasCache(cacheKey, locales);
    return { temas: locales, origen: 'separadores' };
  }

  try {
    const response = await fetch('/api/desglosar-temas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contenidos: {
          conceptuales: contenidos?.conceptual || '',
          procedimentales: contenidos?.procedimental || '',
          actitudinales: contenidos?.actitudinal || '',
        },
        indicadores: indLimpios,
        semanasTrimestre: safeSemanas,
        area,
        asignatura: opciones?.asignatura || '',
        grado: opciones?.grado ?? '',
        objetivoGeneral: opciones?.objetivoGeneral || '',
      }),
    });

    if (!response.ok) {
      const errBody = (await response.json().catch(() => ({}))) as { error?: string };
      const locales = desglosarContenidosEnTemas(contenidos, indLimpios, safeSemanas, {
        area,
        usarCache: false,
      });
      return {
        temas: locales,
        origen: 'separadores',
        aviso:
          errBody.error ||
          'No se pudo conectar con la IA; se mantuvo el desglose local por separadores.',
      };
    }

    const data = (await response.json()) as { temas?: TemaSemanal[] };
    if (!Array.isArray(data?.temas) || data.temas.length === 0) {
      const locales = desglosarContenidosEnTemas(contenidos, indLimpios, safeSemanas, {
        area,
        usarCache: false,
      });
      return {
        temas: locales,
        origen: 'separadores',
        aviso: 'Se mantuvo el desglose local porque la respuesta de IA estuvo vacía.',
      };
    }

    const temasGemini: TemaSemanal[] = data.temas.map((t, idx) => ({
      numero: idx + 1,
      titulo: (t.titulo || `Tema ${idx + 1}`).trim(),
      objetivoEspecifico:
        (t.objetivoEspecifico || '').trim() ||
        construirObjetivoEspecificoTema(
          t.titulo || `Tema ${idx + 1}`,
          t.contenidoConceptual || '',
          t.contenidoProcedimental || '',
          area
        ),
      contenidoConceptual: (t.contenidoConceptual || '').trim(),
      contenidoProcedimental: (t.contenidoProcedimental || '').trim(),
      contenidoActitudinal: (t.contenidoActitudinal || '').trim(),
      indicadores: Array.isArray(t.indicadores)
        ? t.indicadores.map((i) => i.trim()).filter(Boolean)
        : [],
      semanasAsignadas: Array.isArray(t.semanasAsignadas)
        ? t.semanasAsignadas.filter((n) => Number.isInteger(n) && n >= 1 && n <= safeSemanas)
        : [Math.min(safeSemanas, idx + 1)],
      origen: 'gemini',
    }));

    guardarTemasCache(cacheKey, temasGemini);
    return { temas: temasGemini, origen: 'gemini' };
  } catch {
    const locales = desglosarContenidosEnTemas(contenidos, indLimpios, safeSemanas, {
      area,
      usarCache: false,
    });
    return {
      temas: locales,
      origen: 'separadores',
      aviso: 'Sin conexión para optimizar con IA; se usó el desglose local por separadores.',
    };
  }
}

export function obtenerTemaParaSemana(
  temas: TemaSemanal[],
  numeroSemana: number,
  totalSemanas: number
): TemaSemanal {
  const safeTotal = Math.max(1, totalSemanas);
  const safeSem = Math.max(1, Math.min(safeTotal, numeroSemana));
  const exacto = temas.find((t) => t.semanasAsignadas.includes(safeSem));
  if (exacto) return exacto;
  const idx = Math.min(
    Math.max(0, temas.length - 1),
    Math.floor(((safeSem - 1) * Math.max(1, temas.length)) / safeTotal)
  );
  return temas[idx];
}

export interface ParamsPlanSemanalPorTemas {
  idSemana?: string;
  grado?: GradoId;
  objetivoId?: string;
  objetivosCatalogo?: ObjetivoCurricular[];
  area: string;
  contenidosTrimestre: Saberes;
  indicadoresTrimestre: string[];
  semanasTrimestre: number;
  numeroSemana: number;
  anioLectivo: string | number;
  trimestre: Trimestre;
  fechaInicioTrimestre?: string;
  horasSemanales: number;
  asignaturaId: SubjectId;
  duracionSesionMin: 40 | 45;
  recursos: string;
  semanaSugerida?: ObjetivoCurricular['semanaSugerida'];
  evaluacion?: {
    diagnostica?: string;
    formativa?: string;
    sumativa?: string;
    instrumentoSumativo?: string;
  };
  temasExistentes?: TemaSemanal[];
}

export interface ResultadoPlanSemanalPorTemas {
  tema: string;
  temaNumero: number;
  subtema?: string;
  nivelComplejidad: NivelComplejidad;
  etapaCognitiva: string;
  faseProgresion: string;
  conexionAnterior?: string;
  enfoqueEdad: string;
  origenCatalogo: boolean;
  totalSemanasTrimestre: number;
  objetivo: string;
  contenidos: Saberes;
  indicadores: string[];
  fechaInicio: string;
  fechaFin: string;
  temasDesglosados: TemaSemanal[];
  semanaPlan: SemanaPlan;
}

function seleccionarFasePorNivelYProgreso(
  nivel: NivelComplejidad,
  numeroSemana: number,
  totalSemanas: number
) {
  if (totalSemanas <= 1) return FASES_PROGRESION[1];
  const ratio = (numeroSemana - 1) / Math.max(1, totalSemanas - 1);
  if (ratio <= 0.25 && nivel <= 2) return FASES_PROGRESION[0];
  if (ratio >= 0.85 || nivel === 4) return FASES_PROGRESION[3];
  if (ratio >= 0.55 || nivel === 3) return FASES_PROGRESION[2];
  return FASES_PROGRESION[1];
}

/**
 * Genera el planeamiento SEMANAL consumiendo directamente el catálogo MEDUCA
 * existente para construir una secuencia progresiva y adaptada a la edad real
 * del grado. Solo recurre al desglose por separadores si no se recibió catálogo.
 */
export function generarPlanSemanalPorTemas(
  params: ParamsPlanSemanalPorTemas
): ResultadoPlanSemanalPorTemas {
  const totalSemanas = Math.max(
    1,
    Math.min(30, Math.floor(Number(params.semanasTrimestre) || 1))
  );
  const numeroSemana = Math.max(
    1,
    Math.min(totalSemanas, Math.floor(Number(params.numeroSemana) || 1))
  );
  const gradoSeguro = Math.max(1, Math.min(6, Math.round(Number(params.grado) || 1))) as GradoId;
  const perfilEdad = PERFILES_COGNITIVOS_POR_GRADO[gradoSeguro];
  const area = (params.area || '').trim();

  const ritmo = getDistribucionMinutosReal(
    params.asignaturaId,
    params.duracionSesionMin
  );

  // 1) Construir o reutilizar la secuencia progresiva semanal
  let temasDesglosados: TemaSemanal[] = [];
  if (params.temasExistentes && params.temasExistentes.length > 0) {
    temasDesglosados = params.temasExistentes;
  } else if (params.objetivosCatalogo && params.objetivosCatalogo.length > 0) {
    const unidadesCatalogo = extraerUnidadesDelCatalogo(
      params.objetivosCatalogo,
      params.objetivoId,
      area
    );
    if (unidadesCatalogo.length > 0) {
      temasDesglosados = ordenarYDistribuirTemasPorProgresion(
        unidadesCatalogo,
        totalSemanas,
        gradoSeguro,
        {
          asignaturaId: params.asignaturaId,
          duracionSesionMin: params.duracionSesionMin,
          horasSemanales: params.horasSemanales,
          areaFallback: area,
        }
      );
    }
  }

  // Fallback seguro (ej. proyectos interdisciplinarios o planes heredados sin catálogo)
  if (temasDesglosados.length === 0) {
    const desgloseBase = desglosarContenidosEnTemas(
      params.contenidosTrimestre,
      params.indicadoresTrimestre,
      totalSemanas,
      { area }
    );
    temasDesglosados = desgloseBase.map((item, idx) => {
      const semPrincipal = item.semanasAsignadas[0] || idx + 1;
      const evalCog = evaluarComplejidadCognitiva(
        `${item.titulo} ${item.contenidoConceptual} ${item.contenidoProcedimental}`,
        item.indicadores[0] || ''
      );
      const fase = seleccionarFasePorNivelYProgreso(evalCog.nivel, semPrincipal, totalSemanas);
      const subtema = item.subtema || fase.etiquetaSubtema;
      const prevTema = idx > 0 ? desgloseBase[idx - 1].titulo : undefined;
      const conexionFallback =
        item.conexionAnterior ||
        (prevTema
          ? `Retoma lo aprendido en "${prevTema}" para avanzar hacia "${item.titulo}".`
          : undefined);
      const act = construirActividadesAdecuadasEdad({
        grado: gradoSeguro,
        area,
        tema: item.titulo,
        subtema,
        conceptual: item.contenidoConceptual || item.titulo,
        procedimental: item.contenidoProcedimental || '',
        actitudinal: item.contenidoActitudinal || '',
        indicador: item.indicadores[0] || '',
        fase,
        asignaturaId: params.asignaturaId,
        duracionSesionMin: params.duracionSesionMin,
        conexionAnterior: conexionFallback,
        recursosBase: params.recursos ? [params.recursos] : undefined,
      });
      return {
        ...item,
        subtema,
        nivelComplejidad: item.nivelComplejidad || evalCog.nivel,
        etapaCognitiva: item.etapaCognitiva || evalCog.etapa,
        faseProgresion: item.faseProgresion || fase.nombre,
        conexionAnterior: conexionFallback,
        enfoqueEdad: item.enfoqueEdad || act.enfoqueEdad,
        inicio: item.inicio || act.inicio,
        desarrollo: item.desarrollo || act.desarrollo,
        cierre: item.cierre || act.cierre,
        evidencia: item.evidencia || act.evidencia,
        tipoEvidencia: item.tipoEvidencia || act.tipoEvidencia,
        criterio: item.criterio || act.criterio,
        instrumento: item.instrumento || act.instrumento,
        recursos: item.recursos || act.recursos,
        origenCatalogo: Boolean(item.origenCatalogo),
      };
    });
  }

  // 2) Seleccionar el tema exacto de esta semana
  const temaAsignado = obtenerTemaParaSemana(
    temasDesglosados,
    numeroSemana,
    totalSemanas
  );

  // 3) Calcular fechas dinámicas para cualquier año lectivo y duración del trimestre
  const { fechaInicio, fechaFin, etiquetaRango } = calcularFechasSemanaDinamica(
    params.anioLectivo,
    params.trimestre,
    numeroSemana,
    totalSemanas,
    params.fechaInicioTrimestre
  );

  const contenidosTema: Saberes = {
    conceptual: temaAsignado.contenidoConceptual || temaAsignado.titulo,
    procedimental: temaAsignado.contenidoProcedimental || '',
    actitudinal: temaAsignado.contenidoActitudinal || '',
  };

  const indicadoresTema =
    temaAsignado.indicadores.length > 0
      ? temaAsignado.indicadores
      : [`Evidencia desempeño esperado en "${temaAsignado.titulo}".`];

  const indPrincipal = indicadoresTema[0];
  const evalActual = evaluarComplejidadCognitiva(
    `${temaAsignado.titulo} ${contenidosTema.conceptual} ${contenidosTema.procedimental}`,
    indPrincipal
  );
  const nivelComplejidad: NivelComplejidad =
    temaAsignado.nivelComplejidad || evalActual.nivel;
  const fase = seleccionarFasePorNivelYProgreso(
    nivelComplejidad,
    numeroSemana,
    totalSemanas
  );
  const etapaCognitiva = temaAsignado.etapaCognitiva || evalActual.etapa;
  const faseProgresion = temaAsignado.faseProgresion || fase.nombre;
  const subtemaFinal = temaAsignado.subtema || fase.etiquetaSubtema;
  const origenCatalogo = Boolean(
    temaAsignado.origenCatalogo || temaAsignado.origen === 'catalogo'
  );

  // 4) Garantizar actividades de aula adaptadas a la edad (sin pisar ritmo oficial)
  let inicioFinal = temaAsignado.inicio || '';
  let desarrolloFinal = temaAsignado.desarrollo || '';
  let cierreFinal = temaAsignado.cierre || '';
  let evidenciaFinal = temaAsignado.evidencia || '';
  let tipoEvidenciaFinal: 'Conocimiento' | 'Desempeño' | 'Producto' =
    temaAsignado.tipoEvidencia || fase.tipoEvidencia;
  let criterioFinal = temaAsignado.criterio || indPrincipal;
  let instrumentoFinal =
    temaAsignado.instrumento ||
    params.evaluacion?.instrumentoSumativo?.trim() ||
    fase.instrumento;
  let recursosFinal = temaAsignado.recursos || params.recursos || '';
  let enfoqueEdadFinal =
    temaAsignado.enfoqueEdad ||
    `${gradoSeguro}.º grado (${perfilEdad.edadAproximada}): ${perfilEdad.enfoqueAprendizaje} Atención sostenida sugerida: ${perfilEdad.atencionSostenidaMin} min.`;

  // Overlay de secuencia curada de 1.º grado cuando falten momentos
  if (
    gradoSeguro === 1 &&
    params.objetivoId &&
    (!inicioFinal || !desarrolloFinal || !cierreFinal)
  ) {
    const seqG1 = construirSemanasRealesGrado1(
      params.objetivoId,
      params.horasSemanales,
      params.asignaturaId,
      params.duracionSesionMin
    );
    const matchG1 =
      seqG1?.find((s) => s.semana === numeroSemana) ||
      (seqG1 && seqG1.length > 0
        ? seqG1[Math.min(seqG1.length - 1, numeroSemana - 1)]
        : undefined);
    if (matchG1) {
      inicioFinal = inicioFinal || matchG1.inicio;
      desarrolloFinal = desarrolloFinal || matchG1.desarrollo;
      cierreFinal = cierreFinal || matchG1.cierre;
      evidenciaFinal = evidenciaFinal || matchG1.evidencia;
      tipoEvidenciaFinal = temaAsignado.tipoEvidencia || matchG1.tipoEvidencia || tipoEvidenciaFinal;
      criterioFinal = criterioFinal || matchG1.criterio;
      instrumentoFinal = instrumentoFinal || matchG1.instrumento;
      recursosFinal = recursosFinal || matchG1.recursos;
    }
  }

  // Generar actividades adecuadas a la edad si aún falta algún momento o evidencia
  if (!inicioFinal || !desarrolloFinal || !cierreFinal || !evidenciaFinal) {
    const actEdad = construirActividadesAdecuadasEdad({
      grado: gradoSeguro,
      area,
      tema: temaAsignado.titulo,
      subtema: subtemaFinal,
      conceptual: contenidosTema.conceptual,
      procedimental: contenidosTema.procedimental,
      actitudinal: contenidosTema.actitudinal,
      indicador: indPrincipal,
      fase,
      asignaturaId: params.asignaturaId,
      duracionSesionMin: params.duracionSesionMin,
      conexionAnterior: temaAsignado.conexionAnterior,
      recursosBase: recursosFinal ? [recursosFinal] : undefined,
      evidenciaBase: params.evaluacion?.formativa?.trim() || undefined,
      instrumentoBase: params.evaluacion?.instrumentoSumativo?.trim() || undefined,
    });
    inicioFinal = inicioFinal || actEdad.inicio;
    desarrolloFinal = desarrolloFinal || actEdad.desarrollo;
    cierreFinal = cierreFinal || actEdad.cierre;
    evidenciaFinal =
      evidenciaFinal || params.evaluacion?.formativa?.trim() || actEdad.evidencia;
    tipoEvidenciaFinal = temaAsignado.tipoEvidencia || actEdad.tipoEvidencia;
    criterioFinal = criterioFinal || actEdad.criterio;
    instrumentoFinal =
      instrumentoFinal || params.evaluacion?.instrumentoSumativo?.trim() || actEdad.instrumento;
    recursosFinal = recursosFinal || actEdad.recursos;
    enfoqueEdadFinal = temaAsignado.enfoqueEdad || actEdad.enfoqueEdad;
  }

  // 5) Garantizar conexión con la semana anterior desde la semana 2 en adelante
  let conexionAnterior = temaAsignado.conexionAnterior;
  if (!conexionAnterior && numeroSemana >= 2) {
    const temaPrevio = obtenerTemaParaSemana(
      temasDesglosados,
      numeroSemana - 1,
      totalSemanas
    );
    if (temaPrevio) {
      conexionAnterior =
        temaPrevio.titulo === temaAsignado.titulo
          ? `Retoma la fase anterior de "${temaPrevio.titulo}" (${temaPrevio.subtema || 'práctica previa'}) para profundizar en "${subtemaFinal}".`
          : `Retoma lo aprendido en Semana ${numeroSemana - 1} ("${temaPrevio.titulo}") como base para abordar "${temaAsignado.titulo}".`;
    }
  }

  const semanaPlan: SemanaPlan = {
    id: params.idSemana || `sem-${Date.now()}-${numeroSemana}`,
    semana: numeroSemana,
    fechaRango: etiquetaRango,
    sesionesSemana: params.horasSemanales,
    minutosInicio: ritmo.inicio,
    minutosDesarrollo: ritmo.desarrollo,
    minutosCierre: ritmo.cierre,
    inicio: inicioFinal,
    desarrollo: desarrolloFinal,
    cierre: cierreFinal,
    recursos: recursosFinal || 'Material concreto del aula, cuaderno y láminas.',
    evidencia: evidenciaFinal,
    tipoEvidencia: tipoEvidenciaFinal,
    criterio: criterioFinal,
    instrumento: instrumentoFinal,
    areaAlineada: area,
    tema: temaAsignado.titulo,
    temaNumero: temaAsignado.numero,
    subtema: subtemaFinal,
    objetivoId: params.objetivoId || temaAsignado.objetivoId,
    codigoObjetivo: temaAsignado.codigoObjetivo,
    nivelComplejidad,
    etapaCognitiva,
    faseProgresion,
    conexionAnterior,
    enfoqueEdad: enfoqueEdadFinal,
    origenCatalogo,
    contenidoConceptual: contenidosTema.conceptual,
    contenidoProcedimental: contenidosTema.procedimental,
    contenidoActitudinal: contenidosTema.actitudinal,
    indicadorAlineado: indPrincipal,
  };

  return {
    tema: temaAsignado.titulo,
    temaNumero: temaAsignado.numero,
    subtema: subtemaFinal,
    nivelComplejidad,
    etapaCognitiva,
    faseProgresion,
    conexionAnterior,
    enfoqueEdad: enfoqueEdadFinal,
    origenCatalogo,
    totalSemanasTrimestre: totalSemanas,
    objetivo: temaAsignado.objetivoEspecifico,
    contenidos: contenidosTema,
    indicadores: indicadoresTema,
    fechaInicio,
    fechaFin,
    temasDesglosados,
    semanaPlan,
  };
}

const ABREVIATURAS_REGEX =
  /\b(p\.\s*ej|ej|etc|n|no|núm|sr|sra|dr|dra|prof|lic|mgtr|av|tel|aprox|pág|págs|cap|art|inc|a\.m|p\.m|vs|i\.e|d\.c|a\.c)\./gi;

function protegerAbreviaturas(texto: string): string {
  return texto
    .replace(/\b(\d+)\.\s*([°ºª])/g, '$1__DOT__$2')
    .replace(/(\d)\.(\d)/g, '$1__DOT__$2')
    .replace(ABREVIATURAS_REGEX, (m) => m.replace(/\./g, '__DOT__'))
    .replace(/\b([A-ZÁÉÍÓÚÑ])\.\s*(?=[A-ZÁÉÍÓÚÑ]\.)/g, '$1__DOT__ ');
}

function restaurarAbreviaturas(texto: string): string {
  return texto.replace(/__DOT__/g, '.');
}

function splitTopLevelCommas(texto: string): string[] {
  const result: string[] = [];
  let current = '';
  let depth = 0;

  for (let i = 0; i < texto.length; i += 1) {
    const ch = texto[i];
    if (ch === '(') depth += 1;
    else if (ch === ')' && depth > 0) depth -= 1;

    if (ch === ',' && depth === 0) {
      const cleaned = current.trim().replace(/^y\s+/i, '').replace(/[.:\s]+$/, '');
      if (cleaned) result.push(cleaned);
      current = '';
    } else {
      current += ch;
    }
  }

  const last = current.trim().replace(/^y\s+/i, '').replace(/[.:\s]+$/, '');
  if (last) result.push(last);
  return result;
}

export function segmentarContenidos(texto?: string): string[] {
  if (!texto || !texto.trim()) return [];

  const normalizado = texto.replace(/\r\n/g, '\n').trim();
  const protegido = protegerAbreviaturas(normalizado);

  // First split by newlines, bullets, semicolons, and sentence-ending periods
  let partes = protegido
    .split(/(?:\n+|[•▪·]+|;+|\.\s+(?=[A-ZÁÉÍÓÚÑ¿¡0-9(]))/)
    .map((p) =>
      restaurarAbreviaturas(p)
        .replace(/^[-–—•▪·\s]+/, '')
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/[.]+$/, '')
    )
    .filter((p) => p.length >= 3);

  // If still only one long segment with many top-level commas, break gently by commas
  if (partes.length === 1 && partes[0].includes(',')) {
    const porComa = splitTopLevelCommas(partes[0]).filter((p) => p.length >= 3);
    if (porComa.length >= 3) {
      partes = porComa;
    }
  }

  return partes;
}

function resumirTexto(texto: string, maxLen = 115): string {
  const limpio = (texto || '').replace(/\s+/g, ' ').trim().replace(/[.;,\s]+$/, '');
  if (limpio.length <= maxLen) return limpio;
  const corte = limpio.slice(0, maxLen);
  const ultimoEspacio = corte.lastIndexOf(' ');
  return `${(ultimoEspacio > 40 ? corte.slice(0, ultimoEspacio) : corte).trim()}…`;
}

function seleccionarTramo(
  segmentos: string[],
  fallback: string,
  semanaIdx: number,
  totalSemanas: number
): string {
  const baseFallback = (fallback || '').trim();
  if (segmentos.length === 0) return baseFallback;
  if (segmentos.length === 1 || totalSemanas <= 1) return segmentos[0];

  if (segmentos.length >= totalSemanas) {
    const inicio = Math.floor((semanaIdx * segmentos.length) / totalSemanas);
    const fin = Math.floor(((semanaIdx + 1) * segmentos.length) / totalSemanas);
    const slice = segmentos.slice(inicio, Math.max(inicio + 1, fin));
    return slice.join('; ');
  }

  // Fewer segments than weeks: cycle deterministically so every week stays tied to real content
  return segmentos[semanaIdx % segmentos.length];
}

export function extraerFocoSemanal(
  area: string,
  contenidos: Saberes,
  indicadores: string[],
  semanaIdx: number,
  totalSemanas: number
): FocoSemanalAlineado {
  const areaSeg = (area || '').trim();
  const concSegs = segmentarContenidos(contenidos?.conceptual);
  const procSegs = segmentarContenidos(contenidos?.procedimental);
  const actSegs = segmentarContenidos(contenidos?.actitudinal);
  const indSegs = (indicadores || []).map((i) => i.trim()).filter(Boolean);

  const safeTotal = Math.max(1, totalSemanas);
  const safeIdx = Math.max(0, semanaIdx);

  return {
    areaAlineada: areaSeg,
    contenidoConceptual: seleccionarTramo(
      concSegs,
      contenidos?.conceptual || areaSeg,
      safeIdx,
      safeTotal
    ),
    contenidoProcedimental: seleccionarTramo(
      procSegs,
      contenidos?.procedimental || '',
      safeIdx,
      safeTotal
    ),
    contenidoActitudinal: seleccionarTramo(
      actSegs,
      contenidos?.actitudinal || '',
      safeIdx,
      safeTotal
    ),
    indicadorAlineado:
      indSegs.length > 0
        ? indSegs[safeIdx % indSegs.length]
        : `Evidencia desempeño esperado en el área ${areaSeg || 'correspondiente'}.`,
  };
}

export function alinearSemanasExistentes(
  semanas: SemanaPlan[],
  area: string,
  contenidos: Saberes,
  indicadores: string[]
): SemanaPlan[] {
  const total = semanas.length;
  return semanas.map((sem, idx) => {
    const foco = extraerFocoSemanal(area, contenidos, indicadores, idx, total);
    return {
      ...sem,
      areaAlineada: sem.areaAlineada?.trim() ? sem.areaAlineada : foco.areaAlineada,
      contenidoConceptual: sem.contenidoConceptual?.trim()
        ? sem.contenidoConceptual
        : foco.contenidoConceptual,
      contenidoProcedimental: sem.contenidoProcedimental?.trim()
        ? sem.contenidoProcedimental
        : foco.contenidoProcedimental,
      contenidoActitudinal: sem.contenidoActitudinal?.trim()
        ? sem.contenidoActitudinal
        : foco.contenidoActitudinal,
      indicadorAlineado: sem.indicadorAlineado?.trim()
        ? sem.indicadorAlineado
        : foco.indicadorAlineado,
    };
  });
}

export function sincronizarSemanaConContenidos(
  semana: SemanaPlan,
  area: string,
  contenidos: Saberes,
  indicadores: string[],
  idx: number,
  total: number
): SemanaPlan {
  const foco = extraerFocoSemanal(area, contenidos, indicadores, idx, total);
  return {
    ...semana,
    ...foco,
  };
}

interface ParamsSemanaAlineada {
  id?: string;
  semana: number;
  totalSemanas?: number;
  fechaRango?: string;
  area: string;
  contenidos: Saberes;
  indicadores: string[];
  horasSemanales: number;
  asignaturaId: SubjectId;
  duracionSesionMin: 40 | 45;
  recursos: string;
  semanaSugerida?: ObjetivoCurricular['semanaSugerida'];
  evaluacion?: {
    diagnostica?: string;
    formativa?: string;
    sumativa?: string;
    instrumentoSumativo?: string;
  };
}

export function construirSemanaAlineada(params: ParamsSemanaAlineada): SemanaPlan {
  const {
    id,
    semana,
    totalSemanas = 1,
    fechaRango = '',
    area,
    contenidos,
    indicadores,
    horasSemanales,
    asignaturaId,
    duracionSesionMin,
    recursos,
    semanaSugerida,
    evaluacion,
  } = params;

  const ritmo = getDistribucionMinutosReal(asignaturaId, duracionSesionMin);
  const foco = extraerFocoSemanal(area, contenidos, indicadores, semana - 1, totalSemanas);
  const concCorto = resumirTexto(foco.contenidoConceptual);
  const procCorto = resumirTexto(foco.contenidoProcedimental);
  const actCorto = resumirTexto(foco.contenidoActitudinal);

  return {
    id: id || `sem-${Date.now()}-${semana}`,
    semana,
    fechaRango,
    sesionesSemana: horasSemanales,
    minutosInicio: ritmo.inicio,
    minutosDesarrollo: ritmo.desarrollo,
    minutosCierre: ritmo.cierre,
    inicio:
      semanaSugerida?.inicio?.trim() ||
      `Activación de saberes previos en ${foco.areaAlineada} mediante diálogo y ejemplos cotidianos sobre: ${concCorto}.`,
    desarrollo:
      semanaSugerida?.desarrollo?.trim() ||
      `Estudio guiado de "${concCorto}" aplicando la práctica procedimental: ${procCorto || 'ejercitación guiada del área'}${
        actCorto ? `. Se fomenta la actitud: ${actCorto}.` : '.'
      }`,
    cierre:
      semanaSugerida?.cierre?.trim() ||
      `Síntesis grupal y verificación del indicador: ${resumirTexto(foco.indicadorAlineado, 130)}.`,
    recursos: recursos || 'Material concreto del aula, cuaderno y láminas.',
    evidencia:
      semanaSugerida?.evidencia?.trim() ||
      evaluacion?.formativa?.trim() ||
      `Actividad práctica alineada con ${concCorto}.`,
    tipoEvidencia: 'Desempeño',
    criterio:
      semanaSugerida?.criterio?.trim() ||
      foco.indicadorAlineado,
    instrumento:
      semanaSugerida?.instrumento?.trim() ||
      evaluacion?.instrumentoSumativo?.trim() ||
      'Lista de cotejo',
    ...foco,
  };
}

interface ParamsSecuenciaAlineada {
  area: string;
  contenidos: Saberes;
  indicadores: string[];
  horasSemanales: number;
  asignaturaId: SubjectId;
  duracionSesionMin: 40 | 45;
  recursos: string;
  grado?: GradoId;
  rutaIndagacion?: RutaIndagacion;
  semanaSugerida?: ObjetivoCurricular['semanaSugerida'];
  evaluacion?: {
    diagnostica?: string;
    formativa?: string;
    sumativa?: string;
    instrumentoSumativo?: string;
  };
}

export function generarSecuencia3SemanasAlineada(
  params: ParamsSecuenciaAlineada
): SemanaPlan[] {
  const {
    area,
    contenidos,
    indicadores,
    horasSemanales,
    asignaturaId,
    duracionSesionMin,
    recursos,
    semanaSugerida,
    evaluacion,
  } = params;

  const base = Date.now();
  const ritmo = getDistribucionMinutosReal(asignaturaId, duracionSesionMin);
  const rec = recursos || 'Material concreto, láminas y cuaderno de trabajo';

  const f1 = extraerFocoSemanal(area, contenidos, indicadores, 0, 3);
  const f2 = extraerFocoSemanal(area, contenidos, indicadores, 1, 3);
  const f3 = extraerFocoSemanal(area, contenidos, indicadores, 2, 3);

  const c1 = resumirTexto(f1.contenidoConceptual);
  const p1 = resumirTexto(f1.contenidoProcedimental);
  const a1 = resumirTexto(f1.contenidoActitudinal);

  const c2 = resumirTexto(f2.contenidoConceptual);
  const p2 = resumirTexto(f2.contenidoProcedimental);
  const a2 = resumirTexto(f2.contenidoActitudinal);

  const c3 = resumirTexto(f3.contenidoConceptual);
  const p3 = resumirTexto(f3.contenidoProcedimental);
  const a3 = resumirTexto(f3.contenidoActitudinal);

  return [
    {
      id: `sem-${base}-1`,
      semana: 1,
      fechaRango: 'Semana 1 (Introducción y exploración)',
      sesionesSemana: horasSemanales,
      minutosInicio: ritmo.inicio,
      minutosDesarrollo: ritmo.desarrollo,
      minutosCierre: ritmo.cierre,
      inicio:
        evaluacion?.diagnostica?.trim()
          ? `${evaluacion.diagnostica.trim()} (Área: ${f1.areaAlineada} · Tema: ${c1}).`
          : `Exploración diagnóstica de saberes previos en ${f1.areaAlineada} a partir de ejemplos cercanos sobre: ${c1}.`,
      desarrollo: `Introducción conceptual y análisis guiado de "${c1}". Primer acercamiento procedimental: ${p1 || 'identificación y observación guiada'}${
        a1 ? `. Actitud a fortalecer: ${a1}.` : '.'
      }`,
      cierre: `Puesta en común en plenaria aclarando dudas sobre "${c1}" y verificando el indicador inicial.`,
      recursos: rec,
      evidencia: `Registro diagnóstico y participación oral sobre ${c1}.`,
      tipoEvidencia: 'Conocimiento',
      criterio: f1.indicadorAlineado,
      instrumento: 'Guía de observación',
      ...f1,
    },
    {
      id: `sem-${base}-2`,
      semana: 2,
      fechaRango: 'Semana 2 (Desarrollo y práctica)',
      sesionesSemana: horasSemanales,
      minutosInicio: ritmo.inicio,
      minutosDesarrollo: ritmo.desarrollo,
      minutosCierre: ritmo.cierre,
      inicio: `Activación y enlace con la Semana 1 (${c1}) para introducir el foco procedimental del área ${f2.areaAlineada}: ${c2}.`,
      desarrollo: `Práctica guiada y colaborativa sobre "${c2}". Ejecución de actividades procedimentales: ${p2 || 'resolución de ejercicios y talleres prácticos'}${
        a2 ? `. Mediación actitudinal: ${a2}.` : '.'
      }`,
      cierre:
        evaluacion?.formativa?.trim()
          ? `${evaluacion.formativa.trim()} Retroalimentación sobre los avances en "${c2}".`
          : `Revisión formativa de evidencias y retroalimentación grupal sobre "${c2}".`,
      recursos: rec,
      evidencia: `Taller o desempeño práctico evidenciando: ${p2 || c2}.`,
      tipoEvidencia: 'Desempeño',
      criterio: f2.indicadorAlineado,
      instrumento: 'Lista de cotejo',
      ...f2,
    },
    {
      id: `sem-${base}-3`,
      semana: 3,
      fechaRango: 'Semana 3 (Consolidación y evaluación)',
      sesionesSemana: horasSemanales,
      minutosInicio: ritmo.inicio,
      minutosDesarrollo: ritmo.desarrollo,
      minutosCierre: ritmo.cierre,
      inicio: `Organización de materiales y socialización de criterios de evaluación en ${f3.areaAlineada} enfocados en: ${c3}.`,
      desarrollo: `Integración y aplicación de "${c3}" mediante "${p3 || 'producción aplicada o demostración'}", integrando la conducta esperada: ${a3 || 'responsabilidad y trabajo colaborativo'}.${
        semanaSugerida?.desarrollo ? ` Referencia MEDUCA: ${resumirTexto(semanaSugerida.desarrollo, 140)}.` : ''
      }`,
      cierre:
        semanaSugerida?.cierre?.trim() ||
        `Síntesis final y autoevaluación sobre los aprendizajes logrados en ${f3.areaAlineada} (${c3}).`,
      recursos: rec,
      evidencia:
        evaluacion?.sumativa?.trim() ||
        semanaSugerida?.evidencia?.trim() ||
        `Producción integradora sobre ${c3}.`,
      tipoEvidencia: 'Producto',
      criterio: f3.indicadorAlineado || semanaSugerida?.criterio || 'Demuestra dominio del indicador de logro.',
      instrumento: evaluacion?.instrumentoSumativo?.trim() || 'Escala estimativa',
      ...f3,
    },
  ];
}

export function generarSecuenciaIndagacion4FasesAlineada(
  params: ParamsSecuenciaAlineada
): SemanaPlan[] {
  const {
    area,
    contenidos,
    indicadores,
    horasSemanales,
    asignaturaId,
    duracionSesionMin,
    recursos,
    grado = 4,
    rutaIndagacion,
    semanaSugerida,
    evaluacion,
  } = params;

  const base = Date.now();
  const ritmo = getDistribucionMinutosReal(asignaturaId, duracionSesionMin);
  const rec = recursos || 'Material concreto de bajo costo y cuaderno de registro';
  const esGrado1 = grado === 1;
  const prefijoSesiones =
    horasSemanales <= 2
      ? `Sesiones 1–2 (${duracionSesionMin}' c/u): `
      : `Sesiones 1–${horasSemanales} (ritmo con pausas activas): `;

  const f1 = extraerFocoSemanal(area, contenidos, indicadores, 0, 4);
  const f2 = extraerFocoSemanal(area, contenidos, indicadores, 1, 4);
  const f3 = extraerFocoSemanal(area, contenidos, indicadores, 2, 4);
  const f4 = extraerFocoSemanal(area, contenidos, indicadores, 3, 4);

  const c1 = resumirTexto(f1.contenidoConceptual);
  const c2 = resumirTexto(f2.contenidoConceptual);
  const p2 = resumirTexto(f2.contenidoProcedimental);
  const c3 = resumirTexto(f3.contenidoConceptual);
  const a3 = resumirTexto(f3.contenidoActitudinal);
  const c4 = resumirTexto(f4.contenidoConceptual);
  const p4 = resumirTexto(f4.contenidoProcedimental);
  const a4 = resumirTexto(f4.contenidoActitudinal);

  return [
    {
      id: `sem-ind-${base}-1`,
      semana: 1,
      fechaRango: 'Fase 1 · Focalización',
      sesionesSemana: horasSemanales,
      minutosInicio: ritmo.inicio,
      minutosDesarrollo: ritmo.desarrollo,
      minutosCierre: ritmo.cierre,
      faseIndagacion: FASES_INDAGACION_ECBI[0],
      inicio:
        evaluacion?.diagnostica?.trim()
          ? `${evaluacion.diagnostica.trim()} (Área: ${f1.areaAlineada} · Foco: ${c1}).`
          : `Situación desencadenante del área ${f1.areaAlineada} para despertar curiosidad sobre: ${c1}.`,
      desarrollo: `${prefijoSesiones}Planteamiento guiado de la pregunta investigable: "${
        rutaIndagacion?.preguntaInvestigable ||
        `¿Cómo podemos explicar y comprobar qué ocurre con ${c1.toLowerCase()}?`
      }". ${
        esGrado1
          ? 'Los estudiantes dibujan o expresan oralmente lo que creen que ocurrirá (predicción inicial de 6–7 años).'
          : rutaIndagacion?.prediccionHipotesis ||
            'Registro de predicciones e hipótesis iniciales en el cuaderno.'
      }`,
      cierre: `Socialización de predicciones iniciales sobre "${c1}" sin juzgar errores, registrándolas en el mural o cuaderno.`,
      recursos: rec,
      evidencia: esGrado1
        ? `Dibujo o expresión oral de su predicción sobre ${c1}.`
        : `Registro de pregunta investigable y predicción inicial (${c1}).`,
      tipoEvidencia: 'Conocimiento',
      criterio: f1.indicadorAlineado,
      instrumento: 'Guía de observación',
      ...f1,
    },
    {
      id: `sem-ind-${base}-2`,
      semana: 2,
      fechaRango: 'Fase 2 · Exploración',
      sesionesSemana: horasSemanales,
      minutosInicio: ritmo.inicio,
      minutosDesarrollo: ritmo.desarrollo,
      minutosCierre: ritmo.cierre,
      faseIndagacion: FASES_INDAGACION_ECBI[1],
      inicio: `Revisión rápida de la pregunta investigable y normas de trabajo seguro en ${f2.areaAlineada} para explorar: ${c2}.`,
      desarrollo: `${prefijoSesiones}${
        rutaIndagacion?.exploracionEvidencias ||
        `Exploración práctica vinculada a: ${p2 || c2}.`
      } Enfoque procedimental de la semana: ${p2 || c2}.`,
      cierre: esGrado1
        ? 'Registro ordenado con dibujos, marcas de conteo o palabras clave obtenidas en equipo.'
        : `Organización de datos, dibujos o tablas de observación obtenidos al explorar "${c2}".`,
      recursos: rec,
      evidencia: `Bitácora gráfica, tabla o registro de evidencias sobre ${c2}.`,
      tipoEvidencia: 'Desempeño',
      criterio: f2.indicadorAlineado,
      instrumento: 'Lista de cotejo',
      ...f2,
    },
    {
      id: `sem-ind-${base}-3`,
      semana: 3,
      fechaRango: 'Fase 3 · Reflexión',
      sesionesSemana: horasSemanales,
      minutosInicio: ritmo.inicio,
      minutosDesarrollo: ritmo.desarrollo,
      minutosCierre: ritmo.cierre,
      faseIndagacion: FASES_INDAGACION_ECBI[2],
      inicio: `Comparación directa entre las predicciones de la Fase 1 y las evidencias recogidas sobre "${c2}".`,
      desarrollo: `${prefijoSesiones}${
        rutaIndagacion?.conclusionesComunicacion ||
        'Contrastación de evidencias y construcción guiada de explicaciones.'
      } Formalización conceptual del área ${f3.areaAlineada}: ${c3}${
        a3 ? `. Actitud esperada: ${a3}.` : '.'
      }`,
      cierre:
        evaluacion?.formativa?.trim() ||
        (esGrado1
          ? `Dictado al docente de una conclusión colectiva sobre "${c3}" ("Descubrimos que... porque vimos...").`
          : `Redacción colectiva de una explicación sobre "${c3}" ("Afirmamos que... porque observamos...").`),
      recursos: rec,
      evidencia: `Explicación oral o gráfica sustentada con evidencias sobre ${c3}.`,
      tipoEvidencia: 'Conocimiento',
      criterio: f3.indicadorAlineado,
      instrumento: 'Escala estimativa',
      ...f3,
    },
    {
      id: `sem-ind-${base}-4`,
      semana: 4,
      fechaRango: 'Fase 4 · Aplicación',
      sesionesSemana: horasSemanales,
      minutosInicio: ritmo.inicio,
      minutosDesarrollo: ritmo.desarrollo,
      minutosCierre: ritmo.cierre,
      faseIndagacion: FASES_INDAGACION_ECBI[3],
      inicio: `Presentación de un nuevo reto cotidiano en ${f4.areaAlineada} para transferir lo comprendido sobre: ${c4}.`,
      desarrollo: `${prefijoSesiones}${
        semanaSugerida?.desarrollo?.trim() ||
        `Resolución práctica aplicando "${p4 || c4}" en el entorno escolar o familiar`
      }${a4 ? `. Se valora: ${a4}.` : '.'}`,
      cierre: `Autoevaluación de indagación sobre "${c4}": ¿Qué descubrí que antes no sabía y qué nueva pregunta me surge?`,
      recursos: rec,
      evidencia:
        evaluacion?.sumativa?.trim() ||
        semanaSugerida?.evidencia?.trim() ||
        `Producto o demostración aplicada sobre ${c4}.`,
      tipoEvidencia: 'Producto',
      criterio: f4.indicadorAlineado || semanaSugerida?.criterio || 'Aplica la explicación construida a una situación nueva.',
      instrumento: evaluacion?.instrumentoSumativo?.trim() || 'Rúbrica analítica',
      ...f4,
    },
  ];
}
