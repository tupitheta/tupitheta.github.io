/* ============================================================
   TUPITHETA — Main JavaScript (GSAP Animations & Interactions)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ── Register GSAP Plugins ──
    gsap.registerPlugin(ScrollTrigger);

    // ── Global Defaults ──
    gsap.defaults({
        ease: 'power3.out',
        duration: 1
    });

    // ============================================================
    // NAVIGATION
    // ============================================================

    const nav = document.getElementById('main-nav');
    const hamburger = document.getElementById('nav-hamburger');
    const navLinks = document.getElementById('nav-links');

    // Scroll state change
    ScrollTrigger.create({
        start: 'top -80',
        onUpdate: (self) => {
            if (self.direction === 1 || window.scrollY > 80) {
                nav.classList.add('scrolled');
            }
            if (window.scrollY <= 80) {
                nav.classList.remove('scrolled');
            }
        }
    });

    // Hamburger toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
        document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    // Custom Scroll for Sign Up - centers the contact section
    document.querySelectorAll('[href="#contact"]').forEach(cta => {
        cta.addEventListener('click', (e) => {
            e.preventDefault();
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            // Close mobile nav if it's open
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // ============================================================
    // HERO ANIMATIONS
    // ============================================================

    const heroTl = gsap.timeline({ delay: 0.3 });

    heroTl
        .to('.hero__tagline', {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out'
        })
        .from('.hero__title-line', {
            y: 120,
            opacity: 0,
            stagger: 0.15,
            duration: 1.2,
            ease: 'power4.out'
        }, '-=0.4')
        .to('.hero__subtitle', {
            opacity: 1,
            y: 0,
            duration: 0.8
        }, '-=0.6')
        .to('.hero__actions', {
            opacity: 1,
            y: 0,
            duration: 0.8
        }, '-=0.5')
        .to('.hero__scroll-indicator', {
            opacity: 1,
            duration: 0.6
        }, '-=0.3');

    // ============================================================
    // FAQ — Accordion Interaction
    // ============================================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-item__question');
        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');

            // Close all other items (accordion behavior)
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Toggle current item
            if (!isOpen) {
                item.classList.add('active');
            }
        });
    });



    // ============================================================
    // SMOOTH SCROLL for anchor links
    // ============================================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top + window.scrollY;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================================
    // FIREFLIES MOUSE EFFECT
    // ============================================================

    const numFireflies = 8;
    const fireflies = [];

    // Initialize firefly DOM elements
    for (let i = 0; i < numFireflies; i++) {
        const f = document.createElement('div');
        f.classList.add('firefly');
        document.body.appendChild(f);
        fireflies.push(f);

        // Infinite random pulsing (opacity and size)
        gsap.to(f, {
            opacity: gsap.utils.random(0.3, 0.9),
            scale: gsap.utils.random(0.8, 1.8),
            duration: gsap.utils.random(1, 3),
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: gsap.utils.random(0, 2)
        });
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Swarm logic using GSAP ticker for smooth un-tied animation
    gsap.ticker.add(() => {
        const time = Date.now() / 1000;
        
        fireflies.forEach((f, i) => {
            const currentX = gsap.getProperty(f, "x") || (window.innerWidth / 2);
            const currentY = gsap.getProperty(f, "y") || (window.innerHeight / 2);
            
            // Slower floating mechanics around the cursor
            const wanderX = Math.sin((time * 0.4) + i * 1.5) * 45;
            const wanderY = Math.cos((time * 0.4) + i * 2.5) * 45;
            
            const targetX = mouseX + wanderX;
            const targetY = mouseY + wanderY;
            
            // Much softer/slower lag factor so they drift gracefully
            const ease = 0.012 + (i * 0.004);
            
            gsap.set(f, {
                x: currentX + (targetX - currentX) * ease,
                y: currentY + (targetY - currentY) * ease
            });
        });
    });

    // ============================================================
    // FIX LAYOUT SHIFT ISSUES (ScrollTrigger Refresh)
    // ============================================================
    // When web fonts load, the layout shifts, breaking GSAP scroll positions.
    // This forces GSAP to recalculate all trigger positions.
    if (document.fonts) {
        document.fonts.ready.then(() => {
            ScrollTrigger.refresh();
        });
    }

    window.addEventListener('load', () => {
        ScrollTrigger.refresh();
    });

});
