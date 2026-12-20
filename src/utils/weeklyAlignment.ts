import { FASES_INDAGACION_ECBI } from '../data/catalogs';
import { getDistribucionMinutosReal } from '../data/grade1WeeklySequences';
import {
  GradoId,
  ObjetivoCurricular,
  RutaIndagacion,
  Saberes,
  SemanaPlan,
  SubjectId,
} from '../types/meduca';

export interface FocoSemanalAlineado {
  areaAlineada: string;
  contenidoConceptual: string;
  contenidoProcedimental: string;
  contenidoActitudinal: string;
  indicadorAlineado: string;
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
