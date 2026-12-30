import { BIBLIOGRAFIA_MEDUCA_DEFAULT, CALENDARIO_ESCOLAR_2026 } from '../data/catalogs';
import { CURRICULUM_PRIMARIA_MEDUCA } from '../data/curriculum';
import { ProyectoInterdisciplinario } from '../types/meduca';

export interface ElementoCurricularAsignatura {
  etiqueta: string;
  asignaturaId: string;
  asignaturaNombre: string;
  area: string;
  aporte: string;
  competencias: string[];
  objetivoAprendizaje: string;
  indicadoresLogro: string[];
  temasContenidos: string;
}

export interface FaseOficialRow {
  fase: 'Planificación' | 'Ejecución' | 'Monitoreo y evaluación' | 'Cierre';
  proposito: string;
  actividadesPorSemana: string[];
}

export interface CronogramaRow {
  numero: number;
  actividad: string;
  /** Índices 0-based dentro de los 12 bloques semanales (Mes 1: 0..3, Mes 2: 4..7, Mes 3: 8..11) */
  semanasActivas: number[];
}

export interface FormatoOficialProyectoMEDUCA {
  justificacion: string;
  duracionEtiqueta: string;
  elementosPorAsignatura: ElementoCurricularAsignatura[];
  herramientasTecnologicas: string[];
  fasesOficiales: FaseOficialRow[];
  semanasEncabezado: string[];
  mesesCronograma: string[];
  cronograma: CronogramaRow[];
  instrumentosYCriterios: {
    instrumento: string;
    evidencia: string;
    criterio: string;
    semana: number;
  }[];
  referenciasBibliograficas: string;
  observacionesGuia: string;
}

const DIGITAL_KEYWORDS =
  /computador|tablet|proyector|digital|internet|scratch|bloque|app|aplicaci[oó]n|hoja de c[aá]lculo|excel|canva|powerpoint|diapositiva|formulario|blog|web|nube|ra\b|rv\b|merge|qr|audio|video|v[ií]deo|c[aá]mara|podcast|software|programa|simulador|red|wifi|impresora|pantalla|pizarra digital/i;

function obtenerMesesTrimestre(trimestre: 1 | 2 | 3): string[] {
  if (trimestre === 1) return ['Marzo', 'Abril', 'Mayo'];
  if (trimestre === 2) return ['Junio', 'Julio', 'Agosto'];
  return ['Septiembre', 'Octubre', 'Noviembre'];
}

function resumirTexto(texto: string, maxChars = 220): string {
  const limpio = texto.replace(/\s+/g, ' ').trim();
  if (limpio.length <= maxChars) return limpio;
  const corte = limpio.slice(0, maxChars);
  const ultimoPunto = Math.max(corte.lastIndexOf(';'), corte.lastIndexOf('.'), corte.lastIndexOf(','));
  return (ultimoPunto > maxChars * 0.6 ? corte.slice(0, ultimoPunto) : corte).trim() + '…';
}

export function construirFormatoOficialProyecto(
  proy: ProyectoInterdisciplinario
): FormatoOficialProyectoMEDUCA {
  const cal = CALENDARIO_ESCOLAR_2026[proy.trimestre];
  const duracionEtiqueta = `${proy.duracionSemanas} semanas (${cal.etiquetaFechas})`;

  // Justificación fiel al proyecto: responde al porqué y la importancia del reto
  const justificacion = `${proy.preguntaRetadora} Este proyecto es relevante para ${proy.grado}.º grado porque articula el eje transversal "${proy.ejeTransversal}" con aprendizajes reales del entorno panameño, culminando en el producto integrador: ${proy.productoFinal}`;

  // Elementos del currículo por cada asignatura articulada, extraídos directamente del programa oficial 2026
  const elementosPorAsignatura: ElementoCurricularAsignatura[] =
    proy.asignaturasArticuladas.map((asig, idx) => {
      const exacto =
        CURRICULUM_PRIMARIA_MEDUCA.find(
          (o) =>
            o.grado === proy.grado &&
            o.asignaturaId === asig.asignaturaId &&
            o.area === asig.area &&
            o.trimestre === proy.trimestre
        ) ??
        CURRICULUM_PRIMARIA_MEDUCA.find(
          (o) =>
            o.grado === proy.grado &&
            o.asignaturaId === asig.asignaturaId &&
            o.area === asig.area
        ) ??
        CURRICULUM_PRIMARIA_MEDUCA.find(
          (o) => o.grado === proy.grado && o.asignaturaId === asig.asignaturaId
        );

      const competencias = exacto?.competencias?.length
        ? exacto.competencias
        : proy.competencias;

      const objetivoAprendizaje = exacto
        ? exacto.objetivo
        : proy.objetivoIntegrador;

      const indicadoresLogro = exacto?.indicadores?.length
        ? exacto.indicadores.slice(0, 2)
        : proy.criteriosEvaluacion.slice(0, 2);

      const temasContenidos = exacto
        ? `${resumirTexto(exacto.contenidos.conceptual, 180)} — Aporte: ${asig.aporte}`
        : asig.aporte;

      return {
        etiqueta: `Asignatura ${idx + 1}`,
        asignaturaId: asig.asignaturaId,
        asignaturaNombre: asig.asignaturaNombre,
        area: asig.area,
        aporte: asig.aporte,
        competencias,
        objetivoAprendizaje,
        indicadoresLogro,
        temasContenidos,
      };
    });

  // Herramientas tecnológicas de apoyo (solo recursos digitales reales del proyecto o sugerencia colaborativa explícita)
  const digitales = proy.recursosSugeridos.filter((r) => DIGITAL_KEYWORDS.test(r));
  const herramientasTecnologicas =
    digitales.length > 0
      ? digitales
      : proy.grado >= 3
        ? [
            'Recursos digitales de apoyo colaborativo según disponibilidad del centro (proyector, tableta, hojas de cálculo o presentaciones educativas).',
          ]
        : [
            'Apoyo audiovisual guiado por el docente (láminas proyectadas, audio o videos educativos breves según disponibilidad del aula).',
          ];

  // Fases oficiales MEDUCA (Planificación, Ejecución, Monitoreo y evaluación, Cierre) × Semanas del proyecto
  const totalSemanas = Math.max(1, proy.etapas.length);
  const semanasEncabezado = proy.etapas.map((et) => `Semana ${et.semana}`);

  const fasesOficiales: FaseOficialRow[] = [
    {
      fase: 'Planificación',
      proposito: 'Determina el plan de actividades a realizar.',
      actividadesPorSemana: proy.etapas.map((et, i) =>
        i === 0
          ? `${et.fase}: ${et.inicio}`
          : `Organización previa: ${et.inicio}`
      ),
    },
    {
      fase: 'Ejecución',
      proposito: 'Desarrollo de tareas y producción de entregables.',
      actividadesPorSemana: proy.etapas.map((et) => et.desarrollo),
    },
    {
      fase: 'Monitoreo y evaluación',
      proposito: 'Permite ver el progreso y ajustes necesarios del proyecto.',
      actividadesPorSemana: proy.etapas.map(
        (et) => `Evidencia: ${et.evidencia} (${et.instrumento}).`
      ),
    },
    {
      fase: 'Cierre',
      proposito:
        'Formalización de la finalización del proyecto. Demostración de lo aprendido.',
      actividadesPorSemana: proy.etapas.map((et, i) =>
        i === totalSemanas - 1
          ? `${et.cierre} Producto final: ${proy.productoFinal}`
          : et.cierre
      ),
    },
  ];

  // Cronograma oficial (Mes 1..3 × S-1..S-4) alineado al trimestre del proyecto
  const mesesCronograma = obtenerMesesTrimestre(proy.trimestre);
  const offsetInicio = proy.trimestre === 1 ? 2 : proy.trimestre === 2 ? 3 : 2;
  const cronograma: CronogramaRow[] = proy.etapas.map((et, idx) => ({
    numero: idx + 1,
    actividad: et.fase,
    semanasActivas: [Math.min(11, offsetInicio + idx)],
  }));
  // Agregar fila de cierre / socialización si dura >= 2 semanas
  cronograma.push({
    numero: cronograma.length + 1,
    actividad: `Socialización y evaluación del producto final (${proy.etapas[totalSemanas - 1]?.instrumento || 'Rúbrica'})`,
    semanasActivas: [Math.min(11, offsetInicio + totalSemanas - 1)],
  });

  // Instrumentos de evaluación y criterios vinculados a las evidencias por semana
  const instrumentosYCriterios = proy.etapas.map((et, idx) => ({
    semana: et.semana,
    instrumento: et.instrumento,
    evidencia: et.evidencia,
    criterio:
      proy.criteriosEvaluacion[idx] ??
      proy.criteriosEvaluacion[proy.criteriosEvaluacion.length - 1] ??
      'Cumple con la evidencia esperada del proyecto.',
  }));

  const referenciasBibliograficas = `${BIBLIOGRAFIA_MEDUCA_DEFAULT} Programa de Estudio de ${proy.grado}.º Grado (${proy.asignaturasArticuladas.map((a) => a.asignaturaNombre).join(', ')}) y Guía para el desarrollo de proyectos de aprendizajes interdisciplinarios (MEDUCA).`;

  const observacionesGuia =
    'Señalamientos sobre fortalezas y debilidades durante la planificación, ejecución, monitoreo y evaluación del proyecto:';

  return {
    justificacion,
    duracionEtiqueta,
    elementosPorAsignatura,
    herramientasTecnologicas,
    fasesOficiales,
    semanasEncabezado,
    mesesCronograma,
    cronograma,
    instrumentosYCriterios,
    referenciasBibliograficas,
    observacionesGuia,
  };
}
