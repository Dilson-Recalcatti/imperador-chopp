/**
 * Configuração central do site.
 * Nada aqui deve ser inventado: campos vazios viram CTA para o formulário.
 */
const env = import.meta.env;

const digits = (value: string | undefined) => (value ?? '').replace(/\D/g, '');

export const site = {
  name: 'Imperador do Chopp',
  legalName: 'Imperador do Chopp',
  cnpj: '26.946.482/0001-60',
  url: env.PUBLIC_SITE_URL || 'https://imperadordochopp.com.br',
  description:
    'Chopp de qualidade para casamentos, empresas, bares, festas e distribuidores. Calcule o volume, consulte a entrega para o seu CEP e peça seu orçamento.',
  whatsapp: digits(env.PUBLIC_WHATSAPP_NUMBER),
  phoneDisplay: env.PUBLIC_PHONE_DISPLAY || '',
  email: env.PUBLIC_CONTACT_EMAIL || '',
  formsEndpoint: env.PUBLIC_FORMS_ENDPOINT || '',
  ga4: env.PUBLIC_GA4_ID || '',
  gtm: env.PUBLIC_GTM_ID || '',
  metaPixel: env.PUBLIC_META_PIXEL_ID || '',
};

export const hasWhatsApp = site.whatsapp.length >= 12;

export const nav = [
  { label: 'Início', href: '/' },
  { label: 'Noivas', href: '/noivas' },
  { label: 'Corporate', href: '/corporate' },
  { label: 'Bares', href: '/bares' },
  { label: 'Universitários', href: '/universitarios' },
  { label: 'Distribuidores', href: '/distribuidores' },
];

/** Link de WhatsApp com mensagem pré-preenchida; cai no formulário se não configurado. */
export function whatsappLink(message: string): string {
  if (!hasWhatsApp) return '/#orcamento';
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function quoteLink(message = 'Olá! Quero um orçamento de chopp.'): string {
  return whatsappLink(message);
}

export const trustItems = [
  { title: 'Entrega programada', text: 'Data e janela de horário combinadas antes do evento.' },
  { title: 'Volume calculado', text: 'Calculadora considera convidados, duração e ritmo da festa.' },
  { title: 'Atendimento humano', text: 'Você fala com gente de verdade, não com um robô.' },
  { title: 'CNPJ ativo', text: `Empresa registrada sob o CNPJ ${site.cnpj}.` },
];
