import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const base = process.env.BASE_URL ?? 'http://localhost:4321';
const shots = [
  { path: '/', name: 'home-1440', width: 1440, height: 1000 },
  { path: '/', name: 'home-390', width: 390, height: 844 },
  { path: '/noivas', name: 'noivas-1440', width: 1440, height: 1000 },
  { path: '/distribuidores', name: 'distribuidores-1440', width: 1440, height: 1000 },
];

async function waitForServer(url, attempts = 30) {
  for (let i = 0; i < attempts; i += 1) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // servidor ainda subindo
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  throw new Error(`Servidor não respondeu em ${url}`);
}

await waitForServer(base);
await mkdir('docs/screenshots', { recursive: true });

const browser = await chromium.launch();
for (const shot of shots) {
  const page = await browser.newPage({ viewport: { width: shot.width, height: shot.height } });
  await page.goto(`${base}${shot.path}`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `docs/screenshots/${shot.name}.png` });
  await page.close();
  console.log(`docs/screenshots/${shot.name}.png`);
}
await browser.close();
