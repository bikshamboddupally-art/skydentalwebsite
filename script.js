// script.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navigation
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    const navActions = document.getElementById('nav-actions');

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        // Change icon based on state
        const icon = mobileBtn.querySelector('i');
        if (navLinks.classList.contains('nav-active')) {
            icon.classList.remove('ph-list');
            icon.classList.add('ph-x');
        } else {
            icon.classList.remove('ph-x');
            icon.classList.add('ph-list');
        }
    });

    // Close mobile menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('nav-active');
            const icon = mobileBtn.querySelector('i');
            icon.classList.remove('ph-x');
            icon.classList.add('ph-list');
        });
    });

    // 3. Scroll Animation (Intersection Observer)
    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (!prefersReducedMotion.matches) {
        const animatedElements = document.querySelectorAll('.fade-in, .slide-up, .pop-in');
        
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        animatedElements.forEach(el => {
            observer.observe(el);
        });
    } else {
        // Fallback for reduced motion
        document.querySelectorAll('.fade-in, .slide-up, .pop-in').forEach(el => {
            el.classList.add('visible');
            el.style.opacity = '1';
            el.style.transform = 'none';
            el.style.transition = 'none';
        });
    }

    // 4. Testimonial Auto-scroll (Simple implementation)
    const slider = document.getElementById('testimonial-slider');
    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });
    slider.addEventListener('mouseleave', () => {
        isDown = false;
    });
    slider.addEventListener('mouseup', () => {
        isDown = false;
    });
    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2; // Scroll-fast
        slider.scrollLeft = scrollLeft - walk;
    });

    // 5. 3D Scroll Hero Animation
    const scrollContainer = document.getElementById('scroll-container');
    const scrollCard = document.getElementById('scroll-card');
    
    if (scrollContainer && scrollCard && !prefersReducedMotion.matches) {
        window.addEventListener('scroll', () => {
            const windowHeight = window.innerHeight;
            // Simply map progress to scrollY since it's the hero element
            // This guarantees it responds instantly as soon as they scroll down.
            let rawProgress = window.scrollY / 400;
            let progress = Math.min(Math.max(rawProgress, 0), 1);
            
            // Map to Framer Motion values:
            // rotateX: 20 -> 0
            // scale: 0.9 -> 1 (mobile: 0.7 -> 0.9)
            // translateY: 0 -> -100px
            const isMobile = window.innerWidth <= 768;
            const startScale = isMobile ? 0.7 : 0.9;
            const endScale = isMobile ? 0.9 : 1;
            
            const rotateX = 20 - (progress * 20);
            const scale = startScale + (progress * (endScale - startScale));
            const translateY = progress * -100;
            
            scrollCard.style.transform = `rotateX(${rotateX}deg) scale(${scale}) translateY(${translateY}px)`;
            
            // Add dynamic shadow as it "lifts"
            const shadowOpacity = 0.25 - (progress * 0.15);
            scrollCard.style.boxShadow = `0 ${50 + (progress*50)}px ${100 + (progress*50)}px -20px rgba(14, 165, 233, ${shadowOpacity})`;
        });
        
        // Trigger once to set initial state correctly if scrolled down on load
        window.dispatchEvent(new Event('scroll'));
    }
});
