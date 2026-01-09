// Datos de productos CON TUS IMÁGENES
const products = [
    {
        id: 1,
        name: "Playera Diseño Exclusivo 1",
        price: 349.99,
        description: "Diseño único en algodón 100% premium",
        image: "fotos para la pagina web/WhatsApp Image 2026-01-09 at 1.43.57 AM.jpeg"
    },
    {
        id: 2,
        name: "Playera Diseño Exclusivo 2",
        price: 379.99,
        description: "Corte moderno con detalles especiales",
        image: "fotos para la pagina web/WhatsApp Image 2026-01-09 at 1.43.56 AM.jpeg"
    },
    {
        id: 3,
        name: "Playera Diseño Exclusivo 3",
        price: 399.99,
        description: "Estilo contemporáneo con acabados únicos",
        image: "fotos para la pagina web/WhatsApp Image 2026-01-09 at 1.43.56 AM (1).jpeg"
    },
    {
        id: 4,
        name: "Playera Técnica Premium",
        price: 429.99,
        description: "Tecnología de secado rápido y comodidad extrema",
        image: "fotos para la pagina web/PENUP_20250823_222717.png"
    },
    {
        id: 5,
        name: "Playera Esencial Moderna",
        price: 369.99,
        description: "Color sobrio con detalles sutiles y elegantes",
        image: "fotos para la pagina web/PENUP_20250823_222356.png"
    },
    {
        id: 6,
        name: "Playera Limited Edition",
        price: 459.99,
        description: "Edición exclusiva con diseño único y numerado",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop"
    }
];

// Carrito de compras
let cart = [];
let cartTotal = 0;

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    // Cargar productos
    loadProducts();
    
    // Configurar carrito
    setupCart();
    
    // Configurar menú móvil
    setupMobileMenu();
    
    // Configurar formulario de contacto
    setupContactForm();
    
    // Configurar navegación suave
    setupSmoothScroll();
});

// Cargar productos en la página
function loadProducts() {
    const productsGrid = document.getElementById('products-grid');
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <p class="product-description">${product.description}</p>
                <button class="add-to-cart" data-id="${product.id}">Agregar al Carrito</button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
    
    // Agregar event listeners a los botones
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// Configurar funcionalidad del carrito
function setupCart() {
    const cartToggle = document.getElementById('cart-toggle');
    const closeCart = document.getElementById('close-cart');
    const cartSidebar = document.getElementById('cart-sidebar');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    // Abrir/cerrar carrito
    cartToggle.addEventListener('click', function(e) {
        e.preventDefault();
        cartSidebar.classList.add('active');
        updateCartDisplay();
    });
    
    closeCart.addEventListener('click', function() {
        cartSidebar.classList.remove('active');
    });
    
    // Finalizar compra
    checkoutBtn.addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Tu carrito está vacío. Agrega algunos productos primero.');
            return;
        }
        
        // Generar mensaje de WhatsApp
        const phoneNumber = "521234567890"; // CAMBIA ESTE NÚMERO POR EL TUYO
        const message = generateWhatsAppMessage();
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        
        // Abrir WhatsApp
        window.open(url, '_blank');
        
        // Limpiar carrito
        cart = [];
        cartTotal = 0;
        updateCartDisplay();
        cartSidebar.classList.remove('active');
        
        alert('¡Gracias por tu compra! Serás redirigido a WhatsApp para completar tu pedido.');
    });
    
    // Cerrar carrito al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (!cartSidebar.contains(e.target) && !cartToggle.contains(e.target) && cartSidebar.classList.contains('active')) {
            cartSidebar.classList.remove('active');
        }
    });
}

// Agregar producto al carrito
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    if (product) {
        // Verificar si el producto ya está en el carrito
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }
        
        // Actualizar total
        cartTotal += product.price;
        
        // Actualizar interfaz
        updateCartDisplay();
        
        // Mostrar confirmación
        showNotification(`${product.name} agregado al carrito`);
        
        // Animar icono del carrito
        animateCartIcon();
    }
}

// Actualizar visualización del carrito
function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const cartCount = document.querySelector('.cart-count');
    
    // Actualizar contador
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Actualizar total
    cartTotalElement.textContent = `$${cartTotal.toFixed(2)}`;
    
    // Actualizar lista de productos
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart-message">Tu carrito está vacío</p>';
        return;
    }
    
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</p>
                <p>Subtotal: $${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <button class="remove-item" data-id="${item.id}">Eliminar</button>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    // Agregar event listeners a los botones de eliminar
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
}

// Eliminar producto del carrito
function removeFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex !== -1) {
        const item = cart[itemIndex];
        
        // Restar del total
        cartTotal -= item.price * item.quantity;
        
        // Eliminar del carrito
        cart.splice(itemIndex, 1);
        
        // Actualizar interfaz
        updateCartDisplay();
        
        showNotification(`${item.name} eliminado del carrito`);
    }
}

// Generar mensaje de WhatsApp
function generateWhatsAppMessage() {
    let message = "¡Hola! Quiero hacer un pedido de playeras de playeras.mediopunto:\n\n";
    
    cart.forEach(item => {
        message += `- ${item.name} (x${item.quantity}): $${(item.price * item.quantity).toFixed(2)}\n`;
    });
    
    message += `\nTotal: $${cartTotal.toFixed(2)}\n\n`;
    message += "Mis datos de contacto:\n";
    message += "Nombre: [POR FAVOR COMPLETA]\n";
    message += "Dirección de envío: [POR FAVOR COMPLETA]\n";
    message += "Teléfono: [POR FAVOR COMPLETA]\n\n";
    message += "¡Gracias!";
    
    return message;
}

// Configurar menú móvil
function setupMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
    
    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
}

// Configurar formulario de contacto
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Simular envío (sin backend)
        const mailtoLink = `mailto:contacto@playerasmediopunto.com?subject=Contacto desde la web&body=Nombre: ${encodeURIComponent(name)}%0D%0AEmail: ${encodeURIComponent(email)}%0D%0AMensaje: ${encodeURIComponent(message)}`;
        
        window.location.href = mailtoLink;
        
        // Limpiar formulario
        contactForm.reset();
        
        showNotification('¡Gracias por tu mensaje! Serás redirigido a tu cliente de correo.');
    });
}

// Configurar navegación suave
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Mostrar notificación
function showNotification(message) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(90deg, var(--accent-violet), #5d00ff);
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 2000;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Animar icono del carrito
function animateCartIcon() {
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.transform = 'scale(1.3)';
    
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 300);
}

// Agregar estilos para animaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);