// api/chat.js
export default {
  async fetch(request) {
    if (request.method !== 'POST') {
      return Response.json({ error: { code: 405, message: 'Use POST' } }, { status: 405 })
    }

    const body = await request.json()

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...body,
        // If you set OPENROUTER_MODEL on the server, it wins over whatever the browser sent.
        model: process.env.OPENROUTER_MODEL || body.model,
      }),
    })

    return new Response(await response.text(), {
      status: response.status,
      headers: { 'Content-Type': 'application/json' },
    })
  },
}