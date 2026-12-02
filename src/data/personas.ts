export type Benefit = { title: string; text: string };
export type Faq = { q: string; a: string };

export type Persona = {
  slug: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  audience: string;
  benefits: Benefit[];
  faq: Faq[];
  formTitle: string;
  formVariant: 'evento' | 'b2b';
  whatsappMessage: string;
  /** Gradiente decorativo (classes literais para o Tailwind gerar o CSS). */
  gradient: string;
  metaTitle: string;
  metaDescription: string;
};

export const personas: Persona[] = [
  {
    slug: 'noivas',
    navLabel: 'Noivas',
    eyebrow: 'Casamentos',
    title: 'Chopp gelado no timing',
    highlight: 'do seu casamento',
    description:
      'Do welcome drink à última música: calculamos o volume, programamos a entrega e alinhamos tudo com o seu cerimonial para o bar não parar.',
    audience: 'Para noivas, noivos e cerimonialistas que querem um bar fluido e sem surpresa.',
    benefits: [
      {
        title: 'Volume calculado para a sua lista',
        text: 'A calculadora cruza número de convidados, duração da festa e ritmo de consumo para sugerir litros e barris.',
      },
      {
        title: 'Entrega combinada antes do grande dia',
        text: 'Data, janela de horário e ponto de descarga confirmados com antecedência com você e com o cerimonial.',
      },
      {
        title: 'Estrutura alinhada ao seu bar',
        text: 'Barris e chopeira organizados para a equipe de bar servir sem interrupção durante a festa.',
      },
    ],
    faq: [
      {
        q: 'Com quanta antecedência devo reservar?',
        a: 'Datas de casamento costumam ser disputadas. O ideal é reservar assim que a data estiver fechada e ajustar o volume final mais perto do evento. Consulte a agenda no WhatsApp.',
      },
      {
        q: 'A chopeira está inclusa?',
        a: 'A chopeira pode ser incluída no pedido. As condições (equipamento, instalação e retirada) são confirmadas no orçamento.',
      },
      {
        q: 'Vocês montam o bar?',
        a: 'Não operamos o bar do evento. Entregamos a estrutura de chopp e alinhamos a operação com o seu bar ou cerimonial.',
      },
    ],
    formTitle: 'Reserve a data do seu casamento',
    formVariant: 'evento',
    whatsappMessage: 'Olá! Estou planejando um casamento e quero um orçamento de chopp.',
    gradient: 'from-rose-300/20 via-gold/10 to-transparent',
    metaTitle: 'Chopp para Casamento | Imperador do Chopp',
    metaDescription:
      'Chopp para casamentos com volume calculado, entrega programada e alinhamento com o cerimonial. Peça seu orçamento.',
  },
  {
    slug: 'corporate',
    navLabel: 'Corporate',
    eyebrow: 'Eventos corporativos',
    title: 'Confraternização com chopp',
    highlight: 'à altura da sua equipe',
    description:
      'Confraternizações, lançamentos e eventos de fim de ano com entrega coordenada, orçamento por escrito e atendimento que responde.',
    audience: 'Para RH, facilities e agências que organizam eventos corporativos.',
    benefits: [
      {
        title: 'Orçamento pronto para aprovação',
        text: 'Proposta por escrito com itens, quantidades e condições para o fluxo interno de compras.',
      },
      {
        title: 'Logística alinhada com o local',
        text: 'Combinamos acesso, horário de descarga e restrições do prédio ou do espaço do evento.',
      },
      {
        title: 'Repetição sem retrabalho',
        text: 'Eventos recorrentes partem do histórico de volume e configuração do pedido anterior.',
      },
    ],
    faq: [
      {
        q: 'Emitem nota fiscal?',
        a: 'As condições de documentação e faturamento são informadas no orçamento. Peça a confirmação para o seu setor financeiro antes de fechar.',
      },
      {
        q: 'Qual o volume mínimo?',
        a: 'Depende do formato e do local do evento. A calculadora dá uma primeira estimativa e o time confirma a viabilidade no orçamento.',
      },
      {
        q: 'Vocês atendem fora do horário comercial?',
        a: 'A janela de entrega é combinada caso a caso, incluindo eventos noturnos. Consulte disponibilidade para a sua data.',
      },
    ],
    formTitle: 'Peça uma proposta para o seu evento',
    formVariant: 'evento',
    whatsappMessage: 'Olá! Quero um orçamento de chopp para um evento corporativo.',
    gradient: 'from-sky-300/15 via-gold/10 to-transparent',
    metaTitle: 'Chopp para Eventos Corporativos | Imperador do Chopp',
    metaDescription:
      'Chopp para confraternizações e eventos corporativos com orçamento por escrito, entrega coordenada e volume calculado.',
  },
  {
    slug: 'bares',
    navLabel: 'Bares',
    eyebrow: 'Parceria para bares',
    title: 'Seu bar abastecido,',
    highlight: 'sem furar o estoque',
    description:
      'Fornecimento de chopp para bares que vendem todos os dias, com reposição combinada e condições por volume.',
    audience: 'Para donos e gestores de bares, pubs e restaurantes.',
    benefits: [
      {
        title: 'Reposição no ritmo da casa',
        text: 'Programe entregas conforme o giro do seu bar e evite ficar sem produto no fim de semana.',
      },
      {
        title: 'Condições por volume',
        text: 'Quanto maior e mais recorrente o pedido, melhores as condições comerciais. Tudo definido em proposta.',
      },
      {
        title: 'Suporte próximo',
        text: 'Um contato direto para ajustar pedido, remarcar entrega ou resolver imprevisto de equipamento.',
      },
    ],
    faq: [
      {
        q: 'Existe volume mínimo para parceria?',
        a: 'As condições variam com volume e frequência. Envie o consumo médio do seu bar no formulário para receber uma proposta.',
      },
      {
        q: 'Como funciona a chopeira?',
        a: 'Equipamento, instalação e eventuais condições de comodato são definidos em contrato. Nada é combinado só de boca.',
      },
      {
        q: 'Vocês entregam aos finais de semana?',
        a: 'A janela de entrega é acertada conforme a operação do bar. Consulte a disponibilidade para a sua região.',
      },
    ],
    formTitle: 'Quero ser parceiro do Imperador',
    formVariant: 'b2b',
    whatsappMessage: 'Olá! Tenho um bar e quero condições de fornecimento de chopp.',
    gradient: 'from-emerald-300/15 via-gold/10 to-transparent',
    metaTitle: 'Chopp para Bares | Parceria Imperador do Chopp',
    metaDescription:
      'Fornecimento de chopp para bares com reposição combinada, condições por volume e suporte direto. Peça uma proposta.',
  },
  {
    slug: 'universitarios',
    navLabel: 'Universitários',
    eyebrow: 'Festas universitárias',
    title: 'Festa com chopp',
    highlight: 'sem estourar o orçamento',
    description:
      'Volume certo, entrega combinada e preço por litro transparente para a sua festa, república ou confraternização de curso.',
    audience: 'Para atléticas, centros acadêmicos e organizadores de festa.',
    benefits: [
      {
        title: 'Cálculo antes de dividir a conta',
        text: 'Saiba quantos litros e barris pedir antes de fechar o rateio com a galera.',
      },
      {
        title: 'Entrega no local da festa',
        text: 'Combinamos o endereço, o horário e quem recebe o pedido na chegada.',
      },
      {
        title: 'Consumo responsável',
        text: 'Venda e consumo de álcool apenas para maiores de 18 anos, com documento. Festa boa é festa segura.',
      },
    ],
    faq: [
      {
        q: 'Qual a idade mínima?',
        a: 'Somente maiores de 18 anos podem comprar e consumir bebida alcoólica. A equipe pode solicitar documento na entrega.',
      },
      {
        q: 'Dá para pedir pouco volume?',
        a: 'O pedido mínimo depende da região e do formato. A calculadora estima o volume e o time confirma a viabilidade.',
      },
      {
        q: 'Entregam em república ou apartamento?',
        a: 'Sim, desde que o acesso e o horário sejam combinados antes. Informe andar, elevador e ponto de descarga no formulário.',
      },
    ],
    formTitle: 'Garanta o chopp da sua festa',
    formVariant: 'evento',
    whatsappMessage: 'Olá! Quero orçamento de chopp para uma festa universitária.',
    gradient: 'from-violet-300/15 via-gold/10 to-transparent',
    metaTitle: 'Chopp para Festa Universitária | Imperador do Chopp',
    metaDescription:
      'Chopp para festas universitárias com volume calculado, entrega combinada e preço por litro transparente. Consulte.',
  },
  {
    slug: 'distribuidores',
    navLabel: 'Distribuidores',
    eyebrow: 'Programa de distribuidores',
    title: 'Leve a Imperador',
    highlight: 'para a sua região',
    description:
      'Distribuição de chopp com suporte comercial, treinamento de equipe e logística alinhada. Condições definidas em contrato.',
    audience: 'Para distribuidores, atacadistas e operadores de bebidas com atuação regional.',
    benefits: [
      {
        title: 'Território e escopo claros',
        text: 'Área de atuação, metas e responsabilidades documentadas antes do início da parceria.',
      },
      {
        title: 'Time preparado para vender',
        text: 'Treinamento comercial e material de apoio para a sua equipe apresentar o produto.',
      },
      {
        title: 'Logística combinada',
        text: 'Fluxo de pedidos, prazos e reposição definidos junto com a operação.',
      },
    ],
    faq: [
      {
        q: 'Preciso ter estrutura própria?',
        a: 'A estrutura necessária (estoque, transporte e equipe) é avaliada caso a caso na conversa de parceria.',
      },
      {
        q: 'Há exclusividade de território?',
        a: 'Escopo e exclusividade são definidos em contrato, conforme a região e o volume projetado.',
      },
      {
        q: 'Como começar?',
        a: 'Preencha o formulário com a sua região e o seu volume estimado. O time comercial retorna para a conversa inicial.',
      },
    ],
    formTitle: 'Quero distribuir o Imperador',
    formVariant: 'b2b',
    whatsappMessage: 'Olá! Quero informações para ser distribuidor do Imperador do Chopp.',
    gradient: 'from-orange-300/15 via-gold/10 to-transparent',
    metaTitle: 'Seja um Distribuidor | Imperador do Chopp',
    metaDescription:
      'Seja distribuidor do Imperador do Chopp: suporte comercial, treinamento e logística combinada. Envie sua região.',
  },
];
