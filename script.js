// ========================================
// Inkwang Lee Portfolio - JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initNavigation();
    initScrollAnimations();
    initTypingEffect();
    initTerminalAnimation();
    initSmoothScroll();
    initScrollProgress();
});

// ========================================
// Navigation
// ========================================
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    navToggle?.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.boxShadow = 'none';
        }

        // Active link highlighting
        updateActiveLink();

        lastScroll = currentScroll;
    });

    // Update active navigation link
    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(l => l.classList.remove('active'));
                link?.classList.add('active');
            }
        });
    }
}

// ========================================
// Scroll Animations (Enhanced from example)
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add animation class and observe elements
    const animatedElements = document.querySelectorAll(
        '.section-header, .about-content, .about-text, .about-visual, .skill-category, .project-card, ' +
        '.timeline-item, .contact-item, .highlight-item, .hero-badge, .hero-title, ' +
        '.hero-subtitle, .hero-description, .hero-cta, .hero-stats'
    );

    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Counter animation for stats
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => statsObserver.observe(stat));
}

// Counter animation
function animateCounter(element) {
    const target = element.innerText;
    const isPercentage = target.includes('%');
    const isSlash = target.includes('/');

    if (isSlash) {
        // Handle fraction format (40/40)
        const [num, denom] = target.split('/').map(n => parseInt(n));
        animateNumber(element, 0, num, 1500, (val) => `${val}/${denom}`);
    } else if (isPercentage) {
        // Handle percentage
        const num = parseInt(target);
        animateNumber(element, 0, num, 1500, (val) => `${val}%`);
    } else {
        // Handle regular number
        const num = parseInt(target);
        animateNumber(element, 0, num, 1500);
    }
}

function animateNumber(element, start, end, duration, formatter = (val) => val.toString()) {
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(start + (end - start) * easeOutQuart);

        element.innerText = formatter(current);

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// ========================================
// Typing Effect
// ========================================
function initTypingEffect() {
    const typingElement = document.querySelector('.typing-text');
    if (!typingElement) return;

    const texts = [
        'Cybersecurity Professional & SOC Analyst',
        'SIEM & ELK Stack Specialist',
        'MITRE ATT&CK & Threat Detection Expert',
        'Python Security Automation Developer'
    ];

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    function type() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 80;
        }

        if (!isDeleting && charIndex === currentText.length) {
            typingSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingSpeed = 500; // Pause before typing new text
        }

        setTimeout(type, typingSpeed);
    }

    // Start typing after initial delay
    setTimeout(type, 1000);
}

// ========================================
// Terminal Animation
// ========================================
function initTerminalAnimation() {
    const terminalBody = document.querySelector('.terminal-body');
    if (!terminalBody) return;

    const commands = [
        { type: 'command', prompt: '$', text: 'whoami', delay: 500 },
        { type: 'output', text: 'inkwang_lee', delay: 300 },
        { type: 'command', prompt: '$', text: 'cat goals.txt', delay: 800 },
        { type: 'output', text: '> SOC Analyst / Cybersecurity Analyst\n> Threat Detection & Incident Response\n> Security Automation & SIEM\n> Continuous Learning', delay: 400 },
        { type: 'command', prompt: '$', text: 'echo $STATUS', delay: 800 },
        { type: 'output', text: 'Ready to Contribute!', class: 'success', delay: 300 }
    ];

    // Clear terminal body
    terminalBody.innerHTML = '';

    let currentIndex = 0;
    let totalDelay = 0;

    // Observer to start animation when terminal is visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                runTerminalAnimation();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(terminalBody);

    function runTerminalAnimation() {
        commands.forEach((cmd, index) => {
            totalDelay += cmd.delay;

            setTimeout(() => {
                if (cmd.type === 'command') {
                    const line = document.createElement('div');
                    line.className = 'terminal-line';
                    line.innerHTML = `
                        <span class="prompt">${cmd.prompt}</span>
                        <span class="command"></span>
                    `;
                    terminalBody.appendChild(line);

                    // Type command character by character
                    const commandSpan = line.querySelector('.command');
                    typeText(commandSpan, cmd.text, 50);
                } else {
                    const output = document.createElement('div');
                    output.className = `terminal-output ${cmd.class || ''}`;
                    output.innerHTML = cmd.text.replace(/\n/g, '<br>');
                    terminalBody.appendChild(output);
                }

                // Add cursor at the end
                if (index === commands.length - 1) {
                    setTimeout(() => {
                        const cursorLine = document.createElement('div');
                        cursorLine.className = 'terminal-line';
                        cursorLine.innerHTML = `
                            <span class="prompt">$</span>
                            <span class="cursor">_</span>
                        `;
                        terminalBody.appendChild(cursorLine);
                    }, 500);
                }
            }, totalDelay);
        });
    }

    function typeText(element, text, speed) {
        let i = 0;
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }
}

// ========================================
// Smooth Scroll
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// Scroll Progress Indicator
// ========================================
function initScrollProgress() {
    // Create progress bar
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.innerHTML = '<div class="scroll-progress-bar"></div>';
    document.body.appendChild(progressBar);

    // Add styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .scroll-progress {
            position: fixed;
            top: 72px;
            left: 0;
            right: 0;
            height: 3px;
            background: rgba(55, 65, 81, 0.3);
            z-index: 999;
        }
        .scroll-progress-bar {
            height: 100%;
            background: linear-gradient(90deg, var(--primary), var(--secondary));
            width: 0%;
            transition: width 0.1s ease-out;
        }
    `;
    document.head.appendChild(style);

    // Update on scroll
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;

        document.querySelector('.scroll-progress-bar').style.width = `${progress}%`;
    });
}

// ========================================
// Utility Functions
// ========================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.className = 'ripple';

        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: rippleEffect 0.6s ease-out;
            pointer-events: none;
        `;

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Parallax effect for hero section (Enhanced)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');

    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - scrolled / 600;
    }

    // Fade out scroll indicator on scroll
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        if (scrolled > 100) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.pointerEvents = 'auto';
        }
    }
});

// Easter egg - Konami code
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateEasterEgg() {
    document.body.style.transition = 'filter 0.5s ease';
    document.body.style.filter = 'hue-rotate(180deg)';

    setTimeout(() => {
        document.body.style.filter = 'none';
    }, 3000);

    console.log('%c🔐 Security Mode Activated! 🔐', 'font-size: 24px; color: #00d4ff;');
}

// Console message
console.log('%c🛡️ Inkwang Lee - Cybersecurity Portfolio', 'font-size: 20px; font-weight: bold; color: #00d4ff;');
console.log('%cInterested in security? Check out my projects!', 'font-size: 14px; color: #9ca3af;');
console.log('%cGitHub: github.com/inkwanglee/Network-Security-Portfolio', 'font-size: 12px; color: #10b981;');
