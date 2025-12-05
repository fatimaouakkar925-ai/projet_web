document.addEventListener('DOMContentLoaded', function() {
    
    initNavigation();
    
   
    initContactForm();
    
    
    initFAQ();
    
    initCountrySelect();
});

function initNavigation() {
    
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMenu = document.getElementById('close-menu');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobileSubmenus = document.querySelectorAll('.mobile-submenu');
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');

   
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

    
    mobileSubmenus.forEach(submenu => {
        const header = submenu.querySelector('.mobile-submenu-header');
        if (header) {
            header.addEventListener('click', function() {
                submenu.classList.toggle('active');
            });
        }
    });
 
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    window.addEventListener('scroll', handleScroll);
    updateCartCount();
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


function performSearch() {
    const searchInput = document.querySelector('.search-input');
    const query = searchInput ? searchInput.value.trim() : '';

    if (query) {
        
        window.location.href = `boutique.html?search=${encodeURIComponent(query)}`;
    }
}


function handleScroll() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        }
    }
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('afc-cart')) || [];
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}


function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const successNotification = document.getElementById('successNotification');
    
    if (!contactForm) return;
    
    
    const formInputs = contactForm.querySelectorAll('input, textarea, select');
    formInputs.forEach((input, index) => {
        input.style.opacity = '0';
        input.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            input.style.transition = 'all 0.5s ease';
            input.style.opacity = '1';
            input.style.transform = 'translateY(0)';
        }, 300 + (index * 100));
    });
    
   
    formInputs.forEach(input => {
       
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
            const icon = this.parentElement.querySelector('.form-icon');
            if (icon) {
                icon.style.color = '#d4af37';
                icon.style.transform = 'translateY(-50%) scale(1.2)';
            }
        });
        
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
                const icon = this.parentElement.querySelector('.form-icon');
                if (icon) {
                    icon.style.color = '#d4af37';
                    icon.style.transform = 'translateY(-50%) scale(1)';
                }
            }
        });
        
       
        input.addEventListener('input', function() {
            if (this.value) {
                this.parentElement.classList.add('filled');
            } else {
                this.parentElement.classList.remove('filled');
            }
        });
    });
    
   
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
      
        const formData = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            country: document.getElementById('country').value,
            message: document.getElementById('message').value,
            timestamp: new Date().toISOString()
        };
        
        if (!validateForm(formData)) {
            return;
        }
        
        
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.querySelector('.btn-text').textContent;
        const originalIcon = submitBtn.querySelector('.btn-icon').className;
        
        
        submitBtn.disabled = true;
        submitBtn.querySelector('.btn-text').textContent = 'Envoi en cours...';
        submitBtn.querySelector('.btn-icon').className = 'fas fa-spinner fa-spin btn-icon';
        
        
        setTimeout(() => {
            saveContactMessage(formData);
            submitBtn.disabled = false;
            submitBtn.querySelector('.btn-text').textContent = originalText;
            submitBtn.querySelector('.btn-icon').className = originalIcon;
            contactForm.reset();
            showSuccessNotification();
        
            animateThankYou();
        }, 2000);
    });
    
    function validateForm(formData) {
        const errors = [];
        
        if (!formData.fullName || formData.fullName.trim().length < 2) {
            errors.push('Le nom doit contenir au moins 2 caractères');
            highlightError('fullName');
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email || !emailRegex.test(formData.email)) {
            errors.push('Veuillez entrer une adresse email valide');
            highlightError('email');
        }
        
        if (!formData.country) {
            errors.push('Veuillez sélectionner un pays');
            highlightError('country');
        }
        
       
        if (!formData.message || formData.message.trim().length < 10) {
            errors.push('Le message doit contenir au moins 10 caractères');
            highlightError('message');
        }
        
        if (errors.length > 0) {
            showErrorNotification(errors);
            return false;
        }
        
        return true;
    }
    
    function highlightError(fieldId) {
        const field = document.getElementById(fieldId);
        const formGroup = field.closest('.form-group');
        
        formGroup.classList.add('error');
        
       
        formGroup.style.animation = 'shake 0.5s';
        setTimeout(() => {
            formGroup.style.animation = '';
        }, 500);
        
        
        field.addEventListener('input', function() {
            if (this.value.trim()) {
                formGroup.classList.remove('error');
            }
        });
    }
    
    function animateThankYou() {
        const hero = document.querySelector('.hero');
        const originalTitle = hero.querySelector('h1').textContent;
        const originalDescription = hero.querySelector('.description').textContent;
        
       
        hero.querySelector('h1').style.opacity = '0';
        hero.querySelector('.description').style.opacity = '0';
        
        setTimeout(() => {
            hero.querySelector('h1').textContent = 'MERCI !';
            hero.querySelector('.description').textContent = 'Nous avons bien reçu votre message et nous vous répondrons dans les plus brefs délais.';
            
            hero.querySelector('h1').style.opacity = '1';
            hero.querySelector('.description').style.opacity = '1';
            hero.querySelector('h1').style.transform = 'scale(1.1)';
            hero.querySelector('h1').style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                hero.querySelector('h1').style.transform = 'scale(1)';
            }, 300);
            
            setTimeout(() => {
                hero.querySelector('h1').style.opacity = '0';
                hero.querySelector('.description').style.opacity = '0';
                
                setTimeout(() => {
                    hero.querySelector('h1').textContent = originalTitle;
                    hero.querySelector('.description').textContent = originalDescription;
                    
                    hero.querySelector('h1').style.opacity = '1';
                    hero.querySelector('.description').style.opacity = '1';
                }, 500);
            }, 5000);
        }, 500);
    }
}

function initCountrySelect() {
    const countrySelect = document.getElementById('country');
    
    if (!countrySelect) return;
    
    if (typeof $.fn.select2 !== 'undefined') {
        $(countrySelect).select2({
            minimumResultsForSearch: Infinity,
            placeholder: "Sélectionnez un pays",
            width: '100%',
            templateResult: function(country) {
                if (!country.id) return country.text;
                
                const flagEmoji = getCountryFlag(country.id);
                const $country = $(
                    '<span><span class="flag-emoji">' + flagEmoji + '</span> ' + country.text + '</span>'
                );
                return $country;
            },
            templateSelection: function(country) {
                if (!country.id) return country.text;
                
                const flagEmoji = getCountryFlag(country.id);
                const $country = $(
                    '<span><span class="flag-emoji">' + flagEmoji + '</span> ' + country.text + '</span>'
                );
                return $country;
            }
        });
        
        $('.select2-container').addClass('custom-select2');
    }
    
    countrySelect.addEventListener('focus', function() {
        this.parentElement.classList.add('select-open');
    });
    
    countrySelect.addEventListener('blur', function() {
        this.parentElement.classList.remove('select-open');
    });
    
    
    countrySelect.addEventListener('change', function() {
        const selectedValue = this.value;
        const selectedText = this.options[this.selectedIndex].text;
        
        if (selectedValue) {
            this.parentElement.classList.add('selected');
            
            const icon = this.parentElement.querySelector('.form-icon');
            if (icon) {
                icon.style.color = '#27ae60';
                setTimeout(() => {
                    icon.style.color = '#d4af37';
                }, 1000);
            }
        }
    });
}

function getCountryFlag(countryCode) {
    const flagEmojis = {
        'ma': '🇲🇦',
        'fr': '🇫🇷',
        'us': '🇺🇸',
        'ca': '🇨🇦',
        'dz': '🇩🇿',
        'be': '🇧🇪',
        'ch': '🇨🇭',
        'de': '🇩🇪',
        'es': '🇪🇸',
        'it': '🇮🇹'
    };
    
    return flagEmojis[countryCode] || '🌐';
}

function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 600 + (index * 100));
        
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    otherAnswer.style.maxHeight = null;
                }
            });
            
            
            item.classList.toggle('active');
            
            if (!isActive) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
                
                
                answer.style.opacity = '0';
                setTimeout(() => {
                    answer.style.opacity = '1';
                    answer.style.transition = 'opacity 0.3s ease';
                }, 10);
            } else {
                answer.style.maxHeight = null;
            }
        });
    });
}

function saveContactMessage(formData) {
    let messages = JSON.parse(localStorage.getItem('afc-contact-messages')) || [];
    messages.push(formData);
    localStorage.setItem('afc-contact-messages', JSON.stringify(messages));
}


function showSuccessNotification() {
    const notification = document.getElementById('successNotification');
    
    if (!notification) return;
    
    notification.classList.add('show');

    
    notification.style.animation = 'slideInRight 0.5s ease';
    
    setTimeout(() => {
        notification.style.animation = '';
    }, 500);
    
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 5000);
}

function showErrorNotification(errors) {
    let errorNotification = document.getElementById('errorNotification');
    
    if (!errorNotification) {
        errorNotification = document.createElement('div');
        errorNotification.id = 'errorNotification';
        errorNotification.className = 'notification error';
        errorNotification.innerHTML = `
            <i class="fas fa-exclamation-circle"></i>
            <div class="error-content"></div>
        `;
        document.body.appendChild(errorNotification);
        const style = document.createElement('style');
        style.textContent = `
            .notification.error {
                background: #ff6b6b;
            }
            .error-content {
                display: flex;
                flex-direction: column;
                gap: 5px;
            }
            .error-content p {
                margin: 0;
                font-size: 0.9rem;
            }
        `;
        document.head.appendChild(style);
    }
    const errorContent = errorNotification.querySelector('.error-content');
    errorContent.innerHTML = errors.map(error => `<p>• ${error}</p>`).join('');
    errorNotification.classList.add('show');
    
    setTimeout(() => {
        errorNotification.classList.remove('show');
    }, 5000);
}

document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        /* Animation de shake */
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        /* Style pour les erreurs */
        .form-group.error input,
        .form-group.error textarea,
        .form-group.error select {
            border-color: #ff6b6b !important;
            background: rgba(255, 107, 107, 0.05);
        }
        
        .form-group.error .form-icon {
            color: #ff6b6b !important;
        }
        
        /* Animation pour Select2 */
        .custom-select2 .select2-selection {
            border: 2px solid #e8e8e8;
            border-radius: 8px;
            min-height: 48px;
            display: flex;
            align-items: center;
            padding-left: 3rem;
            transition: all 0.3s ease;
        }
        
        .custom-select2 .select2-selection:focus {
            border-color: #d4af37;
            box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.1);
        }
        
        .custom-select2 .select2-selection__arrow {
            right: 10px;
        }
        
        .flag-emoji {
            font-size: 1.2em;
            margin-right: 8px;
        }
        
        /* Animation des icônes */
        .form-icon {
            transition: all 0.3s ease;
        }
        
        /* Animation des cartes */
        .contact-info-card,
        .map-container {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        /* Animation de pulse pour le bouton */
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        .submit-btn:hover {
            animation: pulse 0.5s ease;
        }
        
        /* Animation des sections */
        section {
            animation-duration: 1s;
            animation-fill-mode: both;
        }
    `;
    document.head.appendChild(style);
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const viewMapBtn = document.querySelector('.view-map-btn');
    
    if (viewMapBtn) {
        viewMapBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            this.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
            
            const address = encodeURIComponent('123 Rue de l\'Artisanat, Marrakech 40000, Maroc');
            window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
        });
    }
});


function addToCart(productId, productName, productPrice, productImage) {
    let cart = JSON.parse(localStorage.getItem('afc-cart')) || [];
    
    const existingItem = cart.find(item => item.id == productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            image: productImage,
            quantity: 1
        });
    }
    
    localStorage.setItem('afc-cart', JSON.stringify(cart));
    updateCartCount();
    
   
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.classList.add('pulse');
        setTimeout(() => cartIcon.classList.remove('pulse'), 300);
    }
}