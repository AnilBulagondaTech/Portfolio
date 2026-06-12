// ===== SMOOTH SCROLLING =====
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

// ===== NAVIGATION ACTIVE LINK =====
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===== HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// ===== FORM VALIDATION AND SUBMISSION =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Basic validation
        if (name.trim() === '' || email.trim() === '' || subject.trim() === '' || message.trim() === '') {
            alert('Please fill in all fields');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Show success message
        alert('Thank you for your message! I will get back to you soon.');
        
        // Reset form
        contactForm.reset();
    });
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill cards and project cards
document.querySelectorAll('.skill-category, .project-card, .cert-card, .stat-card, .soft-skill-card, .timeline-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    observer.observe(el);
});

// Add fadeInUp animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ===== PARALLAX EFFECT =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        hero.style.backgroundPosition = `0px ${scrolled * 0.5}px`;
    }
});

// ===== SKILL PROGRESS ANIMATION =====
let skillsAnimated = false;

const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !skillsAnimated) {
                skillsAnimated = true;
                animateSkillBars();
                skillObserver.unobserve(entry.target);
            }
        });
    });
    skillObserver.observe(skillsSection);
}

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach((bar, index) => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.transition = 'width 1.5s ease';
            bar.style.width = width;
        }, index * 100);
    });
}

// ===== TYPING ANIMATION FOR HERO TITLE =====
const heroTitle = document.querySelector('.hero-title');
if (heroTitle && heroTitle.textContent.includes('Anil Kumar')) {
    const originalText = heroTitle.innerHTML;
    heroTitle.innerHTML = '';
    
    const textNodes = [];
    const fragment = document.createDocumentFragment();
    
    // Split text to preserve highlighting
    const parts = originalText.split(/(<span class="highlight">[^<]+<\/span>)/);
    
    let charIndex = 0;
    parts.forEach(part => {
        if (part.includes('highlight')) {
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = part;
            const span = tempDiv.querySelector('span');
            textNodes.push({ element: span, text: span.textContent });
            fragment.appendChild(span);
        } else {
            textNodes.push({ text: part, element: null });
        }
    });
    
    // Simple fade-in for now (typing effect can be complex with HTML)
    heroTitle.appendChild(fragment);
}

// ===== SCROLL TO TOP BUTTON =====
let scrollTopButton;

window.addEventListener('scroll', () => {
    if (!scrollTopButton) {
        scrollTopButton = document.querySelector('.scroll-to-top');
        if (!scrollTopButton) {
            scrollTopButton = document.createElement('button');
            scrollTopButton.className = 'scroll-to-top';
            scrollTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
            scrollTopButton.style.cssText = `
                position: fixed;
                bottom: 30px;
                right: 30px;
                width: 45px;
                height: 45px;
                border-radius: 50%;
                background: linear-gradient(135deg, #0066ff 0%, #00d4ff 100%);
                border: none;
                color: white;
                font-size: 1.2rem;
                cursor: pointer;
                display: none;
                align-items: center;
                justify-content: center;
                z-index: 999;
                transition: all 0.3s ease;
                box-shadow: 0 5px 20px rgba(0, 102, 255, 0.3);
            `;
            document.body.appendChild(scrollTopButton);
            
            scrollTopButton.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }
    
    if (window.pageYOffset > 300) {
        scrollTopButton.style.display = 'flex';
    } else {
        scrollTopButton.style.display = 'none';
    }
});

// ===== DARK MODE / LIGHT MODE TOGGLE =====
// Optional: Uncomment to add theme toggle
/*
const themeToggle = document.createElement('button');
themeToggle.className = 'theme-toggle';
themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
themeToggle.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    width: 45px;
    height: 45px;
    border-radius: 50%;
    background: var(--card-bg);
    border: 1px solid rgba(0, 102, 255, 0.2);
    color: var(--text-primary);
    cursor: pointer;
    z-index: 999;
    transition: all 0.3s ease;
`;

document.body.appendChild(themeToggle);
*/

// ===== CURSOR EFFECT =====
document.addEventListener('mousemove', (e) => {
    const cursorDot = document.querySelector('.cursor-dot');
    if (cursorDot) {
        cursorDot.style.left = e.clientX + 'px';
        cursorDot.style.top = e.clientY + 'px';
    }
});

// ===== NAVBAR BACKGROUND ON SCROLL =====
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        navbar.style.background = 'rgba(10, 14, 39, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// ===== LAZY LOADING =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== MOBILE MENU RESPONSIVE =====
if (window.innerWidth <= 768) {
    if (navMenu) {
        navMenu.style.display = 'none';
    }
}

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        if (navMenu) {
            navMenu.style.display = 'flex';
        }
    }
});

// ===== PRELOAD ANIMATIONS =====
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});
