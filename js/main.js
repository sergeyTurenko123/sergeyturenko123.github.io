const contactWidget = document.createElement('div');

contactWidget.className = 'contact-widget';

contactWidget.innerHTML = `
    <button class="contact-toggle" type="button">
        <span data-uk="Зв’язатися зі мною"
              data-en="Contact me">
            Зв’язатися зі мною
        </span>
    </button>

    <div class="contact-panel" hidden>
        <a href="https://t.me/serg8115" target="_blank"
           rel="noopener noreferrer">
            Telegram
        </a>

        <a href="mailto:sergej_petrovich_8484@ukr.net">
            Email
        </a>
    </div>
`;

document.body.appendChild(contactWidget);

const contactToggle = contactWidget.querySelector('.contact-toggle');
const contactPanel = contactWidget.querySelector('.contact-panel');

contactToggle.addEventListener('click', () => {
    contactPanel.hidden = !contactPanel.hidden;
});

document.addEventListener('click', (event) => {
    if (!contactWidget.contains(event.target)) {
        contactPanel.hidden = true;
    }
});

(() => { const buttons = [...document.querySelectorAll('[data-lang]')]; function setLanguage(lang) { if (!['uk', 'en'].includes(lang)) lang = 'uk'; document.documentElement.lang = lang; document.querySelectorAll('[data-uk][data-en]').forEach(el => { el.textContent = el.dataset[lang] }); buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang))); try { localStorage.setItem('portfolio-language', lang) } catch (e) { } } buttons.forEach(b => b.addEventListener('click', () => setLanguage(b.dataset.lang))); let lang = 'uk'; try { lang = localStorage.getItem('portfolio-language') || 'uk' } catch (e) { } setLanguage(lang) })();


const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.navlinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.addEventListener('click', (event) => {
    if (!navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)) {
        navLinks.classList.remove('active');
    }
});