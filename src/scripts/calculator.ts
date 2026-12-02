import { site, hasWhatsApp } from '../data/site';

const MARGIN = 1.1;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function setupCalculator(root: HTMLElement): void {
  const guests = root.querySelector<HTMLInputElement>('[data-guests]');
  const hours = root.querySelector<HTMLInputElement>('[data-hours]');
  const share = root.querySelector<HTMLInputElement>('[data-share]');
  const rate = root.querySelector<HTMLSelectElement>('[data-rate]');
  const shareOut = root.querySelector<HTMLOutputElement>('[data-share-output]');
  const litersOut = root.querySelector<HTMLElement>('[data-liters]');
  const barrelsOut = root.querySelector<HTMLElement>('[data-barrels]');
  const cupsOut = root.querySelector<HTMLElement>('[data-cups]');
  const cta = root.querySelector<HTMLAnchorElement>('[data-calc-cta]');

  if (!guests || !hours || !share || !rate || !litersOut || !barrelsOut || !cupsOut || !cta) return;

  // Aliases não nulos para uso dentro do closure de update().
  const guestsEl = guests;
  const hoursEl = hours;
  const shareEl = share;
  const rateEl = rate;
  const litersEl = litersOut;
  const barrelsEl = barrelsOut;
  const cupsEl = cupsOut;
  const ctaEl = cta;

  function update(): void {
    const g = clamp(Number(guestsEl.value) || 0, 0, 5000);
    const h = clamp(Number(hoursEl.value) || 0, 0, 24);
    const s = clamp(Number(shareEl.value) || 0, 0, 100);
    const r = Number(rateEl.value) || 0.6;

    const liters = Math.ceil((g * (s / 100) * r * h * MARGIN) / 5) * 5;
    const barrels50 = Math.ceil(liters / 50);
    const barrels30 = Math.ceil(liters / 30);
    const cups = Math.round(liters / 0.3);

    litersEl.textContent = String(liters);
    barrelsEl.textContent =
      liters > 0
        ? `≈ ${barrels50} ${barrels50 === 1 ? 'barril' : 'barris'} de 50 L · ou ${barrels30} de 30 L`
        : 'Informe convidados e duração para calcular.';
    cupsEl.textContent = liters > 0 ? `Equivale a cerca de ${cups} copos de 300 ml.` : '';
    if (shareOut) shareOut.textContent = `${s}%`;

    const message = `Olá! Fiz o cálculo para ${g} convidados por ${h}h: ${liters} L (≈${barrels50} barris de 50 L). Quero um orçamento.`;
    if (hasWhatsApp) {
      ctaEl.href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
      ctaEl.target = '_blank';
      ctaEl.rel = 'noopener';
    } else {
      ctaEl.href = '#orcamento';
      ctaEl.dataset.guests = String(g);
    }
  }

  [guestsEl, hoursEl, shareEl, rateEl].forEach((input) => {
    input.addEventListener('input', update);
    input.addEventListener('change', update);
  });

  ctaEl.addEventListener('click', () => {
    const formGuests = document.querySelector<HTMLInputElement>('#convidados');
    if (formGuests && ctaEl.dataset.guests) formGuests.value = ctaEl.dataset.guests;
  });

  update();
}

document.querySelectorAll<HTMLElement>('[data-calculator]').forEach(setupCalculator);
