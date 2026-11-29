const security={"Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","X-Frame-Options":"DENY","Permissions-Policy":"camera=(self), microphone=(), geolocation=()","Content-Security-Policy":"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; font-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"};
const json=(body,status=200)=>Response.json(body,{status,headers:security});
const deny=()=>json({error:"Owner authentication required"},401);
const ownerHost="peterindex.sayyidkhan92.workers.dev";
function decode(s){return Uint8Array.from(atob(s.replaceAll("-","+").replaceAll("_","/")),c=>c.charCodeAt(0))}
function decodeJson(s){return JSON.parse(new TextDecoder().decode(decode(s)))}
let jwksCache;
async function owner(request,env){
 try{
  if(new URL(request.url).hostname!==ownerHost||!env.ACCESS_ISSUER||!env.ACCESS_AUD)return null;
  const token=request.headers.get("Cf-Access-Jwt-Assertion");if(!token||token.length>16000)return null;
  const parts=token.split(".");if(parts.length!==3)return null;
  const header=decodeJson(parts[0]),claims=decodeJson(parts[1]),now=Date.now()/1000;
  if(header.alg!=="RS256"||typeof header.kid!=="string"||claims.iss!==env.ACCESS_ISSUER||!(Array.isArray(claims.aud)?claims.aud.includes(env.ACCESS_AUD):claims.aud===env.ACCESS_AUD)||typeof claims.exp!=="number"||claims.exp<=now||typeof claims.iat!=="number"||claims.iat>now+60||typeof claims.sub!=="string"||!claims.sub||typeof claims.email!=="string"||!claims.email)return null;
  if(claims.nbf!==undefined&&(typeof claims.nbf!=="number"||claims.nbf>now))return null;
  if(!jwksCache||jwksCache.issuer!==env.ACCESS_ISSUER||jwksCache.expires<Date.now()){
   const r=await fetch(env.ACCESS_ISSUER+"/cdn-cgi/access/certs",{cf:{cacheTtl:300}});if(!r.ok)return null;
   jwksCache={issuer:env.ACCESS_ISSUER,expires:Date.now()+300000,keys:(await r.json()).keys};
  }
  const jwk=jwksCache.keys?.find(k=>k.kid===header.kid&&k.kty==="RSA");if(!jwk)return null;
  const key=await crypto.subtle.importKey("jwk",jwk,{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["verify"]);
  const ok=await crypto.subtle.verify("RSASSA-PKCS1-v1_5",key,decode(parts[2]),new TextEncoder().encode(parts[0]+"."+parts[1]));
  return ok?claims:null;
 }catch{return null}
}
async function hash(s){return [...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)))].map(x=>x.toString(16).padStart(2,"0")).join("")}
const field=(x,max)=>typeof x==="string"?x.trim().slice(0,max):"";
async function readBody(r){const t=await r.text();if(t.length>18000)throw Error("Request too large");return JSON.parse(t||"{}")}
async function privateApi(r,env,identity,path){
 const db=env.DB;if(!db)return json({error:"Database unavailable"},503);
 if(r.method!=="GET"&&r.method!=="POST")return json({error:"Method not allowed"},405);
 if(r.method==="POST"&&r.headers.get("Origin")!==new URL(r.url).origin)return json({error:"Same-origin request required"},403);
 try{
  if(path==="workspace"&&r.method==="GET"){const [people,notes]=await db.batch([db.prepare("SELECT * FROM contacts ORDER BY created_at DESC LIMIT 1000"),db.prepare("SELECT * FROM conversations ORDER BY occurred_at DESC LIMIT 5000")]);return json({contacts:people.results,conversations:notes.results})}
  if(path==="contacts"&&r.method==="POST"){
   const d=await readBody(r);const name=field(d.name,150),role=field(d.role,150),company=field(d.company,150);if(!name||!role||!company)return json({error:"Name, role and company are required"},400);
   const id=crypto.randomUUID();const skills=field(d.skills,1000).split(",").map(x=>x.trim()).filter(Boolean).slice(0,30);
   let link=field(d.linkedinUrl,500);if(link){try{const u=new URL(link);if(u.protocol!=="https:"||!(u.hostname==="linkedin.com"||u.hostname.endsWith(".linkedin.com")))return json({error:"Use an HTTPS LinkedIn URL"},400)}catch{return json({error:"Invalid LinkedIn URL"},400)}}
   await db.prepare("INSERT INTO contacts (id,name,role,company,linkedin_url,bio,skills,created_at) VALUES (?,?,?,?,?,?,?,?)").bind(id,name,role,company,link||null,field(d.bio,2000)||null,JSON.stringify(skills),Date.now()).run();return json({id},201)
  }
  if(path==="conversations"&&r.method==="POST"){
   const d=await readBody(r);const id=field(d.contactId,80),summary=field(d.summary,4000);if(!id||!summary)return json({error:"Contact and conversation are required"},400);
   if(!await db.prepare("SELECT id FROM contacts WHERE id=?").bind(id).first())return json({error:"Contact not found"},404);
   await db.prepare("INSERT INTO conversations (id,contact_id,summary,event,follow_up,occurred_at) VALUES (?,?,?,?,?,?)").bind(crypto.randomUUID(),id,summary,field(d.event,200)||null,field(d.followUp,500)||null,Date.now()).run();return json({ok:true},201)
  }
  if(path==="mcp-key"&&r.method==="GET"){const k=await db.prepare("SELECT id FROM mcp_api_keys WHERE owner_email=? AND revoked_at IS NULL LIMIT 1").bind(identity.email).first();return json({configured:!!k})}
  if(path==="mcp-key"&&r.method==="POST"){const apiKey="pi_mcp_"+Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,"0")).join("");const now=Date.now();await db.batch([db.prepare("UPDATE mcp_api_keys SET revoked_at=? WHERE revoked_at IS NULL").bind(now),db.prepare("INSERT INTO mcp_api_keys (id,owner_email,token_hash,created_at) VALUES (?,?,?,?)").bind(crypto.randomUUID(),identity.email,await hash(apiKey),now)]);return json({apiKey},201)}
  if(path==="mcp-revoke"&&r.method==="POST"){await db.prepare("UPDATE mcp_api_keys SET revoked_at=? WHERE revoked_at IS NULL").bind(Date.now()).run();return json({ok:true})}
  return json({error:"Not found"},404)
 }catch(e){return json({error:e instanceof SyntaxError?"Invalid JSON":"Unable to complete request"},e instanceof SyntaxError?400:503)}
}
const tools=[{name:"search_people",description:"Search saved PeterIndex contacts.",inputSchema:{type:"object",properties:{query:{type:"string"}},required:["query"]},annotations:{readOnlyHint:true}},{name:"get_person_context",description:"Retrieve a saved contact and their conversation context.",inputSchema:{type:"object",properties:{name:{type:"string"}},required:["name"]},annotations:{readOnlyHint:true}}];
async function mcp(r,env){
 if(r.method!=="POST")return json({error:"Method not allowed"},405);
 if(r.headers.has("Origin")&&r.headers.get("Origin")!==new URL(r.url).origin)return json({error:"Invalid origin"},403);
 const raw=r.headers.get("Authorization")||"";if(!/^Bearer pi_mcp_[a-f0-9]{64}$/.test(raw))return deny();
 try{const db=env.DB;if(!db)return json({error:"Unavailable"},503);const k=await db.prepare("SELECT id FROM mcp_api_keys WHERE token_hash=? AND revoked_at IS NULL LIMIT 1").bind(await hash(raw.slice(7))).first();if(!k)return deny();
 await db.prepare("UPDATE mcp_api_keys SET last_used_at=? WHERE id=?").bind(Date.now(),k.id).run();
 const x=await readBody(r);const result=v=>json({jsonrpc:"2.0",id:x.id??null,result:v});const error=(code,message)=>json({jsonrpc:"2.0",id:x.id??null,error:{code,message}});const tool=v=>result({content:[{type:"text",text:JSON.stringify(v)}]});
 if(x.method==="initialize")return result({protocolVersion:"2024-11-05",capabilities:{tools:{}},serverInfo:{name:"peterindex",version:"0.1.0"}});
 if(x.method==="notifications/initialized")return new Response(null,{status:202,headers:security});
 if(x.method==="tools/list")return result({tools});
 if(x.method==="ping")return result({});
 if(x.method==="tools/call"){
  const args=x.params?.arguments||{};
  if(x.params?.name==="search_people"){const q=field(args.query,200);if(!q)return error(-32602,"Query required");const term="%"+q+"%";const p=await db.prepare("SELECT id,name,role,company,skills,interests,needs FROM contacts WHERE name LIKE ? OR role LIKE ? OR company LIKE ? LIMIT 10").bind(term,term,term).all();return tool({people:p.results})}
  if(x.params?.name==="get_person_context"){const q=field(args.name,150);if(!q)return error(-32602,"Name required");const p=await db.prepare("SELECT * FROM contacts WHERE lower(name)=lower(?) LIMIT 1").bind(q).first();if(!p)return tool({person:null});const notes=await db.prepare("SELECT summary,event,follow_up,occurred_at FROM conversations WHERE contact_id=? ORDER BY occurred_at DESC LIMIT 20").bind(p.id).all();return tool({person:p,notes:notes.results})}
 }return error(-32601,"Method not found");
 }catch{return json({error:"MCP request failed"},400)}
}
const pages=new Set(["/","/app","/stack","/private"]);
export default {async fetch(r,env){
 const url=new URL(r.url);const path=url.pathname.replace(/\/$/,"")||"/";
 if(path==="/api/health")return r.method==="GET"?json({ok:true,mode:"public-demo-and-private-workspace",privateStorage:"owner-auth-required"}):json({error:"Method not allowed"},405);
 if(path==="/api/mcp")return mcp(r,env);
 if(path.startsWith("/private/api/")||path==="/private"){const identity=await owner(r,env);if(!identity)return deny();if(path.startsWith("/private/api/"))return privateApi(r,env,identity,path.slice(13))}
 if(path.startsWith("/api/")||path.startsWith("/private/")||["/signin-with-chatgpt","/signout-with-chatgpt","/callback"].includes(path))return json({error:"Not available on this deployment"},404);
 if(r.method!=="GET"&&r.method!=="HEAD")return json({error:"Method not allowed"},405);
 if(pages.has(path)){const asset=await env.ASSETS.fetch(new Request(new URL("/index.html",r.url),{method:r.method}));const headers=new Headers(asset.headers);for(const [k,v] of Object.entries(security))headers.set(k,v);return new Response(asset.body,{status:asset.status,headers})}
 return env.ASSETS.fetch(new Request(r.url,{method:r.method}));
}};
