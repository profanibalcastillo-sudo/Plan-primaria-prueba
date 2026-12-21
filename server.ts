import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MAX_CONTENT_LEN = 12000;
const MAX_INDICADORES = 80;
const MAX_INDICADOR_LEN = 800;
const MAX_SHORT_LEN = 300;
const MAX_OBJ_LEN = 2000;

interface TemaRespuesta {
  numero: number;
  titulo: string;
  objetivoEspecifico: string;
  contenidoConceptual: string;
  contenidoProcedimental: string;
  contenidoActitudinal: string;
  indicadores: string[];
  semanasAsignadas: number[];
}

const TEMAS_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    temas: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          numero: { type: 'integer' },
          titulo: { type: 'string' },
          objetivoEspecifico: { type: 'string' },
          contenidoConceptual: { type: 'string' },
          contenidoProcedimental: { type: 'string' },
          contenidoActitudinal: { type: 'string' },
          indicadores: {
            type: 'array',
            items: { type: 'string' },
          },
          semanasAsignadas: {
            type: 'array',
            items: { type: 'integer' },
          },
        },
        required: [
          'numero',
          'titulo',
          'objetivoEspecifico',
          'contenidoConceptual',
          'contenidoProcedimental',
          'contenidoActitudinal',
          'indicadores',
          'semanasAsignadas',
        ],
      },
    },
  },
  required: ['temas'],
};

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function normalizeSemanas(
  rawTemas: TemaRespuesta[],
  totalSemanas: number
): TemaRespuesta[] {
  const validTemas = rawTemas
    .map((item, idx) => {
      const titulo = sanitizeString(item?.titulo, 220) || `Tema ${idx + 1}`;
      const objetivoEspecifico =
        sanitizeString(item?.objetivoEspecifico, 600) ||
        `Desarrollar aprendizajes sobre ${titulo}.`;
      const contenidoConceptual = sanitizeString(item?.contenidoConceptual, 3000);
      const contenidoProcedimental = sanitizeString(
        item?.contenidoProcedimental,
        3000
      );
      const contenidoActitudinal = sanitizeString(
        item?.contenidoActitudinal,
        3000
      );
      const indicadores = Array.isArray(item?.indicadores)
        ? item.indicadores
            .map((ind) => sanitizeString(ind, MAX_INDICADOR_LEN))
            .filter(Boolean)
            .slice(0, 20)
        : [];
      const semanasAsignadas = Array.isArray(item?.semanasAsignadas)
        ? Array.from(
            new Set(
              item.semanasAsignadas
                .map((n) => Number(n))
                .filter(
                  (n) => Number.isInteger(n) && n >= 1 && n <= totalSemanas
                )
            )
          ).sort((a, b) => a - b)
        : [];

      return {
        numero: idx + 1,
        titulo,
        objetivoEspecifico,
        contenidoConceptual,
        contenidoProcedimental,
        contenidoActitudinal,
        indicadores,
        semanasAsignadas,
      };
    })
    .filter(
      (t) =>
        t.titulo.length > 0 &&
        (t.contenidoConceptual.length > 0 ||
          t.contenidoProcedimental.length > 0 ||
          t.contenidoActitudinal.length > 0 ||
          t.indicadores.length > 0)
    );

  if (validTemas.length === 0) return [];

  // Reasignar de forma equilibrada si faltan semanas o si hay huecos
  const cubiertas = new Set<number>();
  for (const t of validTemas) {
    for (const s of t.semanasAsignadas) {
      cubiertas.add(s);
    }
  }

  if (cubiertas.size < totalSemanas) {
    const count = Math.min(validTemas.length, totalSemanas);
    const trimmed = validTemas.slice(0, count).map((t) => ({
      ...t,
      semanasAsignadas: [] as number[],
    }));
    for (let semana = 1; semana <= totalSemanas; semana++) {
      const idx = Math.min(
        trimmed.length - 1,
        Math.floor(((semana - 1) * trimmed.length) / totalSemanas)
      );
      trimmed[idx].semanasAsignadas.push(semana);
    }
    return trimmed.map((t, i) => ({ ...t, numero: i + 1 }));
  }

  return validTemas.map((t, i) => ({ ...t, numero: i + 1 }));
}

function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/desglosar-temas', async (req: Request, res: Response) => {
    const body = req.body;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Solicitud inválida.' });
      return;
    }

    const rawContenidos = body.contenidos;
    if (!rawContenidos || typeof rawContenidos !== 'object') {
      res.status(400).json({ error: 'Faltan los contenidos del trimestre.' });
      return;
    }

    const conceptuales = sanitizeString(rawContenidos.conceptuales, MAX_CONTENT_LEN);
    const procedimentales = sanitizeString(rawContenidos.procedimentales, MAX_CONTENT_LEN);
    const actitudinales = sanitizeString(rawContenidos.actitudinales, MAX_CONTENT_LEN);

    if (!conceptuales && !procedimentales && !actitudinales) {
      res.status(400).json({ error: 'Los contenidos no pueden estar vacíos.' });
      return;
    }

    const semanasTrimestre = Number(body.semanasTrimestre);
    if (
      !Number.isInteger(semanasTrimestre) ||
      semanasTrimestre < 1 ||
      semanasTrimestre > 30
    ) {
      res.status(400).json({
        error: 'El número de semanas del trimestre debe ser un entero entre 1 y 30.',
      });
      return;
    }

    const indicadoresRaw = Array.isArray(body.indicadores) ? body.indicadores : [];
    const indicadores = indicadoresRaw
      .slice(0, MAX_INDICADORES)
      .map((item: unknown) => sanitizeString(item, MAX_INDICADOR_LEN))
      .filter(Boolean);

    const area = sanitizeString(body.area, MAX_SHORT_LEN);
    const asignatura = sanitizeString(body.asignatura, 200);
    const grado =
      typeof body.grado === 'number' && Number.isInteger(body.grado)
        ? String(body.grado)
        : sanitizeString(body.grado, 40);
    const objetivoGeneral = sanitizeString(body.objetivoGeneral, MAX_OBJ_LEN);

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error: 'El servicio de optimización con IA no está configurado.',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: { 'User-Agent': 'aistudio-build' },
        },
      });

      const prompt = [
        `Desglosa los siguientes contenidos trimestrales de MEDUCA Panamá en temas coherentes y secuenciales para planeamiento SEMANAL.`,
        asignatura ? `Asignatura: ${asignatura}` : '',
        grado ? `Grado: ${grado}` : '',
        area ? `Área: ${area}` : '',
        objetivoGeneral ? `Objetivo general del trimestre (solo referencia, NO repetir en cada tema): ${objetivoGeneral}` : '',
        `Total de semanas reales en este trimestre: ${semanasTrimestre}`,
        '',
        'CONTENIDOS CONCEPTUALES:',
        conceptuales || '(sin especificar)',
        '',
        'CONTENIDOS PROCEDIMENTALES:',
        procedimentales || '(sin especificar)',
        '',
        'CONTENIDOS ACTITUDINALES:',
        actitudinales || '(sin especificar)',
        '',
        'INDICADORES DE LOGRO DEL TRIMESTRE:',
        indicadores.length > 0
          ? indicadores.map((ind: string, i: number) => `${i + 1}. ${ind}`).join('\n')
          : '(sin indicadores registrados)',
        '',
        'REGLAS ESTRICTAS:',
        `- Cada tema debe contener ÚNICAMENTE su porción conceptual, procedimental, actitudinal e indicadores alineados.`,
        `- NUNCA copies ni repitas todo el texto general del trimestre en un mismo tema.`,
        `- Redacta un objetivoEspecifico breve y propio para cada tema (verbo observable + qué + para qué).`,
        `- Distribuye los temas de forma progresiva cubriendo exactamente las semanas 1 a ${semanasTrimestre}.`,
        `- Conserva los términos curriculares originales sin inventar contenidos ajenos al área.`,
      ]
        .filter((line) => line !== '')
        .join('\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction:
          'Eres especialista en currículo oficial MEDUCA Panamá. Tu tarea es desglosar contenidos trimestrales en temas semanales precisos y alineados (conceptual, procedimental, actitudinal e indicadores), respondiendo únicamente en JSON válido según el esquema indicado.',
        input: prompt,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: TEMAS_RESPONSE_SCHEMA,
        },
      });

      const rawText = interaction.output_text;
      if (!rawText) {
        res.status(502).json({ error: 'La respuesta de IA llegó vacía.' });
        return;
      }

      const parsed = JSON.parse(rawText) as { temas?: TemaRespuesta[] };
      const temas = Array.isArray(parsed?.temas)
        ? normalizeSemanas(parsed.temas, semanasTrimestre)
        : [];

      if (temas.length === 0) {
        res.status(502).json({
          error: 'No se pudieron estructurar temas válidos desde la respuesta de IA.',
        });
        return;
      }

      res.json({ temas });
    } catch {
      res.status(502).json({
        error: 'No se pudo completar el desglose con IA en este momento.',
      });
    }
  });

  return app;
}

async function startServer() {
  const app = createApp();
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get(/^(?!\/api(?:\/|$)).*/, (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Servidor activo en http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Error al iniciar el servidor:', err);
  process.exit(1);
});
