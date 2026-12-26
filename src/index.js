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
function page(body){return new Response("<!doctype html><html><head><meta name=viewport content='width=device-width,initial-scale=1'><title>AlexHacksingApp</title><style>*{box-sizing:border-box}body{overflow-x:hidden;font-family:Arial;background:#0b1220;color:#fff;margin:0;padding:20px}input,select,button{width:100%;padding:14px;margin:8px 0;border-radius:10px;border:0;font-size:16px}button{background:#2563eb;color:#fff}.card{background:#162033;padding:16px;border-radius:14px;margin:12px 0}pre{white-space:pre-wrap;word-break:break-word;background:#111827;padding:12px;border-radius:10px}</style></head><body>"+body+"</body></html>",{headers:{"content-type":"text/html;charset=UTF-8"}});}
async function home(env){
let extra=[];try{let l=await env.LEADS.list({prefix:"LISTING-"});for(let k of l.keys){let v=await env.LEADS.get(k.name);if(v)extra.push(JSON.parse(v));}}catch(e){} let all=extra; let listings=all.map(x=>"<div class=card data-type='"+x.type+"'>"+(x.image?"<img src='"+x.image+"' style='width:100%;border-radius:10px;margin-bottom:10px'>":"")+"<b>"+x.id+" - "+x.title+"</b><p>"+x.type+" | "+x.price+"</p><button onclick=\"pick('"+x.id+" "+x.title+"')\">Inquiry</button>"+(x.phone?"<a href='https://wa.me/"+String(x.phone).replace(/[^0-9]/g,'')+"?text="+encodeURIComponent('ສະບາຍດີ, ຂ້ອຍສົນໃຈ '+x.id+' '+x.title)+"' target=_blank><button style=background:#25D366>WhatsApp</button></a>":"")+"</div>").join("");
let packs=PACKS.map(x=>"<div class=card><b>"+x.name+"</b><p>"+x.credits+" Credits | "+x.price+"</p><button onclick=\"pick('AI Content Credits "+x.name+" "+x.price+"')\">Join Beta</button></div>").join("");
return page("<h1>AlexHacksingApp</h1><p>ASEAN Platform MVP</p><h2>Listings</h2><button onclick=\"filterType('All')\">All</button><button onclick=\"filterType('Real Estate')\">Real Estate</button><button onclick=\"filterType('Car Rental')\">Car Rental</button>"+listings+"<h2>AI Content Credits</h2>"+packs+"<h2>Loan Lead / Inquiry</h2><form id=f><input name=name placeholder='Name' required><input name=phone placeholder='Phone' required><input name=country placeholder='Country'><input name=amount placeholder='Amount / Need'><input name=note placeholder='Note'><button>Submit</button></form><pre id=out></pre><script>function pick(v){document.querySelector('[name=note]').value=v;window.scrollTo(0,document.body.scrollHeight)}function filterType(t){document.querySelectorAll('[data-type]').forEach(e=>{e.style.display=(t=='All'||e.dataset.type==t)?'block':'none'})}document.getElementById('f').onsubmit=async e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target));let r=await fetch('/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(d)});document.getElementById('out').textContent=await r.text()};</script>");
}
function admin(){
return page("<h1>Admin Leads</h1><input id=key type=password placeholder=ADMIN_KEY><button id=btn>Load Leads</button><h2>Add Listing</h2><input id=lt placeholder='Title e.g. House in Luang Prabang'><select id=ltype><option>Real Estate</option><option>Car Rental</option></select><input id=lprice placeholder='Price e.g. $50000 or $40/day'><input id=lphone placeholder='Phone e.g. 85620xxxxxxxx'><input id=limage placeholder='Image URL https://...'><button id=add>Add Listing</button><pre id=addout></pre><h2>My Listings</h2><button id=loadlist>Load Listings</button><div id=listout></div><div id=out>Ready</div><script>"
+"let K='';"
+"async function load(){let out=document.getElementById('out');out.textContent='Loading...';K=document.getElementById('key').value.trim();let r=await fetch('/api/leads',{headers:{'x-admin-key':K}});let j=await r.json();if(!j.ok){out.textContent='Status '+r.status+' '+j.error;return;}"
+"let h='<h2>Leads Total: '+j.total+'</h2>';"
+"j.leads.forEach(function(L){let v=L.value||{};h+='<div class=card><b>'+L.id+'</b><p>Name: '+(v.name||'')+'</p><p>Phone: '+(v.phone||'')+'</p><p>Country: '+(v.country||'')+'</p><p>Amount: '+(v.amount||'')+'</p><p>Note: '+(v.note||'')+'</p><p>Status: '+(v.status||'New')+'</p><button data-id='+L.id+' data-s=Contacted>Contacted</button><button data-id='+L.id+' data-s=Done>Done</button><button data-id='+L.id+' data-s=Delete>Delete</button></div>';});"
+"out.innerHTML=h;"
+"out.querySelectorAll('button[data-s]').forEach(function(b){b.onclick=async function(){let r2=await fetch('/api/status',{method:'POST',headers:{'content-type':'application/json','x-admin-key':K},body:JSON.stringify({id:b.dataset.id,status:b.dataset.s})});let j2=await r2.json();if(j2.ok){load();}else{alert(j2.error);}};});"
+"}"
+"let EDIT='';async function loadList(){K=document.getElementById('key').value.trim();let o=document.getElementById('listout');o.textContent='Loading...';let r=await fetch('/api/listings',{headers:{'x-admin-key':K}});let j=await r.json();if(!j.ok){o.textContent='Status '+r.status+' '+j.error;return;}let h='<h3>Listings Total: '+j.total+'</h3>';j.listings.forEach(function(x,i){h+='<div class=card><b>'+x.id+'</b><p>'+x.title+'</p><p>'+x.type+' | '+x.price+'</p><p>Phone: '+(x.phone||'-')+'</p><button data-edit='+i+'>Edit</button><button data-del='+x.id+'>Delete Listing</button></div>';});o.innerHTML=h;o.querySelectorAll('button[data-edit]').forEach(function(b){b.onclick=function(){let x=j.listings[Number(b.dataset.edit)];EDIT=x.id;document.getElementById('lt').value=x.title;document.getElementById('ltype').value=x.type;document.getElementById('lprice').value=x.price;document.getElementById('lphone').value=x.phone||'';document.getElementById('limage').value=x.image||'';document.getElementById('add').textContent='Save Edit '+x.id;window.scrollTo(0,0);};});o.querySelectorAll('button[data-del]').forEach(function(b){b.onclick=async function(){if(!confirm('Delete '+b.dataset.del+' ?'))return;let r2=await fetch('/api/listing-delete',{method:'POST',headers:{'content-type':'application/json','x-admin-key':K},body:JSON.stringify({id:b.dataset.del})});let j2=await r2.json();if(j2.ok){loadList();}else{alert(j2.error);}};});}document.getElementById('loadlist').onclick=loadList;document.getElementById('btn').onclick=load;document.getElementById('add').onclick=async function(){let o=document.getElementById('addout');o.textContent='Saving...';K=document.getElementById('key').value.trim();let d={id:EDIT,title:document.getElementById('lt').value,type:document.getElementById('ltype').value,price:document.getElementById('lprice').value,phone:document.getElementById('lphone').value,image:document.getElementById('limage').value};let r=await fetch(EDIT?'/api/listing-edit':'/api/listing',{method:'POST',headers:{'content-type':'application/json','x-admin-key':K},body:JSON.stringify(d)});o.textContent='Status '+r.status+' '+(await r.text());EDIT='';document.getElementById('add').textContent='Add Listing';document.getElementById('lt').value='';document.getElementById('lprice').value='';document.getElementById('lphone').value='';document.getElementById('limage').value='';loadList();};"
+"</script>");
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
if(url.pathname==="/api/listing"&&req.method==="POST"){
const k=(req.headers.get("x-admin-key")||"").trim();
if(!env.ADMIN_KEY||k!==String(env.ADMIN_KEY).trim())return Response.json({ok:false,error:"Access denied"},{status:401});
let d=await req.json();if(!d.title||!d.price)return Response.json({ok:false,error:"Title and price required"},{status:400});
let id="LISTING-"+Date.now();
await env.LEADS.put(id,JSON.stringify({id:id,type:d.type||"Real Estate",title:d.title,price:d.price,phone:d.phone||'',image:d.image||'',created_at:new Date().toISOString()}));
return Response.json({ok:true,id:id});
}
if(url.pathname==="/api/listings"){
const k=(req.headers.get("x-admin-key")||"").trim();
if(!env.ADMIN_KEY||k!==String(env.ADMIN_KEY).trim())return Response.json({ok:false,error:"Access denied"},{status:401});
let list=await env.LEADS.list({prefix:"LISTING-"});let listings=[];
for(let key of list.keys){let v=await env.LEADS.get(key.name);if(v)listings.push(JSON.parse(v));}
return Response.json({ok:true,total:listings.length,listings});
}
if(url.pathname==="/api/listing-edit"&&req.method==="POST"){
const k=(req.headers.get("x-admin-key")||"").trim();
if(!env.ADMIN_KEY||k!==String(env.ADMIN_KEY).trim())return Response.json({ok:false,error:"Access denied"},{status:401});
let d=await req.json();if(!d.id||!d.title||!d.price)return Response.json({ok:false,error:"id title price required"},{status:400});
let v=await env.LEADS.get(d.id);if(!v)return Response.json({ok:false,error:"Not found"},{status:404});
let obj=JSON.parse(v);obj.title=d.title;obj.type=d.type||obj.type;obj.price=d.price;obj.phone=d.phone||obj.phone||'';obj.image=d.image||obj.image||'';obj.updated_at=new Date().toISOString();
await env.LEADS.put(d.id,JSON.stringify(obj));return Response.json({ok:true,id:d.id});
}
if(url.pathname==="/api/listing-delete"&&req.method==="POST"){
const k=(req.headers.get("x-admin-key")||"").trim();
if(!env.ADMIN_KEY||k!==String(env.ADMIN_KEY).trim())return Response.json({ok:false,error:"Access denied"},{status:401});
let d=await req.json();if(!d.id||!String(d.id).startsWith("LISTING-"))return Response.json({ok:false,error:"Listing id required"},{status:400});
await env.LEADS.delete(d.id);return Response.json({ok:true,id:d.id});
}
if(url.pathname==="/api/status"&&req.method==="POST"){
const k=(req.headers.get("x-admin-key")||"").trim();
if(!env.ADMIN_KEY||k!==String(env.ADMIN_KEY).trim())return Response.json({ok:false,error:"Access denied"},{status:401});
let d=await req.json();
if(d.status==="Delete"){await env.LEADS.delete(d.id);return Response.json({ok:true});}
let v=await env.LEADS.get(d.id);if(!v)return Response.json({ok:false,error:"Not found"},{status:404});
let obj=JSON.parse(v);obj.status=d.status;obj.updated_at=new Date().toISOString();
await env.LEADS.put(d.id,JSON.stringify(obj));return Response.json({ok:true});
}
if(url.pathname==="/api/lead"&&req.method==="POST"){
let d=await req.json();let id="LEAD-"+Date.now();
await env.LEADS.put(id,JSON.stringify({...d,created_at:new Date().toISOString()}));
return Response.json({ok:true,id});
}
return home(env);
}};
