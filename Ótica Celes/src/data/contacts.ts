import type { ChannelId, DepartmentId, WhatsAppChannel } from '@/types/content';

/**
 * Canais de WhatsApp por departamento.
 * Números identificados nos canais públicos da Celes (Linktree/Instagram).
 * Atenção: no Linktree o link da ótica aparece como "wa.me/55017996022120"
 * (com um zero a mais); aqui usamos o formato correto, a validar.
 */
export const whatsappChannels: Record<ChannelId, WhatsAppChannel> = {
  otica: {
    id: 'otica',
    label: 'Ótica',
    description: 'Óculos de grau e de sol, armações e lentes',
    number: '5517996022120',
    departments: ['otica'],
    verified: false,
  },
  joalheria: {
    id: 'joalheria',
    label: 'Joias, relógios e perfumes',
    description: 'Joias, relógios, perfumes e presentes',
    number: '5517996618711',
    departments: ['joias', 'relogios', 'perfumes'],
    verified: false,
  },
};

/** Departamento → canal de atendimento. */
export const channelByDepartment: Record<DepartmentId, ChannelId> = {
  otica: 'otica',
  joias: 'joalheria',
  relogios: 'joalheria',
  perfumes: 'joalheria',
};

/** Mensagens iniciais (o cliente pode editar antes de enviar). */
export const whatsappMessages = {
  general: 'Olá! Vim pelo site da Celes e gostaria de atendimento.',
  channel: {
    otica: 'Olá! Vim pelo site da Celes e gostaria de falar com a ótica.',
    joalheria: 'Olá! Vim pelo site da Celes e gostaria de falar sobre joias, relógios ou perfumes.',
  } satisfies Record<ChannelId, string>,
  product: (name: string, reference?: string) =>
    [
      'Olá! Encontrei este produto no site da Celes e gostaria de consultar o valor e a disponibilidade.',
      '',
      `Produto: ${name}`,
      ...(reference ? [`Referência: ${reference}`] : []),
    ].join('\n'),
  service: (group: string) => `Olá! Vim pelo site da Celes e gostaria de saber mais sobre os serviços de ${group}.`,
  store: (storeName: string) => `Olá! Vim pelo site da Celes e tenho uma dúvida sobre a ${storeName}.`,
} as const;
