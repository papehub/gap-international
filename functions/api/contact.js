const recipient = 'contact@gapinter.org'
const limits = { name:120, email:200, topic:180, subject:200, organization:160, message:1200 }
const address = /^[a-z0-9_+'%-]+(?:\.[a-z0-9_+'%-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i

export async function onRequest({ request, env }) {
  const reply = status => Response.json({ accepted: status === 202 }, {
    status, headers: {'Cache-Control':'no-store'}
  })
  if (request.method !== 'POST') return reply(405)
  if (request.headers.get('Origin') !== new URL(request.url).origin) return reply(403)
  if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json') return reply(415)
  const size = Number(request.headers.get('Content-Length'))
  if (!size || size > 12000) return reply(413)
  const data = await request.json().catch(() => null)
  if (!data || data.website || !/^[0-9a-f-]{36}$/i.test(data.id || '')) return reply(400)
  for (const [key, limit] of Object.entries(limits)) {
    const value = data[key]
    if (typeof value !== 'string' || value.length > limit ||
      (!value.trim() && key !== 'organization') ||
      (key !== 'message' && /[\r\n\0]/.test(value))) return reply(400)
  }
  if (!address.test(data.email)) return reply(400)
  if (!env.RESEND_API_KEY || !address.test(env.CONTACT_FROM || '') ||
      env.CONTACT_FROM.toLowerCase() === recipient) return reply(503)
  const text = [
    data.subject, data.topic, data.name, data.email, data.organization, '', data.message
  ].join('\n')
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json',
        'Idempotency-Key':'gap-' + data.id },
      body: JSON.stringify({ from:'GAP International <' + env.CONTACT_FROM + '>',
        to:[recipient], reply_to:data.email, subject:'GAP International | ' + data.subject, text }),
      signal: AbortSignal.timeout(9000)
    })
    if (!res.ok || !(await res.json()).id) return reply(502)
    return reply(202)
  } catch {
    return reply(502)
  }
}
