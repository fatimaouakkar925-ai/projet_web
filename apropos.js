document.addEventListener('DOMContentLoaded', function() {
    console.log('📖 Page À propos AFC chargée');
    
    initNavigation();
    initAnimations();
    initEvents();
    initProgressBars();
    initParallax();
    updateCartCount();
});

function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMenu = document.getElementById('close-menu');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const submenuHeaders = document.querySelectorAll('.mobile-submenu-header');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            toggleMobileMenu(true);
        });
    }

    if (closeMenu) {
        closeMenu.addEventListener('click', function() {
            toggleMobileMenu(false);
        });
    }

    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', function() {
            toggleMobileMenu(false);
        });
    }

    submenuHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const submenu = this.parentElement;
            submenu.classList.toggle('active');
        });
    });
}

function toggleMobileMenu(show) {
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const body = document.body;

    if (show) {
        mobileMenu.classList.add('active');
        mobileOverlay.classList.add('active');
        body.style.overflow = 'hidden';
    } else {
        mobileMenu.classList.remove('active');
        mobileOverlay.classList.remove('active');
        body.style.overflow = 'auto';
    }
}

function getCart() {
    return JSON.parse(localStorage.getItem('afc-cart')) || [];
}

function updateCartCount() {
    const cart = getCart();
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}

function initAnimations() {
    const animateOnScrollElements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const delay = element.getAttribute('data-delay') || 0;
                
                setTimeout(() => {
                    element.classList.add('animated');
                    
                    if (element.classList.contains('fade-in-up')) {
                        element.style.opacity = '1';
                        element.style.transform = 'translateY(0)';
                    }
                    if (element.classList.contains('fade-in-left')) {
                        element.style.opacity = '1';
                        element.style.transform = 'translateX(0)';
                    }
                    if (element.classList.contains('fade-in-right')) {
                        element.style.opacity = '1';
                        element.style.transform = 'translateX(0)';
                    }
                    if (element.classList.contains('zoom-in')) {
                        element.style.opacity = '1';
                        element.style.transform = 'scale(1)';
                    }
                    if (element.classList.contains('slide-in-left')) {
                        element.style.opacity = '1';
                        element.style.transform = 'translateX(0)';
                    }
                    if (element.classList.contains('slide-in-right')) {
                        element.style.opacity = '1';
                        element.style.transform = 'translateX(0)';
                    }
                }, parseInt(delay));
                
                observer.unobserve(element);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    animateOnScrollElements.forEach(element => {
        
        if (element.classList.contains('fade-in-up')) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(50px)';
            element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        }
        if (element.classList.contains('fade-in-left')) {
            element.style.opacity = '0';
            element.style.transform = 'translateX(-50px)';
            element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        }
        if (element.classList.contains('fade-in-right')) {
            element.style.opacity = '0';
            element.style.transform = 'translateX(50px)';
            element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        }
        if (element.classList.contains('zoom-in')) {
            element.style.opacity = '0';
            element.style.transform = 'scale(0.8)';
            element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        }
        if (element.classList.contains('slide-in-left')) {
            element.style.opacity = '0';
            element.style.transform = 'translateX(-100px)';
            element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        }
        if (element.classList.contains('slide-in-right')) {
            element.style.opacity = '0';
            element.style.transform = 'translateX(100px)';
            element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        }
        
        observer.observe(element);
    });
    
    
    const animatedIcons = document.querySelectorAll('.animated-icon');
    animatedIcons.forEach(icon => {
        if (icon.classList.contains('spin')) {
            icon.style.animation = 'spin 4s linear infinite';
        }
        if (icon.classList.contains('pulse')) {
            icon.style.animation = 'pulse 2s ease-in-out infinite';
        }
    });
    
   
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.1); opacity: 0.8; }
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
        }
        
        .floating {
            animation: float 6s ease-in-out infinite;
        }
    `;
    document.head.appendChild(style);
}

function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.getAttribute('data-width');
                const percentElement = progressBar.querySelector('.progress-percent');
                const fillElement = progressBar.querySelector('.progress-fill');
                
                if (fillElement && percentElement) {
                    let current = 0;
                    const target = parseInt(width);
                    const increment = target / 100;
                    
                    const timer = setInterval(() => {
                        if (current >= target) {
                            clearInterval(timer);
                        } else {
                            current += increment;
                            percentElement.textContent = Math.round(current) + '%';
                            fillElement.style.width = current + '%';
                        }
                    }, 20);
                }
                
                observer.unobserve(progressBar);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => {
        bar.style.position = 'relative';
        bar.style.height = '6px';
        bar.style.background = '#e0e0e0';
        bar.style.borderRadius = '3px';
        bar.style.overflow = 'hidden';
        bar.style.marginTop = '20px';
        
        const fill = bar.querySelector('.progress-fill');
        if (fill) {
            fill.style.position = 'absolute';
            fill.style.top = '0';
            fill.style.left = '0';
            fill.style.height = '100%';
            fill.style.background = 'linear-gradient(90deg, var(--primary-color), var(--secondary-color))';
            fill.style.width = '0%';
            fill.style.transition = 'width 2s ease-in-out';
            fill.style.borderRadius = '3px';
        }
        
        const percent = bar.querySelector('.progress-percent');
        if (percent) {
            percent.style.position = 'absolute';
            percent.style.right = '0';
            percent.style.top = '-25px';
            percent.style.fontSize = '0.9rem';
            percent.style.fontWeight = '600';
            percent.style.color = 'var(--primary-color)';
        }
        
        observer.observe(bar);
    });
}

function initParallax() {
    const parallaxElements = document.querySelectorAll('.parallax');
    
    if (parallaxElements.length === 0) return;
    
    
    const handleParallax = () => {
        const scrollPosition = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = parseFloat(element.getAttribute('data-speed')) || 0.5;
            const yPos = -(scrollPosition * speed);
            element.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });
    };
    
    let ticking = false;
    const onScroll = () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                handleParallax();
                ticking = false;
            });
            ticking = true;
        }
    };
    
    window.addEventListener('scroll', onScroll, { passive: true });
    
    handleParallax();
}

function initEvents() {
    const productButtons = document.querySelectorAll('.product-card .cta-button');
    productButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productTitle = this.closest('.product-info').querySelector('h3').textContent;
            showNotification(`Redirection vers la boutique pour "${productTitle}"`);
            
          
            setTimeout(() => {
                window.location.href = 'boutique.html';
            }, 500);
        });
    });
    
    
    const ctaButtons = document.querySelectorAll('.cta-button:not(.product-card .cta-button)');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.href.includes('boutique')) {
                e.preventDefault();
                showNotification('Redirection vers la boutique...', 'success');
                setTimeout(() => {
                    window.location.href = 'boutique.html';
                }, 500);
            }
        });
    });
    
    
    const cards = document.querySelectorAll('.value-card, .product-card, .team-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
            
            const icon = this.querySelector('.value-icon i');
            if (icon) {
                icon.style.transform = 'scale(1.2)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
            
            const icon = this.querySelector('.value-icon i');
            if (icon) {
                icon.style.transform = 'scale(1)';
            }
        });
    });
    
    const teamImages = document.querySelectorAll('.team-img');
    teamImages.forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    const socialIcons = document.querySelectorAll('.social-icons a');
    socialIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) rotate(5deg)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotate(0)';
        });
    });
    
    
    const searchBtn = document.querySelector('.search-btn');
    const searchInput = document.querySelector('.search-input');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', function() {
            performSearch(searchInput.value);
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            }
        });
    }
}

function performSearch(query) {
    if (!query.trim()) {
        showNotification('Veuillez entrer un terme de recherche', 'warning');
        return;
    }
    
    showNotification(`Recherche pour "${query}"...`);
   
    setTimeout(() => {
        window.location.href = `boutique.html?search=${encodeURIComponent(query)}`;
    }, 500);
}

function showNotification(message, type = 'info') {
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    });

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'exclamation-circle';
    if (type === 'warning') icon = 'exclamation-triangle';
    
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
    `;
    
    const colors = {
        success: '#2ecc71',
        error: '#e74c3c',
        warning: '#f39c12',
        info: '#3498db'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.8rem;
        max-width: 400px;
        animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s;
        animation-fill-mode: forwards;
    `;
 
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes fadeOut {
                from {
                    opacity: 1;
                }
                to {
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

window.AFCAbout = {
    initNavigation,
    updateCartCount,
    initAnimations,
    showNotification
};

console.log('✅ Système À propos AFC initialisé avec succès');