/* ================= Mobile menu ================= */
const body = document.body;
const burgerBtn = document.querySelector('.burger-btn');
const mobileMenu = document.querySelector('#mobile-menu');
const menuCloseTriggers = document.querySelectorAll('[data-menu-close]');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

const openMenu = () => {
    body.classList.add('menu-open');
    burgerBtn.setAttribute('aria-expanded', 'true');
    mobileMenu.setAttribute('aria-hidden', 'false');
};

const closeMenu = () => {
    body.classList.remove('menu-open');
    burgerBtn.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
};

burgerBtn.addEventListener('click', openMenu);
menuCloseTriggers.forEach((el) => el.addEventListener('click', closeMenu));

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && body.classList.contains('menu-open')) {
        closeMenu();
        burgerBtn.focus();
    }
});

// Close the menu if the screen is resized to desktop
window.matchMedia('(min-width: 1200px)').addEventListener('change', (e) => {
    if (e.matches) closeMenu();
});

/* ================= Active link on scroll ================= */
const sections = [...mobileNavLinks]
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

const setActiveLink = (id) => {
    mobileNavLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
    });
};

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
    },
    { rootMargin: '-45% 0px -50% 0px' }
);

sections.forEach((section) => sectionObserver.observe(section));

/* ================= Taste cards flip (touch devices) ================= */
const tasteCards = document.querySelectorAll('.taste-card');
const canHover = window.matchMedia('(hover: hover)');

tasteCards.forEach((card) => {
    card.addEventListener('click', () => {
        if (canHover.matches) return; // desktop flips on hover via CSS
        card.classList.toggle('is-flipped');
    });

    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            card.classList.toggle('is-flipped');
        }
    });
});

/* ================= Sliders ================= */
const productsSwiper = new Swiper('.products-swiper', {
    loop: false,
    grabCursor: true,
    slidesPerView: 'auto',
    spaceBetween: 16,

    pagination: {
        el: '.products-pagination',
        clickable: true,
    },

    breakpoints: {
        768: {
            spaceBetween: 20,
        },
        1200: {
            spaceBetween: 18,
        },
    },
});

const reviewsSwiper = new Swiper('.reviews-swiper', {
    loop: false,
    grabCursor: true,
    slidesPerView: 1,
    spaceBetween: 16,
    autoHeight: false,

    pagination: {
        el: '.reviews-pagination',
        clickable: true,
    },

    breakpoints: {
        768: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        1200: {
            slidesPerView: 3,
            spaceBetween: 28,
        },
    },
});
