// Custom Cursor
const cursorDot = document.querySelector('[data-cursor-dot]');
const cursorOutline = document.querySelector('[data-cursor-outline]');

window.addEventListener('mousemove', function(e) {
    const posX = e.clientX;
    const posY = e.clientY;

    if(cursorDot && cursorOutline) {
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
        
        // Add a slight delay for the outline for a smooth trailing effect
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    }
});

// Cursor Hover Effects for Links/Buttons
const links = document.querySelectorAll('a, .hamburger');
links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        if(cursorOutline) cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
        if(cursorOutline) cursorOutline.style.backgroundColor = 'rgba(0, 210, 255, 0.1)';
    });
    link.addEventListener('mouseleave', () => {
        if(cursorOutline) cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
        if(cursorOutline) cursorOutline.style.backgroundColor = 'transparent';
    });
});

// Spotlight Card Hover Effect
const cards = document.querySelectorAll('.spotlight-card');
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if(hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (current && link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Intersection Observer for Reveal Animations
const revealOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Stop observing once revealed to keep it visible
            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

document.querySelectorAll('.reveal').forEach(element => {
    revealObserver.observe(element);
});

// Simple Typing Effect
const typingText = document.querySelector('.typing-text');
if (typingText) {
    const text = typingText.textContent;
    typingText.textContent = '';
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            typingText.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    
    // Start typing after initial load delay
    setTimeout(typeWriter, 500);
}

// Certificates Filter
const filterBtns = document.querySelectorAll('.cert-filter');
const certCards = document.querySelectorAll('.cert-card');

if (filterBtns && certCards) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            certCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.classList.remove('hide');
                    // Retrigger animation by removing and adding active
                    card.classList.remove('active');
                    setTimeout(() => {
                        card.classList.add('active');
                    }, 50);
                } else {
                    card.classList.add('hide');
                    card.classList.remove('active');
                }
            });
        });
    });
}

// 3D Tilt Magic Animation for Cert Cards
certCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.5s ease';
        setTimeout(() => {
            card.style.transition = '';
        }, 500);
    });
    
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'transform 0.1s ease';
    });
});

// Scroll Progress Bar + Back to Top + Navbar state
const scrollProgress = document.querySelector('[data-scroll-progress]');
const scrollTopBtn = document.querySelector('[data-scroll-top]');
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const ratio = max > 0 ? doc.scrollTop / max : 0;

    if (scrollProgress) scrollProgress.style.transform = `scaleX(${ratio})`;
    if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', window.scrollY > 600);
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// Copy Email Button
document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
        const value = btn.getAttribute('data-copy');
        const label = btn.querySelector('span');
        try {
            await navigator.clipboard.writeText(value);
            btn.classList.add('copied');
            if (label) label.textContent = 'Copied!';
            setTimeout(() => {
                btn.classList.remove('copied');
                if (label) label.textContent = 'Copy';
            }, 1600);
        } catch (e) {
            window.location.href = `mailto:${value}`;
        }
    });
});

// Subtle Parallax on Background Orbs
const orbs = document.querySelectorAll('.bg-orb');
window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);
    orbs.forEach((orb, i) => {
        const depth = (i + 1) * 14;
        orb.style.translate = `${(x * depth).toFixed(1)}px ${(y * depth).toFixed(1)}px`;
    });
}, { passive: true });