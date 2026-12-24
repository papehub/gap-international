import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequest } from '../functions/api/anta.js'
const env = {
  ANTA_ENABLED: 'enabled', OPENAI_API_KEY: 'mock-key-not-real',
  ANTA_TURNSTILE_SECRET: 'mock-secret-not-real', ANTA_ALLOWED_HOSTS: 'preview.example.com'
}
const url = 'https://preview.example.com/api/anta'
const makeRequest = (data = { question: 'Quels ateliers ?', language: 'fr', token: 'test-token' }, options = {}) => new Request(url, {
  method: 'POST', headers: { origin: 'https://preview.example.com', 'content-type': 'application/json' }, body: JSON.stringify(data), ...options,
})
test('disabled, cross-origin, unapproved host and oversized requests never invoke providers', async () => {
  const original = globalThis.fetch
  let calls = 0
  globalThis.fetch = async () => { calls++; throw new Error('unexpected') }
  try {
    assert.equal((await onRequest({ request: makeRequest(), env: {} })).status, 503)
    assert.equal((await onRequest({ request: makeRequest(undefined, {headers: {origin:'https://other.example.com', 'content-type':'application/json'}}), env })).status, 403)
    assert.equal((await onRequest({ request: makeRequest(), env: {...env, ANTA_ALLOWED_HOSTS: 'other.example.com'} })).status, 403)
    assert.equal((await onRequest({ request: makeRequest({question:'a'.repeat(5000),token:'token',language:'fr'}), env })).status, 400)
    assert.equal((await onRequest({ request: makeRequest({question:'a'.repeat(501),token:'token',language:'fr'}), env })).status, 400)
    assert.equal(calls, 0)
  } finally { globalThis.fetch = original }
})
test('incorrect Turnstile host or action never calls OpenAI', async () => {
  const original = globalThis.fetch
  let calls = 0
  globalThis.fetch = async (url) => {
    calls++; assert.match(url, /siteverify$/)
    return Response.json({ success: true, hostname: 'wrong.example.com', action: 'anta' })
  }
  try {
    assert.equal((await onRequest({ request: makeRequest(), env })).status, 403)
    assert.equal(calls, 1)
  } finally { globalThis.fetch = original }
})
test('verified question uses bounded Responses API and returns only answer text', async () => {
  const original = globalThis.fetch
  let calls = 0
  globalThis.fetch = async (url, init) => {
    calls++
    if (calls === 1) {
      assert.match(url, /siteverify$/)
      return Response.json({ success: true, hostname: 'preview.example.com', action: 'anta' })
    }
    assert.equal(url,'https://api.openai.com/v1/responses')
    assert.equal(init.headers.authorization, 'Bearer mock-key-not-real')
    const body = JSON.parse(init.body)
    assert.equal(body.model,'gpt-6-luna')
    assert.match(body.instructions, /^You are RAMA, the fictional AI guide/)
    assert.doesNotMatch(body.instructions, /founder.s daughter|\bAnta\b/)
    assert.equal(body.store,false)
    assert.equal(body.max_output_tokens,300)
    assert.match(body.input[0].content,/Quels ateliers/)
    return Response.json({status:'completed',output:[{type:'reasoning',summary:[]},{type:'message',content:[{type:'output_text',text:'Bonjour !'}]}]})
  }
  try {
    const response = await onRequest({ request: makeRequest(), env })
    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(),{answer:'Bonjour !'})
    assert.equal(calls,2)
  } finally { globalThis.fetch = original }
})
test('provider failure is generic and does not reveal upstream details', async () => {
  const original = globalThis.fetch
  let calls = 0
  globalThis.fetch = async () => ++calls === 1
    ? Response.json({success:true,hostname:'preview.example.com',action:'anta'})
    : Response.json({error:'private-provider-detail'}, {status:429})
  try {
    const response = await onRequest({ request: makeRequest(), env })
    assert.equal(response.status,429)
    assert.deepEqual(await response.json(),{error:'unavailable'})
  } finally { globalThis.fetch = original }
})
