// One set of links serves desktop and mobile, including without JavaScript.
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const narrowScreen = window.matchMedia('(max-width: 37.5rem)');

function setMenuOpen(isOpen) {
    menuButton.setAttribute('aria-expanded', String(isOpen));
}

menuButton.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuButton.focus();
    }
});

function dismissMenu(event) {
    if (!menuButton.contains(event.target) && !nav.contains(event.target)) {
        setMenuOpen(false);
    }
}

document.addEventListener('click', dismissMenu);
document.addEventListener('focusin', dismissMenu);
nav.addEventListener('click', () => setMenuOpen(false));
narrowScreen.addEventListener('change', () => setMenuOpen(false));
menuButton.hidden = false;

// Align news and abstracts with the left edge of Research, even after fonts load.
const readingArea = document.querySelector('main.home, main.research');
const researchLink = nav.querySelector('a[href="research-en.html"]');
if (readingArea && researchLink && 'ResizeObserver' in window) {
    const alignText = new ResizeObserver(() => {
        const width = researchLink.getBoundingClientRect().left - readingArea.getBoundingClientRect().left;
        if (width > 0) readingArea.style.setProperty('--reading-width', `${width}px`);
    });
    alignText.observe(nav);
    alignText.observe(document.querySelector('.site-header'));
}
