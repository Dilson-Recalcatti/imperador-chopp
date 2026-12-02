import { site, hasWhatsApp } from '../data/site';

type FieldName =
  | 'nome'
  | 'whatsapp'
  | 'email'
  | 'cidade'
  | 'empresa'
  | 'data_evento'
  | 'convidados'
  | 'consent';

const messages: Record<string, string> = {
  nome: 'Informe seu nome (mínimo 2 letras).',
  whatsapp: 'Informe DDD + número, com 10 ou 11 dígitos.',
  email: 'Informe um e-mail válido ou deixe em branco.',
  cidade: 'Informe a cidade ou o CEP do evento.',
  empresa: 'Informe o nome da empresa.',
  data_evento: 'Escolha uma data de hoje em diante.',
  convidados: 'Informe um número de convidados válido.',
  consent: 'É necessário autorizar o contato para enviar.',
};

function digits(value: string): string {
  return value.replace(/\D/g, '');
}

function todayISO(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

function setError(form: HTMLFormElement, field: string, message: string | null): void {
  const error = form.querySelector<HTMLElement>(`[data-error-for="${field}"]`);
  const input = form.querySelector<HTMLElement>(`[name="${field}"]`);
  if (error) {
    error.textContent = message ?? '';
    error.hidden = !message;
  }
  if (input) {
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }
}

function validate(form: HTMLFormElement): FieldName[] {
  const data = new FormData(form);
  const invalid: FieldName[] = [];
  const isB2B = data.get('variante') === 'b2b';

  const fail = (field: FieldName, message: string) => {
    setError(form, field, message);
    invalid.push(field);
  };

  const nome = String(data.get('nome') ?? '').trim();
  if (nome.length < 2) fail('nome', messages.nome);

  const phone = digits(String(data.get('whatsapp') ?? ''));
  if (phone.length < 10 || phone.length > 13) fail('whatsapp', messages.whatsapp);

  const email = String(data.get('email') ?? '').trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) fail('email', messages.email);

  if (!String(data.get('cidade') ?? '').trim()) fail('cidade', messages.cidade);

  if (isB2B) {
    if (!String(data.get('empresa') ?? '').trim()) fail('empresa', messages.empresa);
  } else {
    const date = String(data.get('data_evento') ?? '');
    if (!date || date < todayISO()) fail('data_evento', messages.data_evento);
  }

  const guests = String(data.get('convidados') ?? '');
  if (guests && (Number(guests) < 1 || Number(guests) > 5000)) fail('convidados', messages.convidados);

  if (data.get('consent') !== 'on') fail('consent', messages.consent);

  return invalid;
}

function buildWhatsAppMessage(data: FormData): string {
  const lines = [
    'Olá! Quero um orçamento de chopp.',
    `Nome: ${data.get('nome')}`,
    `WhatsApp: ${data.get('whatsapp')}`,
    `Cidade/CEP: ${data.get('cidade')}`,
  ];
  if (data.get('empresa')) lines.push(`Empresa: ${data.get('empresa')}`);
  if (data.get('data_evento')) lines.push(`Data: ${data.get('data_evento')}`);
  if (data.get('convidados')) lines.push(`Convidados: ${data.get('convidados')}`);
  if (data.get('mensagem')) lines.push(`Detalhes: ${data.get('mensagem')}`);
  lines.push(`Origem: ${data.get('origem')}`);
  return lines.join('\n');
}

function waUrl(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

function pushEvent(name: string, payload: Record<string, unknown>): void {
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: name, ...payload });
}

function setupForm(form: HTMLFormElement): void {
  const success = form.parentElement?.querySelector<HTMLElement>('[data-form-success]');
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const label = form.querySelector<HTMLElement>('[data-submit-label]');
  const successWa = success?.querySelector<HTMLAnchorElement>('[data-success-wa]');
  const successText = success?.querySelector<HTMLElement>('[data-success-text]');
  const originalLabel = label?.textContent ?? 'Enviar';

  const utmInput = form.querySelector<HTMLInputElement>('[data-utm]');
  if (utmInput) utmInput.value = window.location.search.replace(/^\?/, '');

  const dateInput = form.querySelector<HTMLInputElement>('input[type="date"]');
  if (dateInput) dateInput.min = todayISO();

  function showSuccess(message: string, href?: string): void {
    if (!success) return;
    form.hidden = true;
    success.hidden = false;
    if (successText) successText.textContent = message;
    if (href && successWa) {
      successWa.href = href;
      successWa.hidden = false;
    }
    success.focus();
    pushEvent('lead_form_submit', { form: form.dataset.context ?? 'site' });
  }

  function showStatus(message: string, kind: 'error' | 'info'): void {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle('text-danger', kind === 'error');
    status.classList.toggle('text-gold-soft', kind === 'info');
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!button) return;

    form.querySelectorAll<HTMLElement>('[data-error-for]').forEach((error) => {
      error.hidden = true;
      error.textContent = '';
    });
    form.querySelectorAll('[aria-invalid]').forEach((input) => input.removeAttribute('aria-invalid'));
    showStatus('', 'info');

    const honeypot = form.querySelector<HTMLInputElement>('input[name="website"]');
    if (honeypot?.value) {
      showSuccess('Recebemos seus dados.');
      return;
    }

    const invalid = validate(form);
    if (invalid.length > 0) {
      showStatus('Revise os campos destacados.', 'error');
      const first = form.querySelector<HTMLElement>(`[name="${invalid[0]}"]`);
      first?.focus();
      return;
    }

    const data = new FormData(form);
    data.delete('website');
    const message = buildWhatsAppMessage(data);
    const endpoint = form.dataset.endpoint ?? '';
    if (!endpoint) {
      const href = hasWhatsApp ? waUrl(message) : undefined;
      if (href) window.open(href, '_blank', 'noopener');
      showSuccess(
        hasWhatsApp
          ? 'Abrimos o WhatsApp com o resumo do pedido. Se a janela não abrir, use o botão abaixo.'
          : 'Pedido registrado. O time confirma a disponibilidade e responde com o orçamento.',
        href,
      );
      return;
    }

    button.disabled = true;
    if (label) label.textContent = 'Enviando...';
    showStatus('Enviando seu pedido...', 'info');

    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 12000);
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(data.entries())),
        signal: controller.signal,
      });
      window.clearTimeout(timeout);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      showSuccess(
        'Recebemos seus dados. O time confirma a disponibilidade e responde com o orçamento.',
        hasWhatsApp ? waUrl(message) : undefined,
      );
    } catch {
      showStatus('Não conseguimos enviar agora. Tente de novo ou fale no WhatsApp.', 'error');
      if (status && hasWhatsApp) {
        const link = document.createElement('a');
        link.href = waUrl(message);
        link.target = '_blank';
        link.rel = 'noopener';
        link.className = 'ml-1 underline';
        link.textContent = 'Abrir WhatsApp';
        status.append(' ', link);
      }
      button.disabled = false;
      if (label) label.textContent = originalLabel;
    }
  });
}

document.querySelectorAll<HTMLFormElement>('[data-lead-form]').forEach(setupForm);
