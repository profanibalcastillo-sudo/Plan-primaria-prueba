import {
  construirSemanasRealesGrado1,
  getDistribucionMinutosReal,
} from '../data/grade1WeeklySequences';
import {
  GradoId,
  ObjetivoCurricular,
  SubjectId,
  TemaSemanal,
} from '../types/meduca';

export type NivelComplejidad = 1 | 2 | 3 | 4;

export interface PerfilCognitivoGrado {
  grado: GradoId;
  edadAproximada: string;
  etapaDesarrollo: string;
  atencionSostenidaMin: string;
  enfoqueAprendizaje: string;
  estiloLenguaje: string;
  estrategiasRecomendadas: string[];
  pausaActivaSugerida: string;
  progresionSugerida: string;
}

export const PERFILES_COGNITIVOS_POR_GRADO: Record<GradoId, PerfilCognitivoGrado> = {
  1: {
    grado: 1,
    edadAproximada: '6–7 años',
    etapaDesarrollo: 'Pensamiento concreto (inicio de operaciones concretas)',
    atencionSostenidaMin: '10–12 min por actividad',
    enfoqueAprendizaje:
      'Vivencial, lúdico, manipulativo y visual, con repetición significativa y apoyo constante del docente.',
    estiloLenguaje: 'Frases muy cortas, claras, cotidianas y acompañadas de gestos o imágenes.',
    estrategiasRecomendadas: [
      'Manipulación de material concreto',
      'Juegos dirigidos y rondas',
      'Dramatización y modelado',
      'Repetición significativa con canciones o rimas',
    ],
    pausaActivaSugerida: 'Pausa motriz breve (2–3 min) entre actividades para sostener la atención.',
    progresionSugerida: 'Vivencial → Concreto → Pictórico simple → Verbalización guiada',
  },
  2: {
    grado: 2,
    edadAproximada: '7–8 años',
    etapaDesarrollo: 'Operaciones concretas iniciales',
    atencionSostenidaMin: '12–15 min por actividad',
    enfoqueAprendizaje:
      'Transición de la manipulación concreta al dibujo/esquema pictórico, con práctica guiada en parejas.',
    estiloLenguaje: 'Instrucciones directas de 1 a 2 pasos con ejemplos visibles en el tablero.',
    estrategiasRecomendadas: [
      'Material concreto y tarjetas ilustradas',
      'Lectura compartida y conversación guiada',
      'Representación pictórica',
      'Juegos de clasificación y secuencia',
    ],
    pausaActivaSugerida: 'Cambio de postura o estiramiento guiado al pasar de lo concreto al cuaderno.',
    progresionSugerida: 'Concreto → Pictórico → Práctica guiada → Expresión sencilla',
  },
  3: {
    grado: 3,
    edadAproximada: '8–9 años',
    etapaDesarrollo: 'Operaciones concretas en afianzamiento',
    atencionSostenidaMin: '15–18 min por actividad',
    enfoqueAprendizaje:
      'Exploración activa con material concreto y gráfico, inicio de clasificación lógica y cooperación en pequeños grupos.',
    estiloLenguaje: 'Claro, preciso y con vocabulario disciplinar básico explicado con ejemplos locales.',
    estrategiasRecomendadas: [
      'Observación y registro guiado',
      'Trabajo colaborativo en equipos pequeños',
      'Organizadores gráficos sencillos',
      'Resolución de situaciones cercanas al entorno',
    ],
    pausaActivaSugerida: 'Puesta en común breve de pie o intercambio de parejas para mantener el ritmo.',
    progresionSugerida: 'Exploración → Organización visual → Aplicación guiada → Socialización',
  },
  4: {
    grado: 4,
    edadAproximada: '9–10 años',
    etapaDesarrollo: 'Operaciones concretas consolidadas',
    atencionSostenidaMin: '18–20 min por actividad',
    enfoqueAprendizaje:
      'Comparación, categorización, resolución de problemas contextualizados y transición progresiva a lo simbólico.',
    estiloLenguaje: 'Estructurado, accesible y orientado a explicar causas y pasos seguidos.',
    estrategiasRecomendadas: [
      'Estudio de casos cotidianos',
      'Experimentos y demostraciones sencillas',
      'Cuadros comparativos y mapas simples',
      'Debates guiados con turnos de respeto',
    ],
    pausaActivaSugerida: 'Reflexión rápida en parejas («piensa, comenta y comparte»).',
    progresionSugerida: 'Observación → Clasificación/comparación → Aplicación → Explicación',
  },
  5: {
    grado: 5,
    edadAproximada: '10–11 años',
    etapaDesarrollo: 'Transición de pensamiento concreto a abstracto',
    atencionSostenidaMin: '20–25 min por actividad',
    enfoqueAprendizaje:
      'Análisis de relaciones, inferencias, formulación de hipótesis simples y proyectos colaborativos contextualizados.',
    estiloLenguaje: 'Preciso y reflexivo, promoviendo el uso correcto de términos de la asignatura.',
    estrategiasRecomendadas: [
      'Indagación guiada y predicción',
      'Análisis de fuentes, textos o datos reales',
      'Proyectos colaborativos con roles',
      'Síntesis en esquemas y exposiciones breves',
    ],
    pausaActivaSugerida: 'Chequeo de comprensión a mitad de clase mediante preguntas metacognitivas.',
    progresionSugerida: 'Exploración → Análisis de relaciones → Aplicación contextual → Síntesis',
  },
  6: {
    grado: 6,
    edadAproximada: '11–12 años',
    etapaDesarrollo: 'Pensamiento lógico-abstracto inicial',
    atencionSostenidaMin: '25–30 min por actividad',
    enfoqueAprendizaje:
      'Razonamiento crítico, argumentación basada en evidencias, modelación simbólica y autonomía progresiva.',
    estiloLenguaje: 'Formal apropiado para primaria superior, fomentando la argumentación y la metacognición.',
    estrategiasRecomendadas: [
      'Resolución de problemas complejos y auténticos',
      'Debates fundamentados y análisis crítico',
      'Diseño de productos o prototipos',
      'Autoevaluación y coevaluación con criterios',
    ],
    pausaActivaSugerida: 'Retroalimentación breve entre pares antes de la consolidación final.',
    progresionSugerida: 'Conceptualización → Análisis crítico → Transferencia → Síntesis y creación',
  },
};

export interface MetaNivelComplejidad {
  etiqueta: string;
  descripcion: string;
  paso: string;
  corto: string;
}

export const META_NIVEL_COMPLEJIDAD: Record<NivelComplejidad, MetaNivelComplejidad> = {
  1: {
    etiqueta: 'Inicial · Concreto',
    corto: 'Nivel 1 · Concreto',
    descripcion: 'Exploración vivencial, manipulación y reconocimiento en el entorno inmediato.',
    paso: 'Paso 1 de 4',
  },
  2: {
    etiqueta: 'Básico · Guiado',
    corto: 'Nivel 2 · Guiado',
    descripcion: 'Identificación, clasificación y práctica acompañada con apoyos visuales.',
    paso: 'Paso 2 de 4',
  },
  3: {
    etiqueta: 'Intermedio · Aplicación',
    corto: 'Nivel 3 · Aplicación',
    descripcion: 'Uso activo del saber en ejercicios, casos o situaciones de la vida cotidiana.',
    paso: 'Paso 3 de 4',
  },
  4: {
    etiqueta: 'Consolidación · Síntesis',
    corto: 'Nivel 4 · Síntesis',
    descripcion: 'Integración, explicación propia, transferencia y valoración del aprendizaje.',
    paso: 'Paso 4 de 4',
  },
};

export interface UnidadCurricularCatalogo {
  objetivoId: string;
  codigoObjetivo: string;
  area: string;
  tema: string;
  subtema: string;
  conceptual: string;
  procedimental: string;
  actitudinal: string;
  indicadores: string[];
  evidenciaSugerida?: string;
  criterioSugerido?: string;
  instrumentoSugerido?: string;
  recursosSugeridos?: string[];
  semanaSugerida?: ObjetivoCurricular['semanaSugerida'];
  nivelComplejidad: NivelComplejidad;
  etapaCognitiva: string;
  puntajeComplejidad: number;
  ordenOriginal: number;
  origenCatalogo: boolean;
}

const STOPWORDS_PROGRESION = new Set([
  'para', 'como', 'entre', 'sobre', 'desde', 'hasta', 'donde', 'cuando',
  'esta', 'este', 'estos', 'estas', 'unos', 'unas', 'cada', 'todo', 'toda',
  'todos', 'todas', 'con', 'sin', 'por', 'del', 'las', 'los', 'una', 'uno',
  'que', 'sus', 'mas', 'pero', 'sino', 'solo', 'ante', 'bajo', 'tras',
  'hacia', 'mediante', 'segun', 'traves', 'forma', 'partir', 'nivel', 'grado',
  'area', 'tema', 'uso', 'usos', 'tipo', 'tipos', 'base', 'valor', 'ejemplo',
  'ejemplos', 'aula', 'clase', 'escolar', 'concepto', 'caracteristicas',
  'importancia', 'funcion', 'funciones', 'definicion', 'elementos',
]);

const ABREVIATURAS_REGEX =
  /\b(p\.\s*ej|ej|etc|n|no|núm|sr|sra|dr|dra|prof|lic|mgtr|av|tel|aprox|pág|págs|cap|art|inc|a\.m|p\.m|vs|i\.e|d\.c|a\.c)\./gi;

function normalizarClave(texto: string): string[] {
  return (texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((tok) => tok.length >= 4 && !STOPWORDS_PROGRESION.has(tok));
}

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

export function segmentarTextoCurricular(texto?: string): string[] {
  if (!texto || !texto.trim()) return [];
  const normalizado = texto.replace(/\r\n/g, '\n').trim();
  const protegido = protegerAbreviaturas(normalizado);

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

  if (partes.length === 1 && partes[0].includes(',')) {
    const porComa = splitTopLevelCommas(partes[0]).filter((p) => p.length >= 3);
    if (porComa.length >= 3) {
      partes = porComa;
    }
  }

  return partes;
}

function resumirCorto(texto: string, maxLen = 96): string {
  const limpio = (texto || '').replace(/\s+/g, ' ').trim().replace(/[.;,\s]+$/, '');
  if (limpio.length <= maxLen) return limpio;
  const corte = limpio.slice(0, maxLen);
  const idx = corte.lastIndexOf(' ');
  return `${(idx > 28 ? corte.slice(0, idx) : corte).trim()}…`;
}

function limpiarNombreUnidad(raw: string, fallback: string): string {
  const limpio = (raw || '')
    .replace(/^(\d+(?:\.\d+)*[.)\-–—:\s]+)+/, '')
    .replace(/^[-–—•▪·\s]+/, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.;:,]+$/, '');

  if (!limpio) return fallback;
  const primera = limpio.split(/(?:\s*:\s*|\s+–\s+|\s+—\s+)/)[0].trim();
  return resumirCorto(primera.length >= 5 ? primera : limpio, 86);
}

/**
 * Evalúa la demanda cognitiva de un contenido/indicador usando progresión
 * concreto → abstracto, simple → complejo, vivencial → simbólico (Bloom/MEDUCA).
 */
export function evaluarComplejidadCognitiva(
  texto: string,
  indicador?: string
): { nivel: NivelComplejidad; etapa: string; puntaje: number } {
  const combinado = `${texto || ''} ${indicador || ''}`
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const patronesNivel4 = [
    /\b(evalua|evaluar|argumenta|argumentar|justifica|justificar|propone|proponer|disena|disenar|crea|crear|sintetiza|sintetizar|integra|integrar|formula|formular|elabora|elaborar|produce|producir|debate|debatir|sustenta|sustentar|proyecto|conclusion|abstract|hipotesis|inferencia|critico)\b/g,
  ];
  const patronesNivel3 = [
    /\b(aplica|aplicar|resuelve|resolver|calcula|calcular|construye|construir|explica|explicar|compara|comparar|analiza|analizar|demuestra|demostrar|representa|representar|utiliza|utilizar|emplea|emplear|interpreta|interpretar|redacta|redactar|organiza|organizar|modela|modelar|experimento|problema|ecuacion|fraccion|porcentaje)\b/g,
  ];
  const patronesNivel2 = [
    /\b(identifica|identificar|clasifica|clasificar|ordena|ordenar|describe|describir|diferencia|diferenciar|distingue|distinguir|relaciona|relacionar|agrupa|agrupar|completa|completar|asocia|asociar|selecciona|seleccionar|dibuja|dibujar|esquema|tabla|secuencia)\b/g,
  ];
  const patronesNivel1 = [
    /\b(reconoce|reconocer|explora|explorar|observa|observar|nombra|nombrar|senala|senalar|escucha|escuchar|imita|imitar|manipula|manipular|juega|jugar|canta|cantar|percibe|percibir|descubre|descubrir|menciona|mencionar|recuerda|recordar|vivencia|concreto|cuerpo|sentidos|saludo|cortesia|apresto|vocal|conteo)\b/g,
  ];

  const contar = (regs: RegExp[]) =>
    regs.reduce((acc, r) => acc + (combinado.match(r)?.length || 0), 0);

  const c1 = contar(patronesNivel1);
  const c2 = contar(patronesNivel2);
  const c3 = contar(patronesNivel3);
  const c4 = contar(patronesNivel4);

  const total = c1 + c2 + c3 + c4;
  if (total === 0) {
    return {
      nivel: 2,
      etapa: META_NIVEL_COMPLEJIDAD[2].etiqueta,
      puntaje: 2,
    };
  }

  const ponderado = (c1 * 1 + c2 * 2 + c3 * 3 + c4 * 4) / total;
  let nivel: NivelComplejidad = 2;
  if (ponderado < 1.65) nivel = 1;
  else if (ponderado < 2.45) nivel = 2;
  else if (ponderado < 3.25) nivel = 3;
  else nivel = 4;

  return {
    nivel,
    etapa: META_NIVEL_COMPLEJIDAD[nivel].etiqueta,
    puntaje: Number(ponderado.toFixed(2)),
  };
}

function distribuirListaPorIndice(lista: string[], index: number, total: number): string {
  if (lista.length === 0) return '';
  if (lista.length === 1) return lista[0];
  const target = Math.min(
    lista.length - 1,
    Math.floor((index * lista.length) / Math.max(1, total))
  );
  return lista[target];
}

function asignarIndicadoresPorAfinidad(
  concepto: string,
  procedimental: string,
  indicadores: string[],
  index: number,
  total: number
): string[] {
  const limpios = indicadores.map((i) => i.trim()).filter(Boolean);
  if (limpios.length === 0) return [];
  if (limpios.length === 1) return [limpios[0]];

  const claves = new Set(normalizarClave(`${concepto} ${procedimental}`));
  const puntuados = limpios.map((ind, idx) => {
    const tokens = normalizarClave(ind);
    let score = 0;
    tokens.forEach((tok) => {
      if (claves.has(tok)) score += 2;
      else if ([...claves].some((c) => c.slice(0, 5) === tok.slice(0, 5))) score += 1;
    });
    const dist = Math.abs(idx - Math.floor((index * limpios.length) / Math.max(1, total)));
    return { ind, score, dist, idx };
  });

  const maxScore = Math.max(...puntuados.map((p) => p.score));
  if (maxScore > 0) {
    const ordenados = [...puntuados].sort((a, b) => b.score - a.score || a.dist - b.dist);
    const seleccionados = ordenados.filter((p) => p.score === maxScore || p.score >= 2).slice(0, 2);
    if (seleccionados.length > 0) return seleccionados.map((s) => s.ind);
  }

  // Fallback por distribución proporcional sin mezclar todo el trimestre
  const idx = Math.min(
    limpios.length - 1,
    Math.floor((index * limpios.length) / Math.max(1, total))
  );
  return [limpios[idx]];
}

function extraerSubtemasDeObjetivo(obj: ObjetivoCurricular): Array<{
  tema: string;
  subtema: string;
  conceptual: string;
  procedimental: string;
  actitudinal: string;
}> {
  const concSegs = segmentarTextoCurricular(obj.contenidos.conceptual);
  const procSegs = segmentarTextoCurricular(obj.contenidos.procedimental);
  const actSegs = segmentarTextoCurricular(obj.contenidos.actitudinal);

  // Detectar si un conceptual trae formato "Tema: sub1, sub2, sub3"
  const expandidos: Array<{ tema: string; subtema: string; conceptual: string }> = [];
  concSegs.forEach((seg) => {
    const matchColon = /^([^:]{4,68}):\s*(.+)$/.exec(seg);
    if (matchColon) {
      const temaPadre = limpiarNombreUnidad(matchColon[1], obj.area);
      const subPartes = splitTopLevelCommas(matchColon[2]).filter((s) => s.length >= 3);
      if (subPartes.length >= 2) {
        subPartes.forEach((sub) => {
          expandidos.push({
            tema: temaPadre,
            subtema: limpiarNombreUnidad(sub, temaPadre),
            conceptual: `${temaPadre}: ${sub}`,
          });
        });
        return;
      }
    }
    const limpio = limpiarNombreUnidad(seg, obj.area);
    expandidos.push({
      tema: limpio,
      subtema: limpio,
      conceptual: seg,
    });
  });

  if (expandidos.length === 0) {
    const base = procSegs[0] || obj.area || 'Contenido del programa';
    const limpio = limpiarNombreUnidad(base, obj.area || 'Tema curricular');
    expandidos.push({
      tema: limpio,
      subtema: limpio,
      conceptual: obj.contenidos.conceptual.trim() || base,
    });
  }

  return expandidos.map((item, idx) => ({
    ...item,
    procedimental:
      distribuirListaPorIndice(procSegs, idx, expandidos.length) ||
      obj.contenidos.procedimental.trim(),
    actitudinal:
      distribuirListaPorIndice(actSegs, idx, expandidos.length) ||
      obj.contenidos.actitudinal.trim(),
  }));
}

/**
 * Extrae unidades curriculares reales desde el catálogo MEDUCA existente
 * (sin inventar temas y sin mezclar todo el trimestre en un bloque único).
 */
export function extraerUnidadesDelCatalogo(
  objetivosCatalogo: ObjetivoCurricular[],
  objetivoPrioritarioId?: string,
  areaFiltro?: string
): UnidadCurricularCatalogo[] {
  if (!objetivosCatalogo || objetivosCatalogo.length === 0) return [];

  const objetivoRef = objetivoPrioritarioId
    ? objetivosCatalogo.find((o) => o.id === objetivoPrioritarioId)
    : undefined;

  // Priorizar objetivos de la misma área para respetar Área → Tema → Subtema
  const areaObjetivo = (areaFiltro || objetivoRef?.area || '').trim().toLowerCase();
  const delMismoArea = areaObjetivo
    ? objetivosCatalogo.filter((o) => o.area.trim().toLowerCase() === areaObjetivo)
    : [];

  let seleccionados: ObjetivoCurricular[];
  if (objetivoRef && delMismoArea.length > 0) {
    // Usar el objetivo seleccionado y, si hay otros de la misma área en el mismo trimestre, incluirlos ordenados
    seleccionados = [
      objetivoRef,
      ...delMismoArea.filter((o) => o.id !== objetivoRef.id),
    ];
    // Si el objetivo seleccionado ya tiene varios subtemas propios, priorizamos ese objetivo para no mezclar áreas/temas ajenos
    const propios = extraerSubtemasDeObjetivo(objetivoRef);
    if (propios.length >= 3) {
      seleccionados = [objetivoRef];
    }
  } else if (delMismoArea.length > 0) {
    seleccionados = delMismoArea;
  } else if (objetivoRef) {
    seleccionados = [objetivoRef];
  } else {
    seleccionados = [...objetivosCatalogo];
  }

  const unidades: UnidadCurricularCatalogo[] = [];
  let ordenGlobal = 0;

  seleccionados.forEach((obj) => {
    const subUnidades = extraerSubtemasDeObjetivo(obj);
    subUnidades.forEach((sub, idx) => {
      const inds = asignarIndicadoresPorAfinidad(
        sub.conceptual,
        sub.procedimental,
        obj.indicadores,
        idx,
        subUnidades.length
      );
      const evalCog = evaluarComplejidadCognitiva(
        `${sub.tema} ${sub.subtema} ${sub.conceptual} ${sub.procedimental}`,
        inds[0]
      );

      unidades.push({
        objetivoId: obj.id,
        codigoObjetivo: obj.codigo,
        area: obj.area,
        tema: sub.tema,
        subtema: sub.subtema,
        conceptual: sub.conceptual,
        procedimental: sub.procedimental,
        actitudinal: sub.actitudinal,
        indicadores: inds.length > 0 ? inds : obj.indicadores.slice(0, 1),
        evidenciaSugerida:
          obj.evaluacion.formativa[idx % Math.max(1, obj.evaluacion.formativa.length)] ||
          obj.semanaSugerida.evidencia,
        criterioSugerido: inds[0] || obj.semanaSugerida.criterio,
        instrumentoSugerido: obj.semanaSugerida.instrumento || 'Lista de cotejo',
        recursosSugeridos: obj.recursosSugeridos,
        semanaSugerida: obj.semanaSugerida,
        nivelComplejidad: evalCog.nivel,
        etapaCognitiva: evalCog.etapa,
        puntajeComplejidad: evalCog.puntaje,
        ordenOriginal: ordenGlobal,
        origenCatalogo: true,
      });
      ordenGlobal += 1;
    });
  });

  return unidades;
}

export interface FaseProgresivaDef {
  id: 'exploracion' | 'practica' | 'aplicacion' | 'consolidacion';
  nombre: string;
  etiquetaSubtema: string;
  verboPorNivel: (grado: GradoId) => string;
  tipoEvidencia: 'Conocimiento' | 'Desempeño' | 'Producto';
  instrumento: string;
}

export const FASES_PROGRESION: FaseProgresivaDef[] = [
  {
    id: 'exploracion',
    nombre: 'Exploración vivencial',
    etiquetaSubtema: 'Acercamiento concreto y saberes previos',
    verboPorNivel: (g) => (g <= 2 ? 'Reconocer y explorar' : 'Explorar e identificar'),
    tipoEvidencia: 'Conocimiento',
    instrumento: 'Lista de cotejo',
  },
  {
    id: 'practica',
    nombre: 'Práctica guiada',
    etiquetaSubtema: 'Comprensión y práctica acompañada',
    verboPorNivel: (g) => (g <= 2 ? 'Practicar con apoyo' : 'Clasificar y practicar'),
    tipoEvidencia: 'Desempeño',
    instrumento: 'Escala estimativa',
  },
  {
    id: 'aplicacion',
    nombre: 'Aplicación contextualizada',
    etiquetaSubtema: 'Uso en situaciones cotidianas',
    verboPorNivel: (g) => (g <= 2 ? 'Usar en ejemplos reales' : 'Aplicar en contexto'),
    tipoEvidencia: 'Producto',
    instrumento: 'Escala estimativa',
  },
  {
    id: 'consolidacion',
    nombre: 'Consolidación y cierre',
    etiquetaSubtema: 'Integración, repaso y valoración',
    verboPorNivel: (g) => (g <= 2 ? 'Mostrar lo aprendido' : 'Integrar y explicar'),
    tipoEvidencia: 'Producto',
    instrumento: 'Rúbrica analítica',
  },
];

function seleccionarFasesParaCantidad(cantidad: number): FaseProgresivaDef[] {
  if (cantidad <= 1) return [FASES_PROGRESION[1]];
  if (cantidad === 2) return [FASES_PROGRESION[0], FASES_PROGRESION[2]];
  if (cantidad === 3) return [FASES_PROGRESION[0], FASES_PROGRESION[1], FASES_PROGRESION[3]];
  if (cantidad === 4) return [...FASES_PROGRESION];
  // Más de 4 semanas para una misma unidad: ciclar en espiral sin repetir consecutivo
  const out: FaseProgresivaDef[] = [];
  for (let i = 0; i < cantidad; i += 1) {
    out.push(FASES_PROGRESION[i % FASES_PROGRESION.length]);
  }
  return out;
}

export interface ActividadesEdadResult {
  inicio: string;
  desarrollo: string;
  cierre: string;
  evidencia: string;
  tipoEvidencia: 'Conocimiento' | 'Desempeño' | 'Producto';
  criterio: string;
  instrumento: string;
  recursos: string;
  enfoqueEdad: string;
}

/**
 * Construye actividades inicio/desarrollo/cierre, evidencia y recursos
 * adaptados estrictamente a la edad real del grado y a los minutos disponibles.
 */
export function construirActividadesAdecuadasEdad(params: {
  grado: GradoId;
  area: string;
  tema: string;
  subtema: string;
  conceptual: string;
  procedimental: string;
  actitudinal: string;
  indicador: string;
  fase: FaseProgresivaDef;
  asignaturaId?: SubjectId;
  duracionSesionMin?: 40 | 45;
  conexionAnterior?: string;
  recursosBase?: string[];
  evidenciaBase?: string;
  instrumentoBase?: string;
}): ActividadesEdadResult {
  const perfil = PERFILES_COGNITIVOS_POR_GRADO[params.grado] || PERFILES_COGNITIVOS_POR_GRADO[1];
  const ritmo = getDistribucionMinutosReal(
    params.asignaturaId || 'espanol',
    params.duracionSesionMin || 45
  );
  const temaCorto = resumirCorto(params.tema, 68);
  const subtemaCorto = resumirCorto(params.subtema, 68);
  const foco = subtemaCorto && subtemaCorto !== temaCorto ? `${temaCorto} (${subtemaCorto})` : temaCorto;
  const concCorto = resumirCorto(params.conceptual, 95);
  const procCorto = resumirCorto(params.procedimental, 100);
  const actCorto = resumirCorto(params.actitudinal, 85);
  const indCorto = resumirCorto(params.indicador, 115);
  const puente = params.conexionAnterior ? ` ${params.conexionAnterior}` : '';

  let inicio = '';
  let desarrollo = '';
  let cierre = '';
  let evidencia = '';
  let recursosDefault = '';

  if (params.grado <= 2) {
    // 1.º y 2.º grado (6–8 años): concreto, atención corta, juego, manipulación, visual
    inicio = `(${ritmo.inicio} min) Dinámica breve con juego, lámina o material manipulable sobre «${foco}».${puente} Preguntas orales simples para activar lo que los niños ya conocen.`;
    if (params.fase.id === 'exploracion') {
      desarrollo = `(${ritmo.desarrollo} min) En dos momentos cortos (con pausa motriz breve de 2 min): manipulación y observación directa de «${concCorto}» con objetos del aula, tarjetas o dibujos grandes; práctica oral guiada paso a paso${procCorto ? ` (${procCorto})` : ''}.`;
      cierre = `(${ritmo.cierre} min) Juego de repaso («encuentra o señala») para recordar lo explorado hoy y autoevaluación visual con caritas.${actCorto ? ` Se valora: ${actCorto}.` : ''}`;
      evidencia = `Participación oral y manipulación guiada de tarjetas u objetos sobre «${temaCorto}».`;
    } else if (params.fase.id === 'practica') {
      desarrollo = `(${ritmo.desarrollo} min) Práctica acompañada en dos bloques breves: modelado del docente y luego trabajo con material concreto y ficha ilustrada sobre «${concCorto}»${procCorto ? `, realizando: ${procCorto}` : ''}.`;
      cierre = `(${ritmo.cierre} min) Socialización en parejas mostrando un ejemplo sencillo y retroalimentación positiva inmediata sobre el avance.${actCorto ? ` Actitud: ${actCorto}.` : ''}`;
      evidencia = `Ficha visual o trabajo práctico guiado sobre «${subtemaCorto}».`;
    } else if (params.fase.id === 'aplicacion') {
      desarrollo = `(${ritmo.desarrollo} min) Reto lúdico en equipos pequeños: resolver una situación cercana del aula o casa usando «${foco}»${procCorto ? ` mediante ${procCorto}` : ''}, con pausa activa breve al cambiar de actividad.`;
      cierre = `(${ritmo.cierre} min) Galería breve o muestra oral («¿qué usé y cómo lo hice?») alineada con: ${indCorto}.`;
      evidencia = `Producto concreto sencillo (dibujo rotulado, maqueta o juego resuelto) de «${foco}».`;
    } else {
      desarrollo = `(${ritmo.desarrollo} min) Estaciones cortas de repaso manipulativo y gráfico para afianzar «${foco}», corrigiendo dudas con apoyo cercano y celebrando los logros alcanzados.`;
      cierre = `(${ritmo.cierre} min) Rueda de cierre: cada niño comparte algo que ahora sabe hacer solo sobre «${temaCorto}» y marca su nivel de logro con semáforo visual.`;
      evidencia = `Demostración práctica final del aprendizaje esperado en «${temaCorto}».`;
    }
    recursosDefault = 'Material concreto manipulable, tarjetas ilustradas, láminas grandes, lápices de colores, cuaderno y música o gestos para pausa activa.';
  } else if (params.grado <= 4) {
    // 3.º y 4.º grado (8–10 años): concreto → pictórico, organización visual, cooperación
    inicio = `(${ritmo.inicio} min) Activación de saberes previos con imagen, pregunta detonante o ejemplo local vinculado a «${foco}».${puente}`;
    if (params.fase.id === 'exploracion') {
      desarrollo = `(${ritmo.desarrollo} min) Observación guiada y registro en organizador gráfico sencillo sobre «${concCorto}». Trabajo en parejas para identificar ideas clave${procCorto ? ` y practicar: ${procCorto}` : ''}.`;
      cierre = `(${ritmo.cierre} min) Puesta en común de hallazgos y construcción colectiva de una regla o definición clara de «${temaCorto}».`;
      evidencia = `Organizador gráfico o registro inicial con ejemplos propios de «${temaCorto}».`;
    } else if (params.fase.id === 'practica') {
      desarrollo = `(${ritmo.desarrollo} min) Modelado breve seguido de práctica cooperativa en grupos de 3–4 estudiantes sobre «${foco}»${procCorto ? `, aplicando: ${procCorto}` : ''}. Monitoreo docente y ajuste inmediato.`;
      cierre = `(${ritmo.cierre} min) Intercambio de respuestas entre parejas para verificar aciertos y fortalecer: ${actCorto || 'el respeto y la cooperación'}.`;
      evidencia = `Taller práctico o guía resuelta en equipo sobre «${subtemaCorto}».`;
    } else if (params.fase.id === 'aplicacion') {
      desarrollo = `(${ritmo.desarrollo} min) Resolución de un problema o caso cotidiano del entorno escolar/comunitario utilizando «${foco}»${procCorto ? ` (${procCorto})` : ''}, combinando representación gráfica y escrita.`;
      cierre = `(${ritmo.cierre} min) Presentación breve de soluciones y verificación del criterio: ${indCorto}.`;
      evidencia = `Solución explicada de un caso cotidiano o producto aplicado sobre «${foco}».`;
    } else {
      desarrollo = `(${ritmo.desarrollo} min) Actividad integradora por retos progresivos que conecta los subtemas trabajados de «${temaCorto}», promoviendo la comparación y el repaso activo.`;
      cierre = `(${ritmo.cierre} min) Síntesis final («3 ideas que aprendí y 1 duda») y autoevaluación guiada con lista de cotejo.`;
      evidencia = `Evidencia integradora (cuadro comparativo, cartel o ejercicio aplicado) de «${temaCorto}».`;
    }
    recursosDefault = 'Cuaderno, pizarra, organizadores gráficos impresos, material concreto o de apoyo visual y recursos del entorno.';
  } else {
    // 5.º y 6.º grado (10–12 años): transición a abstracto, análisis, argumentación y proyectos
    inicio = `(${ritmo.inicio} min) Situación problema o pregunta retadora sobre «${foco}» para activar conocimientos previos y formular una predicción inicial.${puente}`;
    if (params.fase.id === 'exploracion') {
      desarrollo = `(${ritmo.desarrollo} min) Indagación guiada a partir de fuentes, datos o ejemplos reales relacionados con «${concCorto}». Síntesis preliminar en esquema o tabla comparativa${procCorto ? ` (${procCorto})` : ''}.`;
      cierre = `(${ritmo.cierre} min) Plenaria breve para contrastar hipótesis iniciales con lo observado y precisar el concepto clave.`;
      evidencia = `Esquema analítico o notas de indagación sobre «${temaCorto}».`;
    } else if (params.fase.id === 'practica') {
      desarrollo = `(${ritmo.desarrollo} min) Ejercitación progresiva y análisis colaborativo de casos sobre «${foco}»${procCorto ? `, ejecutando: ${procCorto}` : ''}. Justificación verbal y escrita de los pasos empleados.`;
      cierre = `(${ritmo.cierre} min) Revisión cruzada entre pares con criterios claros, reforzando: ${actCorto || 'el rigor y el pensamiento crítico'}.`;
      evidencia = `Guía de análisis o taller resuelto con justificación de procedimientos sobre «${subtemaCorto}».`;
    } else if (params.fase.id === 'aplicacion') {
      desarrollo = `(${ritmo.desarrollo} min) Resolución de un desafío contextualizado de la comunidad panameña integrando «${foco}»${procCorto ? ` mediante ${procCorto}` : ''}. Elaboración de argumento, modelo o producto funcional.`;
      cierre = `(${ritmo.cierre} min) Socialización sustentada y retroalimentación frente al indicador: ${indCorto}.`;
      evidencia = `Producto o sustentación argumentada aplicando «${foco}» en un contexto real.`;
    } else {
      desarrollo = `(${ritmo.desarrollo} min) Taller de síntesis y transferencia donde los estudiantes integran «${temaCorto}» en una situación nueva, comparando estrategias y evaluando resultados.`;
      cierre = `(${ritmo.cierre} min) Metacognición individual (qué estrategia funcionó mejor y cómo mejorar) y coevaluación con rúbrica o escala.`;
      evidencia = `Informe breve, prototipo o sustentación de síntesis sobre «${temaCorto}».`;
    }
    recursosDefault = 'Textos o fuentes de consulta, guías de indagación, cuaderno, pizarra, organizadores gráficos y recursos digitales si están disponibles.';
  }

  return {
    inicio,
    desarrollo,
    cierre,
    evidencia: params.evidenciaBase?.trim() && params.fase.id === 'aplicacion'
      ? `${params.evidenciaBase.trim()} (foco: ${temaCorto})`
      : evidencia,
    tipoEvidencia: params.fase.tipoEvidencia,
    criterio: params.indicador,
    instrumento: params.instrumentoBase?.trim() || params.fase.instrumento,
    recursos:
      params.recursosBase && params.recursosBase.length > 0
        ? params.recursosBase.join(', ')
        : recursosDefault,
    enfoqueEdad: `${perfil.grado}.º grado (${perfil.edadAproximada}) · ${perfil.etapaDesarrollo} · Atención: ${perfil.atencionSostenidaMin}. ${perfil.enfoqueAprendizaje}`,
  };
}

function construirObjetivoEspecificoProgresivo(
  grado: GradoId,
  area: string,
  tema: string,
  subtema: string,
  fase: FaseProgresivaDef,
  indicador?: string
): string {
  const verbo = fase.verboPorNivel(grado);
  const foco =
    subtema && subtema !== tema
      ? `${tema} — específicamente ${subtema}`
      : tema;
  const indRef = indicador
    ? ` para demostrar: ${resumirCorto(indicador, 105)}`
    : ` en el área de ${area || 'la asignatura'}`;
  return `${verbo} ${foco}${indRef}.`.replace(/\.\.$/, '.');
}

export interface OpcionesOrdenarDistribuir {
  asignaturaId?: SubjectId;
  duracionSesionMin?: 40 | 45;
  horasSemanales?: number;
  areaFallback?: string;
}

/**
 * Ordena las unidades del catálogo según progresión cognitiva (concreto → abstracto,
 * simple → complejo, vivencial → simbólico) respetando la secuencia lógica del programa
 * y las distribuye dinámicamente entre las semanas reales del trimestre (sin hardcodear).
 * Garantiza que nunca se repitan semanas consecutivas idénticas y que cada semana
 * construya sobre la anterior.
 */
export function ordenarYDistribuirTemasPorProgresion(
  unidades: UnidadCurricularCatalogo[],
  semanasTrimestre: number,
  grado: GradoId,
  opciones: OpcionesOrdenarDistribuir = {}
): TemaSemanal[] {
  const totalSemanas = Math.max(1, Math.min(30, Math.floor(Number(semanasTrimestre) || 1)));
  if (!unidades || unidades.length === 0) return [];

  // 1) Ordenar por progresión cognitiva: concreto → abstracto, simple → complejo;
  //    ante empate o cercanía, respetar el orden lógico oficial del currículo MEDUCA.
  const ordenadas = [...unidades].sort((a, b) => {
    if (a.nivelComplejidad !== b.nivelComplejidad) {
      return a.nivelComplejidad - b.nivelComplejidad;
    }
    if (Math.abs(a.puntajeComplejidad - b.puntajeComplejidad) >= 0.45) {
      return a.puntajeComplejidad - b.puntajeComplejidad;
    }
    return a.ordenOriginal - b.ordenOriginal;
  });

  // 2) Ajustar la lista de unidades a la cantidad REAL de semanas del trimestre
  interface SlotSemanal {
    unidad: UnidadCurricularCatalogo;
    fase: FaseProgresivaDef;
    nivelEfectivo: NivelComplejidad;
    semanaNumero: number;
    indiceDentroDeUnidad: number;
    totalEnUnidad: number;
  }

  const slots: SlotSemanal[] = [];

  if (ordenadas.length > totalSemanas) {
    // Consolidar unidades adyacentes afines para cubrir todo en las semanas reales disponibles
    const grupos: UnidadCurricularCatalogo[][] = Array.from(
      { length: totalSemanas },
      () => []
    );
    ordenadas.forEach((u, idx) => {
      const bucket = Math.min(
        totalSemanas - 1,
        Math.floor((idx * totalSemanas) / ordenadas.length)
      );
      grupos[bucket].push(u);
    });

    grupos.forEach((grupo, idx) => {
      const base = grupo[0];
      const fusionada: UnidadCurricularCatalogo =
        grupo.length === 1
          ? base
          : {
              ...base,
              tema: base.tema,
              subtema: grupo
                .map((g) => g.subtema)
                .filter((v, i, arr) => v && arr.indexOf(v) === i)
                .join(' · '),
              conceptual: grupo
                .map((g) => g.conceptual)
                .filter((v, i, arr) => v && arr.indexOf(v) === i)
                .join('; '),
              procedimental: grupo
                .map((g) => g.procedimental)
                .filter((v, i, arr) => v && arr.indexOf(v) === i)
                .join('; '),
              actitudinal: grupo
                .map((g) => g.actitudinal)
                .filter((v, i, arr) => v && arr.indexOf(v) === i)
                .join('; '),
              indicadores: Array.from(new Set(grupo.flatMap((g) => g.indicadores))).slice(0, 3),
              nivelComplejidad: Math.max(...grupo.map((g) => g.nivelComplejidad)) as NivelComplejidad,
            };
      const ratioProgreso = totalSemanas === 1 ? 0.5 : idx / (totalSemanas - 1);
      const fase =
        ratioProgreso < 0.25
          ? FASES_PROGRESION[0]
          : ratioProgreso < 0.55
            ? FASES_PROGRESION[1]
            : ratioProgreso < 0.85
              ? FASES_PROGRESION[2]
              : FASES_PROGRESION[3];
      slots.push({
        unidad: fusionada,
        fase,
        nivelEfectivo: Math.min(
          4,
          Math.max(1, Math.round(1 + ratioProgreso * 3))
        ) as NivelComplejidad,
        semanaNumero: idx + 1,
        indiceDentroDeUnidad: 0,
        totalEnUnidad: 1,
      });
    });
  } else {
    // Repartir dinámicamente las unidades entre totalSemanas:
    // cada unidad recibe ≥1 semana; las semanas extra se expanden en fases progresivas distintas
    const baseCount = Math.floor(totalSemanas / ordenadas.length);
    const resto = totalSemanas % ordenadas.length;
    let semanaCursor = 1;

    ordenadas.forEach((unidad, uIdx) => {
      // Dar semanas extra preferentemente a las últimas/más complejas o primeras de la unidad
      const asignarExtra = uIdx < resto ? 1 : 0;
      const cantidadSemanasUnidad = baseCount + asignarExtra;
      const fases = seleccionarFasesParaCantidad(cantidadSemanasUnidad);

      for (let k = 0; k < cantidadSemanasUnidad; k += 1) {
        const fase = fases[k];
        const ratioGlobal =
          totalSemanas === 1 ? 0.5 : (semanaCursor - 1) / (totalSemanas - 1);
        const nivelAjustado = Math.min(
          4,
          Math.max(
            unidad.nivelComplejidad,
            Math.round(1 + ratioGlobal * 2.6 + (k > 0 ? Math.min(1, k * 0.5) : 0))
          )
        ) as NivelComplejidad;

        slots.push({
          unidad,
          fase,
          nivelEfectivo:
            k > 0 && slots.length > 0 && nivelAjustado < slots[slots.length - 1].nivelEfectivo
              ? slots[slots.length - 1].nivelEfectivo
              : Math.min(4, Math.max(1, Math.round(1 + ratioGlobal * 3))) as NivelComplejidad,
          semanaNumero: semanaCursor,
          indiceDentroDeUnidad: k,
          totalEnUnidad: cantidadSemanasUnidad,
        });
        semanaCursor += 1;
      }
    });
  }

  // Verificar si existe secuencia oficial hecha a mano para 1.º grado
  const primerObjetivoId = slots[0]?.unidad.objetivoId;
  const secuenciasG1 =
    grado === 1 && primerObjetivoId && opciones.asignaturaId
      ? construirSemanasRealesGrado1(
          primerObjetivoId,
          opciones.horasSemanales || 4,
          opciones.asignaturaId,
          opciones.duracionSesionMin || 45
        )
      : null;

  const temasResultado: TemaSemanal[] = [];

  slots.forEach((slot, idx) => {
    const { unidad, fase, nivelEfectivo, semanaNumero, indiceDentroDeUnidad, totalEnUnidad } = slot;
    const areaFinal = unidad.area || opciones.areaFallback || '';
    const subtemaBase = unidad.subtema || unidad.tema;
    const subtemaFinal =
      totalEnUnidad > 1
        ? `${subtemaBase} — ${fase.etiquetaSubtema}`
        : subtemaBase;

    const temaAnterior = idx > 0 ? temasResultado[idx - 1] : undefined;
    const conexionAnterior = temaAnterior
      ? temaAnterior.titulo === unidad.tema
        ? `Profundiza «${unidad.tema}» a partir de la semana ${temaAnterior.numero} (${temaAnterior.faseProgresion || 'fase previa'}) hacia ${fase.nombre.toLowerCase()}.`
        : `Retoma saberes de la semana ${temaAnterior.numero} («${resumirCorto(temaAnterior.titulo, 52)}») para avanzar hacia «${resumirCorto(unidad.tema, 52)}».`
      : 'Semana inicial: parte de experiencias cotidianas y saberes previos del grupo.';

    const indPrincipal =
      unidad.indicadores[indiceDentroDeUnidad % Math.max(1, unidad.indicadores.length)] ||
      unidad.indicadores[0] ||
      `Evidencia avance esperado en «${unidad.tema}» (${fase.nombre}).`;

    const objetivoEspecifico = construirObjetivoEspecificoProgresivo(
      grado,
      areaFinal,
      unidad.tema,
      totalEnUnidad > 1 ? fase.etiquetaSubtema : unidad.subtema,
      fase,
      indPrincipal
    );

    const actividades = construirActividadesAdecuadasEdad({
      grado,
      area: areaFinal,
      tema: unidad.tema,
      subtema: subtemaFinal,
      conceptual: unidad.conceptual,
      procedimental: unidad.procedimental,
      actitudinal: unidad.actitudinal,
      indicador: indPrincipal,
      fase,
      asignaturaId: opciones.asignaturaId,
      duracionSesionMin: opciones.duracionSesionMin,
      conexionAnterior: idx > 0 ? conexionAnterior : undefined,
      recursosBase: unidad.recursosSugeridos,
      evidenciaBase: unidad.evidenciaSugerida,
      instrumentoBase: unidad.instrumentoSugerido,
    });

    // Si es 1.º grado y existe secuencia detallada oficial para este objetivo, usar sus actividades reales
    const modeloG1 =
      secuenciasG1 && unidad.objetivoId === primerObjetivoId && idx < secuenciasG1.length
        ? secuenciasG1[idx]
        : null;

    temasResultado.push({
      numero: semanaNumero,
      titulo: unidad.tema,
      subtema: subtemaFinal,
      area: areaFinal,
      objetivoId: unidad.objetivoId,
      codigoObjetivo: unidad.codigoObjetivo,
      objetivoEspecifico,
      contenidoConceptual: unidad.conceptual,
      contenidoProcedimental: unidad.procedimental,
      contenidoActitudinal: unidad.actitudinal,
      indicadores:
        unidad.indicadores.length > 0
          ? totalEnUnidad > 1
            ? [indPrincipal]
            : unidad.indicadores
          : [indPrincipal],
      semanasAsignadas: [semanaNumero],
      nivelComplejidad: nivelEfectivo,
      etapaCognitiva: META_NIVEL_COMPLEJIDAD[nivelEfectivo].etiqueta,
      faseProgresion: fase.nombre,
      conexionAnterior,
      enfoqueEdad: actividades.enfoqueEdad,
      inicio: modeloG1 ? modeloG1.inicio : actividades.inicio,
      desarrollo: modeloG1 ? modeloG1.desarrollo : actividades.desarrollo,
      cierre: modeloG1 ? modeloG1.cierre : actividades.cierre,
      evidencia: modeloG1 ? modeloG1.evidencia : actividades.evidencia,
      tipoEvidencia: modeloG1 ? modeloG1.tipoEvidencia : actividades.tipoEvidencia,
      criterio: modeloG1 ? modeloG1.criterio : actividades.criterio,
      instrumento: modeloG1 ? modeloG1.instrumento : actividades.instrumento,
      recursos: modeloG1 ? modeloG1.recursos : actividades.recursos,
      origenCatalogo: unidad.origenCatalogo,
      origen: unidad.origenCatalogo ? 'catalogo' : 'separadores',
    });
  });

  return temasResultado;
}
