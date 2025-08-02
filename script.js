// Product data
const products = [
    {
        id: 1,
        name: "Classic Cotton Shirt",
        category: "shirts",
        price: 29.99,
        stock: 15,
        // image: "👔",
        Image: "https://media.e-valy.com/cms/products/images/c0f0e02d-9c51-4bce-8798-288992e604ba",
        description: "Comfortable cotton shirt perfect for any occasion"
    },
    {
        id: 2,
        name: "Casual T-Shirt",
        category: "shirts",
        price: 19.99,
        stock: 25,
        // image: "👕",
        Image: "https://worg.org.in/wp-content/uploads/2023/10/a4884c0d-a36e-47cb-9805-206bc24f7022_1259531-originnm80prcnt.jpg",
        description: "Soft and breathable casual t-shirt"
    },
    {
        id: 3,
        name: "Formal Dress Pants",
        category: "pants",
        price: 49.99,
        stock: 8,
        // image: "👖",
        Image: "https://img.lazcdn.com/g/p/3b83d868bd07dae42eb6ca977103d27b.jpg_720x720q80.jpg",
        description: "Elegant dress pants for formal occasions"
    },
    {
        id: 4,
        name: "Denim Jeans",
        category: "pants",
        price: 39.99,
        stock: 12,
        // image: "👖",
        Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmFvbFG_rKu5xqBl8s-LySpYohDS94MHVSAQ&s",
        description: "Classic denim jeans with perfect fit"
    },
    {
        id: 5,
        name: "Silk Saree",
        category: "sarees",
        price: 89.99,
        stock: 5,
        // image: "🥻",
        Image: "https://images.meesho.com/images/products/401449386/bloss_512.jpg",
        description: "Beautiful silk saree with intricate designs"
    },
    {
        id: 6,
        name: "Cotton Saree",
        category: "sarees",
        price: 45.99,
        stock: 10,
        // image: "🥻",
        Image: "https://5.imimg.com/data5/NC/IE/RY/ANDROID-17891763/product-jpeg-500x500.jpg",
        description: "Comfortable cotton saree for daily wear"
    },
    {
        id: 7,
        name: "Designer Lehenga",
        category: "lehengas",
        price: 199.99,
        stock: 3,
        // image: "👗",
        Image: "https://www.bookeventz.com/blog/wp-content/uploads/2021/05/maroon-wedding-lehenga.jpg",
        description: "Stunning three-piece designer lehenga"
    },
    {
        id: 8,
        name: "Wedding Lehenga",
        category: "lehengas",
        price: 299.99,
        stock: 2,
        // image: "👗",
        Image: "https://getethnic.com/wp-content/uploads/2021/12/blue-bridal-lehenga-wedding7.jpg",
        description: "Luxurious wedding lehenga with heavy embroidery"
    },
    {
        id: 9,
        name: "Polo Shirt",
        category: "shirts",
        price: 34.99,
        stock: 18,
        // image: "👔",
        Image: "https://img.joomcdn.net/ab45864e581892203ccc6ff668bc68d6be93a214_original.jpeg",
        description: "Classic polo shirt for smart casual look"
    },
    {
        id: 10,
        name: "Chinos",
        category: "pants",
        price: 42.99,
        stock: 14,
        // image: "👖",
        Image: "https://www.politix.com.au/on/demandware.static/-/Library-Sites-PolitixSharedLibrary/default/dwdde34757/images/Blog/2020/12%20December/Chinos-Guide/Chinos%20Men%27s%20Fashion%20Mobile%20Baby%20Blue.jpg",
        description: "Versatile chino pants for any occasion"
    },
    {
        id: 11,
        name: "Party Saree",
        category: "sarees",
        price: 65.99,
        stock: 7,
        // image: "🥻",
        Image: "https://stimg.b-cdn.net/images/800/data/2022y/October/35879/Party%20Wear%20Violet%20Sequins%20Work%20Silk%20Saree-SALSASTYLE-7401.jpg",
        description: "Elegant party wear saree with sequins"
    },
    {
        id: 12,
        name: "Festive Lehenga",
        category: "lehengas",
        price: 149.99,
        stock: 4,
        // image: "👗",
        Image: "https://www.fabfunda.com/product-img/festive-wear-green-rayon-navra-1718629271.jpeg",
        description: "Beautiful festive lehenga with mirror work"
    }
];

// Shopping cart
let cart = [];
let currentFilter = 'all';

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    updateCartCount();
    
    // Add smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Handle form submissions
    document.querySelector('.contact-form').addEventListener('submit', handleContactForm);
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('signupForm').addEventListener('submit', handleSignup);
});

// Display products
function displayProducts(productsToShow) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-category', product.category);

    const stockClass = product.stock === 0 ? 'out-of-stock' : 
                      product.stock < 5 ? 'low-stock' : '';
    
    const stockText = product.stock === 0 ? 'Out of Stock' : 
                     product.stock < 5 ? `Only ${product.stock} left` : 
                     `${product.stock} in stock`;

    card.innerHTML = `
        <div class="product-image"><img src="${product.Image}" alt="${product.name}"></div>
        <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-price">$${product.price}</div>
            <div class="product-stock ${stockClass}">${stockText}</div>
            <button class="add-to-cart" onclick="addToCart(${product.id})" 
                    ${product.stock === 0 ? 'disabled' : ''}>
                ${product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
        </div>
    `;

    return card;
}

// Filter products
function filterProducts(category) {
    currentFilter = category;
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter and display products
    const filteredProducts = category === 'all' ? 
        products : 
        products.filter(product => product.category === category);
    
    displayProducts(filteredProducts);
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || product.stock === 0) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity++;
        } else {
            alert('Sorry, not enough stock available!');
            return;
        }
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    // Update product stock
    product.stock--;
    
    updateCartCount();
    updateCartDisplay();
    displayProducts(currentFilter === 'all' ? products : 
                   products.filter(p => p.category === currentFilter));
    
    // Show success message
    showNotification('Product added to cart!');
}

// Remove from cart
function removeFromCart(productId) {
    const cartItemIndex = cart.findIndex(item => item.id === productId);
    if (cartItemIndex === -1) return;

    const cartItem = cart[cartItemIndex];
    const product = products.find(p => p.id === productId);
    
    // Restore stock
    product.stock += cartItem.quantity;
    
    // Remove from cart
    cart.splice(cartItemIndex, 1);
    
    updateCartCount();
    updateCartDisplay();
    displayProducts(currentFilter === 'all' ? products : 
                   products.filter(p => p.category === currentFilter));
}

// Update cart count
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Update cart display
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = '0.00';
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>Quantity: ${item.quantity}</p>
                <div class="cart-item-price">$${itemTotal.toFixed(2)}</div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        cartItems.appendChild(cartItem);
    });

    cartTotal.textContent = total.toFixed(2);
}

// Toggle cart sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    
    cartSidebar.classList.toggle('open');
    overlay.classList.toggle('open');
    
    if (cartSidebar.classList.contains('open')) {
        updateCartDisplay();
    }
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Thank you for your order! Total: $${total.toFixed(2)}\n\nYour order will be processed shortly.`);
    
    // Clear cart
    cart = [];
    updateCartCount();
    updateCartDisplay();
    toggleCart();
}

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    const overlay = document.getElementById('overlay');
    
    modal.classList.add('open');
    overlay.classList.add('open');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    const overlay = document.getElementById('overlay');
    
    modal.classList.remove('open');
    overlay.classList.remove('open');
}

// Switch auth tabs
function switchTab(tab) {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => btn.classList.remove('active'));
    
    if (tab === 'login') {
        loginForm.classList.remove('hidden');
        signupForm.classList.add('hidden');
        tabBtns[0].classList.add('active');
    } else {
        loginForm.classList.add('hidden');
        signupForm.classList.remove('hidden');
        tabBtns[1].classList.add('active');
    }
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
    const password = formData.get('password') || e.target.querySelector('input[type="password"]').value;
    
    // Simple validation (in real app, this would be server-side)
    if (email && password) {
        alert('Login successful!');
        closeModal('loginModal');
        
        // Update login button to show user
        const loginBtn = document.querySelector('.login-btn');
        loginBtn.innerHTML = '<i class="fas fa-user"></i> Welcome!';
    } else {
        alert('Please fill in all fields');
    }
}

// Handle signup
function handleSignup(e) {
    e.preventDefault();
    const inputs = e.target.querySelectorAll('input');
    const name = inputs[0].value;
    const email = inputs[1].value;
    const password = inputs[2].value;
    const confirmPassword = inputs[3].value;
    
    if (!name || !email || !password || !confirmPassword) {
        alert('Please fill in all fields');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    alert('Account created successfully!');
    closeModal('loginModal');
    
    // Update login button
    const loginBtn = document.querySelector('.login-btn');
    loginBtn.innerHTML = '<i class="fas fa-user"></i> Welcome!';
}

// Handle contact form
function handleContactForm(e) {
    e.preventDefault();
    const inputs = e.target.querySelectorAll('input, textarea');
    const name = inputs[0].value;
    const email = inputs[1].value;
    const message = inputs[2].value;
    
    if (name && email && message) {
        alert('Thank you for your message! We will get back to you soon.');
        e.target.reset();
    } else {
        alert('Please fill in all fields');
    }
}

// Mobile menu toggle
function toggleMobileMenu() {
    const nav = document.querySelector('.nav');
    nav.style.display = nav.style.display === 'block' ? 'none' : 'block';
}

// Scroll to products
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({
        behavior: 'smooth'
    });
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Close cart/modal when clicking overlay
document.getElementById('overlay').addEventListener('click', function() {
    const cartSidebar = document.getElementById('cartSidebar');
    const modals = document.querySelectorAll('.modal');
    
    if (cartSidebar.classList.contains('open')) {
        toggleCart();
    }
    
    modals.forEach(modal => {
        if (modal.classList.contains('open')) {
            modal.classList.remove('open');
        }
    });
    
    this.classList.remove('open');
});

// Handle window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        document.querySelector('.nav').style.display = '';
    }
});