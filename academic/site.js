'use strict';

const languageButton = document.querySelector('#language');
const textBindings = [];
for (const [selector, attribute, key] of [
  ['[data-en]', 'textContent', 'en'],
  ['[data-en-label]', 'aria-label', 'enLabel'],
  ['[data-en-alt]', 'alt', 'enAlt']
]) {
  for (const element of document.querySelectorAll(selector)) {
    const property = attribute === 'textContent';
    textBindings.push({element, attribute, property, zh: property ? element.textContent : element.getAttribute(attribute), en: element.dataset[key]});
  }
}

let language = 'zh';
function setLanguage(value) {
  language = value === 'en' ? 'en' : 'zh';
  document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN';
  document.title = language === 'en' ? 'Jingqi Wen · Academic Homepage' : '温景淇 · 学术主页';
  languageButton.textContent = language === 'en' ? '中文' : 'EN';
  languageButton.setAttribute('aria-label', language === 'en' ? '切换至中文' : 'Switch to English');
  for (const binding of textBindings) {
    if (binding.property) binding.element.textContent = binding[language];
    else binding.element.setAttribute(binding.attribute, binding[language]);
  }
  document.dispatchEvent(new Event('site-language'));
}

try { setLanguage(localStorage.getItem('jingqi-home-language')); } catch { setLanguage('zh'); }
languageButton.addEventListener('click', () => {
  setLanguage(language === 'zh' ? 'en' : 'zh');
  try { localStorage.setItem('jingqi-home-language', language); } catch { /* Local-file settings may be disabled. */ }
});

const clockDate = document.querySelector('#clock-date');
const clockTime = document.querySelector('#clock-time');
const clockFormats = {
  zh: new Intl.DateTimeFormat('zh-CN', {timeZone:'Asia/Shanghai',year:'numeric',month:'long',day:'numeric',weekday:'long'}),
  en: new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Shanghai',year:'numeric',month:'long',day:'numeric',weekday:'short'}),
  time: new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'})
};
function updateClock() {
  const now = new Date();
  clockDate.textContent = clockFormats[language].format(now);
  clockTime.textContent = clockFormats.time.format(now);
  clockTime.dateTime = now.toISOString();
}
updateClock();
setInterval(updateClock, 1000);
document.addEventListener('site-language', updateClock);

const contactStatus = document.querySelector('#contact-status');
let clearContact;
for (const button of document.querySelectorAll('button.hero-contact-link')) {
  button.addEventListener('click', async () => {
    const value = button.querySelector('.hero-contact-value').textContent.trim();
    const email = button.id === 'copy-email';
    clearTimeout(clearContact);
    contactStatus.textContent = '';
    try {
      await navigator.clipboard.writeText(value);
      contactStatus.textContent = email
        ? (language === 'en' ? 'Email address copied.' : '已复制邮箱')
        : (language === 'en' ? 'QQ number copied.' : 'QQ 号已复制。');
      clearContact = setTimeout(() => { contactStatus.textContent = ''; }, 3000);
    } catch {
      contactStatus.textContent = (language === 'en' ? 'Select and copy manually: ' : '请手动复制 ') + value;
    }
  });
}
document.addEventListener('site-language', () => { contactStatus.textContent = ''; });

const earth = document.querySelector('.earth-cursor');
const finePointer = matchMedia('(hover:hover) and (pointer:fine)');
window.heroMouse = {active:false,x:0,y:0};
function hideEarth() {
  document.body.classList.remove('earth-active');
  window.heroMouse.active = false;
}
window.addEventListener('pointermove', event => {
  if (!finePointer.matches || event.pointerType !== 'mouse' || event.target.closest('dialog, video')) return hideEarth();
  window.heroMouse.active = true;
  window.heroMouse.x = 2 * event.clientX / window.innerWidth - 1;
  window.heroMouse.y = 2 * event.clientY / window.innerHeight - 1;
  earth.style.transform = 'translate(' + event.clientX + 'px,' + event.clientY + 'px) translate(-50%,-50%)';
  earth.classList.toggle('is-hover', Boolean(event.target.closest('a,button,summary')));
  document.body.classList.add('earth-active');
}, {passive:true});
document.documentElement.addEventListener('pointerleave', hideEarth);
window.addEventListener('blur', hideEarth);
finePointer.addEventListener('change', hideEarth);

const nav = [...document.querySelectorAll('nav a')];
const targets = nav.map(link => ({link, section: document.querySelector(link.hash)}));
targets.sort((a, b) => a.section.compareDocumentPosition(b.section) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
let scrollFrame = 0;
function updateNavigation() {
  scrollFrame = 0;
  const line = document.querySelector('.header').offsetHeight + 70;
  let current = null;
  for (const {link, section} of targets) {
    if (section.getBoundingClientRect().top <= line) current = link;
  }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = targets.at(-1).link;
  for (const link of nav) {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateNavigation);
}, {passive: true});
window.addEventListener('resize', updateNavigation);
updateNavigation();
