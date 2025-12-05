// ===== GESTION DU PANIER COMPLET =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🛒 Page Panier AFC chargée');
    
    // Initialiser la navigation
    initNavigation();
    
    // Charger et afficher le panier
    loadCart();
    
    // Initialiser les événements
    initCartEvents();
    
    // Initialiser les options de livraison
    initShippingOptions();
    
    // Initialiser le code promo
    initPromoCode();
});

// ===== NAVIGATION =====
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMenu = document.getElementById('close-menu');
    const mobileOverlay = document.getElementById('mobile-overlay');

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

    // Mettre à jour le compteur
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

// ===== GESTION DU PANIER =====
function getCart() {
    return JSON.parse(localStorage.getItem('afc-cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('afc-cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}

// Métadonnées des produits
function getProductMetadata(productId) {
    const metadata = {
        101: { 
            category: 'moderne',
            subcategory: 'vases',
            color: 'Blanc mat', 
            material: 'Céramique émaillée',
            size: '30 × 15 cm',
            weight: '1.8 kg',
            stock: 'En stock',
            featured: true
        },
        102: { 
            category: 'moderne',
            subcategory: 'vases',
            color: 'Noir et Or', 
            material: 'Métal laqué',
            size: '25 × 12 cm',
            weight: '1.2 kg',
            stock: 'En stock',
            featured: false
        },
        103: { 
            category: 'moderne',
            subcategory: 'vases',
            color: 'Naturel', 
            material: 'Bois de noyer',
            size: '35 × 18 cm',
            weight: '2.5 kg',
            stock: 'Stock limité',
            featured: false
        },
        201: { 
            category: 'marocain',
            subcategory: 'lanternes',
            color: 'Cuivre', 
            material: 'Métal ciselé',
            size: '40 × 25 cm',
            weight: '3.2 kg',
            stock: 'En stock',
            featured: true
        },
        202: { 
            category: 'marocain',
            subcategory: 'lanternes',
            color: 'Multicolore', 
            material: 'Verre coloré',
            size: '35 × 20 cm',
            weight: '2.8 kg',
            stock: 'En stock',
            featured: false
        }
    };
    
    return metadata[productId] || {
        category: 'mixte',
        subcategory: 'objets',
        color: 'Naturel',
        material: 'Matériaux premium',
        size: 'Standard',
        weight: 'Variable',
        stock: 'Disponible',
        featured: false
    };
}

function getCategoryName(category) {
    const categories = {
        'moderne': '🔄 Moderne',
        'marocain': '🕌 Marocain',
        'mixte': '🎨 Mixte'
    };
    return categories[category] || category;
}

function getSubcategoryName(subcategory) {
    const subcategories = {
        'vases': '🌷 Vases',
        'lampes': '💡 Lampes',
        'tableaux': '🖼️ Tableaux',
        'horloges': '⏰ Horloges',
        'miroirs': '🪞 Miroirs',
        'lanternes': '🏮 Lanternes',
        'plateaux': '🍽️ Plateaux',
        'tapis': '🧶 Tapis',
        'poufs': '🛋️ Poufs',
        'the': '🍵 Thé',
        'objets': '🎭 Objets',
        'textiles': '🧵 Textiles',
        'luminaires': '💡 Luminaires',
        'sculptures': '🗿 Sculptures',
        'accessoires': '✨ Accessoires'
    };
    return subcategories[subcategory] || subcategory;
}

function extractPrice(priceString) {
    if (!priceString) return 0;
    
    // Extraire les nombres du prix
    const match = priceString.match(/(\d+[\.,]?\d*)/);
    if (match) {
        return parseFloat(match[1].replace(',', '.'));
    }
    
    return 0;
}

// ===== CHARGEMENT DU PANIER =====
function loadCart() {
    const cart = getCart();
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const cartContent = document.getElementById('cart-content');
    
    console.log('📦 Panier chargé:', cart);

    // Vérifier si le panier est vide
    if (cart.length === 0) {
        if (emptyCartMessage) emptyCartMessage.style.display = 'block';
        if (cartContent) cartContent.style.display = 'none';
        return;
    }

    // Afficher les articles
    if (emptyCartMessage) emptyCartMessage.style.display = 'none';
    if (cartContent) cartContent.style.display = 'grid';

    // Afficher les articles
    displayCartItems(cart);
    
    // Mettre à jour le résumé
    updateCartSummary(cart);
}

function displayCartItems(cart) {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;
    
    cartItemsContainer.innerHTML = '';
    
    cart.forEach((item, index) => {
        // Récupérer les métadonnées
        const metadata = getProductMetadata(item.id);
        
        // Calculer le prix
        const unitPrice = extractPrice(item.price);
        const itemTotal = unitPrice * item.quantity;
        
        // Vérifier l'image
        let imageUrl = item.image || '';
        if (!imageUrl || !imageUrl.startsWith('http')) {
            imageUrl = 'https://via.placeholder.com/300x300/D4AF37/FFFFFF?text=AFC+Decor';
        }
        
        // Créer l'article
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.dataset.index = index;
        
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${imageUrl}" 
                     alt="${item.name}" 
                     onerror="this.src='https://via.placeholder.com/300x300/D4AF37/FFFFFF?text=AFC+Decor'">
                ${metadata.featured ? '<span class="product-badge">Nouveau</span>' : ''}
            </div>
            
            <div class="cart-item-details">
                <div class="cart-item-header">
                    <h3 class="cart-item-title">${item.name}</h3>
                    <span class="item-category">${getCategoryName(metadata.category)}</span>
                </div>
                
                <p class="cart-item-description">${item.description || 'Produit de décoration premium marocaine contemporaine'}</p>
                
                <div class="item-details-grid">
                    <div class="detail-item">
                        <i class="fas fa-palette"></i>
                        <span>Couleur: ${metadata.color}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-cube"></i>
                        <span>Matériau: ${metadata.material}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-ruler-combined"></i>
                        <span>Dimensions: ${metadata.size}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-weight-hanging"></i>
                        <span>Poids: ${metadata.weight}</span>
                    </div>
                </div>
                
                <div class="cart-item-quantity">
                    <div class="quantity-label">
                        <i class="fas fa-sort-amount-up"></i>
                        <span>Quantité:</span>
                    </div>
                    <div class="quantity-controls">
                        <button class="quantity-btn minus" data-index="${index}">
                            <i class="fas fa-minus"></i>
                        </button>
                        <input type="number" class="quantity-input" value="${item.quantity}" min="1" max="99" data-index="${index}">
                        <button class="quantity-btn plus" data-index="${index}">
                            <i class="fas fa-plus"></i>
                        </button>
                        <span class="quantity-stats">
                            <i class="fas fa-info-circle"></i>
                            Max: 99 unités
                        </span>
                    </div>
                </div>
            </div>
            
            <div class="cart-item-total">
                <div class="total-header">
                    <i class="fas fa-calculator"></i>
                    <span>Total article:</span>
                </div>
                <p class="item-total-price">${itemTotal.toFixed(2)} DH</p>
                <p class="item-unit-price">(${unitPrice.toFixed(2)} DH × ${item.quantity})</p>
                
                <div class="item-actions">
                    <button class="action-btn wishlist-btn" title="Ajouter aux favoris" data-id="${item.id}">
                        <i class="far fa-heart"></i>
                    </button>
                    <button class="action-btn compare-btn" title="Comparer">
                        <i class="fas fa-exchange-alt"></i>
                    </button>
                    <button class="remove-item-btn" data-index="${index}" title="Supprimer">
                        <i class="fas fa-trash"></i>
                        <span>Supprimer</span>
                    </button>
                </div>
            </div>
        `;
        
        cartItemsContainer.appendChild(cartItem);
    });
}

function updateCartSummary(cart) {
    // Calculer les totaux
    let subtotal = 0;
    let totalItems = 0;
    
    cart.forEach(item => {
        const unitPrice = extractPrice(item.price);
        subtotal += unitPrice * item.quantity;
        totalItems += item.quantity;
    });
    
    // Récupérer les éléments
    const totalItemsElement = document.getElementById('total-items');
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const discountElement = document.getElementById('discount');
    const totalElement = document.getElementById('total');
    const promoRow = document.getElementById('promo-row');
    
    // Appliquer les réductions
    const promoData = JSON.parse(localStorage.getItem('afc-promo-code')) || null;
    let discount = 0;
    
    if (promoData && promoData.discount) {
        discount = subtotal * promoData.discount;
        if (promoRow) promoRow.style.display = 'flex';
        if (discountElement) discountElement.textContent = `-${discount.toFixed(2)} DH`;
    } else {
        if (promoRow) promoRow.style.display = 'none';
    }
    
    // Calculer les frais de livraison
    const shippingType = localStorage.getItem('afc-delivery-type') || 'standard';
    let shipping = 0;
    
    if (subtotal < 200) {
        shipping = shippingType === 'express' ? 100 : 50;
    }
    
    // Calculer le total
    const total = subtotal + shipping - discount;
    
    // Mettre à jour l'affichage
    if (totalItemsElement) totalItemsElement.textContent = totalItems;
    if (subtotalElement) subtotalElement.textContent = `${subtotal.toFixed(2)} DH`;
    if (shippingElement) {
        shippingElement.textContent = shipping === 0 ? 'Gratuite' : `${shipping.toFixed(2)} DH`;
    }
    if (totalElement) totalElement.textContent = `${total.toFixed(2)} DH`;
}

// ===== ÉVÉNEMENTS =====
function initCartEvents() {
    // Délégation d'événements pour les articles dynamiques
    document.addEventListener('click', function(e) {
        const cart = getCart();
        
        // Bouton moins (-)
        if (e.target.closest('.minus')) {
            const button = e.target.closest('.minus');
            const index = button.dataset.index;
            if (index !== undefined && cart[index]) {
                if (cart[index].quantity > 1) {
                    cart[index].quantity--;
                    saveCart(cart);
                    loadCart();
                    showNotification(`Quantité réduite pour "${cart[index].name}"`);
                }
            }
        }
        
        // Bouton plus (+)
        if (e.target.closest('.plus')) {
            const button = e.target.closest('.plus');
            const index = button.dataset.index;
            if (index !== undefined && cart[index]) {
                cart[index].quantity++;
                saveCart(cart);
                loadCart();
                showNotification(`Quantité augmentée pour "${cart[index].name}"`);
            }
        }
        
        // Bouton supprimer
        if (e.target.closest('.remove-item-btn')) {
            const button = e.target.closest('.remove-item-btn');
            const index = button.dataset.index;
            if (index !== undefined && cart[index]) {
                const productName = cart[index].name;
                cart.splice(index, 1);
                saveCart(cart);
                loadCart();
                showNotification(`"${productName}" retiré du panier`);
            }
        }
        
        // Vider le panier
        if (e.target.closest('#clear-cart-btn')) {
            if (cart.length === 0) {
                showNotification('Votre panier est déjà vide', 'warning');
                return;
            }
            
            if (confirm('Êtes-vous sûr de vouloir vider votre panier ? Cette action est irréversible.')) {
                localStorage.removeItem('afc-cart');
                loadCart();
                updateCartCount();
                showNotification('Panier vidé avec succès', 'success');
            }
        }
        
        // Favoris
        if (e.target.closest('.wishlist-btn')) {
            const button = e.target.closest('.wishlist-btn');
            const productId = button.dataset.id;
            
            // Récupérer la liste des favoris
            let wishlist = JSON.parse(localStorage.getItem('afc-wishlist')) || [];
            
            // Vérifier si déjà dans les favoris
            if (wishlist.includes(productId)) {
                // Retirer
                wishlist = wishlist.filter(id => id !== productId);
                button.innerHTML = '<i class="far fa-heart"></i>';
                showNotification('Produit retiré des favoris');
            } else {
                // Ajouter
                wishlist.push(productId);
                button.innerHTML = '<i class="fas fa-heart"></i>';
                showNotification('Produit ajouté aux favoris', 'success');
            }
            
            localStorage.setItem('afc-wishlist', JSON.stringify(wishlist));
        }
        
        // Passer la commande
        if (e.target.closest('#checkout-btn')) {
            if (cart.length === 0) {
                showNotification('Votre panier est vide', 'warning');
                return;
            }
            
            // Redirection vers la page de commande
            window.location.href = 'commande.html';
        }
    });
    
    // Changement direct de quantité
    document.addEventListener('change', function(e) {
        if (e.target.classList.contains('quantity-input')) {
            const input = e.target;
            const index = input.dataset.index;
            const cart = getCart();
            
            if (index !== undefined && cart[index]) {
                const newQuantity = parseInt(input.value);
                if (newQuantity >= 1 && newQuantity <= 99) {
                    cart[index].quantity = newQuantity;
                    saveCart(cart);
                    loadCart();
                    showNotification(`Quantité mise à jour pour "${cart[index].name}"`);
                } else {
                    input.value = cart[index].quantity;
                }
            }
        }
    });
}

// ===== OPTIONS DE LIVRAISON =====
function initShippingOptions() {
    const shippingOptions = document.querySelectorAll('.shipping-option');
    
    // Charger l'option sauvegardée
    const savedOption = localStorage.getItem('afc-delivery-type') || 'standard';
    
    shippingOptions.forEach(option => {
        const shippingType = option.dataset.shipping;
        
        // Sélectionner l'option sauvegardée
        if (shippingType === savedOption) {
            option.classList.add('selected');
            option.querySelector('.radio-dot').style.display = 'block';
        }
        
        // Gestion du clic
        option.addEventListener('click', function() {
            // Désélectionner toutes les options
            shippingOptions.forEach(opt => {
                opt.classList.remove('selected');
                opt.querySelector('.radio-dot').style.display = 'none';
            });
            
            // Sélectionner l'option cliquée
            this.classList.add('selected');
            this.querySelector('.radio-dot').style.display = 'block';
            
            // Sauvegarder le choix
            const selectedType = this.dataset.shipping;
            localStorage.setItem('afc-delivery-type', selectedType);
            
            // Recalculer le total
            const cart = getCart();
            updateCartSummary(cart);
            
            showNotification(`Livraison ${selectedType} sélectionnée`);
        });
    });
}

// ===== CODE PROMO =====
function initPromoCode() {
    const applyPromoBtn = document.getElementById('apply-promo');
    const promoCodeInput = document.getElementById('promo-code');
    
    if (applyPromoBtn && promoCodeInput) {
        // Charger le code promo existant
        const savedPromo = JSON.parse(localStorage.getItem('afc-promo-code'));
        if (savedPromo && savedPromo.code) {
            promoCodeInput.value = savedPromo.code;
        }
        
        applyPromoBtn.addEventListener('click', function() {
            const code = promoCodeInput.value.trim().toUpperCase();
            
            // Codes promo valides
            const validCodes = {
                'AFC10': 0.10,   // 10% de réduction
                'AFCVIP': 0.15,  // 15% de réduction
                'DECO2024': 0.20 // 20% de réduction
            };
            
            if (validCodes[code]) {
                const discount = validCodes[code];
                
                // Sauvegarder le code
                localStorage.setItem('afc-promo-code', JSON.stringify({
                    code: code,
                    discount: discount,
                    appliedAt: new Date().toISOString()
                }));
                
                // Recharger le panier
                loadCart();
                showNotification(`Code "${code}" appliqué ! -${discount * 100}%`, 'success');
            } else if (code === '') {
                // Supprimer le code promo
                localStorage.removeItem('afc-promo-code');
                loadCart();
                showNotification('Code promo retiré');
            } else {
                showNotification('Code promo invalide', 'error');
                promoCodeInput.focus();
            }
        });
        
        // Entrée pour appliquer
        promoCodeInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                applyPromoBtn.click();
            }
        });
    }
}

// ===== NOTIFICATIONS =====
function showNotification(message, type = 'info') {
    // Supprimer les notifications existantes
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        if (document.body.contains(notification)) {
            document.body.removeChild(notification);
        }
    });

    // Créer la notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    // Icône selon le type
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'exclamation-circle';
    if (type === 'warning') icon = 'exclamation-triangle';
    
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
    `;
    
    // Styles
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
    
    // Ajouter des animations CSS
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
    
    // Supprimer après 3 secondes
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// ===== EXPORT POUR UTILISATION GLOBALE =====
window.AFCCart = {
    getCart,
    saveCart,
    loadCart,
    updateCartCount,
    showNotification
};

console.log('✅ Système de panier AFC initialisé avec succès');