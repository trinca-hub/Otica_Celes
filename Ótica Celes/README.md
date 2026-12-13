# Celes Ótica, Joias e Relógios — site institucional

Site one-page da Celes (Jales – SP): duas lojas na Avenida Francisco Jalles, atendimento por WhatsApp
separado por departamento, mostruário com "Consulte o valor", serviços, lojas com mapa, Instagram e
perguntas frequentes.

- **Estático**: Astro 7 + TypeScript, sem banco de dados, backend, login ou loja virtual.
- **Dados em arquivos**: todo o conteúdo comercial fica em `src/data/*.ts`.
- **Duas formas de build**: *prévia* (demo, não indexável) e *produção* (oficial). O build de produção
  **falha** enquanto houver conteúdo demonstrativo ou não confirmado (ver [Prévia × produção](#prévia--produção)).

> Situação atual: **prévia de apresentação**. As fotos são de banco de imagens (Pexels), os produtos
> são ilustrativos e vários dados aguardam confirmação da Celes. Lista completa em
> [CONTENT_VALIDATION.md](CONTENT_VALIDATION.md). A logomarca oficial ainda não foi entregue: o site usa
> uma assinatura tipográfica provisória.

---

## Sumário

1. [Requisitos e instalação](#requisitos-e-instalação)
2. [Comandos](#comandos)
3. [Variáveis de ambiente](#variáveis-de-ambiente)
4. [Prévia × produção](#prévia--produção)
5. [Estrutura do projeto](#estrutura-do-projeto)
6. [Como editar o conteúdo](#como-editar-o-conteúdo)
7. [Analytics e consentimento](#analytics-e-consentimento)
8. [Publicação](#publicação)
9. [Domínio, Search Console e Perfil da Empresa](#domínio-search-console-e-perfil-da-empresa)
10. [Qualidade: testes e auditorias](#qualidade-testes-e-auditorias)
11. [Segurança](#segurança)
12. [Manutenção](#manutenção)

---

## Requisitos e instalação

- Node.js **20.19 ou mais recente** (desenvolvido com Node 24 / npm 11).
- Para os testes de ponta a ponta: Microsoft Edge ou Google Chrome instalado (ou os navegadores do Playwright).

```bash
npm install
cp .env.example .env      # opcional na prévia; obrigatório para produção
npm run dev               # http://localhost:4321
```

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento com recarga automática. |
| `npm run build` | Gera o site estático em `dist/` (inclui `sitemap-index.xml`, `robots.txt` e `_headers`). |
| `npm run preview` | Serve o `dist/` localmente em `http://localhost:4321`. |
| `npm run check` | Verificação de tipos (astro check). |
| `npm run lint` | ESLint (TypeScript + Astro). |
| `npm run test` | Testes unitários (Vitest). |
| `npm run test:e2e` | Testes de ponta a ponta (Playwright) contra o `preview`. Rode `npm run build` antes. |
| `npm run validate` | Tudo acima em sequência. |
| `npm run screenshots -- <pasta> [url] [larguras]` | Capturas de página inteira em `reports/screenshots/<pasta>/`. Padrão: 320 a 1920 px. |
| `npm run og` | Gera `public/og-image.jpg` (imagem de compartilhamento). Requer `npm run build` antes; depois, rode o build de novo. |
| `npm run favicons` | Gera `favicon.ico` e `apple-touch-icon.png` a partir de `public/favicon.svg`. |
| `npm run images` | Baixa e trata as fotos **demonstrativas** do Pexels (manifesto em `scripts/photo-manifest.mjs`). Não é usado para fotos reais. |

## Variáveis de ambiente

Todas são públicas (vão para o navegador). Defina em `.env` localmente ou no painel da hospedagem.

| Variável | Padrão | Uso |
| --- | --- | --- |
| `PUBLIC_SITE_MODE` | `demo` | `demo` = prévia (noindex, etiquetas "Ilustrativo", itens pendentes visíveis com "a confirmar"). `production` = site oficial. |
| `PUBLIC_SITE_URL` | `http://localhost:4321` | Domínio final, com `https://` e sem barra no fim. Gera canonical, Open Graph, sitemap e dados estruturados. |
| `PUBLIC_GA_MEASUREMENT_ID` | vazio | ID do Google Analytics 4 (`G-XXXXXXX`). Vazio = nenhum script de medição e nenhum banner de cookies. |
| `PUBLIC_GOOGLE_MAPS_EMBED_KEY` | vazio | Chave opcional da Maps Embed API. Vazio = mapa incorporado pelo endereço, sem chave. |

## Prévia × produção

**Prévia (`demo`)**, o modo padrão:

- `<meta name="robots" content="noindex, nofollow">`, `X-Robots-Tag` no `_headers` e `robots.txt` sem sitemap;
- faixa "Prévia de apresentação" no topo, etiquetas "Ilustrativo" nas peças e "a confirmar" em serviços,
  linha do tempo, perguntas e "Avaliações no Google" que ainda dependem da Celes;
- nas lojas sem foto de fachada aparece o espaço reservado "Foto da fachada · em breve".

**Produção (`PUBLIC_SITE_MODE=production`)**:

- o site fica indexável, com sitemap no `robots.txt`;
- serviços, diferenciais, perguntas e marcos da linha do tempo **não confirmados somem automaticamente**;
- "Avaliações no Google" só aparece para a loja com Place ID validado, e o espaço da foto de fachada só
  aparece quando houver foto;
- o build roda a trava `src/utils/content-guard.ts` e **para com erro** se houver:
  - `PUBLIC_SITE_URL` sem `https://`;
  - logomarca oficial ausente em `src/assets/brand/`;
  - qualquer produto com `illustrative: true`;
  - endereço, telefone, horário ou CEP de loja com `verified: false`;
  - número de WhatsApp não confirmado;
  - subcategorias de departamento não confirmadas;
  - ano de registro citado em "Quem somos" sem confirmação.

  Itens que apenas somem (serviços pendentes, Place ID não validado, Instagram sem posts reais) e as fotos
  ilustrativas de "Quem somos" (exibidas com a legenda "Imagens ilustrativas") geram avisos.

Ou seja: não é possível publicar conteúdo fictício por descuido. Para liberar a produção, resolva os itens
de [CONTENT_VALIDATION.md](CONTENT_VALIDATION.md) e mude as marcações nos arquivos de dados.

## Estrutura do projeto

```
src/
  config/site.ts        modo, URL, GA4, Maps (lê as variáveis PUBLIC_*)
  data/                 ÚNICA fonte do conteúdo comercial
    company.ts          nome, slogan, textos do topo, "Quem somos", CTA final, fatos da empresa
    contacts.ts         WhatsApp por departamento e mensagens iniciais
    stores.ts           as duas lojas: endereço, telefone, horários, Place ID, foto da fachada
    departments.ts      os 4 departamentos e subcategorias
    products.ts         mostruário
    services.ts         serviços e diferenciais
    faq.ts              perguntas frequentes (respostas montadas a partir dos outros dados)
    social.ts           Instagram, Facebook e publicações em destaque
    navigation.ts       itens do menu
  types/content.ts      tipos e convenções (verified / illustrative / status)
  utils/                WhatsApp, Maps, horários, preço, SEO (JSON-LD), imagens, trava de produção
  scripts/              comportamento no navegador (menu, filtros, modal, WhatsApp, mapa, consentimento, eventos)
  components/           uma seção por componente
  layouts/BaseLayout.astro   <head>, SEO, dados estruturados, CSP
  pages/                index, privacidade, 404, robots.txt
  styles/               tokens.css (cores, tipografia, espaçamentos) e base.css
  assets/brand/         logomarca oficial (a ser incluída)
  assets/images/        fotografias (o Astro gera AVIF/WebP e tamanhos responsivos) + CREDITS.md
integrations/headers.mjs   gera dist/_headers (segurança, cache, noindex na prévia)
scripts/                   screenshots, imagem OG, favicons, preparo das fotos demonstrativas
tests/unit, tests/e2e      Vitest e Playwright
```

## Como editar o conteúdo

Depois de qualquer alteração: `npm run build` (o build avisa se algo estiver errado) e publique de novo.

### Logomarca

1. Salve o arquivo **oficial**, sem alterações, em `src/assets/brand/logo.svg` (aceita `.png`/`.webp`;
   prefira vetor).
2. Se houver versão para fundo escuro, salve como `src/assets/brand/logo-negativo.svg`. Sem ela, a versão
   principal é usada também nos fundos escuros: confira o contraste.
3. O cabeçalho, o rodapé, os dados estruturados e a imagem de compartilhamento passam a usar o arquivo
   automaticamente.
4. Favicon: substitua `public/favicon.svg` por um recorte da marca (símbolo ou inicial, fornecido pela
   Celes ou pelo designer dela) e rode `npm run favicons`.
5. Imagem de compartilhamento: `npm run build && npm run og && npm run build`.

### Produtos (mostruário)

Arquivo: `src/data/products.ts`. Fotos: `src/assets/images/products/`.

```ts
{
  id: 'aliancas-ouro-18k-4mm',          // único, sem espaços (vira o link #produto-aliancas-ouro-18k-4mm)
  name: 'Par de alianças em ouro 18k',
  department: 'joias',                  // otica | joias | relogios | perfumes
  category: 'Alianças',                 // subcategoria exibida e usada no filtro
  brand: 'Marca X',                     // opcional, só se confirmada
  description: 'Texto curto e verdadeiro sobre a peça.',
  image: 'aliancas-ouro-18k-4mm.jpg',   // arquivo em src/assets/images/products
  imageAlt: 'Par de alianças douradas lado a lado sobre fundo claro',
  gallery: [{ image: 'aliancas-ouro-18k-4mm-2.jpg', alt: 'Detalhe do acabamento interno' }], // opcional
  reference: 'AL-0042',                 // código interno; vai na mensagem do WhatsApp
  price: 1890,                          // opcional; sem preço aparece "Consulte o valor"
  featured: true,                       // opcional; reservado (hoje não muda o cartão)
  illustrative: false,                  // false para produtos reais
}
```

- A ordem do array é a ordem da vitrine. Em "Todos" aparecem 8 peças (fileiras completas de 2 e 4
  colunas) e o botão "Ver mais peças" mostra o restante (ajuste em `SHOWCASE_INITIAL_COUNT`,
  `src/config/site.ts`).
- Todos os cartões têm o mesmo formato (foto 4:5, categoria, nome, descrição curta e botão "Consultar").
  O botão diz "Consultar no WhatsApp" quando o cartão tem largura para isso (a partir de 15rem, via
  container query) e só "Consultar" nos cartões estreitos; para leitores de tela, o nome da peça vai sempre junto.
- **Filtros em dois níveis**: primeiro o departamento, depois a categoria (as categorias vêm do campo
  `category` dos produtos). Os cartões de "Departamentos" e os links do rodapé ativam o filtro.
- **Link direto para um departamento**: `/?departamento=joias#produtos` abre o mostruário já filtrado
  (ids: `otica`, `joias`, `relogios`, `perfumes`). O rodapé das páginas internas usa esse formato.
- **Fotos**: JPG ou PNG com pelo menos 1600 px no maior lado, proporção próxima de 4:5 (vertical), fundo
  limpo. O site recorta e otimiza sozinho; se o nome do arquivo estiver errado, o build para e avisa qual.
- A mensagem do WhatsApp segue o modelo do briefing: *"Olá! Encontrei este produto no site da Celes e
  gostaria de consultar o valor e a disponibilidade. / Produto: … / Referência: …"*, enviada ao número do
  departamento da peça.
- Não publique preço sem confirmação da loja.

### Fotografias das seções

Cada seção usa arquivos fixos em `src/assets/images/<pasta>/`. Para trocar, substitua o arquivo **mantendo o
mesmo nome** (ou edite o caminho no componente indicado):

| Seção | Arquivos | Onde está o caminho |
| --- | --- | --- |
| Topo | `hero/retrato-oculos-dourado.jpg`, `hero/detalhe-argolas.jpg` | `src/components/Hero.astro` |
| Departamentos | `departments/otica.jpg`, `joias.jpg`, `relogios.jpg`, `perfumes.jpg` | `src/data/departments.ts` |
| Serviços | `services/otica-ajustes.jpg`, `joalheria-bancada.jpg`, `relojoaria-mecanismo.jpg` | `src/components/Services.astro` |
| Quem somos | `about/retrato-armacao-cristal.jpg`, `about/joias-em-tecido.jpg` | `aboutCopy.photos` em `src/data/company.ts` |
| Lojas (fachadas) | `stores/<arquivo>` (ainda sem fotos) | campo `photo` de cada loja em `src/data/stores.ts` |
| Instagram | `instagram/*.jpg` | `src/data/social.ts` |
| Contato | `cta/retrato-oculos-sol.jpg` | `src/components/FinalCTA.astro` |

Atualize também o texto alternativo (`alt`) e, se a foto for de terceiros, o `src/assets/images/CREDITS.md`.
Fotos reais da Celes (loja, equipe, vitrine) valorizam muito o site; com elas, retire as menções a
"imagens ilustrativas".

- **Quem somos**: as duas fotos vêm de `aboutCopy.photos` (`file`, `alt`, `illustrative`). A primeira é a
  maior (vertical 4:5); a segunda, 3:4. Ao trocar por fotos da Celes (equipe, fachada, interior), marque
  `illustrative: false`: a legenda "Imagens ilustrativas" some quando nenhuma foto for ilustrativa.
- **Fachadas das lojas**: salve a foto em `src/assets/images/stores/` (crie a pasta; horizontal, de
  preferência 2:1, com pelo menos 1600 px de largura) e informe o nome no campo `photo` da loja em
  `src/data/stores.ts` (ex.: `photo: 'fachada-loja-01.jpg'`). O texto alternativo é gerado a partir do
  endereço.

### Serviços e diferenciais

Arquivo: `src/data/services.ts`. Cada item tem `status: 'pendente' | 'confirmado'`. Só os confirmados
aparecem em produção; um grupo sem nenhum item confirmado some inteiro.
**Não inclua exames de vista, consultas ou procedimentos clínicos.**

### Lojas, horários e telefones

Arquivo: `src/data/stores.ts`.

- `hours`: dias da semana (0 = domingo … 6 = sábado) e horário no fuso de Brasília. O selo
  "Aberta agora · até 18h" é calculado no navegador a partir daqui.
- `phone`: só dígitos, com 55 + DDD (ex.: `551736243333`).
- `postalCode`: inclua só depois de confirmado (hoje há divergência de CEP, ver CONTENT_VALIDATION.md).
- `verified`: marque `true` em cada campo conforme a Celes confirmar.
- `photo`: foto da fachada (opcional; ver "Fotografias das seções").

### WhatsApp

Arquivo: `src/data/contacts.ts`.

- `whatsappChannels`: número de cada atendimento (55 + DDD + número, só dígitos).
- `channelByDepartment`: qual número atende cada departamento (hoje: ótica → (17) 99602-2120;
  joias, relógios e perfumes → (17) 99661-8711).
- `whatsappMessages`: textos iniciais (geral, por canal, produto, serviço, loja).

### Instagram

Arquivo: `src/data/social.ts`.

- Para mostrar publicações reais: salve a imagem (autorizada pela Celes) em `src/assets/images/instagram/`
  e acrescente em `instagramPosts`:
  ```ts
  { url: 'https://www.instagram.com/p/XXXXXXXX/', image: 'nome-do-arquivo.jpg', alt: 'Descrição da imagem' }
  ```
  Use 6 publicações (o mosaico tem duas linhas de três).
- Sem publicações cadastradas, a seção mostra uma composição de imagens que apenas leva ao perfil. Não há
  simulação de curtidas nem de posts.
- Facebook: só aparece no rodapé quando `facebook.verified` for `true`.

### Google Maps e Place IDs

- Sem configuração, rotas ("Como chegar") e mapa funcionam pelo endereço.
- **"Avaliações no Google"** só aparece em produção quando o Place ID da loja estiver validado; na prévia
  aparece marcado "a confirmar". O site nunca exibe notas ou comentários copiados.
- Com o **Place ID** de cada loja validado (`placeId` + `verified.placeId: true` em `stores.ts`), os links
  abrem a ficha exata do Perfil da Empresa no Google. Para conferir um Place ID, use o
  [Place ID Finder](https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder).
- Opcional: `PUBLIC_GOOGLE_MAPS_EMBED_KEY` usa a Maps Embed API oficial (gratuita). Restrinja a chave
  ao domínio do site no Google Cloud Console.
- **Um mapa, duas lojas**: o mapa incorporado mostra uma loja por vez, trocada pelas abas "Loja 01 /
  Loja 02" ou pelo link "Ver no mapa" de cada cartão. Marcar as duas lojas no mesmo mapa exigiria a
  **Maps JavaScript API**: chave com faturamento no Google Cloud, scripts externos do Google e uma CSP
  mais aberta (`script-src`, `connect-src` e `img-src` para `maps.googleapis.com` e `maps.gstatic.com`).
  Como as lojas ficam a poucos metros uma da outra, o mapa com zoom de rua já mostra a vizinhança das
  duas. Se a Celes quiser os dois marcadores, esse é o caminho (decisão registrada em CONTENT_VALIDATION.md).

### Textos

- Topo, "Quem somos" e CTA final: `src/data/company.ts` (`heroCopy`, `aboutCopy`, `finalCtaCopy`).
  O título do topo ("Seu olhar vale *ouro*.") é uma variação do slogan; a alternativa do briefing
  ("Seu olhar. Seu estilo. Sua essência.") está registrada ali.
- Perguntas frequentes: `src/data/faq.ts`. Respostas sobre lojas, horários e WhatsApp são montadas a
  partir dos outros arquivos, para nunca divergirem.
- Política de privacidade: `src/pages/privacidade.astro` (atualize a data em `updated` ao mudar).

### Cores e tipografia

Tudo em `src/styles/tokens.css` (os componentes só usam as variáveis).

- **Paleta**: grafite quente (`--black` #1c1b19), branco quente (`--paper` #faf9f6), beges (`--sand`,
  `--sand-2`) e **dourado discreto** só como detalhe: `--gold` (#c6a15b) em fundos escuros e
  `--gold-ink` (#7a5c24) para texto dourado em fundos claros. O dourado não é usado como cor de texto
  sobre fundo claro (contraste insuficiente). O teste `tests/unit/contrast.test.ts` lê o `tokens.css` e
  falha se algum par de cores usado em texto ficar abaixo do WCAG AA.
- **Fontes** (baixadas no build pela API de fontes do Astro e servidas pelo próprio site):
  - **Cormorant Garamond** (500 e 600, com itálico) nos títulos, a partir de cerca de 1,6 rem;
  - **DM Sans** em todo o resto (textos, botões, rótulos, perguntas da FAQ, nomes de produtos).
  Para trocar, edite `fonts` em `astro.config.mjs` e o pré-carregamento em `src/layouts/BaseLayout.astro`.
- Observação: o circunflexo minúsculo da Cormorant (ê, â, ô) é, por desenho da fonte, alto e estreito.
  Em títulos grandes com "você" isso fica visível; ver CONTENT_VALIDATION.md.

## Analytics e consentimento

Opcional. Só existe se `PUBLIC_GA_MEASUREMENT_ID` estiver definido.

- **Sem ID**: nenhum script do Google, nenhum cookie e nenhum banner (o banner seria decorativo).
- **Com ID**: banner LGPD com "Aceitar" e "Recusar". O Google Analytics só é carregado **depois** do aceite;
  sinais do Google e personalização de anúncios ficam desligados. A escolha pode ser revista em
  "Preferências de cookies", no rodapé. Recusar remove os cookies `_ga`.
- **Nunca** são enviados dados pessoais, números de clientes ou o texto das mensagens.

Eventos enviados (cliques em elementos com `data-track`, parâmetros em `data-track-*`):

| Evento | Quando | Parâmetros |
| --- | --- | --- |
| `whatsapp_click` | abrir o seletor de atendimento ou um link de WhatsApp | `source`, `channel`, `department`, `product_id` |
| `whatsapp_department_select` | escolher o departamento no seletor | `channel` |
| `instagram_click` | qualquer link do Instagram | `source` |
| `directions_click` | "Como chegar" | `store` |
| `phone_click` | link de telefone | `store` ou `source` |
| `product_view` | abrir uma peça | `product_id`, `department` |
| `product_share` | compartilhar uma peça | `product_id` |
| `catalog_filter` | trocar filtro do mostruário | `department`, `category` |
| `service_click` | WhatsApp de um grupo de serviços | `service`, `channel` |
| `store_select` | alternar a loja no mapa (abas ou "Ver no mapa") | `store`, `source` (`tab` ou `card`) |
| `reviews_click` | "Avaliações no Google" | `store` |
| `department_click` | cartão de departamento ("Ver produtos") | `department` |
| `hero_cta` | botão principal do topo | `source` |

Para conferir sem o GA4, abra o site com `?debug_analytics` e veja o console.
No GA4, marque `whatsapp_click`, `whatsapp_department_select`, `directions_click` e `phone_click` como
**eventos-chave** (conversões). Detalhes em [docs/SEO_LOCAL.md](docs/SEO_LOCAL.md).

## Publicação

> **Nada foi publicado.** Publique somente com autorização da Celes. Para a versão oficial, resolva
> antes as pendências de [CONTENT_VALIDATION.md](CONTENT_VALIDATION.md).

O resultado do build é uma pasta estática (`dist/`) que funciona em qualquer hospedagem. Configurações
prontas:

**Cloudflare Pages** ou **Netlify** (recomendados: gratuitos, CDN no Brasil, leem o `_headers` gerado):

| Campo | Valor |
| --- | --- |
| Comando de build | `npm run build` |
| Pasta de saída | `dist` |
| Versão do Node | `NODE_VERSION=22` (ou mais recente) |
| Variáveis | as da tabela [Variáveis de ambiente](#variáveis-de-ambiente) |

**Vercel**: o `vercel.json` já define build, pasta e cabeçalhos de segurança. Na prévia, o `noindex`
vai no HTML (meta robots e robots.txt).

**Prévia para o cliente**: publique com `PUBLIC_SITE_MODE=demo`, de preferência em um endereço
temporário da própria hospedagem (ex.: `celes-previa.pages.dev`). O site não será indexado.

**Versão oficial**: `PUBLIC_SITE_MODE=production` e `PUBLIC_SITE_URL=https://www.dominio-final.com.br`.
O build falha e lista o que falta se o conteúdo ainda não estiver validado.

## Domínio, Search Console e Perfil da Empresa

1. Registre o domínio (sugestão: um `.com.br` curto com "celes" e "jales", registrado no CNPJ da empresa
   no Registro.br).
2. Aponte o DNS para a hospedagem (a hospedagem mostra os registros exatos) e ative HTTPS.
3. Escolha uma versão canônica (com ou sem `www`), redirecione a outra e use-a em `PUBLIC_SITE_URL`.
4. Faça o build de produção e publique.
5. **Google Search Console**: adicione a propriedade de domínio (verificação por DNS) e envie
   `https://<domínio>/sitemap-index.xml`.
6. **Perfil da Empresa no Google** (as duas lojas): coloque o endereço do site no campo "Site" de cada
   perfil e confira se nome, endereço, telefone e horários são **idênticos** aos do site.
7. Instagram e Linktree: atualize o link da bio para o novo domínio (e corrija o link da ótica no Linktree,
   ver CONTENT_VALIDATION.md).

Estratégia de SEO local completa em [docs/SEO_LOCAL.md](docs/SEO_LOCAL.md).

## Qualidade: testes e auditorias

```bash
npm run validate          # check + lint + unit + build + e2e
```

- **Unitários (Vitest, 59 testes)**: links do WhatsApp e codificação da mensagem, rotas do Maps, horários
  com fuso de Brasília, preço, filtros, imagens, contraste das cores da paleta (WCAG), trava de produção
  (incluindo os avisos de Place ID e de fotos ilustrativas), dados estruturados.
- **Ponta a ponta (Playwright, Edge)**: metadados e JSON-LD, ausência de erros no console, ausência de
  rolagem horizontal em 9 larguras (320 a 1920 px), âncoras, menu mobile, filtros (incluindo cartões de
  departamento, `?departamento=` e links do rodapé), modal (Esc, foco, link direto `#produto-<id>`),
  WhatsApp por departamento, seletor flutuante, lojas, mapa e "Ver no mapa", Instagram (nova aba),
  FAQ (com "a confirmar" na prévia), verificação de acessibilidade com axe-core, 404, robots e sitemap. Em outro computador ou CI sem
  Edge: `npx playwright install chromium` e `PW_CHANNEL=chromium`.
- **Lighthouse** (com o `preview` rodando):
  ```bash
  npx -y lighthouse@12 http://localhost:4321/ --form-factor=mobile --output=html --output-path=reports/lighthouse/mobile.html
  npx -y lighthouse@12 http://localhost:4321/ --preset=desktop --output=html --output-path=reports/lighthouse/desktop.html
  ```
  No Windows sem Chrome, aponte `CHROME_PATH` para o `msedge.exe`. Na prévia, a nota de SEO é reduzida
  de propósito pelo `noindex`.

## Segurança

- **Content Security Policy** com hashes, gerada pelo Astro (`security.csp` em `astro.config.mjs`): só
  scripts do próprio site; Google Analytics entra apenas quando há ID; frames apenas do Google Maps.
- Cabeçalhos (via `_headers` ou `vercel.json`): HSTS, `X-Content-Type-Options`, `Referrer-Policy`,
  `Permissions-Policy`, `X-Frame-Options`/`frame-ancestors`, `Cross-Origin-Opener-Policy`.
- Links externos com `rel="noopener noreferrer"`. Sem formulários, cadastros ou coleta de dados pessoais.
- Não coloque atributos `style="…"` nem `<script>` inline nos componentes: a CSP os bloqueia. Use classes
  CSS e scripts em `src/scripts/`.

## Manutenção

- **Rotina**: produtos, horários especiais e publicações do Instagram mudam nos arquivos de `src/data/`.
- **Horários de feriado**: o site avisa que "em feriados os horários podem mudar"; mantenha os horários
  especiais atualizados no Perfil da Empresa no Google.
- **Dependências**: `npm outdated` a cada 3 a 6 meses; atualize, rode `npm run validate` e publique.
- **Revisão anual**: política de privacidade, dados da empresa e fotos.
- **Fotos de banco**: substitua gradualmente por fotos próprias da Celes; mantenha `CREDITS.md` em dia.
