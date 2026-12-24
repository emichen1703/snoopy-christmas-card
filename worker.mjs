export default { async fetch(req,env){
const u=new URL(req.url),p=u.pathname
const origin=req.headers.get('Origin')
const github='https://emichen1703.github.io'
const cors={'Access-Control-Allow-Origin':github,'Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type','Cache-Control':'no-store'}
const error=status=>new Response(null,{status,headers:cors})
if(req.method==='OPTIONS'&&origin===github&&p==='/cards')return error(204)
if(req.method==='GET'&&p==='/')return new Response(html,{headers:{'Content-Type':'text/html;charset=utf-8','Referrer-Policy':'no-referrer','Cache-Control':'no-cache'}})
if(req.method==='POST'&&p==='/cards'){
 if(![github,u.origin].includes(origin)||!req.headers.get('Content-Type')?.startsWith('application/json'))return error(403)
 if(Number(req.headers.get('Content-Length'))>8000000)return error(413)
 const raw=await req.text()
 if(raw.length>8000000)return error(413)
 let d
 try{d=JSON.parse(raw)}catch{return error(400)}
 if(!d||typeof d.name!=='string'||typeof d.msg!=='string'||![0,1,2,3].includes(d.theme)||!Array.isArray(d.items)||d.items.length>350||!d.items.every(o=>o&&typeof o.n==='string'&&[o.x,o.y,o.w,o.r].every(Number.isFinite)))return error(422)
 const id=crypto.randomUUID().replaceAll('-','')
 await env.BUCKET.put('cards/'+id,raw)
 return new Response(id,{headers:cors})
}
if(req.method==='GET'&&/^\/cards\/[a-f0-9]{32}$/.test(p)){
 const card=await env.BUCKET.get(p.slice(1))
 if(card)return new Response(card.body,{headers:{...cors,'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}})
}
return error(404)
}}
