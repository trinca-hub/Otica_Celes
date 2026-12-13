/** Links do cabeçalho (âncoras da página única). O logotipo leva ao início. */
export const mainNav = [
  { label: 'Produtos', href: '#produtos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Quem somos', href: '#sobre' },
  { label: 'Nossas lojas', href: '#lojas' },
  { label: 'Dúvidas', href: '#perguntas-frequentes' },
] as const;

/** Links do rodapé, na ordem da página. */
export const footerNav = [
  { label: 'Início', href: '#inicio' },
  { label: 'Departamentos', href: '#departamentos' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Quem somos', href: '#sobre' },
  { label: 'Instagram', href: '#instagram' },
  { label: 'Nossas lojas', href: '#lojas' },
  { label: 'Perguntas frequentes', href: '#perguntas-frequentes' },
  { label: 'Contato', href: '#contato' },
] as const;
