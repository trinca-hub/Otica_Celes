import type { Differential, ServiceGroup } from '@/types/content';

/**
 * Serviços. Tudo aqui foi levantado em pesquisa preliminar e está como
 * `pendente` até a confirmação da Celes. No modo demo os itens pendentes
 * aparecem com a marcação "a confirmar"; em produção, só os `confirmado`.
 *
 * Textos curtos e sem promessas (prazos, garantias, valores): o detalhe é
 * combinado com a equipe pelo WhatsApp.
 *
 * Não incluir exames de vista, consultas ou qualquer procedimento clínico.
 */
export const serviceGroups: ServiceGroup[] = [
  {
    id: 'otica',
    title: 'Ótica',
    intro: 'Da escolha da armação ao ajuste final.',
    channel: 'otica',
    items: [
      { name: 'Escolha da armação', description: 'Orientação para encontrar o formato e o tamanho certos para o seu rosto.', status: 'pendente' },
      { name: 'Escolha das lentes', description: 'Explicação sobre tipos de lente e tratamentos, a partir da sua receita.', status: 'pendente' },
      { name: 'Montagem de lentes', description: 'Montagem das lentes na armação escolhida.', status: 'pendente' },
      { name: 'Ajustes de armações', description: 'Ajustes para melhorar o encaixe dos óculos.', status: 'pendente' },
    ],
  },
  {
    id: 'joalheria',
    title: 'Joalheria',
    intro: 'Cuidado com as peças que carregam histórias.',
    channel: 'joalheria',
    items: [
      { name: 'Encomendas e personalização', description: 'Consulte as possibilidades para alianças e pingentes.', status: 'pendente' },
      { name: 'Reparos em joias', description: 'Consulte os serviços disponíveis.', status: 'pendente' },
    ],
  },
  {
    id: 'relojoaria',
    title: 'Relojoaria',
    intro: 'Para o seu relógio continuar no tempo certo.',
    channel: 'joalheria',
    items: [
      { name: 'Troca de bateria', description: 'Atendimento para relógios compatíveis.', status: 'pendente' },
      { name: 'Ajuste de pulseira', description: 'Ajuste de tamanho e troca de pulseiras.', status: 'pendente' },
      { name: 'Manutenção', description: 'Avaliação e encaminhamento de reparos.', status: 'pendente' },
    ],
  },
];

/**
 * Diferenciais. Só são divulgados como diferencial quando confirmados.
 * Na prévia, os pendentes aparecem à parte, num quadro "Em validação com a Celes".
 */
export const differentials: Differential[] = [
  {
    id: 'laboratorio-digital',
    title: 'Laboratório óptico digital',
    description: 'Lentes preparadas em laboratório próprio, com mais controle sobre prazo e qualidade.',
    status: 'pendente',
  },
  {
    id: 'fabricacao-propria',
    title: 'Fabricação própria de joias',
    description: 'Peças feitas e personalizadas pela própria Celes.',
    status: 'pendente',
  },
  {
    id: 'envio-brasil',
    title: 'Envio para todo o Brasil',
    description: 'Compre pelo WhatsApp e receba onde estiver.',
    status: 'pendente',
  },
];
