// lib/gemini.ts
import { GoogleGenerativeAI, SchemaType, type Schema } from '@google/generative-ai'


export type AnalysisItem = { text: string; quote?: string }

export type Analysis = {
  confirmed: { text: string; quote: string }[]
  missing: { text: string }[]
  suggestions: { text: string }[]
  draftMessage: string
}


const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

const schema: Schema = {
  type: SchemaType.OBJECT,
  properties: {
    confirmed: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          text: { type: SchemaType.STRING },
          quote: { type: SchemaType.STRING },
        },
        required: ['text', 'quote'],
      },
    },
    missing: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: { text: { type: SchemaType.STRING } },
        required: ['text'],
      },
    },
    suggestions: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: { text: { type: SchemaType.STRING } },
        required: ['text'],
      },
    },
    draftMessage: { type: SchemaType.STRING },
  },
  required: ['confirmed', 'missing', 'suggestions', 'draftMessage'],
}

export async function analyzeRequest(originalText: string) {
  const model = genAI.getGenerativeModel({
    model: 'gemini-3.5-flash-lite',
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: schema,
    },
  })

  const prompt = `You are BriefReady, a tool that turns a freelance client's request into a structured brief. Never invent a fact the client did not state.

1. "confirmed": every concrete fact, deliverable, feature, or constraint the client explicitly stated. For each, include "quote" — the exact verbatim phrase from the original text that supports it. The quote must appear in the original text, word for word.
2. "missing": important decisions or details the client did not specify or left vague (page count, deadline, content ownership, vague adjectives like "modern" or "simple").
3. "suggestions": proactive, value-add ideas BriefReady itself recommends that the client did NOT ask for. These are the tool's own ideas, not things the client said.
4. "draftMessage": a short, polite, professional message the freelancer can send the client, asking about the "missing" items only. Do not mention "suggestions" in this message.

Client request:
"""
${originalText}
"""`

  const result = await model.generateContent(prompt)
  return JSON.parse(result.response.text())
}
