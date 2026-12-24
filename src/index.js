const html = `<!doctype html>
<html lang="lo"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>AlexHacksingApp - 【entity-ASEAN¦canonical_name=ASEAN】 AI OS</title>
<style>
*{box-sizing:border-box}body{font-family:system-ui;margin:0;background:#0b1220;color:#fff}
main{max-width:860px;margin:auto;padding:24px 16px 48px}
h1{font-size:clamp(30px,7vw,52px);margin:8px 0}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin:20px 0}
.card{background:#16213a;padding:18px;border-radius:16px}
.card h2{margin:0 0 8px;font-size:20px}.card p{color:#b9c4dd;margin:0}
form{background:#16213a;padding:18px;border-radius:16px;display:grid;gap:10px}
input,select,textarea,button{width:100%;padding:13px;border-radius:10px;border:1px solid #33415f;font-size:16px}
button{background:#2563eb;color:#fff;border:0;font-weight:700}
#msg{color:#7ee2a8;min-height:24px}
</style></head><body><main>
<p>【entity-ASEAN¦canonical_name=ASEAN】 AI OS Kernel</p><h1>AlexHacksingApp</h1>
<p>Real Estate, Car Rental, Loan Lead ແລະ AI Content Credits ສຳລັບ MSME / SME ໃນ 【entity-ASEAN¦canonical_name=ASEAN】</p>
<div class="grid">
<div class="card"><h2>AI Content Credits</h2><p>ສ້າງເນື້ອຫາການຕະຫຼາດດ້ວຍ AI</p></div>
<div class="card"><h2>Real Estate</h2><p>ຊື້, ຂາຍ, ເຊົ່າ ອະສັງຫາລິມະສັບ</p></div>
<div class="card"><h2>Car Rental</h2><p>ເຊົ່າລົດລາຍວັນ ແລະ ລາຍເດືອນ</p></div>
<div class="card"><h2>Loan Lead</h2><p>ສົ່ງຄຳຂໍສິນເຊື່ອໃຫ້ສະຖາບັນການເງິນ</p></div>
</div>
<h2>ສົ່ງຄຳຂໍ Loan Lead</h2>
<form id="f">
<input name="name" placeholder="ຊື່ ແລະ ນາມສະກຸນ" required>
<input name="phone" placeholder="ເບີໂທ / 【entity-WhatsApp¦canonical_name=WhatsApp】" required>
<select name="country"><option>Laos</option><option>Thailand</option><option>Vietnam</option><option>Singapore</option></select>
<input name="amount" type="number" placeholder="ຈຳນວນເງິນທີ່ຕ້ອງການ" required>
<textarea name="purpose" placeholder="ຈຸດປະສົງໃຊ້ເງິນ"></textarea>
<button>ສົ່ງຄຳຂໍ</button><div id="msg"></div>
</form>
<p>Status: Production Worker Online</p>
</main><script>
f.onsubmit=async e=>{e.preventDefault();msg.textContent='ກຳລັງສົ່ງ...';
const r=await fetch('/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))});
const d=await r.json();msg.textContent=d.ok?'ສົ່ງສຳເລັດ, ເລກອ້າງອີງ: '+d.id:'ສົ່ງບໍ່ໄດ້, ລອງໃໝ່';if(d.ok)f.reset()};
</script></body></html>`;
export default {
  async fetch(req) {
    const u = new URL(req.url);
    if (u.pathname === '/api/lead' && req.method === 'POST') {
      const b = await req.json().catch(() => ({}));
      if (!b.name || !b.phone || !b.amount)
        return Response.json({ok:false,error:'missing fields'},{status:400});
      return Response.json({ok:true,id:'LEAD-'+Date.now()});
    }
    if (u.pathname === '/health')
      return Response.json({ok:true,service:'alexhacksingapp',time:new Date().toISOString()});
    return new Response(html,{headers:{'content-type':'text/html;charset=UTF-8'}});
  }
};
