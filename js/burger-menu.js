const burgerBtn = document.querySelector('.burger-menu');
const closeBtn = document.querySelector('.mobile-menu__close');
const mobileMenu = document.querySelector('.mobile-menu');
const backdrop = document.querySelector('[data-menu-backdrop]');
const menuLinks = document.querySelectorAll('.mobile-nav__link');

const DESKTOP_BREAKPOINT = 1024;

function openMenu() {
    if (!mobileMenu || !burgerBtn) return;

    mobileMenu.classList.add('is-open');
    backdrop?.classList.add('is-open');
    document.body.classList.add('menu-open');

    burgerBtn.setAttribute('aria-expanded', 'true');
    mobileMenu.setAttribute('aria-hidden', 'false');
}

function closeMenu() {
    if (!mobileMenu || !burgerBtn) return;

    mobileMenu.classList.remove('is-open');
    backdrop?.classList.remove('is-open');
    document.body.classList.remove('menu-open');

    burgerBtn.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
}

function toggleMenu() {
    const isOpen = mobileMenu?.classList.contains('is-open');
    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }
}

burgerBtn?.addEventListener('click', toggleMenu);
closeBtn?.addEventListener('click', closeMenu);
backdrop?.addEventListener('click', closeMenu);

menuLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu?.classList.contains('is-open')) {
        closeMenu();
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > DESKTOP_BREAKPOINT && mobileMenu?.classList.contains('is-open')) {
        closeMenu();
    }
});
