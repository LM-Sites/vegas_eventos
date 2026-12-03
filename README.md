# Vega's Events

Site institucional da **Vega's Events**: staff e apoio para eventos (carregadores, produção, limpeza, segurança e recepção).

> **SEU EVENTO EM BOAS MÃOS**: Profissionalismo • Agilidade • Confiança

## Estrutura

Tudo está em um único arquivo, `index.html`, com CSS e JavaScript embutidos.

## Como configurar os contatos

No final do `index.html`, procure o bloco `CONFIG` e troque:

```js
const CONFIG = {
  WHATSAPP: "5511932287033",          // 55 + DDD + número, só números
  WHATSAPP_EXIBICAO: "(11) 93228-7033",
  INSTAGRAM: "vegasevents",           // sem o @
  EMAIL: "contato@vegasevents.com.br"
};
```

Essa troca atualiza todos os botões e links do site, além do formulário de orçamento, que envia os dados direto para o WhatsApp.

## Idiomas (Português / Español)

O site tem um seletor **PT | ES** no menu. O idioma é escolhido assim:

1. `?lang=es` ou `?lang=pt` no link (ex.: `seusite.com/?lang=es`, útil para divulgar o link em espanhol);
2. a última escolha do visitante (fica salva no navegador);
3. o idioma do navegador (quem usa o navegador em espanhol já abre em espanhol).

Os textos em português ficam no próprio HTML. Os textos em espanhol ficam no objeto `ES`, dentro do `<script>`. As mensagens do WhatsApp em espanhol ficam nos atributos `data-msg-es`.

## Fotos

As fotos atuais são provisórias (Unsplash). Para trocar, substitua os links `https://images.unsplash.com/...` no `index.html` por fotos reais da equipe.

## Publicação

O site é estático e pode ser publicado na Vercel (importando este repositório) ou no GitHub Pages (Settings → Pages → Branch: `main`).
