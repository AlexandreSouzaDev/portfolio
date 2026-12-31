/* ==========================================================================
   Portfólio — Alexandre de Souza Moreira
   main.js: idioma, menu, filtros, animações e formulário (sem dependências)
   ========================================================================== */

(() => {
'use strict';
document.documentElement.classList.add('ok');

/* ===== Ajuste aqui =====
   phone: WhatsApp com DDD, só números (ex.: '27999998888'). Vazio = some do site.
   cv:    caminho do PDF do currículo no repositório (ex.: 'curriculo.pdf'). Vazio = botão escondido. */
const CONFIG = { phone: '', cv: '' };
const EMAIL = 'alexandresouzamoreiradev@gmail.com';

/* Formulário pelo FormSubmit (https://formsubmit.co), grátis e sem back-end.
   O formulário já está ativado para o EMAIL acima. */
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/' + EMAIL;

const R = document.documentElement;
const motion = matchMedia('(prefers-reduced-motion: no-preference)').matches;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const vt = fn => (motion && document.startViewTransition ? document.startViewTransition(fn) : fn());

/* ---------- idioma: o português é o HTML; o inglês vem do i18n.js ---------- */
const I18N = window.I18N || { html: {}, text: {} };
let lang = 'pt';
const t = s => (lang === 'en' && I18N.text[s]) || s;
const tf = (s, vars) => Object.keys(vars).reduce((acc, k) => acc.replace('{' + k + '}', vars[k]), t(s));
const ptHTML = new Map(), ptAttr = new Map();
$$('[data-i18n]').forEach(el => ptHTML.set(el, el.innerHTML));
$$('[data-i18n-attr]').forEach(el => ptAttr.set(el, el.dataset.i18nAttr.split(',').map(a => [a, el.getAttribute(a)])));

function applyLang(l, save) {
  lang = l === 'en' ? 'en' : 'pt';
  R.lang = lang === 'en' ? 'en' : 'pt-BR';
  ptHTML.forEach((pt, el) => { const en = I18N.html[el.dataset.i18n]; el.innerHTML = lang === 'en' && en ? en : pt; });
  ptAttr.forEach((pairs, el) => pairs.forEach(([a, v]) => { if (v != null) el.setAttribute(a, t(v)); }));
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  if (save) { try { localStorage.setItem('lang', lang); } catch (e) {} }
}
(() => {
  const q = new URLSearchParams(location.search).get('lang');
  let saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
  const nav = (navigator.language || 'pt').toLowerCase();
  const l = q === 'en' || q === 'pt' ? q : saved || (nav.startsWith('pt') ? 'pt' : 'en');
  if (l !== 'pt') applyLang(l, false);
})();
$$('.lang button').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.lang !== lang) vt(() => applyLang(b.dataset.lang, true));
}));

/* ---------- topo: fundo ao rolar, menu no celular, seção atual ---------- */
const top = $('#top'), menu = $('#menu'), menuBtn = $('.menu-btn');
const onScroll = () => top.classList.toggle('solid', scrollY > 40);
onScroll(); addEventListener('scroll', onScroll, { passive: true });

const setMenu = open => {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  $('.vh', menuBtn).textContent = t(open ? 'Fechar menu' : 'Abrir menu');
};
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
document.addEventListener('click', e => { if (menu.classList.contains('open') && !e.target.closest('#top')) setMenu(false); });

const links = $$('.menu a');
const spy = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  links.forEach(a => {
    if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main > section[id]').forEach(s => spy.observe(s));

/* ---------- entrada dos blocos e contadores ---------- */
const groups = ['.numbers-list > div', '.sk', '.tl > li', '#grid > li', '.cert'];
groups.forEach(sel => $$(sel).forEach((el, i) => { el.setAttribute('data-rv', ''); el.style.setProperty('--d', i % 3); }));
const countUp = el => {
  const to = +el.dataset.count;
  if (!motion) return;
  const t0 = performance.now(), dur = 1400;
  const step = now => {
    const p = Math.min((now - t0) / dur, 1);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add('in');
  $$('[data-count]', en.target).forEach(countUp);
  io.unobserve(en.target);
}), { rootMargin: '0px 0px -8% 0px', threshold: .12 });
$$('[data-rv], .prog-bar').forEach(el => io.observe(el));

/* ---------- curso: porcentagem do tempo decorrido ---------- */
(() => {
  const a = new Date(2025, 2, 1), b = new Date(2027, 6, 31);
  const p = Math.max(0, Math.min(100, Math.round((Date.now() - a) / (b - a) * 100)));
  $('#ads').style.setProperty('--w', p + '%'); $('#ads-v').textContent = p + '%';
})();

/* ---------- filtro dos projetos ---------- */
const cards = $$('#grid > li'), fbtns = $$('.filters button'), empty = $('#grid-empty');
fbtns.forEach(b => b.addEventListener('click', () => {
  if (b.getAttribute('aria-pressed') === 'true') return;
  const f = b.dataset.f;
  vt(() => {
    fbtns.forEach(x => x.setAttribute('aria-pressed', x === b));
    $('#grid').classList.toggle('filtrado', f !== 'all');
    let n = 0;
    cards.forEach(c => {
      const show = f === 'all' || c.dataset.tags.split(' ').includes(f);
      c.hidden = !show; if (show) { n++; c.classList.add('in'); }
    });
    empty.hidden = n > 0;
  });
}));

/* ---------- copiar e aviso ---------- */
const toast = $('#toast'); let tt;
const say = msg => { toast.textContent = msg; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 2200); };
$$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); say(t(b.dataset.msg || 'E-mail copiado')); }
  catch (e) { say(t('Não foi possível copiar.') + ' ' + b.dataset.copy); }
}));

/* ---------- formulário ---------- */
const form = $('#cform'), fstat = $('#fstat'), sendBtn = $('#f-send'), sendLbl = $('#f-send .lbl');
const status = (txt, kind = '') => { fstat.textContent = txt; fstat.className = 'fstat' + (kind ? ' ' + kind : ''); };
const mailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
let sending = false;
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (sending) return;
  const f = id => $('#' + id);
  const nome = f('f-nome').value.trim(), mail = f('f-email').value.trim(), assunto = f('f-assunto').value.trim(), msg = f('f-msg').value.trim();
  $$('.fld [aria-invalid]', form).forEach(x => x.removeAttribute('aria-invalid'));
  const bad = (id, txt) => { f(id).setAttribute('aria-invalid', 'true'); status(txt, 'err'); f(id).focus(); };
  if (!nome) return bad('f-nome', t('Escreva seu nome.'));
  if (!mailOk(mail)) return bad('f-email', t('Confira seu e-mail: ele precisa estar completo, como nome@empresa.com.'));
  if (msg.length < 5) return bad('f-msg', t('Escreva sua mensagem.'));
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

/* ---------- telefone e currículo opcionais ---------- */
if (CONFIG.phone) {
  const dg = CONFIG.phone.replace(/\D/g, ''), fmt = '(' + dg.slice(0, 2) + ') ' + dg.slice(2, -4) + '-' + dg.slice(-4);
  const li = $('#ct-phone'); $('a', li).href = 'https://wa.me/55' + dg; $('b', li).textContent = fmt; li.hidden = false;
  const info = $('#info-phone'); $('dd', info).textContent = fmt; info.hidden = false;
}
if (CONFIG.cv) $$('[data-cv]').forEach(a => { a.href = CONFIG.cv; a.hidden = false; });

$('#yr').textContent = new Date().getFullYear();
})();
