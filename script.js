// Product Database with Indian Prices and Real Images
const products = [
    {
        id: 1,
        title: "Wireless Bluetooth Headphones",
        category: "electronics",
        price: 4499,
        originalPrice: 6499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
        rating: 4.5,
        ratingCount: 328,
        description: "Premium wireless headphones with noise cancellation, 30-hour battery life, and comfortable padding. Perfect for music lovers and professionals.",
        badge: "discount"
    },
    {
        id: 2,
        title: "4K Webcam Pro",
        category: "electronics",
        price: 7499,
        originalPrice: 9999,
        image: "https://images.unsplash.com/photo-1598720032676-41b49a4e49a3?w=300&h=300&fit=crop",
        rating: 4.8,
        ratingCount: 245,
        description: "Ultra HD 4K webcam with auto-focus, built-in microphone, and wide 90° field of view. Ideal for streaming and video conferencing.",
        badge: "discount"
    },
    {
        id: 3,
        title: "Smart Watch Ultra",
        category: "electronics",
        price: 12499,
        originalPrice: 14999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
        rating: 4.6,
        ratingCount: 512,
        description: "Advanced fitness tracker with heart rate monitor, GPS, water resistance up to 50m, and 7-day battery life.",
        badge: "discount"
    },
    {
        id: 4,
        title: "Running Shoes Pro",
        category: "fashion",
        price: 6499,
        originalPrice: 8499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop",
        rating: 4.7,
        ratingCount: 189,
        description: "Comfortable running shoes with gel cushioning, breathable mesh upper, and durable rubber sole. Perfect for daily workouts.",
        badge: "discount"
    },
    {
        id: 5,
        title: "Cotton T-Shirt Classic",
        category: "fashion",
        price: 1299,
        originalPrice: 1799,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
        rating: 4.4,
        ratingCount: 156,
        description: "100% premium cotton t-shirt in multiple colors. Comfortable fit, easy care, and eco-friendly. Great for everyday wear.",
        badge: "new"
    },
    {
        id: 6,
        title: "Denim Jacket Premium",
        category: "fashion",
        price: 3999,
        originalPrice: 4999,
        image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=300&h=300&fit=crop",
        rating: 4.5,
        ratingCount: 203,
        description: "Classic denim jacket made from high-quality cotton blend. Versatile style, multiple pockets, and long-lasting durability.",
        badge: "new"
    },
    {
        id: 7,
        title: "Coffee Maker Deluxe",
        category: "home",
        price: 2999,
        originalPrice: 3999,
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=300&h=300&fit=crop",
        rating: 4.6,
        ratingCount: 421,
        description: "Programmable coffee maker with thermal carafe, brew strength control, and automatic shutoff. Makes perfect coffee every time.",
        badge: "discount"
    },
    {
        id: 8,
        title: "LED Desk Lamp Smart",
        category: "home",
        price: 2249,
        originalPrice: 2999,
        image: "https://images.unsplash.com/photo-1565636192335-14f57687fc10?w=300&h=300&fit=crop",
        rating: 4.7,
        ratingCount: 378,
        description: "Smart LED desk lamp with adjustable color temperature, USB charging port, and memory function. Energy-efficient and stylish.",
        badge: "new"
    },
    {
        id: 9,
        title: "Yoga Mat Premium",
        category: "sports",
        price: 1749,
        originalPrice: 2499,
        image: "https://images.unsplash.com/photo-1592432695297-e1e1d64d35fc?w=300&h=300&fit=crop",
        rating: 4.8,
        ratingCount: 267,
        description: "Non-slip yoga mat with premium cushioning, lightweight, and easy to carry. Perfect for yoga, pilates, and floor exercises.",
        badge: "discount"
    },
    {
        id: 10,
        title: "Dumbbells Set",
        category: "sports",
        price: 4499,
        originalPrice: 6499,
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&h=300&fit=crop",
        rating: 4.9,
        ratingCount: 334,
        description: "Adjustable dumbbell set with 5 different weights. Perfect for home workouts, strength training, and muscle building.",
        badge: "discount"
    },
    {
        id: 11,
        title: "Portable Speaker Bluetooth",
        category: "electronics",
        price: 2749,
        originalPrice: 3749,
        image: "https://images.unsplash.com/photo-1589003077984-894e133814c9?w=300&h=300&fit=crop",
        rating: 4.6,
        ratingCount: 198,
        description: "Waterproof Bluetooth speaker with 360° sound, 12-hour battery, and built-in microphone. Great for outdoor adventures.",
        badge: "new"
    },
    {
        id: 12,
        title: "Canvas Backpack",
        category: "fashion",
        price: 1999,
        originalPrice: 2749,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop",
        rating: 4.5,
        ratingCount: 145,
        description: "Durable canvas backpack with laptop compartment, waterproof coating, and ergonomic straps. Ideal for school and travel.",
        badge: "discount"
    }
];

// Cart Array
let cart = [];
let currentUser = null;
let currentProduct = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    try {
        console.log('script.js: DOMContentLoaded');
        // Ensure display name is set on the login page (uses localStorage)
        ensureDisplayName();
        loadProducts();
        setupEventListeners();
    } catch (err) {
        if (window && typeof window.showErrorOverlay === 'function') {
            window.showErrorOverlay('Initialization error:\n' + (err && err.stack ? err.stack : String(err)));
        } else {
            console.error('Initialization error', err);
            alert('Initialization error: ' + (err && err.message ? err.message : String(err)));
        }
    }
});

// Display name helpers: stores a custom display name and sets `.logo` text
function ensureDisplayName() {
    try {
        // Force the display name to "TJ COMPANY" and persist it.
        const forced = 'TJ COMPANY';
        localStorage.setItem('displayName', forced);
        setLogoName(forced);
    } catch (e) {
        // Fallback if localStorage not available
        setLogoName('TJ COMPANY');
    }
}

function setLogoName(name) {
    const els = document.querySelectorAll('.logo');
    els.forEach(el => { el.textContent = name; });
}

// Setup Event Listeners
function setupEventListeners() {
    try {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) loginForm.addEventListener('submit', handleLogin);

        const signupForm = document.getElementById('signupForm');
        if (signupForm) signupForm.addEventListener('submit', handleSignup);

        const checkoutForm = document.getElementById('checkoutForm');
        if (checkoutForm) checkoutForm.addEventListener('submit', handleCheckout);

        const searchInput = document.getElementById('searchInput');
        if (searchInput) searchInput.addEventListener('input', filterProducts);
    } catch (err) {
        if (window && typeof window.showErrorOverlay === 'function') {
            window.showErrorOverlay('Event listener setup error:\n' + (err && err.stack ? err.stack : String(err)));
        } else {
            console.error('Event listener setup error', err);
        }
    }
}

// Login Handler
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (email && password) {
        currentUser = {
            email: email,
            name: email.split('@')[0]
        };
        showStorePage();
        document.getElementById('loginModal').classList.remove('active');
    }
}

// Signup Handler
function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirm = document.getElementById('signup-confirm').value;
    
    if (password !== confirm) {
        alert('Passwords do not match!');
        return;
    }
    
    if (email && password && name) {
        currentUser = {
            email: email,
            name: name
        };
        showStorePage();
        document.getElementById('signupModal').classList.remove('active');
    }
}

// Show Store Page
function showStorePage() {
    document.getElementById('storePage').classList.add('active');
    document.getElementById('loginModal').classList.remove('active');
}

// Toggle Signup
function toggleSignup() {
    document.getElementById('loginModal').classList.toggle('active');
    document.getElementById('signupModal').classList.toggle('active');
}

// Logout
function logout() {
    currentUser = null;
    cart = [];
    document.getElementById('storePage').classList.remove('active');
    document.getElementById('loginModal').classList.add('active');
    document.getElementById('signupModal').classList.remove('active');
    document.getElementById('signupForm').reset();
    document.getElementById('loginForm').reset();
    updateCartCount();
}

// Load Products
function loadProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';
    
    products.forEach(product => {
        const card = createProductCard(product);
        grid.appendChild(card);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const badgeHTML = product.badge === 'discount' 
        ? `<div class="discount-badge">-${Math.round((1 - product.price / product.originalPrice) * 100)}%</div>`
        : `<div class="new-badge">NEW</div>`;
    
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    
    card.innerHTML = `
        <div class="product-image" onclick="openProductModal(${product.id})">
            <img src="${product.image}" alt="${product.title}">
            ${badgeHTML}
        </div>
        <div class="product-content">
            <div class="product-category">${product.category}</div>
            <h3 class="product-title">${product.title}</h3>
            <div class="product-rating">
                <span class="stars">${stars}</span>
                <span class="rating-count">(${product.ratingCount})</span>
            </div>
            <div class="product-price">
                <span class="price">₹${product.price.toLocaleString('en-IN')}</span>
                <span class="original-price">₹${product.originalPrice.toLocaleString('en-IN')}</span>
            </div>
            <div class="product-actions">
                <button class="btn-add-cart" onclick="addToCart(${product.id})">🛒 Add</button>
                <button class="btn-buy-now" onclick="buyNow(${product.id})">⚡ Buy</button>
                <button class="btn-wishlist" onclick="toggleWishlist(event)">♡</button>
            </div>
        </div>
    `;
    
    return card;
}

// Open Product Modal
function openProductModal(productId) {
    currentProduct = products.find(p => p.id === productId);
    if (!currentProduct) return;
    
    const stars = '★'.repeat(Math.floor(currentProduct.rating)) + '☆'.repeat(5 - Math.floor(currentProduct.rating));
    
    document.getElementById('modalImage').src = currentProduct.image;
    document.getElementById('modalTitle').textContent = currentProduct.title;
    document.getElementById('modalRating').textContent = stars;
    document.getElementById('modalRatingCount').textContent = `(${currentProduct.ratingCount} reviews)`;
    document.getElementById('modalDescription').textContent = currentProduct.description;
    document.getElementById('modalPrice').textContent = `₹${currentProduct.price.toLocaleString('en-IN')}`;
    document.getElementById('modalOriginalPrice').textContent = `₹${currentProduct.originalPrice.toLocaleString('en-IN')}`;
    document.getElementById('quantityInput').value = 1;
    
    document.getElementById('productModal').classList.add('active');
}

// Close Product Modal
function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
    currentProduct = null;
}

// Increase Quantity
function increaseQuantity() {
    const input = document.getElementById('quantityInput');
    if (input.value < 10) {
        input.value = parseInt(input.value) + 1;
    }
}

// Decrease Quantity
function decreaseQuantity() {
    const input = document.getElementById('quantityInput');
    if (input.value > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

// Add to Cart from Modal
function addToCartFromModal() {
    if (currentProduct) {
        const quantity = parseInt(document.getElementById('quantityInput').value);
        addToCartItem(currentProduct.id, quantity);
        closeProductModal();
    }
}

// Buy Now from Modal (Direct Checkout)
function buyNowFromModal() {
    if (currentProduct) {
        const quantity = parseInt(document.getElementById('quantityInput').value);
        // Place order immediately for the selected item
        cart = [];
        closeProductModal();
        placeOrderNow(currentProduct.id, quantity);
    }
}

// Add to Cart
function addToCart(productId, quantity = 1) {
    addToCartItem(productId, quantity);
}

// Buy Now (Direct Checkout)
function buyNow(productId) {
    // Place order immediately for this single item (Buy Now flow)
    placeOrderNow(productId, 1);
}

// Place order now: show checkout summary then finalize the order automatically
function placeOrderNow(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Clear cart and add selected item
    cart = [];
    cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: quantity
    });

    updateCartCount();
    updateCartDisplay();

    // Show checkout modal with details
    showCheckout();

    // Simulate a quick processing delay, then finalize the order
    setTimeout(() => {
        finalizeOrder();
    }, 900);
}

// Finalize order: simulate successful order placement and clear cart
function finalizeOrder() {
    // In a real app, you'd send the order to the server here.
    alert('Order placed successfully! Thank you for your purchase.');
    cart = [];
    updateCartCount();
    updateCartDisplay();
    closeCheckout();
    showNotification('Order placed successfully!');
}

// Add to Cart Item
function addToCartItem(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    updateCartCount();
    updateCartDisplay();
    
    // Show notification
    showNotification('Added to cart!');
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Toggle Cart
function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('active');
}

// Update Cart Display
function updateCartDisplay() {
    const cartItemsDiv = document.getElementById('cartItems');
    const cartTotalSpan = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        cartTotalSpan.textContent = '₹0';
        return;
    }
    
    cartItemsDiv.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')} each</div>
                <div class="cart-item-quantity">
                    <button onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <div class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</div>
            </div>
        `;
        cartItemsDiv.appendChild(cartItem);
    });
    
    cartTotalSpan.textContent = `₹${total.toLocaleString('en-IN')}`;
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartDisplay();
            updateCartCount();
        }
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
    updateCartCount();
}

// Update Cart Count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    toggleCart();
    showCheckout();
}

// Show Checkout
function showCheckout() {
    const summaryItems = document.getElementById('summaryItems');
    const summaryTotal = document.getElementById('summaryTotal');
    
    summaryItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const summaryItem = document.createElement('div');
        summaryItem.className = 'summary-item';
        summaryItem.innerHTML = `
            <span class="summary-item-name">${item.title} x${item.quantity}</span>
            <span class="summary-item-price">₹${itemTotal.toLocaleString('en-IN')}</span>
        `;
        summaryItems.appendChild(summaryItem);
    });
    
    summaryTotal.textContent = `₹${total.toLocaleString('en-IN')}`;
    document.getElementById('checkoutModal').classList.add('active');
}

// Close Checkout
function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('active');
}

// Handle Checkout
function handleCheckout(e) {
    e.preventDefault();
    
    alert('Order placed successfully! Thank you for your purchase.\n\nOrder confirmation has been sent to your email.');
    
    cart = [];
    updateCartCount();
    updateCartDisplay();
    closeCheckout();
    showNotification('Order placed successfully!');
}

// Filter Products
function filterProducts() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;
    const sortFilter = document.getElementById('sortFilter').value;
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    let filtered = products.filter(product => {
        // Category filter
        if (categoryFilter && product.category !== categoryFilter) {
            return false;
        }
        
        // Price filter
        if (priceFilter) {
            const [min, max] = priceFilter.split('-').map(Number);
            if (max === undefined) {
                if (product.price < min) return false;
            } else {
                if (product.price < min || product.price > max) return false;
            }
        }
        
        // Search filter
        if (searchTerm && !product.title.toLowerCase().includes(searchTerm) && 
            !product.description.toLowerCase().includes(searchTerm)) {
            return false;
        }
        
        return true;
    });
    
    // Sort
    if (sortFilter === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortFilter === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortFilter === 'newest') {
        filtered.sort((a, b) => b.id - a.id);
    }
    
    // Display filtered products
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';
    
    if (filtered.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 50px; color: #999;">No products found</div>';
        return;
    }
    
    filtered.forEach(product => {
        const card = createProductCard(product);
        grid.appendChild(card);
    });
}

// Toggle Wishlist
function toggleWishlist(e) {
    e.target.style.color = e.target.style.color === 'red' ? 'black' : 'red';
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
