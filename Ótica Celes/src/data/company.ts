/**
 * Identidade institucional e textos principais.
 * Itens com `verified: false` precisam ser confirmados pela Celes
 * (ver CONTENT_VALIDATION.md).
 */
export const company = {
  name: 'Celes Ótica, Joias e Relógios',
  shortName: 'Celes',
  slogan: 'Aqui você vale ouro!',
  city: 'Jales',
  state: 'SP',
  stateName: 'São Paulo',
  country: 'BR',

  /** Dados cadastrais encontrados em registros públicos — não exibidos no site. */
  legal: {
    name: 'Celes & Cia Ltda',
    cnpj: '03.489.284/0001-10',
    note: 'CNPJ associado ao estabelecimento da Av. Francisco Jalles, 2337.',
    verified: false,
  },

  /** Ano do registro empresarial (não é, necessariamente, o ano de fundação da marca). */
  registeredSince: { year: 1999, date: '1999-10-22', verified: false },

  /** Reinauguração noticiada pela Rádio Nativa (nativa93.com.br). */
  reopening: { date: '2022-06-23', label: 'junho de 2022', verified: false },

  /** "Enviamos pra todo Brasil", segundo a bio do Instagram. */
  shipping: { available: true, verified: false },
} as const;

/** Textos da primeira dobra. Alternativa do briefing: "Seu olhar. Seu estilo. Sua essência." */
export const heroCopy = {
  kicker: 'Ótica · Joias · Relógios · Perfumes — Jales, SP',
  /** Título em duas linhas; a palavra destacada recebe o itálico dourado. */
  titleLine1: 'Seu olhar',
  titleLine2: 'vale',
  titleHighlight: 'ouro',
  titleEnd: '.',
  lead: 'Óculos de grau e de sol, lentes, joias, relógios e perfumes em duas lojas no centro de Jales. Atendimento de perto, na loja e pelo WhatsApp.',
  primaryCta: 'Conheça nossos produtos',
  secondaryCta: 'Encontre uma loja',
} as const;

export const aboutCopy = {
  title: 'Uma história de valor em Jales.',
  paragraphs: [
    'A Celes faz parte do comércio do centro de Jales e tem registro empresarial desde 1999. Aqui, ótica, joias, relógios e perfumes dividem o mesmo cuidado: ajudar cada cliente a encontrar o que combina com o seu rosto, o seu estilo e os momentos que quer marcar.',
    'Hoje são duas lojas na Avenida Francisco Jalles, a poucos passos uma da outra, e um atendimento que continua pelo WhatsApp e pelo Instagram.',
  ],
  /**
   * Fotos da seção (arquivos em src/assets/images). A primeira é a maior.
   * Quando a Celes enviar fotos próprias (equipe, fachada, interior da loja),
   * troque `file` e `alt` e marque `illustrative: false`. Enquanto houver foto
   * ilustrativa, a seção mostra a legenda "Imagens ilustrativas".
   */
  photos: [
    {
      file: 'about/retrato-armacao-cristal.jpg',
      alt: 'Homem de cabelos escuros usando óculos de armação cristal, olhando para baixo',
      illustrative: true,
    },
    {
      file: 'about/joias-em-tecido.jpg',
      alt: 'Pequeno pote de porcelana com anéis e argolas douradas sobre tecido claro',
      illustrative: true,
    },
  ],
} as const;

export const finalCtaCopy = {
  title: 'Encontre o que combina com você.',
  text: 'Visite uma das nossas lojas em Jales ou converse com a nossa equipe pelo WhatsApp.',
  primaryCta: 'Fale com nossa equipe',
  secondaryCta: 'Encontre uma loja',
} as const;
