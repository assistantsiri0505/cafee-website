
/* =====================================
   FORMA — CREATIVE DIGITAL STUDIO
   INTERACTIVE JAVASCRIPT
===================================== */


/* 1. SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(
    '.about-heading, .about-text, .about-gallery, .stats, .services-header, .service-card, .contact-content'
);

revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(35px)';
    element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
});

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';

            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


/* 2. MOBILE NAVIGATION */

const navbar = document.querySelector('.navbar');
const nav = document.querySelector('.navbar nav');

const menuButton = document.createElement('button');

menuButton.className = 'menu-toggle';
menuButton.innerHTML = '☰';
menuButton.setAttribute('aria-label', 'Open navigation menu');
menuButton.setAttribute('aria-expanded', 'false');

navbar.insertBefore(menuButton, nav);

menuButton.addEventListener('click', () => {

    const isOpen = nav.classList.toggle('active');

    menuButton.innerHTML = isOpen ? '✕' : '☰';
    menuButton.setAttribute('aria-expanded', isOpen);

});


// Close menu after clicking a link

nav.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

        nav.classList.remove('active');

        menuButton.innerHTML = '☰';
        menuButton.setAttribute('aria-expanded', 'false');

    });

});


/* 3. ACTIVE NAVIGATION LINK */

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar nav a');

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const currentId = entry.target.getAttribute('id');

            navLinks.forEach(link => {

                link.classList.remove('active');

                if (link.getAttribute('href') === `#${currentId}`) {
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

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

});


/* 5. BACK TO TOP BUTTON */

const topButton = document.createElement('button');

topButton.innerHTML = '↑';
topButton.className = 'back-to-top';
topButton.setAttribute('aria-label', 'Back to top');

document.body.appendChild(topButton);

window.addEventListener('scroll', () => {

    if (window.scrollY > 500) {
        topButton.classList.add('show');
    } else {
        topButton.classList.remove('show');
    }

});

topButton.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});


/* 6. SERVICE CARD INTERACTION */

const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {

    card.addEventListener('mouseenter', () => {
        card.style.transition = '0.4s ease';
    });

});


/* 7. IMAGE LOADING EFFECT */

const images = document.querySelectorAll('img');

images.forEach(img => {

    img.addEventListener('load', () => {
        img.classList.add('loaded');
    });

    if (img.complete) {
        img.classList.add('loaded');
    }

});


/* 8. CURRENT YEAR IN FOOTER */

const footerText = document.querySelector('footer p');

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} FORMA Creative Studio. All rights reserved.`;

}


/* =====================================
   JAVASCRIPT COMPLETED
===================================== */

console.log('FORMA Creative Studio is ready!');
