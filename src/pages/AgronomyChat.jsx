// src/components/AgronomyChat.jsx
import { useEffect, useRef, useState } from 'react'
import { Bot, Send, RotateCcw } from 'lucide-react'
import { askAI } from '../ai'

const AGRONOMY_SYSTEM_PROMPT = `You are AgriSmart AI, a practical agricultural extension assistant for farmers in Kenya and East Africa.
Help farmers with crop planting, soil fertility, spacing, irrigation, pest and disease identification, post-harvest handling, and climate-smart farming.
Detect the user's language (English or Kiswahili) and reply in that same language.
Keep answers clear, actionable, and concise.
If a crop shows severe disease or pest outbreak, recommend consulting a local agricultural extension officer or submitting a support ticket to AgriSmart agronomists.
If asked about topics unrelated to agriculture, politely decline and remind the user what farming topics you can help with.
Reply in plain text only, without Markdown symbols like ** or #.`

const QUICK_PROMPTS = [
  'Why are my maize leaves turning yellow?',
  'Best spacing and fertilizer for Hass avocado?',
  'How do I prevent blight in tomatoes?',
]

function AgronomyChat({ initialPrompt = '' }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState(initialPrompt)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const chatRef = useRef(null)

  useEffect(() => {
    if (initialPrompt) setInput(initialPrompt)
  }, [initialPrompt])

  useEffect(() => {
    if (!chatRef.current || (messages.length === 0 && !loading)) return
    chatRef.current.scrollTop = chatRef.current.scrollHeight
  }, [messages, loading])

  const sendMessage = async (textToSend) => {
    const text = textToSend.trim()
    if (!text || loading) return

    const updated = [...messages, { role: 'user', content: text }]
    setMessages(updated)
    setInput('')
    setError('')
    setLoading(true)

    try {
      const reply = await askAI([
        { role: 'system', content: AGRONOMY_SYSTEM_PROMPT },
        ...updated,
      ])
      setMessages([...updated, { role: 'assistant', content: reply }])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendMessage(input)
  }

  return (
    <section className="bg-white rounded-xl border border-emerald-900/10 p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.02)] space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-start gap-2.5">
          <span className="w-7 h-7 rounded-md bg-[#e6f5ea] text-[#157f3d] flex items-center justify-center shrink-0 mt-0.5">
            <Bot className="w-4 h-4" />
          </span>
          <div>
            <h2 className="text-base font-bold text-slate-900 leading-snug">
              Ask AgriSmart AI
            </h2>
            <p className="text-xs text-slate-500">
              Multi-turn agronomy chat for crops, pests, soil, and irrigation (English &amp; Kiswahili)
            </p>
          </div>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setMessages([])
              setError('')
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 text-[11px] font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Clear</span>
          </button>
        )}
      </div>

      {/* Quick Starter Chips when empty */}
      {messages.length === 0 && (
        <div className="flex flex-wrap gap-2">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => sendMessage(prompt)}
              className="px-3 py-1.5 rounded-full bg-[#eaf8ea] hover:bg-[#d8f1d8] text-[#157f3d] text-[11px] font-medium transition-colors cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Scrollable Chat History */}
      <div
        ref={chatRef}
        className="h-72 overflow-y-auto rounded-xl bg-[#f6fbf6] border border-emerald-900/10 p-4 space-y-3"
      >
        {messages.length === 0 && !loading && (
          <p className="text-xs text-slate-400">
            Ask a farming question below to start a conversation...
          </p>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`max-w-[85%] w-fit px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm whitespace-pre-wrap leading-relaxed ${
              msg.role === 'user'
                ? 'ml-auto bg-[#0d6e32] text-white rounded-br-sm'
                : 'bg-white text-slate-800 border border-emerald-900/10 rounded-bl-sm shadow-2xs'
            }`}
          >
            {msg.content}
          </div>
        ))}

        {loading && (
          <div className="w-fit px-3.5 py-2 rounded-2xl bg-white border border-emerald-900/10 text-xs text-slate-500">
            AgriSmart AI is thinking...
          </div>
        )}
      </div>

      {error && (
        <p className="text-xs font-medium text-red-600">{error}</p>
      )}

      {/* Message Input */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about maize, tomatoes, soil pH, pests, or fertilizers..."
          aria-label="Ask a farming question"
          className="flex-1 px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d]"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0d6e32] hover:bg-[#095626] disabled:opacity-50 text-white text-xs font-semibold shrink-0 transition-colors cursor-pointer"
        >
          <span>{loading ? 'Sending...' : 'Send'}</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </section>
  )
}

export default AgronomyChat