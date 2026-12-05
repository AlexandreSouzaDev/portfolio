/* ==========================================================================
   Portfólio — Alexandre de Souza Moreira
   main.js: interações e animações (sem dependências)
   ========================================================================== */

(() => {
'use strict';

/* ===== Ajuste aqui =====
   phone: WhatsApp com DDD, só números (ex.: '27999998888'). Vazio = some do site.
   cv:    caminho do PDF do currículo no repositório (ex.: 'curriculo.pdf'). Vazio = botão escondido. */
const CONFIG = { phone: '', cv: '' };
const EMAIL = 'alexandresouzamoreiradev@gmail.com';

/* Envio do formulário pelo FormSubmit (https://formsubmit.co), grátis e sem back-end.
   1ª mensagem: o FormSubmit manda um e-mail de ativação para o EMAIL acima. Clique em "Activate Form".
   Depois disso ele envia um código aleatório: troque o EMAIL no fim desta URL pelo código para esconder seu e-mail de robôs. */
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/' + EMAIL;

const R = document.documentElement;
const motion = matchMedia('(prefers-reduced-motion: no-preference)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
let vel = 0;

/* idioma: o português é o HTML; o inglês vem do assets/js/i18n.js */
const I18N = window.I18N || { html: {}, text: {}, typed: [] };
let lang = 'pt';
const t = s => (lang === 'en' && I18N.text[s]) || s;
const tf = (s, vars) => Object.keys(vars).reduce((acc, k) => acc.replace('{' + k + '}', vars[k]), t(s));
const ptHTML = new Map(), ptText = new Map(), ptAttr = new Map();
$$('[data-i18n]').forEach(el => ptHTML.set(el, el.innerHTML));
$$('[data-i18n-t]').forEach(el => ptText.set(el, el.textContent));
$$('[data-i18n-attr]').forEach(el => ptAttr.set(el, el.dataset.i18nAttr.split(',').map(a => [a, el.getAttribute(a)])));

/* texto digitando no hero */
const typed = $('.typed'), tw = $('.tw');
const PT_WORDS = typed ? JSON.parse(typed.dataset.words) : [];
const words = () => (lang === 'en' && I18N.typed.length ? I18N.typed : PT_WORDS);
let tyW = 0, tyC = 0, tyDel = true;
function resetTyped() { if (!tw) return; tyW = 0; tyDel = true; tw.textContent = words()[0]; tyC = words()[0].length; }
if (typed && tw && motion) {
  tyC = words()[0].length;
  const tick = () => {
    const list = words(), word = list[tyW % list.length];
    if (tyDel) {
      tyC = Math.min(tyC, word.length) - 1; tw.textContent = word.slice(0, Math.max(tyC, 0));
      if (tyC <= 0) { tyDel = false; tyW = (tyW + 1) % list.length; return setTimeout(tick, 380); }
      return setTimeout(tick, 40);
    }
    tyC++; tw.textContent = word.slice(0, tyC);
    if (tyC >= word.length) { tyDel = true; return setTimeout(tick, 2200); }
    setTimeout(tick, 85);
  };
  setTimeout(tick, 5200);
}

function applyLang(l, save) {
  lang = l === 'en' ? 'en' : 'pt';
  R.lang = lang === 'en' ? 'en' : 'pt-BR';
  ptHTML.forEach((pt, el) => { const en = I18N.html[el.dataset.i18n]; el.innerHTML = lang === 'en' && en ? en : pt; });
  ptText.forEach((pt, el) => { el.textContent = t(pt); });
  ptAttr.forEach((pairs, el) => pairs.forEach(([a, v]) => { if (v != null) el.setAttribute(a, t(v)); }));
  $$('.lang button').forEach(b => { const on = b.dataset.lang === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  resetTyped();
  if (save) { try { localStorage.setItem('lang', lang); } catch (e) {} }
}
(() => {
  const q = new URLSearchParams(location.search).get('lang');
  let saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
  const nav = (navigator.language || 'pt').toLowerCase();
  applyLang(q === 'en' || q === 'pt' ? q : saved || (nav.startsWith('pt') ? 'pt' : 'en'), false);
})();
$$('.lang button').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.lang === lang) return;
  const main = $('main');
  if (!motion || !main.animate) return applyLang(b.dataset.lang, true);
  main.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: 'ease-in' }).onfinish = () => {
    applyLang(b.dataset.lang, true);
    main.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
  };
}));

/* revelar ao rolar + contadores */
$$('[data-stagger]').forEach(g => [...g.children].forEach((el, i) => el.style.setProperty('--i', i % 4)));
const countUp = el => {
  const to = +el.dataset.count;
  if (!motion) { el.textContent = to; return; }
  const t0 = performance.now(), dur = 1800;
  const step = t => {
    const p = Math.min(1, (t - t0) / dur);
    el.textContent = Math.round(to * (1 - Math.pow(2, -10 * p)));
    if (p < 1) requestAnimationFrame(step); else el.textContent = to;
  };
  requestAnimationFrame(step);
};
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target;
  el.classList.add('in');
  io.unobserve(el);
  $$('[data-count]', el).forEach(countUp);
  const lag = (parseFloat(getComputedStyle(el).getPropertyValue('--i')) || 0) * 100;
  setTimeout(() => el.removeAttribute('data-rv'), 1100 + lag);
}), { threshold: .12, rootMargin: '0px 0px -6% 0px' }) : null;
$$('[data-rv]').forEach(el => io ? io.observe(el) : el.classList.add('in'));

/* progresso do curso (por tempo decorrido) */
const ads = $('#ads');
if (ads) {
  const s = new Date(2025, 2, 1), e = new Date(2027, 6, 31), now = new Date();
  const p = Math.round(Math.min(1, Math.max(0, (now - s) / (e - s))) * 100);
  ads.style.setProperty('--w', p + '%');
  $('#ads-v').textContent = p + '%';
}
const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

/* rolagem: barra de progresso, marcas-d'água, faixa */
const prog = $('.prog'), ghosts = $$('.ghost');
let lastY = scrollY, ticking = false;
function onScroll() {
  const y = scrollY, H = R.scrollHeight - innerHeight;
  prog.style.transform = 'scaleX(' + (H > 0 ? y / H : 0).toFixed(4) + ')';
  if (motion) ghosts.forEach(g => {
    const r = g.parentElement.getBoundingClientRect();
    if (r.bottom < -200 || r.top > innerHeight + 200) return;
    g.style.setProperty('--gx', (((r.top + r.height / 2) - innerHeight / 2) * -.18).toFixed(1) + 'px');
  });
  vel += (y - lastY) * .06;
  lastY = y; ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* item ativo da navegação */
const dl = $$('.dock a');
if ('IntersectionObserver' in window) {
  const sio = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) dl.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['inicio', 'sobre', 'trajetoria', 'projetos', 'certificados', 'contato'].forEach(id => { const s = document.getElementById(id); if (s) sio.observe(s); });
}

if (fine && motion) {
  /* foto e cartões acompanham o mouse */
  const hero = $('.hero');
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    hero.style.setProperty('--mx', (x - .5).toFixed(3));
    hero.style.setProperty('--my', (y - .5).toFixed(3));
    hero.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
    hero.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
  });
  hero.addEventListener('pointerleave', () => { hero.style.setProperty('--mx', 0); hero.style.setProperty('--my', 0); });

  /* cursor */
  const cur = $('.cur'), dot = $('.cur-dot');
  cur.hidden = false; dot.hidden = false;
  let x = -100, y = -100, cx = x, cy = y;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; dot.style.transform = 'translate(' + x + 'px,' + y + 'px)'; cur.classList.add('on'); });
  document.addEventListener('pointerleave', () => cur.classList.remove('on'));
  document.addEventListener('pointerover', e => cur.classList.toggle('big', !!e.target.closest('a,button,input,textarea,.pc')));
  const follow = () => { cx += (x - cx) * .2; cy += (y - cy) * .2; cur.style.transform = 'translate(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px)'; requestAnimationFrame(follow); };
  follow();

  /* botões magnéticos */
  $$('.mag').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .18).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * .3).toFixed(1) + 'px)';
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

/* faixa de tecnologias: acelera e inverte com a rolagem */
const mq = $('.mq');
if (mq && motion && 'IntersectionObserver' in window) {
  const tracks = $$('.mq-track').map(el => ({ el, x: 0, w: 1, dir: +el.dataset.dir }));
  const measure = () => tracks.forEach(t => { t.w = t.el.scrollWidth / 2 || 1; if (t.dir < 0 && t.x === 0) t.x = -t.w; });
  measure();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  addEventListener('resize', measure);
  let on = false, raf = 0;
  const tick = () => {
    if (!on) return;
    vel = Math.max(-14, Math.min(14, vel * .9));
    tracks.forEach(t => {
      t.x -= (.8 + vel) * t.dir;
      if (t.x <= -t.w) t.x += t.w;
      if (t.x > 0) t.x -= t.w;
      t.el.style.transform = 'translate3d(' + t.x.toFixed(1) + 'px,0,0)';
    });
    raf = requestAnimationFrame(tick);
  };
  new IntersectionObserver(es => { on = es[0].isIntersecting; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(tick); }).observe(mq);
}

/* filtro de projetos (FLIP) */
const cards = $$('#grid .pc'), fbtn = $$('.filters button');
fbtn.forEach(b => b.addEventListener('click', () => {
  const f = b.dataset.f;
  fbtn.forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
  const first = new Map(cards.map(c => [c, c.getBoundingClientRect()]));
  cards.forEach(c => { c.hidden = !(f === 'all' || c.dataset.tags.split(' ').includes(f)); });
  if (!motion) return;
  cards.forEach(c => {
    if (c.hidden) return;
    c.classList.add('in'); c.removeAttribute('data-rv');
    const a = first.get(c), z = c.getBoundingClientRect();
    if (!a.width) c.animate([{ opacity: 0, transform: 'translateY(30px) scale(.95)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.22,1,.36,1)' });
    else if (a.left !== z.left || a.top !== z.top) c.animate([{ transform: 'translate(' + (a.left - z.left) + 'px,' + (a.top - z.top) + 'px)' }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.22,1,.36,1)' });
  });
}));

/* copiar */
const toast = $('.toast'); let tt = 0;
const say = m => { toast.textContent = m; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 2400); };
$$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  const v = b.dataset.copy, msg = t(b.dataset.msg || 'Copiado');
  try { await navigator.clipboard.writeText(v); say(msg); }
  catch (err) {
    const ta = document.createElement('textarea');
    ta.value = v; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
    ta.remove();
    say(ok ? msg : t('Não foi possível copiar: ') + v);
  }
}));

/* formulário: envia a mensagem direto para o e-mail (FormSubmit) */
const form = $('#cform'), fstat = $('#fstat'), sendBtn = $('#f-send'), sendLbl = $('#f-send .lbl');
const status = (txt, kind = '') => { fstat.textContent = txt; fstat.className = 'fstat' + (kind ? ' ' + kind : ''); };
const mailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
let sending = false;
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (sending) return;
  const f = id => $('#' + id);
  const nome = f('f-nome').value.trim(), mail = f('f-email').value.trim(), assunto = f('f-assunto').value.trim(), msg = f('f-msg').value.trim();
  if (!nome) { status(t('Escreva seu nome.'), 'err'); return f('f-nome').focus(); }
  if (!mailOk(mail)) { status(t('Confira seu e-mail: ele precisa estar completo, como nome@empresa.com.'), 'err'); return f('f-email').focus(); }
  if (msg.length < 5) { status(t('Escreva sua mensagem.'), 'err'); return f('f-msg').focus(); }
  if (form.querySelector('.hp').value) { form.reset(); return status(t('Mensagem enviada!'), 'ok'); } /* robô de spam */

  sending = true; sendBtn.disabled = true; sendLbl.textContent = t('Enviando...'); status(t('Enviando sua mensagem...'));
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        Nome: nome, 'E-mail': mail, Assunto: assunto || '(sem assunto)', Mensagem: msg,
        _subject: 'Portfólio: ' + (assunto || 'nova mensagem de ' + nome),
        _replyto: mail, _template: 'table', _captcha: 'false'
      })
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && String(data.success) === 'true') {
      form.reset();
      status(tf('Mensagem enviada! Obrigado, {n}. Respondo em breve no seu e-mail.', { n: nome.split(' ')[0] }), 'ok');
      say(t('Mensagem enviada'));
    } else if (/activat/i.test(data.message || '')) {
      status(tf('O formulário está aguardando ativação. Enquanto isso, escreva para {e}.', { e: EMAIL }), 'err');
    } else {
      throw new Error(data.message || 'HTTP ' + res.status);
    }
  } catch (err) {
    status(tf('Não consegui enviar agora. Tente de novo ou escreva para {e}.', { e: EMAIL }), 'err');
  } finally {
    sending = false; sendBtn.disabled = false; sendLbl.textContent = t('Enviar mensagem');
  }
});

/* ícone de e-mail: rola até o formulário e já coloca o cursor no nome */
$$('[data-focus]').forEach(a => a.addEventListener('click', () => setTimeout(() => $('#f-nome').focus({ preventScroll: true }), 700)));

/* telefone e currículo opcionais */
if (CONFIG.phone) {
  const dg = CONFIG.phone.replace(/\D/g, ''), fmt = '(' + dg.slice(0, 2) + ') ' + dg.slice(2, -4) + '-' + dg.slice(-4);
  const el = $('#ct-phone'); el.href = 'https://wa.me/55' + dg; $('b', el).textContent = fmt; el.hidden = false;
  const li = $('#info-phone'); $('b', li).textContent = fmt; li.hidden = false;
}
if (CONFIG.cv) $$('[data-cv]').forEach(a => { a.href = CONFIG.cv; a.hidden = false; });

R.classList.add('ready');
})();
