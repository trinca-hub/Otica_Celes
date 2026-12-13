# SEO local — Celes Ótica, Joias e Relógios

Estratégia para a Celes aparecer quando alguém em Jales e região procura ótica, joalheria, relojoaria ou
perfumaria, e para dominar as buscas pela própria marca.

> Não há dados de volume de busca neste documento: as palavras-chave abaixo vêm da intenção de busca de
> um comércio local desse tipo. Depois da publicação, o Search Console mostra as consultas reais. Use-as
> para ajustar textos a cada trimestre.

---

## 1. Cenário

- **Hoje a Celes não tem site.** A presença digital é Instagram (@otica_celes_jales), Linktree e WhatsApp.
  Uma busca pela marca não leva a nenhuma página própria.
- **Concorrência local sem site**: a pesquisa preliminar encontrou óticas da mesma avenida, como a
  Comphoto (Av. Francisco Jales, 2315, que divulga "laboratório próprio") e o Centro Ótico, operando
  também só por Instagram e WhatsApp. Um site rápido, com dados estruturados e Perfil da Empresa bem
  cuidado, é um diferencial real e de baixo custo.
- **Risco de confusão de marca**: existe o perfil @oticacelesvotuporanga ("Lojas em Votuporanga, Jales e
  Santa Fé do Sul"). Se for a mesma empresa, o site pode incorporar as outras unidades. Se não for, os
  dados estruturados e a consistência de NAP (nome, endereço, telefone) são o que separa as duas marcas
  para o Google. Ver CONTENT_VALIDATION.md, item 3.
- **A grafia muda conforme a fonte**: "Jalles" (nome oficial da avenida, usado no site) e "Jales" (cidade,
  e às vezes a avenida em diretórios). O Google entende as duas. O site usa a grafia oficial e cita a cidade
  separadamente.

## 2. O que já está implementado

| Item | Como está |
| --- | --- |
| Título | `Celes Ótica, Joias e Relógios \| Ótica em Jales – SP` |
| Meta description | Texto do briefing: "Conheça a Celes Ótica, Joias e Relógios em Jales-SP. Explore nossos produtos, encontre nossas duas lojas e fale com nossa equipe pelo WhatsApp." |
| Idioma | `lang="pt-BR"`, `og:locale=pt_BR` |
| Canonical | absoluto, a partir de `PUBLIC_SITE_URL` |
| Open Graph / Twitter | título, descrição e imagem 1200×630 (`public/og-image.jpg`) |
| Cabeçalhos | 1 H1 (marca + cidade + slogan), H2 por seção, H3 por departamento, serviço e loja |
| Dados estruturados (JSON-LD) | `Organization`, `WebSite` e duas `Store` (Loja 01 e Loja 02) com endereço, telefone, horários (`openingHoursSpecification`), `hasMap`, `parentOrganization` e `sameAs` (Instagram) |
| Sitemap | `sitemap-index.xml` com `/` e `/privacidade/` (sem a 404) |
| robots.txt | prévia: sem sitemap e com `noindex` no HTML e no cabeçalho; produção: liberado, com sitemap |
| Imagens | `alt` descritivo, AVIF/WebP, tamanhos responsivos, largura/altura fixas (sem deslocamento de layout) |
| Desempenho (Lighthouse, prévia, 04/12/2026) | celular: Desempenho 98, Acessibilidade 100, Boas práticas 100; computador: 100/100/100. LCP 2,3 s (celular) / 0,5 s (computador), CLS 0 / 0,002. SEO 69 apenas pelo `noindex` proposital da prévia (único item reprovado). |

Deixados de fora de propósito:
- **Product/Offer**: sem preços nem estoque reais, marcar produtos seria enganoso e pode gerar ação manual.
- **AggregateRating/Review**: avaliações só podem vir do Google. Não há depoimentos no site.
- **FAQPage**: desde 2023 o Google só exibe esse resultado para sites governamentais e de saúde. As
  perguntas continuam úteis para o usuário e como texto da página.
- **`geo` e `legalName`**: entram quando coordenadas e razão social forem confirmadas.

## 3. Mapa de palavras-chave por seção

Os termos aparecem nos textos de forma natural, sem lista de cidades nem repetição forçada.

| Intenção | Termos | Onde o site responde |
| --- | --- | --- |
| Marca | celes jales, ótica celes, celes ótica joias e relógios, celes jales whatsapp | Título, H1, logo, JSON-LD `Organization`, rodapé |
| Ótica (principal) | ótica em jales, ótica jales sp, óculos de grau jales, óculos de sol jales, armações, lentes | Título ("Ótica em Jales – SP"), H1, topo, Departamentos (Ótica), Serviços (Ótica), FAQ |
| Joalheria | joalheria em jales, alianças jales, joias em ouro jales, presente joia jales | Departamentos (Joias e subcategorias), mostruário, Serviços (Joalheria) |
| Relojoaria | relojoaria jales, relógios masculinos e femininos jales, troca de bateria de relógio jales | Departamentos (Relógios), Serviços (Relojoaria) |
| Perfumaria | perfumes jales, perfumaria jales, presente perfume | Departamentos (Perfumes) |
| Localização | ótica avenida francisco jalles, ótica centro de jales, loja de relógios centro jales | Lojas (endereços, mapa, "Como chegar"), JSON-LD `Store`, FAQ |
| Transação | ótica jales whatsapp, consultar preço de óculos, horário ótica jales | Botões de WhatsApp por departamento, "Consulte o valor", horários com status "aberta agora" |

**Quando houver dados confirmados, aproveite**: nomes das marcas trabalhadas ("óculos Ray-Ban em Jales"
etc., só com autorização), serviços confirmados (laboratório digital, conserto de joias), envio para todo o
Brasil e as outras cidades, se a rede for confirmada.

## 4. Perfil da Empresa no Google (o fator mais importante)

Para buscas locais com mapa, o Perfil da Empresa pesa mais que o site. O site reforça o perfil e o perfil
manda tráfego para o site.

1. **Um perfil por loja**, cada um verificado e com o endereço exato. Não criar perfis duplicados; se
   houver, pedir a remoção ou a fusão.
2. **Nome**: exatamente o nome usado na fachada ("Celes Ótica, Joias e Relógios"). Não acrescentar
   palavras-chave ao nome: isso viola as diretrizes e pode suspender o perfil.
3. **Categorias**: principal "Ótica" na loja de óculos; "Joalheria" como principal na outra, se for o caso.
   Secundárias conforme o que cada loja realmente vende ("Loja de relógios", "Loja de perfumes", "Relojoeiro"
   se houver serviço).
4. **NAP idêntico ao site**: nome, endereço (com o CEP confirmado), telefone e horários iguais nos dois
   lugares. Corrigir também o eNoroeste e o Linktree.
5. **Site**: em cada perfil, link para a home com UTM, para separar esse tráfego no Analytics:
   `https://<domínio>/?utm_source=google&utm_medium=organic&utm_campaign=perfil-loja-01` (e `loja-02`).
   O canonical do site evita conteúdo duplicado.
6. **WhatsApp e agendamento**: preencher o botão de mensagem com o número do departamento da loja.
7. **Fotos**: fachada (de dia, mostrando o número), interior, vitrine, equipe e produtos. Atualizar todo mês.
8. **Avaliações**: pedir avaliação depois da venda (link curto do perfil no WhatsApp e em um cartão no
   balcão) e responder a todas, inclusive as negativas, com educação e rapidez. Nunca oferecer brinde em
   troca de avaliação.
9. **Postagens**: novidades e campanhas (Dia das Mães, Namorados, Natal) também como posts no perfil,
   reaproveitando o conteúdo do Instagram.
10. **Horários especiais**: cadastrar feriados com antecedência. O site avisa que os horários podem mudar
    em feriados.
11. Depois de validados, copiar os **Place IDs** para `src/data/stores.ts`: os botões "Como chegar" e
    "Avaliações no Google" passam a abrir a ficha exata.

## 5. Google Search Console

1. Criar a propriedade **de domínio** (verificação por registro DNS TXT), que cobre http/https e www.
2. Enviar `https://<domínio>/sitemap-index.xml`.
3. Inspecionar a home e pedir a indexação.
4. Acompanhar mensalmente: **Desempenho** (consultas e cliques, para descobrir termos novos),
   **Páginas** (erros de indexação) e **Core Web Vitals**.
5. Conectar ao GA4 (Administrador › Vinculações do Search Console).

## 6. GA4: conversões

Se a Celes optar pela medição (`PUBLIC_GA_MEASUREMENT_ID`), o site envia os eventos abaixo, só depois do
consentimento e sem dados pessoais (lista completa no README).

**Marcar como eventos-chave (conversões)**:
- `whatsapp_department_select`: escolheu ótica ou joalheria no seletor;
- `whatsapp_click` com `source = product_card` ou `product_modal`: consulta de produto;
- `directions_click`: pediu rota para uma loja;
- `phone_click`: tocou para ligar.

**Relatórios úteis**:
- produtos mais vistos (`product_view` por `product_id`) e mais consultados (`whatsapp_click` por
  `product_id`): orientam a vitrine e o Instagram;
- departamento mais procurado (`catalog_filter`, `department_click`);
- loja que gera mais rotas (`directions_click` por `store`);
- tráfego do Perfil da Empresa (campanha `perfil-loja-01/02`) × Instagram × busca orgânica.

Dimensões personalizadas a criar no GA4 (escopo de evento): `source`, `department`, `product_id`,
`channel`, `store`, `category`.

## 7. Citações e links locais

- **Instagram**: link da bio apontando para o site (ou Linktree atualizado com o site em primeiro lugar).
- **Linktree**: corrigir o link da ótica (`wa.me/55017996022120` → `wa.me/5517996022120`).
- **Diretórios**: eNoroeste e outros guias regionais com NAP idêntico ao site (o eNoroeste tem CEP
  divergente).
- **Imprensa local**: matérias como a da reinauguração (Rádio Nativa) podem linkar o site. Vale pedir em
  inaugurações, campanhas e ações na cidade.
- **Fornecedores e marcas**: algumas marcas de óculos e relógios listam revendedores autorizados com link.

## 8. Próximos passos de conteúdo (após a publicação)

O site é one-page de propósito: concentra autoridade em uma URL e responde ao que o cliente local precisa.
Para crescer depois, **com conteúdo real**:

1. Trocar os produtos ilustrativos por peças reais, renovando a vitrine todo mês.
2. Fotos próprias das lojas e da equipe (aumentam a confiança e o tempo na página).
3. Se a rede Votuporanga/Santa Fé do Sul for confirmada: uma seção ou página por cidade, com NAP e
   `Store` próprios.
4. Se houver demanda (ver Search Console): páginas de departamento (`/alianças/`, `/relogios/`) com
   produtos reais, perguntas específicas e fotos próprias. Evitar páginas finas, só com palavras-chave.

## 9. Rotina mensal (15 minutos)

- [ ] Search Console: consultas novas e erros de indexação.
- [ ] GA4: conversões por canal e produtos mais consultados.
- [ ] Perfil da Empresa: responder avaliações, publicar 1 ou 2 posts, subir fotos novas.
- [ ] Site: atualizar vitrine e horários especiais.
