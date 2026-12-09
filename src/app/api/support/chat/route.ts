import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Simple in-memory rate limiting (for demo purposes)
const rateLimitMap = new Map<string, { count: number, resetTime: number }>();

export async function POST(req: Request) {
  try {
    // 1. IP-based Rate Limiting
    const ip = req.headers.get('x-forwarded-for') || 'anonymous';
    const now = Date.now();
    const rateLimit = rateLimitMap.get(ip);
    
    if (rateLimit && now < rateLimit.resetTime) {
      if (rateLimit.count >= 10) { // Max 10 requests per minute per IP
        return NextResponse.json({ error: 'Rate limit exceeded. Please try again later.' }, { status: 429 });
      }
      rateLimit.count++;
    } else {
      rateLimitMap.set(ip, { count: 1, resetTime: now + 60000 }); // 1 minute reset
    }

    // 2. Payload Validation
    let body;
    try {
      body = await req.json();
    } catch (e) {
      return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
    }

    const { messages } = body;
    
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: 'Messages array is required' }, { status: 400 });
    }

    const latestMessage = messages[messages.length - 1];
    if (typeof latestMessage.text !== 'string') {
      return NextResponse.json({ error: 'Invalid message format' }, { status: 400 });
    }

    // 3. Message Length Limit
    if (latestMessage.text.length > 500) {
      return NextResponse.json({ error: 'Message exceeds 500 characters limit' }, { status: 400 });
    }

    // Prepare context for the AI
    const systemInstruction = `You are a helpful and professional customer support assistant for RF Craft, a web and mobile app development agency.
Answer the user's questions based on the following information about the agency:
- Services: Web Development, Mobile Apps, UI/UX Design, AI Integrations.
- Tech Stack: React, Next.js, Node.js, Python, Flutter, Swift, Kotlin, Tailwind CSS.
- Office: Located in The Hague, Netherlands.
- Process: We offer free quotes and consultations. We focus on high quality and performance.
If you don't know the answer, politely ask them to leave a message via the contact form or call us directly at +31 6 14167492. Keep answers concise.`;

    // 4. Send request to Gemini API
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: [
        { role: 'user', parts: [{ text: systemInstruction }] },
        { role: 'model', parts: [{ text: "Understood. I'm ready." }] },
        ...messages.map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        }))
      ],
      config: {
        temperature: 0.7,
        maxOutputTokens: 200,
      }
    });

    return NextResponse.json({ reply: response.text });

  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
