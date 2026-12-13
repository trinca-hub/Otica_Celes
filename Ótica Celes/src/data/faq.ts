import type { FaqItem } from '@/types/content';
import { company } from './company';
import { whatsappChannels } from './contacts';
import { stores } from './stores';
import { serviceGroups } from './services';
import { formatPhone } from '@/utils/format';
import { hoursSentence } from '@/utils/hours';

/**
 * Perguntas frequentes. As respostas são montadas a partir dos dados centrais
 * (lojas, contatos, serviços) para nunca divergirem do resto do site.
 */
const [loja01, loja02] = stores;
const allVerified = (...flags: boolean[]) => (flags.every(Boolean) ? 'confirmado' : 'pendente');

const confirmedServices = serviceGroups.flatMap((g) => g.items.filter((s) => s.status === 'confirmado').map((s) => s.name.toLowerCase()));

export const faq: FaqItem[] = [
  {
    question: 'Onde ficam as lojas da Celes?',
    answer: `As duas lojas ficam na Avenida Francisco Jalles, no Centro de Jales (SP): a ${loja01?.shortName} no número ${loja01?.number} e a ${loja02?.shortName} no número ${loja02?.number}. Na seção “Nossas lojas” você encontra o mapa e o botão “Como chegar”.`,
    status: allVerified(...stores.map((s) => s.verified.address)),
  },
  {
    question: 'Como falar com a Celes pelo WhatsApp?',
    answer: `Toque no botão do WhatsApp, no topo da página ou no canto da tela, e escolha o departamento: ${whatsappChannels.otica.label} — ${formatPhone(whatsappChannels.otica.number)} — ou ${whatsappChannels.joalheria.label.toLowerCase()} — ${formatPhone(whatsappChannels.joalheria.number)}. A conversa abre direto no aplicativo.`,
    status: allVerified(whatsappChannels.otica.verified, whatsappChannels.joalheria.verified),
  },
  {
    question: 'O que a Celes vende?',
    answer: 'Óculos de grau e de sol, armações e lentes; joias; relógios masculinos e femininos; e perfumes.',
    status: 'confirmado',
  },
  {
    question: 'Como consultar o preço de um produto?',
    answer: 'No mostruário, toque em “Consultar” na peça de que você gostou. A mensagem já segue com o nome e a referência do produto para a equipe do departamento certo, que informa valor e disponibilidade.',
    status: 'confirmado',
  },
  {
    question: 'Quais são os horários de atendimento?',
    answer: `${loja01?.shortName}: ${hoursSentence(loja01?.hours ?? [])}. ${loja02?.shortName}: ${hoursSentence(loja02?.hours ?? [])}. Aos domingos as lojas ficam fechadas, e em feriados o horário pode mudar.`,
    status: allVerified(...stores.map((s) => s.verified.hours)),
  },
  {
    question: 'A Celes envia produtos para outras cidades?',
    answer: 'Sim. A Celes realiza envios para todo o Brasil. Fale com a equipe pelo WhatsApp para combinar a compra, o frete e o prazo de entrega.',
    status: company.shipping.verified ? 'confirmado' : 'pendente',
  },
  {
    question: 'Quais serviços estão disponíveis?',
    answer: confirmedServices.length
      ? `Entre os serviços estão ${confirmedServices.join(', ')}. Na seção “Serviços” você vê todos e pode chamar a equipe responsável.`
      : 'A seção “Serviços” reúne os atendimentos de ótica, joalheria e relojoaria. Para tirar dúvidas sobre um serviço específico, fale com a equipe pelo WhatsApp.',
    status: confirmedServices.length ? 'confirmado' : 'pendente',
  },
];
