# PRD — Landing page Dra. Camila Rocha (demo de portfólio)

11/12/2026 · Anderson

## Visão geral

Uma landing page de uma página só, para uma nutricionista fictícia, que leva a visitante do primeiro interesse até o clique no WhatsApp. Ela serve de prova de capacidade na proposta para a cliente real: o mesmo layout é reaproveitado depois, trocando cores, textos, fotos e depoimentos.

**Objetivos**

1. Ganhar o trabalho: mostrar, com um link ao vivo, exatamente o que a cliente vai receber.
2. Converter: toda seção termina apontando para o WhatsApp, sem agenda, pagamento ou cadastro.
3. Ser reaproveitável: conteúdo e tema separados do código, para personalizar em horas, não dias.

**Entregáveis**

- Página publicada em URL pública, com aviso discreto de projeto demonstrativo.
- Repositório com código, textos e tema separados.
- 3 prints desktop, 3 prints mobile e um vídeo curto (30–45 s) de navegação.

## Persona fictícia e público-alvo

A página fala em nome da **Dra. Camila Rocha**, nutricionista clínica fictícia, e se dirige a mulheres adultas que querem comer melhor sem dieta restritiva.

| Campo | Definição |
| --- | --- |
| Nome | Dra. Camila Rocha |
| Registro | CRN-X 00000 (placeholder visível, nunca um número real) |
| Foco | Nutrição clínica, reeducação alimentar e saúde da mulher |
| Atendimento | Presencial em consultório + online por vídeo |
| Tom de voz | Acolhedor, claro, sem jargão nem promessas de resultado; frases curtas, segunda pessoa ("você") |
| Público | Mulheres de 25 a 50 anos que já tentaram dietas sem sucesso e procuram acompanhamento |
| Ação desejada | Abrir o WhatsApp com mensagem pronta |

**Regras éticas do conteúdo (Código de Ética do CFN)**

- Nenhuma foto de "antes e depois" e nenhuma promessa de quilos perdidos ou prazos.
- Depoimentos marcados como "exemplo de layout".
- Nada de preços na página; valores são passados no WhatsApp.

## Escopo

O projeto é uma única página estática com 8 seções e navegação por âncoras; tudo que exige servidor fica de fora.

**Dentro do escopo**

- 8 seções: Início, Sobre mim, Serviços, Como funciona, Depoimentos, Dúvidas frequentes, Contato, Redes sociais.
- Menu fixo com rolagem suave e menu hambúrguer no celular.
- Botão flutuante de WhatsApp em todas as telas.
- Fotos do Unsplash otimizadas, com créditos.
- SEO básico, Open Graph e dados estruturados.
- Aviso de projeto demonstrativo no rodapé.

**Fora do escopo**

- Agenda online, pagamento, área do paciente e login.
- Blog ou CMS.
- Formulário de contato com backend (o contato é só WhatsApp).
- Chatbot e integrações de marketing além do link do Instagram.

## Identidade visual

Verde-sálvia sobre fundo areia, com serifa nos títulos e sans-serif no texto, passa cuidado e profissionalismo sem parecer clínica fria. Todas as cores ficam em variáveis CSS para a troca de marca ser imediata.

| Token | Cor | Uso |
| --- | --- | --- |
| `--color-primary` | #7A8F6E (sálvia) | Botões, links, destaques |
| `--color-primary-dark` | #5C6F52 | Hover e texto sobre fundo claro |
| `--color-bg` | #FAF7F2 (off-white) | Fundo principal |
| `--color-surface` | #EFE8DC (areia) | Seções alternadas e cartões |
| `--color-text` | #2F3A2C | Texto principal |
| `--color-muted` | #6B7266 | Texto secundário |
| `--color-whatsapp` | #25D366 | Somente o botão flutuante |

**Tipografia (Google Fonts)**

- Títulos: Fraunces ou Playfair Display, peso 500–600.
- Texto: Inter ou DM Sans, 16–18 px no corpo, altura de linha 1,6.
- Escala: H1 40/56 px (mobile/desktop), H2 28/40 px, H3 20/24 px.

**Elementos**

- Cantos arredondados de 16 px em cartões e 999 px em botões.
- Muito espaço em branco: 80–120 px entre seções no desktop, 56 px no mobile.
- Ícones de traço fino (Lucide ou Phosphor).
- Contraste mínimo AA (4,5:1) em todo texto; a combinação sálvia + branco só em textos grandes ou botões com fonte em negrito.

## Requisitos funcionais por seção

Cada seção tem um papel na jornada até o WhatsApp; os textos abaixo são a copy de exemplo a usar.

### Cabeçalho (fixo)

- Logo em texto "Camila Rocha · Nutricionista" à esquerda; links âncora para as seções; botão "Agendar consulta" à direita.
- No mobile, menu hambúrguer em painel lateral; fecha ao clicar num link ou fora dele.
- Ganha fundo e sombra leve após 40 px de rolagem.

### 1. Início (hero)

- Título: "Alimentação leve, sem dieta da moda."
- Subtítulo: "Acompanhamento nutricional individual para você comer bem, com prazer e sem culpa — presencial ou online."
- CTA principal: "Agendar pelo WhatsApp"; CTA secundário: "Como funciona" (âncora).
- Foto da nutricionista (Unsplash) à direita no desktop, acima do texto no mobile.
- Selo discreto com "CRN-X 00000 · Atendimento online e presencial".

### 2. Sobre mim

- Foto em retrato + texto de 3 parágrafos curtos: quem é, como atende, por que faz.
- Lista de formação com selo "exemplo": graduação em Nutrição, pós em Nutrição Clínica Funcional, especialização em Saúde da Mulher.
- 3 destaques numéricos fictícios e neutros (ex.: "8 anos de atuação", "Atendimento online em todo o Brasil").

### 3. Serviços

- 3 cartões: Consulta avulsa, Retorno, Acompanhamento (mensal ou trimestral).
- Cada cartão: ícone, nome, 2 linhas de descrição, 3 itens do que inclui, botão "Quero saber mais" com mensagem de WhatsApp específica do serviço.
- O cartão de Acompanhamento é o destaque (borda sálvia, selo "Mais escolhido").
- Sem preços.

### 4. Como funciona o atendimento

- 4 etapas numeradas: 1) Contato pelo WhatsApp, 2) Primeira consulta e avaliação, 3) Plano alimentar personalizado, 4) Retornos e ajustes.
- Linha do tempo horizontal no desktop, vertical no mobile.

### 5. Depoimentos

- 3 depoimentos com nome e inicial ("Ana P."), sem foto de rosto; avatar com iniciais.
- Carrossel por arraste no mobile, grade de 3 colunas no desktop.
- Aviso visível: "Depoimentos ilustrativos — na versão final entram relatos reais com autorização das pacientes."

### 6. Dúvidas frequentes

- Acordeão com 6–8 perguntas; um aberto por vez; acessível por teclado (`button` + `aria-expanded`).
- Perguntas sugeridas: atende online? aceita plano de saúde? quanto tempo dura a consulta? preciso levar exames? o plano é restritivo? como funcionam os retornos? atende gestantes?

### 7. Contato

- Bloco final em fundo sálvia com título "Vamos conversar?" e botão grande para o WhatsApp.
- Endereço fictício do consultório, horário de atendimento e mapa estático (imagem) ou só texto.

### 8. Redes sociais e rodapé

- Ícones para Instagram, WhatsApp e e-mail; links abrem em nova aba.
- Rodapé: CRN, créditos das fotos (Unsplash), "Projeto demonstrativo — desenvolvido por Anderson" com link para o portfólio.

### WhatsApp (regra global)

- Link no formato `https://wa.me/55DDDNUMERO?text=` com texto codificado por `encodeURIComponent`.
- Mensagem padrão: "Olá, Dra. Camila! Vi seu site e gostaria de agendar uma consulta."
- Número e mensagens centralizados num único arquivo de configuração.
- Botão flutuante no canto inferior direito, 56 px, aparece após o hero; não cobre o conteúdo do rodapé.

## Diretrizes de imagens (Unsplash)

As fotos vêm do Unsplash, servidas direto do CDN `images.unsplash.com` com parâmetros de tamanho, e cada foto é creditada ao fotógrafo no rodapé. A licença do Unsplash não exige crédito, mas a API exige atribuição com link para o perfil e uso das URLs originais (hotlinking) ([guia de atribuição](https://help.unsplash.com/api-guidelines/guideline-attribution), [guia de hotlinking](https://help.unsplash.com/api-guidelines/more-on-each-guideline/guideline-hotlinking-images)).

**Fotos necessárias**

| Seção | Assunto (termos de busca) | Orientação | Tamanho servido |
| --- | --- | --- | --- |
| Início | mulher sorrindo, jaleco ou roupa clara, consultório iluminado ("nutritionist", "woman doctor portrait") | Retrato | w=900 |
| Sobre mim | mesma modelo ou estilo, em ambiente de trabalho ("woman professional portrait natural light") | Retrato | w=700 |
| Serviços | prato colorido, frutas, mesa clara ("healthy food flat lay") | Paisagem | w=600 |
| Como funciona | consulta com notebook ou caderno ("consultation notebook") | Paisagem | w=800 |
| Contato / fundo | folhas verdes ou cozinha clara, desfocada ("green leaves soft light") | Paisagem | w=1600 |

**Regras para a IA que monta a página**

- Escolher fotos com luz natural, tons quentes e espaço livre para texto; nada de fotos de balança, fita métrica ou corpo "antes e depois".
- A nutricionista do hero e do Sobre mim deve parecer a mesma pessoa (mesmo fotógrafo/sessão).
- Usar a URL do CDN com `w`, `q=80`, `fm=webp` e `fit=crop`; gerar `srcset` com 2–3 larguras.
- `loading="lazy"` em tudo abaixo do hero; o hero com `fetchpriority="high"`.
- `alt` descritivo em português para cada imagem.
- Crédito no rodapé: "Foto de {Nome} no Unsplash", links com `?utm_source=landing_nutricionista&utm_medium=referral`.
- Registrar ID, fotógrafo e URL de cada foto num arquivo `content/photos.json`.
- Na entrega real, as fotos de stock da nutricionista são trocadas por fotos dela.

## Requisitos não funcionais

A página precisa abrir rápido no celular em 4G e passar com nota alta no Lighthouse, porque esse número também vira argumento na proposta.

| Área | Meta |
| --- | --- |
| Performance | Lighthouse mobile ≥ 90; LCP < 2,5 s; CLS < 0,1; página inicial < 500 KB transferidos |
| Acessibilidade | Lighthouse ≥ 95; contraste AA; foco visível; navegação completa por teclado; `prefers-reduced-motion` respeitado |
| SEO | Lighthouse ≥ 95; `title` e `meta description`; Open Graph com imagem 1200×630; JSON-LD tipo `Physician`/`LocalBusiness` com dados fictícios |
| Responsividade | Mobile-first; testado em 360, 390, 768, 1024, 1440 px; sem rolagem horizontal |
| Navegadores | Chrome, Safari iOS, Firefox e Edge nas duas últimas versões |
| Privacidade | Sem cookies nem rastreamento além de analytics sem cookies (opcional) |
| Manutenção | Textos, número de WhatsApp e cores editáveis sem mexer nos componentes |

## Stack e estrutura técnica

A recomendação é Astro com Tailwind CSS, publicado na Vercel ou Netlify: gera HTML estático sem JavaScript desnecessário e deixa o conteúdo em arquivos separados. Alternativa equivalente: HTML + CSS + JS puros com Vite.

| Camada | Escolha |
| --- | --- |
| Framework | Astro (saída estática) |
| Estilo | Tailwind CSS com tokens do tema em `tailwind.config` / variáveis CSS |
| Interações | JS mínimo: menu mobile, acordeão, carrossel por scroll-snap, botão flutuante |
| Ícones | Lucide (SVG inline) |
| Fontes | Google Fonts com `font-display: swap` e preconnect |
| Hospedagem | Vercel ou Netlify, domínio de demo (ex.: `camilarocha-demo.vercel.app`) |

**Estrutura de pastas**

```
src/
  config/site.ts        # nome, CRN, WhatsApp, mensagens, redes
  content/
    textos.json         # copy de todas as seções
    servicos.json
    faq.json
    depoimentos.json
    photos.json         # fotos Unsplash + créditos
  styles/theme.css      # tokens de cor e tipografia
  components/           # Header, Hero, Sobre, Servicos, Etapas,
                        # Depoimentos, FAQ, Contato, Footer, WhatsAppFab
  pages/index.astro
public/og-image.jpg
```

Trocar de cliente = editar `config/site.ts`, os JSON de `content/` e `theme.css`; nenhum componente muda.

## Fases e critérios de aceite

São 4 fases em sequência; cada uma só fecha quando seus critérios estiverem marcados.

### 1. Estrutura e copy

Textos de todas as seções no tom da persona, nos arquivos JSON de `content/`.

- [ ] Copy das 8 seções revisada (ortografia, frases < 25 palavras, sem promessas de resultado)
- [ ] 7 perguntas de FAQ e 3 depoimentos com aviso de exemplo
- [ ] Mensagens de WhatsApp por serviço definidas

### 2. Protótipo e código responsivo

Página completa rodando localmente, mobile-first.

- [ ] Todas as seções implementadas como componentes
- [ ] Todos os botões de WhatsApp abrem o app com a mensagem certa (testado no celular)
- [ ] Menu mobile, acordeão e carrossel funcionam com toque e teclado
- [ ] Fotos do Unsplash aplicadas com `srcset`, `alt` e créditos

### 3. Polimento visual e performance

Ajustes finos de espaçamento, tipografia e carregamento.

- [ ] Sem quebras em 360, 390, 768, 1024 e 1440 px
- [ ] Lighthouse mobile: Performance ≥ 90, Acessibilidade ≥ 95, SEO ≥ 95
- [ ] Contraste AA verificado em todos os textos

### 4. Publicação da demonstração

Versão pública e material para a proposta.

- [ ] Publicada em URL pública com HTTPS e aviso de projeto demonstrativo
- [ ] Pré-visualização do link (Open Graph) aparece no WhatsApp
- [ ] 3 prints desktop, 3 prints mobile e vídeo de 30–45 s gravados
- [ ] Repositório organizado com README explicando como personalizar

## Apresentação na proposta e métricas de sucesso

A demo entra na proposta como prova do que a cliente recebe, acompanhada do raciocínio por trás de cada seção.

**O que enviar**

- Link ao vivo, com sugestão de abrir no celular.
- 2–3 prints: hero, serviços e como funciona (desktop e mobile lado a lado).
- Vídeo curto da navegação até o clique no WhatsApp.
- Print do Lighthouse com as notas.

**Argumentos**

- Cada seção responde a uma dúvida da paciente e termina num botão de WhatsApp.
- Sem agenda, pagamento ou login: menos custo de manutenção e nada entre a paciente e a conversa.
- Cores, fontes, textos, fotos reais e depoimentos autorizados são ajustados no briefing, sem refazer a página.
- Conteúdo dentro das regras de publicidade do CFN.

**Métricas de sucesso da demo**

| Métrica | Meta |
| --- | --- |
| Proposta | Cliente fecha o projeto |
| Lighthouse mobile | ≥ 90 em todas as categorias |
| Tempo de personalização para a cliente real | ≤ 1 dia útil após receber o briefing |
| Cliques no WhatsApp (após o site real no ar) | Acompanhados por evento de analytics |
