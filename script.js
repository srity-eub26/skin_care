// Product Data
const products = [
    {
        id: 1,
        name: "Hydrating Cleanser",
        price: 28.00,
        image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        type: ["dry", "normal", "sensitive"]
    },
    {
        id: 2,
        name: "Vitamin C Serum",
        price: 42.00,
        image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        type: ["aging", "dullness", "normal"]
    },
    {
        id: 3,
        name: "Oil-Free Moisturizer",
        price: 32.00,
        image: "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        type: ["oily", "combination", "acne"]
    },
    {
        id: 4,
        name: "SPF 50 Sunscreen",
        price: 35.00,
        image: "https://images.unsplash.com/photo-1556228579-2c6c2d57c75d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        type: ["all"]
    },
    {
        id: 5,
        name: "Gentle Toner",
        price: 26.00,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        type: ["sensitive", "dry", "normal"]
    },
    {
        id: 6,
        name: "Retinol Night Cream",
        price: 48.00,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        type: ["aging", "acne", "dullness"]
    }
];

// Shopping Cart
let cart = [];
let cartCount = 0;

// DOM Elements
const productContainer = document.querySelector('.product-container');
const cartIcon = document.querySelector('.cart-icon');
const cartModal = document.querySelector('.cart-modal');
const closeCart = document.querySelector('.close-cart');
const cartItems = document.querySelector('.cart-items');
const cartTotal = document.getElementById('cartTotal');
const cartCountElement = document.querySelector('.cart-count');

// Quiz Elements
const quizOptions = document.querySelectorAll('.quiz-option');
const quizQuestions = document.querySelectorAll('.quiz-question');
const quizResult = document.getElementById('quizResult');
const resultText = document.getElementById('resultText');
const recommendedProducts = document.getElementById('recommendedProducts');
const restartQuiz = document.getElementById('restartQuiz');
const progressFill = document.querySelector('.progress-fill');
const progressText = document.querySelector('.progress-text');

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Initialize the website
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    setupEventListeners();
    updateCartCount();
});

// Load Products
function loadProducts() {
    productContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h3>${product.name}</h3>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <button class="btn add-to-cart" data-id="${product.id}">Add to Cart</button>
        `;
        productContainer.appendChild(productCard);
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Add to Cart buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
        }
        
        if (e.target.classList.contains('remove-from-cart')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            removeFromCart(productId);
        }
        
        if (e.target.classList.contains('decrease-quantity')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            updateQuantity(productId, -1);
        }
        
        if (e.target.classList.contains('increase-quantity')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            updateQuantity(productId, 1);
        }
    });
    
    // Cart Modal
    cartIcon.addEventListener('click', () => {
        cartModal.classList.add('active');
        updateCartDisplay();
    });
    
    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });
    
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });
    
    // Mobile Menu
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    
    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                navLinks.classList.remove('active');
            }
        });
    });
    
    // Quiz Functionality
    setupQuiz();
}

// Shopping Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    cartCount++;
    updateCartCount();
    
    // Show confirmation
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    updateCartCount();
    updateCartDisplay();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            cartCount += change;
            updateCartCount();
            updateCartDisplay();
        }
    }
}

function updateCartCount() {
    cartCountElement.textContent = cartCount;
}

function updateCartDisplay() {
    cartItems.innerHTML = '';
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)} × ${item.quantity}</p>
            </div>
            <div class="cart-item-actions">
                <button class="decrease-quantity" data-id="${item.id}">-</button>
                <span>${item.quantity}</span>
                <button class="increase-quantity" data-id="${item.id}">+</button>
                <button class="remove-from-cart" data-id="${item.id}">×</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.textContent = total.toFixed(2);
}

// Quiz Functions
function setupQuiz() {
    let userSelections = [];
    let currentQuestion = 1;
    
    quizOptions.forEach(option => {
        option.addEventListener('click', () => {
            const skinType = option.getAttribute('data-type');
            userSelections.push(skinType);
            
            if (currentQuestion === 1) {
                // Move to question 2
                document.getElementById('question1').classList.remove('active');
                document.getElementById('question2').classList.add('active');
                progressFill.style.width = '100%';
                progressText.textContent = 'Step 2 of 2';
                currentQuestion = 2;
            } else {
                // Show results
                document.getElementById('question2').classList.remove('active');
                showQuizResults(userSelections);
                quizResult.classList.add('active');
            }
        });
    });
    
    restartQuiz.addEventListener('click', () => {
        userSelections = [];
        currentQuestion = 1;
        quizResult.classList.remove('active');
        document.getElementById('question1').classList.add('active');
        progressFill.style.width = '50%';
        progressText.textContent = 'Step 1 of 2';
        recommendedProducts.innerHTML = '';
    });
}

function showQuizResults(selections) {
    // Simple recommendation logic
    const skinTypes = selections.join(',');
    let recommended = [];
    
    if (skinTypes.includes('dry') || skinTypes.includes('sensitive')) {
        recommended = products.filter(p => p.type.includes('dry') || p.type.includes('sensitive'));
    } else if (skinTypes.includes('oily') || skinTypes.includes('acne')) {
        recommended = products.filter(p => p.type.includes('oily') || p.type.includes('acne'));
    } else if (skinTypes.includes('aging')) {
        recommended = products.filter(p => p.type.includes('aging'));
    } else {
        recommended = products.filter(p => p.type.includes('normal') || p.type.includes('all'));
    }
    
    // Remove duplicates
    recommended = [...new Set(recommended)];
    
    resultText.textContent = `Based on your answers (${selections.join(', ')}), we recommend:`;
    
    recommendedProducts.innerHTML = '';
    recommended.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h3>${product.name}</h3>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <button class="btn add-to-cart" data-id="${product.id}">Add to Cart</button>
        `;
        recommendedProducts.appendChild(productCard);
    });
}

// Notification System
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: var(--primary-color);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: var(--shadow);
        z-index: 3000;
        animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2s forwards;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2300);
}

// Add CSS animations for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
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
            transform: translateX(0);