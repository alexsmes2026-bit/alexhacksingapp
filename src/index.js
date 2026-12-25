const listings=[
{id:"RE-001",type:"Real Estate",title:"House for Rent - Vientiane",price:"$450 / month",city:"Vientiane, Laos",desc:"3 bed, 2 bath, near main road"},
{id:"RE-002",type:"Real Estate",title:"Land for Sale - Vientiane",price:"$25,000",city:"Vientiane, Laos",desc:"400 sqm, title deed ready"},
{id:"RE-003",type:"Real Estate",title:"Condo for Rent - Bangkok",price:"15,000 THB / month",city:"Bangkok, Thailand",desc:"1 bed, near BTS"},
{id:"CAR-001",type:"Car Rental",title:"Toyota Hilux Pickup",price:"$55 / day",city:"Vientiane, Laos",desc:"4WD, driver optional"},
{id:"CAR-002",type:"Car Rental",title:"Hyundai Van 12 Seats",price:"$80 / day",city:"Vientiane, Laos",desc:"Airport and tour service"},
{id:"CAR-003",type:"Car Rental",title:"Toyota Corolla",price:"1,200 THB / day",city:"Bangkok, Thailand",desc:"Automatic, insurance included"}];
const cards=listings.map(x=>`<div class="card" data-type="${x.type}"><small>${x.id} - ${x.type}</small><h2>${x.title}</h2><p>${x.city}</p><p>${x.desc}</p><h3>${x.price}</h3><button onclick="pick('${x.id} ${x.title}')">Inquiry</button></div>`).join("");
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AlexHacksingApp</title><style>body{font-family:system-ui;margin:0;background:#0b1220;color:#fff}main{max-width:860px;margin:auto;padding:24px 16px}h1{font-size:clamp(30px,7vw,52px)}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin:16px 0}.card,form{background:#16213a;padding:18px;border-radius:16px}form{display:grid;gap:10px}input,select,textarea,button{width:100%;padding:13px;border-radius:10px;border:1px solid #33415f;font-size:16px;box-sizing:border-box}button{background:#2563eb;color:#fff;border:0;font-weight:700;cursor:pointer}.tabs{display:flex;gap:8px;flex-wrap:wrap}.tabs button{width:auto}#msg{color:#7ee2a8}p,small{color:#b9c4dd}</style></head><body><main>
<p>ASEAN AI OS Kernel</p><h1>AlexHacksingApp</h1><p>Real Estate, Car Rental, Loan Lead, AI Content Credits for MSME / SME in ASEAN</p>
<h2>Listings</h2><div class="tabs"><button onclick="flt('All')">All</button><button onclick="flt('Real Estate')">Real Estate</button><button onclick="flt('Car Rental')">Car Rental</button></div>
<div class="grid">${cards}</div>
<h2>AI Content Credits</h2><div class="grid">
<div class="card"><small>STARTER</small><h2>100 Credits</h2><p>For small shops, captions and posts</p><h3>$9</h3><button onclick="pick('AI Credits Starter 100 - $9')">Join Beta</button></div>
<div class="card"><small>GROWTH</small><h2>500 Credits</h2><p>For SME marketing teams</p><h3>$39</h3><button onclick="pick('AI Credits Growth 500 - $39')">Join Beta</button></div>
<div class="card"><small>PRO</small><h2>2,000 Credits</h2><p>For agencies and multi-branch</p><h3>$129</h3><button onclick="pick('AI Credits Pro 2000 - $129')">Join Beta</button></div></div>
<h2>Loan Lead / Inquiry / Beta Form</h2>
<form id="f"><input name="name" placeholder="Full name" required><input name="phone" placeholder="Phone / WhatsApp" required>
<select name="country"><option>Laos</option><option>Thailand</option><option>Vietnam</option><option>Singapore</option></select>
<input name="amount" type="number" placeholder="Amount needed (loan only)">
<textarea name="purpose" id="purpose" placeholder="Purpose or listing inquiry"></textarea>
<button>Submit</button><div id="msg"></div></form>
<p>Status: Production Worker Online</p></main>
<script>
function flt(t){document.querySelectorAll('.card').forEach(c=>c.style.display=(t=='All'||c.dataset.type==t)?'':'none')}
function pick(x){purpose.value='Inquiry: '+x;document.getElementById('f').scrollIntoView({behavior:'smooth'})}
f.onsubmit=async e=>{e.preventDefault();msg.textContent='Sending...';const b=Object.fromEntries(new FormData(f));if(!b.amount)b.amount='0';
const r=await fetch('/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)});
const d=await r.json();msg.textContent=d.ok?'Success, Ref: '+d.id:'Failed';if(d.ok)f.reset()};
</script></body></html>`;

const adminHtml=`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Admin Leads</title><style>body{font-family:system-ui;margin:0;background:#0b1220;color:#fff}main{max-width:900px;margin:auto;padding:20px}input,button{width:100%;padding:13px;margin:6px 0;border-radius:10px;font-size:16px;box-sizing:border-box}button{background:#2563eb;color:#fff;border:0;font-weight:700}.lead{background:#16213a;padding:14px;border-radius:14px;margin:10px 0;white-space:pre-wrap;word-break:break-word}#msg{color:#fbbf24}</style></head><body><main><h1>Admin Leads</h1><input id="k" type="password" placeholder="Admin key"><button onclick="load()">Load Leads</button><p id="msg"></p><div id="out"></div></main><script>
async function load(){msg.textContent='Loading...';out.innerHTML='';const r=await fetch('/api/admin/leads',{headers:{'x-admin-key':k.value}});const d=await r.json().catch(()=>({}));if(!d.ok){msg.textContent='Access denied or ADMIN_KEY not set';return}msg.textContent='Total: '+d.leads.length;d.leads.forEach(x=>{const div=document.createElement('div');div.className='lead';div.textContent=[x.id,x.createdAt,'Name: '+(x.name||''),'Phone: '+(x.phone||''),'Country: '+(x.country||''),'Amount: '+(x.amount||''),'Purpose: '+(x.purpose||'')].join('\n');out.appendChild(div)})}
</script></body></html>`;
export default{async fetch(req,env){const u=new URL(req.url);
if(u.pathname==='/admin')return new Response(adminHtml,{headers:{'content-type':'text/html;charset=UTF-8','cache-control':'no-store'}});
if(u.pathname==='/api/admin/leads'){if(!env.ADMIN_KEY||req.headers.get('x-admin-key')!==env.ADMIN_KEY)return Response.json({ok:false},{status:401});
const list=await env.LEADS.list({prefix:'LEAD-',limit:100});const leads=[];
for(const key of list.keys){const v=await env.LEADS.get(key.name);if(v)try{leads.push(JSON.parse(v))}catch{}}
leads.sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));return Response.json({ok:true,leads});}
if(u.pathname==='/api/listings')return Response.json({ok:true,listings});
if(u.pathname==='/api/lead'&&req.method==='POST'){const b=await req.json().catch(()=>({}));
if(!b.name||!b.phone)return Response.json({ok:false},{status:400});
const id='LEAD-'+Date.now();
await env.LEADS.put(id,JSON.stringify({...b,id,createdAt:new Date().toISOString()}));
return Response.json({ok:true,id});}
if(u.pathname==='/health')return Response.json({ok:true,kv:!!env.LEADS,listings:listings.length,time:new Date().toISOString()});
return new Response(html,{headers:{'content-type':'text/html;charset=UTF-8'}});}};
