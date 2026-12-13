# Validação de conteúdo — Celes Ótica, Joias e Relógios

Lista do que precisa ser **confirmado pela Celes** antes da publicação oficial. Os dados vieram do
briefing e de fontes públicas (Instagram, Linktree, diretório eNoroeste, Rádio Nativa, Google Maps,
cadastro de CNPJ). Nada foi inventado, mas fonte pública não é confirmação.

**Como usar**: percorra a lista com a Celes. Para cada item confirmado, ajuste o dado no arquivo indicado
e mude a marcação (`verified: true`, `status: 'confirmado'` ou `illustrative: false`). O build de produção
(`PUBLIC_SITE_MODE=production`) mostra no terminal tudo o que ainda falta.

Legenda:
- **Bloqueia**: o build de produção falha enquanto o item não for resolvido.
- **Some**: em produção o item é ocultado automaticamente se não for confirmado (na prévia aparece com
  a etiqueta "a confirmar").
- **Recomendado**: não trava o site, mas afeta qualidade, SEO ou segurança jurídica.

---

## 1. Identidade

- [ ] **Logomarca oficial em arquivo** · *Bloqueia*
  O site usa uma assinatura tipográfica **provisória** ("Celes." com ponto dourado), que não é a marca.
  Pedir o arquivo vetorial (SVG, PDF ou AI) com versões para fundo claro e escuro, e o símbolo para o favicon.
  Onde: `src/assets/brand/logo.svg` e `logo-negativo.svg` (ver README › Logomarca).
- [ ] **Favicon e imagem de compartilhamento** · *Recomendado*
  São provisórios (quadrado grafite com "C" e traço dourado; arte só tipográfica). Refazer com a marca
  oficial: `npm run favicons` e `npm run og`.
- [ ] **Título do topo** · *Recomendado*
  O site usa "Seu olhar vale *ouro*.", uma variação do slogan "Aqui você vale ouro!" (que também aparece
  no CTA final e no rodapé). A alternativa do briefing é "Seu olhar. Seu estilo. Sua essência.".
  Aprovar um dos dois. Onde: `src/data/company.ts` › `heroCopy`.
- [ ] **Paleta grafite e dourado** · *Recomendado*
  O amarelo vivo (#ffcc00) da versão anterior foi trocado por um **dourado discreto** (#c6a15b, e #7a5c24
  para texto em fundo claro) sobre grafite quente, branco quente e beges. Se a marca oficial tiver cores
  definidas (manual de marca), ajustar os valores em `src/styles/tokens.css`; o teste de contraste avisa
  se alguma combinação ficar ilegível.
- [ ] **Tipografia: circunflexo da Cormorant Garamond** · *Recomendado (decisão de design)*
  Os títulos usam Cormorant Garamond (escolha aprovada). Por desenho da própria fonte, o acento
  circunflexo das minúsculas (ê, â, ô) é alto e estreito, e fica visível em títulos grandes com
  "você", como o slogan "Aqui você vale ouro!" no fim da página e no rodapé. Não é um erro do site:
  o arquivo da fonte é assim, inclusive em versões anteriores. Se incomodar, as saídas são (a) manter;
  (b) trocar a fonte dos títulos por outra serifada elegante com acentos convencionais, como EB Garamond,
  testada sem esse efeito. Onde: `fonts` em `astro.config.mjs`.

## 2. Lojas

| | Loja 01 | Loja 02 |
| --- | --- | --- |
| Endereço no site | Av. Francisco Jalles, 2368 – Centro | Av. Francisco Jalles, 2337 – Centro |
| CEP no site | não exibido | 15700-022 (só nos dados, não confirmado) |
| Telefone no site | (17) 3624-3333 | (17) 3624-3333 |
| Horário no site | seg–sex 08h–18h · sáb 09h–13h | seg–sex 08h–18h · sáb 08h–13h |

- [ ] **Endereços** das duas lojas (número, bairro, complemento) · *Bloqueia*
- [ ] **CEP** · *Bloqueia se mantido sem confirmação*
  Há divergência:
  - nº 2337: o briefing traz **15700-022**; o diretório eNoroeste traz **16703-000**;
  - nº 2368: o Google Maps mostra **15700-026**.

  Confirmar o CEP de cada loja (ou deixar sem CEP). Onde: `src/data/stores.ts` › `postalCode`.
- [ ] **Telefone fixo** · *Bloqueia*
  As duas lojas usam o mesmo número, (17) 3624-3333. Confirmar se é uma linha compartilhada ou se cada
  loja tem a sua.
- [ ] **Horários** · *Bloqueia*
  O briefing indica sábado 09h–13h; o eNoroeste indica 08h–13h para o nº 2337. Confirmar os horários de
  segunda a sábado de cada loja, o domingo (o site diz "fechado") e se há intervalo de almoço.
- [ ] **O que cada loja vende** · *Recomendado*
  O site apresenta as duas lojas sem dividir departamentos. Se, por exemplo, uma for a ótica e a outra a
  joalheria, vale dizer isso nos cartões das lojas (ajuda o cliente e o SEO local).
- [ ] **"A poucos passos uma da outra"** · *Recomendado*
  Dedução a partir dos números (2368 e 2337). Confirmar se as lojas são vizinhas ou ficam em frente uma à
  outra. Onde: `src/data/company.ts` › `aboutCopy`.
- [ ] **Place IDs do Google** · *Some (o link "Avaliações no Google"); recomendado para mapas e rotas*
  Encontrados: Loja 01 `ChIJJSj1E5QvmJQROibEjzkVF3A` · Loja 02 `ChIJ43nfh0MvmJQRGAIGaC0SqJA`.
  Confirmar que correspondem às fichas oficiais da Celes no Google (e se as duas lojas têm perfil próprio).
  Sem a validação, mapas e rotas usam o endereço e o link "Avaliações no Google" **não aparece** em
  produção (na prévia aparece com "a confirmar"). Onde: `src/data/stores.ts` › `placeId` + `verified.placeId`.
- [ ] **Fotos das fachadas** · *Recomendado*
  Não há fotos reais das lojas. Cada cartão de loja já tem o espaço reservado (na prévia, "Foto da
  fachada · em breve"; em produção o espaço só aparece com foto). Enviar uma foto horizontal de cada
  fachada. Onde: `src/assets/images/stores/` + campo `photo` em `src/data/stores.ts`.
- [ ] **Mapa com as duas lojas marcadas** · *Recomendado (decisão)*
  Hoje o mapa incorporado mostra uma loja por vez (abas e "Ver no mapa"). Mostrar os dois marcadores no
  mesmo mapa exige a Maps JavaScript API: conta no Google Cloud com faturamento (há cota gratuita
  mensal), chave restrita ao domínio e liberação de scripts do Google na política de segurança do site.
  Decidir se vale o custo e a manutenção (detalhes no README › Google Maps).

## 3. WhatsApp e redes

- [ ] **Número da ótica: (17) 99602-2120** · *Bloqueia*
  No Linktree o link está **malformado** (`wa.me/55017996022120`, com um zero a mais). O site usa o formato
  correto `5517996022120`. Confirmar o número e **corrigir o Linktree**.
- [ ] **Número de joias, relógios e perfumes: (17) 99661-8711** · *Bloqueia*
- [ ] **Divisão do atendimento** · *Recomendado*
  Ótica → 99602-2120; joias, relógios **e perfumes** → 99661-8711. Confirmar especialmente a perfumaria.
- [ ] **Facebook** (`facebook.com/otica.celes`) · *Some*
  Encontrado no eNoroeste. Só aparece no rodapé se confirmado que a página é oficial e ativa.
- [ ] **Publicações reais do Instagram** · *Recomendado*
  A seção Instagram usa imagens de banco que levam ao perfil @otica_celes_jales. Escolher 6 publicações
  (de preferência fotos próprias) e autorizar o uso das imagens. Onde: `src/data/social.ts`.
- [ ] **Unidades em Votuporanga e Santa Fé do Sul** · *Recomendado*
  O perfil @oticacelesvotuporanga diz "Lojas em Votuporanga, Jales e Santa Fé do Sul". Confirmar se é a
  mesma empresa ou rede, ou um nome igual sem relação. Isso afeta os dados estruturados (`Organization`),
  as buscas pela marca e a possibilidade de citar as outras cidades. Hoje o site fala só das duas lojas de
  Jales.

## 4. Empresa e história ("Quem somos")

- [ ] **Registro empresarial em 1999** · *Bloqueia* (o texto cita o ano)
  O cadastro de CNPJ indica abertura em 22/10/1999. O site diz "tem registro empresarial desde 1999", e não
  "fundada em". Se a marca for mais antiga ou tiver outra história, ajustar o texto.
  Onde: `src/data/company.ts` › `registeredSince` e `aboutCopy`.
- [ ] **Reinauguração em junho de 2022** · *Some*
  Noticiada pela Rádio Nativa (23 de junho). Confirmar data e o que foi reinaugurado (loja, reforma,
  mudança de endereço).
- [ ] **Razão social e CNPJ** · *Recomendado*
  Celes & Cia Ltda, CNPJ 03.489.284/0001-10, associado ao nº 2337. Confirmar se é a empresa das duas lojas
  ou se há CNPJs distintos. Confirmados, entram nos dados estruturados (`legalName`) e na política de
  privacidade (identificação do controlador, recomendada pela LGPD).
- [ ] **História da marca** · *Recomendado*
  Se a Celes quiser contar a origem (fundadores, nome, marcos), o "Quem somos" ganha força. Só com
  informações fornecidas por ela.

## 5. Departamentos

- [ ] **Ótica**: óculos de grau, óculos de sol, armações, lentes · *confirmado* pelo briefing e pela bio.
- [ ] **Subcategorias de Joias**: anéis, alianças, colares, brincos, pulseiras, correntes · *Bloqueia*
- [ ] **Subcategorias de Relógios**: masculinos, femininos, clássicos, contemporâneos · *Bloqueia*
- [ ] **Subcategorias de Perfumes**: masculinos, femininos, presentes · *Bloqueia*
  As subcategorias vieram do briefing como sugestão. Confirmar ou ajustar. Onde: `src/data/departments.ts`
  › `categories` + `categoriesVerified`.
- [ ] **Marcas trabalhadas** · *Recomendado*
  O site não cita nenhuma marca. Se a Celes quiser destacar marcas de óculos, relógios ou perfumes, é preciso
  a lista e a autorização de uso dos nomes e logos.

## 6. Serviços e diferenciais

Todos estão como **pendentes**: na prévia aparecem com "a confirmar"; em produção, **somem** até serem
confirmados. Onde: `src/data/services.ts`.

Os textos foram encurtados e escritos sem promessas (prazos, garantias, valores). Nomes como aparecem
no site:

**Ótica**
- [ ] Escolha da armação: orientação para encontrar o formato e o tamanho certos para o rosto
- [ ] Escolha das lentes: explicação sobre tipos de lente e tratamentos, a partir da receita
- [ ] Montagem de lentes
- [ ] Ajustes de armações: ajustes para melhorar o encaixe dos óculos

**Joalheria**
- [ ] Encomendas e personalização: "consulte as possibilidades para alianças e pingentes"
- [ ] Reparos em joias: "consulte os serviços disponíveis" (confirmar quais: consertos, soldas, ajuste de
  tamanho)

**Relojoaria**
- [ ] Troca de bateria: "atendimento para relógios compatíveis"
- [ ] Ajuste de pulseira: ajuste de tamanho e troca de pulseiras
- [ ] Manutenção: avaliação e encaminhamento de reparos

**Diferenciais** (na prévia aparecem num quadro à parte, "Em validação com a Celes"; em produção só
aparecem os confirmados, com o título "Diferenciais")
- [ ] **Laboratório óptico digital**: o Instagram tem um destaque "Lab Digital", sem descrição. Confirmar se
  a Celes tem laboratório próprio e o que ele faz.
- [ ] **Fabricação própria de joias**: levantado em pesquisa, sem confirmação.
- [ ] **Envio para todo o Brasil**: a bio do Instagram diz "Enviamos pra todo Brasil". Confirmar
  departamentos, formas de envio e pagamento. Também controla a pergunta frequente sobre envios.

> O site **não** anuncia exames de vista, consultas ou qualquer procedimento clínico, e não deve anunciar.

## 7. Mostruário (produtos)

- [ ] **Substituir os 13 produtos demonstrativos** · *Bloqueia*
  Todos os itens de `src/data/products.ts` são ilustrativos (fotos de banco, referências `DEMO-01` a
  `DEMO-13`). Para cada produto real: nome, departamento, subcategoria, descrição verdadeira, código de
  referência, foto própria e, se a loja quiser, preço. Sem preço, aparece "Consulte o valor".
  Sugestão: começar com 9 a 15 peças de destaque e atualizar periodicamente.
- [ ] **Política de preços** · *Recomendado*
  Decidir se o site mostra preços ou mantém "Consulte o valor" em tudo (padrão atual, recomendado para
  joias e relógios).

## 8. Perguntas frequentes

As respostas são montadas a partir dos dados acima. Cada pergunta só aparece em produção quando os dados de
que depende estão confirmados.

- [ ] Onde ficam as lojas? (depende dos endereços)
- [ ] Como falar pelo WhatsApp? (depende dos números)
- [x] O que a Celes vende? (briefing)
- [x] Como consultar o preço de um produto? (funcionamento do site)
- [ ] Quais são os horários? (depende dos horários)
- [ ] A Celes envia para outras cidades? (depende do envio; na prévia a resposta aparece marcada "a confirmar")
- [ ] Quais serviços estão disponíveis? (depende de ao menos um serviço confirmado)

Sugestão: perguntar à Celes quais dúvidas mais chegam pelo WhatsApp (formas de pagamento, prazo de lentes,
garantia, trocas) e acrescentar com as respostas dela.

## 9. Imagens e direitos

- [ ] **Fotos de banco (Pexels)** · *Recomendado*
  Todas as 32 fotos são do Pexels, licença gratuita para uso comercial (lista e autores em
  `src/assets/images/CREDITS.md`). Pontos de atenção:
  - as pessoas nas fotos são modelos: não são clientes nem funcionários da Celes, e o site não pode
    sugerir o contrário;
  - nas fotos de relógio (Pexels 3656125, produto demonstrativo, e 8533465, imagem do departamento
    Relógios) há inscrições pequenas nos mostradores. Não são legíveis no tamanho exibido, mas o ideal é
    trocar por fotos próprias, sobretudo a do departamento, que continua em produção;
  - as fotos dos produtos demonstrativos saem junto com os produtos.
- [ ] **Fotos próprias** · *Recomendado*
  Prioridade: fachadas, interior das lojas, equipe (com autorização de imagem), vitrine e produtos reais.
- [ ] **Fotos de "Quem somos"** · *Recomendado (o build de produção avisa)*
  As duas fotos da seção são de banco de imagens e aparecem com a legenda "Imagens ilustrativas" também
  em produção, para não sugerir que os modelos são da Celes. Trocar por fotos da equipe, da fachada ou do
  interior. Onde: `src/data/company.ts` › `aboutCopy.photos` (marcar `illustrative: false`).
- [ ] **Autorização de uso de imagem** · *Recomendado*
  Para fotos de clientes ou funcionários, termo de autorização assinado.

## 10. Domínio, Google e jurídico

- [ ] **Domínio** · *Bloqueia* (o build exige `PUBLIC_SITE_URL` com https)
  Em negociação. Sugestão: registrar no CNPJ da Celes, no Registro.br.
- [ ] **Perfil da Empresa no Google** · *Recomendado*
  Conferir se as duas lojas têm perfil próprio, verificado, com nome, endereço, telefone e horários
  **idênticos** aos do site. Incluir o link do site depois da publicação.
- [ ] **Google Analytics** · *Recomendado*
  Decidir se haverá medição. Se sim, criar a propriedade GA4 na conta da Celes e informar o ID
  (`PUBLIC_GA_MEASUREMENT_ID`). O banner de consentimento só aparece nesse caso.
- [ ] **Política de privacidade** · *Recomendado*
  Revisar com a Celes (e, se possível, com o contador ou advogado): identificação do responsável (razão
  social e CNPJ), canal para pedidos sobre dados pessoais (um e-mail ajuda) e data de atualização.
  Onde: `src/pages/privacidade.astro`.
- [ ] **Autorização de publicação** · *Bloqueia*
  Nada foi publicado. A versão oficial só deve ir ao ar com a aprovação da Celes.
