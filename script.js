document.addEventListener("DOMContentLoaded", () => {
    
    /* ==================================
       1. TYPEWRITER EFFECT
    ================================== */
    const typeWriterElement = document.getElementById('typewriter');
    const textToType = "Data-Driven Logistics & AI Automation";
    let charIndex = 0;
    
    function typeWriter() {
        if (charIndex < textToType.length) {
            typeWriterElement.innerHTML += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, Math.random() * 50 + 50); 
        }
    }
    
    setTimeout(typeWriter, 500);

    /* ==================================
       2. SCROLL REVEAL ANIMATIONS
    ================================== */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    /* ==================================
       3. NAVBAR SCROLL SPY & STYLING
    ================================== */
    const sections = document.querySelectorAll('section');
    const navLinksList = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        let current = '';
        
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.5)";
        } else {
            navbar.style.boxShadow = "none";
        }

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinksList.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    /* ==================================
       4. MOBILE MENU TOGGLE
    ================================== */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
    });

    navLinksList.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('nav-active');
        });
    });

    /* ==================================
       5. CUSTOM TRAILING CURSOR
    ================================== */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    // Only run custom cursor on desktop (not mobile touch screens)
    if (window.matchMedia("(hover: hover)").matches) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            // Dot follows instantly
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Outline follows with a smooth trailing delay
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Expand cursor when hovering over links, buttons, or project cards
        const hoverables = document.querySelectorAll('a, .btn, .hamburger, .project-card, .social-icon');
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.style.width = '60px';
                cursorOutline.style.height = '60px';
                cursorOutline.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.style.width = '40px';
                cursorOutline.style.height = '40px';
                cursorOutline.style.backgroundColor = 'transparent';
            });
        });
    }

    /* ==================================
       6. 3D MAGNETIC TILT EFFECT 
    ================================== */
    const tiltCards = document.querySelectorAll('.project-card');

    tiltCards.forEach(card => {
        // Only apply 3D effect on desktop
        if (window.matchMedia("(hover: hover)").matches) {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left; // Mouse X inside card
                const y = e.clientY - rect.top;  // Mouse Y inside card
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                // Calculate rotation (max 10 degrees)
                const rotateX = ((y - centerY) / centerY) * -10; 
                const rotateY = ((x - centerX) / centerX) * 10;
                
                // Apply 3D transform
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                card.style.borderColor = "rgba(59, 130, 246, 0.4)"; // Highlight border
            });

            card.addEventListener('mouseleave', () => {
                // Snap back to original position
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
                card.style.borderColor = "var(--glass-border)";
                card.style.transition = "transform 0.5s ease, border-color 0.5s ease";
            });
            
            card.addEventListener('mouseenter', () => {
                // Remove transition so it tracks mouse instantly while hovering
                card.style.transition = "none";
            });
        }
    });
});