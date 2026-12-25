const LISTINGS=[
{id:"RE-001",type:"Real Estate",title:"House in Vientiane",price:"$85,000"},
{id:"RE-002",type:"Real Estate",title:"Land near Mekong",price:"$45,000"},
{id:"RE-003",type:"Real Estate",title:"Condo in Vientiane Center",price:"$62,000"},
{id:"CAR-001",type:"Car Rental",title:"Toyota Hilux 4x4",price:"$55/day"},
{id:"CAR-002",type:"Car Rental",title:"Hyundai Van 12 Seats",price:"$70/day"},
{id:"CAR-003",type:"Car Rental",title:"Sedan City Car",price:"$35/day"}];
const PACKS=[
{name:"Starter",credits:100,price:"$9"},
{name:"Growth",credits:500,price:"$39"},
{name:"Pro",credits:2000,price:"$129"}];
function page(body){return new Response("<!doctype html><html><head><meta name=viewport content='width=device-width,initial-scale=1'><title>AlexHacksingApp</title><style>body{font-family:Arial;background:#0b1220;color:#fff;margin:0;padding:20px}input,select,button{width:100%;padding:14px;margin:8px 0;border-radius:10px;border:0;font-size:16px}button{background:#2563eb;color:#fff}.card{background:#162033;padding:16px;border-radius:14px;margin:12px 0}pre{white-space:pre-wrap;word-break:break-word;background:#111827;padding:12px;border-radius:10px}</style></head><body>"+body+"</body></html>",{headers:{"content-type":"text/html;charset=UTF-8"}});}
function home(){
let listings=LISTINGS.map(x=>"<div class=card data-type='"+x.type+"'><b>"+x.id+" - "+x.title+"</b><p>"+x.type+" | "+x.price+"</p><button onclick=\"pick('"+x.id+" "+x.title+"')\">Inquiry</button></div>").join("");
let packs=PACKS.map(x=>"<div class=card><b>"+x.name+"</b><p>"+x.credits+" Credits | "+x.price+"</p><button onclick=\"pick('AI Content Credits "+x.name+" "+x.price+"')\">Join Beta</button></div>").join("");
return page("<h1>AlexHacksingApp</h1><p>ASEAN Platform MVP</p><h2>Listings</h2><button onclick=\"filterType('All')\">All</button><button onclick=\"filterType('Real Estate')\">Real Estate</button><button onclick=\"filterType('Car Rental')\">Car Rental</button>"+listings+"<h2>AI Content Credits</h2>"+packs+"<h2>Loan Lead / Inquiry</h2><form id=f><input name=name placeholder='Name' required><input name=phone placeholder='Phone' required><input name=country placeholder='Country'><input name=amount placeholder='Amount / Need'><input name=note placeholder='Note'><button>Submit</button></form><pre id=out></pre><script>function pick(v){document.querySelector('[name=note]').value=v;window.scrollTo(0,document.body.scrollHeight)}function filterType(t){document.querySelectorAll('[data-type]').forEach(e=>{e.style.display=(t=='All'||e.dataset.type==t)?'block':'none'})}document.getElementById('f').onsubmit=async e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target));let r=await fetch('/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(d)});document.getElementById('out').textContent=await r.text()};</script>");
}
function admin(){
return page("<h1>Admin Leads</h1><input id=key type=password placeholder='ADMIN_KEY'><button id=btn>Load Leads</button><div id=out>Ready</div><script>document.getElementById('btn').onclick=async()=>{let out=document.getElementById('out');out.innerHTML='Loading...';try{let k=document.getElementById('key').value.trim();let r=await fetch('/api/leads',{headers:{'x-admin-key':k}});let d=await r.json();if(!d.ok){out.innerHTML='Status '+r.status+': '+d.error;return;}out.innerHTML='<h2>Total: '+d.total+'</h2>'+d.leads.slice().reverse().map(x=>{let v=x.value||{};return '<div class=card><b>'+x.id+'</b><p>Name: '+(v.name||'-')+'</p><p>Phone: '+(v.phone||'-')+'</p><p>Country: '+(v.country||'-')+'</p><p>Amount: '+(v.amount||'-')+'</p><p>Need: '+(v.purpose||v.note||'-')+'</p><p>Status: <b>'+(v.status||'New')+'</b></p><p>'+(v.createdAt||v.created_at||'')+'</p><button onclick="setStatus(\''+x.id+'\',\'Contacted\')">Contacted</button><button onclick="setStatus(\''+x.id+'\',\'Done\')">Done</button><button onclick="delLead(\''+x.id+'\')">Delete</button></div>';}).join('');}catch(e){out.innerHTML='Error: '+e.message;}};window.setStatus=async(id,st)=>{let k=document.getElementById('key').value.trim();await fetch('/api/leads/status',{method:'POST',headers:{'content-type':'application/json','x-admin-key':k},body:JSON.stringify({id,status:st})});document.getElementById('btn').click();};window.delLead=async(id)=>{if(!confirm('Delete '+id+'?'))return;let k=document.getElementById('key').value.trim();await fetch('/api/leads/delete',{method:'POST',headers:{'content-type':'application/json','x-admin-key':k},body:JSON.stringify({id})});document.getElementById('btn').click();};</script>");
}
export default{async fetch(req,env){
const url=new URL(req.url);
if(url.pathname==="/health")return Response.json({ok:true,kv:!!env.LEADS,admin:!!env.ADMIN_KEY,time:new Date().toISOString()});
if(url.pathname==="/admin")return admin();
if(url.pathname==="/api/leads"){
const k=(req.headers.get("x-admin-key")||"").trim();
if(!env.ADMIN_KEY)return Response.json({ok:false,error:"ADMIN_KEY not set"},{status:500});
if(k!==String(env.ADMIN_KEY).trim())return Response.json({ok:false,error:"Access denied"},{status:401});
let list=await env.LEADS.list({prefix:"LEAD-"});
let leads=[];
for(let key of list.keys){let v=await env.LEADS.get(key.name);leads.push({id:key.name,value:v?JSON.parse(v):null});}
return Response.json({ok:true,total:leads.length,leads});
}
if(url.pathname==="/api/leads/status"&&req.method==="POST"){
const k=(req.headers.get("x-admin-key")||"").trim();
if(!env.ADMIN_KEY||k!==String(env.ADMIN_KEY).trim())return Response.json({ok:false,error:"Access denied"},{status:401});
let d=await req.json();let v=await env.LEADS.get(d.id);
if(!v)return Response.json({ok:false,error:"Not found"},{status:404});
let obj=JSON.parse(v);obj.status=d.status;obj.updated_at=new Date().toISOString();
await env.LEADS.put(d.id,JSON.stringify(obj));
return Response.json({ok:true,id:d.id,status:d.status});
}
if(url.pathname==="/api/leads/delete"&&req.method==="POST"){
const k=(req.headers.get("x-admin-key")||"").trim();
if(!env.ADMIN_KEY||k!==String(env.ADMIN_KEY).trim())return Response.json({ok:false,error:"Access denied"},{status:401});
let d=await req.json();await env.LEADS.delete(d.id);
return Response.json({ok:true,deleted:d.id});
}
if(url.pathname==="/api/lead"&&req.method==="POST"){
let d=await req.json();let id="LEAD-"+Date.now();
await env.LEADS.put(id,JSON.stringify({...d,created_at:new Date().toISOString()}));
return Response.json({ok:true,id});
}
return home();
}};
