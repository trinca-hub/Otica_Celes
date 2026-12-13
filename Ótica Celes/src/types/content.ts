/**
 * Tipos do conteúdo comercial. Todos os dados vivem em `src/data/*`.
 *
 * Convenções de validação:
 *  - `verified: false`  → informação preliminar, ainda não confirmada pela Celes.
 *  - `illustrative: true` → conteúdo demonstrativo (produto/imagem de banco).
 *  - `status: 'pendente'` → serviço/pergunta exibido só na prévia (modo demo).
 * O build de produção falha enquanto houver itens nessas condições
 * (src/utils/content-guard.ts, chamado por src/utils/production-check.ts).
 */

export type DepartmentId = 'otica' | 'joias' | 'relogios' | 'perfumes';

/** Canais de atendimento comercial pelo WhatsApp. */
export type ChannelId = 'otica' | 'joalheria';

export type ContentStatus = 'confirmado' | 'pendente';

export interface WhatsAppChannel {
  id: ChannelId;
  /** Nome exibido no seletor de atendimento. */
  label: string;
  /** O que esse canal atende. */
  description: string;
  /** Número no formato internacional, só dígitos (ex.: 5517999999999). */
  number: string;
  departments: DepartmentId[];
  verified: boolean;
}

export interface Department {
  id: DepartmentId;
  /** Nome curto (filtro, menus). */
  name: string;
  /** Título editorial do departamento. */
  title: string;
  description: string;
  categories: string[];
  image: string;
  imageAlt: string;
  /** Categorias sugeridas no briefing que ainda dependem de confirmação. */
  categoriesVerified: boolean;
}

export interface Product {
  /** Identificador único e estável (vira âncora #produto-<id>). */
  id: string;
  name: string;
  department: DepartmentId;
  /** Subcategoria exibida e usada no filtro secundário. */
  category: string;
  /** Marca — somente quando confirmada pela Celes. */
  brand?: string;
  description: string;
  /** Nome do arquivo em src/assets/images/products. */
  image: string;
  imageAlt: string;
  /** Imagens adicionais (mesma pasta). */
  gallery?: { image: string; alt: string }[];
  /** Preço em reais. Sem preço, o site exibe "Consulte o valor". */
  price?: number;
  /** Código de referência interno da loja. */
  reference?: string;
  /** Reservado para destaque futuro. Hoje não altera o cartão: todos têm o mesmo formato (4:5). */
  featured?: boolean;
  /** Produto demonstrativo — não existe no estoque da Celes. */
  illustrative: boolean;
}

export interface Service {
  name: string;
  description: string;
  status: ContentStatus;
}

export interface ServiceGroup {
  id: 'otica' | 'joalheria' | 'relojoaria';
  title: string;
  intro: string;
  channel: ChannelId;
  items: Service[];
}

export interface Differential {
  id: string;
  title: string;
  description: string;
  status: ContentStatus;
}

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = domingo

export interface OpeningPeriod {
  days: Weekday[];
  /** "HH:MM" no horário de Brasília. */
  opens: string;
  closes: string;
}

export interface Store {
  id: 'loja-01' | 'loja-02';
  name: string;
  shortName: string;
  street: string;
  number: string;
  district: string;
  city: string;
  state: string;
  postalCode?: string;
  /** Telefone fixo no formato internacional, só dígitos. */
  phone: string;
  hours: OpeningPeriod[];
  /** Google Place ID — só é usado quando `verified.placeId` for true. */
  placeId?: string;
  geo?: { latitude: number; longitude: number };
  /** Foto da fachada em src/assets/images/stores (quando houver). */
  photo?: string;
  verified: {
    address: boolean;
    postalCode: boolean;
    phone: boolean;
    hours: boolean;
    placeId: boolean;
  };
}

export interface FaqItem {
  question: string;
  answer: string;
  status: ContentStatus;
}

export interface InstagramPost {
  /** Link da publicação real no Instagram. */
  url: string;
  image: string;
  alt: string;
}
