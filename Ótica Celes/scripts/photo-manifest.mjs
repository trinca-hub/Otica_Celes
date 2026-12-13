// @ts-check
/**
 * Manifesto das fotografias DEMONSTRATIVAS usadas na prévia do site.
 *
 * Todas vêm do Pexels (https://www.pexels.com/license/): uso gratuito, inclusive
 * comercial, sem necessidade de atribuição. Mesmo assim registramos a origem de
 * cada imagem (CREDITS.md é gerado a partir daqui).
 *
 * IMPORTANTE: são imagens ilustrativas. Não mostram produtos, lojas ou pessoas da
 * Celes. Antes da publicação oficial devem ser substituídas por fotos próprias
 * (ver CONTENT_VALIDATION.md).
 *
 * Campos:
 *  - out:     caminho de saída em src/assets/images (sem extensão)
 *  - id:      ID numérico da foto no Pexels
 *  - page:    página pública da foto
 *  - author:  identificação do autor conforme o Pexels
 *  - max:     maior lado da imagem-mestre gerada (px)
 *  - crop:    recorte opcional { left, top, width, height } em px do original de 3000px
 *  - redact:  áreas retocadas para remover marcas de terceiros { left, top, width, height }.
 *             Com `clone: { dx, dy }` copia a textura vizinha (bordas suavizadas);
 *             sem ele, aplica desfoque.
 */

/** @typedef {{ left: number, top: number, width: number, height: number }} Box */
/** @typedef {Box & { clone?: { dx: number, dy: number } }} Redaction */
/** @typedef {{ out: string, id: number, page: string, author: string, max?: number, crop?: Box, redact?: Redaction[] }} Photo */

/** @type {Photo[]} */
export const photos = [
  // Primeira dobra
  { out: 'hero/retrato-oculos-dourado', id: 6515492, page: 'https://www.pexels.com/photo/portrait-of-a-girl-wearing-eyeglasses-6515492/', author: 'Diego Verona', max: 2400 },
  { out: 'hero/detalhe-argolas', id: 18075559, page: 'https://www.pexels.com/photo/golden-hoops-in-ear-18075559/', author: 'The Glorious Studio', max: 1400 },

  // Departamentos
  { out: 'departments/otica', id: 28485839, page: 'https://www.pexels.com/photo/close-up-of-woman-adjusting-trendy-sunglasses-28485839/', author: 'kayaartsss', max: 2000 },
  { out: 'departments/joias', id: 10944923, page: 'https://www.pexels.com/photo/close-up-shot-of-a-woman-in-gold-jewelries-10944923/', author: 'mimfathi', max: 2000 },
  { out: 'departments/relogios', id: 8533465, page: 'https://www.pexels.com/photo/person-wearing-two-watches-8533465/', author: 'Karolina Grabowska', max: 1400 },
  { out: 'departments/perfumes', id: 28745493, page: 'https://www.pexels.com/photo/elegant-perfume-bottle-on-vibrant-yellow-background-28745493/', author: 'Amar', max: 2200 },

  // Mostruário (produtos ilustrativos)
  { out: 'products/armacao-gatinho-tartaruga', id: 5752242, page: 'https://www.pexels.com/photo/stylish-eyeglasses-placed-on-white-table-5752242/', author: 'Ksenia Chernaya', max: 1600 },
  { out: 'products/oculos-sol-tartaruga', id: 29538707, page: 'https://www.pexels.com/photo/tortoiseshell-sunglasses-on-rustic-driftwood-29538707/', author: 'Amar', max: 2000 },
  { out: 'products/armacoes-metal-aro-fino', id: 9328548, page: 'https://www.pexels.com/photo/eyeglasses-on-white-surface-9328548/', author: 'Angela Lopez', max: 1600 },
  { out: 'products/oculos-sol-acetato-cores', id: 27353350, page: 'https://www.pexels.com/photo/shades-of-style-a-trio-of-trendy-sunglasses-for-every-occasion-27353350/', author: 'GlassesShop', max: 1600 },
  { out: 'products/brincos-argola-dourados', id: 7882737, page: 'https://www.pexels.com/photo/gold-earinggs-7882737/', author: 'Pexels (ID 39375869)', max: 1600 },
  { out: 'products/aneis-delicados', id: 12320902, page: 'https://www.pexels.com/photo/close-up-photo-of-gold-wedding-rings-12320902/', author: 'Pexels', max: 1600 },
  { out: 'products/colar-pingente-medalha', id: 4735888, page: 'https://www.pexels.com/photo/gold-necklaces-with-pendants-4735888/', author: 'Karolina Grabowska', max: 1600 },
  { out: 'products/aliancas-classicas', id: 19270832, page: 'https://www.pexels.com/photo/woman-hands-with-rings-19270832/', author: 'Đông Thanh Tú', max: 1600 },
  { out: 'products/bracelete-dourado', id: 28933801, page: 'https://www.pexels.com/photo/elegant-gold-bracelet-on-display-stand-28933801/', author: 'Vedat', max: 1600 },
  { out: 'products/relogio-classico-aco', id: 11732775, page: 'https://www.pexels.com/photo/a-close-up-shot-of-a-silver-wristwatch-11732775/', author: 'ninetysevenyears', max: 1200 },
  { out: 'products/relogio-feminino-dourado', id: 3656125, page: 'https://www.pexels.com/photo/gold-and-black-analog-watch-3656125/', author: 'Ian Panelo', max: 1200, crop: { left: 300, top: 900, width: 2400, height: 3000 } },
  { out: 'products/fragrancia-frasco-fosco', id: 34089130, page: 'https://www.pexels.com/photo/minimalist-close-up-of-transparent-perfume-bottle-34089130/', author: 'Ahimsa', max: 1600 },
  { out: 'products/fragrancia-ambar', id: 12146871, page: 'https://www.pexels.com/photo/a-bottle-of-perfume-on-a-white-surface-12146871/', author: 'Rendy Ramdani', max: 1600 },

  // Serviços
  { out: 'services/otica-ajustes', id: 5715905, page: 'https://www.pexels.com/photo/crop-man-fixing-broken-eyeglasses-5715905/', author: 'Ksenia Chernaya', max: 2000 },
  { out: 'services/joalheria-bancada', id: 6262846, page: 'https://www.pexels.com/photo/man-people-woman-art-6262846/', author: 'Tima Miroshnichenko', max: 2000 },
  { out: 'services/relojoaria-mecanismo', id: 8327870, page: 'https://www.pexels.com/photo/hands-fixing-watch-mechanism-8327870/', author: 'Tima Miroshnichenko', max: 1800 },
  { out: 'services/ferramentas-precisao', id: 8327720, page: 'https://www.pexels.com/photo/a-photo-of-watchmakers-tools-8327720/', author: 'Tima Miroshnichenko', max: 2000 },

  // Quem somos
  { out: 'about/joias-em-tecido', id: 34608293, page: 'https://www.pexels.com/photo/elegant-bowl-of-jewelry-on-soft-fabric-34608293/', author: 'oceanofstars', max: 1800 },
  { out: 'about/retrato-armacao-cristal', id: 7023361, page: 'https://www.pexels.com/photo/man-in-brown-hoody-wearing-eyeglasses-7023361/', author: 'cottonbro studio', max: 1800 },

  // Instagram (composição institucional ilustrativa)
  { out: 'instagram/retrato-masculino', id: 26698084, page: 'https://www.pexels.com/photo/portrait-of-man-in-t-shirt-and-with-eyeglasses-26698084/', author: 'Mohsin Mirza', max: 1400 },
  { out: 'instagram/colar-retrato', id: 30360479, page: 'https://www.pexels.com/photo/moody-portrait-of-a-woman-in-gold-jewelry-30360479/', author: 'Julia Iskova', max: 1400 },
  { out: 'instagram/brinco-escultural', id: 31285201, page: 'https://www.pexels.com/photo/elegant-gold-earring-on-a-woman-s-ear-31285201/', author: 'Hashtag Melvin', max: 1400 },
  { out: 'instagram/oculos-sol-pb', id: 10882421, page: 'https://www.pexels.com/photo/grayscale-photograph-of-sunglasses-10882421/', author: 'Hamza Nouasria', max: 1400 },
  { out: 'instagram/armacoes-amarelo', id: 28834289, page: 'https://www.pexels.com/photo/minimalist-eyewear-on-yellow-background-28834289/', author: 'GlassesShop', max: 1400 },
  { out: 'instagram/aneis-mao', id: 18344078, page: 'https://www.pexels.com/photo/golden-rings-on-hand-18344078/', author: 'Tibor Szabo', max: 1400 },

  // Chamada final
  { out: 'cta/retrato-oculos-sol', id: 24018697, page: 'https://www.pexels.com/photo/woman-in-sunglasses-and-black-camisole-24018697/', author: 'Andrea Musto', max: 2000 },
];
