# Portfólio — Alexandre de Souza Moreira

Site pessoal com experiência, formação, projetos e contato. HTML, CSS e JavaScript puros, sem build e sem dependências.

**No ar:** https://alexandresouzadev.github.io/portfolio/ (inglês em `?lang=en`)

## Estrutura

```
index.html            todo o conteúdo do site, em português
llms.txt              resumo em texto (inglês e português) para IAs e recrutadores
assets/
├── css/style.css     estilos, animações e telas menores
├── js/i18n.js        traduções para o inglês
├── js/main.js        idioma, menu, filtros, contadores, formulário
├── fonts/            Archivo Black e DM Sans (licença OFL)
└── img/              foto, imagem de compartilhamento, favicon e capas dos projetos
```

## Como editar

- **Textos:** estão no `index.html`. Se mudar um texto que tem `data-i18n="chave"`, mude também a tradução com a mesma chave em `assets/js/i18n.js`.
- **Projetos:** cada projeto é um `<li class="card">` dentro de `#grid`. O `data-tags` define em quais filtros ele aparece (`php`, `react`, `node`, `js`, `css`).
- **Capas:** ficam em `assets/img/projetos/`, em dois tamanhos (`-640.webp` e `-960.webp`), na proporção 16:10. Para trocar a prévia desenhada da Fintech UI ou do Painel de Clientes, coloque o print com esse nome e troque o bloco `<div class="ph">` por um `<img>` igual ao dos outros cards.
- **Leitura por IA:** o resumo do perfil está em três lugares — o próprio HTML, o JSON-LD no `<head>` e o `llms.txt`. Quando mudar experiência, projetos ou contato, atualize os três.
- **Telefone e currículo em PDF:** preencha `CONFIG` no começo do `assets/js/main.js`.

## Formulário

O envio usa o [FormSubmit](https://formsubmit.co), já ativado para o e-mail do site. As mensagens chegam direto no e-mail.

## Acessibilidade e desempenho

- HTML semântico, link para pular ao conteúdo, foco visível e navegação por teclado.
- Animações só quando o sistema não pede movimento reduzido; sem JavaScript, todo o conteúdo aparece normalmente.
- Fontes hospedadas no próprio site, imagens em WebP com `srcset` e carregamento sob demanda.
