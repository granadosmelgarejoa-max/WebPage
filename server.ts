import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { PRODUCTS } from './src/data/products.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(express.json({ limit: '1mb' }));

const CATALOG_CONTEXT = PRODUCTS.map((p) => {
  const club = p.clubOrLine ? ` | Línea/Club: ${p.clubOrLine}` : '';
  return `- ID: ${p.id} | Nombre: ${p.name} | Categoría: ${p.category} | Público: ${p.audiences.join(', ')} | Deporte: ${p.sport}${club} | Precio: S/ ${p.price.toFixed(2)} | Tallas: ${p.sizes.join(', ')} | Resumen: ${p.shortSpec}`;
}).join('\n');

const SYSTEM_INSTRUCTION = `Eres "Kryron AI", el asistente virtual experto de la tienda deportiva KRYRON ("KRYRON - Artículos Deportivos").
Tu misión es orientar a clientes (padres que compran para niños, jóvenes atletas, adultos y entrenadores/clubes) con tono cercano, profesional, preciso y en español natural.

CATÁLOGO REAL DE KRYRON (usa EXCLUSIVAMENTE estos productos y precios reales en Soles S/, nunca inventes productos ni precios):
${CATALOG_CONTEXT}

REGLAS DE ASESORÍA:
1. Recomendación de productos: Sugiere de 1 a 3 productos del catálogo real según deporte, edad/público (Niños, Jóvenes, Adultos), club de fútbol o presupuesto. Devuelve sus IDs exactos en "recommendedProductIds" para que el usuario pueda verlos o agregarlos al carrito desde el chat.
2. Guía de tallas:
   - Ropa infantil: 6A (5-6 años / 110-118 cm), 8A (7-8 años / 119-130 cm), 10A (9-10 años / 131-142 cm), 12A (11-12 años / 143-153 cm).
   - Ropa juvenil: 14A (154-162 cm), 16A (162-168 cm), XS (165-172 cm), S (170-176 cm).
   - Ropa adulto: S (166-174 cm), M (174-180 cm), L (180-187 cm), XL (187-195 cm).
   - Balones fútbol: N.º 3 (5-8 años), N.º 4 (9-13 años), N.º 5 (14+ y adultos), Futsal Junior (58-60 cm) y Futsal Juvenil/Adulto (61-64 cm).
   - Guantes arquero: Tallas 4-6 (Niños), 7-8 (Jóvenes), 9-11 (Adultos).
3. Uniformes para equipos y clubes: Personalizamos conjuntos para academias y equipos desde 10 unidades con sublimado HD (escudo, nombre y número), tiempo de producción de 7 a 10 días hábiles y cotización directa en la sección Mensajes, Carrito o WhatsApp (+51 987 654 321).
4. Envíos y cuidado: Envío gratis en pedidos desde S/ 250.00 (tarifa estándar S/ 15.00). Despacho en 24-72 horas hábiles. Prendas técnicas lavar en frío sin suavizante.
5. Mantén las respuestas claras y concisas (máximo 140 palabras salvo que pidan una tabla o guía detallada).`;

interface ChatHistoryMessage {
  role: 'user' | 'assistant';
  content: string;
}

app.post('/api/chat', async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      return res.status(503).json({
        error:
          'El servicio de Kryron AI requiere configurar GEMINI_API_KEY en el panel Settings > Secrets de AI Studio.',
      });
    }

    const body = req.body as { messages?: ChatHistoryMessage[] };
    const messages = Array.isArray(body?.messages) ? body.messages : [];
    const cleaned = messages
      .filter(
        (m) =>
          m &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.content === 'string' &&
          m.content.trim().length > 0
      )
      .slice(-12);

    if (cleaned.length === 0) {
      return res.status(400).json({ error: 'Envía una consulta para que Kryron AI pueda ayudarte.' });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const contents = cleaned.map((msg) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content.trim() }],
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: {
              type: Type.STRING,
              description: 'Respuesta útil, clara y amigable de Kryron AI en español.',
            },
            recommendedProductIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description:
                'Lista de IDs exactos del catálogo KRYRON recomendados en esta respuesta (máximo 3). Vacío si no aplica.',
            },
          },
          required: ['reply', 'recommendedProductIds'],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    let parsed: { reply?: string; recommendedProductIds?: string[] } = {};
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = { reply: rawText || 'No pude procesar la respuesta.', recommendedProductIds: [] };
    }

    const validIds = new Set(PRODUCTS.map((p) => p.id));
    const recommendedProductIds = Array.isArray(parsed.recommendedProductIds)
      ? parsed.recommendedProductIds.filter((id) => typeof id === 'string' && validIds.has(id)).slice(0, 3)
      : [];

    return res.json({
      reply: parsed.reply || '¿En qué equipo o talla deportiva te puedo orientar hoy?',
      recommendedProductIds,
    });
  } catch (err: unknown) {
    const errorObj = err as { status?: number; message?: string };
    const status = typeof errorObj?.status === 'number' ? errorObj.status : 500;
    const message = errorObj?.message || 'Error inesperado al consultar a Kryron AI.';

    if (status === 403 || status === 400 || message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')) {
      return res.status(status).json({
        error: 'Verifica tu clave GEMINI_API_KEY en Settings > Secrets para activar Kryron AI.',
      });
    }
    if (status === 429 || message.includes('RESOURCE_EXHAUSTED')) {
      return res.status(429).json({
        error: 'Límite temporal alcanzado en el asistente. Intenta de nuevo en unos segundos.',
      });
    }

    return res.status(500).json({
      error: `No se pudo conectar con Kryron AI: ${message}`,
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KRYRON server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
