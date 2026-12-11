# Demo — Dra. Camila Rocha · Nutricionista

Uma landing page de nutricionista fictícia, pensada só para um destino: o **WhatsApp**.
Sem agenda, sem pagamento, sem cadastro no meio do caminho — cada seção termina num botão que já abre a conversa com a mensagem pronta.

## O que entrega

- **8 seções em página única** — Início, Sobre, Serviços, Como funciona, Depoimentos, Dúvidas, Contato e rodapé com redes sociais.
- **Conversão única**: 9 links `wa.me` pré-codificados, um por CTA, cada um com a mensagem já preenchida no contexto. Botão flutuante que aparece depois do hero.
- **Ética CFN**: sem preços, sem promessas de resultado, sem antes/depois. Depoimentos marcados como ilustrativos.
- **Rápida e acessível**: contraste AA, foco visível, navegação completa por teclado, `prefers-reduced-motion` respeitado, skip link, e zero JavaScript no caminho crítico da conversão.

## Stack — e por que tão simples

| Escolha | Por quê |
|---|---|
| HTML + CSS + JS puros, **sem build e sem dependências** | O ganho de um framework não paga o custo em uma página única |
| Tema por tokens CSS (`assets/theme.css`) | Trocar de cliente = editar cores e fontes, sem tocar nos componentes |
| FAQ com `<details name="faq">` nativo | Um aberto por vez, teclado e leitores de tela sem JS |
| Carrossel com scroll-snap + setas | Arrasta no dedo, rola com a seta; o JS só move um cartão e cuida do degradê das pontas |
| Fotos do Unsplash com `srcset` | WebP responsivo, `lazy` abaixo da dobra, `fetchpriority="high"` só no hero |
| SEO completo no `<head>` | Open Graph, Twitter Card e JSON-LD `Physician`/`LocalBusiness` |

O PRD original previa Astro + Tailwind. A alternativa em HTML puro foi escolhida por ser mais leve para este escopo: 0 KB de runtime, sem etapa de build para manter.

## Estrutura

```
index.html            # página completa (markup, SEO, dados estruturados)
assets/
  theme.css           # tokens de marca, tipografia e base
  styles.css          # layout, componentes e responsivo
  site.js             # menu, progresso de leitura, revelação, carrossel, botão flutuante
content/photos.json   # registro das fotos do Unsplash (id, seção, alt, créditos)
tests/check.mjs       # checagem estática sem dependências
```

## Rodando localmente

Sem build, sem `npm install`. Sirva a pasta e abra no navegador:

```bash
npx serve .
# ou simplesmente abra o index.html
```

## Personalizando para outra cliente

| O que | Onde |
|---|---|
| Cores, fontes e respiros | `assets/theme.css` (tokens no topo) |
| Textos das seções | `index.html` (seções comentadas: 1. Início … 7. Contato) |
| Número e mensagens de WhatsApp | busca e substituição de `5511999990000` em `index.html`; regenere o `?text=` com `encodeURIComponent` |
| Fotos | `index.html` (`src`, `srcset`, `alt`) + registro em `content/photos.json` |
| Título, descrição, OG, JSON-LD | `<head>` do `index.html` |
| Link do portfólio | rodapé do `index.html` (hoje `href="#"`) |

> Shortcut consciente: número e mensagens vivem hardcoded no HTML para tirar o JavaScript do caminho da conversão. Para uma segunda cliente, é busca e substituição.

## Testando

```bash
node tests/check.mjs
```

Verifica âncoras com destino, ids duplicados, `alt` em todas as imagens, padrão dos links do WhatsApp, contagem de seções/perguntas/cartões e a sincronia entre `index.html` e `content/photos.json`. Só Node, sem dependências.

## Decisões de produto

- **Sem agenda ou pagamento**: o WhatsApp é o único canal — menos custo de manutenção e nada entre a paciente e a conversa.
- **Primeira pergunta do FAQ já aberta**: responde à dúvida mais comum antes do scroll.
- **Hero em banner verde com “primeira conversa sem compromisso”**: reduz o atrito do primeiro clique.
- **No celular, só o retrato da hero**: a foto do “Sobre” fica oculta abaixo de 860px e a seção começa direto no texto.
- **Créditos genéricos do Unsplash**: fotos são placeholders; ao usar as reais, registre fotógrafo e perfil em `content/photos.json` e no rodapé.

## Publicando

- **Netlify Drop**: arraste a pasta (sem build).
- **Vercel**: importe o repositório com “Other” / sem build.
- **GitHub Pages**: sirva a branch raiz.

## Repositório GitHub

```powershell
cd C:\Users\testf\Dev\dra-camila-rocha
git init -b main
git add -A
git commit -m "feat: landing page demo Dra. Camila Rocha"
gh repo create dra-camila-rocha --public --source=. --remote=origin --push
git push -u origin main
```

Depois, na Vercel ou Netlify, importe o repositório “Other” / sem build para gerar a URL pública.

## Antes de publicar a demo

- [ ] Trocar o número fictício `5511999990000` pelo real.
- [x] Hero e Sobre mostram a mesma pessoa (mesma foto de banco, recortes diferentes).
- [ ] Preencher os créditos finais das fotos e o link do portfólio.
- [ ] Trocar `camilarocha-demo.vercel.app` pelo domínio real no canonical/OG/JSON-LD.
- [ ] Servir uma imagem OG local em `public/og-image.jpg` (hoje é hotlink do Unsplash).
- [ ] Rodar o Lighthouse mobile e anotar as notas.

---

Conteúdo fictício, para fins de demonstração. Desenvolvido por Anderson.
