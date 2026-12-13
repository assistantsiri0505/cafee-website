
/* =====================================
   NOIRÉ — LUXURY FASHION BRAND
   INTERACTIVE JAVASCRIPT
===================================== */


/* 1. MOBILE NAVIGATION */

const navbar = document.querySelector('.navbar');
const nav = document.querySelector('.navbar nav');

const menuButton = document.createElement('button');

menuButton.className = 'menu-toggle';
menuButton.innerHTML = '☰';
menuButton.setAttribute('aria-label', 'Toggle navigation');
menuButton.setAttribute('aria-expanded', 'false');

navbar.insertBefore(menuButton, nav);

menuButton.addEventListener('click', () => {

    const isOpen = nav.classList.toggle('active');

    menuButton.innerHTML = isOpen ? '✕' : '☰';

    menuButton.setAttribute(
        'aria-expanded',
        String(isOpen)
    );

});


// Close menu after selecting a section

nav.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

        nav.classList.remove('active');

        menuButton.innerHTML = '☰';
        menuButton.setAttribute('aria-expanded', 'false');

    });

});


/* 2. SCROLL REVEAL ANIMATIONS */

const revealItems = document.querySelectorAll(
    '.collection-heading, .product-card, .story-image, .story-content, .contact-heading, .contact-card'
);

revealItems.forEach(element => {

    element.classList.add('reveal');

});

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('visible');

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealItems.forEach(element => {
    revealObserver.observe(element);
});


/* 3. ACTIVE NAVIGATION */

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar nav a');

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const id = entry.target.id;

            navLinks.forEach(link => {

                link.classList.remove('active');

                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }

            });

        }

    });

}, {
    threshold: 0.35
});

sections.forEach(section => {
    sectionObserver.observe(section);
});


/* 4. NAVBAR SCROLL EFFECT */

window.addEventListener('scroll', () => {

    if (window.scrollY > 60) {

        navbar.classList.add('scrolled');

    } else {

        navbar.classList.remove('scrolled');

    }

}, { passive: true });


/* 5. BACK TO TOP BUTTON */

const topButton = document.createElement('button');

topButton.className = 'back-to-top';
topButton.innerHTML = '↑';
topButton.setAttribute('aria-label', 'Back to top');

document.body.appendChild(topButton);

window.addEventListener('scroll', () => {

    topButton.classList.toggle(
        'show',
        window.scrollY > 450
    );

}, { passive: true });

topButton.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});


/* 6. PRODUCT IMAGE INTERACTION */

const productCards = document.querySelectorAll('.product-card');

productCards.forEach((card, index) => {

    card.style.transitionDelay = `${index * 100}ms`;

    const image = card.querySelector('img');

    image.addEventListener('error', () => {

        image.alt = 'Fashion image unavailable';

    });

});


/* 7. IMAGE LOADING */

const images = document.querySelectorAll('img');

images.forEach(img => {

    img.addEventListener('load', () => {
        img.classList.add('loaded');
    });

    if (img.complete && img.naturalWidth > 0) {
        img.classList.add('loaded');
    }

});


/* 8. FOOTER YEAR */

const footerText = document.querySelector('footer p');

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} NOIRÉ. ALL RIGHTS RESERVED.`;

}


/* 9. MOBILE MENU ACCESSIBILITY */

document.addEventListener('click', event => {

    if (
        !navbar.contains(event.target) &&
        nav.classList.contains('active')
    ) {

        nav.classList.remove('active');

        menuButton.innerHTML = '☰';
        menuButton.setAttribute('aria-expanded', 'false');

    }

});


console.log('NOIRÉ — Luxury Experience Loaded ✨');

