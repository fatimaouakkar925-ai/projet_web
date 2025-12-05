document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initBoutique();
    initProductPopup();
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
    showNotification('Produit ajouté au panier');
    
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.classList.add('pulse');
        setTimeout(() => cartIcon.classList.remove('pulse'), 300);
    }
}

function showNotification(message) {
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        if (document.body.contains(notification)) {
            document.body.removeChild(notification);
        }
    });

    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    notification.style.opacity = '0';
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transition = 'opacity 0.3s ease';
    }, 10);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

const products = [
    
    { id: 101, name: "Vase Céramique", category: "moderne", subcategory: "vases", price: "150 DH", description: "Vase en céramique au design épuré et minimaliste.", image: "https://i.pinimg.com/1200x/92/11/6c/92116cc12c1cd60e2f15d0659f28d9ce.jpg", featured: true },
    { id: 102, name: "Vase Géométrique", category: "moderne", subcategory: "vases", price: "150 DH", description: "Vase aux formes géométriques pour un intérieur contemporain.", image: "https://i.pinimg.com/736x/d7/c7/db/d7c7dbe005da99eb1712f9e57f7b0d63.jpg", featured: false },
    { id: 103, name: "Vase Métal", category: "moderne", subcategory: "vases", price: "186 DH", description: "Vase en métal avec finition mate et design industriel.", image: "https://i.pinimg.com/1200x/12/a3/a4/12a3a4b4fad6b3fc8c241410d03b9600.jpg", featured: false },
    { id: 104, name: "Vase transparent en verre", category: "moderne", subcategory: "vases", price: "300 DH", description: "Design léger, pure, très utilisé dans le style minimaliste.", image: "https://i.pinimg.com/736x/dc/ac/38/dcac3877cb09173fe4e2a0ada07bb7fb.jpg", featured: false },

    
    { id: 105, name: "Lampe LED Suspendue", category: "moderne", subcategory: "lampes", price: "1000 DH", description: "Lampe LED suspendue avec variateur d'intensité et design épuré.", image: "https://i.pinimg.com/1200x/ef/f0/d1/eff0d100392169d1ecb18f8cad7c63bd.jpg", featured: false },
    { id: 106, name: "Lampe de Table Design", category: "moderne", subcategory: "lampes", price: "1100 DH", description: "Lampe de table au design sculptural et éclairage doux.", image: "https://i.pinimg.com/1200x/ca/57/11/ca5711d057fa78ec680ac36f0c367bc6.jpg", featured: true },
    { id: 107, name: "Applique Murale LED", category: "moderne", subcategory: "lampes", price: "1200 DH", description: "Applique murale LED avec bras articulé et finition laiton.", image: "https://i.pinimg.com/736x/d4/73/0b/d4730ba7208c869e57f3c37aa985b1ca.jpg", featured: false },
    { id: 108, name: "Lampe LED décorative", category: "moderne", subcategory: "lampes", price: "800 DH", description: "Design artistique, effet lumineux spécial, idéales comme objet déco.", image: "https://i.pinimg.com/736x/0f/f4/9b/0ff49baf9bae6f0a9c4863e62de9f240.jpg", featured: false },
    
    
    { id: 109, name: "Tableau Abstrait Doré", category: "moderne", subcategory: "tableaux", price: "500 DH", description: "Tableau abstrait avec touches dorées sur fond texturé.", image: "https://i.pinimg.com/1200x/ab/30/eb/ab30eb887e43a219cc048b04eb0b0286.jpg", featured: true },
    { id: 110, name: "Tableau Minimaliste Noir et Blanc", category: "moderne", subcategory: "tableaux", price: "400 DH", description: "Tableau minimaliste aux contrastes noir et blanc prononcés.", image: "https://i.pinimg.com/1200x/88/1f/3e/881f3e2785d03565ee6a4353e851cb3d.jpg", featured: false },
    { id: 111, name: "Tableau Géométrique Coloré", category: "moderne", subcategory: "tableaux", price: "450 DH", description: "Tableau aux formes géométriques et couleurs vives.", image: "https://i.pinimg.com/1200x/75/7b/93/757b935e46996e20fac1d78359b01024.jpg", featured: false },
    { id: 112, name: "Tableau Abstrait Texturé", category: "moderne", subcategory: "tableaux", price: "600 DH", description: "Tableau peinture en relief, pâte structurée, matières.", image: "https://i.pinimg.com/1200x/31/45/2f/31452f7ae55e29aeeaec73c8df8a9257.jpg", featured: false },
    
    
    { id: 113, name: "Horloge Murale Minimaliste Noire", category: "moderne", subcategory: "horloges", price: "200 DH", description: "Horloge murale noire au design épuré avec aiguilles fines.", image: "https://i.pinimg.com/1200x/ef/15/4b/ef154bc0abdb9d49484769236531d275.jpg", featured: true },
    { id: 114, name: "Horloge Blanche Scandinave", category: "moderne", subcategory: "horloges", price: "350 DH", description: "Horloge scandinave blanche au style moderne et discret.", image: "https://i.pinimg.com/1200x/72/66/43/7266438bdbca4aadcaa462b5ea80a2dc.jpg", featured: false },
    { id: 115, name: "Horloge Murale Métal Doré", category: "moderne", subcategory: "horloges", price: "500 DH", description: "Horloge murale avec cadre en métal doré et design minimal.", image: "https://i.pinimg.com/1200x/2f/be/cd/2fbecdaffeb9b105da650ffb2835a84b.jpg", featured: false },
    { id: 116, name: "Horloge Murale Géométrique", category: "moderne", subcategory: "horloges", price: "165 DH", description: "Horloge parfaite pour ajouter une touche moderne et élégante à votre intérieur.", image: "https://i.pinimg.com/1200x/6c/c3/04/6cc304f87ce9551cfe7cfe0c7cc35dcd.jpg", featured: false },
   
    { id: 117, name: "Miroir Géométrique Moderne", category: "moderne", subcategory: "miroirs", price: "600 DH", description: "Miroir mural contemporain avec formes géométriques modernes.", image: "https://i.pinimg.com/1200x/ad/74/fd/ad74fd5d5d43402cfbd7741766bf0fbc.jpg", featured: true },
    { id: 118, name: "Miroir à Cadre Métallique Doré", category: "moderne", subcategory: "miroirs", price: "500 DH", description: "Miroir contemporain avec cadre métallique doré au design minimaliste.", image: "https://i.pinimg.com/1200x/7f/d3/92/7fd392eeca997a62e2bd1acafbd2e86a.jpg", featured: false },
    { id: 119, name: "Miroir LED Lumineux", category: "moderne", subcategory: "miroirs", price: "650 DH", description: "Miroir moderne avec éclairage LED intégré pour un rendu élégant.", image: "https://i.pinimg.com/736x/6e/2d/e2/6e2de2635e0ab830d3e78910925843c1.jpg", featured: false },
    { id: 120, name: "Miroir Organique Contemporain", category: "moderne", subcategory: "miroirs", price: "450 DH", description: "Miroir moderne aux formes irrégulières qui apporte une touche artistique et élégante à votre intérieur.", image: "https://i.pinimg.com/736x/4d/d9/fb/4dd9fbde1c4cb0283d36c1c1fc5a0a80.jpg", featured: false },

    
    { id: 201, name: "Lanternes en métal ciselé", category: "marocain", subcategory: "lanternes", price: "500 DH", description: "Lanternes artisanales en métal décoratif.", image: "https://i.pinimg.com/736x/0e/e7/d2/0ee7d2d5f8eaeaacc1bb45b12e1b83f5.jpg", featured: false },
    { id: 202, name: "Lanternes en verre coloré", category: "marocain", subcategory: "lanternes", price: "600 DH", description: "Lanternes avec vitres colorées pour un effet lumineux chaleureux.", image: "https://i.pinimg.com/736x/35/16/a4/3516a4afd5ec5e7108694b8c1c29bf0d.jpg", featured: true },
    { id: 203, name: "Lanternes suspendues", category: "marocain", subcategory: "lanternes", price: "450 DH", description: "Lanternes à accrocher, idéales pour créer une ambiance cosy.", image: "https://i.pinimg.com/736x/07/98/f5/0798f5571c6e391d1e9531d54e284e35.jpg", featured: false },
    { id: 204, name: "Lanternes de table", category: "marocain", subcategory: "lanternes", price: "400 DH", description: "Petites lanternes pour décoration de table ou coin cosy.", image: "https://i.pinimg.com/736x/2e/80/4c/2e804c99f9a3e4d76e209143bde3075c.jpg", featured: false },
    
    
    { id: 205, name: "Plateau Marqueterie", category: "marocain", subcategory: "plateaux", price: "300 DH", description: "Plateau en marqueterie de bois précieux et nacre.", image: "https://i.pinimg.com/1200x/ec/74/30/ec7430c115c59fcf24d5a63f929b55a3.jpg", featured: true },
    { id: 206, name: "Plateau Cuivre Gravé", category: "marocain", subcategory: "plateaux", price: "350 DH", description: "Plateau en cuivre gravé de motifs traditionnels.", image: "https://i.pinimg.com/1200x/42/cb/2f/42cb2f050af2ce8f261b117f3dc0497e.jpg", featured: false },
    { id: 207, name: "Plateau Service à Thé", category: "marocain", subcategory: "plateaux", price: "400 DH", description: "Plateau de service à thé avec accessoires.", image: "https://i.pinimg.com/736x/a9/d9/de/a9d9de9874433e4535440b1fa5f4191b.jpg", featured: false },
    { id: 208, name: "Plateau en Bois Sculpté", category: "marocain", subcategory: "plateaux", price: "300 DH", description: "Plateau artisanal en bois travaillé à la main, alliant authenticité et élégance pour servir ou décorer.", image: "https://i.pinimg.com/1200x/d4/75/66/d47566455fc7fc54e1a26badafaa2896.jpg", featured: false },
    
   
    { id: 209, name: "Tapis Berbère Rouge Traditionnel", category: "marocain", subcategory: "tapis", price: "450 DH", description: "Tapis berbère traditionnel en laine naturelle aux motifs ancestraux.", image: "https://i.pinimg.com/1200x/ab/d6/ac/abd6ac97cdbac65df5892c5d373a0f97.jpg", featured: true },
    { id: 210, name: "Tapis Beni Ouarain Moderne", category: "marocain", subcategory: "tapis", price: "600 DH", description: "Tapis Beni Ouarain noir et blanc au design épuré et moderne.", image: "https://i.pinimg.com/1200x/fd/8e/3c/fd8e3c0e9caab73ffd716f12df1e4ef3.jpg", featured: false },
    { id: 211, name: "Tapis Azilal Coloré", category: "marocain", subcategory: "tapis", price: "500 DH", description: "Motifs vibrants et formes géométriques artisanales.", image: "https://i.pinimg.com/1200x/f8/06/0e/f8060e963ba0d19462dc22fc96db9749.jpg", featured: false },
    { id: 212, name: "Tapis Kilim Berbère Tissé", category: "marocain", subcategory: "tapis", price: "450 DH", description: "Style plat, léger, et riche en motifs traditionnels.", image: "https://i.pinimg.com/736x/0d/05/3c/0d053c157b5d0793028c66fb5211fa3a.jpg", featured: false },
    
    
    { id: 213, name: "Pouf Marocain en Cuir", category: "marocain", subcategory: "poufs", price: "400 DH", description: "Pouf traditionnel marocain en cuir véritable et broderie artisanale.", image: "https://i.pinimg.com/1200x/21/c7/90/21c7902b99a844909ef5477d554d60e6.jpg", featured: true },
    { id: 214, name: "Pouf Coussin Brodé", category: "marocain", subcategory: "poufs", price: "450 DH", description: "Pouf-coussin en tissu brodé à la main aux motifs traditionnels.", image: "https://i.pinimg.com/1200x/00/89/b8/0089b8cc079abe80425ec2512141be7e.jpg", featured: false },
    { id: 215, name: "Pouf en Cuir Tressé Artisanal", category: "marocain", subcategory: "poufs", price: "350 DH", description: "Finition travaillée et texture élégante pour un style authentique.", image: "https://i.pinimg.com/1200x/6d/06/e3/6d06e3c0b10e21a734d5eee9e1d24b01.jpg", featured: false },
    { id: 216, name: "Pouf Patchwork", category: "marocain", subcategory: "poufs", price: "400 DH", description: "Pouf en tissu coloré, décoratif et plein de charme bohème.", image: "https://i.pinimg.com/1200x/c8/d7/5e/c8d75e1a098c318bbac0886bc710b670.jpg", featured: false },
    
   
    { id: 217, name: "Plateau à Thé Traditionnel", category: "marocain", subcategory: "the", price: "250 DH", description: "Plateau à thé en métal ciselé avec motif traditionnel.", image: "https://i.pinimg.com/736x/a9/d9/de/a9d9de9874433e4535440b1fa5f4191b.jpg", featured: true },
    { id: 218, name: "Service à Thé Complet", category: "marocain", subcategory: "the", price: "500 DH", description: "Service à thé traditionnel marocain complet avec théière et verres.", image: "https://i.pinimg.com/736x/5f/33/82/5f33827e3f5d0ef054d040664d102e53.jpg", featured: false },

    
    { id: 301, name: "Table Basse Salon Design", category: "mixte", subcategory: "salon", price: "4000 DH", description: "Table basse moderne au design élégant, parfaite pour compléter votre salon avec style.", image: "https://i.pinimg.com/736x/f0/d7/af/f0d7af36a35649d7690a4e712a7184f1.jpg", featured: false },
    { id: 302, name: "Canapé & Salon", category: "mixte", subcategory: "salon", price: "4500 DH", description: "Canapé confortable et raffiné, idéal pour se détendre en famille ou entre amis.", image: "https://i.pinimg.com/1200x/da/d6/e4/dad6e4ae3f6c2df4934b42cdc2ccb5dd.jpg", featured: true },
    { id: 303, name: "Fauteuil", category: "mixte", subcategory: "salon", price: "4000 DH", description: "Fauteuil élégant et ergonomique pour un confort optimal et un intérieur chic.", image: "https://i.pinimg.com/1200x/41/e4/92/41e492c28db048696d0350f752ca8cd7.jpg", featured: false },
    { id: 304, name: "Poufs & Banquettes", category: "mixte", subcategory: "salon", price: "3500 DH", description: "Poufs et banquettes pratiques et design, parfaits pour ajouter assises et style à votre espace.", image: "https://i.pinimg.com/1200x/b9/b5/45/b9b545507804fa588a5ef544d36a9939.jpg", featured: false },
    
   
    { id: 305, name: "Chambre Minimaliste", category: "mixte", subcategory: "chambres", price: "16000 DH", description: "Chambre épurée et fonctionnelle, idéale pour un espace calme et organisé.", image: "https://i.pinimg.com/736x/1e/39/83/1e39837b313ca7526f16f8bb591fb39c.jpg", featured: false },
    { id: 306, name: "Chambre Contemporaine", category: "mixte", subcategory: "chambres", price: "15000 DH", description: "Style moderne avec des lignes élégantes et des couleurs douces pour un confort quotidien.", image: "https://i.pinimg.com/736x/0e/6e/84/0e6e847a6b23cf1f6436269511cf720e.jpg", featured: false },
    { id: 307, name: "Chambre Classique", category: "mixte", subcategory: "chambres", price: "50000 DH", description: "Ambiance traditionnelle avec des meubles intemporels et une décoration raffinée.", image: "https://i.pinimg.com/1200x/d5/53/ea/d553ea0fbd3240e4dc138a1a37e5c947.jpg", featured: true },
    { id: 308, name: "Chambre Luxueuse", category: "mixte", subcategory: "chambres", price: "70000 DH", description: "Chambre haut de gamme avec matériaux nobles et détails sophistiqués pour une atmosphère élégante.", image: "https://i.pinimg.com/1200x/30/ec/3c/30ec3c2c51a1f03a236359ae20516f0b.jpg", featured: true },
    
    
    { id: 309, name: "Salon Traditionnel & Moderne", category: "mixte", subcategory: "marocain-chic", price: "35000 DH", description: "Mélange d'élégance traditionnelle marocaine avec une touche moderne pour un salon accueillant.", image: "https://i.pinimg.com/736x/60/f3/4e/60f34e8e00017d8b8ef489dc3451772b.jpg", featured: true },
    { id: 310, name: "Chambre Royale", category: "mixte", subcategory: "marocain-chic", price: "50000 DH", description: "Chambres inspirées du style marocain raffiné avec des détails luxueux et confortables.", image: "https://i.pinimg.com/736x/c0/b6/8f/c0b68f125bbcd1067b163a87c8a4b152.jpg", featured: false },
    { id: 311, name: "Salle à Manger Artisanale", category: "mixte", subcategory: "marocain-chic", price: "30000 DH", description: "Meubles en bois et détails sculptés, pour un espace repas authentique et chic.", image: "https://i.pinimg.com/1200x/82/7d/1f/827d1f2df6960bcf3f04e87c413e7741.jpg", featured: false },
    { id: 312, name: "Décoration & Accessoires Marocains", category: "mixte", subcategory: "marocain-chic", price: "500 DH", description: "Objets décoratifs, lampes et textiles alliant tradition et modernité pour sublimer votre intérieur.", image: "https://i.pinimg.com/736x/40/0c/82/400c823da7498fb66971014eb77eae03.jpg", featured: false },
    
    
    { id: 313, name: "Tableaux", category: "mixte", subcategory: "accessoires", price: "600 DH", description: "Art mural marocain et contemporain pour embellir vos murs.", image: "https://i.pinimg.com/736x/9c/9d/de/9c9dded6778927a3eef0c7f4680e6608.jpg", featured: true },
    { id: 314, name: "Tapis Moderne", category: "mixte", subcategory: "accessoires", price: "1000 DH", description: "Tapis modernes et design, pour apporter chaleur et style à votre intérieur.", image: "https://i.pinimg.com/1200x/f6/13/4a/f6134aaeb64c5a53822bfc661b77485f.jpg", featured: false },
    { id: 315, name: "Accessoires Décoratifs", category: "mixte", subcategory: "accessoires", price: "500 DH", description: "Objets décoratifs variés alliant tradition et modernité.", image: "https://i.pinimg.com/736x/6d/4b/31/6d4b316264c2585d7bbd52896d57b782.jpg", featured: true },
    { id: 316, name: "Tapis Marocain Artisanal", category: "mixte", subcategory: "accessoires", price: "1200 DH", description: "Tapis artisanaux faits main, symbole du savoir-faire marocain.", image: "https://i.pinimg.com/736x/cc/af/fb/ccaffb468d8899a6494f0b53ca4b5ae5.jpg", featured: false }
];


function initBoutique() {
    
    const filterTabs = document.querySelectorAll('.filter-tab');
    const subcategorySections = document.querySelectorAll('.subcategory-section');
    const subcategoryLinks = document.querySelectorAll('.subcategory-link');
    const productsGrid = document.getElementById('products-grid');
    const sortSelect = document.getElementById('sort');
    const loadMoreBtn = document.getElementById('load-more-btn');
    const mobileSubcategoryLinks = document.querySelectorAll('.subcategory-filter');

    
    let currentCategory = 'all';
    let currentSubcategory = 'all';
    let displayedProducts = 12;
    let filteredProducts = [...products];

    
    function init() {
      
        const urlParams = new URLSearchParams(window.location.search);
        const categoryParam = urlParams.get('category');
        const subcategoryParam = urlParams.get('subcategory');
        const searchParam = urlParams.get('search');

        if (categoryParam) {
          
            activateCategory(categoryParam);
            if (subcategoryParam) {
              
                setTimeout(() => activateSubcategory(subcategoryParam), 100);
            }
        } else if (searchParam) {
          
        } else {
          
            displayProducts();
        }

       
        setupEventListeners();
    }

    function setupEventListeners() {
       
        filterTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const category = this.getAttribute('data-category');
                activateCategory(category);
            });
        });

        
        subcategoryLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const subcategory = this.getAttribute('data-subcategory');
                activateSubcategory(subcategory);
            });
        });

        
        mobileSubcategoryLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const category = this.getAttribute('data-category');
                const subcategory = this.getAttribute('data-subcategory');
                
                
                toggleMobileMenu(false);
                setTimeout(() => {
                    activateCategory(category);
                    setTimeout(() => activateSubcategory(subcategory), 100);
                }, 300);
            });
        });

        if (sortSelect) {
            sortSelect.addEventListener('change', function() {
                sortProducts(this.value);
                displayProducts();
            });
        }

        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', function() {
                displayedProducts += 12;
                displayProducts();
                if (displayedProducts >= filteredProducts.length) {
                    loadMoreBtn.style.display = 'none';
                }
            });
        }
    }

    function activateCategory(category) {
        filterTabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('data-category') === category) {
                tab.classList.add('active');
            }
        });
        currentCategory = category;
        subcategorySections.forEach(section => {
            if (category === 'all' || section.getAttribute('data-category') === category) {
                section.classList.add('active');
            } else {
                section.classList.remove('active');
            }
        });

        currentSubcategory = `all-${category}`;
        updateSubcategoryLinks();

        filterProducts();
        displayedProducts = 12;
        displayProducts();

        if (loadMoreBtn) {
            loadMoreBtn.style.display = filteredProducts.length > 12 ? 'block' : 'none';
        }

        
        setTimeout(() => {
            const productsSection = document.querySelector('.products-section');
            if (productsSection) {
                productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    }

    function activateSubcategory(subcategory) {
        subcategoryLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-subcategory') === subcategory) {
                link.classList.add('active');
            }
        });

        currentSubcategory = subcategory;

        filterProducts();
        displayedProducts = 12;
        displayProducts();
        if (loadMoreBtn) {
            loadMoreBtn.style.display = filteredProducts.length > 12 ? 'block' : 'none';
        }
    }

    function updateSubcategoryLinks() {
        subcategoryLinks.forEach(link => {
            const linkSubcategory = link.getAttribute('data-subcategory');
            if (linkSubcategory === `all-${currentCategory}` || 
                (currentCategory === 'all' && linkSubcategory.startsWith('all-'))) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    function filterProducts() {
        if (currentCategory === 'all') {
            filteredProducts = [...products];
        } else {
            filteredProducts = products.filter(product => product.category === currentCategory);
            
            if (currentSubcategory && !currentSubcategory.startsWith('all-')) {
                filteredProducts = filteredProducts.filter(product => product.subcategory === currentSubcategory);
            }
        }
    }

    function sortProducts(sortType) {
        switch(sortType) {
            case 'price-asc':
                filteredProducts.sort((a, b) => {
                    const priceA = extractPriceNumber(a.price);
                    const priceB = extractPriceNumber(b.price);
                    return priceA - priceB;
                });
                break;
            case 'price-desc':
                filteredProducts.sort((a, b) => {
                    const priceA = extractPriceNumber(a.price);
                    const priceB = extractPriceNumber(b.price);
                    return priceB - priceA;
                });
                break;
            case 'name':
                filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
              
                break;
        }
    }

    function extractPriceNumber(priceString) {
        const match = priceString.match(/(\d+)/);
        return match ? parseInt(match[1]) : 0;
    }

    function displayProducts() {
        if (!productsGrid) return;
        
        productsGrid.innerHTML = '';
        
        const productsToShow = filteredProducts.slice(0, displayedProducts);
        
        if (productsToShow.length === 0) {
            productsGrid.innerHTML = '<p class="no-products">Aucun produit ne correspond à vos critères.</p>';
            return;
        }
        
        productsToShow.forEach((product, index) => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.style.animationDelay = `${index * 0.05}s`;
            
            const imageStyle = product.image ? 
                `background-image: url('${product.image}')` :
                'background: linear-gradient(45deg, #D4AF37, #FFD700)';
            
            productCard.innerHTML = `
                <div class="product-image" style="${imageStyle}">
                    ${product.featured ? '<span class="product-badge">Nouveau</span>' : ''}
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-category">${getCategoryName(product.category)} • ${getSubcategoryName(product.subcategory)}</p>
                    <p class="product-description">${product.description}</p>
                    <p class="product-price">${product.price}</p>
                    <div class="product-actions">
                        <button class="add-to-cart" data-id="${product.id}">Ajouter au panier</button>
                        <button class="wishlist-btn" data-id="${product.id}">
                            <i class="far fa-heart"></i>
                        </button>
                    </div>
                </div>
            `;
            productsGrid.appendChild(productCard);
        });
        
        attachProductEvents();
    }

    function getCategoryName(category) {
        const categories = {
            'moderne': 'Décoration Moderne',
            'marocain': 'Décoration Marocaine',
            'mixte': 'Décoration Mixte'
        };
        return categories[category] || category;
    }

    function getSubcategoryName(subcategory) {
        const subcategories = {
            'vases': 'Vases',
            'lampes': 'Lampes',
            'tableaux': 'Tableaux',
            'horloges': 'Horloges',
            'miroirs': 'Miroirs',
            'lanternes': 'Lanternes',
            'plateaux': 'Plateaux',
            'tapis': 'Tapis',
            'poufs': 'Poufs',
            'the': 'Thé',
            'salon': 'Salon',
            'chambres': 'Chambres',
            'marocain-chic': 'Marocain AFC & Chic',
            'accessoires': 'Décoration & Accessoires'
        };
        return subcategories[subcategory] || subcategory;
    }

    function attachProductEvents() {
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function() {
                const productId = this.getAttribute('data-id');
                addToCartFromBoutique(productId);
                
                this.classList.add('added');
                setTimeout(() => this.classList.remove('added'), 300);
            });
        });
        
        document.querySelectorAll('.wishlist-btn').forEach(button => {
            button.addEventListener('click', function() {
                const productId = this.getAttribute('data-id');
                toggleWishlist(productId, this);
            });
        });
        
        document.querySelectorAll('.product-image').forEach(image => {
            image.addEventListener('click', function() {
                const productCard = this.closest('.product-card');
                const addToCartBtn = productCard.querySelector('.add-to-cart');
                if (addToCartBtn) {
                    const productId = addToCartBtn.getAttribute('data-id');
                    openProductPopup(productId);
                }
            });
        });
    }

    function addToCartFromBoutique(productId) {
        const product = products.find(p => p.id == productId);
        if (product) {
            addToCart(productId, product.name, product.price, product.image);
        }
    }

    function toggleWishlist(productId, button) {
        let wishlist = JSON.parse(localStorage.getItem('afc-wishlist')) || [];
        
        
        const existingIndex = wishlist.findIndex(item => item == productId);
        
        if (existingIndex !== -1) {
            wishlist.splice(existingIndex, 1);
            button.innerHTML = '<i class="far fa-heart"></i>';
            showNotification('Produit retiré de votre liste de souhaits');
        } else {
            wishlist.push(productId);
            button.innerHTML = '<i class="fas fa-heart"></i>';
            showNotification('Produit ajouté à votre liste de souhaits');
        }
        
        localStorage.setItem('afc-wishlist', JSON.stringify(wishlist));
    }

    function performSearch(query) {
        filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.description.toLowerCase().includes(query.toLowerCase()) ||
            product.category.toLowerCase().includes(query.toLowerCase()) ||
            product.subcategory.toLowerCase().includes(query.toLowerCase())
        );
        
        displayedProducts = 12;
        displayProducts();
        
        const shopHeader = document.querySelector('.shop-header h1');
        const shopSubtitle = document.querySelector('.shop-header p');
        
        if (shopHeader) {
            shopHeader.textContent = `Résultats pour "${query}"`;
        }
        
        if (shopSubtitle) {
            shopSubtitle.textContent = `${filteredProducts.length} produit(s) trouvé(s)`;
        }
    
        const shopFilters = document.querySelector('.shop-filters');
        const subcategories = document.querySelector('.subcategories');
        
        if (shopFilters) {
            shopFilters.style.display = 'none';
        }
        
        if (subcategories) {
            subcategories.style.display = 'none';
        }
        
        if (loadMoreBtn) {
            loadMoreBtn.style.display = filteredProducts.length > 12 ? 'block' : 'none';
        }
    }

    init();
}

const productDetails = {
    101: {
        title: "Vase Céramique",
        category: "Décoration Moderne • Vases minimalistes",
        description: "Vase en céramique au design épuré et minimaliste. Fabriqué à la main par des artisans expérimentés, cette pièce unique apporte une touche d'élégance contemporaine à votre intérieur.",
        price: "150 DH",
        oldPrice: "",
        discount: "",
        images: [
            "https://i.pinimg.com/1200x/92/11/6c/92116cc12c1cd60e2f15d0659f28d9ce.jpg"
        ],
        materials: "Céramique émaillée, finition mate",
        dimensions: "Hauteur: 30cm • Diamètre: 15cm",
        weight: "1.8 kg",
        origin: "Marrakech, Maroc",
        stock: "En stock"
    },
    102: {
        title: "Vase Géométrique",
        category: "Décoration Moderne • Vases minimalistes",
        description: "Vase aux formes géométriques pour un intérieur contemporain. Design moderne et épuré.",
        price: "150 DH",
        oldPrice: "",
        discount: "",
        images: [
            "https://i.pinimg.com/736x/d7/c7/db/d7c7dbe005da99eb1712f9e57f7b0d63.jpg"
        ],
        materials: "Céramique",
        dimensions: "Hauteur: 25cm • Diamètre: 12cm",
        weight: "1.5 kg",
        origin: "Maroc",
        stock: "En stock"
    },
    113: {
        title: "Horloge Murale Minimaliste Noire",
        category: "Décoration Moderne • Horloges design",
        description: "Horloge murale noire au design épuré avec aiguilles fines et chiffres discrets. Parfaite pour un intérieur contemporain.",
        price: "200 DH",
        oldPrice: "250 DH",
        discount: "-20%",
        images: [
            "https://i.pinimg.com/1200x/ef/15/4b/ef154bc0abdb9d49484769236531d275.jpg"
        ],
        materials: "Plastique ABS, aiguilles métalliques",
        dimensions: "Diamètre: 40cm • Épaisseur: 3cm",
        weight: "1.2 kg",
        origin: "France",
        stock: "En stock"
    },
    117: {
        title: "Miroir Géométrique Moderne",
        category: "Décoration Moderne • Miroirs contemporains",
        description: "Miroir mural contemporain avec formes géométriques modernes. Apporte de la lumière et agrandit visuellement l'espace.",
        price: "600 DH",
        oldPrice: "",
        discount: "",
        images: [
            "https://i.pinimg.com/1200x/ad/74/fd/ad74fd5d5d43402cfbd7741766bf0fbc.jpg"
        ],
        materials: "Verre trempé, cadre métallique",
        dimensions: "60cm x 60cm • Épaisseur: 2cm",
        weight: "3.5 kg",
        origin: "Italie",
        stock: "En stock"
    },
    202: {
        title: "Lanternes en verre coloré",
        category: "Décoration Marocaine • Lanternes traditionnelles",
        description: "Lanternes avec vitres colorées pour un effet lumineux chaleureux. Crée une ambiance magique et conviviale.",
        price: "600 DH",
        oldPrice: "",
        discount: "",
        images: [
            "https://i.pinimg.com/736x/35/16/a4/3516a4afd5ec5e7108694b8c1c29bf0d.jpg"
        ],
        materials: "Verre coloré, métal laitonné",
        dimensions: "Hauteur: 35cm • Diamètre: 20cm",
        weight: "2.5 kg",
        origin: "Fès, Maroc",
        stock: "En stock"
    },
    209: {
        title: "Tapis Berbère Rouge Traditionnel",
        category: "Décoration Marocaine • Tapis berbères",
        description: "Tapis berbère traditionnel en laine naturelle aux motifs ancestraux. Chaque pièce est unique et tissée à la main.",
        price: "450 DH",
        oldPrice: "550 DH",
        discount: "-18%",
        images: [
            "https://i.pinimg.com/1200x/ab/d6/ac/abd6ac97cdbac65df5892c5d373a0f97.jpg"
        ],
        materials: "Laine naturelle 100%",
        dimensions: "120cm x 180cm",
        weight: "4.5 kg",
        origin: "Atlas, Maroc",
        stock: "En stock"
    },
    302: {
        title: "Canapé & Salon",
        category: "Décoration Mixte • Salon",
        description: "Canapé confortable et raffiné, idéal pour se détendre en famille ou entre amis. Design contemporain avec tissu de qualité.",
        price: "4500 DH",
        oldPrice: "",
        discount: "",
        images: [
            "https://i.pinimg.com/1200x/da/d6/e4/dad6e4ae3f6c2df4934b42cdc2ccb5dd.jpg"
        ],
        materials: "Tissu résistant, mousse haute densité",
        dimensions: "220cm x 90cm x 80cm",
        weight: "45 kg",
        origin: "Maroc",
        stock: "En stock"
    }
};

function initProductPopup() {
    const productPopup = document.getElementById('productPopup');
    const popupClose = document.querySelector('.popup-close');
    const popupOverlay = document.querySelector('.popup-overlay');
    
    function closePopup() {
        if (productPopup) {
            productPopup.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
    
    function openProductPopup(productId) {
        const product = productDetails[productId];
        if (!product || !productPopup) return;
        
        document.getElementById('popupTitle').textContent = product.title;
        document.getElementById('popupCategory').textContent = product.category;
        document.getElementById('popupDescription').textContent = product.description;
        document.getElementById('popupPrice').textContent = product.price;
        document.getElementById('popupImage').src = product.images[0];
        document.getElementById('popupMaterials').textContent = product.materials;
        document.getElementById('popupDimensions').textContent = product.dimensions;
        document.getElementById('popupWeight').textContent = product.weight;
        document.getElementById('popupOrigin').textContent = product.origin;
        document.getElementById('popupStock').textContent = product.stock;
        
        const oldPriceElem = document.getElementById('popupOldPrice');
        const discountElem = document.getElementById('popupDiscount');
        
        if (product.oldPrice) {
            oldPriceElem.textContent = product.oldPrice;
            oldPriceElem.style.display = 'inline';
        } else {
            oldPriceElem.style.display = 'none';
        }
        
        if (product.discount) {
            discountElem.textContent = product.discount;
            discountElem.style.display = 'inline-block';
        } else {
            discountElem.style.display = 'none';
        }
        
        const addToCartBtn = document.getElementById('popupAddToCart');
        if (addToCartBtn) {
            addToCartBtn.onclick = function() {
                const quantity = parseInt(document.getElementById('quantity').value);
                const product = products.find(p => p.id == productId);
                if (product) {
                    for (let i = 0; i < quantity; i++) {
                        addToCart(productId, product.name, product.price, product.image);
                    }
                    showNotification(`${quantity} ${product.name} ajouté(s) au panier`);
                    closePopup();
                }
            };
        }
        
        const wishlistBtn = document.querySelector('.btn-wishlist');
        if (wishlistBtn) {
            let wishlist = JSON.parse(localStorage.getItem('afc-wishlist')) || [];
            const isInWishlist = wishlist.includes(productId);
            
            wishlistBtn.innerHTML = isInWishlist ? 
                '<i class="fas fa-heart"></i>' : 
                '<i class="far fa-heart"></i>';
            
            wishlistBtn.onclick = function() {
                toggleWishlistFromPopup(productId, this);
            };
        }
       
        productPopup.classList.add('active');
        document.body.style.overflow = 'hidden';
        
     
        productPopup.dataset.productId = productId;
    }
    
   
    function toggleWishlistFromPopup(productId, button) {
        let wishlist = JSON.parse(localStorage.getItem('afc-wishlist')) || [];
        const existingIndex = wishlist.findIndex(item => item == productId);
        
        if (existingIndex !== -1) {
            
            wishlist.splice(existingIndex, 1);
            button.innerHTML = '<i class="far fa-heart"></i>';
            showNotification('Produit retiré de votre liste de souhaits');
        } else {
            wishlist.push(productId);
            button.innerHTML = '<i class="fas fa-heart"></i>';
            showNotification('Produit ajouté à votre liste de souhaits');
        }
        
        localStorage.setItem('afc-wishlist', JSON.stringify(wishlist));
    }
    
    if (popupClose) {
        popupClose.addEventListener('click', closePopup);
    }
    
    if (popupOverlay) {
        popupOverlay.addEventListener('click', closePopup);
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && productPopup && productPopup.classList.contains('active')) {
            closePopup();
        }
    });
    
    const quantityInput = document.getElementById('quantity');
    const quantityMinus = document.querySelector('.quantity-minus');
    const quantityPlus = document.querySelector('.quantity-plus');
    
    if (quantityMinus && quantityPlus && quantityInput) {
        quantityMinus.addEventListener('click', function() {
            let value = parseInt(quantityInput.value);
            if (value > 1) {
                quantityInput.value = value - 1;
            }
        });
        
        quantityPlus.addEventListener('click', function() {
            let value = parseInt(quantityInput.value);
            if (value < 99) {
                quantityInput.value = value + 1;
            }
        });
        
        quantityInput.addEventListener('change', function() {
            let value = parseInt(this.value);
            if (value < 1) this.value = 1;
            if (value > 99) this.value = 99;
        });
    }
    
    
    const buyNowBtn = document.querySelector('.btn-buy-now');
    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', function() {
            const productPopup = document.getElementById('productPopup');
            const productId = productPopup.dataset.productId;
            const quantity = parseInt(document.getElementById('quantity').value);
            const product = products.find(p => p.id == productId);
            
            if (product) {
             
                for (let i = 0; i < quantity; i++) {
                    addToCart(productId, product.name, product.price, product.image);
                }
                
                window.location.href = 'panier.html';
            }
        });
    }
    
    window.openProductPopup = openProductPopup;
}

document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        .cart-icon.pulse {
            animation: pulse 0.3s ease-in-out;
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
        }
        
        .add-to-cart.added {
            background-color: #27ae60 !important;
            animation: addedToCart 0.3s ease-in-out;
        }
        
        @keyframes addedToCart {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
});