import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { SYSTEM_PROMPT } from '@/lib/knowledge';

export const runtime = 'nodejs';

type Msg = { role: 'user' | 'assistant'; content: string };

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: 'The assistant isn’t configured yet. Add GEMINI_API_KEY to .env.local to enable it.' },
      { status: 503 }
    );
  }

  let messages: Msg[] = [];
  try {
    const body = await req.json();
    messages = Array.isArray(body.messages) ? body.messages : [];
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  if (!messages.length) return NextResponse.json({ error: 'No message provided.' }, { status: 400 });

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      systemInstruction: SYSTEM_PROMPT,
      generationConfig: { temperature: 0.6, maxOutputTokens: 800 },
    });

    // Gemini history must start with a user turn; keep all but the latest as history.
    const history = messages.slice(0, -1).map((m) => ({
      role: m.role === 'assistant' ? ('model' as const) : ('user' as const),
      parts: [{ text: m.content }],
    }));
    // Drop any leading model turns so history starts with 'user'.
    while (history.length && history[0].role === 'model') history.shift();

    const chat = model.startChat({ history });
    const last = messages[messages.length - 1].content;
    const result = await chat.sendMessage(last);
    const text = result.response.text();

    return NextResponse.json({ reply: text });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json(
      { error: 'The assistant hit a snag. Please try again, or email info.hatchandtrade@gmail.com.', detail: message },
      { status: 500 }
    );
  }
}
