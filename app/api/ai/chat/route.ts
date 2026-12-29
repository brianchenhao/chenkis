import { NextResponse, type NextRequest } from 'next/server'
import { buildPortalSystemPrompt } from '@/lib/ai-context'
import type { PortalSnapshot } from '@/lib/portal-state'

const DEFAULT_LLM_ENDPOINT = 'https://brianchenhao-chenki-llm.hf.space/v1/chat/completions'
const MAX_MESSAGES = 10
const MAX_CONTENT_CHARS = 4000

type IncomingMessage = {
  role: 'user' | 'assistant'
  content: string
}

function validateMessages(raw: unknown): IncomingMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null
  const cleaned: IncomingMessage[] = []
  for (const entry of raw.slice(-MAX_MESSAGES)) {
    if (!entry || typeof entry !== 'object') return null
    const msg = entry as { role?: unknown; content?: unknown }
    if (msg.role !== 'user' && msg.role !== 'assistant') return null
    if (typeof msg.content !== 'string') return null
    const text = msg.content.trim().slice(0, MAX_CONTENT_CHARS)
    if (!text) continue
    cleaned.push({ role: msg.role, content: text })
  }
  return cleaned.length > 0 ? cleaned : null
}

export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 })
  }

  const data = (body && typeof body === 'object' ? body : {}) as {
    messages?: unknown
    includePortalContext?: unknown
    portalSnapshot?: unknown
  }

  const messages = validateMessages(data.messages)
  if (!messages) {
    return NextResponse.json({ error: 'Send at least one message.' }, { status: 400 })
  }

  const snapshot =
    data.includePortalContext && data.portalSnapshot && typeof data.portalSnapshot === 'object'
      ? (data.portalSnapshot as PortalSnapshot)
      : null

  const endpoint = process.env.CHENKI_LLM_ENDPOINT?.trim() || DEFAULT_LLM_ENDPOINT
  const systemPrompt = buildPortalSystemPrompt(snapshot)

  try {
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [{ role: 'system', content: systemPrompt }, ...messages],
        temperature: 0.4,
        max_tokens: 400,
      }),
      signal: AbortSignal.timeout(35_000),
    })

    if (!upstream.ok) {
      return NextResponse.json(
        {
          error:
            'The free AI server returned an error. It may be waking up from sleep (~30 seconds) — please try again shortly.',
        },
        { status: 502 },
      )
    }

    const json = (await upstream.json()) as {
      model?: string
      choices?: Array<{ message?: { content?: string } }>
    }

    const reply = json.choices?.[0]?.message?.content?.trim()
    if (!reply) {
      return NextResponse.json(
        { error: 'The AI server replied with empty text. Please try again.' },
        { status: 502 },
      )
    }

    return NextResponse.json({
      reply,
      model: json.model || 'Qwen 2.5 1.5B (chenki-llm)',
    })
  } catch (err) {
    const isTimeout =
      err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError')
    return NextResponse.json(
      {
        error: isTimeout
          ? 'The free Hugging Face AI server timed out while waking up (~30s cold start). Please retry in a moment.'
          : 'Could not reach the free Hugging Face AI server. It may be sleeping or temporarily unavailable — please retry.',
      },
      { status: isTimeout ? 504 : 502 },
    )
  }
}
