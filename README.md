# Vega's Events

Site institucional da **Vega's Events**: staff e apoio para eventos (carregadores, produção, limpeza, segurança e recepção).

> **SEU EVENTO EM BOAS MÃOS**: Profissionalismo • Agilidade • Confiança

## Estrutura

- `index.html`: página e estilos
- `app.js`: todo o JavaScript (separado do HTML por segurança, veja abaixo)
- `vercel.json`: cabeçalhos de segurança e cache da Vercel
- `404.html`: página de erro com a identidade da marca
- `robots.txt` e `sitemap.xml`: ajudam o Google a encontrar o site
- `favicon.png`, `apple-touch-icon.png`, `og-image.jpg`: ícone e prévia de compartilhamento

## Como configurar os contatos

No início do `app.js`, procure o bloco `CONFIG` e troque:

```js
const CONFIG = {
  WHATSAPP: "5511932287033",          // 55 + DDD + número, só números
  WHATSAPP_EXIBICAO: "(11) 93228-7033",
  INSTAGRAM: "",                      // sem o @ — vazio = não aparece no site
  EMAIL: "vitorsantoskc989@gmail.com"      // vazio = não aparece no site
};
```

Essa troca atualiza todos os botões e links do site, além do formulário de orçamento, que envia os dados direto para o WhatsApp.

## Idiomas (Português / Español)

O site tem um seletor **PT | ES** no menu. O idioma é escolhido assim:

1. `?lang=es` ou `?lang=pt` no link (ex.: `seusite.com/?lang=es`, útil para divulgar o link em espanhol);
2. a última escolha do visitante (fica salva no navegador);
3. o idioma do navegador (quem usa o navegador em espanhol já abre em espanhol).

Os textos em português ficam no próprio HTML. Os textos em espanhol ficam no objeto `ES`, dentro do `app.js`. As mensagens do WhatsApp em espanhol ficam nos atributos `data-msg-es`.

## Fotos

As fotos atuais são provisórias (Unsplash). Para trocar, substitua os links `https://images.unsplash.com/...` no `index.html` por fotos reais da equipe.

## Publicação

No ar em **https://vegasevents.com.br** (Vercel).


O site é estático e pode ser publicado na Vercel (importando este repositório) ou no GitHub Pages (Settings → Pages → Branch: `main`).

## Segurança

- **Cabeçalhos da Vercel (`vercel.json`)**: política de conteúdo (CSP) que só deixa rodar scripts do próprio site e carregar fontes/fotos de endereços conhecidos; bloqueio do site dentro de outras páginas (contra clickjacking); HTTPS obrigatório (HSTS); bloqueio de câmera, microfone, localização e pagamento; sem vazamento do endereço completo ao sair para outros sites.
- **Formulário**: valida todos os campos (data, quantidade, telefone), limita o tamanho dos textos, remove caracteres invisíveis, tem campo escondido contra robôs e intervalo entre envios. Nenhum dado é guardado: tudo vai direto para o WhatsApp.
- **Links externos** abrem com `noopener noreferrer`.

> Se adicionar fotos de outro site além do Unsplash, inclua o endereço em `img-src` no `vercel.json`, senão elas serão bloqueadas.
