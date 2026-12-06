// src/ai.js
const MODEL = import.meta.env.VITE_AI_MODEL || 'openrouter/free'

const FRIENDLY_ERRORS = {
  401: 'Invalid API key. Check OPENROUTER_API_KEY in .env.local, then restart npm run dev.',
  402: 'Out of credits. Add credits on OpenRouter or switch to a free model.',
  429: 'Too many requests. Wait a minute and try again.',
}

export async function askAI(messages, options = {}) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: MODEL, messages, ...options }),
  })

  const data = await response.json().catch(() => null)

  if (!response.ok || data?.error) {
    const status = data?.error?.code ?? response.status
    const message =
      FRIENDLY_ERRORS[status] ?? data?.error?.message ?? `Request failed (${response.status})`
    const error = new Error(message)
    error.status = status
    throw error
  }

  const reply = data?.choices?.[0]?.message?.content
  if (!reply) throw new Error('The model sent back an empty reply. Try again.')
  return reply.trim()
}

export async function askAIForJSON(messages, schema) {
  const responseFormat = {
    type: 'json_schema',
    json_schema: { name: 'result', strict: true, schema },
  }

  let reply
  try {
    reply = await askAI(messages, { response_format: responseFormat })
  } catch (error) {
    
    if (error.status !== 400 && error.status !== 404) throw error
    reply = await askAI(messages)
  }

  return parseJSON(reply)
}

function parseJSON(text) {
  const start = text.indexOf('{')
  const end = text.lastIndexOf('}')
  if (start === -1 || end === -1) {
    throw new Error('The model did not send back JSON. Try again.')
  }
  return JSON.parse(text.slice(start, end + 1))
}