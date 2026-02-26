/**
 * Toyota SUV Showcase - Antigravity Interaction Engine
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Loader Removal
    const loader = document.querySelector('.loader-wrapper');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 800);
        }, 500);
    });

    // 2. Navigation Scroll Effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 3. Antigravity Tilt Effect with Inertia
    const tiltElements = document.querySelectorAll('.tilt-element');

    tiltElements.forEach(el => {
        let reqId;
        let targetX = 0, targetY = 0;
        let currentX = 0, currentY = 0;
        const img = el.querySelector('img');

        const updateTilt = () => {
            currentX += (targetX - currentX) * 0.1;
            currentY += (targetY - currentY) * 0.1;

            el.style.transform = `perspective(1000px) rotateX(${currentX}deg) rotateY(${currentY}deg) translateY(${currentX < 0 ? -10 : 0}px)`;
            if (img) {
                img.style.transform = `translateX(${-currentY}px) translateY(${currentX}px) scale(1.05)`;
            }
            reqId = requestAnimationFrame(updateTilt);
        };

        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            targetX = (y - centerY) / 8;
            targetY = (centerX - x) / 8;

            if (!reqId) reqId = requestAnimationFrame(updateTilt);
        });

        el.addEventListener('mouseleave', () => {
            targetX = 0;
            targetY = 0;
            setTimeout(() => {
                cancelAnimationFrame(reqId);
                reqId = null;
                el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
                if (img) img.style.transform = 'translate(0, 0) scale(1)';
            }, 500);
        });
    });

    // 4. Scroll Reveal Animations (Intersection Observer)
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                if (entry.target.classList.contains('performance-grid')) {
                    animateStats();
                }
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    document.querySelectorAll('section, .model-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transition = 'all 1s var(--smooth-easing)';
        el.style.transform = 'translateY(30px)';
        revealObserver.observe(el);
    });

    // CSS for Active State (normally in .css but added here via JS for immediate effect if needed)
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        section.active, .model-card.active { opacity: 1 !important; transform: translateY(0) !important; }
    `;
    document.head.appendChild(styleSheet);

    // 5. Stats Counter Animation
    function animateStats() {
        const stats = document.querySelectorAll('.stat-number');
        stats.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const speed = 200;
            const updateCount = () => {
                const count = +stat.innerText;
                const inc = target / speed;
                if (count < target) {
                    stat.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 1);
                } else {
                    stat.innerText = target;
                }
            };
            updateCount();
        });
    }

    // 6. Particle Background Animation (Simple Canvas-less implementation)
    function createParticles() {
        const container = document.getElementById('particles-js');
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            const size = Math.random() * 3 + 1;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            particle.style.opacity = Math.random() * 0.5;
            particle.style.position = 'absolute';
            particle.style.backgroundColor = i % 2 === 0 ? 'var(--toyota-red)' : 'white';
            particle.style.borderRadius = '50%';
            particle.style.boxShadow = `0 0 10px ${particle.style.backgroundColor}`;
            container.appendChild(particle);

            animateParticle(particle);
        }
    }

    function animateParticle(p) {
        const duration = Math.random() * 10000 + 5000;
        const xMove = (Math.random() - 0.5) * 200;
        const yMove = (Math.random() - 0.5) * 200;

        p.animate([
            { transform: 'translate(0, 0)', opacity: 0 },
            { transform: `translate(${xMove / 2}px, ${yMove / 2}px)`, opacity: 0.5, offset: 0.5 },
            { transform: `translate(${xMove}px, ${yMove}px)`, opacity: 0 }
        ], {
            duration: duration,
            iterations: Infinity,
            easing: 'ease-in-out'
        });
    }
    createParticles();

    // 7. Theme Toggle
    const themeBtn = document.getElementById('theme-toggle');
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        themeBtn.innerText = document.body.classList.contains('light-theme') ? '☀️' : '🌓';
    });

    // 8. Form Validation & Submission
    const form = document.getElementById('booking-form');
    const formMsg = document.getElementById('form-msg');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        btn.innerText = 'Processing...';
        btn.disabled = true;

        setTimeout(() => {
            formMsg.innerHTML = '<span style="color: #4CAF50;">Registration Successful! We will contact you soon.</span>';
            form.reset();
            btn.innerText = 'Reserve Experience';
            btn.disabled = false;
        }, 1500);
    });

    // 9. Parallax Hero Effect
    window.addEventListener('scroll', () => {
        const heroImg = document.getElementById('hero-img');
        const scroll = window.pageYOffset;
        if (heroImg) {
            heroImg.style.transform = `translateY(${scroll * 0.2}px)`;
        }
    });

    // 10. Mobile Menu Toggle
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuBtn.classList.toggle('open');
            const bars = menuBtn.querySelectorAll('.bar');
            if (menuBtn.classList.contains('open')) {
                bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });
    }

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                menuBtn.classList.remove('open');
                const bars = menuBtn.querySelectorAll('.bar');
                bars.forEach(bar => bar.style.transform = 'none');
                bars[1].style.opacity = '1';
            }
        });
    });

    // 11. Hero Model Selector
    const dots = document.querySelectorAll('.selector-dot');
    const heroImg = document.getElementById('hero-img');
    const modelData = {
        rav4: { src: 'rav4.png', title: 'Toyota RAV4', filter: 'none' },
        highlander: { src: 'highlander.png', title: 'Toyota Highlander', filter: 'none' },
        land_cruiser: { src: 'land_cruiser.png', title: 'Land Cruiser', filter: 'none' },
        corolla_cross: { src: 'rav4.png', title: 'Corolla Cross', filter: 'hue-rotate(150deg)' }
    };

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const model = dot.getAttribute('data-model');
            if (modelData[model]) {
                // Fade out
                heroImg.style.opacity = '0';
                heroImg.style.transform = 'translateY(20px) scale(0.9)';

                setTimeout(() => {
                    heroImg.src = modelData[model].src;
                    heroImg.alt = modelData[model].title;
                    heroImg.style.filter = modelData[model].filter;

                    // Update active dot
                    dots.forEach(d => d.classList.remove('active'));
                    dot.classList.add('active');

                    // Fade in
                    heroImg.style.opacity = '1';
                    heroImg.style.transform = 'translateY(0) scale(1)';
                }, 400);
            }
        });
    });

    // 12. Floating Action Button & Scroll Logic
    const fab = document.querySelector('.fab');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            fab.classList.add('show');
        } else {
            fab.classList.remove('show');
        }
    });

    // 13. Smooth Scroll Enhancement
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
