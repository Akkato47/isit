// ============================================
// Mobile Menu
// ============================================
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Close mobile menu when clicking on links
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        menuBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
    });
});

// ============================================
// Profile Switcher
// ============================================
const profileTabs = document.querySelectorAll('.profile-tab');
const profileCards = document.querySelectorAll('.profile-card');

profileTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const profileId = tab.dataset.profile;

        // Update tabs
        profileTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Update cards
        profileCards.forEach(card => {
            card.classList.remove('active');
            if (card.id === `profile-${profileId}`) {
                card.classList.add('active');
            }
        });
    });
});

// ============================================
// Scroll Animations (Intersection Observer)
// ============================================
const animateOnScroll = () => {
    const elements = document.querySelectorAll('[data-animate]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => observer.observe(el));
};

// ============================================
// Navbar Scroll Effect
// ============================================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.8)';
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// ============================================
// Smooth Scroll for Anchor Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Parallax Effect for Background Shapes
// ============================================
const shapes = document.querySelectorAll('.shape');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.1;
        shape.style.transform = `translateY(${scrollY * speed}px)`;
    });
});

// ============================================
// Stats Counter Animation
// ============================================
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);

    const updateCounter = () => {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
};

const observeStats = () => {
    const statValues = document.querySelectorAll('.stat-value');
    let animated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                statValues.forEach(stat => {
                    const text = stat.textContent;
                    // Handle different formats
                    if (text.includes('к')) {
                        const num = parseFloat(text.replace('к', '')) * 1000;
                        animateCounter(stat, num / 1000, 1500);
                        setTimeout(() => {
                            stat.textContent = text;
                        }, 1600);
                    } else {
                        const num = parseInt(text);
                        if (!isNaN(num)) {
                            animateCounter(stat, num, 1500);
                        }
                    }
                });
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        observer.observe(statsSection);
    }
};

// ============================================
// Typing Effect for Code Window
// ============================================
const typeCode = () => {
    const codeContent = document.querySelector('.code-content code');
    if (!codeContent) return;

    const originalHTML = codeContent.innerHTML;
    codeContent.innerHTML = '';
    codeContent.style.visibility = 'visible';

    let i = 0;
    const speed = 15;

    const type = () => {
        if (i < originalHTML.length) {
            // Handle HTML tags
            if (originalHTML[i] === '<') {
                const closeIndex = originalHTML.indexOf('>', i);
                codeContent.innerHTML += originalHTML.substring(i, closeIndex + 1);
                i = closeIndex + 1;
            } else {
                codeContent.innerHTML += originalHTML[i];
                i++;
            }
            setTimeout(type, speed);
        }
    };

    // Start typing when code window is visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(type, 500);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const codeWindow = document.querySelector('.code-window');
    if (codeWindow) {
        observer.observe(codeWindow);
    }
};

// ============================================
// Card Hover Effect (3D Tilt)
// ============================================
const addTiltEffect = () => {
    const cards = document.querySelectorAll('.about-card, .admission-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
};

// ============================================
// Skill Tags Animation
// ============================================
const animateSkillTags = () => {
    const skillTags = document.querySelectorAll('.skill-tag');

    skillTags.forEach((tag, index) => {
        tag.style.animationDelay = `${index * 0.1}s`;
    });
};

// ============================================
// Cursor Glow Effect
// ============================================
const createCursorGlow = () => {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    glow.style.cssText = `
        position: fixed;
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        transition: opacity 0.3s ease;
        opacity: 0;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
        glow.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
        glow.style.opacity = '0';
    });
};

// ============================================
// Initialize Everything
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    animateOnScroll();
    observeStats();
    typeCode();
    addTiltEffect();
    animateSkillTags();

    // Only add cursor glow on desktop
    if (window.innerWidth > 1024) {
        createCursorGlow();
    }

    // Add loading animation
    document.body.classList.add('loaded');
});

// ============================================
// Resize Handler
// ============================================
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 1024) {
            menuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
        }
    }, 250);
});
