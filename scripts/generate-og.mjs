import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const crown = `<svg viewBox="0 0 48 32" width="76" height="50" fill="none" aria-hidden="true">
  <path d="M3 27h42l-3.4-17-9.6 6.4L24 3l-8 13.4L6.4 10 3 27Z" fill="url(#g)" stroke="#E9C46A" stroke-width="1.4" stroke-linejoin="round"/>
  <circle cx="24" cy="3" r="2.2" fill="#F0B24A"/>
  <circle cx="6.4" cy="10" r="1.8" fill="#F0B24A"/>
  <circle cx="41.6" cy="10" r="1.8" fill="#F0B24A"/>
  <defs><linearGradient id="g" x1="24" y1="3" x2="24" y2="27" gradientUnits="userSpaceOnUse">
    <stop stop-color="#F0B24A"/><stop offset="1" stop-color="#C9971F"/>
  </linearGradient></defs>
</svg>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body {
    width:1200px; height:630px; overflow:hidden;
    background:
      radial-gradient(70% 60% at 50% 0%, rgba(212,167,44,.22), transparent 70%),
      radial-gradient(40% 40% at 90% 80%, rgba(240,178,74,.10), transparent 70%),
      #0b0a08;
    color:#f7f1e3; font-family: Georgia, 'Times New Roman', serif;
    display:flex; flex-direction:column; justify-content:space-between;
    padding:64px 72px;
    border:1px solid #3a3124;
  }
  .top { display:flex; align-items:center; gap:18px; }
  .word { font-size:22px; letter-spacing:.28em; }
  .word small { display:block; margin-top:8px; font-family: system-ui, sans-serif; font-size:11px; letter-spacing:.5em; color:#e9c46a; }
  h1 { font-size:86px; line-height:.98; font-weight:400; letter-spacing:-.02em; max-width:900px; }
  h1 span { display:block; color:#e9c46a; }
  p { font-family: system-ui, sans-serif; font-size:26px; color:#d9cfbb; margin-top:26px; }
  .bottom { display:flex; justify-content:space-between; align-items:flex-end; font-family: system-ui, sans-serif; }
  .tag { font-size:18px; letter-spacing:.2em; text-transform:uppercase; color:#a89d88; }
  .url { font-size:22px; color:#e9c46a; }
  .rule { height:1px; background:#3a3124; margin:28px 0; }
</style></head><body>
  <div class="top">${crown}<div class="word">IMPERADOR<small>DO CHOPP</small></div></div>
  <div>
    <h1>O chopp certo<span>para o seu evento</span></h1>
    <p>Casamentos · Empresas · Bares · Festas universitárias</p>
  </div>
  <div>
    <div class="rule"></div>
    <div class="bottom"><span class="tag">Volume calculado · Entrega combinada</span><span class="url">imperadordochopp.com.br</span></div>
  </div>
</body></html>`;

await mkdir('public', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.screenshot({ path: 'public/og.png' });
await browser.close();
console.log('public/og.png gerado');
