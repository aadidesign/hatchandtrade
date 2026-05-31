// Standalone Hatch & Trade chatbot service — deploys on Render.
// The knowledge base is bundled from the SAME source the website uses
// (../src/lib/knowledge.ts) at build time via esbuild → knowledge.gen.mjs.
import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { SYSTEM_PROMPT } from './knowledge.gen.mjs';

const app = express();
app.use(express.json({ limit: '256kb' }));

// CORS — allow the Vercel site (set CORS_ORIGIN to a comma-separated list) or all.
const allowed = (process.env.CORS_ORIGIN || '*')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
app.use(
  cors({
    origin: allowed.includes('*') ? true : allowed,
    methods: ['POST', 'GET', 'OPTIONS'],
  })
);

const MODEL = process.env.GEMINI_MODEL || 'gemini-1.5-flash';

app.get('/health', (_req, res) => res.json({ ok: true, model: MODEL, configured: !!process.env.GEMINI_API_KEY }));

app.post('/api/chat', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res
      .status(503)
      .json({ error: 'The assistant isn’t configured yet. Set GEMINI_API_KEY on the server to enable it.' });
  }

  const messages = Array.isArray(req.body?.messages) ? req.body.messages : [];
  if (!messages.length) return res.status(400).json({ error: 'No message provided.' });

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: MODEL,
      systemInstruction: SYSTEM_PROMPT,
      generationConfig: { temperature: 0.6, maxOutputTokens: 800 },
    });

    const history = messages.slice(0, -1).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(m.content || '') }],
    }));
    while (history.length && history[0].role === 'model') history.shift();

    const chat = model.startChat({ history });
    const result = await chat.sendMessage(String(messages[messages.length - 1].content || ''));
    res.json({ reply: result.response.text() });
  } catch (err) {
    res.status(500).json({
      error: 'The assistant hit a snag. Please try again, or email info.hatchandtrade@gmail.com.',
      detail: err instanceof Error ? err.message : 'Unknown error',
    });
  }
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Hatch & Trade chatbot listening on :${port} (model ${MODEL})`));
