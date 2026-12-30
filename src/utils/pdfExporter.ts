import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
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

function trimestreRomano(t: number): string {
  if (t === 1) return 'I Trimestre';
  if (t === 2) return 'II Trimestre';
  return 'III Trimestre';
}

export function exportarPlanificacionPDF(plan: PlanificacionGuardada): void {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'letter' });
  const pageWidth = doc.internal.pageSize.getWidth();

  const totalSesiones = plan.semanas.reduce(
    (sum, s) => sum + (Number(s.sesionesSemana) || plan.horasSemanales),
    0
  );

  const esTrimestral = (plan.tipo || 'trimestral') === 'trimestral';
  const semNum = plan.numeroSemanaTrimestre || plan.semanas[0]?.semana || 1;

  // Encabezado Institucional Oficial MEDUCA
  doc.setFillColor(30, 64, 175);
  doc.rect(14, 10, pageWidth - 28, 16, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('REPÚBLICA DE PANAMÁ · MINISTERIO DE EDUCACIÓN (MEDUCA)', pageWidth / 2, 16.5, {
    align: 'center',
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  const subtitulo = esTrimestral
    ? 'PLANIFICACIÓN DIDÁCTICA TRIMESTRAL Y MANEJO DEL TIEMPO · EDUCACIÓN BÁSICA GENERAL'
    : `PLANIFICACIÓN DIDÁCTICA SEMANAL DE AULA · SEMANA ${semNum} · EDUCACIÓN BÁSICA GENERAL`;
  doc.text(subtitulo, pageWidth / 2, 22, { align: 'center' });

  doc.setTextColor(15, 23, 42);

  // Tabla 1: Datos Generales y Dosificación del Tiempo
  autoTable(doc, {
    startY: 29,
    theme: 'grid',
    styles: { fontSize: 8, cellPadding: 2.2, textColor: [15, 23, 42], lineColor: [203, 213, 225] },
    headStyles: { fillColor: [241, 245, 249], textColor: [15, 23, 42], fontStyle: 'bold' },
    body: [
      [
        `Dirección Regional: ${plan.perfilSnapshot.direccionRegional || '—'}`,
        `Centro Educativo: ${plan.perfilSnapshot.centroEducativo || '—'}`,
        `SIACE: ${plan.perfilSnapshot.codigoSiace || '—'} · Jornada ${plan.perfilSnapshot.jornada || 'Matutina'}`,
        `Año Lectivo: ${plan.perfilSnapshot.anioLectivo || new Date().getFullYear()}`,
      ],
      [
        `Docente: ${plan.perfilSnapshot.docente || '—'}`,
        `Grado / Sección: ${plan.grado || 1}.º Grado (${plan.perfilSnapshot.seccion || 'A'})`,
        `Asignatura: ${plan.asignaturaNombre}`,
        `Período: ${trimestreRomano(plan.trimestre)} (${plan.horasSemanales} h/sem · ${plan.duracionSesionMin || 45} min)`,
      ],
      [
        esTrimestral
          ? `Área del Programa: ${plan.area}`
          : `Área: ${plan.area}\nTema: ${plan.tema || plan.semanas[0]?.tema || '—'}`,
        esTrimestral
          ? `Código: ${plan.codigo} · Alcance: Trimestral (${plan.semanas.length} sem., ${totalSesiones} ses.)`
          : `Código: ${plan.codigo} · Semana ${semNum} de ${plan.totalSemanasTrimestre || plan.perfilSnapshot.semanasTrimestre || semNum} (${totalSesiones} ses.)`,
        `Fechas: ${plan.fechaInicio || 'Por definir'} al ${plan.fechaFin || 'Por definir'}`,
        `Correlación: ${plan.correlacionAsignaturas || 'Transversal con Español y Valores'}`,
      ],
    ],
  });

  const afterGeneralY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 4;

  const renderSecuenciaTabla = (startY: number): number => {
    autoTable(doc, {
      startY,
      theme: 'grid',
      styles: { fontSize: 7.2, cellPadding: 2, textColor: [15, 23, 42], lineColor: [203, 213, 225] },
      headStyles: { fillColor: [30, 64, 175], textColor: [255, 255, 255], fontStyle: 'bold' },
      head: [['Semana y Tiempo', 'Área y Contenidos (C/P/A) / Indicador', 'Inicio', 'Desarrollo', 'Cierre', 'Recursos y Evaluación MEDUCA']],
      body: plan.semanas.map((s) => {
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
        return [
          `Sem. ${s.semana}\n${s.fechaRango || ''}\n${ses} ses. (${mIni}'/${mDes}'/${mCie}')${faseExtra}`,
          `Área: ${areaTxt}${temaTxt ? `\nTema: ${temaTxt}` : ''}\nC: ${concTxt}\nP: ${procTxt}\nA: ${actTxt}\nInd.: ${indTxt}`,
          s.inicio || '—',
          s.desarrollo || '—',
          s.cierre || '—',
          `Recursos: ${s.recursos || '—'}\nEvidencia (${s.tipoEvidencia || 'Desempeño'}): ${s.evidencia || '—'}\nCriterio: ${s.criterio || '—'} (${s.instrumento || '—'})`,
        ];
      }),
      columnStyles: {
        0: { cellWidth: 27 },
        1: { cellWidth: 46 },
        2: { cellWidth: 38 },
        3: { cellWidth: 54 },
        4: { cellWidth: 36 },
        5: { cellWidth: 'auto' },
      },
    });
    return (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 4;
  };

  let cursorY = afterGeneralY;
  if (!esTrimestral) {
    cursorY = renderSecuenciaTabla(cursorY);
  }

  // Tabla: Objetivo, Competencias, DFA y Ejes Transversales
  autoTable(doc, {
    startY: cursorY,
    theme: 'grid',
    styles: { fontSize: 8, cellPadding: 2.5, textColor: [15, 23, 42], lineColor: [203, 213, 225] },
    headStyles: { fillColor: [239, 246, 255], textColor: [30, 64, 175], fontStyle: 'bold' },
    head: [['Objetivo de Aprendizaje', 'Derechos Fundamentales de Aprendizaje (DFA)', 'Competencias Básicas y Ejes Transversales']],
    body: [
      [
        plan.objetivo,
        plan.dfa.map((d, idx) => `${idx + 1}. ${d}`).join('\n'),
        `Competencias:\n• ${plan.competencias.join('\n• ')}\n\nEjes transversales:\n• ${
          plan.ejesTransversales.length > 0 ? plan.ejesTransversales.join('\n• ') : 'Convivencia escolar'
        }`,
      ],
    ],
    columnStyles: {
      0: { cellWidth: 82 },
      1: { cellWidth: 88 },
      2: { cellWidth: 'auto' },
    },
  });

  const afterObjY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 4;

  // Tabla: Tres Saberes
  autoTable(doc, {
    startY: afterObjY,
    theme: 'grid',
    styles: { fontSize: 8, cellPadding: 2.5, textColor: [15, 23, 42], lineColor: [203, 213, 225] },
    headStyles: { fillColor: [239, 246, 255], textColor: [30, 64, 175], fontStyle: 'bold' },
    head: [['Contenidos Conceptuales (Saber)', 'Contenidos Procedimentales (Saber Hacer)', 'Contenidos Actitudinales (Saber Ser)']],
    body: [[plan.contenidos.conceptual, plan.contenidos.procedimental, plan.contenidos.actitudinal]],
  });

  let nextTableY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 4;

  // Tabla opcional: Ruta de Indagación Guiada (ECBI / MEDUCA)
  if (plan.metodologia === 'Indagación guiada (ECBI)' && plan.rutaIndagacion) {
    autoTable(doc, {
      startY: nextTableY,
      theme: 'grid',
      styles: { fontSize: 7.8, cellPadding: 2.4, textColor: [15, 23, 42], lineColor: [203, 213, 225] },
      headStyles: { fillColor: [239, 246, 255], textColor: [30, 64, 175], fontStyle: 'bold' },
      head: [[
        '1. Focalización (Pregunta investigable)',
        '2. Predicción / Hipótesis inicial',
        '3. Exploración y Evidencias',
        '4. Reflexión, Explicación y Transferencia',
      ]],
      body: [[
        plan.rutaIndagacion.preguntaInvestigable || '—',
        plan.rutaIndagacion.prediccionHipotesis || '—',
        plan.rutaIndagacion.exploracionEvidencias || '—',
        plan.rutaIndagacion.conclusionesComunicacion || '—',
      ]],
    });
    nextTableY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 4;
  }

  // Tabla: Indicadores, Evaluación y NEE
  autoTable(doc, {
    startY: nextTableY,
    theme: 'grid',
    styles: { fontSize: 8, cellPadding: 2.5, textColor: [15, 23, 42], lineColor: [203, 213, 225] },
    headStyles: { fillColor: [239, 246, 255], textColor: [30, 64, 175], fontStyle: 'bold' },
    head: [['Indicadores de Logro', 'Evaluación (Diagnóstica / Formativa / Sumativa)', 'Adecuaciones Curriculares (NEE · Decreto N.º 1)']],
    body: [
      [
        plan.indicadores.map((ind, i) => `${i + 1}. ${ind}`).join('\n'),
        `Diagnóstica: ${plan.evaluacion.diagnostica}\n\nFormativa: ${plan.evaluacion.formativa}\n\nSumativa: ${plan.evaluacion.sumativa} (${plan.evaluacion.instrumentoSumativo})`,
        plan.adecuacionNEE.aplica
          ? `Aplica adecuación (${plan.adecuacionNEE.tipo}):\n${plan.adecuacionNEE.descripcion}`
          : 'No se registran adecuaciones NEE específicas para este grupo.',
      ],
    ],
  });

  let finalY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 4;
  if (esTrimestral) {
    finalY = renderSecuenciaTabla(finalY) + 1;
  } else {
    finalY += 1;
  }
  const pageHeight = doc.internal.pageSize.getHeight();

  if (plan.bibliografia && plan.bibliografia.trim()) {
    if (finalY + 14 > pageHeight - 25) {
      doc.addPage();
      finalY = 18;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('Bibliografía / Fuentes de Referencia:', 14, finalY);
    doc.setFont('helvetica', 'normal');
    const bibLines = doc.splitTextToSize(plan.bibliografia, pageWidth - 28);
    doc.text(bibLines, 14, finalY + 4);
    finalY += bibLines.length * 3.8 + 5;
  }

  if (plan.observacionesDocente.trim()) {
    if (finalY + 18 > pageHeight - 25) {
      doc.addPage();
      finalY = 18;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text('Observaciones del Docente:', 14, finalY);
    doc.setFont('helvetica', 'normal');
    const obsLines = doc.splitTextToSize(plan.observacionesDocente, pageWidth - 28);
    doc.text(obsLines, 14, finalY + 4.5);
    finalY += obsLines.length * 4 + 8;
  }

  // Bloque oficial de firmas MEDUCA
  if (finalY + 26 > pageHeight - 10) {
    doc.addPage();
    finalY = 22;
  }

  const colW = (pageWidth - 28) / 3;
  const signY = finalY + 14;
  doc.setDrawColor(100, 116, 139);
  doc.setFontSize(8);

  [
    { label: 'Firma del Docente', sub: plan.perfilSnapshot.docente || `Docente de ${plan.grado || 1}.º Grado` },
    { label: 'Vo. Bo. Dirección del Centro', sub: plan.perfilSnapshot.director || 'Director(a)' },
    { label: 'Coordinación / Supervisión', sub: plan.perfilSnapshot.coordinadorSupervisor || 'Supervisor(a)' },
  ].forEach((sig, i) => {
    const xStart = 14 + i * colW + 6;
    const xEnd = 14 + (i + 1) * colW - 6;
    doc.line(xStart, signY, xEnd, signY);
    doc.setFont('helvetica', 'bold');
    doc.text(sig.label, (xStart + xEnd) / 2, signY + 4.5, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.text(sig.sub, (xStart + xEnd) / 2, signY + 8.5, { align: 'center' });
  });

  const safeName = plan.asignaturaNombre.replace(/[^a-zA-Z0-9]/g, '_');
  const fileName = esTrimestral
    ? `MEDUCA_Trimestral_${plan.grado || 1}Grado_${safeName}_T${plan.trimestre}_${plan.codigo}.pdf`
    : `MEDUCA_Semanal_${plan.grado || 1}Grado_${safeName}_T${plan.trimestre}_S${semNum}_${plan.codigo}.pdf`;
  doc.save(fileName);
}

export function exportarHorarioPDF(
  horario: HorarioSemanal,
  perfil: PerfilCentro
): void {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'letter' });
  const pageWidth = doc.internal.pageSize.getWidth();

  doc.setFillColor(30, 64, 175);
  doc.rect(14, 10, pageWidth - 28, 15, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('MINISTERIO DE EDUCACIÓN DE PANAMÁ · HORARIO SEMANAL DE CLASES', pageWidth / 2, 16, {
    align: 'center',
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(
    `${perfil.centroEducativo} · ${perfil.grado || '1.º Grado'} (${perfil.seccion}) · Jornada ${horario.turno} · Bloques de ${horario.duracionBloqueMin} minutos`,
    pageWidth / 2,
    21.5,
    { align: 'center' }
  );

  const horasLabels =
    horario.turno === 'Matutina'
      ? ['7:00 - 7:45', '7:45 - 8:30', '8:30 - 9:15', '9:45 - 10:30', '10:30 - 11:15', '11:15 - 12:00', '12:00 - 12:45']
      : ['12:30 - 1:15', '1:15 - 2:00', '2:00 - 2:45', '3:15 - 4:00', '4:00 - 4:45', '4:45 - 5:30', '5:30 - 6:15'];

  const rows = [0, 1, 2, 3, 4, 5, 6].map((slotIdx) => {
    const labelBloque = `Bloque ${slotIdx + 1}\n(${horasLabels[slotIdx]})`;
    return [
      labelBloque,
      ...DIAS_SEMANA.map((dia) => ETIQUETAS_BLOQUE[horario.bloques[dia]?.[slotIdx] || 'libre']),
    ];
  });

  // Insertar fila de Recreo después del Bloque 3
  rows.splice(3, 0, [
    horario.turno === 'Matutina' ? 'Recreo\n(9:15 - 9:45)' : 'Recreo\n(2:45 - 3:15)',
    'Merienda y Recreo',
    'Merienda y Recreo',
    'Merienda y Recreo',
    'Merienda y Recreo',
    'Merienda y Recreo',
  ]);

  autoTable(doc, {
    startY: 29,
    theme: 'grid',
    styles: { fontSize: 8.5, cellPadding: 3, halign: 'center', textColor: [15, 23, 42], lineColor: [203, 213, 225] },
    headStyles: { fillColor: [30, 64, 175], textColor: [255, 255, 255], fontStyle: 'bold' },
    head: [['Hora / Bloque', ...DIAS_SEMANA]],
    body: rows,
  });

  const endY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 14;
  doc.setDrawColor(100, 116, 139);
  doc.setFontSize(8);
  doc.line(25, endY, 100, endY);
  doc.text(`Docente: ${perfil.docente}`, 62.5, endY + 5, { align: 'center' });
  doc.line(pageWidth - 100, endY, pageWidth - 25, endY);
  doc.text(`Vo. Bo. ${perfil.director}`, pageWidth - 62.5, endY + 5, { align: 'center' });

  doc.save(`Horario_MEDUCA_${perfil.gradoId || 1}Grado_${perfil.seccion || 'A'}.pdf`);
}

export function exportarInstrumentoPDF(
  inst: InstrumentoEvaluacion,
  perfil: PerfilCentro
): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'letter' });
  const pageWidth = doc.internal.pageSize.getWidth();

  doc.setFillColor(30, 64, 175);
  doc.rect(14, 12, pageWidth - 28, 15, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('MINISTERIO DE EDUCACIÓN DE PANAMÁ · INSTRUMENTO DE EVALUACIÓN', pageWidth / 2, 18.5, {
    align: 'center',
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(
    `${inst.tipo.toUpperCase()} · ${inst.asignaturaNombre.toUpperCase()} · ${inst.grado || 1}.º GRADO · ${trimestreRomano(inst.trimestre)}`,
    pageWidth / 2,
    23.5,
    { align: 'center' }
  );

  doc.setTextColor(15, 23, 42);
  autoTable(doc, {
    startY: 31,
    theme: 'grid',
    styles: { fontSize: 8.5, cellPadding: 2.2, lineColor: [203, 213, 225] },
    body: [
      [`Centro Educativo: ${perfil.centroEducativo}`, `Docente: ${perfil.docente}`],
      [`Actividad / Título: ${inst.titulo}`, `Objetivo: ${inst.objetivoCodigo || 'Curricular'}`],
      ['Nombre del Estudiante: ____________________________________', 'Fecha: ____ / ____ / 2026    Puntos: ____'],
    ],
  });

  const afterHead = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 5;

  if (inst.tipo === 'Lista de cotejo') {
    autoTable(doc, {
      startY: afterHead,
      theme: 'grid',
      styles: { fontSize: 8.5, cellPadding: 2.8, lineColor: [203, 213, 225] },
      headStyles: { fillColor: [30, 64, 175], textColor: [255, 255, 255], fontStyle: 'bold' },
      head: [['N.º', 'Criterio de Evaluación Observable', 'Pts', 'Sí', 'En proceso', 'No']],
      body: inst.criterios.map((c, idx) => [
        `${idx + 1}`,
        c.criterio,
        `${c.ponderacion}`,
        '[  ]',
        '[  ]',
        '[  ]',
      ]),
      columnStyles: {
        0: { cellWidth: 10, halign: 'center' },
        2: { cellWidth: 14, halign: 'center' },
        3: { cellWidth: 14, halign: 'center' },
        4: { cellWidth: 22, halign: 'center' },
        5: { cellWidth: 14, halign: 'center' },
      },
    });
  } else if (inst.tipo === 'Escala estimativa') {
    autoTable(doc, {
      startY: afterHead,
      theme: 'grid',
      styles: { fontSize: 8.5, cellPadding: 2.8, lineColor: [203, 213, 225] },
      headStyles: { fillColor: [30, 64, 175], textColor: [255, 255, 255], fontStyle: 'bold' },
      head: [['N.º', 'Criterio de Evaluación', 'Pts', 'Siempre (5)', 'Casi siempre (4)', 'A veces (3)', 'Requiere apoyo (1-2)']],
      body: inst.criterios.map((c, idx) => [
        `${idx + 1}`,
        c.criterio,
        `${c.ponderacion}`,
        '',
        '',
        '',
        '',
      ]),
      columnStyles: {
        0: { cellWidth: 10, halign: 'center' },
        2: { cellWidth: 13, halign: 'center' },
        3: { cellWidth: 20, halign: 'center' },
        4: { cellWidth: 24, halign: 'center' },
        5: { cellWidth: 19, halign: 'center' },
        6: { cellWidth: 26, halign: 'center' },
      },
    });
  } else {
    autoTable(doc, {
      startY: afterHead,
      theme: 'grid',
      styles: { fontSize: 8, cellPadding: 2.5, lineColor: [203, 213, 225] },
      headStyles: { fillColor: [30, 64, 175], textColor: [255, 255, 255], fontStyle: 'bold' },
      head: [['Criterio', 'Pts', 'Logrado', 'En Proceso', 'Por Iniciar']],
      body: inst.criterios.map((c) => [
        c.criterio,
        `${c.ponderacion}`,
        c.nivelLogrado,
        c.nivelEnProceso,
        c.nivelInicial,
      ]),
      columnStyles: {
        0: { cellWidth: 42 },
        1: { cellWidth: 12, halign: 'center' },
      },
    });
  }

  const totalPts = inst.criterios.reduce((acc, c) => acc + (Number(c.ponderacion) || 0), 0);
  const endY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text(`Total de puntos: ${totalPts}`, 14, endY);
  doc.setFont('helvetica', 'normal');
  doc.text('Observaciones: __________________________________________________________________________', 14, endY + 8);

  const safeTitle = inst.titulo.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 30);
  doc.save(`Instrumento_MEDUCA_${safeTitle || 'Evaluacion'}.pdf`);
}

export function exportarProyectoInterdisciplinarioPDF(
  proy: ProyectoInterdisciplinario,
  perfil: PerfilCentro
): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'letter' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const formato = construirFormatoOficialProyecto(proy);

  // Encabezado Institucional Oficial MEDUCA (Formato p. 271)
  doc.setFillColor(30, 64, 175);
  doc.rect(12, 10, pageWidth - 24, 18, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('REPÚBLICA DE PANAMÁ · MINISTERIO DE EDUCACIÓN', pageWidth / 2, 15.8, {
    align: 'center',
  });
  doc.setFontSize(9);
  doc.text(
    'Guía para el desarrollo de proyectos de aprendizajes interdisciplinarios',
    pageWidth / 2,
    20.8,
    { align: 'center' }
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(
    `Región escolar: ${perfil.direccionRegional || '________________________'}  ·  ${proy.codigo}`,
    pageWidth / 2,
    25.2,
    { align: 'center' }
  );

  doc.setTextColor(15, 23, 42);

  // Bloque 1: Datos generales oficiales + Asignaturas/Red | Grado(s) | Trimestre + Objetivo general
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

  autoTable(doc, {
    startY: 31,
    margin: { left: 12, right: 12 },
    theme: 'grid',
    styles: {
      fontSize: 7.5,
      cellPadding: 2,
      textColor: [15, 23, 42],
      lineColor: [148, 163, 184],
      valign: 'top',
    },
    body: [
      [
        {
          content: `Centro educativo: ${perfil.centroEducativo || '—'}`,
          colSpan: 2,
          styles: { fontStyle: 'bold' },
        },
        {
          content: `Docentes: ${perfil.docente || '—'}`,
          colSpan: 2,
        },
      ],
      [
        {
          content: `Título del proyecto: ${proy.titulo}`,
          colSpan: 4,
          styles: { fontStyle: 'bold', fillColor: [239, 246, 255] },
        },
      ],
      [
        {
          content: `Justificación: ${formato.justificacion}`,
          colSpan: 4,
        },
      ],
      [
        {
          content: `Duración: ${formato.duracionEtiqueta}  ·  Eje transversal: ${proy.ejeTransversal}`,
          colSpan: 4,
        },
      ],
      [
        {
          content: 'Asignaturas/Red',
          colSpan: 2,
          styles: { fontStyle: 'bold', fillColor: [241, 245, 249], halign: 'center' },
        },
        {
          content: 'Grado(s)',
          styles: { fontStyle: 'bold', fillColor: [241, 245, 249], halign: 'center' },
        },
        {
          content: 'Trimestre',
          styles: { fontStyle: 'bold', fillColor: [241, 245, 249], halign: 'center' },
        },
      ],
      [
        { content: redTexto, colSpan: 2 },
        {
          content: `${proy.grado}.º Grado (${perfil.seccion || 'A'})`,
          styles: { halign: 'center', valign: 'middle' },
        },
        {
          content: `${trimestreRomano(proy.trimestre)}\n(${CALENDARIO_ESCOLAR_2026[proy.trimestre].etiquetaFechas})`,
          styles: { halign: 'center', valign: 'middle' },
        },
      ],
      [
        {
          content: 'Objetivo general del proyecto:',
          styles: { fontStyle: 'bold', fillColor: [241, 245, 249] },
        },
        {
          content: proy.objetivoIntegrador,
          colSpan: 3,
        },
      ],
    ],
    columnStyles: {
      0: { cellWidth: 42 },
      1: { cellWidth: 68 },
      2: { cellWidth: 36 },
      3: { cellWidth: 'auto' },
    },
  });

  // Bloque 2: Elementos del currículo por asignatura (en bloques de 2 asignaturas para legibilidad oficial)
  let cursorY =
    (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 3;

  for (let i = 0; i < formato.elementosPorAsignatura.length; i += 2) {
    const par = formato.elementosPorAsignatura.slice(i, i + 2);
    const colHeader = par.map((e) => `${e.etiqueta}: ${e.asignaturaNombre}\n(${e.area})`);
    if (par.length === 1) colHeader.push('—');

    const getField = (fn: (e: (typeof par)[number]) => string) => {
      const vals = par.map(fn);
      if (par.length === 1) vals.push('—');
      return vals;
    };

    autoTable(doc, {
      startY: cursorY,
      margin: { left: 12, right: 12 },
      theme: 'grid',
      styles: {
        fontSize: 6.9,
        cellPadding: 1.8,
        textColor: [15, 23, 42],
        lineColor: [148, 163, 184],
        valign: 'top',
      },
      headStyles: {
        fillColor: [30, 64, 175],
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 7.2,
      },
      head: [['Elementos del currículo', ...colHeader]],
      body: [
        [
          { content: 'Competencia(s):', styles: { fontStyle: 'bold', fillColor: [248, 250, 252] } },
          ...getField((e) => e.competencias.join('; ')),
        ],
        [
          {
            content: 'Objetivo(s) de aprendizaje(s):',
            styles: { fontStyle: 'bold', fillColor: [248, 250, 252] },
          },
          ...getField((e) => e.objetivoAprendizaje),
        ],
        [
          {
            content: 'Indicador(es) de logro:',
            styles: { fontStyle: 'bold', fillColor: [248, 250, 252] },
          },
          ...getField((e) => e.indicadoresLogro.map((ind) => `• ${ind}`).join('\n')),
        ],
        [
          {
            content: 'Tema(s) / Contenido(s):',
            styles: { fontStyle: 'bold', fillColor: [248, 250, 252] },
          },
          ...getField((e) => e.temasContenidos),
        ],
      ],
      columnStyles: {
        0: { cellWidth: 36 },
        1: { cellWidth: 78 },
        2: { cellWidth: 'auto' },
      },
    });
    cursorY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 2.5;
  }

  // Herramientas tecnológicas de apoyo
  autoTable(doc, {
    startY: cursorY,
    margin: { left: 12, right: 12 },
    theme: 'grid',
    styles: {
      fontSize: 7.2,
      cellPadding: 1.9,
      textColor: [15, 23, 42],
      lineColor: [148, 163, 184],
    },
    body: [
      [
        {
          content: 'Herramientas tecnológicas de apoyo:',
          styles: { fontStyle: 'bold', fillColor: [241, 245, 249], cellWidth: 42 },
        },
        {
          content: formato.herramientasTecnologicas.join(' · '),
        },
      ],
    ],
  });

  cursorY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 3;

  // Bloque 3: Fases del proyecto (Planificación, Ejecución, Monitoreo y evaluación, Cierre) × Semanas
  autoTable(doc, {
    startY: cursorY,
    margin: { left: 12, right: 12 },
    theme: 'grid',
    styles: {
      fontSize: 6.9,
      cellPadding: 1.8,
      textColor: [15, 23, 42],
      lineColor: [148, 163, 184],
      valign: 'top',
    },
    headStyles: {
      fillColor: [30, 64, 175],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      halign: 'center',
    },
    head: [
      [
        { content: 'Fases del proyecto', rowSpan: 2, styles: { valign: 'middle' } },
        { content: 'Actividades', colSpan: formato.semanasEncabezado.length },
      ],
      formato.semanasEncabezado,
    ],
    body: formato.fasesOficiales.map((row) => [
      {
        content: `${row.fase}\n(${row.proposito})`,
        styles: { fontStyle: 'bold', fillColor: [248, 250, 252] },
      },
      ...row.actividadesPorSemana,
    ]),
    columnStyles: {
      0: { cellWidth: 38 },
    },
  });

  cursorY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 3;

  // Bloque 4: Cronograma (Mes 1..3 × S-1..S-4)
  autoTable(doc, {
    startY: cursorY,
    margin: { left: 12, right: 12 },
    theme: 'grid',
    styles: {
      fontSize: 6.8,
      cellPadding: 1.6,
      textColor: [15, 23, 42],
      lineColor: [148, 163, 184],
      valign: 'middle',
    },
    headStyles: {
      fillColor: [239, 246, 255],
      textColor: [30, 64, 175],
      fontStyle: 'bold',
      halign: 'center',
    },
    head: [
      [
        { content: 'Cronograma', colSpan: 13, styles: { fillColor: [30, 64, 175], textColor: [255, 255, 255] } },
      ],
      [
        { content: 'Actividades', rowSpan: 2 },
        { content: `Mes: ${formato.mesesCronograma[0]}`, colSpan: 4 },
        { content: `Mes: ${formato.mesesCronograma[1]}`, colSpan: 4 },
        { content: `Mes: ${formato.mesesCronograma[2]}`, colSpan: 4 },
      ],
      ['S-1', 'S-2', 'S-3', 'S-4', 'S-1', 'S-2', 'S-3', 'S-4', 'S-1', 'S-2', 'S-3', 'S-4'],
    ],
    body: formato.cronograma.map((row) => [
      { content: `${row.numero}. ${row.actividad}`, styles: { halign: 'left' } },
      ...Array.from({ length: 12 }, (_, idx) => {
        const activa = row.semanasActivas.includes(idx);
        return activa
          ? {
              content: 'X',
              styles: {
                halign: 'center' as const,
                fontStyle: 'bold' as const,
                fillColor: [191, 219, 254] as [number, number, number],
                textColor: [30, 64, 175] as [number, number, number],
              },
            }
          : { content: '', styles: { halign: 'center' as const } };
      }),
    ]),
    columnStyles: {
      0: { cellWidth: 72 },
    },
  });

  cursorY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 3;

  // Bloque 5: Instrumentos de evaluación y criterios, Referencias bibliográficas y Observaciones
  autoTable(doc, {
    startY: cursorY,
    margin: { left: 12, right: 12 },
    theme: 'grid',
    styles: {
      fontSize: 7.1,
      cellPadding: 2,
      textColor: [15, 23, 42],
      lineColor: [148, 163, 184],
      valign: 'top',
    },
    body: [
      [
        {
          content: 'Instrumentos de evaluación y criterios:',
          styles: { fontStyle: 'bold', fillColor: [241, 245, 249], cellWidth: 42 },
        },
        {
          content: formato.instrumentosYCriterios
            .map(
              (item) =>
                `• Sem. ${item.semana} (${item.instrumento}): ${item.evidencia}. Criterio: ${item.criterio}`
            )
            .join('\n'),
        },
      ],
      [
        {
          content: 'Referencias bibliográficas:',
          styles: { fontStyle: 'bold', fillColor: [241, 245, 249] },
        },
        { content: formato.referenciasBibliograficas },
      ],
      [
        {
          content: 'Observaciones:',
          styles: { fontStyle: 'bold', fillColor: [241, 245, 249] },
        },
        {
          content: `${formato.observacionesGuia}\n\n____________________________________________________________________________________`,
        },
      ],
    ],
  });

  let finalY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 6;
  if (finalY + 28 > pageHeight - 10) {
    doc.addPage();
    finalY = 22;
  }

  // Bloque oficial de firmas MEDUCA (p. 271): Docentes responsables | Coordinadores | Director (a)/subdirector (a)
  const colW = (pageWidth - 24) / 3;
  const labels = [
    { titulo: 'Docentes responsables', nombre: perfil.docente || '' },
    { titulo: 'Coordinadores', nombre: perfil.coordinadorSupervisor || '' },
    { titulo: 'Director (a) / subdirector (a)', nombre: perfil.director || '' },
  ];

  doc.setDrawColor(71, 85, 105);
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(7.5);
  labels.forEach((sig, i) => {
    const xStart = 12 + i * colW + 4;
    const xEnd = 12 + (i + 1) * colW - 4;
    doc.setFont('helvetica', 'bold');
    doc.text(sig.titulo, xStart, finalY);
    doc.setFont('helvetica', 'normal');
    doc.text(`Nombre: ${sig.nombre}`, xStart, finalY + 6);
    doc.line(xStart, finalY + 13.5, xEnd, finalY + 13.5);
    doc.text('Firma:', xStart, finalY + 17.5);
  });

  doc.save(`MEDUCA_Proyecto_${proy.grado}Grado_T${proy.trimestre}_${proy.codigo}.pdf`);
}
