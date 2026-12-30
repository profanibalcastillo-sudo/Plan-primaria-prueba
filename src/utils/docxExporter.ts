import {
  AlignmentType,
  BorderStyle,
  Document,
  Packer,
  PageOrientation,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableLayoutType,
  TableRow,
  TextRun,
  VerticalAlignTable,
  WidthType,
} from 'docx';
import {
  CALENDARIO_ESCOLAR_2026,
  DIAS_SEMANA,
  ETIQUETAS_BLOQUE,
} from '../data/catalogs';
import {
  HorarioSemanal,
  InstrumentoEvaluacion,
  PerfilCentro,
  PlanificacionGuardada,
  ProyectoInterdisciplinario,
} from '../types/meduca';
import { construirFormatoOficialProyecto } from './interdisciplinaryFormat';

const DOCX_MIME =
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

const FONT_FAMILY = 'Calibri';

// Paleta oficial institucional limpia (alineada a los PDF existentes)
const COLOR_PRIMARY = '1E40AF';
const COLOR_HEADER_SOFT = 'EFF6FF';
const COLOR_LABEL_BG = 'F1F5F9';
const COLOR_LABEL_ALT = 'F8FAFC';
const COLOR_ACTIVE_BG = 'BFDBFE';
const COLOR_BORDER = '94A3B8';
const COLOR_BORDER_LIGHT = 'CBD5E1';
const COLOR_TEXT = '0F172A';
const COLOR_WHITE = 'FFFFFF';

const LETTER_SHORT_TWIPS = 12240; // 8.5 in
const LETTER_LONG_TWIPS = 15840; // 11 in
const MARGIN_LANDSCAPE = 600; // ~10.6 mm
const MARGIN_PORTRAIT = 648; // ~11.4 mm
const USABLE_LANDSCAPE = LETTER_LONG_TWIPS - MARGIN_LANDSCAPE * 2; // 14640
const USABLE_PORTRAIT = LETTER_SHORT_TWIPS - MARGIN_PORTRAIT * 2; // 10944

type AlignValue = (typeof AlignmentType)[keyof typeof AlignmentType];
type VAlignValue = (typeof VerticalAlignTable)[keyof typeof VerticalAlignTable];

function trimestreRomano(t: number): string {
  if (t === 1) return 'I Trimestre';
  if (t === 2) return 'II Trimestre';
  return 'III Trimestre';
}

function tableBorders(color = COLOR_BORDER_LIGHT) {
  const border = { style: BorderStyle.SINGLE, size: 4, color };
  return {
    top: border,
    bottom: border,
    left: border,
    right: border,
    insideHorizontal: border,
    insideVertical: border,
  };
}

function noBorders() {
  const none = { style: BorderStyle.NONE, size: 0, color: COLOR_WHITE };
  return {
    top: none,
    bottom: none,
    left: none,
    right: none,
    insideHorizontal: none,
    insideVertical: none,
  };
}

interface CellOptions {
  width?: number;
  columnSpan?: number;
  rowSpan?: number;
  bold?: boolean;
  size?: number; // half-points (16 = 8pt)
  color?: string;
  fill?: string;
  align?: AlignValue;
  vAlign?: VAlignValue;
  padX?: number;
  padY?: number;
  borders?: Record<string, { style: (typeof BorderStyle)[keyof typeof BorderStyle]; size: number; color: string }>;
}

function cell(text: string, opts: CellOptions = {}): TableCell {
  const {
    width,
    columnSpan,
    rowSpan,
    bold = false,
    size = 15,
    color = COLOR_TEXT,
    fill,
    align = AlignmentType.LEFT,
    vAlign = VerticalAlignTable.TOP,
    padX = 90,
    padY = 65,
    borders,
  } = opts;

  const lines = (text ?? '').split(/\r?\n/);
  const paragraphs = lines.map(
    (line, idx) =>
      new Paragraph({
        alignment: align,
        spacing: { before: 0, after: idx < lines.length - 1 ? 35 : 0, line: 240 },
        children: [
          new TextRun({
            text: line,
            bold,
            size,
            color,
            font: FONT_FAMILY,
          }),
        ],
      })
  );

  return new TableCell({
    width: width !== undefined ? { size: width, type: WidthType.DXA } : undefined,
    columnSpan,
    rowSpan,
    verticalAlign: vAlign,
    shading: fill ? { type: ShadingType.CLEAR, color: 'auto', fill } : undefined,
    margins: { top: padY, bottom: padY, left: padX, right: padX },
    borders,
    children: paragraphs,
  });
}

function buildBanner(
  title: string,
  subtitle: string,
  extraLine: string | undefined,
  usableWidth: number
): Table {
  const paragraphs = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 40 },
      children: [
        new TextRun({
          text: title,
          bold: true,
          size: 21,
          color: COLOR_WHITE,
          font: FONT_FAMILY,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: extraLine ? 30 : 0 },
      children: [
        new TextRun({
          text: subtitle,
          bold: Boolean(extraLine),
          size: 17,
          color: COLOR_WHITE,
          font: FONT_FAMILY,
        }),
      ],
    }),
  ];

  if (extraLine) {
    paragraphs.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 0 },
        children: [
          new TextRun({
            text: extraLine,
            size: 15,
            color: COLOR_WHITE,
            font: FONT_FAMILY,
          }),
        ],
      })
    );
  }

  return new Table({
    width: { size: usableWidth, type: WidthType.DXA },
    columnWidths: [usableWidth],
    layout: TableLayoutType.FIXED,
    borders: noBorders(),
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: usableWidth, type: WidthType.DXA },
            shading: { type: ShadingType.CLEAR, color: 'auto', fill: COLOR_PRIMARY },
            margins: { top: 110, bottom: 110, left: 140, right: 140 },
            children: paragraphs,
          }),
        ],
      }),
    ],
  });
}

function spacer(after = 90): Paragraph {
  return new Paragraph({
    spacing: { before: 0, after },
    children: [],
  });
}

function sumCols(widths: number[], start: number, span = 1): number {
  let total = 0;
  for (let i = start; i < start + span; i++) {
    total += widths[i] || 0;
  }
  return total;
}

function normalizeWidths(ratios: number[], total: number): number[] {
  const sum = ratios.reduce((a, b) => a + b, 0);
  const out = ratios.map((r) => Math.floor((r / sum) * total));
  const diff = total - out.reduce((a, b) => a + b, 0);
  out[out.length - 1] += diff;
  return out;
}

function buildSignatureTable(
  items: { topLabel?: string; lineLabel: string; subLabel?: string }[],
  usableWidth: number
): Table {
  const colW = Math.floor(usableWidth / items.length);
  const widths = items.map((_, i) =>
    i === items.length - 1 ? usableWidth - colW * (items.length - 1) : colW
  );

  return new Table({
    width: { size: usableWidth, type: WidthType.DXA },
    columnWidths: widths,
    layout: TableLayoutType.FIXED,
    borders: noBorders(),
    rows: [
      new TableRow({
        cantSplit: true,
        children: items.map((sig, i) => {
          const children: Paragraph[] = [];
          if (sig.topLabel) {
            children.push(
              new Paragraph({
                spacing: { before: 0, after: 40 },
                children: [
                  new TextRun({
                    text: sig.topLabel,
                    bold: true,
                    size: 15,
                    color: COLOR_TEXT,
                    font: FONT_FAMILY,
                  }),
                ],
              })
            );
          }
          if (sig.subLabel !== undefined) {
            children.push(
              new Paragraph({
                alignment: sig.topLabel ? AlignmentType.LEFT : AlignmentType.CENTER,
                spacing: { before: sig.topLabel ? 0 : 280, after: sig.topLabel ? 260 : 30 },
                children: [
                  new TextRun({
                    text: sig.subLabel,
                    size: 15,
                    color: COLOR_TEXT,
                    font: FONT_FAMILY,
                  }),
                ],
              })
            );
          }
          children.push(
            new Paragraph({
              alignment: sig.topLabel ? AlignmentType.LEFT : AlignmentType.CENTER,
              border: {
                top: { style: BorderStyle.SINGLE, size: 6, color: '475569', space: 4 },
              },
              spacing: { before: sig.topLabel ? 0 : 20, after: 20 },
              children: [
                new TextRun({
                  text: sig.lineLabel,
                  bold: !sig.topLabel,
                  size: 15,
                  color: COLOR_TEXT,
                  font: FONT_FAMILY,
                }),
              ],
            })
          );

          return new TableCell({
            width: { size: widths[i], type: WidthType.DXA },
            margins: { top: 40, bottom: 20, left: 180, right: 180 },
            children,
          });
        }),
      }),
    ],
  });
}

function downloadDocxBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ---------------------------------------------------------------------------
// 1. PLANIFICACIÓN TRIMESTRAL / SEMANAL (.docx editable, Horizontal Letter)
// ---------------------------------------------------------------------------
export function construirDocumentoPlanificacionDOCX(
  plan: PlanificacionGuardada
): Document {
  const totalSesiones = plan.semanas.reduce(
    (sum, s) => sum + (Number(s.sesionesSemana) || plan.horasSemanales),
    0
  );
  const esTrimestral = (plan.tipo || 'trimestral') === 'trimestral';
  const semNum = plan.numeroSemanaTrimestre || plan.semanas[0]?.semana || 1;
  const subtitulo = esTrimestral
    ? 'PLANIFICACIÓN DIDÁCTICA TRIMESTRAL Y MANEJO DEL TIEMPO · EDUCACIÓN BÁSICA GENERAL'
    : `PLANIFICACIÓN DIDÁCTICA SEMANAL DE AULA · SEMANA ${semNum} · EDUCACIÓN BÁSICA GENERAL`;

  const wGen = normalizeWidths([1, 1, 1, 1], USABLE_LANDSCAPE);
  const tablaDatosGenerales = new Table({
    width: { size: USABLE_LANDSCAPE, type: WidthType.DXA },
    columnWidths: wGen,
    layout: TableLayoutType.FIXED,
    borders: tableBorders(),
    rows: [
      new TableRow({
        children: [
          cell(`Dirección Regional: ${plan.perfilSnapshot.direccionRegional || '—'}`, { width: wGen[0], size: 15 }),
          cell(`Centro Educativo: ${plan.perfilSnapshot.centroEducativo || '—'}`, { width: wGen[1], size: 15 }),
          cell(
            `SIACE: ${plan.perfilSnapshot.codigoSiace || '—'} · Jornada ${plan.perfilSnapshot.jornada || 'Matutina'}`,
            { width: wGen[2], size: 15 }
          ),
          cell(`Año Lectivo: ${plan.perfilSnapshot.anioLectivo || new Date().getFullYear()}`, { width: wGen[3], size: 15 }),
        ],
      }),
      new TableRow({
        children: [
          cell(`Docente: ${plan.perfilSnapshot.docente || '—'}`, { width: wGen[0], size: 15 }),
          cell(
            `Grado / Sección: ${plan.grado || 1}.º Grado (${plan.perfilSnapshot.seccion || 'A'})`,
            { width: wGen[1], size: 15 }
          ),
          cell(`Asignatura: ${plan.asignaturaNombre}`, { width: wGen[2], size: 15 }),
          cell(
            `Período: ${trimestreRomano(plan.trimestre)} (${plan.horasSemanales} h/sem · ${plan.duracionSesionMin || 45} min)`,
            { width: wGen[3], size: 15 }
          ),
        ],
      }),
      new TableRow({
        children: [
          cell(
            esTrimestral
              ? `Área del Programa: ${plan.area}`
              : `Área: ${plan.area}\nTema: ${plan.tema || plan.semanas[0]?.tema || '—'}`,
            { width: wGen[0], size: 15 }
          ),
          cell(
            esTrimestral
              ? `Código: ${plan.codigo} · Alcance: Trimestral (${plan.semanas.length} sem., ${totalSesiones} ses.)`
              : `Código: ${plan.codigo} · Semana ${semNum} de ${plan.totalSemanasTrimestre || plan.perfilSnapshot.semanasTrimestre || semNum} (${totalSesiones} ses.)`,
            { width: wGen[1], size: 15 }
          ),
          cell(`Fechas: ${plan.fechaInicio || 'Por definir'} al ${plan.fechaFin || 'Por definir'}`, {
            width: wGen[2],
            size: 15,
          }),
          cell(`Correlación: ${plan.correlacionAsignaturas || 'Transversal con Español y Valores'}`, {
            width: wGen[3],
            size: 15,
          }),
        ],
      }),
    ],
  });

  const buildSecuenciaTable = () => {
    const wSeq = normalizeWidths([27, 46, 38, 54, 36, 48], USABLE_LANDSCAPE);
    return new Table({
      width: { size: USABLE_LANDSCAPE, type: WidthType.DXA },
      columnWidths: wSeq,
      layout: TableLayoutType.FIXED,
      borders: tableBorders(),
      rows: [
        new TableRow({
          tableHeader: true,
          children: [
            'Semana y Tiempo',
            'Área y Contenidos (C/P/A) / Indicador',
            'Inicio',
            'Desarrollo',
            'Cierre',
            'Recursos y Evaluación MEDUCA',
          ].map((h, i) =>
            cell(h, {
              width: wSeq[i],
              bold: true,
              size: 14,
              color: COLOR_WHITE,
              fill: COLOR_PRIMARY,
              align: AlignmentType.CENTER,
              vAlign: VerticalAlignTable.CENTER,
            })
          ),
        }),
        ...plan.semanas.map((s) => {
          const mIni = s.minutosInicio ?? 10;
          const mDes = s.minutosDesarrollo ?? 25;
          const mCie = s.minutosCierre ?? 10;
          const ses = s.sesionesSemana || plan.horasSemanales;
          const faseExtra =
            plan.metodologia === 'Indagación guiada (ECBI)' && s.faseIndagacion
              ? `\n[${s.faseIndagacion}]`
              : '';
          const areaTxt = s.areaAlineada || plan.area || '—';
          const temaTxt = s.tema || (!esTrimestral ? plan.tema : '') || '';
          const concTxt = s.contenidoConceptual || plan.contenidos.conceptual || '—';
          const procTxt = s.contenidoProcedimental || plan.contenidos.procedimental || '—';
          const actTxt = s.contenidoActitudinal || plan.contenidos.actitudinal || '—';
          const indTxt = s.indicadorAlineado || plan.indicadores[0] || '—';
          return new TableRow({
            cantSplit: true,
            children: [
              cell(
                `Sem. ${s.semana}\n${s.fechaRango || ''}\n${ses} ses. (${mIni}'/${mDes}'/${mCie}')${faseExtra}`,
                { width: wSeq[0], size: 13 }
              ),
              cell(
                `Área: ${areaTxt}${temaTxt ? `\nTema: ${temaTxt}` : ''}\nC: ${concTxt}\nP: ${procTxt}\nA: ${actTxt}\nInd.: ${indTxt}`,
                { width: wSeq[1], size: 13 }
              ),
              cell(s.inicio || '—', { width: wSeq[2], size: 13 }),
              cell(s.desarrollo || '—', { width: wSeq[3], size: 13 }),
              cell(s.cierre || '—', { width: wSeq[4], size: 13 }),
              cell(
                `Recursos: ${s.recursos || '—'}\nEvidencia (${s.tipoEvidencia || 'Desempeño'}): ${s.evidencia || '—'}\nCriterio: ${s.criterio || '—'} (${s.instrumento || '—'})`,
                { width: wSeq[5], size: 13 }
              ),
            ],
          });
        }),
      ],
    });
  };

  const wObj = normalizeWidths([82, 88, 79], USABLE_LANDSCAPE);
  const tablaObj = new Table({
    width: { size: USABLE_LANDSCAPE, type: WidthType.DXA },
    columnWidths: wObj,
    layout: TableLayoutType.FIXED,
    borders: tableBorders(),
    rows: [
      new TableRow({
        tableHeader: true,
        children: [
          'Objetivo de Aprendizaje',
          'Derechos Fundamentales de Aprendizaje (DFA)',
          'Competencias Básicas y Ejes Transversales',
        ].map((h, i) =>
          cell(h, {
            width: wObj[i],
            bold: true,
            size: 15,
            color: COLOR_PRIMARY,
            fill: COLOR_HEADER_SOFT,
          })
        ),
      }),
      new TableRow({
        children: [
          cell(plan.objetivo, { width: wObj[0], size: 15 }),
          cell(plan.dfa.map((d, i) => `${i + 1}. ${d}`).join('\n'), { width: wObj[1], size: 15 }),
          cell(
            `Competencias:\n• ${plan.competencias.join('\n• ')}\n\nEjes transversales:\n• ${
              plan.ejesTransversales.length > 0 ? plan.ejesTransversales.join('\n• ') : 'Convivencia escolar'
            }`,
            { width: wObj[2], size: 15 }
          ),
        ],
      }),
    ],
  });

  const wSab = normalizeWidths([1, 1, 1], USABLE_LANDSCAPE);
  const tablaSaberes = new Table({
    width: { size: USABLE_LANDSCAPE, type: WidthType.DXA },
    columnWidths: wSab,
    layout: TableLayoutType.FIXED,
    borders: tableBorders(),
    rows: [
      new TableRow({
        tableHeader: true,
        children: [
          'Contenidos Conceptuales (Saber)',
          'Contenidos Procedimentales (Saber Hacer)',
          'Contenidos Actitudinales (Saber Ser)',
        ].map((h, i) =>
          cell(h, {
            width: wSab[i],
            bold: true,
            size: 15,
            color: COLOR_PRIMARY,
            fill: COLOR_HEADER_SOFT,
          })
        ),
      }),
      new TableRow({
        children: [
          cell(plan.contenidos.conceptual, { width: wSab[0], size: 15 }),
          cell(plan.contenidos.procedimental, { width: wSab[1], size: 15 }),
          cell(plan.contenidos.actitudinal, { width: wSab[2], size: 15 }),
        ],
      }),
    ],
  });

  const children: (Paragraph | Table)[] = [
    buildBanner(
      'REPÚBLICA DE PANAMÁ · MINISTERIO DE EDUCACIÓN (MEDUCA)',
      subtitulo,
      undefined,
      USABLE_LANDSCAPE
    ),
    spacer(90),
    tablaDatosGenerales,
    spacer(90),
  ];

  if (!esTrimestral) {
    children.push(buildSecuenciaTable(), spacer(90));
  }

  children.push(tablaObj, spacer(90), tablaSaberes, spacer(90));

  if (plan.metodologia === 'Indagación guiada (ECBI)' && plan.rutaIndagacion) {
    const wEcbi = normalizeWidths([1, 1, 1, 1], USABLE_LANDSCAPE);
    children.push(
      new Table({
        width: { size: USABLE_LANDSCAPE, type: WidthType.DXA },
        columnWidths: wEcbi,
        layout: TableLayoutType.FIXED,
        borders: tableBorders(),
        rows: [
          new TableRow({
            tableHeader: true,
            children: [
              '1. Focalización (Pregunta investigable)',
              '2. Predicción / Hipótesis inicial',
              '3. Exploración y Evidencias',
              '4. Reflexión, Explicación y Transferencia',
            ].map((h, i) =>
              cell(h, {
                width: wEcbi[i],
                bold: true,
                size: 14,
                color: COLOR_PRIMARY,
                fill: COLOR_HEADER_SOFT,
              })
            ),
          }),
          new TableRow({
            children: [
              cell(plan.rutaIndagacion.preguntaInvestigable || '—', { width: wEcbi[0], size: 14 }),
              cell(plan.rutaIndagacion.prediccionHipotesis || '—', { width: wEcbi[1], size: 14 }),
              cell(plan.rutaIndagacion.exploracionEvidencias || '—', { width: wEcbi[2], size: 14 }),
              cell(plan.rutaIndagacion.conclusionesComunicacion || '—', { width: wEcbi[3], size: 14 }),
            ],
          }),
        ],
      }),
      spacer(90)
    );
  }

  const wEval = normalizeWidths([1, 1, 1], USABLE_LANDSCAPE);
  children.push(
    new Table({
      width: { size: USABLE_LANDSCAPE, type: WidthType.DXA },
      columnWidths: wEval,
      layout: TableLayoutType.FIXED,
      borders: tableBorders(),
      rows: [
        new TableRow({
          tableHeader: true,
          children: [
            'Indicadores de Logro',
            'Evaluación (Diagnóstica / Formativa / Sumativa)',
            'Adecuaciones Curriculares (NEE · Decreto N.º 1)',
          ].map((h, i) =>
            cell(h, {
              width: wEval[i],
              bold: true,
              size: 15,
              color: COLOR_PRIMARY,
              fill: COLOR_HEADER_SOFT,
            })
          ),
        }),
        new TableRow({
          children: [
            cell(plan.indicadores.map((ind, i) => `${i + 1}. ${ind}`).join('\n'), {
              width: wEval[0],
              size: 15,
            }),
            cell(
              `Diagnóstica: ${plan.evaluacion.diagnostica}\n\nFormativa: ${plan.evaluacion.formativa}\n\nSumativa: ${plan.evaluacion.sumativa} (${plan.evaluacion.instrumentoSumativo})`,
              { width: wEval[1], size: 15 }
            ),
            cell(
              plan.adecuacionNEE.aplica
                ? `Aplica adecuación (${plan.adecuacionNEE.tipo}):\n${plan.adecuacionNEE.descripcion}`
                : 'No se registran adecuaciones NEE específicas para este grupo.',
              { width: wEval[2], size: 15 }
            ),
          ],
        }),
      ],
    }),
    spacer(90)
  );

  if (esTrimestral) {
    children.push(buildSecuenciaTable(), spacer(90));
  }

  if (plan.bibliografia && plan.bibliografia.trim()) {
    children.push(
      new Paragraph({
        spacing: { before: 40, after: 80 },
        children: [
          new TextRun({ text: 'Bibliografía / Fuentes de Referencia: ', bold: true, size: 15, font: FONT_FAMILY }),
          new TextRun({ text: plan.bibliografia, size: 15, font: FONT_FAMILY }),
        ],
      })
    );
  }

  if (plan.observacionesDocente.trim()) {
    children.push(
      new Paragraph({
        spacing: { before: 40, after: 100 },
        children: [
          new TextRun({ text: 'Observaciones del Docente: ', bold: true, size: 15, font: FONT_FAMILY }),
          new TextRun({ text: plan.observacionesDocente, size: 15, font: FONT_FAMILY }),
        ],
      })
    );
  }

  children.push(
    spacer(120),
    buildSignatureTable(
      [
        {
          lineLabel: 'Firma del Docente',
          subLabel: plan.perfilSnapshot.docente || `Docente de ${plan.grado || 1}.º Grado`,
        },
        {
          lineLabel: 'Vo. Bo. Dirección del Centro',
          subLabel: plan.perfilSnapshot.director || 'Director(a)',
        },
        {
          lineLabel: 'Coordinación / Supervisión',
          subLabel: plan.perfilSnapshot.coordinadorSupervisor || 'Supervisor(a)',
        },
      ],
      USABLE_LANDSCAPE
    )
  );

  return new Document({
    creator: 'Banco Curricular Primaria',
    title: `${esTrimestral ? 'Planificación Trimestral' : 'Planificación Semanal'} ${plan.codigo}`,
    sections: [
      {
        properties: {
          page: {
            size: {
              width: LETTER_SHORT_TWIPS,
              height: LETTER_LONG_TWIPS,
              orientation: PageOrientation.LANDSCAPE,
            },
            margin: {
              top: MARGIN_LANDSCAPE,
              bottom: MARGIN_LANDSCAPE,
              left: MARGIN_LANDSCAPE,
              right: MARGIN_LANDSCAPE,
            },
          },
        },
        children,
      },
    ],
  });
}

export async function exportarPlanificacionDOCX(plan: PlanificacionGuardada): Promise<void> {
  const esTrimestral = (plan.tipo || 'trimestral') === 'trimestral';
  const semNum = plan.numeroSemanaTrimestre || plan.semanas[0]?.semana || 1;
  const safeName = plan.asignaturaNombre.replace(/[^a-zA-Z0-9]/g, '_');
  const fileName = esTrimestral
    ? `MEDUCA_Trimestral_${plan.grado || 1}Grado_${safeName}_T${plan.trimestre}_${plan.codigo}.docx`
    : `MEDUCA_Semanal_${plan.grado || 1}Grado_${safeName}_T${plan.trimestre}_S${semNum}_${plan.codigo}.docx`;
  const rawBlob = await Packer.toBlob(construirDocumentoPlanificacionDOCX(plan));
  downloadDocxBlob(new Blob([rawBlob], { type: DOCX_MIME }), fileName);
}

// ---------------------------------------------------------------------------
// 2. HORARIO SEMANAL DE CLASES (.docx editable, Horizontal Letter)
// ---------------------------------------------------------------------------
export function construirDocumentoHorarioDOCX(
  horario: HorarioSemanal,
  perfil: PerfilCentro
): Document {
  const horasLabels =
    horario.turno === 'Matutina'
      ? ['7:00 - 7:45', '7:45 - 8:30', '8:30 - 9:15', '9:45 - 10:30', '10:30 - 11:15', '11:15 - 12:00', '12:00 - 12:45']
      : ['12:30 - 1:15', '1:15 - 2:00', '2:00 - 2:45', '3:15 - 4:00', '4:00 - 4:45', '4:45 - 5:30', '5:30 - 6:15'];

  const rowsData: string[][] = [0, 1, 2, 3, 4, 5, 6].map((slotIdx) => [
    `Bloque ${slotIdx + 1}\n(${horasLabels[slotIdx]})`,
    ...DIAS_SEMANA.map((dia) => ETIQUETAS_BLOQUE[horario.bloques[dia]?.[slotIdx] || 'libre']),
  ]);
  rowsData.splice(3, 0, [
    horario.turno === 'Matutina' ? 'Recreo\n(9:15 - 9:45)' : 'Recreo\n(2:45 - 3:15)',
    'Merienda y Recreo',
    'Merienda y Recreo',
    'Merienda y Recreo',
    'Merienda y Recreo',
    'Merienda y Recreo',
  ]);

  const widths = normalizeWidths([1.15, 1, 1, 1, 1, 1], USABLE_LANDSCAPE);

  return new Document({
    creator: 'Banco Curricular Primaria',
    title: `Horario Semanal ${perfil.grado || '1.º Grado'}`,
    sections: [
      {
        properties: {
          page: {
            size: {
              width: LETTER_SHORT_TWIPS,
              height: LETTER_LONG_TWIPS,
              orientation: PageOrientation.LANDSCAPE,
            },
            margin: {
              top: MARGIN_LANDSCAPE,
              bottom: MARGIN_LANDSCAPE,
              left: MARGIN_LANDSCAPE,
              right: MARGIN_LANDSCAPE,
            },
          },
        },
        children: [
          buildBanner(
            'MINISTERIO DE EDUCACIÓN DE PANAMÁ · HORARIO SEMANAL DE CLASES',
            `${perfil.centroEducativo} · ${perfil.grado || '1.º Grado'} (${perfil.seccion}) · Jornada ${horario.turno} · Bloques de ${horario.duracionBloqueMin} minutos`,
            undefined,
            USABLE_LANDSCAPE
          ),
          spacer(140),
          new Table({
            width: { size: USABLE_LANDSCAPE, type: WidthType.DXA },
            columnWidths: widths,
            layout: TableLayoutType.FIXED,
            borders: tableBorders(),
            rows: [
              new TableRow({
                tableHeader: true,
                children: ['Hora / Bloque', ...DIAS_SEMANA].map((h, i) =>
                  cell(h, {
                    width: widths[i],
                    bold: true,
                    size: 16,
                    color: COLOR_WHITE,
                    fill: COLOR_PRIMARY,
                    align: AlignmentType.CENTER,
                    vAlign: VerticalAlignTable.CENTER,
                    padY: 110,
                  })
                ),
              }),
              ...rowsData.map((r, rIdx) => {
                const esRecreo = rIdx === 3;
                return new TableRow({
                  cantSplit: true,
                  children: r.map((val, cIdx) =>
                    cell(val, {
                      width: widths[cIdx],
                      bold: cIdx === 0 || esRecreo,
                      size: 16,
                      fill: esRecreo ? COLOR_HEADER_SOFT : cIdx === 0 ? COLOR_LABEL_ALT : undefined,
                      align: AlignmentType.CENTER,
                      vAlign: VerticalAlignTable.CENTER,
                      padY: 110,
                    })
                  ),
                });
              }),
            ],
          }),
          spacer(260),
          buildSignatureTable(
            [
              { lineLabel: `Docente: ${perfil.docente || ''}`, subLabel: '' },
              { lineLabel: `Vo. Bo. ${perfil.director || 'Director(a)'}`, subLabel: '' },
            ],
            USABLE_LANDSCAPE
          ),
        ],
      },
    ],
  });
}

export async function exportarHorarioDOCX(
  horario: HorarioSemanal,
  perfil: PerfilCentro
): Promise<void> {
  const rawBlob = await Packer.toBlob(construirDocumentoHorarioDOCX(horario, perfil));
  downloadDocxBlob(
    new Blob([rawBlob], { type: DOCX_MIME }),
    `Horario_MEDUCA_${perfil.gradoId || 1}Grado_${perfil.seccion || 'A'}.docx`
  );
}

// ---------------------------------------------------------------------------
// 3. INSTRUMENTO DE EVALUACIÓN (.docx editable, Vertical Letter)
// ---------------------------------------------------------------------------
export function construirDocumentoInstrumentoDOCX(
  inst: InstrumentoEvaluacion,
  perfil: PerfilCentro
): Document {
  const wHead = normalizeWidths([1.2, 1], USABLE_PORTRAIT);
  const headTable = new Table({
    width: { size: USABLE_PORTRAIT, type: WidthType.DXA },
    columnWidths: wHead,
    layout: TableLayoutType.FIXED,
    borders: tableBorders(),
    rows: [
      new TableRow({
        children: [
          cell(`Centro Educativo: ${perfil.centroEducativo}`, { width: wHead[0], size: 16 }),
          cell(`Docente: ${perfil.docente}`, { width: wHead[1], size: 16 }),
        ],
      }),
      new TableRow({
        children: [
          cell(`Actividad / Título: ${inst.titulo}`, { width: wHead[0], size: 16, bold: true }),
          cell(`Objetivo: ${inst.objetivoCodigo || 'Curricular'}`, { width: wHead[1], size: 16 }),
        ],
      }),
      new TableRow({
        children: [
          cell('Nombre del Estudiante: ____________________________', { width: wHead[0], size: 16 }),
          cell('Fecha: ____ / ____ / 2026    Puntos: ____', { width: wHead[1], size: 16 }),
        ],
      }),
    ],
  });

  let tablaCriterios: Table;
  if (inst.tipo === 'Lista de cotejo') {
    const w = normalizeWidths([10, 90, 14, 14, 22, 14], USABLE_PORTRAIT);
    tablaCriterios = new Table({
      width: { size: USABLE_PORTRAIT, type: WidthType.DXA },
      columnWidths: w,
      layout: TableLayoutType.FIXED,
      borders: tableBorders(),
      rows: [
        new TableRow({
          tableHeader: true,
          children: ['N.º', 'Criterio de Evaluación Observable', 'Pts', 'Sí', 'En proceso', 'No'].map(
            (h, i) =>
              cell(h, {
                width: w[i],
                bold: true,
                size: 16,
                color: COLOR_WHITE,
                fill: COLOR_PRIMARY,
                align: i === 1 ? AlignmentType.LEFT : AlignmentType.CENTER,
                vAlign: VerticalAlignTable.CENTER,
                padY: 95,
              })
          ),
        }),
        ...inst.criterios.map(
          (c, idx) =>
            new TableRow({
              cantSplit: true,
              children: [
                cell(`${idx + 1}`, { width: w[0], size: 16, align: AlignmentType.CENTER }),
                cell(c.criterio, { width: w[1], size: 16 }),
                cell(`${c.ponderacion}`, { width: w[2], size: 16, align: AlignmentType.CENTER }),
                cell('[   ]', { width: w[3], size: 16, align: AlignmentType.CENTER }),
                cell('[   ]', { width: w[4], size: 16, align: AlignmentType.CENTER }),
                cell('[   ]', { width: w[5], size: 16, align: AlignmentType.CENTER }),
              ],
            })
        ),
      ],
    });
  } else if (inst.tipo === 'Escala estimativa') {
    const w = normalizeWidths([10, 72, 13, 20, 24, 19, 26], USABLE_PORTRAIT);
    tablaCriterios = new Table({
      width: { size: USABLE_PORTRAIT, type: WidthType.DXA },
      columnWidths: w,
      layout: TableLayoutType.FIXED,
      borders: tableBorders(),
      rows: [
        new TableRow({
          tableHeader: true,
          children: [
            'N.º',
            'Criterio de Evaluación',
            'Pts',
            'Siempre (5)',
            'Casi siempre (4)',
            'A veces (3)',
            'Requiere apoyo (1-2)',
          ].map((h, i) =>
            cell(h, {
              width: w[i],
              bold: true,
              size: 14,
              color: COLOR_WHITE,
              fill: COLOR_PRIMARY,
              align: i === 1 ? AlignmentType.LEFT : AlignmentType.CENTER,
              vAlign: VerticalAlignTable.CENTER,
              padY: 90,
            })
          ),
        }),
        ...inst.criterios.map(
          (c, idx) =>
            new TableRow({
              cantSplit: true,
              children: [
                cell(`${idx + 1}`, { width: w[0], size: 15, align: AlignmentType.CENTER }),
                cell(c.criterio, { width: w[1], size: 15 }),
                cell(`${c.ponderacion}`, { width: w[2], size: 15, align: AlignmentType.CENTER }),
                cell('', { width: w[3], size: 15, align: AlignmentType.CENTER }),
                cell('', { width: w[4], size: 15, align: AlignmentType.CENTER }),
                cell('', { width: w[5], size: 15, align: AlignmentType.CENTER }),
                cell('', { width: w[6], size: 15, align: AlignmentType.CENTER }),
              ],
            })
        ),
      ],
    });
  } else {
    const w = normalizeWidths([42, 12, 46, 46, 46], USABLE_PORTRAIT);
    tablaCriterios = new Table({
      width: { size: USABLE_PORTRAIT, type: WidthType.DXA },
      columnWidths: w,
      layout: TableLayoutType.FIXED,
      borders: tableBorders(),
      rows: [
        new TableRow({
          tableHeader: true,
          children: ['Criterio', 'Pts', 'Logrado', 'En Proceso', 'Por Iniciar'].map((h, i) =>
            cell(h, {
              width: w[i],
              bold: true,
              size: 15,
              color: COLOR_WHITE,
              fill: COLOR_PRIMARY,
              align: i === 1 ? AlignmentType.CENTER : AlignmentType.LEFT,
              vAlign: VerticalAlignTable.CENTER,
              padY: 90,
            })
          ),
        }),
        ...inst.criterios.map(
          (c) =>
            new TableRow({
              cantSplit: true,
              children: [
                cell(c.criterio, { width: w[0], size: 15, bold: true }),
                cell(`${c.ponderacion}`, { width: w[1], size: 15, align: AlignmentType.CENTER }),
                cell(c.nivelLogrado, { width: w[2], size: 14 }),
                cell(c.nivelEnProceso, { width: w[3], size: 14 }),
                cell(c.nivelInicial, { width: w[4], size: 14 }),
              ],
            })
        ),
      ],
    });
  }

  const totalPts = inst.criterios.reduce((acc, c) => acc + (Number(c.ponderacion) || 0), 0);

  return new Document({
    creator: 'Banco Curricular Primaria',
    title: inst.titulo,
    sections: [
      {
        properties: {
          page: {
            size: {
              width: LETTER_SHORT_TWIPS,
              height: LETTER_LONG_TWIPS,
              orientation: PageOrientation.PORTRAIT,
            },
            margin: {
              top: MARGIN_PORTRAIT,
              bottom: MARGIN_PORTRAIT,
              left: MARGIN_PORTRAIT,
              right: MARGIN_PORTRAIT,
            },
          },
        },
        children: [
          buildBanner(
            'MINISTERIO DE EDUCACIÓN DE PANAMÁ · INSTRUMENTO DE EVALUACIÓN',
            `${inst.tipo.toUpperCase()} · ${inst.asignaturaNombre.toUpperCase()} · ${inst.grado || 1}.º GRADO · ${trimestreRomano(inst.trimestre)}`,
            undefined,
            USABLE_PORTRAIT
          ),
          spacer(120),
          headTable,
          spacer(120),
          tablaCriterios,
          spacer(140),
          new Paragraph({
            spacing: { before: 40, after: 100 },
            children: [
              new TextRun({
                text: `Total de puntos: ${totalPts}`,
                bold: true,
                size: 18,
                font: FONT_FAMILY,
              }),
            ],
          }),
          new Paragraph({
            spacing: { before: 40, after: 0 },
            children: [
              new TextRun({
                text: 'Observaciones: __________________________________________________________________________',
                size: 16,
                font: FONT_FAMILY,
              }),
            ],
          }),
        ],
      },
    ],
  });
}

export async function exportarInstrumentoDOCX(
  inst: InstrumentoEvaluacion,
  perfil: PerfilCentro
): Promise<void> {
  const safeTitle = inst.titulo.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 30);
  const rawBlob = await Packer.toBlob(construirDocumentoInstrumentoDOCX(inst, perfil));
  downloadDocxBlob(
    new Blob([rawBlob], { type: DOCX_MIME }),
    `Instrumento_MEDUCA_${safeTitle || 'Evaluacion'}.docx`
  );
}

// ---------------------------------------------------------------------------
// 4. PROYECTO INTERDISCIPLINARIO OFICIAL MEDUCA p. 271 (.docx editable)
// ---------------------------------------------------------------------------
export function construirDocumentoProyectoDOCX(
  proy: ProyectoInterdisciplinario,
  perfil: PerfilCentro
): Document {
  const formato = construirFormatoOficialProyecto(proy);
  const asig1 = proy.asignaturasArticuladas[0];
  const asig2 = proy.asignaturasArticuladas[1];
  const otrasAsigs = proy.asignaturasArticuladas.slice(2);
  const redTexto = [
    `1. ${asig1 ? `${asig1.asignaturaNombre} (${asig1.area})` : '—'}`,
    `2. ${asig2 ? `${asig2.asignaturaNombre} (${asig2.area})` : '—'}`,
    `Otras: ${
      otrasAsigs.length > 0
        ? otrasAsigs.map((a) => `${a.asignaturaNombre} (${a.area})`).join('; ')
        : '—'
    }`,
  ].join('\n');

  const wB1 = normalizeWidths([42, 68, 36, 40], USABLE_PORTRAIT);
  const tablaDatos = new Table({
    width: { size: USABLE_PORTRAIT, type: WidthType.DXA },
    columnWidths: wB1,
    layout: TableLayoutType.FIXED,
    borders: tableBorders(COLOR_BORDER),
    rows: [
      new TableRow({
        children: [
          cell(`Centro educativo: ${perfil.centroEducativo || '—'}`, {
            width: sumCols(wB1, 0, 2),
            columnSpan: 2,
            bold: true,
            size: 14,
          }),
          cell(`Docentes: ${perfil.docente || '—'}`, {
            width: sumCols(wB1, 2, 2),
            columnSpan: 2,
            size: 14,
          }),
        ],
      }),
      new TableRow({
        children: [
          cell(`Título del proyecto: ${proy.titulo}`, {
            width: USABLE_PORTRAIT,
            columnSpan: 4,
            bold: true,
            fill: COLOR_HEADER_SOFT,
            size: 15,
          }),
        ],
      }),
      new TableRow({
        children: [
          cell(`Justificación: ${formato.justificacion}`, {
            width: USABLE_PORTRAIT,
            columnSpan: 4,
            size: 14,
          }),
        ],
      }),
      new TableRow({
        children: [
          cell(`Duración: ${formato.duracionEtiqueta}  ·  Eje transversal: ${proy.ejeTransversal}`, {
            width: USABLE_PORTRAIT,
            columnSpan: 4,
            size: 14,
          }),
        ],
      }),
      new TableRow({
        children: [
          cell('Asignaturas/Red', {
            width: sumCols(wB1, 0, 2),
            columnSpan: 2,
            bold: true,
            fill: COLOR_LABEL_BG,
            align: AlignmentType.CENTER,
            size: 14,
          }),
          cell('Grado(s)', {
            width: wB1[2],
            bold: true,
            fill: COLOR_LABEL_BG,
            align: AlignmentType.CENTER,
            size: 14,
          }),
          cell('Trimestre', {
            width: wB1[3],
            bold: true,
            fill: COLOR_LABEL_BG,
            align: AlignmentType.CENTER,
            size: 14,
          }),
        ],
      }),
      new TableRow({
        children: [
          cell(redTexto, { width: sumCols(wB1, 0, 2), columnSpan: 2, size: 14 }),
          cell(`${proy.grado}.º Grado (${perfil.seccion || 'A'})`, {
            width: wB1[2],
            align: AlignmentType.CENTER,
            vAlign: VerticalAlignTable.CENTER,
            size: 14,
          }),
          cell(
            `${trimestreRomano(proy.trimestre)}\n(${CALENDARIO_ESCOLAR_2026[proy.trimestre].etiquetaFechas})`,
            {
              width: wB1[3],
              align: AlignmentType.CENTER,
              vAlign: VerticalAlignTable.CENTER,
              size: 14,
            }
          ),
        ],
      }),
      new TableRow({
        children: [
          cell('Objetivo general del proyecto:', {
            width: wB1[0],
            bold: true,
            fill: COLOR_LABEL_BG,
            size: 14,
          }),
          cell(proy.objetivoIntegrador, {
            width: sumCols(wB1, 1, 3),
            columnSpan: 3,
            size: 14,
          }),
        ],
      }),
    ],
  });

  const children: (Paragraph | Table)[] = [
    buildBanner(
      'REPÚBLICA DE PANAMÁ · MINISTERIO DE EDUCACIÓN',
      'Guía para el desarrollo de proyectos de aprendizajes interdisciplinarios',
      `Región escolar: ${perfil.direccionRegional || '________________________'}  ·  ${proy.codigo}`,
      USABLE_PORTRAIT
    ),
    spacer(80),
    tablaDatos,
    spacer(70),
  ];

  // Elementos del currículo en pares de asignaturas
  const wElem = normalizeWidths([36, 78, 78], USABLE_PORTRAIT);
  for (let i = 0; i < formato.elementosPorAsignatura.length; i += 2) {
    const par = formato.elementosPorAsignatura.slice(i, i + 2);
    const hdr1 = `${par[0].etiqueta}: ${par[0].asignaturaNombre}\n(${par[0].area})`;
    const hdr2 = par[1] ? `${par[1].etiqueta}: ${par[1].asignaturaNombre}\n(${par[1].area})` : '—';

    children.push(
      new Table({
        width: { size: USABLE_PORTRAIT, type: WidthType.DXA },
        columnWidths: wElem,
        layout: TableLayoutType.FIXED,
        borders: tableBorders(COLOR_BORDER),
        rows: [
          new TableRow({
            tableHeader: true,
            children: [
              cell('Elementos del currículo', {
                width: wElem[0],
                bold: true,
                size: 14,
                color: COLOR_WHITE,
                fill: COLOR_PRIMARY,
                vAlign: VerticalAlignTable.CENTER,
              }),
              cell(hdr1, { width: wElem[1], bold: true, size: 13, color: COLOR_WHITE, fill: COLOR_PRIMARY }),
              cell(hdr2, { width: wElem[2], bold: true, size: 13, color: COLOR_WHITE, fill: COLOR_PRIMARY }),
            ],
          }),
          new TableRow({
            children: [
              cell('Competencia(s):', { width: wElem[0], bold: true, fill: COLOR_LABEL_ALT, size: 13 }),
              cell(par[0].competencias.join('; '), { width: wElem[1], size: 13 }),
              cell(par[1] ? par[1].competencias.join('; ') : '—', { width: wElem[2], size: 13 }),
            ],
          }),
          new TableRow({
            children: [
              cell('Objetivo(s) de aprendizaje(s):', {
                width: wElem[0],
                bold: true,
                fill: COLOR_LABEL_ALT,
                size: 13,
              }),
              cell(par[0].objetivoAprendizaje, { width: wElem[1], size: 13 }),
              cell(par[1] ? par[1].objetivoAprendizaje : '—', { width: wElem[2], size: 13 }),
            ],
          }),
          new TableRow({
            children: [
              cell('Indicador(es) de logro:', {
                width: wElem[0],
                bold: true,
                fill: COLOR_LABEL_ALT,
                size: 13,
              }),
              cell(par[0].indicadoresLogro.map((ind) => `• ${ind}`).join('\n'), { width: wElem[1], size: 13 }),
              cell(par[1] ? par[1].indicadoresLogro.map((ind) => `• ${ind}`).join('\n') : '—', {
                width: wElem[2],
                size: 13,
              }),
            ],
          }),
          new TableRow({
            children: [
              cell('Tema(s) / Contenido(s):', {
                width: wElem[0],
                bold: true,
                fill: COLOR_LABEL_ALT,
                size: 13,
              }),
              cell(par[0].temasContenidos, { width: wElem[1], size: 13 }),
              cell(par[1] ? par[1].temasContenidos : '—', { width: wElem[2], size: 13 }),
            ],
          }),
        ],
      }),
      spacer(60)
    );
  }

  // Herramientas tecnológicas de apoyo
  const wTwo = normalizeWidths([42, 144], USABLE_PORTRAIT);
  children.push(
    new Table({
      width: { size: USABLE_PORTRAIT, type: WidthType.DXA },
      columnWidths: wTwo,
      layout: TableLayoutType.FIXED,
      borders: tableBorders(COLOR_BORDER),
      rows: [
        new TableRow({
          children: [
            cell('Herramientas tecnológicas de apoyo:', {
              width: wTwo[0],
              bold: true,
              fill: COLOR_LABEL_BG,
              size: 14,
            }),
            cell(formato.herramientasTecnologicas.join(' · '), { width: wTwo[1], size: 14 }),
          ],
        }),
      ],
    }),
    spacer(70)
  );

  // Fases oficiales del proyecto × Semanas
  const numSem = Math.max(1, formato.semanasEncabezado.length);
  const wFases = normalizeWidths([38, ...Array.from({ length: numSem }, () => 148 / numSem)], USABLE_PORTRAIT);
  children.push(
    new Table({
      width: { size: USABLE_PORTRAIT, type: WidthType.DXA },
      columnWidths: wFases,
      layout: TableLayoutType.FIXED,
      borders: tableBorders(COLOR_BORDER),
      rows: [
        new TableRow({
          tableHeader: true,
          children: [
            cell('Fases del proyecto', {
              width: wFases[0],
              rowSpan: 2,
              bold: true,
              size: 14,
              color: COLOR_WHITE,
              fill: COLOR_PRIMARY,
              align: AlignmentType.CENTER,
              vAlign: VerticalAlignTable.CENTER,
            }),
            cell('Actividades', {
              width: sumCols(wFases, 1, numSem),
              columnSpan: numSem,
              bold: true,
              size: 14,
              color: COLOR_WHITE,
              fill: COLOR_PRIMARY,
              align: AlignmentType.CENTER,
            }),
          ],
        }),
        new TableRow({
          tableHeader: true,
          children: formato.semanasEncabezado.map((sem, i) =>
            cell(sem, {
              width: wFases[i + 1],
              bold: true,
              size: 13,
              color: COLOR_WHITE,
              fill: COLOR_PRIMARY,
              align: AlignmentType.CENTER,
            })
          ),
        }),
        ...formato.fasesOficiales.map(
          (row) =>
            new TableRow({
              cantSplit: true,
              children: [
                cell(`${row.fase}\n(${row.proposito})`, {
                  width: wFases[0],
                  bold: true,
                  fill: COLOR_LABEL_ALT,
                  size: 13,
                }),
                ...row.actividadesPorSemana.map((act, i) =>
                  cell(act, { width: wFases[i + 1], size: 13 })
                ),
              ],
            })
        ),
      ],
    }),
    spacer(70)
  );

  // Cronograma oficial (Mes 1..3 × S-1..S-4)
  const wCron = normalizeWidths([68, ...Array.from({ length: 12 }, () => 10)], USABLE_PORTRAIT);
  children.push(
    new Table({
      width: { size: USABLE_PORTRAIT, type: WidthType.DXA },
      columnWidths: wCron,
      layout: TableLayoutType.FIXED,
      borders: tableBorders(COLOR_BORDER),
      rows: [
        new TableRow({
          tableHeader: true,
          children: [
            cell('Cronograma', {
              width: USABLE_PORTRAIT,
              columnSpan: 13,
              bold: true,
              size: 14,
              color: COLOR_WHITE,
              fill: COLOR_PRIMARY,
              align: AlignmentType.CENTER,
            }),
          ],
        }),
        new TableRow({
          tableHeader: true,
          children: [
            cell('Actividades', {
              width: wCron[0],
              rowSpan: 2,
              bold: true,
              size: 13,
              color: COLOR_PRIMARY,
              fill: COLOR_HEADER_SOFT,
              align: AlignmentType.CENTER,
              vAlign: VerticalAlignTable.CENTER,
            }),
            cell(`Mes: ${formato.mesesCronograma[0]}`, {
              width: sumCols(wCron, 1, 4),
              columnSpan: 4,
              bold: true,
              size: 13,
              color: COLOR_PRIMARY,
              fill: COLOR_HEADER_SOFT,
              align: AlignmentType.CENTER,
            }),
            cell(`Mes: ${formato.mesesCronograma[1]}`, {
              width: sumCols(wCron, 5, 4),
              columnSpan: 4,
              bold: true,
              size: 13,
              color: COLOR_PRIMARY,
              fill: COLOR_HEADER_SOFT,
              align: AlignmentType.CENTER,
            }),
            cell(`Mes: ${formato.mesesCronograma[2]}`, {
              width: sumCols(wCron, 9, 4),
              columnSpan: 4,
              bold: true,
              size: 13,
              color: COLOR_PRIMARY,
              fill: COLOR_HEADER_SOFT,
              align: AlignmentType.CENTER,
            }),
          ],
        }),
        new TableRow({
          tableHeader: true,
          children: ['S-1', 'S-2', 'S-3', 'S-4', 'S-1', 'S-2', 'S-3', 'S-4', 'S-1', 'S-2', 'S-3', 'S-4'].map(
            (s, i) =>
              cell(s, {
                width: wCron[i + 1],
                bold: true,
                size: 12,
                color: COLOR_PRIMARY,
                fill: COLOR_HEADER_SOFT,
                align: AlignmentType.CENTER,
                padX: 35,
              })
          ),
        }),
        ...formato.cronograma.map(
          (row) =>
            new TableRow({
              cantSplit: true,
              children: [
                cell(`${row.numero}. ${row.actividad}`, { width: wCron[0], size: 13 }),
                ...Array.from({ length: 12 }, (_, idx) => {
                  const activa = row.semanasActivas.includes(idx);
                  return cell(activa ? 'X' : '', {
                    width: wCron[idx + 1],
                    bold: activa,
                    size: 13,
                    color: activa ? COLOR_PRIMARY : COLOR_TEXT,
                    fill: activa ? COLOR_ACTIVE_BG : undefined,
                    align: AlignmentType.CENTER,
                    vAlign: VerticalAlignTable.CENTER,
                    padX: 35,
                  });
                }),
              ],
            })
        ),
      ],
    }),
    spacer(70)
  );

  // Instrumentos y criterios, Referencias bibliográficas, Observaciones
  children.push(
    new Table({
      width: { size: USABLE_PORTRAIT, type: WidthType.DXA },
      columnWidths: wTwo,
      layout: TableLayoutType.FIXED,
      borders: tableBorders(COLOR_BORDER),
      rows: [
        new TableRow({
          children: [
            cell('Instrumentos de evaluación y criterios:', {
              width: wTwo[0],
              bold: true,
              fill: COLOR_LABEL_BG,
              size: 13,
            }),
            cell(
              formato.instrumentosYCriterios
                .map(
                  (item) =>
                    `• Sem. ${item.semana} (${item.instrumento}): ${item.evidencia}. Criterio: ${item.criterio}`
                )
                .join('\n'),
              { width: wTwo[1], size: 13 }
            ),
          ],
        }),
        new TableRow({
          children: [
            cell('Referencias bibliográficas:', {
              width: wTwo[0],
              bold: true,
              fill: COLOR_LABEL_BG,
              size: 13,
            }),
            cell(formato.referenciasBibliograficas, { width: wTwo[1], size: 13 }),
          ],
        }),
        new TableRow({
          children: [
            cell('Observaciones:', {
              width: wTwo[0],
              bold: true,
              fill: COLOR_LABEL_BG,
              size: 13,
            }),
            cell(
              `${formato.observacionesGuia}\n\n________________________________________________________________________`,
              { width: wTwo[1], size: 13 }
            ),
          ],
        }),
      ],
    }),
    spacer(140),
    buildSignatureTable(
      [
        {
          topLabel: 'Docentes responsables',
          subLabel: `Nombre: ${perfil.docente || ''}`,
          lineLabel: 'Firma:',
        },
        {
          topLabel: 'Coordinadores',
          subLabel: `Nombre: ${perfil.coordinadorSupervisor || ''}`,
          lineLabel: 'Firma:',
        },
        {
          topLabel: 'Director (a) / subdirector (a)',
          subLabel: `Nombre: ${perfil.director || ''}`,
          lineLabel: 'Firma:',
        },
      ],
      USABLE_PORTRAIT
    )
  );

  return new Document({
    creator: 'Banco Curricular Primaria',
    title: `Proyecto Interdisciplinario ${proy.codigo}`,
    sections: [
      {
        properties: {
          page: {
            size: {
              width: LETTER_SHORT_TWIPS,
              height: LETTER_LONG_TWIPS,
              orientation: PageOrientation.PORTRAIT,
            },
            margin: {
              top: MARGIN_PORTRAIT,
              bottom: MARGIN_PORTRAIT,
              left: MARGIN_PORTRAIT,
              right: MARGIN_PORTRAIT,
            },
          },
        },
        children,
      },
    ],
  });
}

export async function exportarProyectoInterdisciplinarioDOCX(
  proy: ProyectoInterdisciplinario,
  perfil: PerfilCentro
): Promise<void> {
  const rawBlob = await Packer.toBlob(construirDocumentoProyectoDOCX(proy, perfil));
  downloadDocxBlob(
    new Blob([rawBlob], { type: DOCX_MIME }),
    `MEDUCA_Proyecto_${proy.grado}Grado_T${proy.trimestre}_${proy.codigo}.docx`
  );
}
