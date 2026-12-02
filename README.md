# Vega's Events

Site institucional da **Vega's Events**: staff e apoio para eventos (carregadores, produção, limpeza, segurança e recepção).

> **SEU EVENTO EM BOAS MÃOS**: Profissionalismo • Agilidade • Confiança

## Estrutura

Tudo está em um único arquivo, `index.html`, com CSS e JavaScript embutidos.

## Como configurar os contatos

No final do `index.html`, procure o bloco `CONFIG` e troque:

```js
const CONFIG = {
  WHATSAPP: "5500000000000",          // 55 + DDD + número, só números
  WHATSAPP_EXIBICAO: "(00) 00000-0000",
  INSTAGRAM: "vegasevents",           // sem o @
  EMAIL: "contato@vegasevents.com.br"
};
```

Essa troca atualiza todos os botões e links do site, além do formulário de orçamento, que envia os dados direto para o WhatsApp.

## Fotos

As fotos atuais são provisórias (Unsplash). Para trocar, substitua os links `https://images.unsplash.com/...` no `index.html` por fotos reais da equipe.

## Publicação

O site é estático e pode ser publicado na Vercel (importando este repositório) ou no GitHub Pages (Settings → Pages → Branch: `main`).
