import {onRequest} from './functions/api/contact.js'
import assert from 'node:assert/strict'
const host='https://gapinter.org',env={RESEND_API_KEY:'placeholder',CONTACT_FROM:'web@gapinter.org'}
const data={id:crypto.randomUUID(),subject:'Sénégal Propre',name:'Demo',email:'demo+test@example.org',organization:'',topic:'Partenariat',message:'Test à Thiès'}
let sent=[]
globalThis.fetch=async (url,options)=>{sent.push(options);return Response.json({id:'mock'})}
async function run(overrides={},origin=host,config=env){
 const body=JSON.stringify({...data,...overrides})
 return (await onRequest({env:config,request:new Request(host+'/api/contact',{method:'POST',body,headers:{origin,'content-type':'application/json','content-length':String(Buffer.byteLength(body))}})})).status
}
assert.equal(await run({},host,{}),503)
assert.equal(await run({},'https://example.org'),403)
for(const d of [{email:'bad'},{email:'x@a.org\nbcc:x@y.com'},{message:' '},{website:'spam'},{message:'x'.repeat(1201)}])assert.equal(await run(d),400)
assert.equal(sent.length,0)
assert.equal(await run({to:'other@example.org'}),202)
const m=JSON.parse(sent[0].body)
assert.deepEqual(m.to,['contact@gapinter.org'])
assert.equal(m.reply_to,data.email)
assert.ok(m.from.includes(env.CONTACT_FROM))
assert.ok(m.text.includes(data.message))
globalThis.fetch=async()=>new Response('no',{status:429})
assert.equal(await run(),502)
globalThis.fetch=async()=>{throw Error()}
assert.equal(await run(),502)
console.log('mock delivery checks passed')
