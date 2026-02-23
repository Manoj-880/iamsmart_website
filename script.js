// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

let mouseX = 0;
let mouseY = 0;
let followerX = 0;
let followerY = 0;

if (cursor && cursorFollower) {
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    // Smooth follower animation
    function animateCursor() {
        const dx = mouseX - followerX;
        const dy = mouseY - followerY;
        
        followerX += dx * 0.1;
        followerY += dy * 0.1;
        
        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Cursor hover effects
    const interactiveElements = document.querySelectorAll('a, button, .btn, .nav-link, .feature-card, input, textarea');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('active');
            cursorFollower.classList.add('active');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
            cursorFollower.classList.remove('active');
        });
    });

    // Mobile cursor handling - only hide on touch-only devices
    const hasPointerDevice = window.matchMedia('(pointer: fine)').matches;
    const hasTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    // Hide cursor only on touch-only devices without pointer support
    if (hasTouchDevice && !hasPointerDevice && window.innerWidth <= 768) {
        cursor.style.display = 'none';
        cursorFollower.style.display = 'none';
    }
}

// Smooth Scroll Physics
let smoothScroll = null;

class SmoothScroll {
    constructor() {
        this.current = 0;
        this.target = 0;
        this.ease = 0.075;
        this.container = document.querySelector('.main-container');
        this.isActive = !('ontouchstart' in window || navigator.maxTouchPoints > 0);
        
        if (this.isActive) {
            this.init();
        }
    }

    init() {
        const updateHeight = () => {
            document.body.style.height = `${this.container.offsetHeight}px`;
        };
        
        updateHeight();
        this.container.style.position = 'fixed';
        this.container.style.top = '0';
        this.container.style.left = '0';
        this.container.style.width = '100%';
        
        window.addEventListener('resize', () => {
            updateHeight();
        });
        
        this.lerp();
    }

    lerp() {
        if (!this.isActive) return;
        
        this.current += (this.target - this.current) * this.ease;
        this.current = parseFloat(this.current.toFixed(2));
        
        const translateY = -this.current;
        this.container.style.transform = `translate3d(0, ${translateY}px, 0)`;
        
        requestAnimationFrame(() => this.lerp());
    }

    update() {
        if (this.isActive) {
            this.target = window.scrollY;
        }
    }
}

// Initialize smooth scroll only for non-touch devices
if (!('ontouchstart' in window || navigator.maxTouchPoints > 0)) {
    smoothScroll = new SmoothScroll();
    
    // Update smooth scroll on scroll
    window.addEventListener('scroll', () => {
        if (smoothScroll) {
            smoothScroll.update();
        }
    }, { passive: true });
}

// Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu on link click
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scroll to sections
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Animate numbers on scroll
const animateNumbers = () => {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateNumber(entry.target, target);
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => observer.observe(stat));
};

const animateNumber = (element, target) => {
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
};

// Scroll animations
const scrollAnimations = () => {
    const animatedElements = document.querySelectorAll('.feature-card, .contact-item, .stat-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
};

// Parallax effect for investment animation elements
const parallaxInvestment = () => {
    const heroSection = document.querySelector('.hero-section');
    
    window.addEventListener('scroll', () => {
        if (!heroSection) return;
        
        const scrolled = window.pageYOffset;
        const heroTop = heroSection.offsetTop;
        const heroHeight = heroSection.offsetHeight;
        
        if (scrolled < heroTop + heroHeight) {
            const moneyCoins = document.querySelectorAll('.money-coin');
            const badges = document.querySelectorAll('.badge-item');
            const circles = document.querySelectorAll('.circle');
            
            moneyCoins.forEach((coin, index) => {
                const speed = 0.3 + (index * 0.1);
                const yPos = -(scrolled - heroTop) * speed;
                coin.style.transform = `translateY(${yPos}px)`;
            });
            
            badges.forEach((badge, index) => {
                const speed = 0.2 + (index * 0.1);
                const yPos = -(scrolled - heroTop) * speed;
                badge.style.transform = `translateY(${yPos}px)`;
            });
        }
    }, { passive: true });
};

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;
const isTermsPage = window.location.pathname.includes('terms.html');
const isPrivacyPage = window.location.pathname.includes('privacy_policy.html');
const isRiskPage = window.location.pathname.includes('risk_disclaimer.html');
const isRefundPage = window.location.pathname.includes('refund_policy.html');

window.addEventListener('scroll', () => {
    // Skip navbar background changes on policy pages
    if (isTermsPage || isPrivacyPage || isRiskPage || isRefundPage) return;
    
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.8)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
}, { passive: true });

// Form submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simple form validation and submission
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        if (name && email && message) {
            // You can add actual form submission logic here
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        }
    });
}

// Chart animation enhancement
const enhanceChartAnimation = () => {
    const chartLine = document.querySelector('.chart-line');
    const chartPoint = document.querySelector('.chart-point');
    
    if (chartLine && chartPoint) {
        // Add interactive hover effect
        chartPoint.addEventListener('mouseenter', () => {
            chartPoint.style.transform = 'scale(1.5)';
            chartPoint.style.filter = 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.8))';
        });
        
        chartPoint.addEventListener('mouseleave', () => {
            chartPoint.style.transform = 'scale(1)';
            chartPoint.style.filter = 'drop-shadow(0 0 0 rgba(255, 255, 255, 0.8))';
        });
    }
};

// Toast notification function
const showToast = (message) => {
    const toast = document.getElementById('toast');
    const toastMessage = toast.querySelector('.toast-message');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
};

// Store button interactions
const enhanceStoreButtons = () => {
    const appStoreButtons = document.querySelectorAll('.app-store-btn');
    const playStoreButtons = document.querySelectorAll('.play-store-btn');
    
    // Check and mark buttons that already show "Available Soon"
    appStoreButtons.forEach(button => {
        const storeName = button.querySelector('.store-name');
        if (storeName && storeName.textContent.trim() === 'Available Soon') {
            button.classList.add('available-soon');
        }
    });
    
    // App Store button handling
    appStoreButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            if (!this.classList.contains('available-soon')) {
                const icon = this.querySelector('.store-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.1) rotate(5deg)';
                }
            }
        });
        
        button.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.store-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
        
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // If already showing "Available Soon", just show toast
            if (this.classList.contains('available-soon')) {
                showToast('Available Soon');
                return;
            }
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            
            // Show toast notification
            showToast('Available Soon');
            
            // Change button text to "Available Soon"
            const storeName = this.querySelector('.store-name');
            const storeLabel = this.querySelector('.store-label');
            
            if (storeName && storeLabel) {
                storeLabel.textContent = 'Coming';
                storeName.textContent = 'Available Soon';
                
                // Add class to disable further clicks
                this.classList.add('available-soon');
            }
            
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Play Store button handling
    playStoreButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.store-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.store-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
        
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            
            // Download latest APK from server (API streams file from S3; no auth)
            const apiBase = typeof window.IAMSMART_API_BASE === 'string'
                ? window.IAMSMART_API_BASE.replace(/\/$/, '')
                : 'https://api.iamsmart.in';
                // : 'https://testapi.iamsmart.in';
            const apkDownloadUrl = apiBase + '/api/public/latest-apk';
            const link = document.createElement('a');
            link.href = apkDownloadUrl;
            link.setAttribute('download', 'IamSMART.apk');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            showToast('Download started!');
            
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
};

// FAQ Accordion
const initFAQ = () => {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });
};

// Video autoplay when section is visible
const initVideoAutoplay = () => {
    const video = document.querySelector('.how-to-use-video');
    const videoSection = document.querySelector('.how-to-use-section');
    const videoWrapper = document.querySelector('.video-wrapper');
    
    if (!video || !videoSection) return;
    
    // Set video attributes for autoplay
    video.setAttribute('playsinline', '');
    video.setAttribute('muted', '');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Show video wrapper with animation
                if (videoWrapper) {
                    videoWrapper.classList.add('visible');
                }
                
                // Play video when section is visible
                video.play().catch(err => {
                    console.log('Autoplay prevented:', err);
                });
            } else {
                // Pause video when section is not visible
                video.pause();
            }
        });
    }, {
        threshold: 0.3 // Trigger when 30% of the section is visible
    });
    
    observer.observe(videoSection);
    
    // Handle video end - restart when section becomes visible again
    video.addEventListener('ended', () => {
        const checkVisibility = () => {
            const rect = videoSection.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            if (isVisible) {
                video.currentTime = 0;
                video.play().catch(err => {
                    console.log('Autoplay prevented:', err);
                });
            }
        };
        
        // Check visibility after a short delay
        setTimeout(checkVisibility, 1000);
    });
};

// Initialize all animations
document.addEventListener('DOMContentLoaded', () => {
    animateNumbers();
    scrollAnimations();
    parallaxInvestment();
    enhanceChartAnimation();
    enhanceStoreButtons();
    initFAQ();
    initVideoAutoplay();
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (cursor && cursorFollower) {
            const hasPointerDevice = window.matchMedia('(pointer: fine)').matches;
            const hasTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
            
            // Hide cursor only on touch-only devices without pointer support
            if (hasTouchDevice && !hasPointerDevice && window.innerWidth <= 768) {
                cursor.style.display = 'none';
                cursorFollower.style.display = 'none';
            } else {
                cursor.style.display = 'block';
                cursorFollower.style.display = 'block';
            }
        }
        
        // Recalculate smooth scroll container height
        if (smoothScroll && smoothScroll.isActive) {
            document.body.style.height = `${smoothScroll.container.offsetHeight}px`;
        }
    }, 250);
});

// Touch device detection is already handled in SmoothScroll class

// Performance optimization - reduce motion for users who prefer it
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.shape').forEach(shape => {
        shape.style.animation = 'none';
    });
    
    if (smoothScroll) {
        smoothScroll.ease = 0.3; // Faster, less smooth
    }
}
