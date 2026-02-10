/* ========================================
   GLOBAL ELITE HOSTESSING AGENCY - JAVASCRIPT
   Interactive animations and effects
   Everything moves - images, text, buttons!
   ======================================== */

// ===== INITIALIZE ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', function() {
    initPurpleRain();
    initScrollAnimations();
    initScrollToTop();
    initNavbarScroll();
    initSmoothScroll();
    initFloatingImages();
    initTextHoverEffects();
    initAOS();
    initMobileAnimations();
    initContinuousAnimations();
    initTouchHoverEffects();
    initAboutPage();
});

/* =====================================
   AOS INITIALIZATION
   Initialize Animate On Scroll library with continuous animations
   ===================================== */
function initAOS() {
    AOS.init({
        duration: 800,
        once: false,
        offset: 100,
        easing: 'ease-in-out',
        delay: 100,
        mirror: true
    });
}

/* =====================================
   CONTINUOUS ANIMATIONS
   Ensure animations work continuously without page reload
   ===================================== */
function initContinuousAnimations() {
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (Math.abs(scrollTop - lastScrollTop) > 50) {
            AOS.refresh();
        }
        
        lastScrollTop = scrollTop;
    }, { passive: true });
    
    window.addEventListener('resize', function() {
        AOS.refresh();
    });
    
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(function() {
            AOS.refresh();
        }, 150);
    }, { passive: true });
}

/* =====================================
   TOUCH HOVER EFFECTS - FIXED VERSION
   Ensure hover effects work on mobile/touch devices
   WITHOUT blocking link clicks
   ===================================== */
function initTouchHoverEffects() {
    // IMPORTANT: Do NOT add touch effects to actual links - let them work normally
    const hoverElements = document.querySelectorAll('.hover-bounce, .hover-sway, .hover-color-change, .hover-text-effect, .section-image, .service-icon-card');
    
    hoverElements.forEach(element => {
        // Skip if element is a link or contains important links
        if (element.tagName === 'A' || element.closest('.footer-section') || element.closest('.social-links')) {
            return;
        }
        
        element.addEventListener('touchstart', function(e) {
            // DO NOT use e.preventDefault() - it blocks links!
            
            this.classList.add('touch-active');
            
            if (this.classList.contains('hover-bounce')) {
                this.style.animation = 'bounce 0.6s ease-in-out';
            }
            
            if (this.classList.contains('hover-sway')) {
                this.style.animation = 'sway 1s ease-in-out infinite';
            }
            
            if (this.classList.contains('hover-color-change')) {
                this.style.color = 'var(--light-purple)';
                this.style.transform = 'translateX(5px)';
            }
            
            if (this.classList.contains('hover-text-effect')) {
                this.style.color = 'var(--primary-purple)';
                this.style.transform = 'translateY(-2px)';
            }
            
            if (this.classList.contains('section-image')) {
                this.style.transform = 'scale(1.02)';
                this.style.boxShadow = 'var(--shadow-lg)';
            }
            
            if (this.classList.contains('service-icon-card')) {
                this.style.transform = 'translateY(-5px) scale(1.02)';
                this.style.boxShadow = 'var(--shadow-lg)';
                this.style.borderColor = 'var(--primary-purple)';
                this.style.background = 'var(--purple-gradient)';
                this.style.color = 'var(--pure-white)';
                
                const icon = this.querySelector('i');
                if (icon) {
                    icon.style.color = 'var(--pure-white)';
                    icon.style.transform = 'scale(1.1) rotate(360deg)';
                }
                
                const heading = this.querySelector('h4');
                if (heading) {
                    heading.style.color = 'var(--pure-white)';
                }
            }
        }, { passive: true });
        
        element.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touch-active');
                this.style.animation = '';
                this.style.transform = '';
                this.style.boxShadow = '';
                this.style.color = '';
                this.style.background = '';
                this.style.borderColor = '';
                
                if (this.classList.contains('service-icon-card')) {
                    this.style.background = '';
                    this.style.color = '';
                    this.style.borderColor = '';
                    
                    const icon = this.querySelector('i');
                    if (icon) {
                        icon.style.color = '';
                        icon.style.transform = '';
                    }
                    
                    const heading = this.querySelector('h4');
                    if (heading) {
                        heading.style.color = '';
                    }
                }
            }, 300);
        }, { passive: true });
    });
}

/* =====================================
   PURPLE RAIN EFFECT
   Creates continuously falling purple raindrops
   ===================================== */
function initPurpleRain() {
    const rainContainer = document.getElementById('purpleRain');
    if (!rainContainer) return;
    
    const numberOfDrops = 60;
    
    for (let i = 0; i < numberOfDrops; i++) {
        createRaindrop(rainContainer);
    }
}

function createRaindrop(container) {
    const drop = document.createElement('div');
    drop.classList.add('raindrop');
    
    const leftPosition = Math.random() * 100;
    drop.style.left = leftPosition + '%';
    
    const duration = Math.random() * 3.5 + 2.5;
    drop.style.animationDuration = duration + 's';
    
    const delay = Math.random() * 5;
    drop.style.animationDelay = delay + 's';
    
    const opacity = Math.random() * 0.3 + 0.25;
    drop.style.opacity = opacity;
    
    container.appendChild(drop);
    
    drop.addEventListener('animationiteration', function() {
        drop.style.left = Math.random() * 100 + '%';
    });
}

/* =====================================
   FLOATING IMAGES EFFECT
   Makes some images float/bounce continuously
   ===================================== */
function initFloatingImages() {
    const images = document.querySelectorAll('.section-image');
    
    images.forEach((img, index) => {
        if (index % 3 === 0) {
            img.style.animation = 'float 4s ease-in-out infinite';
            img.style.animationDelay = (index * 0.2) + 's';
        } else if (index % 3 === 1) {
            img.style.animation = 'floatReverse 5s ease-in-out infinite';
            img.style.animationDelay = (index * 0.3) + 's';
        } else {
            img.style.animation = 'subtleSway 6s ease-in-out infinite';
            img.style.animationDelay = (index * 0.25) + 's';
        }
    });
    
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
        }
        @keyframes floatReverse {
            0%, 100% { transform: translateY(0px) translateX(0px); }
            50% { transform: translateY(15px) translateX(5px); }
        }
        @keyframes subtleSway {
            0%, 100% { transform: translateX(0px) rotate(0deg); }
            25% { transform: translateX(-5px) rotate(-1deg); }
            75% { transform: translateX(5px) rotate(1deg); }
        }
    `;
    document.head.appendChild(style);
}

/* =====================================
   TEXT HOVER EFFECTS
   Adds color changes and animations to text on hover
   ===================================== */
function initTextHoverEffects() {
    const paragraphs = document.querySelectorAll('.section-text');
    
    paragraphs.forEach(paragraph => {
        paragraph.style.transition = 'all 0.3s ease';
        
        paragraph.addEventListener('mouseenter', function() {
            this.style.color = '#5a189a';
            this.style.transform = 'translateX(3px)';
        });
        
        paragraph.addEventListener('mouseleave', function() {
            this.style.color = '#495057';
            this.style.transform = 'translateX(0)';
        });
    });
    
    const buttons = document.querySelectorAll('.learn-more-btn, .cta-button, .learn-more-btn-outline');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.5s ease';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.animation = 'none';
        });
    });
}

/* =====================================
   SCROLL REVEAL ANIMATIONS
   Elements appear as user scrolls down the page
   ===================================== */
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');
    
    checkRevealElements();
    
    window.addEventListener('scroll', checkRevealElements);
    window.addEventListener('resize', checkRevealElements);
    
    function checkRevealElements() {
        const windowHeight = window.innerHeight;
        const revealPoint = 80;
        
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
                
                const children = element.querySelectorAll('.section-title, .section-text, .service-title, img');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0) translateX(0)';
                    }, index * 100);
                });
            } else {
                element.classList.remove('active');
            }
        });
    }
}

/* =====================================
   SCROLL TO TOP BUTTON
   Shows button when user scrolls down, hides when at top
   ===================================== */
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    if (!scrollTopBtn) return;
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 400) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', function() {
        this.style.transform = 'rotate(360deg) translateY(-5px)';
        
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        setTimeout(() => {
            this.style.transform = '';
        }, 400);
    });
}

/* =====================================
   NAVBAR SCROLL EFFECT
   Changes navbar appearance when scrolling
   ===================================== */
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    const logo = document.querySelector('.logo-img');
    
    if (!navbar) return;
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 80) {
            navbar.style.boxShadow = '0 2px 20px rgba(123, 44, 191, 0.2)';
            navbar.style.padding = '0.4rem 0';
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            
            if (logo) {
                logo.style.height = '110px';
            }
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '0.8rem 0';
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            
            if (logo) {
                logo.style.height = '130px';
            }
        }
    });
}

/* =====================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   Smoothly scrolls to page sections when clicking nav links
   ===================================== */
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId !== '#' && targetId.length > 1) {
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    e.preventDefault();
                    
                    const navbar = document.querySelector('.navbar');
                    const navbarHeight = navbar ? navbar.offsetHeight : 0;
                    
                    const targetPosition = targetSection.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                        bsCollapse.hide();
                    }
                }
            }
        });
    });
}

/* =====================================
   MOBILE ANIMATIONS
   Ensure animations work properly on mobile devices
   ===================================== */
function initMobileAnimations() {
    // Only apply to non-link elements
    const hoverElements = document.querySelectorAll('.hover-bounce, .hover-sway, .hover-color-change');
    
    hoverElements.forEach(element => {
        // Skip links and footer elements
        if (element.tagName === 'A' || element.closest('.footer-section')) {
            return;
        }
        
        element.addEventListener('touchstart', function() {
            this.classList.add('mobile-tap');
        }, { passive: true });
        
        element.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('mobile-tap');
            }, 300);
        }, { passive: true });
    });
}

/* =====================================
   ABOUT PAGE INITIALIZATION
   ===================================== */
function initAboutPage() {
    // Placeholder for about page specific functionality
}
/* ========================================
   GLOBAL ELITE HOSTESSING AGENCY - JAVASCRIPT
   Interactive animations and effects
   Everything moves - images, text, buttons!
   ======================================== */

// ===== INITIALIZE ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', function() {
    initPurpleRain();
    initScrollAnimations();
    initScrollToTop();
    initNavbarScroll();
    initSmoothScroll();
    initFloatingImages();
    initTextHoverEffects();
    initAOS();
    initMobileAnimations();
    initContinuousAnimations();
    initTouchHoverEffects();
    initAboutPage();
});

/* =====================================
   AOS INITIALIZATION
   Initialize Animate On Scroll library with continuous animations
   ===================================== */
function initAOS() {
    AOS.init({
        duration: 800,
        once: false,
        offset: 100,
        easing: 'ease-in-out',
        delay: 100,
        mirror: true
    });
}

/* =====================================
   CONTINUOUS ANIMATIONS
   Ensure animations work continuously without page reload
   ===================================== */
function initContinuousAnimations() {
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (Math.abs(scrollTop - lastScrollTop) > 50) {
            AOS.refresh();
        }
        
        lastScrollTop = scrollTop;
    }, { passive: true });
    
    window.addEventListener('resize', function() {
        AOS.refresh();
    });
    
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(function() {
            AOS.refresh();
        }, 150);
    }, { passive: true });
}

/* =====================================
   TOUCH HOVER EFFECTS - FIXED VERSION
   Ensure hover effects work on mobile/touch devices
   WITHOUT blocking link clicks
   ===================================== */
function initTouchHoverEffects() {
    // IMPORTANT: Do NOT add touch effects to actual links - let them work normally
    const hoverElements = document.querySelectorAll('.hover-bounce, .hover-sway, .hover-color-change, .hover-text-effect, .section-image, .service-icon-card');
    
    hoverElements.forEach(element => {
        // Skip if element is a link or contains important links
        if (element.tagName === 'A' || element.closest('.footer-section') || element.closest('.social-links')) {
            return;
        }
        
        element.addEventListener('touchstart', function(e) {
            // DO NOT use e.preventDefault() - it blocks links!
            
            this.classList.add('touch-active');
            
            if (this.classList.contains('hover-bounce')) {
                this.style.animation = 'bounce 0.6s ease-in-out';
            }
            
            if (this.classList.contains('hover-sway')) {
                this.style.animation = 'sway 1s ease-in-out infinite';
            }
            
            if (this.classList.contains('hover-color-change')) {
                this.style.color = 'var(--light-purple)';
                this.style.transform = 'translateX(5px)';
            }
            
            if (this.classList.contains('hover-text-effect')) {
                this.style.color = 'var(--primary-purple)';
                this.style.transform = 'translateY(-2px)';
            }
            
            if (this.classList.contains('section-image')) {
                this.style.transform = 'scale(1.02)';
                this.style.boxShadow = 'var(--shadow-lg)';
            }
            
            if (this.classList.contains('service-icon-card')) {
                this.style.transform = 'translateY(-5px) scale(1.02)';
                this.style.boxShadow = 'var(--shadow-lg)';
                this.style.borderColor = 'var(--primary-purple)';
                this.style.background = 'var(--purple-gradient)';
                this.style.color = 'var(--pure-white)';
                
                const icon = this.querySelector('i');
                if (icon) {
                    icon.style.color = 'var(--pure-white)';
                    icon.style.transform = 'scale(1.1) rotate(360deg)';
                }
                
                const heading = this.querySelector('h4');
                if (heading) {
                    heading.style.color = 'var(--pure-white)';
                }
            }
        }, { passive: true });
        
        element.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touch-active');
                this.style.animation = '';
                this.style.transform = '';
                this.style.boxShadow = '';
                this.style.color = '';
                this.style.background = '';
                this.style.borderColor = '';
                
                if (this.classList.contains('service-icon-card')) {
                    this.style.background = '';
                    this.style.color = '';
                    this.style.borderColor = '';
                    
                    const icon = this.querySelector('i');
                    if (icon) {
                        icon.style.color = '';
                        icon.style.transform = '';
                    }
                    
                    const heading = this.querySelector('h4');
                    if (heading) {
                        heading.style.color = '';
                    }
                }
            }, 300);
        }, { passive: true });
    });
}

/* =====================================
   PURPLE RAIN EFFECT
   Creates continuously falling purple raindrops
   ===================================== */
function initPurpleRain() {
    const rainContainer = document.getElementById('purpleRain');
    if (!rainContainer) return;
    
    const numberOfDrops = 60;
    
    for (let i = 0; i < numberOfDrops; i++) {
        createRaindrop(rainContainer);
    }
}

function createRaindrop(container) {
    const drop = document.createElement('div');
    drop.classList.add('raindrop');
    
    const leftPosition = Math.random() * 100;
    drop.style.left = leftPosition + '%';
    
    const duration = Math.random() * 3.5 + 2.5;
    drop.style.animationDuration = duration + 's';
    
    const delay = Math.random() * 5;
    drop.style.animationDelay = delay + 's';
    
    const opacity = Math.random() * 0.3 + 0.25;
    drop.style.opacity = opacity;
    
    container.appendChild(drop);
    
    drop.addEventListener('animationiteration', function() {
        drop.style.left = Math.random() * 100 + '%';
    });
}

/* =====================================
   FLOATING IMAGES EFFECT
   Makes some images float/bounce continuously
   ===================================== */
function initFloatingImages() {
    const images = document.querySelectorAll('.section-image');
    
    images.forEach((img, index) => {
        if (index % 3 === 0) {
            img.style.animation = 'float 4s ease-in-out infinite';
            img.style.animationDelay = (index * 0.2) + 's';
        } else if (index % 3 === 1) {
            img.style.animation = 'floatReverse 5s ease-in-out infinite';
            img.style.animationDelay = (index * 0.3) + 's';
        } else {
            img.style.animation = 'subtleSway 6s ease-in-out infinite';
            img.style.animationDelay = (index * 0.25) + 's';
        }
    });
    
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
        }
        @keyframes floatReverse {
            0%, 100% { transform: translateY(0px) translateX(0px); }
            50% { transform: translateY(15px) translateX(5px); }
        }
        @keyframes subtleSway {
            0%, 100% { transform: translateX(0px) rotate(0deg); }
            25% { transform: translateX(-5px) rotate(-1deg); }
            75% { transform: translateX(5px) rotate(1deg); }
        }
    `;
    document.head.appendChild(style);
}

/* =====================================
   TEXT HOVER EFFECTS
   Adds color changes and animations to text on hover
   ===================================== */
function initTextHoverEffects() {
    const paragraphs = document.querySelectorAll('.section-text');
    
    paragraphs.forEach(paragraph => {
        paragraph.style.transition = 'all 0.3s ease';
        
        paragraph.addEventListener('mouseenter', function() {
            this.style.color = '#5a189a';
            this.style.transform = 'translateX(3px)';
        });
        
        paragraph.addEventListener('mouseleave', function() {
            this.style.color = '#495057';
            this.style.transform = 'translateX(0)';
        });
    });
    
    const buttons = document.querySelectorAll('.learn-more-btn, .cta-button, .learn-more-btn-outline');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.5s ease';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.animation = 'none';
        });
    });
}

/* =====================================
   SCROLL REVEAL ANIMATIONS
   Elements appear as user scrolls down the page
   ===================================== */
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');
    
    checkRevealElements();
    
    window.addEventListener('scroll', checkRevealElements);
    window.addEventListener('resize', checkRevealElements);
    
    function checkRevealElements() {
        const windowHeight = window.innerHeight;
        const revealPoint = 80;
        
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
                
                const children = element.querySelectorAll('.section-title, .section-text, .service-title, img');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0) translateX(0)';
                    }, index * 100);
                });
            } else {
                element.classList.remove('active');
            }
        });
    }
}

/* =====================================
   SCROLL TO TOP BUTTON
   Shows button when user scrolls down, hides when at top
   ===================================== */
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    if (!scrollTopBtn) return;
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 400) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', function() {
        this.style.transform = 'rotate(360deg) translateY(-5px)';
        
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        setTimeout(() => {
            this.style.transform = '';
        }, 400);
    });
}

/* =====================================
   NAVBAR SCROLL EFFECT
   Changes navbar appearance when scrolling
   ===================================== */
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    const logo = document.querySelector('.logo-img');
    
    if (!navbar) return;
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 80) {
            navbar.style.boxShadow = '0 2px 20px rgba(123, 44, 191, 0.2)';
            navbar.style.padding = '0.2rem 0';
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            
            if (logo) {
                logo.style.height = '50px';
            }
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '0.3rem 0';
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            
            if (logo) {
                logo.style.height = '70px';
            }
        }
    });
}

/* =====================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   Smoothly scrolls to page sections when clicking nav links
   ===================================== */
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId !== '#' && targetId.length > 1) {
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    e.preventDefault();
                    
                    const navbar = document.querySelector('.navbar');
                    const navbarHeight = navbar ? navbar.offsetHeight : 0;
                    
                    const targetPosition = targetSection.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                        bsCollapse.hide();
                    }
                }
            }
        });
    });
}

/* =====================================
   MOBILE ANIMATIONS
   Ensure animations work properly on mobile devices
   ===================================== */
function initMobileAnimations() {
    // Only apply to non-link elements
    const hoverElements = document.querySelectorAll('.hover-bounce, .hover-sway, .hover-color-change');
    
    hoverElements.forEach(element => {
        // Skip links and footer elements
        if (element.tagName === 'A' || element.closest('.footer-section')) {
            return;
        }
        
        element.addEventListener('touchstart', function() {
            this.classList.add('mobile-tap');
        }, { passive: true });
        
        element.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('mobile-tap');
            }, 300);
        }, { passive: true });
    });
}

/* =====================================
   ABOUT PAGE SPECIFIC FUNCTIONS
   ===================================== */
function initAboutPage() {
    if (document.querySelector('.about-hero-section')) {
        initCounterAnimation();
        initTeamHoverEffects();
        initAboutTouchEvents();
        initFooterNavigation();
    }
}

function initAboutTouchEvents() {
    const missionVisionCards = document.querySelectorAll('.mission-vision-card');
    missionVisionCards.forEach(card => {
        card.addEventListener('touchstart', function() {
            this.classList.add('touch-active');
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = 'var(--shadow-lg)';
            this.style.borderColor = 'var(--primary-purple)';
        }, { passive: true });
        
        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touch-active');
                this.style.transform = '';
                this.style.boxShadow = '';
                this.style.borderColor = '';
            }, 300);
        }, { passive: true });
    });
    
    const valueCards = document.querySelectorAll('.value-card');
    valueCards.forEach(card => {
        card.addEventListener('touchstart', function() {
            this.classList.add('touch-active');
            this.style.transform = 'translateY(-5px)';
            this.style.background = 'var(--purple-gradient)';
            this.style.color = 'var(--pure-white)';
            this.style.borderColor = 'var(--primary-purple)';
            
            const icon = this.querySelector('.value-icon');
            const title = this.querySelector('.value-title');
            const text = this.querySelector('.value-text');
            
            if (icon) {
                icon.style.color = 'var(--pure-white)';
                icon.style.transform = 'scale(1.1) rotate(360deg)';
            }
            if (title) title.style.color = 'var(--pure-white)';
            if (text) text.style.color = 'var(--pure-white)';
        }, { passive: true });
        
        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touch-active');
                this.style.transform = '';
                this.style.background = '';
                this.style.color = '';
                this.style.borderColor = '';
                
                const icon = this.querySelector('.value-icon');
                const title = this.querySelector('.value-title');
                const text = this.querySelector('.value-text');
                
                if (icon) {
                    icon.style.color = '';
                    icon.style.transform = '';
                }
                if (title) title.style.color = '';
                if (text) text.style.color = '';
            }, 300);
        }, { passive: true });
    });
    
    const trainingFeatures = document.querySelectorAll('.training-feature');
    trainingFeatures.forEach(feature => {
        feature.addEventListener('touchstart', function() {
            this.style.transform = 'translateX(10px)';
            const icon = this.querySelector('i');
            const span = this.querySelector('span');
            if (icon) {
                icon.style.color = 'var(--light-purple)';
                icon.style.transform = 'scale(1.2)';
            }
            if (span) span.style.color = 'var(--primary-purple)';
        }, { passive: true });
        
        feature.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = '';
                const icon = this.querySelector('i');
                const span = this.querySelector('span');
                if (icon) {
                    icon.style.color = '';
                    icon.style.transform = '';
                }
                if (span) span.style.color = '';
            }, 300);
        }, { passive: true });
    });
    
    const impactStats = document.querySelectorAll('.impact-stat');
    impactStats.forEach(stat => {
        stat.addEventListener('touchstart', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.background = 'var(--purple-gradient)';
            this.style.boxShadow = 'var(--shadow-md)';
            
            const number = this.querySelector('.impact-number');
            const label = this.querySelector('.impact-label');
            
            if (number) number.style.color = 'var(--pure-white)';
            if (label) label.style.color = 'var(--pure-white)';
        }, { passive: true });
        
        stat.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = '';
                this.style.background = '';
                this.style.boxShadow = '';
                
                const number = this.querySelector('.impact-number');
                const label = this.querySelector('.impact-label');
                
                if (number) number.style.color = '';
                if (label) label.style.color = '';
            }, 300);
        }, { passive: true });
    });
}

function initFooterNavigation() {
    const footerLinks = document.querySelectorAll('.footer-links a, .and-more-link');
    
    footerLinks.forEach(link => {
        link.addEventListener('touchstart', function() {
            this.style.transform = 'translateX(3px)';
        }, { passive: true });
        
        link.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        }, { passive: true });
    });
}

/* ===== COUNTER ANIMATION - FIXED WITH SYMBOLS ===== */
/* THIS IS THE CORRECT VERSION THAT KEEPS + AND % SIGNS PERMANENTLY */
function initCounterAnimation() {
    const counters = document.querySelectorAll('[data-counter]');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.counter);
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                
                // Determine the suffix based on the target value
                let suffix = '';
                if (counter.classList.contains('stat-number')) {
                    // Hero stats: 60+, 20+, 98%, 5+
                    if (target === 98) {
                        suffix = '%';
                    } else {
                        suffix = '+';
                    }
                } else if (counter.classList.contains('impact-number')) {
                    // Impact stats always have +
                    suffix = '+';
                }
                
                // Set initial value WITH SUFFIX
                counter.textContent = '0' + suffix;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        // IMPORTANT: Add suffix during animation
                        counter.textContent = Math.floor(current) + suffix;
                        requestAnimationFrame(updateCounter);
                    } else {
                        // FINAL VALUE - CRITICAL: Always include the suffix so it never disappears
                        counter.textContent = target + suffix;
                    }
                };
                
                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => counterObserver.observe(counter));
}

function initTeamHoverEffects() {
    const teamCards = document.querySelectorAll('.team-card');
    
    teamCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = 'var(--shadow-lg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'var(--shadow-md)';
        });
    });
}

/* =====================================
   LOADING ANIMATION
   Adds staggered fade-in effect to page elements
   ===================================== */
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.style.opacity = '0';
        setTimeout(() => {
            navbar.style.transition = 'opacity 0.5s ease';
            navbar.style.opacity = '1';
        }, 100);
    }
    
    const staggerElements = document.querySelectorAll('.stagger-animation');
    staggerElements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('animated');
        }, index * 100);
    });
});

/* =====================================
   SERVICES PAGE SPECIFIC FUNCTIONS
   ===================================== */
function initServicesPage() {
    if (document.querySelector('.services-hero-section')) {
        initServiceAnimations();
        initServiceHoverEffects();
        initServiceTouchEvents();
    }
}

function initServiceAnimations() {
    // Initialize counter animations for services stats - UPDATED TO MATCH ABOUT SECTION
    const serviceCounters = document.querySelectorAll('.services-hero-stats .stat-number[data-counter]');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.counter);
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                
                // Determine the suffix based on the target value - SAME AS ABOUT SECTION
                let suffix = '';
                if (counter.classList.contains('stat-number')) {
                    // Services stats: 60+, 20+, 98%, 15+
                    if (target === 98) {
                        suffix = '%';
                    } else {
                        suffix = '+';
                    }
                }
                
                // Set initial value WITH SUFFIX - SAME AS ABOUT SECTION
                counter.textContent = '0' + suffix;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        // IMPORTANT: Add suffix during animation - SAME AS ABOUT SECTION
                        counter.textContent = Math.floor(current) + suffix;
                        requestAnimationFrame(updateCounter);
                    } else {
                        // FINAL VALUE - CRITICAL: Always include the suffix so it never disappears - SAME AS ABOUT SECTION
                        counter.textContent = target + suffix;
                    }
                };
                
                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    }, observerOptions);
    
    serviceCounters.forEach(counter => counterObserver.observe(counter));
}

function initServiceHoverEffects() {
    const serviceCards = document.querySelectorAll('.service-feature-card, .event-type-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = this.classList.contains('service-feature-card') ? 
                'translateY(-10px)' : 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

function initServiceTouchEvents() {
    const serviceCards = document.querySelectorAll('.service-feature-card, .event-type-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('touchstart', function() {
            this.classList.add('touch-active');
            this.style.transform = this.classList.contains('service-feature-card') ? 
                'translateY(-10px)' : 'translateY(-5px)';
        });
        
        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touch-active');
                this.style.transform = 'translateY(0)';
            }, 300);
        });
    });
    
    const processSteps = document.querySelectorAll('.process-step');
    processSteps.forEach(step => {
        step.addEventListener('touchstart', function() {
            this.style.transform = 'translateX(10px)';
            this.style.boxShadow = 'var(--shadow-md)';
        });
        
        step.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = '';
                this.style.boxShadow = '';
            }, 300);
        });
    });
}

// Add to your existing DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', function() {
    // ... your existing initialization calls ...
    initServicesPage(); // Add this line
});

/* =====================================
   ABOUT PAGE SPECIFIC FUNCTIONS
   ===================================== */
function initAboutPage() {
    if (document.querySelector('.about-hero-section')) {
        initCounterAnimation();
        initTeamHoverEffects();
        initAboutTouchEvents();
        initFooterNavigation();
    }
}

function initAboutTouchEvents() {
    const missionVisionCards = document.querySelectorAll('.mission-vision-card');
    missionVisionCards.forEach(card => {
        card.addEventListener('touchstart', function() {
            this.classList.add('touch-active');
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = 'var(--shadow-lg)';
            this.style.borderColor = 'var(--primary-purple)';
        }, { passive: true });
        
        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touch-active');
                this.style.transform = '';
                this.style.boxShadow = '';
                this.style.borderColor = '';
            }, 300);
        }, { passive: true });
    });
    
    const valueCards = document.querySelectorAll('.value-card');
    valueCards.forEach(card => {
        card.addEventListener('touchstart', function() {
            this.classList.add('touch-active');
            this.style.transform = 'translateY(-5px)';
            this.style.background = 'var(--purple-gradient)';
            this.style.color = 'var(--pure-white)';
            this.style.borderColor = 'var(--primary-purple)';
            
            const icon = this.querySelector('.value-icon');
            const title = this.querySelector('.value-title');
            const text = this.querySelector('.value-text');
            
            if (icon) {
                icon.style.color = 'var(--pure-white)';
                icon.style.transform = 'scale(1.1) rotate(360deg)';
            }
            if (title) title.style.color = 'var(--pure-white)';
            if (text) text.style.color = 'var(--pure-white)';
        }, { passive: true });
        
        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touch-active');
                this.style.transform = '';
                this.style.background = '';
                this.style.color = '';
                this.style.borderColor = '';
                
                const icon = this.querySelector('.value-icon');
                const title = this.querySelector('.value-title');
                const text = this.querySelector('.value-text');
                
                if (icon) {
                    icon.style.color = '';
                    icon.style.transform = '';
                }
                if (title) title.style.color = '';
                if (text) text.style.color = '';
            }, 300);
        }, { passive: true });
    });
    
    const trainingFeatures = document.querySelectorAll('.training-feature');
    trainingFeatures.forEach(feature => {
        feature.addEventListener('touchstart', function() {
            this.style.transform = 'translateX(10px)';
            const icon = this.querySelector('i');
            const span = this.querySelector('span');
            if (icon) {
                icon.style.color = 'var(--light-purple)';
                icon.style.transform = 'scale(1.2)';
            }
            if (span) span.style.color = 'var(--primary-purple)';
        }, { passive: true });
        
        feature.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = '';
                const icon = this.querySelector('i');
                const span = this.querySelector('span');
                if (icon) {
                    icon.style.color = '';
                    icon.style.transform = '';
                }
                if (span) span.style.color = '';
            }, 300);
        }, { passive: true });
    });
    
    const impactStats = document.querySelectorAll('.impact-stat');
    impactStats.forEach(stat => {
        stat.addEventListener('touchstart', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.background = 'var(--purple-gradient)';
            this.style.boxShadow = 'var(--shadow-md)';
            
            const number = this.querySelector('.impact-number');
            const label = this.querySelector('.impact-label');
            
            if (number) number.style.color = 'var(--pure-white)';
            if (label) label.style.color = 'var(--pure-white)';
        }, { passive: true });
        
        stat.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = '';
                this.style.background = '';
                this.style.boxShadow = '';
                
                const number = this.querySelector('.impact-number');
                const label = this.querySelector('.impact-label');
                
                if (number) number.style.color = '';
                if (label) label.style.color = '';
            }, 300);
        }, { passive: true });
    });
}

function initFooterNavigation() {
    const footerLinks = document.querySelectorAll('.footer-links a, .and-more-link');
    
    footerLinks.forEach(link => {
        link.addEventListener('touchstart', function() {
            this.style.transform = 'translateX(3px)';
        }, { passive: true });
        
        link.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        }, { passive: true });
    });
}

/* ===== COUNTER ANIMATION - FIXED WITH SYMBOLS ===== */
/* THIS IS THE CORRECT VERSION THAT KEEPS + AND % SIGNS PERMANENTLY */
function initCounterAnimation() {
    const counters = document.querySelectorAll('[data-counter]');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.counter);
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                
                // Determine the suffix based on the target value
                let suffix = '';
                if (counter.classList.contains('stat-number')) {
                    // Hero stats: 60+, 20+, 98%, 5+
                    if (target === 98) {
                        suffix = '%';
                    } else {
                        suffix = '+';
                    }
                } else if (counter.classList.contains('impact-number')) {
                    // Impact stats always have +
                    suffix = '+';
                }
                
                // Set initial value WITH SUFFIX
                counter.textContent = '0' + suffix;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        // IMPORTANT: Add suffix during animation
                        counter.textContent = Math.floor(current) + suffix;
                        requestAnimationFrame(updateCounter);
                    } else {
                        // FINAL VALUE - CRITICAL: Always include the suffix so it never disappears
                        counter.textContent = target + suffix;
                    }
                };
                
                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => counterObserver.observe(counter));
}

function initTeamHoverEffects() {
    const teamCards = document.querySelectorAll('.team-card');
    
    teamCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = 'var(--shadow-lg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'var(--shadow-md)';
        });
    });
}

/* =====================================
   LOADING ANIMATION
   Adds staggered fade-in effect to page elements
   ===================================== */
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.style.opacity = '0';
        setTimeout(() => {
            navbar.style.transition = 'opacity 0.5s ease';
            navbar.style.opacity = '1';
        }, 100);
    }
    
    const staggerElements = document.querySelectorAll('.stagger-animation');
    staggerElements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('animated');
        }, index * 100);
    });
});

/* =====================================
   BLOG PAGE SPECIFIC FUNCTIONS
   ===================================== */
function initBlogPage() {
    if (document.querySelector('.blog-hero-section')) {
        initBlogInteractions();
        initBlogAnimations();
        initNewsletterForm();
    }
}

function initBlogInteractions() {
    // Article card interactions
    const articleCards = document.querySelectorAll('.blog-article-card');
    
    articleCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Read more links interactions
    const readMoreLinks = document.querySelectorAll('.read-more-link');
    
    readMoreLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
}

function initBlogAnimations() {
    // Initialize any blog-specific animations
    console.log('Blog animations initialized');
}

function initNewsletterForm() {
    const newsletterForm = document.getElementById('newsletterForm');
    const formMessage = document.getElementById('formMessage');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = document.getElementById('newsletterEmail');
            const email = emailInput.value.trim();
            
            // Simple email validation
            if (!email || !isValidEmail(email)) {
                showFormMessage('Please enter a valid email address.', 'error');
                return;
            }
            
            // Simulate form submission (in a real implementation, you would send this to your server)
            showFormMessage('Thank you for subscribing! You will receive updates on our latest success stories.', 'success');
            
            // Reset form
            emailInput.value = '';
            
            // In a real implementation, you would send the data to your server here
            console.log('Newsletter subscription:', email);
            
            // You can integrate with your email service here
            // Example: sendToEmailService(email);
        });
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    if (formMessage) {
        formMessage.textContent = message;
        formMessage.className = 'form-message ' + type;
        formMessage.style.display = 'block';
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
}

// Add to your existing DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', function() {
    // ... your existing initialization calls ...
    initBlogPage(); // Add this line
});


/* ========================================
   GLOBAL ELITE HOSTESSING AGENCY - JAVASCRIPT
   Enhanced with working counter animations
   ======================================== */

// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        once: true,
        offset: 100
    });

    // Initialize all components
    initPurpleRain();
    initScrollTopButton();
    initContactForm();
    initCounters(); // Initialize the fixed counter animation
});

/* ===== PURPLE RAIN EFFECT ===== */
function initPurpleRain() {
    const purpleRain = document.getElementById('purpleRain');
    if (!purpleRain) return;

    function createRaindrop() {
        const raindrop = document.createElement('div');
        raindrop.classList.add('raindrop');
        
        // Random position across the width
        const left = Math.random() * 100;
        raindrop.style.left = left + 'vw';
        
        // Random animation duration for variety
        const duration = 2 + Math.random() * 3;
        raindrop.style.animationDuration = duration + 's';
        
        // Random delay for staggered appearance
        const delay = Math.random() * 5;
        raindrop.style.animationDelay = delay + 's';
        
        purpleRain.appendChild(raindrop);
        
        // Remove raindrop after animation completes
        setTimeout(() => {
            if (raindrop.parentNode === purpleRain) {
                purpleRain.removeChild(raindrop);
            }
        }, (duration + delay) * 1000);
    }

    // Create initial raindrops
    for (let i = 0; i < 30; i++) {
        setTimeout(createRaindrop, i * 100);
    }

    // Continue creating raindrops
    setInterval(createRaindrop, 200);
}

/* ===== SCROLL TO TOP BUTTON ===== */
function initScrollTopButton() {
    const scrollBtn = document.getElementById('scrollTopBtn');
    if (!scrollBtn) return;

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });

    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ===== COUNTER ANIMATION - FIXED ===== */
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

function initCounters() {
    const counterElements = document.querySelectorAll('.stat-number[data-counter]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const target = parseInt(element.getAttribute('data-counter'));
                if (!element.classList.contains('counted')) {
                    element.classList.add('counted');
                    animateCounter(element, target);
                }
            }
        });
    }, { threshold: 0.5 });

    counterElements.forEach(element => {
        observer.observe(element);
    });
}
/* ========================================
   GLOBAL ELITE HOSTESSING AGENCY - JAVASCRIPT
   Enhanced with working counter animations and symbols
   ======================================== */

// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        once: true,
        offset: 100
    });
    
    // Initialize all components
    initPurpleRain();
    initScrollTopButton();
    initContactForm();
    initCounters(); // Initialize the fixed counter animation
});

/* ===== PURPLE RAIN EFFECT ===== */
function initPurpleRain() {
    const purpleRain = document.getElementById('purpleRain');
    if (!purpleRain) return;

    function createRaindrop() {
        const raindrop = document.createElement('div');
        raindrop.classList.add('raindrop');
        
        // Random position across the width
        const left = Math.random() * 100;
        raindrop.style.left = left + 'vw';
        
        // Random animation duration for variety
        const duration = 2 + Math.random() * 3;
        raindrop.style.animationDuration = duration + 's';
        
        // Random delay for staggered appearance
        const delay = Math.random() * 5;
        raindrop.style.animationDelay = delay + 's';
        
        purpleRain.appendChild(raindrop);
        
        // Remove raindrop after animation completes
        setTimeout(() => {
            if (raindrop.parentNode === purpleRain) {
                purpleRain.removeChild(raindrop);
            }
        }, (duration + delay) * 1000);
    }

    // Create initial raindrops
    for (let i = 0; i < 30; i++) {
        setTimeout(createRaindrop, i * 100);
    }

    // Continue creating raindrops
    setInterval(createRaindrop, 200);
}

/* ===== SCROLL TO TOP BUTTON ===== */
function initScrollTopButton() {
    const scrollBtn = document.getElementById('scrollTopBtn');
    if (!scrollBtn) return;

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });

    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ===== COUNTER ANIMATION - FIXED WITH SYMBOLS ===== */
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            // Add symbols based on the counter type
            const counterType = element.getAttribute('data-counter-type');
            let finalValue = Math.floor(target);
            
            if (counterType === 'events') {
                finalValue = finalValue + '+';
            } else if (counterType === 'satisfaction') {
                finalValue = finalValue + '%';
            } else if (counterType === 'staff') {
                finalValue = finalValue + '+';
            }
            
            element.textContent = finalValue;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

function initCounters() {
    const counterElements = document.querySelectorAll('.stat-number[data-counter]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const target = parseInt(element.getAttribute('data-counter'));
                if (!element.classList.contains('counted')) {
                    element.classList.add('counted');
                    animateCounter(element, target);
                }
            }
        });
    }, { threshold: 0.5 });

    counterElements.forEach(element => {
        observer.observe(element);
    });
}
/* =========================================================
   CONTACT FORM (WHATSAPP – HARD INITIALIZED VERSION)
   ========================================================= */

function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) {
        console.warn('Contact form not found');
        return;
    }

    console.log('Contact form initialized');

    const submitBtn = document.getElementById('submitBtn');
    const formMessage = document.getElementById('formMessage');

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showError(el, msg) {
        if (!el) return;
        el.textContent = msg;
        el.classList.add('show');
    }

    function hideError(el) {
        if (!el) return;
        el.textContent = '';
        el.classList.remove('show');
    }

    function showLoading() {
        submitBtn.querySelector('.btn-text').style.display = 'none';
        submitBtn.querySelector('.btn-loading').style.display = 'inline-flex';
        submitBtn.disabled = true;
    }

    function hideLoading() {
        submitBtn.querySelector('.btn-text').style.display = 'inline';
        submitBtn.querySelector('.btn-loading').style.display = 'none';
        submitBtn.disabled = false;
    }

    function showFormMessage(msg, type) {
        formMessage.textContent = msg;
        formMessage.className = 'form-message ' + type;
        formMessage.style.display = 'block';
    }

    function validateForm() {
        let valid = true;
        const fields = ['fullName', 'email', 'phone', 'eventType', 'eventDate', 'location', 'hostessCount'];

        fields.forEach(id => {
            const input = document.getElementById(id);
            const error = document.getElementById(id + 'Error');

            if (!input || !input.value.trim()) {
                showError(error, 'This field is required');
                valid = false;
            } else {
                hideError(error);
            }
        });

        const email = document.getElementById('email').value;
        if (!isValidEmail(email)) {
            showError(document.getElementById('emailError'), 'Invalid email');
            valid = false;
        }

        return valid;
    }

    /* ===== SUBMIT HANDLER ===== */
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        console.log('Submit clicked');

        if (!validateForm()) {
            showFormMessage('Please fix the errors above.', 'error');
            return;
        }

        showLoading();

        const data = {
            fullName: fullName.value,
            email: email.value,
            phone: phone.value,
            eventType: eventType.value,
            eventDate: eventDate.value,
            location: location.value,
            hostessCount: hostessCount.value,
            message: message.value || 'None'
        };

        const whatsappText = `
*New Event Request – Global Elite Hostessing Agency*

👤 Name: ${data.fullName}
📧 Email: ${data.email}
📞 Phone: ${data.phone}

🎉 Event Type: ${data.eventType}
📅 Date: ${data.eventDate}
📍 Location: ${data.location}
👯 Hostesses: ${data.hostessCount}

📝 Message:
${data.message}
        `;

        const whatsappURL =
            'https://wa.me/237689948144?text=' +
            encodeURIComponent(whatsappText);

        // LET UI RENDER FIRST
        setTimeout(() => {
            hideLoading();
            showFormMessage(
                'Redirecting you to WhatsApp… Please send the message.',
                'success'
            );

            setTimeout(() => {
                window.open(whatsappURL, '_blank');
                contactForm.reset();
            }, 400);
        }, 300);
    });
}

/* =========================================================
   HARD INITIALIZATION (THIS IS THE KEY FIX)
   ========================================================= */

// Run immediately
initContactForm();

// Run again when DOM is ready (safe fallback)
document.addEventListener('DOMContentLoaded', initContactForm);

/* =========================================================
   OTHER FEATURES (UNCHANGED)
   ========================================================= */

function enhanceMobileExperience() {
    if ('ontouchstart' in window || navigator.maxTouchPoints) {
        document.body.classList.add('touch-device');
    }
}
enhanceMobileExperience();
 
function initLazyLoading() {
    const imgs = document.querySelectorAll('img[data-src]');
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.src = e.target.dataset.src;
                obs.unobserve(e.target);
            }
        });
    });
    imgs.forEach(img => obs.observe(img));
}
initLazyLoading();

/* =====================================
   CONSOLE MESSAGE
   Welcome message for developers
   ===================================== */
console.log('%c🌟 Global Elite Hostessing Agency 🌟', 'font-size: 20px; font-weight: bold; color: #7b2cbf;');
console.log('%cWebsite developed with ❤️', 'font-size: 14px; color: #9d4edd;');
console.log('%cExcellence • Elegance • Professionalism', 'font-size: 12px; color: #5a189a; font-style: italic;');
console.log('%cAll animations active! Mobile responsive! Touch effects working!', 'font-size: 11px; color: #7b2cbf; font-weight: bold;');