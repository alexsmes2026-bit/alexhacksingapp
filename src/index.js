export default {
  async fetch() {
    return new Response(`<!doctype html>
<html lang="lo"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>AlexHacksingApp</title>
<style>body{font-family:system-ui;margin:0;padding:24px;background:#0b1220;color:#fff}main{max-width:720px;margin:auto}h1{font-size:clamp(28px,6vw,48px)}.card{background:#16213a;padding:16px;border-radius:16px;margin:12px 0}</style>
</head><body><main>
<h1>AlexHacksingApp</h1>
<p>ASEAN AI OS Kernel - MVP Live</p>
<div class="card">AI Content Credits</div>
<div class="card">Real Estate</div>
<div class="card">Car Rental</div>
<div class="card">Loan Lead for MSME / SME</div>
<p>Status: Production Worker Online</p>
</main></body></html>`, {headers:{"content-type":"text/html;charset=UTF-8"}});
  }
};
