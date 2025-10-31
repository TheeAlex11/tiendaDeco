// Loading Screen
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
    }, 1500);
});

const products = [
    { id: 1, name: 'Lámpara Moderna', price: 89.99, icon: 'fa-lightbulb', description: 'Iluminación elegante y contemporánea' },
    { id: 2, name: 'Sofá Minimalista', price: 599.99, icon: 'fa-couch', description: 'Comodidad y estilo en tu sala' },
    { id: 3, name: 'Espejo Decorativo', price: 129.99, icon: 'fa-glasses', description: 'Amplía tu espacio con elegancia' },
    { id: 4, name: 'Plantas Premium', price: 45.99, icon: 'fa-leaf', description: 'Dale vida a tu hogar' },
    { id: 5, name: 'Cuadro Artístico', price: 159.99, icon: 'fa-image', description: 'Arte contemporáneo para tus paredes' },
    { id: 6, name: 'Alfombra Luxury', price: 249.99, icon: 'fa-chess-board', description: 'Suavidad bajo tus pies' },
    { id: 7, name: 'Jarrón Elegante', price: 79.99, icon: 'fa-info', description: 'Toque final perfecto' },
    { id: 8, name: 'Cojines Designer', price: 39.99, icon: 'fa-bed', description: 'Confort y estilo combinados' },
    { id: 9, name: 'Mesa de Centro', price: 299.99, icon: 'fa-table', description: 'Funcionalidad y diseño' },
    { id: 10, name: 'Lámpara de Pie', price: 149.99, icon: 'fa-lightbulb', description: 'Iluminación ambiental perfecta' },
    { id: 11, name: 'Estantería Moderna', price: 199.99, icon: 'fa-book-open', description: 'Organización con estilo' },
    { id: 12, name: 'Reloj de Pared', price: 69.99, icon: 'fa-clock', description: 'Elegancia atemporal' }
];

let cart = [];
let currentUser = null;
let registeredUsers = [];
let filteredProducts = [...products];

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const filterInfo = document.getElementById('filterInfo');
    
    if (filteredProducts.length === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <i class="fa-duotone fa-solid fa-search"></i>
                <h3>No se encontraron productos</h3>
                <p>Intenta con otros términos de búsqueda</p>
            </div>
        `;
        filterInfo.textContent = '';
    } else {
        grid.innerHTML = filteredProducts.map(product => `
            <div class="product-card glass">
                <div class="product-image">
                    <i class="fa-duotone fa-solid ${product.icon}"></i>
                </div>
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-description">${product.description}</div>
                    <div class="product-footer">
                        <div class="product-price">€${product.price}</div>
                        <button class="add-to-cart" onclick="addToCart(${product.id})">
                            <i class="fa-duotone fa-solid fa-plus"></i> Agregar
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        
        const searchTerm = document.getElementById('searchInput').value;
        if (searchTerm) {
            filterInfo.textContent = `Mostrando ${filteredProducts.length} resultado${filteredProducts.length !== 1 ? 's' : ''} para "${searchTerm}"`;
        } else {
            filterInfo.textContent = '';
        }
    }
}

function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (searchTerm === '') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }
    
    renderProducts();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartCount();
    showNotification('<i class="fa-duotone fa-solid fa-check-circle"></i> Producto agregado al carrito', 'success');
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

function openCart() {
    const modal = document.getElementById('cartModal');
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fa-duotone fa-solid fa-shopping-cart"></i>
                <h3>Tu carrito está vacío</h3>
                <p>Agrega productos para comenzar tu compra</p>
            </div>
        `;
    } else {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartItems.innerHTML = `
            ${cart.map(item => `
                <div class="cart-item glass">
                    <div class="cart-item-icon">
                        <i class="fa-duotone fa-solid ${item.icon}"></i>
                    </div>
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">€${item.price}</div>
                    </div>
                    <div class="cart-item-actions">
                        <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">
                            <i class="fa-duotone fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('')}
            <div class="cart-total glass">
                <div class="total-label">Total</div>
                <div class="total-amount">€${total.toFixed(2)}</div>
            </div>
            <button class="checkout-btn" onclick="checkout()">
                <i class="fa-duotone fa-solid fa-credit-card"></i> Finalizar Compra
            </button>
        `;
    }
    
    modal.classList.add('active');
}

function closeCart() {
    document.getElementById('cartModal').classList.remove('active');
}

function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity++;
        updateCartCount();
        openCart();
    }
}

function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item && item.quantity > 1) {
        item.quantity--;
        updateCartCount();
        openCart();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    openCart();
    showNotification('<i class="fa-duotone fa-solid fa-trash"></i> Producto eliminado del carrito', 'info');
}

function checkout() {
    if (!currentUser) {
        closeCart();
        openAuth();
        showNotification('<i class="fa-duotone fa-solid fa-info-circle"></i> Por favor inicia sesión para continuar', 'warning');
        return;
    }
    showNotification('<i class="fa-duotone fa-solid fa-check-circle"></i> ¡Compra realizada con éxito!', 'success');
    cart = [];
    updateCartCount();
    closeCart();
}

function openAuth() {
    if (currentUser) {
        openAccount();
    } else {
        document.getElementById('authModal').classList.add('active');
    }
}

function closeAuth() {
    document.getElementById('authModal').classList.remove('active');
}

function showRegister() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.getElementById('authTitle').textContent = 'Crear Cuenta';
}

function showLogin() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('authTitle').textContent = 'Iniciar Sesión';
}

function login() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        showNotification('<i class="fa-duotone fa-solid fa-exclamation-circle"></i> Por favor completa todos los campos', 'error');
        return;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('<i class="fa-duotone fa-solid fa-exclamation-circle"></i> Por favor ingresa un email válido', 'error');
        return;
    }

    // Buscar usuario registrado
    const user = registeredUsers.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = { name: user.name, email: user.email };
        updateAuthUI();
        closeAuth();
        showNotification('<i class="fa-duotone fa-solid fa-check-circle"></i> ¡Bienvenido de nuevo, ' + user.name + '!', 'success');
        // Limpiar formulario
        document.getElementById('loginEmail').value = '';
        document.getElementById('loginPassword').value = '';
    } else {
        showNotification('<i class="fa-duotone fa-solid fa-times-circle"></i> Email o contraseña incorrectos', 'error');
    }
}

function register() {
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    
    if (!name || !email || !password) {
        showNotification('<i class="fa-duotone fa-solid fa-exclamation-circle"></i> Por favor completa todos los campos', 'error');
        return;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('<i class="fa-duotone fa-solid fa-exclamation-circle"></i> Por favor ingresa un email válido', 'error');
        return;
    }

    // Validar longitud de contraseña
    if (password.length < 6) {
        showNotification('<i class="fa-duotone fa-solid fa-exclamation-circle"></i> La contraseña debe tener al menos 6 caracteres', 'error');
        return;
    }

    // Verificar si el usuario ya existe
    if (registeredUsers.find(u => u.email === email)) {
        showNotification('<i class="fa-duotone fa-solid fa-exclamation-circle"></i> Este email ya está registrado', 'error');
        return;
    }

    // Registrar usuario
    registeredUsers.push({ name, email, password });
    currentUser = { name, email };
    updateAuthUI();
    closeAuth();
    showNotification('<i class="fa-duotone fa-solid fa-check-circle"></i> ¡Cuenta creada con éxito, ' + name + '!', 'success');
    
    // Limpiar formulario
    document.getElementById('registerName').value = '';
    document.getElementById('registerEmail').value = '';
    document.getElementById('registerPassword').value = '';
    
    // Volver a mostrar el formulario de login para próxima vez
    setTimeout(() => showLogin(), 500);
}

function logout() {
    currentUser = null;
    updateAuthUI();
    closeAccount();
    showNotification('<i class="fa-duotone fa-solid fa-sign-out-alt"></i> Sesión cerrada', 'info');
}

function updateAuthUI() {
    const authBtn = document.getElementById('authBtn');
    const authBtnText = document.getElementById('authBtnText');
    
    if (currentUser) {
        authBtnText.textContent = currentUser.name;
    } else {
        authBtnText.textContent = 'Iniciar Sesión';
    }
}

function openAccount() {
    const modal = document.getElementById('accountModal');
    const userInfo = document.getElementById('userInfo');
    
    userInfo.innerHTML = `
        <div style="font-size: 48px; margin-bottom: 15px;">
            <i class="fa-duotone fa-solid fa-user-circle" style="color: #8a2be2;"></i>
        </div>
        <div class="user-name">${currentUser.name}</div>
        <div class="user-email"><i class="fa-duotone fa-solid fa-envelope"></i> ${currentUser.email}</div>
    `;
    
    modal.classList.add('active');
}

function closeAccount() {
    document.getElementById('accountModal').classList.remove('active');
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function showSection(section) {
    showNotification(`<i class="fa-duotone fa-solid fa-info-circle"></i> Navegando a: ${section}`, 'info');
}

// Event listener para búsqueda con Enter
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('searchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchProducts();
        }
    });
});

renderProducts();