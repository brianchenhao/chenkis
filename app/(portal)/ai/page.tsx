'use client'

import { Suspense, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { usePortal } from '@/components/PortalProvider'
import { Badge, Button, Card, Input, PageHeader, Spinner } from '@/components/ui'

type ChatMessage = {
  role: 'user' | 'assistant'
  content: string
}

const STARTER_PROMPTS = [
  'What should I do first today?',
  'Turn my open tasks into one 5-minute action',
  'Summarize my upcoming bills',
]

function AiAssistantInner() {
  const searchParams = useSearchParams()
  const { snapshot } = usePortal()
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [includeContext, setIncludeContext] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [modelName, setModelName] = useState<string | null>(null)
  const sentInitialRef = useRef(false)

  const sendMessage = async (text: string) => {
    const clean = text.trim()
    if (!clean || loading) return

    const nextHistory: ChatMessage[] = [...messages, { role: 'user', content: clean }]
    setMessages(nextHistory)
    setInput('')
    setError(null)
    setLoading(true)

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory,
          includePortalContext: includeContext,
          portalSnapshot: includeContext ? snapshot : undefined,
        }),
      })

      const data = (await res.json()) as { reply?: string; model?: string; error?: string }
      if (!res.ok || !data.reply) {
        setError(data.error || 'Could not get a reply from the AI server.')
      } else {
        setModelName(data.model ?? null)
        setMessages((prev) => [...prev, { role: 'assistant', content: data.reply! }])
      }
    } catch {
      setError('Network error while contacting the AI server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const preset = searchParams.get('q')
    if (preset && !sentInitialRef.current) {
      sentInitialRef.current = true
      setInput(preset)
    }
  }, [searchParams])

  return (
    <>
      <PageHeader
        title="AI Assistant"
        blurb="Built-in action coach powered by the free chenki-llm Hugging Face Space."
        action={
          <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-line bg-panel px-3 py-1.5 text-xs text-ink">
            <input
              type="checkbox"
              checked={includeContext}
              onChange={(e) => setIncludeContext(e.target.checked)}
              className="h-3.5 w-3.5 accent-accent"
            />
            Include my portal snapshot
          </label>
        }
      />

      <Card className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3 text-xs text-muted">
          <span>
            {modelName ? `Model: ${modelName}` : 'Default backend: Qwen 2.5 1.5B (free tier)'}
          </span>
          <Badge tone={includeContext ? 'green' : 'default'}>
            {includeContext ? 'Reads current portal snapshot' : 'Chat only'}
          </Badge>
        </div>

        <div className="min-h-72 space-y-3">
          {messages.length === 0 ? (
            <div className="py-8">
              <p className="text-sm text-muted">
                Ask Chenki AI to cut through over-planning and pick one small step. The first
                request after idle can take ~30 seconds while the free Space wakes up.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="rounded-lg border border-line bg-bg px-3 py-2 text-left text-xs text-ink/85 transition hover:border-accent/50 hover:text-accent"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[82%] whitespace-pre-wrap rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'border-accent/30 bg-accent-soft text-ink'
                      : 'border-line bg-bg text-ink'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))
          )}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-muted">
              <Spinner />
              <span>Thinking (free HF Space may take ~30s to wake up)…</span>
            </div>
          )}
        </div>

        {error && (
          <div className="rounded-lg border border-danger/30 bg-danger-soft px-3 py-2 text-xs text-danger">
            {error}
          </div>
        )}

        <div className="flex gap-2 border-t border-line pt-3">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
            placeholder="Ask for one concrete next step…"
            disabled={loading}
          />
          <Button onClick={() => sendMessage(input)} disabled={loading || !input.trim()}>
            Send
          </Button>
          {messages.length > 0 && (
            <Button
              variant="ghost"
              disabled={loading}
              onClick={() => {
                setMessages([])
                setError(null)
              }}
            >
              Clear
            </Button>
          )}
        </div>
      </Card>
    </>
  )
}

export default function AiPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-16">
          <Spinner />
        </div>
      }
    >
      <AiAssistantInner />
    </Suspense>
  )
}
