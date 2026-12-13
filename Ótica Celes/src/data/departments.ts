import type { Department } from '@/types/content';

/**
 * Departamentos comerciais. As imagens ficam em src/assets/images/departments.
 * As subcategorias de joias e relógios são sugestões do briefing (a confirmar).
 */
export const departments: Department[] = [
  {
    id: 'otica',
    name: 'Óculos',
    title: 'Ótica',
    description: 'Armações, lentes e óculos de sol escolhidos para o seu rosto e a sua rotina.',
    categories: ['Óculos de grau', 'Óculos de sol', 'Armações', 'Lentes'],
    image: 'otica.jpg',
    imageAlt: 'Mulher ajustando óculos de armação tartaruga diante do rosto',
    categoriesVerified: true,
  },
  {
    id: 'joias',
    name: 'Joias',
    title: 'Joalheria',
    description: 'Peças para presentear, celebrar e usar todos os dias.',
    categories: ['Anéis', 'Alianças', 'Colares', 'Brincos', 'Pulseiras', 'Correntes'],
    image: 'joias.jpg',
    imageAlt: 'Mulher com colar, brinco e anel dourados em fundo escuro',
    categoriesVerified: false,
  },
  {
    id: 'relogios',
    name: 'Relógios',
    title: 'Relojoaria',
    description: 'Modelos masculinos e femininos, dos clássicos aos contemporâneos.',
    categories: ['Masculinos', 'Femininos', 'Clássicos', 'Contemporâneos'],
    image: 'relogios.jpg',
    imageAlt: 'Pulso com dois relógios analógicos de pulseira de couro preta',
    categoriesVerified: false,
  },
  {
    id: 'perfumes',
    name: 'Perfumes',
    title: 'Perfumaria',
    description: 'Fragrâncias masculinas e femininas — e boas ideias de presente.',
    categories: ['Masculinos', 'Femininos', 'Presentes'],
    image: 'perfumes.jpg',
    imageAlt: 'Frasco de perfume sobre uma prateleira de vidro iluminada por luz amarela',
    categoriesVerified: false,
  },
];
