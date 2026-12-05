# Portfólio — Alexandre de Souza Moreira

Portfólio pessoal de **Alexandre de Souza Moreira**, desenvolvedor Full Stack em Vitória – ES.

🔗 **Site:** https://alexandresouzadev.github.io/portfolio/

## Sobre o projeto

Site de página única feito com **HTML5, CSS3 e JavaScript puro**, sem frameworks nem etapa de build, publicado no **GitHub Pages**.

- Hero com foto, texto digitando e animações de entrada
- Navegação fixa com ícones (lateral no desktop, barra inferior no celular)
- Seções: sobre, linguagens do GitHub, stack, experiência e formação, projetos com filtro, certificados e contato
- Animações ao rolar a página, contadores, anéis de progresso e faixa de tecnologias que acelera com a rolagem
- Layout responsivo e respeito à preferência de "reduzir movimento" do sistema
- Versão em português e inglês (botão PT | EN, lembra a escolha; link direto em inglês: `?lang=en`)

## Estrutura

```
portfolio/
├── index.html              # marcação das seções e ícones (sprite SVG)
├── assets/
│   ├── css/
│   │   └── style.css       # estilos organizados por seção (índice no topo do arquivo)
│   ├── js/
│   │   ├── i18n.js         # traduções para o inglês (PT é o próprio HTML)
│   │   └── main.js         # interações, animações e troca de idioma
│   └── img/
│       ├── alexandre.jpg   # foto do hero (também usada na prévia de links)
│       └── favicon.svg     # ícone da aba
└── README.md
```

## Rodando localmente

Abra o `index.html` no navegador, ou use a extensão **Live Server** do VS Code para recarregar automaticamente a cada alteração.

## Configuração

No início do `assets/js/main.js` há um bloco `CONFIG`:

```js
const CONFIG = { phone: '', cv: '' };
```

- `phone`: WhatsApp com DDD, só números (ex.: `'27999998888'`). Vazio = não aparece no site.
- `cv`: caminho do PDF do currículo (ex.: `'assets/curriculo.pdf'`). Vazio = botão escondido.

## Idiomas

O texto em português fica no próprio `index.html`. Elementos com `data-i18n="chave"` recebem a tradução de `assets/js/i18n.js`. Para alterar um texto, mude nos dois lugares.

## Formulário de contato

As mensagens são enviadas pelo [FormSubmit](https://formsubmit.co), grátis e sem back-end, direto para o e-mail definido em `EMAIL` no `main.js`.

1. Na primeira mensagem, o FormSubmit manda um e-mail de ativação. Clique em **Activate Form**.
2. Depois disso, as próximas mensagens chegam na sua caixa de entrada, com o e-mail do visitante como "responder para".
3. Opcional: o FormSubmit também envia um código aleatório. Troque o e-mail no fim de `FORM_ENDPOINT` por esse código para esconder seu endereço de robôs.

## Tecnologias

HTML5 · CSS3 (Grid, Flexbox, variáveis CSS, animações) · JavaScript ES6+ (IntersectionObserver, Web Animations API) · Google Fonts (Poppins e Open Sans)

## Contato

- E-mail: alexandresouzamoreiradev@gmail.com
- LinkedIn: https://www.linkedin.com/in/alexandresouzadev07
- GitHub: https://github.com/AlexandreSouzaDev
