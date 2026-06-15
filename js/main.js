/* =================================================================
   PREMIUM INDIAN SCHOOL - MAIN JAVASCRIPT
   Interactive Components & Animations
   ================================================================= */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavbar();
    initMobileMenu();
    initScrollAnimations();
    initCounters();
    initTestimonialsCarousel();
    initAccordions();
    initTabs();
    initSearch();
    initModals();
    initForms();
    initGallery();
    initSmoothScroll();
    initDropdowns();
    initMasonryGallery();
});

/* =================================================================
   NAVBAR
   ================================================================= */
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add shadow and background on scroll
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Set active nav link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navbar-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

/* =================================================================
   MOBILE MENU
   ================================================================= */
function initMobileMenu() {
    const toggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.navbar-links');
    
    if (!toggle || !navLinks) return;
    
    toggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        toggle.classList.toggle('active');
        
        // Animate hamburger to X
        const spans = toggle.querySelectorAll('span');
        if (toggle.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = '';
            spans[1].style.opacity = '';
            spans[2].style.transform = '';
        }
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            toggle.classList.remove('active');
        });
    });
}

/* =================================================================
   SCROLL ANIMATIONS
   ================================================================= */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    if (!animatedElements.length) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => observer.observe(el));
}

/* =================================================================
   COUNTER ANIMATION
   ================================================================= */
function initCounters() {
    const counters = document.querySelectorAll('.counter, [data-counter]');
    
    if (!counters.length) return;
    
    const animateCounter = (element) => {
        const target = parseInt(element.getAttribute('data-target'));
        const suffix = element.getAttribute('data-suffix') || '';
        const prefix = element.getAttribute('data-prefix') || '';
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                element.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = prefix + target.toLocaleString() + suffix;
            }
        };
        
        updateCounter();
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

/* =================================================================
   TESTIMONIALS CAROUSEL
   ================================================================= */
function initTestimonialsCarousel() {
    const wrapper = document.querySelector('.testimonials-wrapper');
    if (!wrapper) return;
    
    const track = wrapper.querySelector('.testimonials-track');
    const cards = wrapper.querySelectorAll('.testimonial-card');
    const prevBtn = wrapper.querySelector('.testimonial-prev');
    const nextBtn = wrapper.querySelector('.testimonial-next');
    const dotsContainer = wrapper.querySelector('.testimonial-dots');
    
    if (!track || !cards.length) return;
    
    let currentIndex = 0;
    let cardsPerView = getCardsPerView();
    let autoPlayInterval;
    
    function getCardsPerView() {
        if (window.innerWidth >= 1024) return 3;
        if (window.innerWidth >= 768) return 2;
        return 1;
    }
    
    function updateCarousel() {
        const cardWidth = 100 / cardsPerView;
        track.style.transform = `translateX(-${currentIndex * cardWidth}%)`;
        
        // Update dots
        if (dotsContainer) {
            const dots = dotsContainer.querySelectorAll('.dot');
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        }
    }
    
    function createDots() {
        if (!dotsContainer) return;
        const totalDots = Math.ceil(cards.length / cardsPerView);
        dotsContainer.innerHTML = '';
        
        for (let i = 0; i < totalDots; i++) {
            const dot = document.createElement('button');
            dot.className = 'dot' + (i === 0 ? ' active' : '');
            dot.addEventListener('click', () => {
                currentIndex = i;
                updateCarousel();
                resetAutoPlay();
            });
            dotsContainer.appendChild(dot);
        }
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % Math.ceil(cards.length / cardsPerView);
        updateCarousel();
    }
    
    function prevSlide() {
        currentIndex = (currentIndex - 1 + Math.ceil(cards.length / cardsPerView)) % Math.ceil(cards.length / cardsPerView);
        updateCarousel();
    }
    
    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        autoPlayInterval = setInterval(nextSlide, 5000);
    }
    
    // Event listeners
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoPlay(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoPlay(); });
    
    // Responsive
    window.addEventListener('resize', () => {
        const newCardsPerView = getCardsPerView();
        if (newCardsPerView !== cardsPerView) {
            cardsPerView = newCardsPerView;
            createDots();
            currentIndex = Math.min(currentIndex, Math.ceil(cards.length / cardsPerView) - 1);
            updateCarousel();
        }
    });
    
    // Initialize
    createDots();
    updateCarousel();
    autoPlayInterval = setInterval(nextSlide, 5000);
    
    // Pause on hover
    wrapper.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
    wrapper.addEventListener('mouseleave', resetAutoPlay);
}

/* =================================================================
   ACCORDIONS
   ================================================================= */
function initAccordions() {
    const accordions = document.querySelectorAll('.accordion');
    
    accordions.forEach(accordion => {
        const items = accordion.querySelectorAll('.accordion-item');
        
        items.forEach(item => {
            const header = item.querySelector('.accordion-header');
            if (!header) return;
            
            header.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all items in this accordion
                items.forEach(i => i.classList.remove('active'));
                
                // Toggle current item
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
        
        // Open first item by default
        const firstItem = accordion.querySelector('.accordion-item');
        if (firstItem) firstItem.classList.add('active');
    });
}

/* =================================================================
   TABS
   ================================================================= */
function initTabs() {
    const tabContainers = document.querySelectorAll('.tabs');
    
    tabContainers.forEach(container => {
        const buttons = container.querySelectorAll('.tab-button');
        const panels = container.parentElement.querySelectorAll('.tab-panel');
        
        buttons.forEach((button, index) => {
            button.addEventListener('click', () => {
                // Remove active from all buttons and panels
                buttons.forEach(btn => btn.classList.remove('active'));
                panels.forEach(panel => panel.classList.remove('active'));
                
                // Activate current
                button.classList.add('active');
                if (panels[index]) {
                    panels[index].classList.add('active');
                }
            });
        });
    });
}

/* =================================================================
   SEARCH FUNCTIONALITY
   ================================================================= */
function initSearch() {
    const searchInputs = document.querySelectorAll('.search-input');
    
    searchInputs.forEach(input => {
        let debounceTimer;
        
        input.addEventListener('input', (e) => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                const query = e.target.value.toLowerCase();
                const targetSelector = input.getAttribute('data-target');
                
                if (targetSelector) {
                    const targets = document.querySelectorAll(targetSelector);
                    targets.forEach(item => {
                        const text = item.textContent.toLowerCase();
                        const matches = text.includes(query) || query === '';
                        item.style.display = matches ? '' : 'none';
                    });
                }
            }, 300);
        });
    });
}

/* =================================================================
   MODALS
   ================================================================= */
function initModals() {
    const modalTriggers = document.querySelectorAll('[data-modal]');
    
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const modalId = trigger.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Close modal on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Close modal on close button click
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal-overlay');
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-overlay.active').forEach(modal => {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
    });
}

/* =================================================================
   FORMS
   ================================================================= */
function initForms() {
    const forms = document.querySelectorAll('form[data-validate]');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const requiredFields = form.querySelectorAll('[required]');
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error');
                    
                    // Add error message
                    let errorMsg = field.parentElement.querySelector('.form-error');
                    if (!errorMsg) {
                        errorMsg = document.createElement('span');
                        errorMsg.className = 'form-error';
                        field.parentElement.appendChild(errorMsg);
                    }
                    errorMsg.textContent = 'This field is required';
                } else {
                    field.classList.remove('error');
                    const errorMsg = field.parentElement.querySelector('.form-error');
                    if (errorMsg) errorMsg.remove();
                }
            });
            
            // Email validation
            const emailFields = form.querySelectorAll('[type="email"]');
            emailFields.forEach(field => {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (field.value && !emailRegex.test(field.value)) {
                    isValid = false;
                    field.classList.add('error');
                }
            });
            
            if (isValid) {
                // Show success message
                const submitBtn = form.querySelector('[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Submitting...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    submitBtn.textContent = 'Submitted!';
                    submitBtn.classList.add('btn-success');
                    
                    setTimeout(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                        submitBtn.classList.remove('btn-success');
                        form.reset();
                    }, 2000);
                }, 1500);
            }
        });
    });
    
    // Clear error on input
    document.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(input => {
        input.addEventListener('input', () => {
            input.classList.remove('error');
            const errorMsg = input.parentElement.querySelector('.form-error');
            if (errorMsg) errorMsg.remove();
        });
    });
}

/* =================================================================
   GALLERY LIGHTBOX
   ================================================================= */
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (!img) return;
            
            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <button class="lightbox-close">&times;</button>
                    <img src="${img.src}" alt="${img.alt}">
                    <p class="lightbox-caption">${item.querySelector('.gallery-caption')?.textContent || ''}</p>
                </div>
            `;
            
            // Add styles
            lightbox.style.cssText = `
                position: fixed;
                inset: 0;
                background: rgba(0, 0, 0, 0.95);
                z-index: 9999;
                display: flex;
                align-items: center;
                justify-content: center;
                animation: fadeIn 0.3s ease;
            `;
            
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';
            
            // Close handlers
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
                    lightbox.remove();
                    document.body.style.overflow = '';
                }
            });
        });
    });
}

/* =================================================================
   SMOOTH SCROLL
   ================================================================= */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const headerOffset = 100;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* =================================================================
   DROPDOWNS
   ================================================================= */
function initDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const trigger = dropdown.querySelector('.dropdown-trigger');
        const menu = dropdown.querySelector('.dropdown-menu');
        
        if (!trigger || !menu) return;
        
        // Click toggle for mobile
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            dropdowns.forEach(d => {
                if (d !== dropdown) d.classList.remove('active');
            });
            dropdown.classList.toggle('active');
        });
    });
    
    // Close on click outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown.active').forEach(d => {
                d.classList.remove('active');
            });
        }
    });
}

/* =================================================================
   MASONRY GALLERY
   ================================================================= */
function initMasonryGallery() {
    const grid = document.querySelector('.gallery-grid');
    if (!grid) return;
    
    // Simple masonry using CSS Grid
    const items = grid.querySelectorAll('.gallery-item');
    let columns = 4;
    
    function updateLayout() {
        if (window.innerWidth < 768) {
            columns = 2;
        } else if (window.innerWidth < 1024) {
            columns = 3;
        } else {
            columns = 4;
        }
        grid.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
    }
    
    updateLayout();
    window.addEventListener('resize', updateLayout);
}

/* =================================================================
   MULTI-STEP FORM
   ================================================================= */
function initMultiStepForm() {
    const form = document.querySelector('.multi-step-form');
    if (!form) return;
    
    const steps = form.querySelectorAll('.form-step');
    const progressBar = form.querySelector('.progress-bar');
    const nextBtns = form.querySelectorAll('.btn-next');
    const prevBtns = form.querySelectorAll('.btn-prev');
    
    let currentStep = 0;
    
    function showStep(index) {
        steps.forEach((step, i) => {
            step.classList.toggle('active', i === index);
        });
        
        if (progressBar) {
            progressBar.style.width = `${((index + 1) / steps.length) * 100}%`;
        }
        
        // Update step indicators
        const indicators = form.querySelectorAll('.step-indicator');
        indicators.forEach((ind, i) => {
            ind.classList.toggle('active', i <= index);
            ind.classList.toggle('completed', i < index);
        });
    }
    
    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (validateCurrentStep()) {
                currentStep++;
                showStep(currentStep);
            }
        });
    });
    
    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentStep--;
            showStep(currentStep);
        });
    });
    
    function validateCurrentStep() {
        const currentStepEl = steps[currentStep];
        const requiredFields = currentStepEl.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.classList.add('error');
            }
        });
        
        return isValid;
    }
    
    showStep(0);
}

// Utility: Debounce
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

// Utility: Throttle
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/* =================================================================
   FACULTY FILTER
   ================================================================= */
function filterFaculty() {
    const searchInput = document.getElementById('facultySearch');
    const departmentFilter = document.getElementById('departmentFilter');
    const facultyCards = document.querySelectorAll('.faculty-card');
    
    if (!searchInput && !departmentFilter) return;
    
    function filter() {
        const searchTerm = searchInput?.value.toLowerCase() || '';
        const department = departmentFilter?.value || '';
        
        facultyCards.forEach(card => {
            const name = card.querySelector('.faculty-name')?.textContent.toLowerCase() || '';
            const dept = card.getAttribute('data-department') || '';
            const matchesSearch = name.includes(searchTerm);
            const matchesDept = !department || dept === department;
            
            card.style.display = matchesSearch && matchesDept ? '' : 'none';
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', debounce(filter, 300));
    }
    
    if (departmentFilter) {
        departmentFilter.addEventListener('change', filter);
    }
}

// Initialize faculty filter when DOM is ready
document.addEventListener('DOMContentLoaded', filterFaculty);

/* =================================================================
   PROGRESS BARS ANIMATION
   ================================================================= */
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetWidth = bar.getAttribute('data-progress') || '0';
                bar.style.width = targetWidth + '%';
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => observer.observe(bar));
}

document.addEventListener('DOMContentLoaded', animateProgressBars);

/* =================================================================
   LAZY LOADING IMAGES
   ================================================================= */
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

document.addEventListener('DOMContentLoaded', initLazyLoading);

/* =================================================================
   BACK TO TOP BUTTON
   ================================================================= */
function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;
    
    window.addEventListener('scroll', throttle(() => {
        if (window.pageYOffset > 500) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    }, 100));
    
    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

document.addEventListener('DOMContentLoaded', initBackToTop);

/* =================================================================
   NEWSLETTER FORM
   ================================================================= */
function initNewsletter() {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = form.querySelector('input[type="email"]');
        const submitBtn = form.querySelector('button[type="submit"]');
        
        if (emailInput && submitBtn) {
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="loading-spinner"></span> Subscribing...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.innerHTML = '✓ Subscribed!';
                submitBtn.classList.add('success');
                emailInput.value = '';
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    submitBtn.classList.remove('success');
                }, 2000);
            }, 1500);
        }
    });
}

document.addEventListener('DOMContentLoaded', initNewsletter);

/* =================================================================
   PRINT FUNCTIONALITY
   ================================================================= */
function initPrint() {
    const printButtons = document.querySelectorAll('[data-print]');
    
    printButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-print');
            const target = targetId ? document.getElementById(targetId) : document.body;
            
            if (target) {
                window.print();
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', initPrint);

// Export for use in other files
window.SchoolWebsite = {
    debounce,
    throttle,
    filterFaculty,
    initCounters,
    initTestimonialsCarousel,
    initModals,
    initForms
};
