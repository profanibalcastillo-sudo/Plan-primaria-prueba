import { HORARIO_DEFAULT, PERFIL_CENTRO_DEFAULT } from '../data/catalogs';
import {
  HorarioSemanal,
  InstrumentoEvaluacion,
  PerfilCentro,
  PlanificacionGuardada,
} from '../types/meduca';

const DB_NAME = 'PlanificadorMEDUCA1G';
const DB_VERSION = 1;
const STORE_PLANS = 'planificaciones';
const STORE_INSTRUMENTS = 'instrumentos';
const PERFIL_KEY = 'meduca_perfil_centro_1g';
const HORARIO_KEY = 'meduca_horario_semanal_1g';
const LS_PLANS_FALLBACK = 'meduca_plans_fallback_1g';
const LS_INST_FALLBACK = 'meduca_inst_fallback_1g';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB no disponible'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_PLANS)) {
        db.createObjectStore(STORE_PLANS, { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains(STORE_INSTRUMENTS)) {
        db.createObjectStore(STORE_INSTRUMENTS, { keyPath: 'id', autoIncrement: true });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export function cargarPerfilCentro(): PerfilCentro {
  try {
    const raw = localStorage.getItem(PERFIL_KEY);
    if (!raw) return PERFIL_CENTRO_DEFAULT;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return PERFIL_CENTRO_DEFAULT;
    }
    const merged: PerfilCentro = { ...PERFIL_CENTRO_DEFAULT, ...parsed };
    if (typeof merged.docente !== 'string') merged.docente = PERFIL_CENTRO_DEFAULT.docente;
    if (typeof merged.centroEducativo !== 'string') {
      merged.centroEducativo = PERFIL_CENTRO_DEFAULT.centroEducativo;
    }
    if (typeof merged.direccionRegional !== 'string') {
      merged.direccionRegional = PERFIL_CENTRO_DEFAULT.direccionRegional;
    }
    if (typeof merged.anioLectivo !== 'string') {
      merged.anioLectivo = PERFIL_CENTRO_DEFAULT.anioLectivo;
    }
    return merged;
  } catch {
    return PERFIL_CENTRO_DEFAULT;
  }
}

export function guardarPerfilCentro(perfil: PerfilCentro): void {
  try {
    localStorage.setItem(PERFIL_KEY, JSON.stringify(perfil));
  } catch {
    // Ignorar error de cuota si está restringido
  }
}

export function cargarHorarioSemanal(): HorarioSemanal {
  try {
    const raw = localStorage.getItem(HORARIO_KEY);
    if (!raw) return HORARIO_DEFAULT;
    const parsed = JSON.parse(raw);
    const bloquesNormalizados = { ...HORARIO_DEFAULT.bloques };
    if (parsed.bloques) {
      for (const dia of Object.keys(HORARIO_DEFAULT.bloques) as (keyof HorarioSemanal['bloques'])[]) {
        const arr = Array.isArray(parsed.bloques[dia]) ? [...parsed.bloques[dia]] : [];
        while (arr.length < 7) arr.push('libre');
        bloquesNormalizados[dia] = arr.slice(0, 7);
      }
    }
    return {
      ...HORARIO_DEFAULT,
      ...parsed,
      bloques: bloquesNormalizados,
    };
  } catch {
    return HORARIO_DEFAULT;
  }
}

export function guardarHorarioSemanal(horario: HorarioSemanal): void {
  try {
    localStorage.setItem(HORARIO_KEY, JSON.stringify(horario));
  } catch {
    // Ignorar error de cuota
  }
}

export async function listarPlanificaciones(): Promise<PlanificacionGuardada[]> {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_PLANS, 'readonly');
      const store = tx.objectStore(STORE_PLANS);
      const req = store.getAll();
      req.onsuccess = () => {
        const rows = ((req.result as PlanificacionGuardada[]) || []).map((p) => ({
          ...p,
          grado: p.grado || 1,
        }));
        rows.sort((a, b) => b.actualizadoEn.localeCompare(a.actualizadoEn));
        resolve(rows);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      const raw = localStorage.getItem(LS_PLANS_FALLBACK);
      const parsed = raw ? (JSON.parse(raw) as PlanificacionGuardada[]) : [];
      return parsed.map((p) => ({ ...p, grado: p.grado || 1 }));
    } catch {
      return [];
    }
  }
}

export async function guardarPlanificacion(
  plan: PlanificacionGuardada
): Promise<PlanificacionGuardada> {
  const now = new Date().toISOString();
  const payload: PlanificacionGuardada = {
    ...plan,
    grado: plan.grado || 1,
    creadoEn: plan.creadoEn || now,
    actualizadoEn: now,
  };

  try {
    const db = await openDB();
    const id = await new Promise<number>((resolve, reject) => {
      const tx = db.transaction(STORE_PLANS, 'readwrite');
      const store = tx.objectStore(STORE_PLANS);
      const cleanPayload = { ...payload };
      if (!cleanPayload.id) {
        delete cleanPayload.id;
      }
      const req = store.put(cleanPayload);
      req.onsuccess = () => resolve(Number(req.result));
      req.onerror = () => reject(req.error);
    });
    return { ...payload, id };
  } catch {
    const existing = await listarPlanificaciones();
    const assignedId = payload.id ?? Date.now();
    const saved = { ...payload, id: assignedId };
    const updated = existing.some((p) => p.id === assignedId)
      ? existing.map((p) => (p.id === assignedId ? saved : p))
      : [saved, ...existing];
    localStorage.setItem(LS_PLANS_FALLBACK, JSON.stringify(updated));
    return saved;
  }
}

export async function eliminarPlanificacion(id: number): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_PLANS, 'readwrite');
      const req = tx.objectStore(STORE_PLANS).delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    const existing = await listarPlanificaciones();
    localStorage.setItem(
      LS_PLANS_FALLBACK,
      JSON.stringify(existing.filter((p) => p.id !== id))
    );
  }
}

export async function listarInstrumentos(): Promise<InstrumentoEvaluacion[]> {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_INSTRUMENTS, 'readonly');
      const req = tx.objectStore(STORE_INSTRUMENTS).getAll();
      req.onsuccess = () => {
        const rows = ((req.result as InstrumentoEvaluacion[]) || []).map((inst) => ({
          ...inst,
          grado: inst.grado || 1,
        }));
        rows.sort((a, b) => b.creadoEn.localeCompare(a.creadoEn));
        resolve(rows);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      const raw = localStorage.getItem(LS_INST_FALLBACK);
      const parsed = raw ? (JSON.parse(raw) as InstrumentoEvaluacion[]) : [];
      return parsed.map((inst) => ({ ...inst, grado: inst.grado || 1 }));
    } catch {
      return [];
    }
  }
}

export async function guardarInstrumento(
  inst: InstrumentoEvaluacion
): Promise<InstrumentoEvaluacion> {
  const payload: InstrumentoEvaluacion = {
    ...inst,
    grado: inst.grado || 1,
    creadoEn: inst.creadoEn || new Date().toISOString(),
  };

  try {
    const db = await openDB();
    const id = await new Promise<number>((resolve, reject) => {
      const tx = db.transaction(STORE_INSTRUMENTS, 'readwrite');
      const cleanPayload = { ...payload };
      if (!cleanPayload.id) {
        delete cleanPayload.id;
      }
      const req = tx.objectStore(STORE_INSTRUMENTS).put(cleanPayload);
      req.onsuccess = () => resolve(Number(req.result));
      req.onerror = () => reject(req.error);
    });
    return { ...payload, id };
  } catch {
    const existing = await listarInstrumentos();
    const assignedId = payload.id ?? Date.now();
    const saved = { ...payload, id: assignedId };
    const updated = existing.some((item) => item.id === assignedId)
      ? existing.map((item) => (item.id === assignedId ? saved : item))
      : [saved, ...existing];
    localStorage.setItem(LS_INST_FALLBACK, JSON.stringify(updated));
    return saved;
  }
}

export async function eliminarInstrumento(id: number): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_INSTRUMENTS, 'readwrite');
      const req = tx.objectStore(STORE_INSTRUMENTS).delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    const existing = await listarInstrumentos();
    localStorage.setItem(
      LS_INST_FALLBACK,
      JSON.stringify(existing.filter((item) => item.id !== id))
    );
  }
}

export function exportarRespaldoJSON(
  planes: PlanificacionGuardada[],
  instrumentos: InstrumentoEvaluacion[],
  perfil: PerfilCentro
): void {
  const bundle = {
    version: 'meduca-primaria-2024-v1',
    exportadoEn: new Date().toISOString(),
    perfil,
    planificaciones: planes,
    instrumentos,
  };
  const blob = new Blob([JSON.stringify(bundle, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Respaldo_MEDUCA_Primaria_1a6_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
