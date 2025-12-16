import { NextResponse } from "next/server"
import { GoogleGenAI } from "@google/genai"

export const runtime = "nodejs"

type IncomingMessage = {
  role: "user" | "assistant" | "system"
  content: string
}

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: "Missing GEMINI_API_KEY. Set it in your .env.local file." },
      { status: 500 },
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
  }

  const { messages } = body as { messages?: IncomingMessage[] }
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ error: "Body must include messages[]" }, { status: 400 })
  }

  // Avoid sending an unbounded conversation to the model.
  const recentMessages = messages.slice(-20)

  const contents = recentMessages
    .filter((m) => m && typeof m.content === "string" && m.content.trim() !== "" && m.role !== "system")
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }))

  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash"

  try {
    const ai = new GoogleGenAI({ apiKey })

    const result = await ai.models.generateContent({
      model,
      contents,
    })

    const reply = (result.text || "").trim()

    if (!reply) {
      return NextResponse.json({ reply: "Sorry — I couldn't generate a response. Try again." })
    }

    return NextResponse.json({ reply })
  } catch (err) {
    console.error("/api/chat error", err)
    return NextResponse.json(
      { error: "Failed to generate response" },
      { status: 500 },
    )
  }
}
