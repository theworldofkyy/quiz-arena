const enc=new TextEncoder();
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,"0")).join("");
const random=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
async function digest(s){return hex(await crypto.subtle.digest("SHA-256",enc.encode(s)));}
async function passwordHash(p,s){const k=await crypto.subtle.importKey("raw",enc.encode(p),"PBKDF2",false,["deriveBits"]);return hex(await crypto.subtle.deriveBits({name:"PBKDF2",salt:enc.encode(s),iterations:600000,hash:"SHA-256"},k,256));}
const reply=(data,status=200,headers={})=>Response.json(data,{status,headers:{"Cache-Control":"no-store",...headers}});
const valid=u=>typeof u==="string"&&/^[a-zA-Z0-9_]{3,20}$/.test(u);
export class ArenaAccount {
 constructor(ctx){this.ctx=ctx;}
 async fetch(req){
 const action=new URL(req.url).pathname.slice(1), b=await req.json().catch(()=>({}));
 return this.ctx.blockConcurrencyWhile(async()=>{
 const st=this.ctx.storage;let a=await st.get("account");
 if(action==="register"||action==="login"){
 const now=Date.now(), rate=await st.get("rate")||{until:0,count:0};if(rate.until<now){rate.until=now+600000;rate.count=0;}if(rate.count>=8)return reply({error:"Too many attempts. Try again later."},429);rate.count++;await st.put("rate",rate);
 if(!valid(b.username)||typeof b.password!=="string"||b.password.length<12||b.password.length>128)return reply({error:"Use a 3–20 character username and 12–128 character password."},400);
 if(action==="register"){if(a)return reply({error:"Username unavailable."},409);const salt=random();a={username:b.username,salt,hash:await passwordHash(b.password,salt),createdAt:now};}
 else {const hash=await passwordHash(b.password,a?.salt||"invalid-account");if(!a||hash!==a.hash)return reply({error:"Invalid username or password."},401);}
 const token=random();a.session=await digest(token);a.expires=now+604800000;await st.put("account",a);await st.delete("rate");return reply({username:a.username,token});
 }
 if(!a||typeof b.token!=="string"||a.expires<Date.now()||await digest(b.token)!==a.session)return reply({error:"Please log in."},401);
 if(action==="logout"){delete a.session;delete a.expires;await st.put("account",a);return reply({ok:true});}
 if(action==="me")return reply({username:a.username,createdAt:a.createdAt});
 return reply({error:"Not found"},404);
 });
 }
}
export async function accountApi(req,env){
 const action=new URL(req.url).pathname.split("/").pop();if(!["register","login","me","logout"].includes(action))return reply({error:"Not found"},404);
 if(req.method!=="POST")return reply({error:"Method not allowed"},405);
 if(req.headers.get("Origin")!==new URL(req.url).origin)return reply({error:"Invalid origin"},403);
 if(!req.headers.get("Content-Type")?.startsWith("application/json"))return reply({error:"JSON required"},415);
 if(Number(req.headers.get("Content-Length")||0)>4096)return reply({error:"Request too large"},413);
 const raw=await req.text();if(raw.length>4096)return reply({error:"Request too large"},413);let b;try{b=JSON.parse(raw)}catch{return reply({error:"Invalid request"},400)}if(!b||typeof b!=="object")return reply({error:"Invalid request"},400);
 if(action==="me"||action==="logout"){const cookie=req.headers.get("Cookie")?.match(/(?:^|;\s*)__Host-arena=([a-zA-Z0-9_]+)\.([a-f0-9]{64})(?:;|$)/);if(!cookie)return reply({error:"Please log in."},401);b={username:cookie[1],token:cookie[2]};}
 if(!valid(b.username))return reply({error:"Invalid username."},400);
 const id=env.ACCOUNTS.idFromName(b.username.toLowerCase());const res=await env.ACCOUNTS.get(id).fetch("https://account/"+action,{method:"POST",body:JSON.stringify(b)});const data=await res.json();if(!res.ok)return reply(data,res.status);
 if(data.token){const token=data.token;delete data.token;return reply(data,200,{"Set-Cookie":"__Host-arena="+b.username.toLowerCase()+"."+token+"; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=604800"});}
 return reply(data,200,action==="logout"?{"Set-Cookie":"__Host-arena=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0"}:{});
}
