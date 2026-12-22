/* ==========================================================================
   Portfólio — Alexandre de Souza Moreira
   i18n.js: traduções para o inglês
   --------------------------------------------------------------------------
   O português é o próprio texto do index.html.
   - html: conteúdo dos elementos marcados com data-i18n="chave"
   - text: textos curtos usados em atributos (aria-label, placeholder, alt,
           title) e nas mensagens do main.js, com o texto em português como chave
   - typed: palavras do texto que se digita no topo
   ========================================================================== */

window.I18N = {
  typed: ['Full Stack Dev', 'Laravel Back-end', 'React Front-end'],

  html: {
    'skip': 'Skip to content',
    'nav.home': 'Home', 'nav.about': 'About', 'nav.path': 'Journey', 'nav.work': 'Projects', 'nav.certs': 'Certificates', 'nav.contact': 'Contact',

    'hero.chip1.b': '1 year 3 months', 'hero.chip1.s': 'of Laravel experience',
    'hero.chip2.b': 'Available', 'hero.chip2.s': 'Full-time or freelance',
    'hero.hello': "I'm Alexandre",
    'hero.sr': ', Full Stack developer, Laravel back-end and React front-end',
    'hero.lede': '<b>Vitória – ES</b>-based developer focused on back-end. I build APIs with <b>PHP/Laravel</b> and <b>Node.js</b> and interfaces with <b>React</b> and <b>TypeScript</b>, from the database to the screen, with clean code and architecture built to scale.',
    'hero.more': 'More about me', 'hero.work': 'View projects',

    'about.ghost': 'Resume', 'about.title': 'About <span>me</span>',
    'about.h3': 'Personal info',
    'about.bio': 'Full Stack Developer focused on back-end, with 1 year and 3 months of professional experience in PHP/Laravel web systems. I build RESTful APIs with Laravel and Node.js (Express) and interfaces with React, TypeScript, HTML5 and CSS3, following MVC and best practices. Systems Analysis and Development student and creator of Cão-Panheiro.',
    'info.name': 'Name', 'info.city': 'City', 'info.city.v': 'Vitória – ES, Brazil',
    'info.seek': 'Looking for', 'info.seek.v': 'Full Stack, Back-end or Junior PHP roles',
    'info.status.v': '<em class="ok">Available</em> · Full-time or freelance',
    'info.mode': 'Work mode', 'info.mode.v': 'Remote, hybrid or on-site',
    'info.lang': 'Languages', 'info.lang.v': 'Portuguese (native), intermediate English (fluent technical reading), basic Spanish',
    'info.phone': 'Phone',
    'btn.cv': 'Download CV', 'btn.copy': 'Copy e-mail',
    'stat.1': 'Months of professional experience', 'stat.2': 'Of certified programming courses',
    'stat.3': 'Projects in this portfolio', 'stat.4': 'IFES and IFMG certificates',
    'rings.h3': 'Languages on my GitHub', 'rings.note': 'Share of code by language across my public repositories.',
    'stack.db': 'Database', 'stack.tools': 'Tools', 'chip.resp': 'Responsive', 'chip.anim': 'CSS animations', 'chip.model': 'Data modeling', 'chip.oracle': 'Task management (Oracle)',

    'path.ghost': 'Journey', 'path.title': 'Experience <span>& education</span>',
    'path.exp': 'Experience', 'path.edu': 'Education',
    'job.date': 'Aug 2024 – Oct 2025 · 1 year 3 months',
    'job.h4': 'Software Engineering Intern <span>— Digital2B · remote</span>',
    'job.p': 'Maintained and evolved production web systems with PHP and Laravel in a fully remote team based in Rio de Janeiro.',
    'job.1': 'Corrective and evolutionary maintenance of PHP/Laravel systems following the MVC architecture.',
    'job.2': 'Tuned MySQL queries and structures to support new features.',
    'job.3': 'Built and fixed front-end features in JavaScript.',
    'job.4': 'Integrated REST APIs with AJAX, updating data without reloading the page.',
    'job.5': 'Kept the code standardized in MVC, making it easier for other developers to maintain.',
    'job.6': 'Constant communication with the team, priorities organized in Oracle (task management system), documentation and autonomous delivery.',
    'edu1.date': 'Mar 2025 – Jul 2027', 'edu1.h4': 'Systems Analysis and Development <span>— Estácio</span>',
    'edu1.p': 'Technology degree in progress.', 'edu1.bar': 'Course time elapsed',
    'edu2.date': 'Jan – Feb 2025 · 210 h', 'edu2.h4': 'Programming and English courses <span>— IFMG</span>',
    'edu2.p': 'Advanced Web Programming (Full Stack), Advanced JavaScript, Basic JavaScript and Basic English.',
    'edu3.date': 'Sep 2022 – Jul 2023 · 320 h', 'edu3.h4': 'Front-end and Back-end with JavaScript <span>— IFES</span>',
    'edu3.p': 'Basic web application programming and back-end programming with JavaScript and Node.js, 160 h each.',
    'edu3.more': 'See certificates',

    'work.ghost': 'Work', 'work.title': 'My <span>portfolio</span>', 'filter.all': 'All',
    'feat.tag': 'Personal project · coming soon',
    'feat.p': 'Web app that matches dogs: owners register their dogs and find compatible partners. Getting ready for public launch.',
    'feat.1': 'Platform built from scratch, from data modeling to the screens',
    'feat.2': 'Pet profile with vaccination records',
    'feat.3': 'Match business rules defined and implemented by me',
    'feat.priv': 'Private repository · code on request',
    'p1.h': 'Book Manager',
    'p1.p': 'Book catalog for independent publishers, rebuilt in 2026 from a 2024 technical test: search across the collection and Google Books, ISBN lookup that fills in the form, a publisher dashboard and dark mode. Tested with PHPUnit and Vitest, with CI on GitHub Actions.',
    'p2.h': 'Carteira — Customer manager',
    'p2.p': 'Full stack customer manager rebuilt from scratch in 2026 from a 2024 technical test: create, search and filter by status, CPF and phone validated on screen and in the API, and duplicate CPF or email blocked. Express 5 API with Sequelize and MySQL, tested with Supertest and CI on GitHub Actions.',
    'p3.h': 'Fintech UI with React and TypeScript',
    'p3.p': 'Interface study inspired by Nubank’s web experience, not affiliated: accessible landing page with CPF masking and validation, a compound-interest simulator, tests with Vitest and CI on GitHub Actions.',
    'p3.code': 'View code', 'p.code': 'View code',
    'p7.h': 'Til — <span style="white-space:nowrap">Real-time</span> captions',
    'p7.p': 'Landing page for a fictional app that captions calls in real time. Scroll-driven animations with GSAP and Lenis, React 19 components with Bootstrap 5 through Sass, and a demo that transcribes the visitor’s voice with the Web Speech API.',
    'p10.h': 'Janela Acesa — Real estate portal',
    'p10.p': 'Fictional real estate portal for Vitória and Vila Velha: filters by neighborhood, price, bedrooms and parking in a list or on a map, shareable searches in the URL, favorites and side-by-side comparison, an SAC and Price mortgage simulator and dark mode. React 19 with React Router and Leaflet, with Vitest tests and ESLint on GitHub Actions.',
    'p9.h': 'SainTCor — Interior design event',
    'p9.p': 'Website for a fictional interior design event where the page is a room: visitors paint the wall and the whole site changes color, drag the armchair and turn on the light. Animations with GSAP (ScrollTrigger, Draggable and Flip), React 19 and Bootstrap 5 through Sass.',
    'p8.h': 'Devs Sonhadores — Digital agency',
    'p8.p': 'Responsive landing page for a fictional digital marketing agency, in plain HTML, CSS and JavaScript: results dashboard with an animated SVG chart, devices drawn in CSS, a keyboard-friendly mobile menu and form validation.',
    'p4.h': 'Customer Dashboard — Full stack challenge',
    'p4.p': 'Full stack technical challenge delivered through a pull request: list, create and edit customers, with alerts for invalid data and CPF and phone validation. Express 5 API with SQLite, React 19 interface built with Vite, and tests with Vitest, Testing Library, axe-core and Supertest that run on GitHub Actions before every deploy.',
    'p5.h': 'Memory Game — Rick &amp; Morty', 'p5.p': 'Memory game in plain JavaScript, rebuilt from scratch in 2026: three difficulty levels with pairs or triples, solo, timed and two-player modes on the same device, streak bonus scoring and a leaderboard saved in the browser. Sounds generated with the Web Audio API, fully keyboard playable, with the rules tested using node:test.',
    'p6.h': 'Landing Page — Spider-Man', 'p6.p': 'Themed, responsive landing page with CSS animations and keyframes. Published on GitHub Pages.',

    'certs.ghost': '530 hours', 'certs.title': 'Certifi<span>cates</span>',
    'certs.p': '530 hours across six courses at Brazilian federal institutes: 440 h of programming and 90 h of English. Each record can be verified on the institution’s website.',
    'certs.split': 'Programming <b>440 h</b> · English <b>90 h</b>',
    'c1.h': 'Back-end: Programming with JavaScript and Node.js', 'c1.per': 'Feb – Jul 2023',
    'c2.h': 'Front-end: Basic Web Application Programming', 'c2.per': 'Sep 2022 – Feb 2023',
    'c3.h': 'Advanced Web Programming (Full Stack)', 'c3.per': 'Feb 2025',
    'c4.h': 'Advanced JavaScript', 'c4.per': 'Jan – Feb 2025',
    'c5.h': 'Basic JavaScript', 'c5.per': 'Feb 2025',
    'c6.h': 'English — Basic Level', 'c6.per': 'Feb 2025',
    'ver.sigaa': 'Verify on SIGAA', 'ver.ifmg': 'Verify on IFMG Mais',

    'ct.ghost': 'Contact', 'ct.title': 'Get in <span>touch</span>',
    'ct.h3': 'Let’s talk!',
    'ct.p': 'Open to full-time roles, freelance work and project conversations. Reach me by e-mail or LinkedIn and I’ll get back to you quickly.',
    'ct.loc': 'Location', 'ct.loc.v': 'Vitória – ES · Greater Vitória', 'ct.mail': 'E-mail · click to copy',
    'form.send': 'Send message', 'form.note': 'Your message goes straight to my inbox.',
    'foot.city': 'Vitória, ES, Brazil', 'foot.role': 'Full Stack Developer · PHP · Laravel · React'
  },

  text: {
    'Seções': 'Sections', 'Início': 'Home', 'Sobre': 'About', 'Trajetória': 'Journey', 'Projetos': 'Projects',
    'Certificados': 'Certificates', 'Contato': 'Contact', 'Idioma': 'Language',
    'Foto de Alexandre de Souza Moreira': 'Photo of Alexandre de Souza Moreira',
    'Enviar mensagem': 'Send message', 'Filtrar projetos por tecnologia': 'Filter projects by technology',
    'Horas por certificado': 'Hours per certificate', 'Copiar registro': 'Copy record', 'Copiar e-mail': 'Copy e-mail',
    'Clique para copiar': 'Click to copy',
    'Seu nome': 'Your name', 'Seu e-mail': 'Your e-mail', 'Assunto': 'Subject', 'Mensagem': 'Message', 'Sua mensagem': 'Your message',
    'E-mail copiado': 'E-mail copied', 'Registro copiado': 'Record copied', 'Não foi possível copiar: ': 'Could not copy: ',
    'Escreva seu nome.': 'Please enter your name.',
    'Confira seu e-mail: ele precisa estar completo, como nome@empresa.com.': 'Please check your e-mail: it should look like name@company.com.',
    'Escreva sua mensagem.': 'Please write your message.',
    'Mensagem enviada!': 'Message sent!', 'Mensagem enviada': 'Message sent',
    'Enviando...': 'Sending...', 'Enviando sua mensagem...': 'Sending your message...',
    'Mensagem enviada! Obrigado, {n}. Respondo em breve no seu e-mail.': 'Message sent! Thanks, {n}. I’ll reply to your e-mail soon.',
    'O formulário está aguardando ativação. Enquanto isso, escreva para {e}.': 'The form is awaiting activation. Meanwhile, write to {e}.',
    'Não consegui enviar agora. Tente de novo ou escreva para {e}.': 'Couldn’t send right now. Try again or write to {e}.'
  }
};
