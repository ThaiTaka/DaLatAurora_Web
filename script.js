// ===== DOM ELEMENTS =====
const loadingScreen = document.getElementById('loading-screen');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const themeToggle = document.getElementById('theme-toggle');
const particles = document.getElementById('particles');

// ===== LOADING SCREEN =====
function initLoadingBar() {
    const loadingProgress = document.getElementById('loading-progress');
    const loadingPercentage = document.getElementById('loading-percentage');
    const loadingStatus = document.getElementById('loading-status');
    
    if (!loadingProgress || !loadingPercentage) return;
    
    let progress = 0;
    const targetProgress = 100;
    const duration = 3000; // 3 seconds total
    const interval = 50; // Update every 50ms
    const increment = (targetProgress / (duration / interval));
    
    // Status messages array
    const statusMessages = [
        { progress: 0, message: "Initializing..." },
        { progress: 20, message: "Loading assets..." },
        { progress: 40, message: "Preparing components..." },
        { progress: 60, message: "Setting up animations..." },
        { progress: 80, message: "Almost ready..." },
        { progress: 100, message: "Welcome to DALATAURORA! 🚀" }
    ];
    
    const updateProgress = () => {
        progress += increment;
        if (progress > targetProgress) {
            progress = targetProgress;
        }
        
        loadingProgress.style.width = `${progress}%`;
        loadingPercentage.textContent = `${Math.round(progress)}%`;
        
        // Update status message
        if (loadingStatus) {
            const currentStatus = statusMessages.find(status => progress >= status.progress);
            if (currentStatus) {
                const statusElement = loadingStatus.querySelector('.status-message');
                if (statusElement) {
                    statusElement.textContent = currentStatus.message;
                }
            }
        }
        
        if (progress < targetProgress) {
            setTimeout(updateProgress, interval);
        }
    };
    
    // Start progress after a short delay
    setTimeout(updateProgress, 500);
}

window.addEventListener('load', () => {
    // Initialize loading bar
    initLoadingBar();
    
    // Show fun popup for 3-5 seconds
    const funPopup = document.getElementById('fun-popup');
    if (funPopup) {
        // Add entrance animation
        funPopup.style.animation = 'popupEntrance 0.8s ease-out';
        
        // Hide popup after 4 seconds with exit animation
        setTimeout(() => {
            funPopup.style.animation = 'popupExit 0.6s ease-in forwards';
        }, 4000);
    }
    
    // Hide loading screen after popup and loading bar
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 600);
    }, 4600);
});

// ===== THEME MANAGEMENT =====
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    // Add theme transition effect
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 300);
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

// ===== NAVIGATION =====
function initNavigation() {
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===== PARTICLE EFFECTS =====
function createParticles() {
    if (!particles) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: rgba(99, 102, 241, ${Math.random() * 0.3 + 0.1});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${Math.random() * 10 + 10}s infinite linear;
            animation-delay: ${Math.random() * 5}s;
        `;
        particles.appendChild(particle);
    }
}

// Add floating animation
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.feature-item, .skill-card, .project-card').forEach(el => {
        observer.observe(el);
    });
}

// Add animation classes
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    .feature-item, .skill-card, .project-card {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .feature-item.animate-in, .skill-card.animate-in, .project-card.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .feature-item:nth-child(1) { transition-delay: 0.1s; }
    .feature-item:nth-child(2) { transition-delay: 0.2s; }
    .feature-item:nth-child(3) { transition-delay: 0.3s; }
    
    .skill-card:nth-child(1) { transition-delay: 0.1s; }
    .skill-card:nth-child(2) { transition-delay: 0.2s; }
    .skill-card:nth-child(3) { transition-delay: 0.3s; }
    .skill-card:nth-child(4) { transition-delay: 0.4s; }
    
    .project-card:nth-child(1) { transition-delay: 0.1s; }
    .project-card:nth-child(2) { transition-delay: 0.2s; }
    .project-card:nth-child(3) { transition-delay: 0.3s; }
`;
document.head.appendChild(animationStyle);

// ===== COUNTER ANIMATIONS =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    console.log('Found counters:', counters.length);
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        if (isNaN(target)) {
            console.log('Skipping counter with invalid target:', counter);
            return; // Skip if no valid target
        }
        
        console.log('Animating counter:', counter, 'Target:', target);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        // Check if counter is already animated
        if (counter.classList.contains('animated')) {
            console.log('Counter already animated:', counter);
            return;
        }
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                // Add '+' for experience and projects, but not for programming languages
                const label = counter.nextElementSibling?.textContent || '';
                if (label.includes('kinh nghiệm') || label.includes('dự án')) {
                    counter.textContent = target + '+';
                } else {
                    counter.textContent = target;
                }
                
                // Add completion effect
                counter.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    counter.style.transform = 'scale(1)';
                }, 200);
                
                // Mark as animated
                counter.classList.add('animated');
            }
        };
        
        // Start animation when counter is in view
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    console.log('Counter in view, starting animation:', entry.target);
                    updateCounter();
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3, rootMargin: '0px 0px -50px 0px' });
        
        counterObserver.observe(counter);
    });
}

// ===== SKILL BAR ANIMATIONS =====
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar');
    
    skillBars.forEach(bar => {
        const level = bar.getAttribute('data-level');
        const fill = bar.querySelector('.skill-fill');
        
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        fill.style.width = level + '%';
                    }, 500);
                    skillObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        skillObserver.observe(bar);
    });
}

// ===== SMOOTH SCROLLING =====
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 70; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== HOVER EFFECTS =====
function initHoverEffects() {
    // Button hover effects
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mouseenter', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            this.style.setProperty('--mouse-x', x + 'px');
            this.style.setProperty('--mouse-y', y + 'px');
        });
    });

    // Card hover effects
    document.querySelectorAll('.skill-card, .project-card, .feature-item').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ===== TYPING ANIMATION =====
function initTypingAnimation() {
    const heroTitle = document.querySelector('.title-name');
    if (!heroTitle) return;
    
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    // Start typing animation when page loads
    setTimeout(typeWriter, 1000);
}

// ===== PARALLAX EFFECTS =====
function initParallaxEffects() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-particles');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// ===== CURSOR EFFECTS =====
function initCursorEffects() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: var(--primary-color);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease;
        mix-blend-mode: difference;
    `;
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });

    // Cursor effects on hover
    document.querySelectorAll('a, button, .btn').forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
        });
    });
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info', duration = 3000) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    }, duration);
}

// ===== FORM HANDLING =====
function initFormHandling() {
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Simple validation
            if (!name || !email || !message) {
                showNotification('Vui lòng điền đầy đủ thông tin!', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Email không hợp lệ!', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Đang gửi tin nhắn...', 'info');
            
            setTimeout(() => {
                showNotification('Tin nhắn đã được gửi thành công! Tôi sẽ phản hồi sớm nhất có thể.', 'success');
                this.reset();
            }, 2000);
        });
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== LAZY LOADING =====
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ===== PERFORMANCE OPTIMIZATION =====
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

// Optimize scroll events
const optimizedScrollHandler = debounce(() => {
    // Scroll-based animations here
}, 16);

window.addEventListener('scroll', optimizedScrollHandler);

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    initTheme();
    initNavigation();
    createParticles();
    initScrollAnimations();
    animateCounters();
    animateSkillBars();
    initSmoothScrolling();
    initHoverEffects();
    initTypingAnimation();
    initParallaxEffects();
    initCursorEffects();
    initFormHandling();
    initLazyLoading();
    
    // Initialize skills page specific features
    animateSkillsPage();
    animateSkillTags();
    initSkillCardEffects();
    
    // Initialize contact page specific features
    initContactForm();
    initContactAnimations();
    
    // Initialize new sections animations
    initNewSectionsAnimations();
    
    // Theme toggle event
    themeToggle.addEventListener('click', toggleTheme);
    
    // Welcome message
    setTimeout(() => {
        showNotification('Chào mừng đến với portfolio của tôi! 🚀', 'info', 4000);
    }, 2000);
    
    // Ensure counters are visible on page load
    setTimeout(() => {
        const counters = document.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            if (isElementInViewport(counter)) {
                const target = parseInt(counter.getAttribute('data-target'));
                if (!isNaN(target) && counter.textContent === '0' && !counter.classList.contains('animated')) {
                    console.log('Triggering counter animation for visible counter:', counter);
                    // Trigger animation manually for visible counters
                    const event = new Event('scroll');
                    window.dispatchEvent(event);
                }
            }
        });
    }, 1000);
});

// ===== UTILITY FUNCTIONS =====
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

function getRandomColor() {
    const colors = ['#6366f1', '#06b6d4', '#f59e0b', '#10b981', '#ef4444'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// ===== EXPORT FUNCTIONS FOR GLOBAL USE =====
window.showNotification = showNotification;
window.toggleTheme = toggleTheme;
window.closeModal = closeModal;

// ===== SKILLS PAGE ANIMATION =====
function animateSkillsPage() {
    const skillCards = document.querySelectorAll('.skill-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillCard = entry.target;
                skillCard.classList.add('animate');
                
                // Animate progress bar
                const progressBar = skillCard.querySelector('.skill-progress');
                if (progressBar) {
                    const targetWidth = progressBar.getAttribute('data-width');
                    
                    setTimeout(() => {
                        progressBar.style.width = targetWidth;
                    }, 500);
                }
                
                observer.unobserve(skillCard);
            }
        });
    }, { threshold: 0.3, rootMargin: '0px 0px -50px 0px' });
    
    skillCards.forEach((card, index) => {
        // Add delay for staggered animation
        setTimeout(() => {
            observer.observe(card);
        }, index * 100);
    });
}

// ===== SKILL TAGS ANIMATION =====
function animateSkillTags() {
    const skillTags = document.querySelectorAll('.skill-tag');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const tag = entry.target;
                tag.style.animation = 'slideInUp 0.6s ease forwards';
                observer.unobserve(tag);
            }
        });
    }, { threshold: 0.5 });
    
    skillTags.forEach((tag, index) => {
        setTimeout(() => {
            observer.observe(tag);
        }, index * 50);
    });
}

// ===== ENHANCED SKILL CARD EFFECTS =====
function initSkillCardEffects() {
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.skill-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.skill-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

// ===== CONTACT FORM HANDLING =====
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    const submitBtn = contactForm.querySelector('.submit-btn');
    const modal = document.getElementById('successModal');
    
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Validate form
        if (!validateContactForm()) {
            return;
        }
        
        // Show loading state
        submitBtn.classList.add('loading');
        
        // Simulate form submission
        try {
            await simulateFormSubmission();
            
            // Show success modal
            showSuccessModal();
            
            // Reset form
            contactForm.reset();
            
        } catch (error) {
            showNotification('Có lỗi xảy ra. Vui lòng thử lại!', 'error', 3000);
        } finally {
            submitBtn.classList.remove('loading');
        }
    });
    
    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => clearFieldError(input));
    });
}

function validateContactForm() {
    const form = document.getElementById('contactForm');
    const fields = ['name', 'email', 'subject', 'message'];
    let isValid = true;
    
    fields.forEach(fieldName => {
        const field = form.querySelector(`[name="${fieldName}"]`);
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    const errorElement = document.getElementById(`${fieldName}Error`);
    
    let isValid = true;
    let errorMessage = '';
    
    switch (fieldName) {
        case 'name':
            if (value.length < 2) {
                isValid = false;
                errorMessage = 'Tên phải có ít nhất 2 ký tự';
            }
            break;
        case 'email':
            if (!isValidEmail(value)) {
                isValid = false;
                errorMessage = 'Email không hợp lệ';
            }
            break;
        case 'subject':
            if (!value) {
                isValid = false;
                errorMessage = 'Vui lòng chọn chủ đề';
            }
            break;
        case 'message':
            if (value.length < 10) {
                isValid = false;
                errorMessage = 'Tin nhắn phải có ít nhất 10 ký tự';
            }
            break;
        case 'phone':
            if (value && !isValidPhone(value)) {
                isValid = false;
                errorMessage = 'Số điện thoại không hợp lệ';
            }
            break;
    }
    
    if (isValid) {
        clearFieldError(field);
    } else {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    const fieldName = field.name;
    const errorElement = document.getElementById(`${fieldName}Error`);
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
    
    field.style.borderColor = '#ef4444';
}

function clearFieldError(field) {
    const fieldName = field.name;
    const errorElement = document.getElementById(`${fieldName}Error`);
    
    if (errorElement) {
        errorElement.classList.remove('show');
    }
    
    field.style.borderColor = '';
}

function isValidPhone(phone) {
    const phoneRegex = /^(\+84|84|0)[0-9]{9}$/;
    return phoneRegex.test(phone);
}

async function simulateFormSubmission() {
    return new Promise((resolve) => {
        setTimeout(resolve, 2000);
    });
}

function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.add('show');
        
        // Auto close after 5 seconds
        setTimeout(() => {
            closeModal();
        }, 5000);
    }
}

function closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.remove('show');
    }
}

// ===== CONTACT PAGE ANIMATIONS =====
function initContactAnimations() {
    const contactItems = document.querySelectorAll('.contact-item');
    const contactForm = document.querySelector('.contact-form-container');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3, rootMargin: '0px 0px -50px 0px' });
    
    contactItems.forEach((item, index) => {
        setTimeout(() => {
            observer.observe(item);
        }, index * 200);
    });
    
    if (contactForm) {
        observer.observe(contactForm);
    }
}

// ===== NEW SECTIONS ANIMATIONS =====
function initNewSectionsAnimations() {
    // Services section animations
    const serviceCards = document.querySelectorAll('.service-card');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const blogCards = document.querySelectorAll('.blog-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });
    
    // Initialize cards with hidden state
    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    testimonialCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    blogCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Observe cards with staggered delay
    serviceCards.forEach((card, index) => {
        setTimeout(() => {
            observer.observe(card);
        }, index * 200);
    });
    
    testimonialCards.forEach((card, index) => {
        setTimeout(() => {
            observer.observe(card);
        }, index * 200);
    });
    
    blogCards.forEach((card, index) => {
        setTimeout(() => {
            observer.observe(card);
        }, index * 200);
    });
}

// ===== CONSOLE LOG =====
console.log('🚀 DALATAURORA.ID.VN - Portfolio loaded successfully!');
console.log('✨ Features: Dark Mode, Animations, Responsive Design');
console.log('👨‍💻 Developer: Lê Thành Thái');
console.log('🎨 Design: Modern & Interactive'); 