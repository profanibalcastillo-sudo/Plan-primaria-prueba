import { useEffect, useState } from 'react';
import { CheckCircle2, Menu, X } from 'lucide-react';
import {
  ASIGNATURAS_MEDUCA,
  BIBLIOGRAFIA_MEDUCA_DEFAULT,
  getHorasAsignatura,
} from './data/catalogs';
import { CURRICULUM_PRIMARIA_MEDUCA } from './data/curriculum';
import {
  construirSemanasRealesGrado1,
  getDistribucionMinutosReal,
} from './data/grade1WeeklySequences';
import {
  GradoId,
  HorarioSemanal,
  InstrumentoEvaluacion,
  ObjetivoCurricular,
  PerfilCentro,
  PlanificacionGuardada,
  ProyectoInterdisciplinario,
  SubjectId,
  Trimestre,
} from './types/meduca';
import {
  cargarHorarioSemanal,
  cargarPerfilCentro,
  eliminarInstrumento,
  eliminarPlanificacion,
  guardarHorarioSemanal,
  guardarInstrumento,
  guardarPerfilCentro,
  guardarPlanificacion,
  listarInstrumentos,
  listarPlanificaciones,
} from './utils/storage';
import {
  exportarPlanificacionPDF,
  exportarProyectoInterdisciplinarioPDF,
} from './utils/pdfExporter';
import { CatalogBrowser } from './components/CatalogBrowser';
import { PlanEditor } from './components/PlanEditor';
import { SavedPlansView } from './components/SavedPlansView';
import { CoverageTracker } from './components/CoverageTracker';
import { RubricBuilder } from './components/RubricBuilder';
import { CentroProfileView } from './components/CentroProfileView';

type VistaActiva =
  | 'catalogo'
  | 'editor'
  | 'guardadas'
  | 'cobertura'
  | 'instrumentos'
  | 'centro';

function crearPlanDesdeObjetivo(
  obj: ObjetivoCurricular,
  perfil: PerfilCentro
): PlanificacionGuardada {
  const asigInfo = ASIGNATURAS_MEDUCA.find((a) => a.id === obj.asignaturaId);
  const horas = getHorasAsignatura(asigInfo, obj.grado);
  const duracion = perfil.duracionHoraClase || 45;
  const ritmo = getDistribucionMinutosReal(obj.asignaturaId, duracion);
  const semanasGrado1 =
    obj.grado === 1
      ? construirSemanasRealesGrado1(obj.id, horas, obj.asignaturaId, duracion)
      : null;
  const now = new Date().toISOString();

  return {
    tipo: 'trimestral',
    grado: obj.grado,
    objetivoId: obj.id,
    codigo: obj.codigo,
    asignaturaId: obj.asignaturaId,
    asignaturaNombre: asigInfo?.nombre || 'Asignatura',
    trimestre: obj.trimestre,
    area: obj.area,
    horasSemanales: horas,
    duracionSesionMin: duracion,
    fechaInicio: '',
    fechaFin: '',
    correlacionAsignaturas: '',
    bibliografia: BIBLIOGRAFIA_MEDUCA_DEFAULT,
    objetivo: obj.objetivo,
    competencias: [...obj.competencias],
    dfa: [...obj.dfa],
    contenidos: { ...obj.contenidos },
    indicadores: [...obj.indicadores],
    ejesTransversales: [...obj.ejesTransversalesSugeridos],
    metodologia: 'Secuencia didáctica MEDUCA',
    evaluacion: {
      diagnostica: obj.evaluacion.diagnostica[0] || '',
      formativa: obj.evaluacion.formativa[0] || '',
      sumativa: obj.evaluacion.sumativa[0] || '',
      instrumentoSumativo: obj.semanaSugerida.instrumento || 'Lista de cotejo',
    },
    adecuacionNEE: {
      aplica: false,
      tipo: 'Acceso',
      descripcion: '',
    },
    semanas: semanasGrado1 || [
      {
        id: `sem-${Date.now()}-1`,
        semana: 1,
        fechaRango: '',
        sesionesSemana: horas,
        minutosInicio: ritmo.inicio,
        minutosDesarrollo: ritmo.desarrollo,
        minutosCierre: ritmo.cierre,
        inicio: obj.semanaSugerida.inicio,
        desarrollo: obj.semanaSugerida.desarrollo,
        cierre: obj.semanaSugerida.cierre,
        recursos: obj.recursosSugeridos.join(', '),
        evidencia: obj.semanaSugerida.evidencia,
        tipoEvidencia: 'Desempeño',
        criterio: obj.semanaSugerida.criterio,
        instrumento: obj.semanaSugerida.instrumento,
      },
    ],
    observacionesDocente: '',
    perfilSnapshot: { ...perfil },
    estado: 'Borrador',
    creadoEn: now,
    actualizadoEn: now,
  };
}

function crearInstrumentoBase(
  obj?: ObjetivoCurricular,
  plan?: PlanificacionGuardada
): InstrumentoEvaluacion {
  if (plan) {
    return {
      titulo: `Evaluación · ${plan.area}`,
      tipo: 'Lista de cotejo',
      grado: plan.grado,
      asignaturaId: plan.asignaturaId,
      asignaturaNombre: plan.asignaturaNombre,
      trimestre: plan.trimestre,
      objetivoCodigo: plan.codigo,
      criterios: plan.indicadores.map((ind, idx) => ({
        id: `crit-${Date.now()}-${idx}`,
        criterio: ind,
        ponderacion: 5,
        nivelLogrado: 'Logra el indicador con seguridad y precisión.',
        nivelEnProceso: 'Logra el indicador parcialmente con orientación docente.',
        nivelInicial: 'En inicio; requiere refuerzo práctico y apoyo visual.',
      })),
      creadoEn: new Date().toISOString(),
    };
  }

  const targetObj = obj || CURRICULUM_PRIMARIA_MEDUCA[0];
  const asigNombre =
    ASIGNATURAS_MEDUCA.find((a) => a.id === targetObj.asignaturaId)?.nombre ||
    'Español';

  return {
    titulo: `Evaluación · ${targetObj.area}`,
    tipo: 'Lista de cotejo',
    grado: targetObj.grado,
    asignaturaId: targetObj.asignaturaId,
    asignaturaNombre: asigNombre,
    trimestre: targetObj.trimestre,
    objetivoCodigo: targetObj.codigo,
    criterios: targetObj.indicadores.map((ind, idx) => ({
      id: `crit-${Date.now()}-${idx}`,
      criterio: ind,
      ponderacion: 5,
      nivelLogrado: 'Logra el indicador con seguridad y precisión.',
      nivelEnProceso: 'Logra el indicador parcialmente con orientación docente.',
      nivelInicial: 'En inicio; requiere refuerzo práctico y apoyo visual.',
    })),
    creadoEn: new Date().toISOString(),
  };
}

function crearPlanDesdeProyecto(
  proy: ProyectoInterdisciplinario,
  perfil: PerfilCentro
): PlanificacionGuardada {
  const asigInfo = ASIGNATURAS_MEDUCA.find((a) => a.id === proy.asignaturaPrincipalId);
  const horas = getHorasAsignatura(asigInfo, proy.grado);
  const duracion = perfil.duracionHoraClase || 45;
  const ritmo = getDistribucionMinutosReal(proy.asignaturaPrincipalId, duracion);
  const minInit = ritmo.inicio;
  const minDes = ritmo.desarrollo;
  const minCie = ritmo.cierre;
  const now = new Date().toISOString();

  return {
    tipo: 'trimestral',
    esProyectoInterdisciplinario: true,
    grado: proy.grado,
    objetivoId: proy.id,
    codigo: proy.codigo,
    asignaturaId: proy.asignaturaPrincipalId,
    asignaturaNombre: asigInfo?.nombre || 'Proyecto Interdisciplinario',
    trimestre: proy.trimestre,
    area: `Proyecto Interdisciplinario · ${proy.titulo}`,
    horasSemanales: horas,
    duracionSesionMin: duracion,
    fechaInicio: '',
    fechaFin: '',
    correlacionAsignaturas: proy.asignaturasArticuladas
      .map((a) => `${a.asignaturaNombre} (${a.area})`)
      .join(', '),
    bibliografia: BIBLIOGRAFIA_MEDUCA_DEFAULT,
    objetivo: `${proy.titulo}: ${proy.objetivoIntegrador}`,
    competencias: [...proy.competencias],
    dfa: [...proy.dfaClave],
    contenidos: { ...proy.contenidosIntegrados },
    indicadores: [...proy.criteriosEvaluacion],
    ejesTransversales: [proy.ejeTransversal],
    metodologia: 'Indagación guiada (ECBI)',
    rutaIndagacion: {
      preguntaInvestigable: proy.preguntaRetadora,
      prediccionHipotesis:
        'Activación de saberes previos del grupo e hipótesis inicial sobre cómo resolver el reto interdisciplinario.',
      exploracionEvidencias: proy.asignaturasArticuladas
        .map((a) => `${a.asignaturaNombre}: ${a.aporte}`)
        .join(' '),
      conclusionesComunicacion: `Socialización y defensa del producto integrador: ${proy.productoFinal}`,
    },
    evaluacion: {
      diagnostica: proy.etapas[0]?.inicio || 'Exploración inicial de saberes previos.',
      formativa: proy.etapas[1]?.evidencia || 'Seguimiento formativo del avance por equipos.',
      sumativa: proy.productoFinal,
      instrumentoSumativo: proy.etapas[proy.etapas.length - 1]?.instrumento || 'Rúbrica analítica',
    },
    adecuacionNEE: {
      aplica: false,
      tipo: 'Acceso',
      descripcion: '',
    },
    semanas: proy.etapas.map((et, idx) => ({
      id: `sem-proy-${Date.now()}-${idx + 1}`,
      semana: et.semana,
      fechaRango: et.fase,
      sesionesSemana: horas,
      minutosInicio: minInit,
      minutosDesarrollo: minDes,
      minutosCierre: minCie,
      inicio: et.inicio,
      desarrollo: et.desarrollo,
      cierre: et.cierre,
      recursos: proy.recursosSugeridos.join(', '),
      evidencia: et.evidencia,
      tipoEvidencia: idx === proy.etapas.length - 1 ? 'Producto' : 'Desempeño',
      criterio: proy.criteriosEvaluacion[Math.min(idx, proy.criteriosEvaluacion.length - 1)] || '',
      instrumento: et.instrumento,
    })),
    observacionesDocente: `Producto final integrador: ${proy.productoFinal}`,
    perfilSnapshot: { ...perfil },
    estado: 'Borrador',
    creadoEn: now,
    actualizadoEn: now,
  };
}

function crearInstrumentoDesdeProyecto(
  proy: ProyectoInterdisciplinario
): InstrumentoEvaluacion {
  const asigNombre =
    ASIGNATURAS_MEDUCA.find((a) => a.id === proy.asignaturaPrincipalId)?.nombre ||
    'Proyecto Interdisciplinario';

  return {
    titulo: `Evaluación Proyecto · ${proy.titulo}`,
    tipo: 'Rúbrica analítica',
    grado: proy.grado,
    asignaturaId: proy.asignaturaPrincipalId,
    asignaturaNombre: asigNombre,
    trimestre: proy.trimestre,
    objetivoCodigo: proy.codigo,
    criterios: proy.criteriosEvaluacion.map((crit, idx) => ({
      id: `crit-proy-${Date.now()}-${idx}`,
      criterio: crit,
      ponderacion: 5,
      nivelLogrado: 'Cumple con precisión e integra aportes de todas las asignaturas.',
      nivelEnProceso: 'Cumple parcialmente con orientación docente o de equipo.',
      nivelInicial: 'Requiere acompañamiento cercano para completar la evidencia.',
    })),
    creadoEn: new Date().toISOString(),
  };
}

export default function App() {
  const [vista, setVista] = useState<VistaActiva>('catalogo');
  const [perfil, setPerfil] = useState<PerfilCentro>(() => cargarPerfilCentro());
  const [gradoActivo, setGradoActivo] = useState<GradoId>(() => perfil.gradoId || 1);
  const [asignaturaActiva, setAsignaturaActiva] = useState<SubjectId>('espanol');
  const [trimestreActivo, setTrimestreActivo] = useState<Trimestre>(1);
  const [horario, setHorario] = useState<HorarioSemanal>(() =>
    cargarHorarioSemanal()
  );
  const [planes, setPlanes] = useState<PlanificacionGuardada[]>([]);
  const [instrumentos, setInstrumentos] = useState<InstrumentoEvaluacion[]>([]);
  const [planEnEdicion, setPlanEnEdicion] =
    useState<PlanificacionGuardada | null>(null);
  const [instrumentoEnEdicion, setInstrumentoEnEdicion] =
    useState<InstrumentoEvaluacion>(() => crearInstrumentoBase());
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);

  const notificar = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  useEffect(() => {
    Promise.all([listarPlanificaciones(), listarInstrumentos()])
      .then(([loadedPlans, loadedInsts]) => {
        const validSubjects = new Set(ASIGNATURAS_MEDUCA.map((a) => a.id));
        setPlanes(loadedPlans.filter((p) => validSubjects.has(p.asignaturaId)));
        setInstrumentos(
          loadedInsts.filter((i) => validSubjects.has(i.asignaturaId))
        );
      })
      .catch(() => {
        notificar('Modo de almacenamiento local activo.');
      });
  }, []);

  const handleSeleccionarObjetivo = (obj: ObjetivoCurricular) => {
    const borrador = crearPlanDesdeObjetivo(obj, perfil);
    setPlanEnEdicion(borrador);
    setVista('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSeleccionarProyecto = (proy: ProyectoInterdisciplinario) => {
    const borrador = crearPlanDesdeProyecto(proy, perfil);
    setPlanEnEdicion(borrador);
    setVista('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExportarProyectoPDF = (proy: ProyectoInterdisciplinario) => {
    exportarProyectoInterdisciplinarioPDF(proy, perfil);
    notificar('Ficha de proyecto interdisciplinario descargada en PDF.');
  };

  const handleGuardarPlan = async (
    plan: PlanificacionGuardada
  ): Promise<PlanificacionGuardada> => {
    const actualizado = {
      ...plan,
      perfilSnapshot: { ...perfil },
    };
    const saved = await guardarPlanificacion(actualizado);
    setPlanes((prev) => {
      const exists = prev.some((p) => p.id === saved.id);
      return exists
        ? prev.map((p) => (p.id === saved.id ? saved : p))
        : [saved, ...prev];
    });
    setPlanEnEdicion(saved);
    notificar('Planificación guardada correctamente.');
    return saved;
  };

  const handleDuplicarPlan = async (plan: PlanificacionGuardada) => {
    const copia: PlanificacionGuardada = {
      ...plan,
      id: undefined,
      estado: 'Borrador',
      creadoEn: new Date().toISOString(),
      actualizadoEn: new Date().toISOString(),
    };
    const saved = await guardarPlanificacion(copia);
    setPlanes((prev) => [saved, ...prev]);
    notificar('Planificación duplicada como borrador.');
  };

  const handleEliminarPlan = async (id: number) => {
    await eliminarPlanificacion(id);
    setPlanes((prev) => prev.filter((p) => p.id !== id));
    notificar('Planificación eliminada.');
  };

  const handleExportarPlanPDF = (plan: PlanificacionGuardada) => {
    exportarPlanificacionPDF(plan);
    notificar('PDF oficial MEDUCA descargado.');
  };

  const handleGuardarInstrumento = async (
    inst: InstrumentoEvaluacion
  ): Promise<InstrumentoEvaluacion> => {
    const saved = await guardarInstrumento(inst);
    setInstrumentos((prev) => {
      const exists = prev.some((item) => item.id === saved.id);
      return exists
        ? prev.map((item) => (item.id === saved.id ? saved : item))
        : [saved, ...prev];
    });
    notificar('Instrumento de evaluación guardado.');
    return saved;
  };

  const handleEliminarInstrumento = async (id: number) => {
    await eliminarInstrumento(id);
    setInstrumentos((prev) => prev.filter((item) => item.id !== id));
    notificar('Instrumento eliminado.');
  };

  const handleGuardarPerfil = (nuevoPerfil: PerfilCentro) => {
    setPerfil(nuevoPerfil);
    if (nuevoPerfil.gradoId) {
      setGradoActivo(nuevoPerfil.gradoId);
    }
    guardarPerfilCentro(nuevoPerfil);
    if (planEnEdicion) {
      setPlanEnEdicion((prev) =>
        prev
          ? {
              ...prev,
              duracionSesionMin: nuevoPerfil.duracionHoraClase,
              perfilSnapshot: { ...nuevoPerfil },
            }
          : prev
      );
    }
    notificar('Datos del centro y parámetros de tiempo actualizados.');
  };

  const handleGuardarHorario = (nuevoHorario: HorarioSemanal) => {
    setHorario(nuevoHorario);
    guardarHorarioSemanal(nuevoHorario);
  };

  const handleImportarRespaldo = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      let importedCount = 0;

      if (parsed.perfil) {
        handleGuardarPerfil(parsed.perfil);
      }
      if (Array.isArray(parsed.planificaciones)) {
        const validSubjects = new Set(ASIGNATURAS_MEDUCA.map((a) => a.id));
        for (const p of parsed.planificaciones) {
          if (!validSubjects.has(p.asignaturaId)) continue;
          const clean = { ...p, id: undefined };
          const saved = await guardarPlanificacion(clean);
          setPlanes((prev) => [saved, ...prev]);
          importedCount++;
        }
      }
      if (Array.isArray(parsed.instrumentos)) {
        const validSubjects = new Set(ASIGNATURAS_MEDUCA.map((a) => a.id));
        for (const inst of parsed.instrumentos) {
          if (!validSubjects.has(inst.asignaturaId)) continue;
          const clean = { ...inst, id: undefined };
          const saved = await guardarInstrumento(clean);
          setInstrumentos((prev) => [saved, ...prev]);
        }
      }
      notificar(`Respaldo restaurado (${importedCount} planificaciones).`);
    } catch {
      notificar('El archivo no tiene un formato de respaldo válido.');
    }
  };

  const navItems: { id: VistaActiva; label: string }[] = [
    { id: 'catalogo', label: 'Planificar' },
    { id: 'guardadas', label: 'Mis Planes' },
    { id: 'cobertura', label: 'Tiempo y Cobertura' },
    { id: 'instrumentos', label: 'Instrumentos' },
    { id: 'centro', label: 'Datos Centro' },
  ];

  const irAVista = (target: VistaActiva) => {
    setVista(target);
    setMenuMovilAbierto(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Barra superior: contrato estricto de 3 zonas en una fila */}
      <header className="no-print bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-[1200px] mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          {/* Zona 1: Wordmark simple */}
          <button
            type="button"
            onClick={() => irAVista('catalogo')}
            className="text-lg font-bold tracking-tight text-slate-900 font-display whitespace-nowrap shrink-0 text-left"
          >
            Planificador MEDUCA
          </button>

          {/* Zona 2: Enlaces de navegación de una línea */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {navItems.map((item) => {
              const active =
                vista === item.id ||
                (vista === 'editor' && item.id === 'catalogo');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => irAVista(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    active
                      ? 'text-blue-700 border-blue-700 font-semibold'
                      : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zona 3: Una acción principal + menú móvil */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => irAVista('catalogo')}
              className="hidden sm:inline-flex px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              Nueva Planificación
            </button>
            <button
              type="button"
              onClick={() => setMenuMovilAbierto((v) => !v)}
              aria-label="Abrir menú de navegación"
              className="md:hidden p-2 text-slate-700 border border-slate-200 rounded-lg"
            >
              {menuMovilAbierto ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Menú desplegable móvil */}
        {menuMovilAbierto && (
          <div className="md:hidden border-t border-slate-200 bg-white px-6 py-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => irAVista(item.id)}
                className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
                  vista === item.id
                    ? 'bg-blue-50 text-blue-700 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Contenido principal */}
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-6 py-8">
        {vista === 'catalogo' && (
          <CatalogBrowser
            gradoActivo={gradoActivo}
            asignaturaActiva={asignaturaActiva}
            trimestreActivo={trimestreActivo}
            onChangeGrado={setGradoActivo}
            onChangeAsignatura={setAsignaturaActiva}
            onChangeTrimestre={setTrimestreActivo}
            planesGuardados={planes}
            perfil={perfil}
            onIrACentro={() => irAVista('centro')}
            onSeleccionarObjetivo={handleSeleccionarObjetivo}
            onCrearInstrumentoDesdeObjetivo={(obj) => {
              setInstrumentoEnEdicion(crearInstrumentoBase(obj));
              irAVista('instrumentos');
            }}
            onSeleccionarProyecto={handleSeleccionarProyecto}
            onExportarProyectoPDF={handleExportarProyectoPDF}
            onCrearInstrumentoDesdeProyecto={(proy) => {
              setInstrumentoEnEdicion(crearInstrumentoDesdeProyecto(proy));
              irAVista('instrumentos');
            }}
          />
        )}

        {vista === 'editor' && planEnEdicion && (
          <PlanEditor
            key={planEnEdicion.id ?? planEnEdicion.objetivoId}
            planInicial={planEnEdicion}
            onGuardar={handleGuardarPlan}
            onExportarPDF={handleExportarPlanPDF}
            onVolver={() => irAVista('catalogo')}
            onIrACentro={() => irAVista('centro')}
            onCrearInstrumento={(plan) => {
              setInstrumentoEnEdicion(crearInstrumentoBase(undefined, plan));
              irAVista('instrumentos');
            }}
          />
        )}

        {vista === 'guardadas' && (
          <SavedPlansView
            planes={planes}
            instrumentos={instrumentos}
            perfil={perfil}
            onAbrirPlan={(plan) => {
              setPlanEnEdicion(plan);
              irAVista('editor');
            }}
            onDuplicarPlan={handleDuplicarPlan}
            onEliminarPlan={handleEliminarPlan}
            onExportarPDF={handleExportarPlanPDF}
            onImportarRespaldo={handleImportarRespaldo}
            onIrACatalogo={() => irAVista('catalogo')}
          />
        )}

        {vista === 'cobertura' && (
          <CoverageTracker
            gradoActivo={gradoActivo}
            onChangeGrado={setGradoActivo}
            planes={planes}
            horario={horario}
            perfil={perfil}
            onGuardarHorario={handleGuardarHorario}
            onAbrirFiltroCatalogo={(grado, asigId, trim) => {
              setGradoActivo(grado);
              setAsignaturaActiva(asigId);
              setTrimestreActivo(trim);
              irAVista('catalogo');
            }}
          />
        )}

        {vista === 'instrumentos' && (
          <RubricBuilder
            key={instrumentoEnEdicion.objetivoCodigo + instrumentoEnEdicion.creadoEn}
            instrumentoInicial={instrumentoEnEdicion}
            instrumentosGuardados={instrumentos}
            perfil={perfil}
            onGuardarInstrumento={handleGuardarInstrumento}
            onEliminarInstrumento={handleEliminarInstrumento}
          />
        )}

        {vista === 'centro' && (
          <CentroProfileView
            perfil={perfil}
            onGuardarPerfil={handleGuardarPerfil}
          />
        )}
      </main>

      {/* Pie de página sobrio */}
      <footer className="no-print border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Planificador Curricular 1.º a 6.º Grado · Educación Básica General · República de Panamá
          </span>
          <span>
            {perfil.centroEducativo} · Jornada {perfil.jornada || 'Matutina'} · Regional {perfil.direccionRegional}
          </span>
        </div>
      </footer>

      {/* Notificación discreta */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-lg shadow-lg"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
