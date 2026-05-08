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

/* ========================================
   PASTE THIS ENTIRE BLOCK AT THE VERY BOTTOM
   OF YOUR EXISTING js/script.js FILE
   ======================================== */


/* ================================================
   SECTION 1 — TRANSLATIONS (EN / FR / ES / DE)
   ================================================ */

var siteTranslations = {
    en: {
        nav_home: "Home",
        nav_about: "About",
        nav_services: "Services",
        nav_blog: "Blog",
        nav_gallery: "Gallery",
        nav_contact: "Contact",
        hero_title: "WELCOME TO\nGLOBAL ELITE HOSTESSING AGENCY",
        hero_subtitle: "Need a Hostess?",
        hero_cta: "Book Now",
        intro1_title: "Excellence in Every Event",
        intro1_p1: "At Global Elite Hostessing Agency, we believe that every event deserves the perfect touch of professionalism and elegance. Our carefully selected team of hostesses and event specialists are dedicated to making your occasions memorable, seamless, and extraordinary. From the moment your guests arrive until the final farewell, we ensure every detail is executed with precision and grace.",
        intro1_p2: "With years of experience in the hospitality and events industry, we have mastered the art of creating unforgettable experiences. Whether you're hosting an intimate gathering or a grand celebration, our team brings sophistication, warmth, and impeccable service to every assignment.",
        intro1_cta: "Explore Our Services",
        intro2_title: "Professionalism Meets Elegance",
        intro2_p1: "Our hostesses are more than just event staff – they are ambassadors of your brand and vision. Each team member undergoes rigorous training in etiquette, customer service, and event management to ensure they represent the highest standards of professionalism.",
        intro2_p2: "From welcoming guests with warm smiles to managing registration desks, coordinating event flow, and providing exceptional customer care, our hostesses are the perfect blend of beauty, brains, and professionalism.",
        intro2_cta: "Learn About Us",
        intro3_title: "Creating Lasting Impressions",
        intro3_p1: "Your event is unique, and so is our approach. We don't believe in one-size-fits-all solutions. Instead, we take the time to understand your specific needs, event objectives, and desired atmosphere.",
        intro3_p2: "Our commitment to excellence has earned us the trust of numerous clients across Cameroon. When you choose Global Elite, you're not just hiring event staff – you're partnering with a team that genuinely cares about your success.",
        intro3_cta: "Get In Touch",
        svc_icon1: "EVENT HOSTESSES",
        svc_icon2: "PROMO GIRLS",
        svc_icon3: "CORPORATE STAFF",
        svc_icon4: "VIP EVENTS",
        about_title: "About Global Elite",
        about_p1: "Based in the beautiful coastal town of Tiko, Cameroon, Global Elite Hostessing Agency has established itself as a premier provider of professional hostessing and event services throughout the Southwest Region.",
        about_p2: "What started as a vision to elevate the standards of event staffing in Cameroon has grown into a thriving agency known for excellence, reliability, and exceptional service.",
        about_p3: "Our commitment to the community goes beyond business. We invest in training and empowering young professionals, providing them with skills that extend far beyond event management.",
        about_cta: "Discover Our Story",
        services_main_title: "Our Premium Services",
        services_main_sub: "Tailored solutions for your every event need",
        svc1_title: "Event Planning & Coordination",
        svc1_p1: "Transform your vision into reality with our comprehensive event planning services. From concept development to final execution, our experienced team handles every detail with meticulous care.",
        svc1_p2: "Whether you're planning an intimate gathering or a large-scale celebration, we bring creativity, organization, and stress-free execution to every project.",
        svc2_title: "Corporate Functions & Conferences",
        svc2_p1: "Elevate your corporate image with our specialized corporate event services. Our corporate hostesses are trained to handle registration desks, welcome delegates, and provide VIP guest services.",
        svc2_p2: "From annual general meetings and product launches to trade shows and executive conferences, we ensure your corporate event runs like clockwork.",
        svc3_title: "Awards Ceremonies & Galas",
        svc3_p1: "Make your awards ceremony a night to remember with our specialized gala services. Our team provides elegant ushering services, award presentation assistance, and red carpet management.",
        svc3_p2: "Our hostesses are trained in formal event protocol and understand the nuances of high-profile gatherings.",
        svc4_title: "Brand Openings & Product Launches",
        svc4_p1: "Launch your brand with impact using our specialized brand opening services. Our team provides brand ambassadors, product demonstrators, and guest engagement specialists.",
        svc4_p2: "We work closely with your marketing team to understand your brand values and create positive interactions that turn attendees into brand advocates.",
        learn_more: "Learn More",
        why_title: "Why Choose Global Elite?",
        why_p1: "In a crowded market of event service providers, Global Elite stands out for our unwavering commitment to excellence, attention to detail, and genuine passion for creating memorable experiences.",
        why_p2: "Our competitive advantage lies in our people. Every member of our team is carefully selected, thoroughly trained, and continuously evaluated to ensure they meet our high standards.",
        why_cta: "Work With Us",
        testimonial_text: "\"Working with Global Elite Hostessing Agency was an absolute pleasure! Their team's professionalism, attention to detail, and genuine warmth made our corporate gala a resounding success. The VIP treatment they provided to our distinguished guests was impeccable. I highly recommend Global Elite to anyone seeking top-tier event staffing services!\"",
        testimonial_author: "— Anonymous Corporate Client",
        testimonial_event: "VIP Corporate Gala, Douala",
        final_cta_title: "Ready to Elevate Your Next Event?",
        final_cta_text: "Let's create something extraordinary together. Contact us today to discuss your event needs and discover how Global Elite can make your vision a reality.",
        final_cta_btn1: "Get in Touch",
        final_cta_btn2: "View All Services",
        footer_agency_name: "Global Elite Hostessing Agency",
        footer_tagline_text: "Your premier partner for professional hostessing and event services in Cameroon. Excellence in every event, elegance in every detail.",
        footer_quick_links: "Quick Links",
        footer_our_services: "Our Services",
        footer_contact_us: "Contact Us",
        footer_address: "Tiko, Southwest Region, Cameroon",
        footer_svc1: "Event Planning",
        footer_svc2: "Corporate Functions",
        footer_svc3: "Awards Ceremonies",
        footer_svc4: "Brand Openings",
        footer_svc5: "Hostessing Services",
        footer_svc_more: "And More...",
        footer_copyright: "© 2025 Global Elite Hostessing Agency. All Rights Reserved.",
        footer_motto: "Excellence • Elegance • Professionalism",
        gallery_label: "GALLERY",
        gallery_title: "Our Visual Diary",
        gallery_subtitle: "See the world through our lens: elite events and extraordinary moments",
        gallery_section_title: "Our Events in Pictures",
        gallery_section_sub: "Browse through our finest moments — hover, click and explore",
        gallery_filter_all: "All Events",
        gallery_filter_corporate: "Corporate",
        gallery_filter_awards: "Awards",
        gallery_filter_brand: "Brand",
        gallery_filter_hostesses: "Hostesses",
        gallery_view_more: "Book Us →",
        gallery_grid_title: "Full Gallery",
        gallery_grid_sub: "Every moment tells a story — click any image to enlarge",
        gallery_cta_title: "Want Us At Your Next Event?",
        gallery_cta_text: "Let us create beautiful moments together. Contact us today and let's make your event unforgettable."
    },
    fr: {
        nav_home: "Accueil",
        nav_about: "À Propos",
        nav_services: "Services",
        nav_blog: "Blog",
        nav_gallery: "Galerie",
        nav_contact: "Contact",
        hero_title: "BIENVENUE À\nGLOBAL ELITE HOSTESSING AGENCY",
        hero_subtitle: "Besoin d'une Hôtesse ?",
        hero_cta: "Réserver Maintenant",
        intro1_title: "L'Excellence à Chaque Événement",
        intro1_p1: "Chez Global Elite Hostessing Agency, nous croyons que chaque événement mérite la touche parfaite de professionnalisme et d'élégance. Notre équipe soigneusement sélectionnée d'hôtesses et de spécialistes est dédiée à rendre vos occasions mémorables, fluides et extraordinaires.",
        intro1_p2: "Avec des années d'expérience dans l'industrie de l'hospitalité et des événements, nous avons maîtrisé l'art de créer des expériences inoubliables. Que vous organisiez un rassemblement intime ou une grande célébration, notre équipe apporte sophistication et chaleur.",
        intro1_cta: "Explorer Nos Services",
        intro2_title: "Le Professionnalisme Rencontre l'Élégance",
        intro2_p1: "Nos hôtesses sont bien plus que du personnel événementiel – elles sont les ambassadrices de votre marque et de votre vision. Chaque membre de l'équipe suit une formation rigoureuse en étiquette, service client et gestion d'événements.",
        intro2_p2: "De l'accueil chaleureux des invités à la gestion des bureaux d'inscription, nos hôtesses sont le parfait mélange de beauté, d'intelligence et de professionnalisme.",
        intro2_cta: "En Savoir Plus",
        intro3_title: "Créer des Impressions Durables",
        intro3_p1: "Votre événement est unique, et notre approche l'est aussi. Nous prenons le temps de comprendre vos besoins spécifiques, vos objectifs et l'atmosphère souhaitée.",
        intro3_p2: "Notre engagement envers l'excellence nous a valu la confiance de nombreux clients à travers le Cameroun. Choisir Global Elite, c'est choisir une équipe qui se soucie vraiment de votre succès.",
        intro3_cta: "Nous Contacter",
        svc_icon1: "HÔTESSES D'ÉVÉNEMENTS",
        svc_icon2: "FILLES PROMO",
        svc_icon3: "PERSONNEL D'ENTREPRISE",
        svc_icon4: "ÉVÉNEMENTS VIP",
        about_title: "À Propos de Global Elite",
        about_p1: "Basée dans la belle ville côtière de Tiko, au Cameroun, Global Elite Hostessing Agency s'est établie comme un prestataire de premier plan de services d'hôtesses professionnelles dans la région du Sud-Ouest.",
        about_p2: "Ce qui a commencé comme une vision pour élever les standards du personnel événementiel au Cameroun est devenu une agence florissante connue pour son excellence et sa fiabilité.",
        about_p3: "Notre engagement envers la communauté va au-delà des affaires. Nous investissons dans la formation de jeunes professionnels, leur fournissant des compétences qui vont bien au-delà de la gestion d'événements.",
        about_cta: "Découvrir Notre Histoire",
        services_main_title: "Nos Services Premium",
        services_main_sub: "Des solutions sur mesure pour chacun de vos besoins événementiels",
        svc1_title: "Planification et Coordination d'Événements",
        svc1_p1: "Transformez votre vision en réalité avec nos services complets de planification d'événements. De la conception à l'exécution finale, notre équipe gère chaque détail avec soin.",
        svc1_p2: "Que vous planifiiez un rassemblement intime ou une grande célébration, nous apportons créativité et organisation à chaque projet.",
        svc2_title: "Fonctions d'Entreprise et Conférences",
        svc2_p1: "Élevez votre image d'entreprise avec nos services spécialisés. Nos hôtesses d'entreprise sont formées pour gérer les bureaux d'inscription et accueillir les délégués.",
        svc2_p2: "Des assemblées générales aux lancements de produits, nous veillons à ce que votre événement d'entreprise se déroule comme sur des roulettes.",
        svc3_title: "Cérémonies de Remise de Prix et Galas",
        svc3_p1: "Faites de votre cérémonie de remise de prix une nuit inoubliable. Notre équipe fournit des services d'accueil élégants, de gestion du tapis rouge et de coordination des invités VIP.",
        svc3_p2: "Nos hôtesses sont formées au protocole événementiel formel et comprennent les nuances des rassemblements de haut niveau.",
        svc4_title: "Ouvertures de Marques et Lancements de Produits",
        svc4_p1: "Lancez votre marque avec impact grâce à nos services spécialisés. Notre équipe fournit des ambassadeurs de marque et des spécialistes de l'engagement client.",
        svc4_p2: "Nous travaillons en étroite collaboration avec votre équipe marketing pour créer des interactions positives qui transforment les participants en défenseurs de votre marque.",
        learn_more: "En Savoir Plus",
        why_title: "Pourquoi Choisir Global Elite ?",
        why_p1: "Dans un marché encombré de prestataires de services événementiels, Global Elite se distingue par son engagement indéfectible envers l'excellence et sa passion pour créer des expériences mémorables.",
        why_p2: "Notre avantage compétitif réside dans nos collaborateurs. Chaque membre de notre équipe est soigneusement sélectionné, formé et continuellement évalué.",
        why_cta: "Travailler Avec Nous",
        testimonial_text: "\"Travailler avec Global Elite Hostessing Agency a été un vrai plaisir ! Le professionnalisme de leur équipe et la chaleur genuinement sincère ont rendu notre gala d'entreprise un grand succès. Le traitement VIP fourni à nos invités distingués était impeccable. Je recommande vivement Global Elite !\"",
        testimonial_author: "— Client Anonyme d'Entreprise",
        testimonial_event: "Gala d'Entreprise VIP, Douala",
        final_cta_title: "Prêt à Élever Votre Prochain Événement ?",
        final_cta_text: "Créons quelque chose d'extraordinaire ensemble. Contactez-nous aujourd'hui pour discuter de vos besoins événementiels.",
        final_cta_btn1: "Nous Contacter",
        final_cta_btn2: "Voir Tous les Services",
        footer_agency_name: "Global Elite Hostessing Agency",
        footer_tagline_text: "Votre partenaire de premier choix pour l'hôtesserie professionnelle et les services événementiels au Cameroun.",
        footer_quick_links: "Liens Rapides",
        footer_our_services: "Nos Services",
        footer_contact_us: "Nous Contacter",
        footer_address: "Tiko, Région du Sud-Ouest, Cameroun",
        footer_svc1: "Planification d'Événements",
        footer_svc2: "Fonctions d'Entreprise",
        footer_svc3: "Cérémonies de Remise de Prix",
        footer_svc4: "Ouvertures de Marques",
        footer_svc5: "Services d'Hôtesserie",
        footer_svc_more: "Et Plus...",
        footer_copyright: "© 2025 Global Elite Hostessing Agency. Tous droits réservés.",
        footer_motto: "Excellence • Élégance • Professionnalisme",
        gallery_label: "GALERIE",
        gallery_title: "Notre Journal Visuel",
        gallery_subtitle: "Découvrez le monde à travers notre objectif : événements d'élite et moments extraordinaires",
        gallery_section_title: "Nos Événements en Images",
        gallery_section_sub: "Parcourez nos plus beaux moments — survolez, cliquez et explorez",
        gallery_filter_all: "Tous les Événements",
        gallery_filter_corporate: "Entreprise",
        gallery_filter_awards: "Remises de Prix",
        gallery_filter_brand: "Marque",
        gallery_filter_hostesses: "Hôtesses",
        gallery_view_more: "Nous Réserver →",
        gallery_grid_title: "Galerie Complète",
        gallery_grid_sub: "Chaque moment raconte une histoire — cliquez sur une image pour l'agrandir",
        gallery_cta_title: "Voulez-vous Nous à Votre Prochain Événement ?",
        gallery_cta_text: "Créons de beaux moments ensemble. Contactez-nous aujourd'hui pour rendre votre événement inoubliable."
    },
    es: {
        nav_home: "Inicio",
        nav_about: "Nosotros",
        nav_services: "Servicios",
        nav_blog: "Blog",
        nav_gallery: "Galería",
        nav_contact: "Contacto",
        hero_title: "BIENVENIDOS A\nGLOBAL ELITE HOSTESSING AGENCY",
        hero_subtitle: "¿Necesitas una Anfitriona?",
        hero_cta: "Reservar Ahora",
        intro1_title: "Excelencia en Cada Evento",
        intro1_p1: "En Global Elite Hostessing Agency, creemos que cada evento merece el toque perfecto de profesionalismo y elegancia. Nuestro equipo cuidadosamente seleccionado de anfitrionas y especialistas en eventos se dedica a hacer que sus ocasiones sean memorables, fluidas y extraordinarias.",
        intro1_p2: "Con años de experiencia en la industria de la hospitalidad y los eventos, hemos dominado el arte de crear experiencias inolvidables. Ya sea que organice una reunión íntima o una gran celebración, nuestro equipo aporta sofisticación y calidez.",
        intro1_cta: "Explorar Nuestros Servicios",
        intro2_title: "El Profesionalismo se Encuentra con la Elegancia",
        intro2_p1: "Nuestras anfitrionas son más que personal de eventos – son embajadoras de su marca y visión. Cada miembro del equipo recibe una formación rigurosa en etiqueta y servicio al cliente.",
        intro2_p2: "Desde dar la bienvenida a los invitados con cálidas sonrisas hasta gestionar los mostradores de registro, nuestras anfitrionas son la perfecta combinación de belleza, inteligencia y profesionalismo.",
        intro2_cta: "Conocer Más",
        intro3_title: "Creando Impresiones Duraderas",
        intro3_p1: "Su evento es único, y también lo es nuestro enfoque. Nos tomamos el tiempo de entender sus necesidades específicas, objetivos del evento y atmósfera deseada.",
        intro3_p2: "Nuestro compromiso con la excelencia nos ha ganado la confianza de numerosos clientes en todo Camerún. Al elegir Global Elite, no solo contrata personal para eventos, sino que se asocia con un equipo que genuinamente se preocupa por su éxito.",
        intro3_cta: "Ponerse en Contacto",
        svc_icon1: "ANFITRIONAS",
        svc_icon2: "CHICAS PROMO",
        svc_icon3: "PERSONAL CORPORATIVO",
        svc_icon4: "EVENTOS VIP",
        about_title: "Sobre Global Elite",
        about_p1: "Con sede en la hermosa ciudad costera de Tiko, Camerún, Global Elite Hostessing Agency se ha establecido como un proveedor líder de servicios de anfitrionaje profesional en la región Suroeste.",
        about_p2: "Lo que comenzó como una visión para elevar los estándares del personal de eventos en Camerún se ha convertido en una agencia próspera conocida por su excelencia y confiabilidad.",
        about_p3: "Nuestro compromiso con la comunidad va más allá de los negocios. Invertimos en la formación y empoderamiento de jóvenes profesionales.",
        about_cta: "Descubrir Nuestra Historia",
        services_main_title: "Nuestros Servicios Premium",
        services_main_sub: "Soluciones personalizadas para cada necesidad de su evento",
        svc1_title: "Planificación y Coordinación de Eventos",
        svc1_p1: "Transforme su visión en realidad con nuestros servicios integrales de planificación de eventos. Nuestro equipo experimentado maneja cada detalle con cuidado meticuloso.",
        svc1_p2: "Ya sea que planifique una reunión íntima o una celebración a gran escala, aportamos creatividad y ejecución sin estrés a cada proyecto.",
        svc2_title: "Funciones Corporativas y Conferencias",
        svc2_p1: "Eleve su imagen corporativa con nuestros servicios especializados. Nuestras anfitrionas corporativas están capacitadas para manejar mostradores de registro y dar la bienvenida a delegados.",
        svc2_p2: "Desde asambleas generales hasta lanzamientos de productos, nos aseguramos de que su evento corporativo funcione perfectamente.",
        svc3_title: "Ceremonias de Premios y Galas",
        svc3_p1: "Haga de su ceremonia de premios una noche para recordar. Nuestro equipo proporciona servicios de recepción elegantes y gestión de alfombra roja.",
        svc3_p2: "Nuestras anfitrionas están capacitadas en protocolo de eventos formales y comprenden los matices de las reuniones de alto perfil.",
        svc4_title: "Inauguraciones de Marca y Lanzamientos de Productos",
        svc4_p1: "Lance su marca con impacto utilizando nuestros servicios especializados. Nuestro equipo proporciona embajadores de marca y especialistas en participación de invitados.",
        svc4_p2: "Trabajamos estrechamente con su equipo de marketing para crear interacciones positivas que conviertan a los asistentes en defensores de la marca.",
        learn_more: "Saber Más",
        why_title: "¿Por Qué Elegir Global Elite?",
        why_p1: "En un mercado saturado de proveedores de servicios de eventos, Global Elite se destaca por su compromiso inquebrantable con la excelencia y su pasión genuina.",
        why_p2: "Nuestra ventaja competitiva radica en nuestra gente. Cada miembro de nuestro equipo es cuidadosamente seleccionado y continuamente evaluado.",
        why_cta: "Trabajar Con Nosotros",
        testimonial_text: "\"¡Trabajar con Global Elite Hostessing Agency fue un placer absoluto! El profesionalismo del equipo y su calidez genuina hicieron de nuestra gala corporativa un éxito rotundo. ¡Recomiendo ampliamente Global Elite a cualquiera que busque servicios de personal de eventos de primer nivel!\"",
        testimonial_author: "— Cliente Corporativo Anónimo",
        testimonial_event: "Gala Corporativa VIP, Douala",
        final_cta_title: "¿Listo para Elevar su Próximo Evento?",
        final_cta_text: "Creemos algo extraordinario juntos. Contáctenos hoy para discutir sus necesidades de eventos.",
        final_cta_btn1: "Ponerse en Contacto",
        final_cta_btn2: "Ver Todos los Servicios",
        footer_agency_name: "Global Elite Hostessing Agency",
        footer_tagline_text: "Su socio principal para servicios de anfitrionaje profesional y eventos en Camerún. Excelencia en cada evento, elegancia en cada detalle.",
        footer_quick_links: "Enlaces Rápidos",
        footer_our_services: "Nuestros Servicios",
        footer_contact_us: "Contáctenos",
        footer_address: "Tiko, Región Suroeste, Camerún",
        footer_svc1: "Planificación de Eventos",
        footer_svc2: "Funciones Corporativas",
        footer_svc3: "Ceremonias de Premios",
        footer_svc4: "Inauguraciones de Marca",
        footer_svc5: "Servicios de Anfitrionaje",
        footer_svc_more: "Y Más...",
        footer_copyright: "© 2025 Global Elite Hostessing Agency. Todos los derechos reservados.",
        footer_motto: "Excelencia • Elegancia • Profesionalismo",
        gallery_label: "GALERÍA",
        gallery_title: "Nuestro Diario Visual",
        gallery_subtitle: "Vea el mundo a través de nuestra lente: eventos de élite y momentos extraordinarios",
        gallery_section_title: "Nuestros Eventos en Imágenes",
        gallery_section_sub: "Explore nuestros mejores momentos — pase el cursor, haga clic y explore",
        gallery_filter_all: "Todos los Eventos",
        gallery_filter_corporate: "Corporativo",
        gallery_filter_awards: "Premios",
        gallery_filter_brand: "Marca",
        gallery_filter_hostesses: "Anfitrionas",
        gallery_view_more: "Resérvenos →",
        gallery_grid_title: "Galería Completa",
        gallery_grid_sub: "Cada momento cuenta una historia — haga clic en cualquier imagen para ampliar",
        gallery_cta_title: "¿Nos Quiere en su Próximo Evento?",
        gallery_cta_text: "Creemos hermosos momentos juntos. Contáctenos hoy y hagamos su evento inolvidable."
    },
    de: {
        nav_home: "Startseite",
        nav_about: "Über Uns",
        nav_services: "Leistungen",
        nav_blog: "Blog",
        nav_gallery: "Galerie",
        nav_contact: "Kontakt",
        hero_title: "WILLKOMMEN BEI\nGLOBAL ELITE HOSTESSING AGENCY",
        hero_subtitle: "Brauchen Sie eine Hostess?",
        hero_cta: "Jetzt Buchen",
        intro1_title: "Exzellenz bei Jedem Event",
        intro1_p1: "Bei Global Elite Hostessing Agency glauben wir, dass jedes Event den perfekten Touch an Professionalität und Eleganz verdient. Unser sorgfältig ausgewähltes Team aus Hostessen und Eventspezialisten widmet sich dazu, Ihre Veranstaltungen unvergesslich, reibungslos und außergewöhnlich zu gestalten.",
        intro1_p2: "Mit jahrelanger Erfahrung in der Hospitality- und Eventbranche haben wir die Kunst gemeistert, unvergessliche Erlebnisse zu schaffen. Egal ob Sie eine intime Zusammenkunft oder eine große Feier planen, unser Team bringt Sophistiziertheit und Wärme mit.",
        intro1_cta: "Unsere Leistungen Entdecken",
        intro2_title: "Professionalität trifft Eleganz",
        intro2_p1: "Unsere Hostessen sind mehr als nur Eventpersonal – sie sind Botschafterinnen Ihrer Marke und Vision. Jedes Teammitglied durchläuft eine rigorose Schulung in Etikette, Kundenservice und Eventmanagement.",
        intro2_p2: "Von der herzlichen Begrüßung der Gäste bis hin zur Verwaltung von Anmeldeschaltern sind unsere Hostessen die perfekte Kombination aus Schönheit, Intelligenz und Professionalität.",
        intro2_cta: "Mehr über Uns",
        intro3_title: "Bleibende Eindrücke Schaffen",
        intro3_p1: "Ihr Event ist einzigartig, und so ist auch unser Ansatz. Wir nehmen uns die Zeit, Ihre spezifischen Bedürfnisse, Eventziele und gewünschte Atmosphäre zu verstehen.",
        intro3_p2: "Unser Engagement für Exzellenz hat uns das Vertrauen zahlreicher Kunden in ganz Kamerun eingebracht. Mit Global Elite wählen Sie nicht nur Eventpersonal – Sie gehen eine Partnerschaft mit einem Team ein, dem Ihr Erfolg wirklich am Herzen liegt.",
        intro3_cta: "Kontakt Aufnehmen",
        svc_icon1: "EVENT-HOSTESSEN",
        svc_icon2: "PROMO-GIRLS",
        svc_icon3: "CORPORATE PERSONAL",
        svc_icon4: "VIP-EVENTS",
        about_title: "Über Global Elite",
        about_p1: "Mit Sitz in der wunderschönen Küstenstadt Tiko in Kamerun hat sich Global Elite Hostessing Agency als führender Anbieter professioneller Hostessen- und Eventdienstleistungen in der Südwestregion etabliert.",
        about_p2: "Was als Vision begann, die Standards des Eventpersonals in Kamerun zu erhöhen, ist zu einer florierenden Agentur gewachsen, die für Exzellenz, Zuverlässigkeit und außergewöhnlichen Service bekannt ist.",
        about_p3: "Unser Engagement für die Gemeinschaft geht über das Geschäftliche hinaus. Wir investieren in die Ausbildung und Stärkung junger Fachkräfte.",
        about_cta: "Unsere Geschichte Entdecken",
        services_main_title: "Unsere Premium-Leistungen",
        services_main_sub: "Maßgeschneiderte Lösungen für jeden Eventbedarf",
        svc1_title: "Eventplanung und -koordination",
        svc1_p1: "Verwandeln Sie Ihre Vision mit unseren umfassenden Eventplanungsdienstleistungen in Realität. Unser erfahrenes Team kümmert sich mit sorgfältiger Sorgfalt um jedes Detail.",
        svc1_p2: "Ob Sie eine intime Zusammenkunft oder eine großangelegte Feier planen, wir bringen Kreativität und stressfreie Ausführung in jedes Projekt.",
        svc2_title: "Unternehmensveranstaltungen und Konferenzen",
        svc2_p1: "Heben Sie Ihr Unternehmensimage mit unseren spezialisierten Eventdienstleistungen. Unsere Unternehmenshostessen sind darin geschult, Anmeldeschalter zu verwalten und Delegierte zu empfangen.",
        svc2_p2: "Von Jahreshauptversammlungen bis hin zu Produkteinführungen sorgen wir dafür, dass Ihr Unternehmensevent wie am Schnürchen läuft.",
        svc3_title: "Preisverleihungen und Galas",
        svc3_p1: "Machen Sie Ihre Preisverleihung zu einer unvergesslichen Nacht. Unser Team bietet elegante Einweisungsdienste, Unterstützung bei der Preisübergabe und Red-Carpet-Management.",
        svc3_p2: "Unsere Hostessen sind im formellen Eventprotokoll ausgebildet und verstehen die Nuancen hochkarätiger Veranstaltungen.",
        svc4_title: "Markeneröffnungen und Produkteinführungen",
        svc4_p1: "Lancieren Sie Ihre Marke mit Wirkung durch unsere spezialisierten Dienstleistungen. Unser Team stellt Markenbotschafterinnen und Gastengagement-Spezialisten bereit.",
        svc4_p2: "Wir arbeiten eng mit Ihrem Marketingteam zusammen, um positive Interaktionen zu schaffen, die Teilnehmer in Markenbefürworter verwandeln.",
        learn_more: "Mehr Erfahren",
        why_title: "Warum Global Elite Wählen?",
        why_p1: "In einem überfüllten Markt von Eventdienstleistern zeichnet sich Global Elite durch unser unerschütterliches Engagement für Exzellenz und unsere echte Leidenschaft aus.",
        why_p2: "Unser Wettbewerbsvorteil liegt in unseren Mitarbeitern. Jedes Teammitglied wird sorgfältig ausgewählt und kontinuierlich bewertet.",
        why_cta: "Mit Uns Arbeiten",
        testimonial_text: "\"Die Zusammenarbeit mit Global Elite Hostessing Agency war ein absolutes Vergnügen! Der Professionalismus des Teams und die echte Wärme haben unsere Unternehmens-Gala zu einem großen Erfolg gemacht. Ich empfehle Global Elite wärmstens für erstklassige Eventpersonal-Dienstleistungen!\"",
        testimonial_author: "— Anonymer Unternehmenskunde",
        testimonial_event: "VIP-Unternehmens-Gala, Douala",
        final_cta_title: "Bereit, Ihr Nächstes Event zu Elevieren?",
        final_cta_text: "Lassen Sie uns gemeinsam etwas Außergewöhnliches schaffen. Kontaktieren Sie uns heute, um Ihre Eventbedürfnisse zu besprechen.",
        final_cta_btn1: "Kontakt Aufnehmen",
        final_cta_btn2: "Alle Leistungen Ansehen",
        footer_agency_name: "Global Elite Hostessing Agency",
        footer_tagline_text: "Ihr erstklassiger Partner für professionelle Hostessen- und Eventdienstleistungen in Kamerun. Exzellenz bei jedem Event, Eleganz in jedem Detail.",
        footer_quick_links: "Schnelllinks",
        footer_our_services: "Unsere Leistungen",
        footer_contact_us: "Kontaktieren Sie Uns",
        footer_address: "Tiko, Südwestregion, Kamerun",
        footer_svc1: "Eventplanung",
        footer_svc2: "Unternehmensveranstaltungen",
        footer_svc3: "Preisverleihungen",
        footer_svc4: "Markeneröffnungen",
        footer_svc5: "Hostessen-Dienstleistungen",
        footer_svc_more: "Und Mehr...",
        footer_copyright: "© 2025 Global Elite Hostessing Agency. Alle Rechte vorbehalten.",
        footer_motto: "Exzellenz • Eleganz • Professionalität",
        gallery_label: "GALERIE",
        gallery_title: "Unser Visuelles Tagebuch",
        gallery_subtitle: "Sehen Sie die Welt durch unsere Linse: Elite-Events und außergewöhnliche Momente",
        gallery_section_title: "Unsere Events in Bildern",
        gallery_section_sub: "Durchstöbern Sie unsere schönsten Momente — hovern, klicken und entdecken",
        gallery_filter_all: "Alle Events",
        gallery_filter_corporate: "Unternehmen",
        gallery_filter_awards: "Preisverleihungen",
        gallery_filter_brand: "Marke",
        gallery_filter_hostesses: "Hostessen",
        gallery_view_more: "Uns Buchen →",
        gallery_grid_title: "Vollständige Galerie",
        gallery_grid_sub: "Jeder Moment erzählt eine Geschichte — klicken Sie auf ein Bild zum Vergrößern",
        gallery_cta_title: "Möchten Sie Uns bei Ihrem Nächsten Event?",
        gallery_cta_text: "Lassen Sie uns gemeinsam schöne Momente schaffen. Kontaktieren Sie uns heute und machen Sie Ihr Event unvergesslich."


        
    }
};


/* ================================================
   SECTION 2 — LANGUAGE SWITCHER ENGINE
   ================================================ */

var currentLanguage = localStorage.getItem('geha_lang') || 'en';

var langFlags = { en: '🇬🇧', fr: '🇫🇷', es: '🇪🇸', de: '🇩🇪' };
var langCodes = { en: 'EN', fr: 'FR', es: 'ES', de: 'DE' };

function switchLanguage(lang) {
    if (!siteTranslations[lang]) return;
    currentLanguage = lang;
    localStorage.setItem('geha_lang', lang);
    applyTranslations(lang);
    updateLangButton(lang);
    document.documentElement.lang = lang;
}

function applyTranslations(lang) {
    var t = siteTranslations[lang];
    if (!t) return;
    var elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(function(el) {
        var key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = t[key];
            } else {
                el.innerHTML = t[key];
            }
        }
    });
    // Mark active language option
    document.querySelectorAll('.lang-option').forEach(function(btn) {
        btn.classList.remove('active-lang');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active-lang');
        }
    });
}

function updateLangButton(lang) {
    var flagEl = document.getElementById('currentFlag');
    var codeEl = document.getElementById('currentCode');
    var flagMap = { en: '&#127468;&#127463;', fr: '&#127467;&#127479;', es: '&#127466;&#127480;', de: '&#127465;&#127466;' };
    if (flagEl) flagEl.innerHTML = flagMap[lang] || flagMap['en'];
    if (codeEl) codeEl.textContent = langCodes[lang] || 'EN';
}

// Apply saved language on page load
document.addEventListener('DOMContentLoaded', function() {
    var savedLang = localStorage.getItem('geha_lang') || 'en';
    if (savedLang !== 'en') {
        switchLanguage(savedLang);
    }
    updateLangButton(savedLang);
});


/* ================================================
   SECTION 3 — GALLERY DATA
   All images from assets/img/ a.jpeg through k.jpeg
   ================================================ */

var galleryImages = [
    { src: 'assets/img/a.jpeg', caption: 'Corporate Gala Night', category: 'corporate' },
    { src: 'assets/img/b.jpeg', caption: 'Awards Ceremony 2024', category: 'awards' },
    { src: 'assets/img/c.jpeg', caption: 'Brand Launch Event', category: 'brand' },
    { src: 'assets/img/d.jpeg', caption: 'Our Elite Hostesses', category: 'hostesses' },
    { src: 'assets/img/e.jpeg', caption: 'VIP Corporate Conference', category: 'corporate' },
    { src: 'assets/img/f.jpeg', caption: 'Red Carpet Gala', category: 'awards' },
    { src: 'assets/img/g.jpeg', caption: 'Product Launch Douala', category: 'brand' },
    { src: 'assets/img/h.jpeg', caption: 'Hostessing Team in Action', category: 'hostesses' },
    { src: 'assets/img/i.jpeg', caption: 'Executive Corporate Event', category: 'corporate' },
    { src: 'assets/img/j.jpeg', caption: 'Excellence Awards Night', category: 'awards' },
    { src: 'assets/img/k.jpeg', caption: 'Global Elite Team', category: 'hostesses' }
];

// Fallback to existing site images if a-k don't exist
var galleryFallback = [
    { src: 'assets/img/2.jpeg',  caption: 'Professional Hostessing',  category: 'hostesses' },
    { src: 'assets/img/3.jpeg',  caption: 'Elegant Event Management', category: 'corporate' },
    { src: 'assets/img/4.jpeg',  caption: 'Corporate Event Services',  category: 'corporate' },
    { src: 'assets/img/5.jpeg',  caption: 'Our Team',                  category: 'hostesses' },
    { src: 'assets/img/6.jpeg',  caption: 'Event Planning',            category: 'brand'     },
    { src: 'assets/img/7.jpeg',  caption: 'Corporate Conference',      category: 'corporate' },
    { src: 'assets/img/9.jpeg',  caption: 'Brand Opening',             category: 'brand'     },
    { src: 'assets/img/10.jpeg', caption: 'Professional Team',         category: 'hostesses' },
    { src: 'assets/img/23.jpg',  caption: 'Awards Ceremony',           category: 'awards'    },
    { src: 'assets/img/17.jpg',  caption: 'Elite Hostesses',           category: 'hostesses' },
    { src: 'assets/img/13.jpeg', caption: 'Event Services',            category: 'corporate' }
];

// Merge both lists (a-k first, then fallback fills gaps)
var allGalleryImages = galleryImages.concat(galleryFallback);

var currentFilter   = 'all';
var fanCenterIndex  = 2;       // which image is at the fan centre slot
var lightboxIndex   = 0;
var filteredImages  = [];


/* ================================================
   SECTION 4 — FAN CAROUSEL
   ================================================ */

function getFilteredImages() {
    if (currentFilter === 'all') return allGalleryImages;
    return allGalleryImages.filter(function(img) { return img.category === currentFilter; });
}

function buildFanCards() {
    var track = document.getElementById('galleryTrack');
    if (!track) return;

    filteredImages = getFilteredImages();
    if (filteredImages.length === 0) return;

    // Clamp center index
    if (fanCenterIndex >= filteredImages.length) fanCenterIndex = 0;

    track.innerHTML = '';

    // We show 5 cards: positions 0-4. Center is pos 2.
    var positions = [-2, -1, 0, 1, 2];
    positions.forEach(function(offset, posIndex) {
        var imgIndex = ((fanCenterIndex + offset) % filteredImages.length + filteredImages.length) % filteredImages.length;
        var item = filteredImages[imgIndex];

        var card = document.createElement('div');
        card.className = 'gallery-fan-card';
        card.setAttribute('data-pos', posIndex);
        card.setAttribute('data-index', imgIndex);
        if (offset === 0) card.classList.add('active-card');

        card.innerHTML =
            '<img src="' + item.src + '" alt="' + item.caption + '" loading="lazy">' +
            '<div class="gallery-fan-card-overlay">' +
                '<span class="gallery-fan-card-label">' + item.caption + '</span>' +
            '</div>';

        // Click: if center → show preview; else → rotate to center
        card.addEventListener('click', function() {
            var pos = parseInt(this.getAttribute('data-pos'));
            if (pos === 2) {
                showGalleryPreview(parseInt(this.getAttribute('data-index')));
            } else {
                var diff = pos - 2;
                fanCenterIndex = ((fanCenterIndex + diff) % filteredImages.length + filteredImages.length) % filteredImages.length;
                buildFanCards();
            }
        });

        // Touch swipe on track
        track.appendChild(card);
    });

    setupFanSwipe(track);
}

function setupFanSwipe(track) {
    var startX = 0;
    track.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
    }, { passive: true });
    track.addEventListener('touchend', function(e) {
        var diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
            if (diff > 0) { fanCenterIndex = (fanCenterIndex + 1) % filteredImages.length; }
            else          { fanCenterIndex = ((fanCenterIndex - 1) + filteredImages.length) % filteredImages.length; }
            buildFanCards();
        }
    }, { passive: true });
}

function showGalleryPreview(index) {
    var item = filteredImages[index];
    if (!item) return;
    var box   = document.getElementById('galleryPreview');
    var img   = document.getElementById('galleryPreviewImg');
    var cap   = document.getElementById('galleryPreviewCaption');
    if (!box || !img) return;
    img.src = item.src;
    img.alt = item.caption;
    if (cap) cap.textContent = item.caption;
    box.classList.add('visible');
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Auto-rotate fan every 4 seconds
var fanAutoInterval = null;
function startFanAutoRotate() {
    stopFanAutoRotate();
    fanAutoInterval = setInterval(function() {
        filteredImages = getFilteredImages();
        if (filteredImages.length > 0) {
            fanCenterIndex = (fanCenterIndex + 1) % filteredImages.length;
            buildFanCards();
        }
    }, 4000);
}
function stopFanAutoRotate() {
    if (fanAutoInterval) { clearInterval(fanAutoInterval); fanAutoInterval = null; }
}


/* ================================================
   SECTION 5 — MASONRY GRID
   ================================================ */

function buildMasonryGrid() {
    var grid = document.getElementById('galleryMasonryGrid');
    if (!grid) return;

    filteredImages = getFilteredImages();
    grid.innerHTML = '';

    // Layout pattern: tall, normal, wide, normal, normal, tall, normal, wide, normal, normal, normal
    var layoutPattern = ['tall', '', 'wide', '', '', 'tall', '', 'wide', '', '', ''];

    filteredImages.forEach(function(item, i) {
        var cell = document.createElement('div');
        var layout = layoutPattern[i % layoutPattern.length] || '';
        cell.className = 'gallery-grid-item filtered-in' + (layout ? ' ' + layout : '');
        cell.setAttribute('data-category', item.category);
        cell.setAttribute('data-index', i);

        cell.innerHTML =
            '<img src="' + item.src + '" alt="' + item.caption + '" loading="lazy">' +
            '<div class="gallery-grid-overlay">' +
                '<i class="fas fa-expand gallery-grid-overlay-icon"></i>' +
                '<span class="gallery-grid-overlay-text">' + item.caption + '</span>' +
            '</div>';

        cell.addEventListener('click', function() {
            openLightbox(parseInt(this.getAttribute('data-index')));
        });

        // Touch effect
        cell.addEventListener('touchstart', function() {
            this.style.transform = 'translateY(-4px)';
        }, { passive: true });
        cell.addEventListener('touchend', function() {
            var self = this;
            setTimeout(function() { self.style.transform = ''; }, 300);
        }, { passive: true });

        grid.appendChild(cell);
    });
}


/* ================================================
   SECTION 6 — FILTER BUTTONS
   ================================================ */

function initGalleryFilters() {
    var filterBtns = document.querySelectorAll('.gallery-filter-btn');
    filterBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            filterBtns.forEach(function(b) { b.classList.remove('active'); });
            this.classList.add('active');
            currentFilter = this.getAttribute('data-filter');
            fanCenterIndex = 0;
            buildFanCards();
            buildMasonryGrid();
        });
    });
}


/* ================================================
   SECTION 7 — LIGHTBOX
   ================================================ */

function openLightbox(index) {
    filteredImages = getFilteredImages();
    lightboxIndex = index;
    var item = filteredImages[lightboxIndex];
    if (!item) return;
    var lb  = document.getElementById('galleryLightbox');
    var img = document.getElementById('lightboxImg');
    var cap = document.getElementById('lightboxCaption');
    if (!lb || !img) return;
    img.src = item.src;
    img.alt = item.caption;
    if (cap) cap.textContent = item.caption;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    var lb = document.getElementById('galleryLightbox');
    if (lb) lb.classList.remove('open');
    document.body.style.overflow = '';
}

function lightboxStep(dir) {
    filteredImages = getFilteredImages();
    lightboxIndex = ((lightboxIndex + dir) % filteredImages.length + filteredImages.length) % filteredImages.length;
    var item = filteredImages[lightboxIndex];
    var img  = document.getElementById('lightboxImg');
    var cap  = document.getElementById('lightboxCaption');
    if (img) { img.src = item.src; img.alt = item.caption; }
    if (cap) cap.textContent = item.caption;
}

function initLightbox() {
    var closeBtn  = document.getElementById('lightboxClose');
    var backdrop  = document.getElementById('lightboxBackdrop');
    var prevBtn   = document.getElementById('lightboxPrev');
    var nextBtn   = document.getElementById('lightboxNext');
    if (closeBtn)  closeBtn.addEventListener('click',  closeLightbox);
    if (backdrop)  backdrop.addEventListener('click',  closeLightbox);
    if (prevBtn)   prevBtn.addEventListener('click',   function() { lightboxStep(-1); });
    if (nextBtn)   nextBtn.addEventListener('click',   function() { lightboxStep(1);  });
    // Keyboard nav
    document.addEventListener('keydown', function(e) {
        var lb = document.getElementById('galleryLightbox');
        if (!lb || !lb.classList.contains('open')) return;
        if (e.key === 'Escape')      closeLightbox();
        if (e.key === 'ArrowLeft')   lightboxStep(-1);
        if (e.key === 'ArrowRight')  lightboxStep(1);
    });
    // Swipe on lightbox
    var lbContent = document.querySelector('.gallery-lightbox-content');
    if (lbContent) {
        var lbStartX = 0;
        lbContent.addEventListener('touchstart', function(e) { lbStartX = e.touches[0].clientX; }, { passive: true });
        lbContent.addEventListener('touchend',   function(e) {
            var diff = lbStartX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 40) lightboxStep(diff > 0 ? 1 : -1);
        }, { passive: true });
    }
}


/* ================================================
   SECTION 8 — ARROW BUTTONS & PREVIEW CLOSE
   ================================================ */

function initGalleryArrows() {
    var prev = document.getElementById('galleryPrev');
    var next = document.getElementById('galleryNext');
    if (prev) {
        prev.addEventListener('click', function() {
            stopFanAutoRotate();
            filteredImages = getFilteredImages();
            fanCenterIndex = ((fanCenterIndex - 1) + filteredImages.length) % filteredImages.length;
            buildFanCards();
            startFanAutoRotate();
        });
    }
    if (next) {
        next.addEventListener('click', function() {
            stopFanAutoRotate();
            filteredImages = getFilteredImages();
            fanCenterIndex = (fanCenterIndex + 1) % filteredImages.length;
            buildFanCards();
            startFanAutoRotate();
        });
    }
    var closePreview = document.getElementById('galleryPreviewClose');
    if (closePreview) {
        closePreview.addEventListener('click', function() {
            var box = document.getElementById('galleryPreview');
            if (box) box.classList.remove('visible');
        });
    }
}


/* ================================================
   SECTION 9 — GALLERY PAGE INITIALIZER
   ================================================ */

function initGalleryPage() {
    if (!document.getElementById('galleryTrack')) return;  // not on gallery page
    filteredImages = getFilteredImages();
    buildFanCards();
    buildMasonryGrid();
    initGalleryFilters();
    initGalleryArrows();
    initLightbox();
    startFanAutoRotate();

    // Pause auto-rotate on hover
    var wrapper = document.querySelector('.gallery-fan-wrapper');
    if (wrapper) {
        wrapper.addEventListener('mouseenter', stopFanAutoRotate);
        wrapper.addEventListener('mouseleave', startFanAutoRotate);
        wrapper.addEventListener('touchstart', stopFanAutoRotate, { passive: true });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    initGalleryPage();
});

/* =========================================================
   PASTE THIS ENTIRE BLOCK AT THE VERY BOTTOM
   OF YOUR EXISTING js/script.js FILE
   This replaces any previous language/gallery additions.
   ========================================================= */


/* =========================================================
   SECTION 1 — FULL TRANSLATIONS (EN / FR / ES / DE)
   Covers: index, about, services, blog, contact, gallery
   ========================================================= */

var siteTranslations = {

/* ===== ENGLISH ===== */
en: {
    /* NAV */
    nav_home:"Home", nav_about:"About", nav_services:"Services",
    nav_blog:"Blog", nav_gallery:"Gallery", nav_contact:"Contact",

    /* INDEX HERO */
    hero_title:"WELCOME TO\nGLOBAL ELITE HOSTESSING AGENCY",
    hero_subtitle:"Need a Hostess?", hero_cta:"Book Now",

    /* INDEX INTRO */
    intro1_title:"Excellence in Every Event",
    intro1_p1:"At Global Elite Hostessing Agency, we believe that every event deserves the perfect touch of professionalism and elegance. Our carefully selected team of hostesses and event specialists are dedicated to making your occasions memorable, seamless, and extraordinary.",
    intro1_p2:"With years of experience in the hospitality and events industry, we have mastered the art of creating unforgettable experiences. Our team brings sophistication, warmth, and impeccable service to every assignment.",
    intro1_cta:"Explore Our Services",
    intro2_title:"Professionalism Meets Elegance",
    intro2_p1:"Our hostesses are more than just event staff – they are ambassadors of your brand and vision. Each team member undergoes rigorous training in etiquette, customer service, and event management.",
    intro2_p2:"From welcoming guests with warm smiles to managing registration desks, our hostesses are the perfect blend of beauty, brains, and professionalism.",
    intro2_cta:"Learn About Us",
    intro3_title:"Creating Lasting Impressions",
    intro3_p1:"Your event is unique, and so is our approach. We take the time to understand your specific needs, objectives, and desired atmosphere.",
    intro3_p2:"Our commitment to excellence has earned us the trust of numerous clients across Cameroon. When you choose Global Elite, you're partnering with a team that genuinely cares about your success.",
    intro3_cta:"Get In Touch",

    /* INDEX SERVICES ICONS */
    svc_icon1:"EVENT HOSTESSES", svc_icon2:"PROMO GIRLS",
    svc_icon3:"CORPORATE STAFF", svc_icon4:"VIP EVENTS",

    /* INDEX ABOUT PREVIEW */
    about_title:"About Global Elite",
    about_p1:"Based in the beautiful coastal town of Tiko, Cameroon, Global Elite Hostessing Agency has established itself as a premier provider of professional hostessing and event services throughout the Southwest Region.",
    about_p2:"What started as a vision to elevate the standards of event staffing in Cameroon has grown into a thriving agency known for excellence, reliability, and exceptional service.",
    about_p3:"Our commitment to the community goes beyond business. We invest in training and empowering young professionals, providing them with skills that extend far beyond event management.",
    about_cta:"Discover Our Story",

    /* INDEX SERVICES PREVIEW */
    services_main_title:"Our Premium Services",
    services_main_sub:"Tailored solutions for your every event need",
    svc1_title:"Event Planning & Coordination",
    svc1_p1:"Transform your vision into reality with our comprehensive event planning services. From concept development to final execution, our experienced team handles every detail with meticulous care.",
    svc1_p2:"Whether you're planning an intimate gathering or a large-scale celebration, we bring creativity, organization, and stress-free execution to every project.",
    svc2_title:"Corporate Functions & Conferences",
    svc2_p1:"Elevate your corporate image with our specialized corporate event services. Our hostesses are trained to handle registration desks, welcome delegates, and provide VIP guest services.",
    svc2_p2:"From annual general meetings to executive conferences, we ensure your corporate event runs like clockwork.",
    svc3_title:"Awards Ceremonies & Galas",
    svc3_p1:"Make your awards ceremony a night to remember. Our team provides elegant ushering services, award presentation assistance, and red carpet management.",
    svc3_p2:"Our hostesses are trained in formal event protocol and understand the nuances of high-profile gatherings.",
    svc4_title:"Brand Openings & Product Launches",
    svc4_p1:"Launch your brand with impact. Our team provides brand ambassadors, product demonstrators, and promotional support.",
    svc4_p2:"We work closely with your marketing team to create positive interactions that turn attendees into brand advocates.",
    learn_more:"Learn More",

    /* INDEX WHY */
    why_title:"Why Choose Global Elite?",
    why_p1:"In a crowded market of event service providers, Global Elite stands out for our unwavering commitment to excellence, attention to detail, and genuine passion for creating memorable experiences.",
    why_p2:"Our competitive advantage lies in our people. Every member of our team is carefully selected, thoroughly trained, and continuously evaluated.",
    why_cta:"Work With Us",

    /* INDEX TESTIMONIAL */
    testimonial_text:'"Working with Global Elite Hostessing Agency was an absolute pleasure! Their team\'s professionalism, attention to detail, and genuine warmth made our corporate gala a resounding success. I highly recommend Global Elite to anyone seeking top-tier event staffing services!"',
    testimonial_author:"— Anonymous Corporate Client",
    testimonial_event:"VIP Corporate Gala, Douala",

    /* INDEX FINAL CTA */
    final_cta_title:"Ready to Elevate Your Next Event?",
    final_cta_text:"Let's create something extraordinary together. Contact us today to discuss your event needs.",
    final_cta_btn1:"Get in Touch", final_cta_btn2:"View All Services",

    /* FOOTER */
    footer_agency_name:"Global Elite Hostessing Agency",
    footer_tagline_text:"Your premier partner for professional hostessing and event services in Cameroon. Excellence in every event, elegance in every detail.",
    footer_quick_links:"Quick Links", footer_our_services:"Our Services", footer_contact_us:"Contact Us",
    footer_address:"Tiko, Southwest Region<br>Cameroon",
    footer_svc1:"Event Planning", footer_svc2:"Corporate Functions",
    footer_svc3:"Awards Ceremonies", footer_svc4:"Brand Openings",
    footer_svc5:"Hostessing Services", footer_svc_more:"And More...",
    footer_copyright:"© 2025 Global Elite Hostessing Agency. All Rights Reserved.",
    footer_motto:"Excellence • Elegance • Professionalism",

    /* ABOUT PAGE */
    about_hero_title:"Our Story",
    about_hero_subtitle:"Excellence in Every Event Since Our Inception",
    about_stat1:"Events Hosted", about_stat2:"Professional Hostesses",
    about_stat3:"Client Satisfaction", about_stat4:"Years of Excellence",
    about_story_title:"Our Humble Beginnings",
    about_story_p1:"Global Elite Hostessing Agency was born from a simple yet powerful vision: to elevate the standards of event staffing in Cameroon. Founded in 2019 by Miss Elizabeth Efuet, we set out to create an agency that would redefine excellence in the industry.",
    about_story_p2:"What started as a small team of dedicated professionals has grown into Cameroon's premier hostessing agency. Our journey began in the heart of Tiko, where we served our first corporate client with just five hostesses.",
    about_story_p3:"Through dedication, impeccable service, and an unwavering commitment to quality, we quickly expanded our reach across the Southwest Region, serving clients in Douala, Limbe, Buea, and beyond.",
    about_mission_title:"Our Mission",
    about_mission_p1:"To provide exceptional, professional hostessing services that elevate every event experience. We are committed to delivering excellence through carefully selected, thoroughly trained hostesses who embody sophistication and impeccable service standards.",
    about_mission_p2:"We strive to understand and exceed our clients' expectations, creating memorable experiences that reflect their vision and brand identity.",
    about_vision_title:"Our Vision",
    about_vision_p1:"To be recognized as Cameroon's leading hostessing agency, setting the standard for professionalism and excellence in the events industry. We envision expanding our services across Central Africa.",
    about_vision_p2:"We aspire to create opportunities for young professionals in Cameroon, empowering them with skills that transcend event management.",
    about_values_heading:"Our Core Values",
    about_values_sub:"The principles that guide everything we do",
    val1_title:"Excellence", val1_text:"We never settle for mediocrity. Every detail matters, and we strive for perfection in every aspect of our service delivery.",
    val2_title:"Professionalism", val2_text:"Our team maintains the highest standards of conduct, appearance, and service delivery in every interaction.",
    val3_title:"Passion", val3_text:"We genuinely love what we do. Our passion for creating unforgettable experiences drives our commitment to excellence.",
    val4_title:"Teamwork", val4_text:"We believe in the power of collaboration. Our team works seamlessly together to deliver exceptional results.",
    val5_title:"Innovation", val5_text:"We continuously seek new ways to improve our services and stay ahead of industry trends.",
    val6_title:"Reliability", val6_text:"Clients trust us to deliver on our promises. We are dependable, punctual, and consistent in our service quality.",
    about_team_heading:"Meet Our Leadership",
    about_team_sub:"The visionaries behind Global Elite's success",
    team1_position:"Founder & CEO",
    team1_bio:"With over 8 years of experience in hospitality and event management, Elizabeth founded Global Elite with a vision to revolutionize event staffing in Cameroon.",
    team2_name:"Event Excellence", team2_position:"Our Signature",
    team2_bio:"Every event we host reflects our commitment to perfection. From corporate galas to intimate gatherings, we deliver unparalleled professionalism.",
    team3_name:"Elite Team", team3_position:"Our Strength",
    team3_bio:"Our carefully selected team of professional hostesses represents the best in the industry. Trained to perfection, they embody the Global Elite standard.",
    about_training_title:"Our Training Excellence",
    about_training_p1:"At Global Elite, we believe that exceptional service begins with exceptional training. Our hostesses undergo a rigorous selection process followed by comprehensive training.",
    training_f1:"Advanced Etiquette & Protocol", training_f2:"Customer Service Excellence",
    training_f3:"Event Management Fundamentals", training_f4:"Crisis Management & Problem Solving",
    training_f5:"Cultural Sensitivity & Diversity Training",
    about_training_p2:"Our training program is continuously updated to incorporate the latest industry standards and client expectations.",
    about_community_title:"Community Impact",
    about_community_p1:"Beyond business success, Global Elite is committed to making a positive impact in our community. We believe in empowering young professionals.",
    about_community_p2:"Through our training programs, we provide valuable skills that extend beyond event management.",
    about_community_p3:"We actively participate in community events, support local initiatives, and provide pro-bono services for charitable causes.",
    impact1_label:"Youth Trained", impact2_label:"Community Events", impact3_label:"Charity Partners",
    about_cta_title:"Ready to Experience the Global Elite Difference?",
    about_cta_text:"Discover why leading companies and event planners trust us with their most important occasions.",

    /* SERVICES PAGE */
    svc_hero_title:"Our Premium Services",
    svc_hero_subtitle:"Excellence in Every Event Experience",
    svc_stat1:"Events Served", svc_stat2:"Professional Staff",
    svc_stat3:"Client Satisfaction", svc_stat4:"Service Categories",
    svc_intro_title:"Comprehensive Event Solutions",
    svc_intro_p1:"At Global Elite Hostessing Agency, we offer a comprehensive suite of premium services designed to elevate every aspect of your event.",
    svc_intro_p2:"Each service is tailored to meet your specific needs, combining elegance, professionalism, and attention to detail.",
    svc_intro_cta:"Book Our Services",
    core_svc_heading:"Our Core Services", core_svc_sub:"Premium solutions for extraordinary events",
    cs1_title:"Hostessing & Ushering Services",
    cs1_text:"Professional hostesses and ushers to welcome guests, manage registration, and ensure smooth event flow.",
    cs1_f1:"Guest Welcome & Registration", cs1_f2:"VIP Guest Management",
    cs1_f3:"Information Assistance", cs1_f4:"Crowd Flow Management",
    cs2_title:"Brides Maids Services",
    cs2_text:"Elegant and supportive bridesmaids to assist the bride and ensure the perfect wedding day experience.",
    cs2_f1:"Bride Assistance & Support", cs2_f2:"Wedding Day Coordination",
    cs2_f3:"Guest Management", cs2_f4:"Emergency Support",
    cs3_title:"Event Planning",
    cs3_text:"Comprehensive event planning services from concept to execution, ensuring every detail is perfectly managed.",
    cs3_f1:"Concept Development", cs3_f2:"Vendor Coordination",
    cs3_f3:"Timeline Management", cs3_f4:"On-site Supervision",
    cs4_title:"Surprise Parties",
    cs4_text:"Masterfully planned surprise parties that create unforgettable moments and cherished memories.",
    cs4_f1:"Secret Planning", cs4_f2:"Theme Development",
    cs4_f3:"Guest Coordination", cs4_f4:"Perfect Reveal Execution",
    cs5_title:"Event Staffing Solutions",
    cs5_text:"Professional staffing for all types of events, providing trained personnel for seamless operations.",
    cs5_f1:"Professional Event Staff", cs5_f2:"Specialized Roles",
    cs5_f3:"Flexible Staffing Options", cs5_f4:"Quality Assurance",
    cs6_title:"Additional Services",
    cs6_text:"Comprehensive support including promotional staffing, brand ambassadors, and specialized event support.",
    cs6_f1:"Promotional Staff", cs6_f2:"Brand Ambassadors",
    cs6_f3:"Product Demonstrators", cs6_f4:"Specialized Event Support",
    evt_types_heading:"Events We Specialize In",
    evt_types_sub:"Transforming visions into unforgettable experiences",
    et1_title:"Weddings", et1_text:"Creating magical moments for your special day.",
    et2_title:"Birthday Parties", et2_text:"Memorable celebrations for life's special milestones.",
    et3_title:"Trade Fairs", et3_text:"Professional representation at business exhibitions.",
    et4_title:"Graduation Parties", et4_text:"Celebrating academic achievements with style.",
    et5_title:"Award Ceremonies", et5_text:"Prestigious events honoring excellence and achievement.",
    et6_title:"Corporate Functions", et6_text:"Professional events that reflect your company's excellence.",
    et7_title:"Product Launches", et7_text:"Creating buzz and excitement for new product introductions.",
    et8_title:"And Any Other Event", et8_text:"Your vision, our expertise. We bring excellence to any occasion.",
    process_title:"Our Service Process",
    process_intro:"We follow a meticulous process to ensure every event receives the attention to detail it deserves.",
    step1_title:"Consultation & Planning", step1_text:"We begin with understanding your vision and requirements to create a customized plan.",
    step2_title:"Staff Selection & Training", step2_text:"We carefully select and train our team specifically for your event requirements.",
    step3_title:"Execution & Management", step3_text:"Our team executes the plan with precision, managing every aspect seamlessly.",
    step4_title:"Post-Event Follow-up", step4_text:"We ensure your complete satisfaction and gather feedback for continuous improvement.",
    svc_cta_title:"Ready to Elevate Your Next Event?",
    svc_cta_text:"Experience the Global Elite difference. Let us transform your vision into an unforgettable reality.",
    svc_cta_btn1:"Get a Quote", svc_cta_btn2:"Schedule Consultation",

    /* BLOG PAGE */
    blog_hero_title:"Our Event Success Stories",
    blog_hero_subtitle:"Real Events, Real Results: Celebrating Excellence in Cameroonian Events",
    blog_featured_badge:"Featured Success Story",
    blog_article1_title:"Colonel Dickson's 50th Birthday Celebration: An Elegant Affair in Tiko",
    blog_article1_date:"July 18th and 19th 2025",
    blog_article1_read:"6 min read", blog_article1_views:"1,847 views",
    blog_article1_caption:"Our team creating an unforgettable experience at Colonel Dickson's milestone birthday celebration",
    blog_article1_lead:"When the Dickson family entrusted us with Colonel Dickson's 50th birthday celebration, we knew this milestone event deserved nothing but perfection. The result was an evening of elegance, joy, and seamless execution.",
    blog_stat1:"Guests", blog_stat2:"Professional Staff",
    blog_stat3:"Satisfaction", blog_stat4:"Hours of Celebration",
    blog_section1_title:"The Vision",
    blog_section1_text:"The Dickson family envisioned an intimate yet grand celebration reflecting the Colonel's distinguished career. The event required warm personalized guest welcome, seamless coordination, and maintaining an atmosphere of celebration and elegance.",
    blog_section2_title:"Our Approach",
    blog_section2_text:"We assembled a team of 8 carefully selected hostesses, each trained in premium event service. Our preparation included personalized service training, venue coordination for 200+ guests, and precise timeline management.",
    blog_section3_title:"The Celebration",
    blog_section3_text:"The evening unfolded with perfect harmony. Guests were welcomed with refreshing drinks and escorted to their seats. Our team ensured smooth transitions throughout the entire event.",
    blog_testimonial_text:'"Global Elite transformed my father\'s 50th birthday into a magical evening we\'ll never forget. Their professionalism and attention to detail were exceptional. Everything was flawless!"',
    blog_testimonial_role:"Daughter of the Guest of Honor",
    blog_conclusion:"This beautiful celebration showcased our ability to create intimate, personalized events that honor special milestones. The success led to three additional bookings.",
    blog_cta_book:"Book Your Celebration",
    blog_more_stories:"More Success Stories",
    blog_cat1:"Wedding Excellence", blog_cat2:"Graduation Celebration",
    blog_cat3:"Corporate Function", blog_cat4:"Birthday Celebration",
    blog2_title:"Intimate Beach Wedding: 150-Guest Celebration in Limbe",
    blog2_excerpt:"Our team created a magical beachfront wedding for 150 guests, coordinating everything from ceremony setup to the romantic sunset reception.",
    blog2_h1:"150 Guests", blog2_h2:"6 Staff Members", blog2_h3:"Perfect Day",
    blog2_feedback:'"Our beach wedding was absolutely perfect! Global Elite handled every detail so we could focus on each other."',
    blog2_client:"- The Acha Family",
    blog3_title:"Medical School Graduation: 120-Guest Family Celebration",
    blog3_excerpt:"Celebrating a major academic achievement with family and friends. Our team managed the graduation party with precision.",
    blog3_h1:"Medical Graduate", blog3_h2:"120 Guests", blog3_h3:"4-Hour Event",
    blog3_feedback:'"After years of medical school, this celebration meant everything. Global Elite made it stress-free and magical."',
    blog3_client:"- The Nfor Family",
    blog4_title:"Company Anniversary: 180-Guest Corporate Dinner",
    blog4_excerpt:"Marking 10 years of business success with an elegant corporate dinner. Our professional team created a sophisticated atmosphere.",
    blog4_h1:"10 Years", blog4_h2:"180 Guests", blog4_h3:"Professional Service",
    blog4_feedback:'"The professionalism of Global Elite\'s staff elevated our company anniversary to another level."',
    blog4_client:"- CEO, Local Business",
    blog5_title:"Sweet 16 Birthday: 80-Guest Teen Celebration",
    blog5_excerpt:"Creating the perfect Sweet 16 party with vibrant energy and careful supervision.",
    blog5_h1:"Sweet 16", blog5_h2:"80 Guests", blog5_h3:"Youth Party",
    blog5_feedback:'"Global Elite handled everything perfectly. The kids had an amazing time, and we had complete peace of mind."',
    blog5_client:"- The Johnson Family",
    blog_read_more:"Read Full Story",
    newsletter_title:"Stay Updated With Our Success Stories",
    newsletter_text:"Get notified when we publish new event success stories and professional insights.",
    newsletter_placeholder:"Enter your email address",
    newsletter_btn:"Subscribe", newsletter_note:"No spam, unsubscribe at any time",

    /* CONTACT PAGE */
    contact_hero_title:"Let's Create Your Perfect Event",
    contact_hero_subtitle:"Professional Hostessing Services Across Cameroon",
    contact_stat1:"Events Completed", contact_stat2:"Client Satisfaction",
    contact_stat3:"Professional Staff", contact_stat4:"Hours Response",
    contact_form_title:"Request a Quote",
    contact_form_subtitle:"Fill out the form below and we'll contact you within 24 hours",
    form_name_label:"Full Name *", form_email_label:"Email Address *",
    form_phone_label:"Phone / WhatsApp Number *", form_event_label:"Event Type *",
    form_event_opt0:"Select Event Type", form_event_opt1:"Corporate Event",
    form_event_opt2:"Wedding", form_event_opt3:"Brand Activation",
    form_event_opt4:"Private Party", form_event_opt5:"Promotional Event", form_event_opt6:"Other",
    form_date_label:"Event Date *", form_location_label:"Event Location *",
    form_hostess_label:"Number of Hostesses Needed *",
    form_hostess_opt0:"Select Number", form_hostess_opt5:"Not Sure Yet",
    form_msg_label:"Additional Details / Message",
    form_msg_placeholder:"Tell us more about your event, specific requirements, or any questions...",
    form_submit_btn:"Send Request", form_sending:"Sending...",
    contact_wa_title:"Chat With Us on WhatsApp",
    contact_wa_text:"Get instant responses and quick quotes via WhatsApp",
    contact_wa_btn:"Start WhatsApp Chat",
    contact_info_title:"Contact Information",
    contact_loc_label:"Location", contact_loc_value:"Tiko / Buea, Southwest Region<br>Cameroon",
    contact_email_label:"Email",
    contact_hours_label:"Business Hours",
    contact_hours_value:"Mon - Sat: 8:00 AM - 8:00 PM<br>Sunday: Available on Request",
    contact_follow_title:"Follow Us",
    contact_follow_text:"Stay updated with our latest events and success stories",
    contact_map_title:"Our Location", contact_map_sub:"Based in Tiko, Serving All of Cameroon",
    contact_areas_title:"Areas We Serve", contact_areas_more:"And others in Cameroon",
    contact_cta_title:"Ready to Elevate Your Event?",
    contact_cta_text:"Don't wait - contact us today and let's discuss how we can make your event extraordinary.",
    contact_cta_btn1:"WhatsApp Now", contact_cta_btn2:"Call Us",

    /* GALLERY PAGE */
    gallery_label:"GALLERY", gallery_title:"Our Visual Diary",
    gallery_subtitle:"See the world through our lens: elite events and extraordinary moments",
    gallery_section_title:"Our Events in Pictures",
    gallery_section_sub:"Browse through our finest moments — hover, click and explore",
    gallery_filter_all:"All Events", gallery_filter_corporate:"Corporate",
    gallery_filter_awards:"Awards", gallery_filter_brand:"Brand",
    gallery_filter_hostesses:"Hostesses", gallery_view_more:"Book Us →",
    gallery_grid_title:"Full Gallery",
    gallery_grid_sub:"Every moment tells a story — click any image to enlarge",
    gallery_cta_title:"Want Us At Your Next Event?",
    gallery_cta_text:"Let us create beautiful moments together. Contact us today and let's make your event unforgettable."
},

/* ===== FRENCH ===== */
fr: {
    nav_home:"Accueil", nav_about:"À Propos", nav_services:"Services",
    nav_blog:"Blog", nav_gallery:"Galerie", nav_contact:"Contact",
    hero_title:"BIENVENUE À\nGLOBAL ELITE HOSTESSING AGENCY",
    hero_subtitle:"Besoin d'une Hôtesse ?", hero_cta:"Réserver Maintenant",
    intro1_title:"L'Excellence à Chaque Événement",
    intro1_p1:"Chez Global Elite Hostessing Agency, nous croyons que chaque événement mérite la touche parfaite de professionnalisme et d'élégance. Notre équipe dédiée d'hôtesses et de spécialistes rend vos occasions mémorables et extraordinaires.",
    intro1_p2:"Avec des années d'expérience, nous avons maîtrisé l'art de créer des expériences inoubliables. Notre équipe apporte sophistication et chaleur à chaque mission.",
    intro1_cta:"Explorer Nos Services",
    intro2_title:"Le Professionnalisme Rencontre l'Élégance",
    intro2_p1:"Nos hôtesses sont bien plus que du personnel — elles sont les ambassadrices de votre marque. Chaque membre suit une formation rigoureuse en étiquette et service client.",
    intro2_p2:"De l'accueil chaleureux des invités à la gestion des bureaux d'inscription, nos hôtesses sont le parfait mélange de beauté et de professionnalisme.",
    intro2_cta:"En Savoir Plus",
    intro3_title:"Créer des Impressions Durables",
    intro3_p1:"Votre événement est unique, et notre approche l'est aussi. Nous prenons le temps de comprendre vos besoins et l'atmosphère souhaitée.",
    intro3_p2:"Notre engagement envers l'excellence nous a valu la confiance de nombreux clients au Cameroun. Choisir Global Elite, c'est choisir une équipe qui se soucie de votre succès.",
    intro3_cta:"Nous Contacter",
    svc_icon1:"HÔTESSES D'ÉVÉNEMENTS", svc_icon2:"FILLES PROMO",
    svc_icon3:"PERSONNEL D'ENTREPRISE", svc_icon4:"ÉVÉNEMENTS VIP",
    about_title:"À Propos de Global Elite",
    about_p1:"Basée à Tiko, au Cameroun, Global Elite s'est établie comme prestataire de premier plan de services d'hôtesses professionnelles dans la région du Sud-Ouest.",
    about_p2:"Ce qui a commencé comme une vision est devenu une agence florissante connue pour son excellence et sa fiabilité.",
    about_p3:"Notre engagement envers la communauté va au-delà des affaires. Nous investissons dans la formation de jeunes professionnels.",
    about_cta:"Découvrir Notre Histoire",
    services_main_title:"Nos Services Premium",
    services_main_sub:"Des solutions sur mesure pour chacun de vos besoins événementiels",
    svc1_title:"Planification et Coordination d'Événements",
    svc1_p1:"Transformez votre vision en réalité avec nos services complets de planification d'événements.",
    svc1_p2:"Que vous planifiiez un rassemblement intime ou une grande célébration, nous apportons créativité et organisation.",
    svc2_title:"Fonctions d'Entreprise et Conférences",
    svc2_p1:"Élevez votre image d'entreprise avec nos services spécialisés. Nos hôtesses gèrent les bureaux d'inscription et accueillent les délégués.",
    svc2_p2:"Des assemblées générales aux conférences exécutives, nous veillons à ce que tout se déroule parfaitement.",
    svc3_title:"Cérémonies de Remise de Prix et Galas",
    svc3_p1:"Faites de votre cérémonie une nuit inoubliable avec nos services élégants d'accueil et de gestion du tapis rouge.",
    svc3_p2:"Nos hôtesses maîtrisent le protocole événementiel formel et les nuances des rassemblements de haut niveau.",
    svc4_title:"Ouvertures de Marques et Lancements de Produits",
    svc4_p1:"Lancez votre marque avec impact grâce à nos ambassadrices et spécialistes de l'engagement client.",
    svc4_p2:"Nous travaillons étroitement avec votre équipe marketing pour créer des interactions qui fidélisent les participants.",
    learn_more:"En Savoir Plus",
    why_title:"Pourquoi Choisir Global Elite ?",
    why_p1:"Dans un marché encombré, Global Elite se distingue par son engagement indéfectible envers l'excellence et sa passion pour les expériences mémorables.",
    why_p2:"Notre avantage compétitif réside dans nos collaborateurs. Chaque membre est soigneusement sélectionné et continuellement évalué.",
    why_cta:"Travailler Avec Nous",
    testimonial_text:"\"Travailler avec Global Elite a été un vrai plaisir ! Le professionnalisme et la chaleur de leur équipe ont rendu notre gala d'entreprise un grand succès. Je les recommande vivement !\"",
    testimonial_author:"— Client Anonyme d'Entreprise",
    testimonial_event:"Gala d'Entreprise VIP, Douala",
    final_cta_title:"Prêt à Élever Votre Prochain Événement ?",
    final_cta_text:"Créons quelque chose d'extraordinaire ensemble. Contactez-nous aujourd'hui.",
    final_cta_btn1:"Nous Contacter", final_cta_btn2:"Voir Tous les Services",
    footer_agency_name:"Global Elite Hostessing Agency",
    footer_tagline_text:"Votre partenaire de premier choix pour l'hôtesserie professionnelle au Cameroun.",
    footer_quick_links:"Liens Rapides", footer_our_services:"Nos Services", footer_contact_us:"Nous Contacter",
    footer_address:"Tiko, Région du Sud-Ouest<br>Cameroun",
    footer_svc1:"Planification d'Événements", footer_svc2:"Fonctions d'Entreprise",
    footer_svc3:"Cérémonies de Remise de Prix", footer_svc4:"Ouvertures de Marques",
    footer_svc5:"Services d'Hôtesserie", footer_svc_more:"Et Plus...",
    footer_copyright:"© 2025 Global Elite Hostessing Agency. Tous droits réservés.",
    footer_motto:"Excellence • Élégance • Professionnalisme",
    about_hero_title:"Notre Histoire",
    about_hero_subtitle:"L'Excellence à Chaque Événement Depuis Notre Création",
    about_stat1:"Événements Organisés", about_stat2:"Hôtesses Professionnelles",
    about_stat3:"Satisfaction Client", about_stat4:"Années d'Excellence",
    about_story_title:"Nos Humbles Débuts",
    about_story_p1:"Global Elite est née d'une vision simple : élever les standards du personnel événementiel au Cameroun. Fondée en 2019 par Mlle Elizabeth Efuet.",
    about_story_p2:"Ce qui a commencé comme une petite équipe est devenu l'agence d'hôtesserie de premier plan au Cameroun.",
    about_story_p3:"Grâce à notre dévouement et notre engagement envers la qualité, nous avons étendu notre portée à Douala, Limbé, Buea et au-delà.",
    about_mission_title:"Notre Mission",
    about_mission_p1:"Fournir des services d'hôtesserie professionnels et exceptionnels qui élèvent chaque expérience événementielle.",
    about_mission_p2:"Nous nous efforçons de comprendre et dépasser les attentes de nos clients, créant des expériences mémorables.",
    about_vision_title:"Notre Vision",
    about_vision_p1:"Être reconnue comme l'agence d'hôtesserie leader au Cameroun, établissant la norme d'excellence dans l'industrie événementielle.",
    about_vision_p2:"Nous aspirons à créer des opportunités pour les jeunes professionnels camerounais.",
    about_values_heading:"Nos Valeurs Fondamentales",
    about_values_sub:"Les principes qui guident tout ce que nous faisons",
    val1_title:"Excellence", val1_text:"Nous ne nous contentons jamais de la médiocrité. Chaque détail compte.",
    val2_title:"Professionnalisme", val2_text:"Notre équipe maintient les plus hauts standards de conduite et de service.",
    val3_title:"Passion", val3_text:"Nous aimons vraiment ce que nous faisons. Notre passion drive notre engagement.",
    val4_title:"Travail d'Équipe", val4_text:"Nous croyons en la puissance de la collaboration pour des résultats exceptionnels.",
    val5_title:"Innovation", val5_text:"Nous cherchons continuellement de nouvelles façons d'améliorer nos services.",
    val6_title:"Fiabilité", val6_text:"Les clients nous font confiance. Nous sommes fiables, ponctuels et constants.",
    about_team_heading:"Rencontrez Notre Direction",
    about_team_sub:"Les visionnaires derrière le succès de Global Elite",
    team1_position:"Fondatrice et PDG",
    team1_bio:"Avec plus de 8 ans d'expérience dans l'hôtellerie, Elizabeth a fondé Global Elite pour révolutionner le personnel événementiel au Cameroun.",
    team2_name:"Excellence Événementielle", team2_position:"Notre Signature",
    team2_bio:"Chaque événement reflète notre engagement envers la perfection. Nous offrons un professionnalisme et une élégance inégalés.",
    team3_name:"Équipe d'Élite", team3_position:"Notre Force",
    team3_bio:"Notre équipe soigneusement sélectionnée représente le meilleur de l'industrie. Formées à la perfection.",
    about_training_title:"Notre Excellence en Formation",
    about_training_p1:"Chez Global Elite, le service exceptionnel commence par une formation exceptionnelle. Nos hôtesses suivent un processus de sélection rigoureux.",
    training_f1:"Étiquette et Protocole Avancés", training_f2:"Excellence du Service Client",
    training_f3:"Fondamentaux de Gestion d'Événements", training_f4:"Gestion de Crise et Résolution de Problèmes",
    training_f5:"Sensibilité Culturelle et Formation à la Diversité",
    about_training_p2:"Notre programme de formation est continuellement mis à jour pour intégrer les dernières normes de l'industrie.",
    about_community_title:"Impact Communautaire",
    about_community_p1:"Au-delà du succès commercial, Global Elite s'engage à avoir un impact positif dans notre communauté.",
    about_community_p2:"Nos programmes de formation fournissent des compétences précieuses au-delà de la gestion d'événements.",
    about_community_p3:"Nous participons activement aux événements communautaires et fournissons des services pro-bono pour des causes caritatives.",
    impact1_label:"Jeunes Formés", impact2_label:"Événements Communautaires", impact3_label:"Partenaires Caritatifs",
    about_cta_title:"Prêt à Vivre la Différence Global Elite ?",
    about_cta_text:"Découvrez pourquoi les grandes entreprises nous font confiance pour leurs occasions les plus importantes.",
    svc_hero_title:"Nos Services Premium",
    svc_hero_subtitle:"L'Excellence dans Chaque Expérience Événementielle",
    svc_stat1:"Événements Servis", svc_stat2:"Personnel Professionnel",
    svc_stat3:"Satisfaction Client", svc_stat4:"Catégories de Services",
    svc_intro_title:"Solutions Événementielles Complètes",
    svc_intro_p1:"Chez Global Elite, nous offrons une suite complète de services premium pour élever chaque aspect de votre événement.",
    svc_intro_p2:"Chaque service est adapté à vos besoins spécifiques, combinant élégance, professionnalisme et attention aux détails.",
    svc_intro_cta:"Réserver Nos Services",
    core_svc_heading:"Nos Services Principaux", core_svc_sub:"Solutions premium pour des événements extraordinaires",
    cs1_title:"Services d'Hôtesserie et d'Accueil",
    cs1_text:"Hôtesses et accueillants professionnels pour accueillir les invités et assurer un flux d'événement fluide.",
    cs1_f1:"Accueil et Inscription des Invités", cs1_f2:"Gestion des Invités VIP",
    cs1_f3:"Assistance Informationnelle", cs1_f4:"Gestion du Flux de Foule",
    cs2_title:"Services de Demoiselles d'Honneur",
    cs2_text:"Demoiselles d'honneur élégantes pour assister la mariée et assurer une expérience parfaite.",
    cs2_f1:"Assistance et Soutien à la Mariée", cs2_f2:"Coordination du Jour du Mariage",
    cs2_f3:"Gestion des Invités", cs2_f4:"Soutien d'Urgence",
    cs3_title:"Planification d'Événements",
    cs3_text:"Services complets de planification du concept à l'exécution.",
    cs3_f1:"Développement de Concept", cs3_f2:"Coordination des Fournisseurs",
    cs3_f3:"Gestion du Calendrier", cs3_f4:"Supervision sur Site",
    cs4_title:"Fêtes Surprises",
    cs4_text:"Fêtes surprises magistralement planifiées créant des moments inoubliables.",
    cs4_f1:"Planification Secrète", cs4_f2:"Développement de Thème",
    cs4_f3:"Coordination des Invités", cs4_f4:"Exécution de la Révélation Parfaite",
    cs5_title:"Solutions de Personnel Événementiel",
    cs5_text:"Personnel professionnel pour tous types d'événements.",
    cs5_f1:"Personnel Événementiel Professionnel", cs5_f2:"Rôles Spécialisés",
    cs5_f3:"Options de Personnel Flexibles", cs5_f4:"Assurance Qualité",
    cs6_title:"Services Supplémentaires",
    cs6_text:"Services de soutien complets incluant personnel promotionnel et ambassadeurs de marque.",
    cs6_f1:"Personnel Promotionnel", cs6_f2:"Ambassadeurs de Marque",
    cs6_f3:"Démonstrateurs de Produits", cs6_f4:"Soutien Événementiel Spécialisé",
    evt_types_heading:"Événements dans Lesquels Nous Sommes Spécialisés",
    evt_types_sub:"Transformer les visions en expériences inoubliables",
    et1_title:"Mariages", et1_text:"Créer des moments magiques pour votre jour spécial.",
    et2_title:"Fêtes d'Anniversaire", et2_text:"Célébrations mémorables pour les étapes importantes de la vie.",
    et3_title:"Foires Commerciales", et3_text:"Représentation professionnelle aux expositions commerciales.",
    et4_title:"Fêtes de Remise de Diplômes", et4_text:"Célébrer les réussites académiques avec style.",
    et5_title:"Cérémonies de Remise de Prix", et5_text:"Événements prestigieux honorant l'excellence.",
    et6_title:"Fonctions d'Entreprise", et6_text:"Événements professionnels reflétant l'excellence de votre entreprise.",
    et7_title:"Lancements de Produits", et7_text:"Créer du buzz pour les nouvelles introductions de produits.",
    et8_title:"Et Tout Autre Événement", et8_text:"Votre vision, notre expertise. Nous apportons l'excellence à toute occasion.",
    process_title:"Notre Processus de Service",
    process_intro:"Nous suivons un processus méticuleux pour que chaque événement reçoive l'attention qu'il mérite.",
    step1_title:"Consultation et Planification", step1_text:"Nous commençons par comprendre votre vision et créer un plan personnalisé.",
    step2_title:"Sélection et Formation du Personnel", step2_text:"Nous sélectionnons et formons notre équipe spécifiquement pour votre événement.",
    step3_title:"Exécution et Gestion", step3_text:"Notre équipe exécute le plan avec précision, gérant chaque aspect sans faille.",
    step4_title:"Suivi Post-Événement", step4_text:"Nous assurons votre entière satisfaction et recueillons vos retours.",
    svc_cta_title:"Prêt à Élever Votre Prochain Événement ?",
    svc_cta_text:"Vivez la différence Global Elite. Laissez-nous transformer votre vision en réalité inoubliable.",
    svc_cta_btn1:"Obtenir un Devis", svc_cta_btn2:"Planifier une Consultation",
    blog_hero_title:"Nos Histoires de Succès Événementiels",
    blog_hero_subtitle:"Vrais Événements, Vrais Résultats : Célébrer l'Excellence au Cameroun",
    blog_featured_badge:"Histoire de Succès en Vedette",
    blog_article1_title:"La Célébration du 50ème Anniversaire du Colonel Dickson : Une Soirée Élégante à Tiko",
    blog_article1_date:"18 et 19 Juillet 2025",
    blog_article1_read:"6 min de lecture", blog_article1_views:"1 847 vues",
    blog_article1_caption:"Notre équipe créant une expérience inoubliable lors de la célébration du Colonel Dickson",
    blog_article1_lead:"Lorsque la famille Dickson nous a confié la célébration du 50ème anniversaire du Colonel, nous savions que cet événement méritait la perfection.",
    blog_stat1:"Invités", blog_stat2:"Personnel Professionnel",
    blog_stat3:"Satisfaction", blog_stat4:"Heures de Célébration",
    blog_section1_title:"La Vision",
    blog_section1_text:"La famille Dickson envisageait une célébration intime mais grandiose, reflétant la carrière distinguée du Colonel.",
    blog_section2_title:"Notre Approche",
    blog_section2_text:"Nous avons assemblé une équipe de 8 hôtesses soigneusement sélectionnées, chacune formée au service premium.",
    blog_section3_title:"La Célébration",
    blog_section3_text:"La soirée s'est déroulée en parfaite harmonie. Les invités ont été accueillis avec des boissons fraîches et escortés à leurs places.",
    blog_testimonial_text:"\"Global Elite a transformé le 50ème anniversaire de mon père en une soirée magique que nous n'oublierons jamais. Tout était parfait !\"",
    blog_testimonial_role:"Fille de l'Invité d'Honneur",
    blog_conclusion:"Cette belle célébration a montré notre capacité à créer des événements personnalisés qui honorent les étapes importantes.",
    blog_cta_book:"Réservez Votre Célébration",
    blog_more_stories:"Plus d'Histoires de Succès",
    blog_cat1:"Excellence Mariage", blog_cat2:"Célébration de Remise de Diplômes",
    blog_cat3:"Fonction d'Entreprise", blog_cat4:"Célébration d'Anniversaire",
    blog2_title:"Mariage de Plage Intime : Célébration de 150 Invités à Limbé",
    blog2_excerpt:"Notre équipe a créé un mariage magique en bord de mer pour 150 invités.",
    blog2_h1:"150 Invités", blog2_h2:"6 Membres du Personnel", blog2_h3:"Jour Parfait",
    blog2_feedback:"\"Notre mariage de plage était absolument parfait ! Global Elite a géré chaque détail.\"",
    blog2_client:"- La Famille Acha",
    blog3_title:"Remise de Diplôme en Médecine : Célébration Familiale de 120 Invités",
    blog3_excerpt:"Célébrer un accomplissement académique majeur avec famille et amis.",
    blog3_h1:"Diplômé en Médecine", blog3_h2:"120 Invités", blog3_h3:"Événement de 4 Heures",
    blog3_feedback:"\"Après des années d'école de médecine, cette célébration signifiait tout. Global Elite l'a rendu magique.\"",
    blog3_client:"- La Famille Nfor",
    blog4_title:"Anniversaire d'Entreprise : Dîner d'Entreprise de 180 Invités",
    blog4_excerpt:"Marquer 10 ans de succès commercial avec un dîner d'entreprise élégant.",
    blog4_h1:"10 Ans", blog4_h2:"180 Invités", blog4_h3:"Service Professionnel",
    blog4_feedback:"\"Le professionnalisme du personnel de Global Elite a élevé notre anniversaire d'entreprise à un autre niveau.\"",
    blog4_client:"- PDG, Entreprise Locale",
    blog5_title:"Anniversaire Sweet 16 : Célébration de 80 Adolescents",
    blog5_excerpt:"Créer la fête Sweet 16 parfaite avec énergie et supervision attentive.",
    blog5_h1:"Sweet 16", blog5_h2:"80 Invités", blog5_h3:"Fête de Jeunesse",
    blog5_feedback:"\"Global Elite a tout géré parfaitement. Les enfants ont passé un moment incroyable.\"",
    blog5_client:"- La Famille Johnson",
    blog_read_more:"Lire l'Histoire Complète",
    newsletter_title:"Restez Informé de Nos Histoires de Succès",
    newsletter_text:"Soyez notifié lorsque nous publions de nouvelles histoires de succès événementiels.",
    newsletter_placeholder:"Entrez votre adresse e-mail",
    newsletter_btn:"S'abonner", newsletter_note:"Pas de spam, désabonnez-vous à tout moment",
    contact_hero_title:"Créons Votre Événement Parfait",
    contact_hero_subtitle:"Services d'Hôtesserie Professionnels à Travers le Cameroun",
    contact_stat1:"Événements Réalisés", contact_stat2:"Satisfaction Client",
    contact_stat3:"Personnel Professionnel", contact_stat4:"Heures de Réponse",
    contact_form_title:"Demande de Devis",
    contact_form_subtitle:"Remplissez le formulaire ci-dessous et nous vous contacterons dans les 24 heures",
    form_name_label:"Nom Complet *", form_email_label:"Adresse E-mail *",
    form_phone_label:"Téléphone / WhatsApp *", form_event_label:"Type d'Événement *",
    form_event_opt0:"Sélectionner le Type d'Événement", form_event_opt1:"Événement d'Entreprise",
    form_event_opt2:"Mariage", form_event_opt3:"Activation de Marque",
    form_event_opt4:"Fête Privée", form_event_opt5:"Événement Promotionnel", form_event_opt6:"Autre",
    form_date_label:"Date de l'Événement *", form_location_label:"Lieu de l'Événement *",
    form_hostess_label:"Nombre d'Hôtesses Nécessaires *",
    form_hostess_opt0:"Sélectionner le Nombre", form_hostess_opt5:"Pas Encore Sûr",
    form_msg_label:"Détails Supplémentaires / Message",
    form_msg_placeholder:"Parlez-nous de votre événement, exigences spécifiques ou questions...",
    form_submit_btn:"Envoyer la Demande", form_sending:"Envoi en cours...",
    contact_wa_title:"Chattez Avec Nous sur WhatsApp",
    contact_wa_text:"Obtenez des réponses instantanées et des devis rapides via WhatsApp",
    contact_wa_btn:"Démarrer le Chat WhatsApp",
    contact_info_title:"Informations de Contact",
    contact_loc_label:"Emplacement", contact_loc_value:"Tiko / Buea, Région du Sud-Ouest<br>Cameroun",
    contact_email_label:"E-mail",
    contact_hours_label:"Heures d'Ouverture",
    contact_hours_value:"Lun - Sam : 8h00 - 20h00<br>Dimanche : Disponible sur Demande",
    contact_follow_title:"Suivez-Nous",
    contact_follow_text:"Restez informé de nos derniers événements et histoires de succès",
    contact_map_title:"Notre Emplacement", contact_map_sub:"Basé à Tiko, Servant Tout le Cameroun",
    contact_areas_title:"Zones que Nous Desservons", contact_areas_more:"Et d'autres au Cameroun",
    contact_cta_title:"Prêt à Élever Votre Événement ?",
    contact_cta_text:"N'attendez pas - contactez-nous aujourd'hui et discutons de la façon dont nous pouvons rendre votre événement extraordinaire.",
    contact_cta_btn1:"WhatsApp Maintenant", contact_cta_btn2:"Nous Appeler",
    gallery_label:"GALERIE", gallery_title:"Notre Journal Visuel",
    gallery_subtitle:"Découvrez le monde à travers notre objectif : événements d'élite et moments extraordinaires",
    gallery_section_title:"Nos Événements en Images",
    gallery_section_sub:"Parcourez nos plus beaux moments — survolez, cliquez et explorez",
    gallery_filter_all:"Tous les Événements", gallery_filter_corporate:"Entreprise",
    gallery_filter_awards:"Remises de Prix", gallery_filter_brand:"Marque",
    gallery_filter_hostesses:"Hôtesses", gallery_view_more:"Nous Réserver →",
    gallery_grid_title:"Galerie Complète",
    gallery_grid_sub:"Chaque moment raconte une histoire — cliquez sur une image pour l'agrandir",
    gallery_cta_title:"Voulez-vous Nous à Votre Prochain Événement ?",
    gallery_cta_text:"Créons de beaux moments ensemble. Contactez-nous aujourd'hui."
},

/* ===== SPANISH ===== */
es: {
    nav_home:"Inicio", nav_about:"Nosotros", nav_services:"Servicios",
    nav_blog:"Blog", nav_gallery:"Galería", nav_contact:"Contacto",
    hero_title:"BIENVENIDOS A\nGLOBAL ELITE HOSTESSING AGENCY",
    hero_subtitle:"¿Necesitas una Anfitriona?", hero_cta:"Reservar Ahora",
    intro1_title:"Excelencia en Cada Evento",
    intro1_p1:"En Global Elite Hostessing Agency, creemos que cada evento merece el toque perfecto de profesionalismo y elegancia. Nuestro equipo dedicado de anfitrionas hace que sus ocasiones sean memorables y extraordinarias.",
    intro1_p2:"Con años de experiencia, hemos dominado el arte de crear experiencias inolvidables. Nuestro equipo aporta sofisticación y calidez a cada misión.",
    intro1_cta:"Explorar Nuestros Servicios",
    intro2_title:"El Profesionalismo se Encuentra con la Elegancia",
    intro2_p1:"Nuestras anfitrionas son más que personal de eventos — son embajadoras de su marca. Cada miembro recibe formación rigurosa en etiqueta y servicio al cliente.",
    intro2_p2:"Desde dar la bienvenida a los invitados hasta gestionar mostradores de registro, nuestras anfitrionas son la perfecta combinación de belleza y profesionalismo.",
    intro2_cta:"Conocer Más",
    intro3_title:"Creando Impresiones Duraderas",
    intro3_p1:"Su evento es único, y nuestro enfoque también. Nos tomamos el tiempo de entender sus necesidades y la atmósfera deseada.",
    intro3_p2:"Nuestro compromiso con la excelencia nos ha ganado la confianza de numerosos clientes en Camerún.",
    intro3_cta:"Ponerse en Contacto",
    svc_icon1:"ANFITRIONAS DE EVENTOS", svc_icon2:"CHICAS PROMO",
    svc_icon3:"PERSONAL CORPORATIVO", svc_icon4:"EVENTOS VIP",
    about_title:"Sobre Global Elite",
    about_p1:"Con sede en Tiko, Camerún, Global Elite se ha establecido como proveedor líder de servicios de anfitrionaje profesional en la región Suroeste.",
    about_p2:"Lo que comenzó como una visión se ha convertido en una agencia próspera conocida por su excelencia y confiabilidad.",
    about_p3:"Nuestro compromiso con la comunidad va más allá de los negocios. Invertimos en la formación de jóvenes profesionales.",
    about_cta:"Descubrir Nuestra Historia",
    services_main_title:"Nuestros Servicios Premium",
    services_main_sub:"Soluciones personalizadas para cada necesidad de su evento",
    svc1_title:"Planificación y Coordinación de Eventos",
    svc1_p1:"Transforme su visión en realidad con nuestros servicios integrales de planificación de eventos.",
    svc1_p2:"Ya sea que planifique una reunión íntima o una celebración a gran escala, aportamos creatividad y organización.",
    svc2_title:"Funciones Corporativas y Conferencias",
    svc2_p1:"Eleve su imagen corporativa con nuestros servicios especializados. Nuestras anfitrionas gestionan mostradores de registro y reciben delegados.",
    svc2_p2:"Desde asambleas generales hasta conferencias ejecutivas, nos aseguramos de que todo funcione perfectamente.",
    svc3_title:"Ceremonias de Premios y Galas",
    svc3_p1:"Haga de su ceremonia una noche memorable con nuestros elegantes servicios de recepción y gestión de alfombra roja.",
    svc3_p2:"Nuestras anfitrionas están capacitadas en protocolo formal y comprenden los matices de reuniones de alto perfil.",
    svc4_title:"Inauguraciones de Marca y Lanzamientos de Productos",
    svc4_p1:"Lance su marca con impacto con nuestras embajadoras y especialistas en compromiso de clientes.",
    svc4_p2:"Trabajamos estrechamente con su equipo de marketing para crear interacciones positivas.",
    learn_more:"Saber Más",
    why_title:"¿Por Qué Elegir Global Elite?",
    why_p1:"En un mercado saturado, Global Elite se destaca por su compromiso con la excelencia y su pasión genuina por crear experiencias memorables.",
    why_p2:"Nuestra ventaja competitiva radica en nuestra gente. Cada miembro es cuidadosamente seleccionado y continuamente evaluado.",
    why_cta:"Trabajar Con Nosotros",
    testimonial_text:"\"¡Trabajar con Global Elite fue un placer absoluto! El profesionalismo y la calidez de su equipo hicieron de nuestra gala corporativa un gran éxito. ¡Los recomiendo ampliamente!\"",
    testimonial_author:"— Cliente Corporativo Anónimo",
    testimonial_event:"Gala Corporativa VIP, Douala",
    final_cta_title:"¿Listo para Elevar su Próximo Evento?",
    final_cta_text:"Creemos algo extraordinario juntos. Contáctenos hoy.",
    final_cta_btn1:"Ponerse en Contacto", final_cta_btn2:"Ver Todos los Servicios",
    footer_agency_name:"Global Elite Hostessing Agency",
    footer_tagline_text:"Su socio principal para servicios de anfitrionaje profesional en Camerún.",
    footer_quick_links:"Enlaces Rápidos", footer_our_services:"Nuestros Servicios", footer_contact_us:"Contáctenos",
    footer_address:"Tiko, Región Suroeste<br>Camerún",
    footer_svc1:"Planificación de Eventos", footer_svc2:"Funciones Corporativas",
    footer_svc3:"Ceremonias de Premios", footer_svc4:"Inauguraciones de Marca",
    footer_svc5:"Servicios de Anfitrionaje", footer_svc_more:"Y Más...",
    footer_copyright:"© 2025 Global Elite Hostessing Agency. Todos los derechos reservados.",
    footer_motto:"Excelencia • Elegancia • Profesionalismo",
    about_hero_title:"Nuestra Historia",
    about_hero_subtitle:"Excelencia en Cada Evento Desde Nuestra Fundación",
    about_stat1:"Eventos Organizados", about_stat2:"Anfitrionas Profesionales",
    about_stat3:"Satisfacción del Cliente", about_stat4:"Años de Excelencia",
    about_story_title:"Nuestros Humildes Comienzos",
    about_story_p1:"Global Elite nació de una visión simple: elevar los estándares del personal de eventos en Camerún. Fundada en 2019 por la Srta. Elizabeth Efuet.",
    about_story_p2:"Lo que comenzó como un pequeño equipo se ha convertido en la agencia de anfitrionaje líder en Camerún.",
    about_story_p3:"A través de la dedicación y el compromiso con la calidad, expandimos nuestro alcance a Douala, Limbe, Buea y más allá.",
    about_mission_title:"Nuestra Misión",
    about_mission_p1:"Proporcionar servicios de anfitrionaje excepcionales que eleven cada experiencia de evento.",
    about_mission_p2:"Nos esforzamos por superar las expectativas de nuestros clientes, creando experiencias memorables.",
    about_vision_title:"Nuestra Visión",
    about_vision_p1:"Ser reconocida como la agencia de anfitrionaje líder en Camerún, estableciendo el estándar de excelencia.",
    about_vision_p2:"Aspiramos a crear oportunidades para jóvenes profesionales en Camerún.",
    about_values_heading:"Nuestros Valores Fundamentales",
    about_values_sub:"Los principios que guían todo lo que hacemos",
    val1_title:"Excelencia", val1_text:"Nunca nos conformamos con la mediocridad. Cada detalle importa.",
    val2_title:"Profesionalismo", val2_text:"Nuestro equipo mantiene los más altos estándares en cada interacción.",
    val3_title:"Pasión", val3_text:"Amamos genuinamente lo que hacemos. Nuestra pasión impulsa nuestro compromiso.",
    val4_title:"Trabajo en Equipo", val4_text:"Creemos en el poder de la colaboración para lograr resultados excepcionales.",
    val5_title:"Innovación", val5_text:"Buscamos continuamente nuevas formas de mejorar nuestros servicios.",
    val6_title:"Confiabilidad", val6_text:"Los clientes confían en nosotros. Somos confiables, puntuales y consistentes.",
    about_team_heading:"Conozca Nuestro Liderazgo",
    about_team_sub:"Los visionarios detrás del éxito de Global Elite",
    team1_position:"Fundadora y CEO",
    team1_bio:"Con más de 8 años de experiencia en hospitalidad, Elizabeth fundó Global Elite para revolucionar el personal de eventos en Camerún.",
    team2_name:"Excelencia en Eventos", team2_position:"Nuestra Firma",
    team2_bio:"Cada evento refleja nuestro compromiso con la perfección. Ofrecemos profesionalismo y elegancia sin igual.",
    team3_name:"Equipo de Élite", team3_position:"Nuestra Fortaleza",
    team3_bio:"Nuestro equipo cuidadosamente seleccionado representa lo mejor de la industria.",
    about_training_title:"Nuestra Excelencia en Formación",
    about_training_p1:"En Global Elite, el servicio excepcional comienza con una formación excepcional.",
    training_f1:"Etiqueta y Protocolo Avanzados", training_f2:"Excelencia en Servicio al Cliente",
    training_f3:"Fundamentos de Gestión de Eventos", training_f4:"Gestión de Crisis y Resolución de Problemas",
    training_f5:"Sensibilidad Cultural y Formación en Diversidad",
    about_training_p2:"Nuestro programa de formación se actualiza continuamente para incorporar los últimos estándares de la industria.",
    about_community_title:"Impacto Comunitario",
    about_community_p1:"Más allá del éxito empresarial, Global Elite se compromete a tener un impacto positivo en nuestra comunidad.",
    about_community_p2:"A través de nuestros programas de formación, proporcionamos habilidades valiosas más allá de la gestión de eventos.",
    about_community_p3:"Participamos activamente en eventos comunitarios y proporcionamos servicios pro bono para causas benéficas.",
    impact1_label:"Jóvenes Formados", impact2_label:"Eventos Comunitarios", impact3_label:"Socios Benéficos",
    about_cta_title:"¿Listo para Experimentar la Diferencia Global Elite?",
    about_cta_text:"Descubra por qué las principales empresas confían en nosotros para sus ocasiones más importantes.",
    svc_hero_title:"Nuestros Servicios Premium",
    svc_hero_subtitle:"Excelencia en Cada Experiencia de Evento",
    svc_stat1:"Eventos Servidos", svc_stat2:"Personal Profesional",
    svc_stat3:"Satisfacción del Cliente", svc_stat4:"Categorías de Servicios",
    svc_intro_title:"Soluciones Integrales para Eventos",
    svc_intro_p1:"En Global Elite, ofrecemos una suite completa de servicios premium para elevar cada aspecto de su evento.",
    svc_intro_p2:"Cada servicio está personalizado para sus necesidades específicas, combinando elegancia y profesionalismo.",
    svc_intro_cta:"Reservar Nuestros Servicios",
    core_svc_heading:"Nuestros Servicios Principales", core_svc_sub:"Soluciones premium para eventos extraordinarios",
    cs1_title:"Servicios de Anfitrionaje y Recepción",
    cs1_text:"Anfitrionas y recepcionistas profesionales para dar la bienvenida a los invitados.",
    cs1_f1:"Bienvenida e Inscripción de Invitados", cs1_f2:"Gestión de Invitados VIP",
    cs1_f3:"Asistencia Informativa", cs1_f4:"Gestión del Flujo de Público",
    cs2_title:"Servicios de Damas de Honor",
    cs2_text:"Damas de honor elegantes para asistir a la novia y asegurar la experiencia perfecta.",
    cs2_f1:"Asistencia y Apoyo a la Novia", cs2_f2:"Coordinación del Día de la Boda",
    cs2_f3:"Gestión de Invitados", cs2_f4:"Apoyo de Emergencia",
    cs3_title:"Planificación de Eventos",
    cs3_text:"Servicios integrales de planificación desde el concepto hasta la ejecución.",
    cs3_f1:"Desarrollo de Concepto", cs3_f2:"Coordinación de Proveedores",
    cs3_f3:"Gestión de Cronograma", cs3_f4:"Supervisión en Sitio",
    cs4_title:"Fiestas Sorpresa",
    cs4_text:"Fiestas sorpresa magistralmente planificadas que crean momentos inolvidables.",
    cs4_f1:"Planificación Secreta", cs4_f2:"Desarrollo de Tema",
    cs4_f3:"Coordinación de Invitados", cs4_f4:"Ejecución Perfecta de la Revelación",
    cs5_title:"Soluciones de Personal para Eventos",
    cs5_text:"Personal profesional para todo tipo de eventos.",
    cs5_f1:"Personal Profesional para Eventos", cs5_f2:"Roles Especializados",
    cs5_f3:"Opciones de Personal Flexibles", cs5_f4:"Garantía de Calidad",
    cs6_title:"Servicios Adicionales",
    cs6_text:"Soporte integral incluyendo personal promocional y embajadores de marca.",
    cs6_f1:"Personal Promocional", cs6_f2:"Embajadores de Marca",
    cs6_f3:"Demostradores de Productos", cs6_f4:"Soporte Especializado para Eventos",
    evt_types_heading:"Eventos en los que Nos Especializamos",
    evt_types_sub:"Transformando visiones en experiencias inolvidables",
    et1_title:"Bodas", et1_text:"Creando momentos mágicos para su día especial.",
    et2_title:"Fiestas de Cumpleaños", et2_text:"Celebraciones memorables para los hitos de la vida.",
    et3_title:"Ferias Comerciales", et3_text:"Representación profesional en exposiciones comerciales.",
    et4_title:"Fiestas de Graduación", et4_text:"Celebrando logros académicos con estilo.",
    et5_title:"Ceremonias de Premios", et5_text:"Eventos prestigiosos que honran la excelencia.",
    et6_title:"Funciones Corporativas", et6_text:"Eventos profesionales que reflejan la excelencia de su empresa.",
    et7_title:"Lanzamientos de Productos", et7_text:"Creando entusiasmo para nuevas introducciones de productos.",
    et8_title:"Y Cualquier Otro Evento", et8_text:"Su visión, nuestra experiencia. Aportamos excelencia a cualquier ocasión.",
    process_title:"Nuestro Proceso de Servicio",
    process_intro:"Seguimos un proceso meticuloso para que cada evento reciba la atención que merece.",
    step1_title:"Consulta y Planificación", step1_text:"Comenzamos comprendiendo su visión para crear un plan personalizado.",
    step2_title:"Selección y Formación del Personal", step2_text:"Seleccionamos y formamos a nuestro equipo específicamente para su evento.",
    step3_title:"Ejecución y Gestión", step3_text:"Nuestro equipo ejecuta el plan con precisión, gestionando cada aspecto sin problemas.",
    step4_title:"Seguimiento Post-Evento", step4_text:"Aseguramos su completa satisfacción y recopilamos comentarios.",
    svc_cta_title:"¿Listo para Elevar su Próximo Evento?",
    svc_cta_text:"Experimente la diferencia Global Elite. Permítanos transformar su visión en una realidad inolvidable.",
    svc_cta_btn1:"Obtener un Presupuesto", svc_cta_btn2:"Programar Consulta",
    blog_hero_title:"Nuestras Historias de Éxito en Eventos",
    blog_hero_subtitle:"Eventos Reales, Resultados Reales: Celebrando la Excelencia en Camerún",
    blog_featured_badge:"Historia de Éxito Destacada",
    blog_article1_title:"Celebración del 50 Aniversario del Coronel Dickson: Un Elegante Evento en Tiko",
    blog_article1_date:"18 y 19 de Julio de 2025",
    blog_article1_read:"6 min de lectura", blog_article1_views:"1.847 vistas",
    blog_article1_caption:"Nuestro equipo creando una experiencia inolvidable en el hito del Coronel Dickson",
    blog_article1_lead:"Cuando la familia Dickson nos confió la celebración del 50 aniversario del Coronel, supimos que merecía la perfección.",
    blog_stat1:"Invitados", blog_stat2:"Personal Profesional",
    blog_stat3:"Satisfacción", blog_stat4:"Horas de Celebración",
    blog_section1_title:"La Visión",
    blog_section1_text:"La familia Dickson imaginó una celebración íntima pero grandiosa que reflejara la distinguida carrera del Coronel.",
    blog_section2_title:"Nuestro Enfoque",
    blog_section2_text:"Reunimos un equipo de 8 anfitrionas cuidadosamente seleccionadas, cada una formada en servicio premium.",
    blog_section3_title:"La Celebración",
    blog_section3_text:"La velada se desarrolló en perfecta armonía. Los invitados fueron recibidos con bebidas refrescantes.",
    blog_testimonial_text:"\"Global Elite transformó el 50 cumpleaños de mi padre en una velada mágica que nunca olvidaremos. ¡Todo fue perfecto!\"",
    blog_testimonial_role:"Hija del Homenajeado",
    blog_conclusion:"Esta hermosa celebración demostró nuestra capacidad para crear eventos personalizados que honran los hitos especiales.",
    blog_cta_book:"Reserva tu Celebración",
    blog_more_stories:"Más Historias de Éxito",
    blog_cat1:"Excelencia en Bodas", blog_cat2:"Celebración de Graduación",
    blog_cat3:"Función Corporativa", blog_cat4:"Celebración de Cumpleaños",
    blog2_title:"Boda de Playa Íntima: Celebración de 150 Invitados en Limbe",
    blog2_excerpt:"Nuestro equipo creó una mágica boda en la playa para 150 invitados.",
    blog2_h1:"150 Invitados", blog2_h2:"6 Miembros del Personal", blog2_h3:"Día Perfecto",
    blog2_feedback:"\"Nuestra boda de playa fue absolutamente perfecta. Global Elite manejó cada detalle.\"",
    blog2_client:"- La Familia Acha",
    blog3_title:"Graduación de Medicina: Celebración Familiar de 120 Invitados",
    blog3_excerpt:"Celebrando un gran logro académico con familiares y amigos.",
    blog3_h1:"Graduado en Medicina", blog3_h2:"120 Invitados", blog3_h3:"Evento de 4 Horas",
    blog3_feedback:"\"Después de años de escuela de medicina, esta celebración lo significó todo. Global Elite lo hizo mágico.\"",
    blog3_client:"- La Familia Nfor",
    blog4_title:"Aniversario de Empresa: Cena Corporativa de 180 Invitados",
    blog4_excerpt:"Marcando 10 años de éxito empresarial con una elegante cena corporativa.",
    blog4_h1:"10 Años", blog4_h2:"180 Invitados", blog4_h3:"Servicio Profesional",
    blog4_feedback:"\"El profesionalismo del personal de Global Elite elevó nuestro aniversario empresarial a otro nivel.\"",
    blog4_client:"- CEO, Empresa Local",
    blog5_title:"Cumpleaños Sweet 16: Celebración de 80 Adolescentes",
    blog5_excerpt:"Creando la fiesta Sweet 16 perfecta con energía vibrante y supervisión cuidadosa.",
    blog5_h1:"Sweet 16", blog5_h2:"80 Invitados", blog5_h3:"Fiesta Juvenil",
    blog5_feedback:"\"Global Elite manejó todo perfectamente. Los niños lo pasaron genial y nosotros estuvimos tranquilos.\"",
    blog5_client:"- La Familia Johnson",
    blog_read_more:"Leer Historia Completa",
    newsletter_title:"Manténgase Actualizado con Nuestras Historias de Éxito",
    newsletter_text:"Reciba notificaciones cuando publiquemos nuevas historias de éxito en eventos.",
    newsletter_placeholder:"Ingrese su dirección de correo electrónico",
    newsletter_btn:"Suscribirse", newsletter_note:"Sin spam, cancele su suscripción en cualquier momento",
    contact_hero_title:"Creemos su Evento Perfecto",
    contact_hero_subtitle:"Servicios de Anfitrionaje Profesional en Todo Camerún",
    contact_stat1:"Eventos Completados", contact_stat2:"Satisfacción del Cliente",
    contact_stat3:"Personal Profesional", contact_stat4:"Horas de Respuesta",
    contact_form_title:"Solicitar un Presupuesto",
    contact_form_subtitle:"Complete el formulario y nos pondremos en contacto en 24 horas",
    form_name_label:"Nombre Completo *", form_email_label:"Dirección de Correo Electrónico *",
    form_phone_label:"Teléfono / WhatsApp *", form_event_label:"Tipo de Evento *",
    form_event_opt0:"Seleccionar Tipo de Evento", form_event_opt1:"Evento Corporativo",
    form_event_opt2:"Boda", form_event_opt3:"Activación de Marca",
    form_event_opt4:"Fiesta Privada", form_event_opt5:"Evento Promocional", form_event_opt6:"Otro",
    form_date_label:"Fecha del Evento *", form_location_label:"Lugar del Evento *",
    form_hostess_label:"Número de Anfitrionas Necesarias *",
    form_hostess_opt0:"Seleccionar Número", form_hostess_opt5:"Aún No Estoy Seguro",
    form_msg_label:"Detalles Adicionales / Mensaje",
    form_msg_placeholder:"Cuéntenos sobre su evento, requisitos específicos o preguntas...",
    form_submit_btn:"Enviar Solicitud", form_sending:"Enviando...",
    contact_wa_title:"Chatear con Nosotros en WhatsApp",
    contact_wa_text:"Obtenga respuestas instantáneas y presupuestos rápidos por WhatsApp",
    contact_wa_btn:"Iniciar Chat de WhatsApp",
    contact_info_title:"Información de Contacto",
    contact_loc_label:"Ubicación", contact_loc_value:"Tiko / Buea, Región Suroeste<br>Camerún",
    contact_email_label:"Correo Electrónico",
    contact_hours_label:"Horario de Atención",
    contact_hours_value:"Lun - Sáb: 8:00 AM - 8:00 PM<br>Domingo: Disponible a Pedido",
    contact_follow_title:"Síguenos",
    contact_follow_text:"Manténgase actualizado con nuestros últimos eventos e historias de éxito",
    contact_map_title:"Nuestra Ubicación", contact_map_sub:"Con sede en Tiko, Sirviendo a Todo Camerún",
    contact_areas_title:"Áreas que Servimos", contact_areas_more:"Y otros en Camerún",
    contact_cta_title:"¿Listo para Elevar su Evento?",
    contact_cta_text:"No espere - contáctenos hoy y hablemos de cómo podemos hacer su evento extraordinario.",
    contact_cta_btn1:"WhatsApp Ahora", contact_cta_btn2:"Llamarnos",
    gallery_label:"GALERÍA", gallery_title:"Nuestro Diario Visual",
    gallery_subtitle:"Vea el mundo a través de nuestra lente: eventos de élite y momentos extraordinarios",
    gallery_section_title:"Nuestros Eventos en Imágenes",
    gallery_section_sub:"Explore nuestros mejores momentos — pase el cursor, haga clic y explore",
    gallery_filter_all:"Todos los Eventos", gallery_filter_corporate:"Corporativo",
    gallery_filter_awards:"Premios", gallery_filter_brand:"Marca",
    gallery_filter_hostesses:"Anfitrionas", gallery_view_more:"Resérvenos →",
    gallery_grid_title:"Galería Completa",
    gallery_grid_sub:"Cada momento cuenta una historia — haga clic en cualquier imagen para ampliar",
    gallery_cta_title:"¿Nos Quiere en su Próximo Evento?",
    gallery_cta_text:"Creemos hermosos momentos juntos. Contáctenos hoy."
},

/* ===== GERMAN ===== */
de: {
    nav_home:"Startseite", nav_about:"Über Uns", nav_services:"Leistungen",
    nav_blog:"Blog", nav_gallery:"Galerie", nav_contact:"Kontakt",
    hero_title:"WILLKOMMEN BEI\nGLOBAL ELITE HOSTESSING AGENCY",
    hero_subtitle:"Brauchen Sie eine Hostess?", hero_cta:"Jetzt Buchen",
    intro1_title:"Exzellenz bei Jedem Event",
    intro1_p1:"Bei Global Elite Hostessing Agency glauben wir, dass jedes Event den perfekten Touch an Professionalität verdient. Unser engagiertes Team aus Hostessen und Spezialisten macht Ihre Anlässe unvergesslich.",
    intro1_p2:"Mit jahrelanger Erfahrung haben wir die Kunst gemeistert, unvergessliche Erlebnisse zu schaffen. Unser Team bringt Sophistiziertheit und Wärme mit.",
    intro1_cta:"Unsere Leistungen Entdecken",
    intro2_title:"Professionalität trifft Eleganz",
    intro2_p1:"Unsere Hostessen sind mehr als nur Eventpersonal – sie sind Botschafterinnen Ihrer Marke. Jedes Teammitglied durchläuft eine rigorose Schulung in Etikette.",
    intro2_p2:"Von der herzlichen Begrüßung der Gäste bis zur Verwaltung von Anmeldeschaltern sind unsere Hostessen die perfekte Kombination.",
    intro2_cta:"Mehr über Uns",
    intro3_title:"Bleibende Eindrücke Schaffen",
    intro3_p1:"Ihr Event ist einzigartig, und so ist auch unser Ansatz. Wir nehmen uns die Zeit, Ihre spezifischen Bedürfnisse zu verstehen.",
    intro3_p2:"Unser Engagement für Exzellenz hat uns das Vertrauen zahlreicher Kunden in ganz Kamerun eingebracht.",
    intro3_cta:"Kontakt Aufnehmen",
    svc_icon1:"EVENT-HOSTESSEN", svc_icon2:"PROMO-GIRLS",
    svc_icon3:"CORPORATE PERSONAL", svc_icon4:"VIP-EVENTS",
    about_title:"Über Global Elite",
    about_p1:"Mit Sitz in Tiko, Kamerun, hat sich Global Elite als führender Anbieter professioneller Hostessen-Dienstleistungen in der Südwestregion etabliert.",
    about_p2:"Was als Vision begann, ist zu einer florierenden Agentur gewachsen, die für Exzellenz und Zuverlässigkeit bekannt ist.",
    about_p3:"Unser Engagement für die Gemeinschaft geht über das Geschäftliche hinaus. Wir investieren in die Ausbildung junger Fachkräfte.",
    about_cta:"Unsere Geschichte Entdecken",
    services_main_title:"Unsere Premium-Leistungen",
    services_main_sub:"Maßgeschneiderte Lösungen für jeden Eventbedarf",
    svc1_title:"Eventplanung und -koordination",
    svc1_p1:"Verwandeln Sie Ihre Vision mit unseren umfassenden Eventplanungsdienstleistungen in Realität.",
    svc1_p2:"Ob intime Zusammenkunft oder große Feier, wir bringen Kreativität und Organisation in jedes Projekt.",
    svc2_title:"Unternehmensveranstaltungen und Konferenzen",
    svc2_p1:"Heben Sie Ihr Unternehmensimage mit unseren spezialisierten Dienstleistungen. Unsere Hostessen verwalten Anmeldeschalter.",
    svc2_p2:"Von Jahreshauptversammlungen bis hin zu Produkteinführungen sorgen wir für reibungslose Abläufe.",
    svc3_title:"Preisverleihungen und Galas",
    svc3_p1:"Machen Sie Ihre Preisverleihung zu einer unvergesslichen Nacht mit eleganten Einweisungsdiensten.",
    svc3_p2:"Unsere Hostessen sind im formellen Eventprotokoll ausgebildet.",
    svc4_title:"Markeneröffnungen und Produkteinführungen",
    svc4_p1:"Lancieren Sie Ihre Marke mit Wirkung durch unsere Markenbotschafterinnen.",
    svc4_p2:"Wir arbeiten eng mit Ihrem Marketingteam zusammen, um positive Interaktionen zu schaffen.",
    learn_more:"Mehr Erfahren",
    why_title:"Warum Global Elite Wählen?",
    why_p1:"In einem überfüllten Markt zeichnet sich Global Elite durch unser unerschütterliches Engagement für Exzellenz aus.",
    why_p2:"Unser Wettbewerbsvorteil liegt in unseren Mitarbeitern. Jedes Teammitglied wird sorgfältig ausgewählt.",
    why_cta:"Mit Uns Arbeiten",
    testimonial_text:"\"Die Zusammenarbeit mit Global Elite war ein absolutes Vergnügen! Der Professionalismus und die Wärme des Teams machten unsere Gala zu einem großen Erfolg!\"",
    testimonial_author:"— Anonymer Unternehmenskunde",
    testimonial_event:"VIP-Unternehmens-Gala, Douala",
    final_cta_title:"Bereit, Ihr Nächstes Event zu Elevieren?",
    final_cta_text:"Lassen Sie uns gemeinsam etwas Außergewöhnliches schaffen. Kontaktieren Sie uns heute.",
    final_cta_btn1:"Kontakt Aufnehmen", final_cta_btn2:"Alle Leistungen Ansehen",
    footer_agency_name:"Global Elite Hostessing Agency",
    footer_tagline_text:"Ihr erstklassiger Partner für professionelle Hostessen-Dienstleistungen in Kamerun.",
    footer_quick_links:"Schnelllinks", footer_our_services:"Unsere Leistungen", footer_contact_us:"Kontaktieren Sie Uns",
    footer_address:"Tiko, Südwestregion<br>Kamerun",
    footer_svc1:"Eventplanung", footer_svc2:"Unternehmensveranstaltungen",
    footer_svc3:"Preisverleihungen", footer_svc4:"Markeneröffnungen",
    footer_svc5:"Hostessen-Dienstleistungen", footer_svc_more:"Und Mehr...",
    footer_copyright:"© 2025 Global Elite Hostessing Agency. Alle Rechte vorbehalten.",
    footer_motto:"Exzellenz • Eleganz • Professionalität",
    about_hero_title:"Unsere Geschichte",
    about_hero_subtitle:"Exzellenz bei Jedem Event Seit Unserer Gründung",
    about_stat1:"Veranstaltungen", about_stat2:"Professionelle Hostessen",
    about_stat3:"Kundenzufriedenheit", about_stat4:"Jahre Exzellenz",
    about_story_title:"Unsere Bescheidenen Anfänge",
    about_story_p1:"Global Elite entstand aus einer einfachen, aber kraftvollen Vision: die Standards des Eventpersonals in Kamerun zu erhöhen. Gegründet 2019 von Frau Elizabeth Efuet.",
    about_story_p2:"Was als kleines Team begann, ist zur führenden Hostessen-Agentur Kameruns geworden.",
    about_story_p3:"Durch Hingabe und Engagement für Qualität haben wir unsere Reichweite auf Douala, Limbé, Buea und darüber hinaus ausgedehnt.",
    about_mission_title:"Unsere Mission",
    about_mission_p1:"Außergewöhnliche, professionelle Hostessen-Dienstleistungen zu erbringen, die jedes Event-Erlebnis elevieren.",
    about_mission_p2:"Wir streben danach, die Erwartungen unserer Kunden zu übertreffen und unvergessliche Erlebnisse zu schaffen.",
    about_vision_title:"Unsere Vision",
    about_vision_p1:"Als führende Hostessen-Agentur Kameruns anerkannt zu werden, die den Standard für Professionalität setzt.",
    about_vision_p2:"Wir streben danach, Möglichkeiten für junge Fachkräfte in Kamerun zu schaffen.",
    about_values_heading:"Unsere Grundwerte",
    about_values_sub:"Die Prinzipien, die alles leiten, was wir tun",
    val1_title:"Exzellenz", val1_text:"Wir begnügen uns nie mit Mittelmäßigkeit. Jedes Detail zählt.",
    val2_title:"Professionalität", val2_text:"Unser Team hält die höchsten Standards in jeder Interaktion.",
    val3_title:"Leidenschaft", val3_text:"Wir lieben aufrichtig, was wir tun. Unsere Leidenschaft treibt unser Engagement an.",
    val4_title:"Teamarbeit", val4_text:"Wir glauben an die Kraft der Zusammenarbeit für außergewöhnliche Ergebnisse.",
    val5_title:"Innovation", val5_text:"Wir suchen ständig nach neuen Wegen, unsere Dienstleistungen zu verbessern.",
    val6_title:"Zuverlässigkeit", val6_text:"Kunden vertrauen uns. Wir sind zuverlässig, pünktlich und konsistent.",
    about_team_heading:"Lernen Sie Unsere Führung Kennen",
    about_team_sub:"Die Visionäre hinter dem Erfolg von Global Elite",
    team1_position:"Gründerin und CEO",
    team1_bio:"Mit über 8 Jahren Erfahrung in der Hotellerie gründete Elizabeth Global Elite, um das Eventpersonal in Kamerun zu revolutionieren.",
    team2_name:"Event-Exzellenz", team2_position:"Unsere Signatur",
    team2_bio:"Jedes Event spiegelt unser Engagement für Perfektion wider. Wir liefern unübertroffenen Professionalismus.",
    team3_name:"Elite-Team", team3_position:"Unsere Stärke",
    team3_bio:"Unser sorgfältig ausgewähltes Team repräsentiert das Beste der Branche.",
    about_training_title:"Unsere Trainingsexzellenz",
    about_training_p1:"Bei Global Elite beginnt außergewöhnlicher Service mit außergewöhnlichem Training.",
    training_f1:"Fortgeschrittene Etikette und Protokoll", training_f2:"Kundenservice-Exzellenz",
    training_f3:"Grundlagen des Eventmanagements", training_f4:"Krisenmanagement und Problemlösung",
    training_f5:"Kulturelle Sensibilität und Diversitätsschulung",
    about_training_p2:"Unser Trainingsprogramm wird kontinuierlich aktualisiert, um die neuesten Branchenstandards zu integrieren.",
    about_community_title:"Gemeinschaftlicher Einfluss",
    about_community_p1:"Über den geschäftlichen Erfolg hinaus engagiert sich Global Elite für positive Auswirkungen in unserer Gemeinschaft.",
    about_community_p2:"Durch unsere Trainingsprogramme vermitteln wir wertvolle Fähigkeiten, die über das Eventmanagement hinausgehen.",
    about_community_p3:"Wir beteiligen uns aktiv an Gemeinschaftsveranstaltungen und stellen Pro-bono-Dienste für wohltätige Zwecke bereit.",
    impact1_label:"Ausgebildete Jugendliche", impact2_label:"Gemeinschaftsveranstaltungen", impact3_label:"Wohlfahrtspartner",
    about_cta_title:"Bereit, den Global Elite Unterschied zu Erleben?",
    about_cta_text:"Entdecken Sie, warum führende Unternehmen uns für ihre wichtigsten Anlässe vertrauen.",
    svc_hero_title:"Unsere Premium-Leistungen",
    svc_hero_subtitle:"Exzellenz in Jeder Event-Erfahrung",
    svc_stat1:"Betreute Events", svc_stat2:"Professionelles Personal",
    svc_stat3:"Kundenzufriedenheit", svc_stat4:"Service-Kategorien",
    svc_intro_title:"Umfassende Event-Lösungen",
    svc_intro_p1:"Bei Global Elite bieten wir eine umfassende Suite von Premium-Services, um jeden Aspekt Ihres Events zu elevieren.",
    svc_intro_p2:"Jeder Service ist auf Ihre spezifischen Bedürfnisse zugeschnitten und kombiniert Eleganz und Professionalität.",
    svc_intro_cta:"Unsere Services Buchen",
    core_svc_heading:"Unsere Kernleistungen", core_svc_sub:"Premium-Lösungen für außergewöhnliche Events",
    cs1_title:"Hostessen- und Einweisungsdienste",
    cs1_text:"Professionelle Hostessen und Einweiser zum Empfang von Gästen und für reibungslose Eventabläufe.",
    cs1_f1:"Gäste-Empfang und -Anmeldung", cs1_f2:"VIP-Gästemanagement",
    cs1_f3:"Informationsassistenz", cs1_f4:"Besucherflussmanagement",
    cs2_title:"Brautjungfern-Services",
    cs2_text:"Elegante und unterstützende Brautjungfern für den perfekten Hochzeitstag.",
    cs2_f1:"Braut-Assistenz und -Unterstützung", cs2_f2:"Hochzeitstag-Koordination",
    cs2_f3:"Gästemanagement", cs2_f4:"Notfallunterstützung",
    cs3_title:"Eventplanung",
    cs3_text:"Umfassende Eventplanungsdienstleistungen vom Konzept bis zur Ausführung.",
    cs3_f1:"Konzeptentwicklung", cs3_f2:"Lieferantenkoordination",
    cs3_f3:"Zeitplanmanagement", cs3_f4:"Vor-Ort-Aufsicht",
    cs4_title:"Überraschungspartys",
    cs4_text:"Meisterhaft geplante Überraschungspartys, die unvergessliche Momente schaffen.",
    cs4_f1:"Geheimplanung", cs4_f2:"Themenentwicklung",
    cs4_f3:"Gästekoordination", cs4_f4:"Perfekte Enthüllungsausführung",
    cs5_title:"Event-Personallösungen",
    cs5_text:"Professionelles Personal für alle Arten von Events.",
    cs5_f1:"Professionelles Event-Personal", cs5_f2:"Spezialisierte Rollen",
    cs5_f3:"Flexible Personaloptionen", cs5_f4:"Qualitätssicherung",
    cs6_title:"Zusätzliche Leistungen",
    cs6_text:"Umfassende Unterstützungsleistungen einschließlich Promotionspersonal und Markenbotschafter.",
    cs6_f1:"Promotionspersonal", cs6_f2:"Markenbotschafter",
    cs6_f3:"Produktdemonstratoren", cs6_f4:"Spezialisierte Event-Unterstützung",
    evt_types_heading:"Events, auf die wir Spezialisiert Sind",
    evt_types_sub:"Visionen in unvergessliche Erfahrungen verwandeln",
    et1_title:"Hochzeiten", et1_text:"Magische Momente für Ihren besonderen Tag schaffen.",
    et2_title:"Geburtstagsfeiern", et2_text:"Unvergessliche Feiern für die besonderen Meilensteine des Lebens.",
    et3_title:"Handelsmessen", et3_text:"Professionelle Repräsentation bei Geschäftsausstellungen.",
    et4_title:"Abschlusspartys", et4_text:"Akademische Leistungen mit Stil feiern.",
    et5_title:"Preisverleihungen", et5_text:"Prestigeträchtige Events, die Exzellenz ehren.",
    et6_title:"Unternehmensveranstaltungen", et6_text:"Professionelle Events, die die Exzellenz Ihres Unternehmens widerspiegeln.",
    et7_title:"Produkteinführungen", et7_text:"Begeisterung für neue Produkteinführungen schaffen.",
    et8_title:"Und Jedes Andere Event", et8_text:"Ihre Vision, unsere Expertise. Wir bringen Exzellenz zu jedem Anlass.",
    process_title:"Unser Serviceprozess",
    process_intro:"Wir folgen einem sorgfältigen Prozess, um jedem Event die Aufmerksamkeit zu geben, die es verdient.",
    step1_title:"Beratung und Planung", step1_text:"Wir beginnen damit, Ihre Vision zu verstehen, um einen maßgeschneiderten Plan zu erstellen.",
    step2_title:"Personalauswahl und -schulung", step2_text:"Wir wählen unser Team sorgfältig für Ihre spezifischen Anforderungen aus.",
    step3_title:"Durchführung und Management", step3_text:"Unser Team führt den Plan präzise aus und verwaltet jeden Aspekt nahtlos.",
    step4_title:"Nachbetreuung", step4_text:"Wir stellen Ihre vollständige Zufriedenheit sicher und sammeln Feedback.",
    svc_cta_title:"Bereit, Ihr Nächstes Event zu Elevieren?",
    svc_cta_text:"Erleben Sie den Global Elite Unterschied. Lassen Sie uns Ihre Vision in eine unvergessliche Realität verwandeln.",
    svc_cta_btn1:"Angebot Einholen", svc_cta_btn2:"Beratung Vereinbaren",
    blog_hero_title:"Unsere Event-Erfolgsgeschichten",
    blog_hero_subtitle:"Echte Events, Echte Ergebnisse: Exzellenz in Kamerunischen Events Feiern",
    blog_featured_badge:"Hervorgehobene Erfolgsgeschichte",
    blog_article1_title:"Oberst Dicksons 50. Geburtstagsfeier: Ein Elegantes Ereignis in Tiko",
    blog_article1_date:"18. und 19. Juli 2025",
    blog_article1_read:"6 Min. Lesezeit", blog_article1_views:"1.847 Aufrufe",
    blog_article1_caption:"Unser Team schafft ein unvergessliches Erlebnis beim Meilenstein-Geburtstag von Oberst Dickson",
    blog_article1_lead:"Als die Familie Dickson uns mit der Feier des 50. Geburtstags des Obersts betraute, wussten wir, dass dieses Meilensteinevent nichts als Perfektion verdiente.",
    blog_stat1:"Gäste", blog_stat2:"Professionelles Personal",
    blog_stat3:"Zufriedenheit", blog_stat4:"Stunden der Feier",
    blog_section1_title:"Die Vision",
    blog_section1_text:"Die Familie Dickson stellte sich eine intime, aber grandiose Feier vor, die die herausragende Karriere des Obersts widerspiegelt.",
    blog_section2_title:"Unser Ansatz",
    blog_section2_text:"Wir stellten ein Team von 8 sorgfältig ausgewählten Hostessen zusammen, die alle im Premium-Event-Service geschult sind.",
    blog_section3_title:"Die Feier",
    blog_section3_text:"Der Abend verlief in perfekter Harmonie. Gäste wurden mit erfrischenden Getränken empfangen und zu ihren Plätzen geführt.",
    blog_testimonial_text:"\"Global Elite verwandelte den 50. Geburtstag meines Vaters in einen magischen Abend, den wir nie vergessen werden. Alles war perfekt!\"",
    blog_testimonial_role:"Tochter des Ehrengastes",
    blog_conclusion:"Diese wunderschöne Feier zeigte unsere Fähigkeit, intime, personalisierte Events zu schaffen, die besondere Meilensteine ehren.",
    blog_cta_book:"Ihre Feier Buchen",
    blog_more_stories:"Weitere Erfolgsgeschichten",
    blog_cat1:"Hochzeits-Exzellenz", blog_cat2:"Abschlussfeier",
    blog_cat3:"Unternehmensveranstaltung", blog_cat4:"Geburtstagsfeier",
    blog2_title:"Intime Strandchochzeit: 150-Gäste-Feier in Limbé",
    blog2_excerpt:"Unser Team schuf eine magische Strandchochzeit für 150 Gäste.",
    blog2_h1:"150 Gäste", blog2_h2:"6 Teammitglieder", blog2_h3:"Perfekter Tag",
    blog2_feedback:"\"Unsere Strandhochzeit war absolut perfekt! Global Elite hat jedes Detail übernommen.\"",
    blog2_client:"- Die Familie Acha",
    blog3_title:"Medizinstudium-Abschluss: 120-Gäste-Familienfeier",
    blog3_excerpt:"Einen großen akademischen Erfolg mit Familie und Freunden feiern.",
    blog3_h1:"Medizin-Absolvent", blog3_h2:"120 Gäste", blog3_h3:"4-Stunden-Event",
    blog3_feedback:"\"Nach Jahren des Medizinstudiums bedeutete diese Feier alles. Global Elite machte es unvergesslich.\"",
    blog3_client:"- Die Familie Nfor",
    blog4_title:"Firmenjubiläum: 180-Gäste-Unternehmensessen",
    blog4_excerpt:"10 Jahre Geschäftserfolg mit einem eleganten Unternehmensessen feiern.",
    blog4_h1:"10 Jahre", blog4_h2:"180 Gäste", blog4_h3:"Professioneller Service",
    blog4_feedback:"\"Der Professionalismus des Global Elite-Personals hob unser Firmenjubiläum auf ein neues Level.\"",
    blog4_client:"- CEO, Lokales Unternehmen",
    blog5_title:"Sweet-16-Geburtstag: 80-Gäste-Jugendfeier",
    blog5_excerpt:"Die perfekte Sweet-16-Party mit lebhafter Energie und sorgfältiger Aufsicht schaffen.",
    blog5_h1:"Sweet 16", blog5_h2:"80 Gäste", blog5_h3:"Jugendparty",
    blog5_feedback:"\"Global Elite hat alles perfekt gehandhabt. Die Kinder hatten eine tolle Zeit und wir waren beruhigt.\"",
    blog5_client:"- Die Familie Johnson",
    blog_read_more:"Vollständige Geschichte Lesen",
    newsletter_title:"Bleiben Sie mit Unseren Erfolgsgeschichten Auf dem Laufenden",
    newsletter_text:"Erhalten Sie Benachrichtigungen, wenn wir neue Event-Erfolgsgeschichten veröffentlichen.",
    newsletter_placeholder:"E-Mail-Adresse eingeben",
    newsletter_btn:"Abonnieren", newsletter_note:"Kein Spam, jederzeit abmeldbar",
    contact_hero_title:"Lassen Sie Uns Ihr Perfektes Event Kreieren",
    contact_hero_subtitle:"Professionelle Hostessen-Dienstleistungen in Ganz Kamerun",
    contact_stat1:"Abgeschlossene Events", contact_stat2:"Kundenzufriedenheit",
    contact_stat3:"Professionelles Personal", contact_stat4:"Stunden Reaktionszeit",
    contact_form_title:"Angebot Anfordern",
    contact_form_subtitle:"Füllen Sie das Formular aus und wir kontaktieren Sie innerhalb von 24 Stunden",
    form_name_label:"Vollständiger Name *", form_email_label:"E-Mail-Adresse *",
    form_phone_label:"Telefon / WhatsApp *", form_event_label:"Veranstaltungstyp *",
    form_event_opt0:"Veranstaltungstyp Auswählen", form_event_opt1:"Unternehmensveranstaltung",
    form_event_opt2:"Hochzeit", form_event_opt3:"Markenaktivierung",
    form_event_opt4:"Privatparty", form_event_opt5:"Promotionsveranstaltung", form_event_opt6:"Sonstiges",
    form_date_label:"Veranstaltungsdatum *", form_location_label:"Veranstaltungsort *",
    form_hostess_label:"Anzahl Benötigter Hostessen *",
    form_hostess_opt0:"Anzahl Auswählen", form_hostess_opt5:"Noch Nicht Sicher",
    form_msg_label:"Zusätzliche Details / Nachricht",
    form_msg_placeholder:"Erzählen Sie uns mehr über Ihre Veranstaltung, spezifische Anforderungen oder Fragen...",
    form_submit_btn:"Anfrage Senden", form_sending:"Wird gesendet...",
    contact_wa_title:"Chatten Sie Mit Uns auf WhatsApp",
    contact_wa_text:"Erhalten Sie sofortige Antworten und schnelle Angebote über WhatsApp",
    contact_wa_btn:"WhatsApp-Chat Starten",
    contact_info_title:"Kontaktinformationen",
    contact_loc_label:"Standort", contact_loc_value:"Tiko / Buea, Südwestregion<br>Kamerun",
    contact_email_label:"E-Mail",
    contact_hours_label:"Geschäftszeiten",
    contact_hours_value:"Mo - Sa: 8:00 - 20:00 Uhr<br>Sonntag: Auf Anfrage Verfügbar",
    contact_follow_title:"Folgen Sie Uns",
    contact_follow_text:"Bleiben Sie mit unseren neuesten Events und Erfolgsgeschichten auf dem Laufenden",
    contact_map_title:"Unser Standort", contact_map_sub:"Mit Sitz in Tiko, Für Ganz Kamerun",
    contact_areas_title:"Gebiete die Wir Bedienen", contact_areas_more:"Und andere in Kamerun",
    contact_cta_title:"Bereit, Ihr Event zu Elevieren?",
    contact_cta_text:"Warten Sie nicht - kontaktieren Sie uns heute und lassen Sie uns besprechen, wie wir Ihr Event außergewöhnlich machen können.",
    contact_cta_btn1:"WhatsApp Jetzt", contact_cta_btn2:"Uns Anrufen",
    gallery_label:"GALERIE", gallery_title:"Unser Visuelles Tagebuch",
    gallery_subtitle:"Sehen Sie die Welt durch unsere Linse: Elite-Events und außergewöhnliche Momente",
    gallery_section_title:"Unsere Events in Bildern",
    gallery_section_sub:"Durchstöbern Sie unsere schönsten Momente — hovern, klicken und entdecken",
    gallery_filter_all:"Alle Events", gallery_filter_corporate:"Unternehmen",
    gallery_filter_awards:"Preisverleihungen", gallery_filter_brand:"Marke",
    gallery_filter_hostesses:"Hostessen", gallery_view_more:"Uns Buchen →",
    gallery_grid_title:"Vollständige Galerie",
    gallery_grid_sub:"Jeder Moment erzählt eine Geschichte — klicken Sie auf ein Bild zum Vergrößern",
    gallery_cta_title:"Möchten Sie Uns bei Ihrem Nächsten Event?",
    gallery_cta_text:"Lassen Sie uns gemeinsam schöne Momente schaffen. Kontaktieren Sie uns heute."
}

}; /* end siteTranslations */


/* =========================================================
   SECTION 2 — LANGUAGE SWITCHER ENGINE
   =========================================================  */

var currentLanguage = localStorage.getItem('geha_lang') || 'en';

var langFlagMap = {
    en: '&#127468;&#127463;',
    fr: '&#127467;&#127479;',
    es: '&#127466;&#127480;',
    de: '&#127465;&#127466;'
};
var langCodeMap = { en:'EN', fr:'FR', es:'ES', de:'DE' };

function switchLanguage(lang) {
    if (!siteTranslations[lang]) return;
    currentLanguage = lang;
    localStorage.setItem('geha_lang', lang);
    applyTranslations(lang);
    updateLangButton(lang);
    document.documentElement.lang = lang;
}

function applyTranslations(lang) {
    var t = siteTranslations[lang];
    if (!t) return;

    /* Normal data-i18n elements */
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
        var key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = t[key];
            } else {
                el.innerHTML = t[key];
            }
        }
    });

    /* Placeholder-only elements (data-i18n-placeholder) */
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el) {
        var key = el.getAttribute('data-i18n-placeholder');
        if (t[key] !== undefined) el.placeholder = t[key];
    });

    /* Select option elements */
    document.querySelectorAll('option[data-i18n]').forEach(function(el) {
        var key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) el.textContent = t[key];
    });

    /* Mark active language button */
    document.querySelectorAll('.lang-option').forEach(function(btn) {
        btn.classList.remove('active-lang');
        if (btn.getAttribute('data-lang') === lang) btn.classList.add('active-lang');
    });
}

function updateLangButton(lang) {
    var flagEl = document.getElementById('currentFlag');
    var codeEl = document.getElementById('currentCode');
    if (flagEl) flagEl.innerHTML = langFlagMap[lang] || langFlagMap['en'];
    if (codeEl) codeEl.textContent = langCodeMap[lang] || 'EN';
}

/* Apply saved language on every page load */
document.addEventListener('DOMContentLoaded', function() {
    var saved = localStorage.getItem('geha_lang') || 'en';
    updateLangButton(saved);
    if (saved !== 'en') applyTranslations(saved);
    else applyTranslations('en'); /* still apply to mark active button */
});


/* =========================================================
   SECTION 3 — GALLERY DATA & CAROUSEL
   (same as before — included here so this file is self-contained)
   ========================================================= */

var galleryImages = [
    { src:'assets/img/a.jpeg',  caption:'Corporate Gala Night',      category:'corporate' },
    { src:'assets/img/b.jpeg',  caption:'Awards Ceremony 2024',      category:'awards'    },
    { src:'assets/img/c.jpeg',  caption:'Brand Launch Event',        category:'brand'     },
    { src:'assets/img/d.jpeg',  caption:'Our Elite Hostesses',       category:'hostesses' },
    { src:'assets/img/e.jpeg',  caption:'VIP Corporate Conference',  category:'corporate' },
    { src:'assets/img/f.jpeg',  caption:'Red Carpet Gala',           category:'awards'    },
    { src:'assets/img/g.jpeg',  caption:'Product Launch Douala',     category:'brand'     },
    { src:'assets/img/h.jpeg',  caption:'Hostessing Team in Action', category:'hostesses' },
    { src:'assets/img/i.jpeg',  caption:'Executive Corporate Event', category:'corporate' },
    { src:'assets/img/j.jpeg',  caption:'Excellence Awards Night',   category:'awards'    },
    { src:'assets/img/k.jpeg',  caption:'Global Elite Team',         category:'hostesses' }
];
var galleryFallback = [
    { src:'assets/img/2.jpeg',  caption:'Professional Hostessing',   category:'hostesses' },
    { src:'assets/img/3.jpeg',  caption:'Elegant Event Management',  category:'corporate' },
    { src:'assets/img/4.jpeg',  caption:'Corporate Event Services',  category:'corporate' },
    { src:'assets/img/5.jpeg',  caption:'Our Team',                  category:'hostesses' },
    { src:'assets/img/6.jpeg',  caption:'Event Planning',            category:'brand'     },
    { src:'assets/img/7.jpeg',  caption:'Corporate Conference',      category:'corporate' },
    { src:'assets/img/9.jpeg',  caption:'Brand Opening',             category:'brand'     },
    { src:'assets/img/10.jpeg', caption:'Professional Team',         category:'hostesses' },
    { src:'assets/img/23.jpg',  caption:'Awards Ceremony',           category:'awards'    },
    { src:'assets/img/17.jpg',  caption:'Elite Hostesses',           category:'hostesses' },
    { src:'assets/img/13.jpeg', caption:'Event Services',            category:'corporate' }
];
var allGalleryImages = galleryImages.concat(galleryFallback);
var currentFilter  = 'all';
var fanCenterIndex = 2;
var lightboxIndex  = 0;
var filteredImages = [];

function getFilteredImages() {
    if (currentFilter === 'all') return allGalleryImages;
    return allGalleryImages.filter(function(img){ return img.category === currentFilter; });
}

function buildFanCards() {
    var track = document.getElementById('galleryTrack');
    if (!track) return;
    filteredImages = getFilteredImages();
    if (!filteredImages.length) return;
    if (fanCenterIndex >= filteredImages.length) fanCenterIndex = 0;
    track.innerHTML = '';
    [-2,-1,0,1,2].forEach(function(offset, posIndex) {
        var imgIndex = ((fanCenterIndex + offset) % filteredImages.length + filteredImages.length) % filteredImages.length;
        var item = filteredImages[imgIndex];
        var card = document.createElement('div');
        card.className = 'gallery-fan-card' + (offset === 0 ? ' active-card' : '');
        card.setAttribute('data-pos', posIndex);
        card.setAttribute('data-index', imgIndex);
        card.innerHTML = '<img src="' + item.src + '" alt="' + item.caption + '" loading="lazy">' +
            '<div class="gallery-fan-card-overlay"><span class="gallery-fan-card-label">' + item.caption + '</span></div>';
        card.addEventListener('click', function() {
            var pos = parseInt(this.getAttribute('data-pos'));
            if (pos === 2) { showGalleryPreview(parseInt(this.getAttribute('data-index'))); }
            else {
                fanCenterIndex = ((fanCenterIndex + (pos - 2)) % filteredImages.length + filteredImages.length) % filteredImages.length;
                buildFanCards();
            }
        });
        track.appendChild(card);
    });
    setupFanSwipe(track);
}

function setupFanSwipe(track) {
    var sx = 0;
    track.addEventListener('touchstart', function(e){ sx = e.touches[0].clientX; }, { passive:true });
    track.addEventListener('touchend', function(e) {
        var d = sx - e.changedTouches[0].clientX;
        if (Math.abs(d) > 40) {
            fanCenterIndex = ((fanCenterIndex + (d > 0 ? 1 : -1)) % filteredImages.length + filteredImages.length) % filteredImages.length;
            buildFanCards();
        }
    }, { passive:true });
}

function showGalleryPreview(index) {
    var item = filteredImages[index]; if (!item) return;
    var box = document.getElementById('galleryPreview');
    var img = document.getElementById('galleryPreviewImg');
    var cap = document.getElementById('galleryPreviewCaption');
    if (!box || !img) return;
    img.src = item.src; img.alt = item.caption;
    if (cap) cap.textContent = item.caption;
    box.classList.add('visible');
    box.scrollIntoView({ behavior:'smooth', block:'nearest' });
}

var fanAutoInterval = null;
function startFanAutoRotate() {
    stopFanAutoRotate();
    fanAutoInterval = setInterval(function() {
        filteredImages = getFilteredImages();
        if (filteredImages.length) { fanCenterIndex = (fanCenterIndex + 1) % filteredImages.length; buildFanCards(); }
    }, 4000);
}
function stopFanAutoRotate() { if (fanAutoInterval) { clearInterval(fanAutoInterval); fanAutoInterval = null; } }

function buildMasonryGrid() {
    var grid = document.getElementById('galleryMasonryGrid'); if (!grid) return;
    filteredImages = getFilteredImages();
    grid.innerHTML = '';
    var layout = ['tall','','wide','','','tall','','wide','','',''];
    filteredImages.forEach(function(item, i) {
        var l = layout[i % layout.length] || '';
        var cell = document.createElement('div');
        cell.className = 'gallery-grid-item filtered-in' + (l ? ' ' + l : '');
        cell.setAttribute('data-category', item.category);
        cell.setAttribute('data-index', i);
        cell.innerHTML = '<img src="' + item.src + '" alt="' + item.caption + '" loading="lazy">' +
            '<div class="gallery-grid-overlay"><i class="fas fa-expand gallery-grid-overlay-icon"></i>' +
            '<span class="gallery-grid-overlay-text">' + item.caption + '</span></div>';
        cell.addEventListener('click', function(){ openLightbox(parseInt(this.getAttribute('data-index'))); });
        cell.addEventListener('touchstart', function(){ this.style.transform='translateY(-4px)'; }, { passive:true });
        cell.addEventListener('touchend', function(){ var s=this; setTimeout(function(){ s.style.transform=''; }, 300); }, { passive:true });
        grid.appendChild(cell);
    });
}

function initGalleryFilters() {
    document.querySelectorAll('.gallery-filter-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.gallery-filter-btn').forEach(function(b){ b.classList.remove('active'); });
            this.classList.add('active');
            currentFilter = this.getAttribute('data-filter');
            fanCenterIndex = 0;
            buildFanCards(); buildMasonryGrid();
        });
    });
}

function openLightbox(index) {
    filteredImages = getFilteredImages(); lightboxIndex = index;
    var item = filteredImages[lightboxIndex]; if (!item) return;
    var lb = document.getElementById('galleryLightbox');
    var img = document.getElementById('lightboxImg');
    var cap = document.getElementById('lightboxCaption');
    if (!lb || !img) return;
    img.src = item.src; img.alt = item.caption;
    if (cap) cap.textContent = item.caption;
    lb.classList.add('open'); document.body.style.overflow = 'hidden';
}
function closeLightbox() {
    var lb = document.getElementById('galleryLightbox');
    if (lb) lb.classList.remove('open'); document.body.style.overflow = '';
}
function lightboxStep(dir) {
    filteredImages = getFilteredImages();
    lightboxIndex = ((lightboxIndex + dir) % filteredImages.length + filteredImages.length) % filteredImages.length;
    var item = filteredImages[lightboxIndex];
    var img = document.getElementById('lightboxImg'); var cap = document.getElementById('lightboxCaption');
    if (img) { img.src = item.src; img.alt = item.caption; }
    if (cap) cap.textContent = item.caption;
}
function initLightbox() {
    var cb = document.getElementById('lightboxClose');   if (cb) cb.addEventListener('click', closeLightbox);
    var bd = document.getElementById('lightboxBackdrop'); if (bd) bd.addEventListener('click', closeLightbox);
    var pv = document.getElementById('lightboxPrev');    if (pv) pv.addEventListener('click', function(){ lightboxStep(-1); });
    var nx = document.getElementById('lightboxNext');    if (nx) nx.addEventListener('click', function(){ lightboxStep(1); });
    document.addEventListener('keydown', function(e) {
        var lb = document.getElementById('galleryLightbox'); if (!lb || !lb.classList.contains('open')) return;
        if (e.key==='Escape') closeLightbox();
        if (e.key==='ArrowLeft') lightboxStep(-1);
        if (e.key==='ArrowRight') lightboxStep(1);
    });
    var lbc = document.querySelector('.gallery-lightbox-content');
    if (lbc) {
        var sx2 = 0;
        lbc.addEventListener('touchstart', function(e){ sx2 = e.touches[0].clientX; }, { passive:true });
        lbc.addEventListener('touchend',   function(e){ var d=sx2-e.changedTouches[0].clientX; if(Math.abs(d)>40) lightboxStep(d>0?1:-1); }, { passive:true });
    }
}
function initGalleryArrows() {
    var prev = document.getElementById('galleryPrev');
    var next = document.getElementById('galleryNext');
    if (prev) prev.addEventListener('click', function(){ stopFanAutoRotate(); filteredImages=getFilteredImages(); fanCenterIndex=((fanCenterIndex-1)+filteredImages.length)%filteredImages.length; buildFanCards(); startFanAutoRotate(); });
    if (next) next.addEventListener('click', function(){ stopFanAutoRotate(); filteredImages=getFilteredImages(); fanCenterIndex=(fanCenterIndex+1)%filteredImages.length; buildFanCards(); startFanAutoRotate(); });
    var cp = document.getElementById('galleryPreviewClose');
    if (cp) cp.addEventListener('click', function(){ var b=document.getElementById('galleryPreview'); if(b) b.classList.remove('visible'); });
}
function initGalleryPage() {
    if (!document.getElementById('galleryTrack')) return;
    filteredImages = getFilteredImages();
    buildFanCards(); buildMasonryGrid(); initGalleryFilters(); initGalleryArrows(); initLightbox(); startFanAutoRotate();
    var w = document.querySelector('.gallery-fan-wrapper');
    if (w) { w.addEventListener('mouseenter', stopFanAutoRotate); w.addEventListener('mouseleave', startFanAutoRotate); w.addEventListener('touchstart', stopFanAutoRotate, { passive:true }); }
}
document.addEventListener('DOMContentLoaded', function(){ initGalleryPage(); });

/* =====================================
   CONSOLE MESSAGE
   Welcome message for developers
   ===================================== */
console.log('%c🌟 Global Elite Hostessing Agency 🌟', 'font-size: 20px; font-weight: bold; color: #7b2cbf;');
console.log('%cWebsite developed with ❤️', 'font-size: 14px; color: #9d4edd;');
console.log('%cExcellence • Elegance • Professionalism', 'font-size: 12px; color: #5a189a; font-style: italic;');
console.log('%cAll animations active! Mobile responsive! Touch effects working!', 'font-size: 11px; color: #7b2cbf; font-weight: bold;');