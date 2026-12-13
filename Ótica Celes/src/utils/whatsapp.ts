import { channelByDepartment, whatsappChannels, whatsappMessages } from '@/data/contacts';
import type { ChannelId, DepartmentId, Product } from '@/types/content';
import { digits } from './format';

/** Link oficial wa.me com mensagem inicial codificada. */
export function whatsappUrl(channel: ChannelId, message?: string): string {
  const number = digits(whatsappChannels[channel].number);
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const channelForDepartment = (department: DepartmentId): ChannelId => channelByDepartment[department];

export const whatsappUrlForDepartment = (department: DepartmentId, message?: string): string =>
  whatsappUrl(channelForDepartment(department), message);

/** Consulta contextualizada de um produto, no número do departamento certo. */
export const productWhatsAppUrl = (product: Pick<Product, 'name' | 'reference' | 'department'>): string =>
  whatsappUrlForDepartment(product.department, whatsappMessages.product(product.name, product.reference));
