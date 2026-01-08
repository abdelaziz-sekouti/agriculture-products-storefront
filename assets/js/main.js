// Main Application JavaScript
class AgriStore {
    constructor() {
        this.products = products;
        this.cart = [];
        this.orders = [];
        this.currentCategory = 'all';
        this.searchQuery = '';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderProducts();
        this.loadCartFromStorage();
        this.loadOrdersFromStorage();
        this.startHeroSlider();
    }

    setupEventListeners() {
        // Mobile menu toggle
        document.getElementById('mobile-menu-btn').addEventListener('click', () => {
            const mobileMenu = document.getElementById('mobile-menu');
            mobileMenu.classList.toggle('hidden');
        });

        // Search functionality
        const searchInput = document.getElementById('search-input');
        searchInput.addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase();
            this.filterProducts();
        });

        // Category filters
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setActiveCategory(e.target);
                this.currentCategory = e.target.dataset.category;
                this.filterProducts();
            });
        });

        // Cart functionality
        document.getElementById('cart-btn').addEventListener('click', () => {
            this.openCart();
        });

        document.getElementById('close-cart').addEventListener('click', () => {
            this.closeCart();
        });

        document.getElementById('checkout-btn').addEventListener('click', () => {
            this.openCheckout();
        });

        // Checkout functionality
        document.getElementById('close-checkout').addEventListener('click', () => {
            this.closeCheckout();
        });

        document.getElementById('checkout-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.processOrder();
        });

        // Admin panel
        document.getElementById('admin-btn').addEventListener('click', () => {
            this.openAdminPanel();
        });

        // Close modals on backdrop click
        document.getElementById('cart-modal').addEventListener('click', (e) => {
            if (e.target.id === 'cart-modal') this.closeCart();
        });

        document.getElementById('checkout-modal').addEventListener('click', (e) => {
            if (e.target.id === 'checkout-modal') this.closeCheckout();
        });
    }

    // Hero Slider
    startHeroSlider() {
        const slides = [
            {
                image: "https://picsum.photos/seed/farm1/1920/500",
                title: "Premium Farm Products",
                subtitle: "Traditional agriculture meets modern convenience"
            },
            {
                image: "https://picsum.photos/seed/farm2/1920/500",
                title: "Quality Agriculture Supplies",
                subtitle: "Everything you need for successful farming"
            },
            {
                image: "https://picsum.photos/seed/farm3/1920/500",
                title: "Organic & Natural Products",
                subtitle: "Sustainable farming for better health"
            }
        ];

        let currentSlide = 0;
        const sliderContainer = document.querySelector('.hero-slider');

        setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            const slide = slides[currentSlide];
            
            sliderContainer.innerHTML = `
                <div class="slide absolute inset-0 transition-opacity duration-1000">
                    <img src="${slide.image}" alt="Agriculture" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                        <div class="text-center text-white px-4">
                            <h2 class="text-3xl md:text-5xl font-bold mb-4">${slide.title}</h2>
                            <p class="text-lg md:text-xl mb-6">${slide.subtitle}</p>
                            <a href="#products" class="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold transition">Shop Now</a>
                        </div>
                    </div>
                </div>
            `;
        }, 5000);
    }

    // Product Management
    renderProducts(productsToRender = this.products) {
        const grid = document.getElementById('products-grid');
        
        if (productsToRender.length === 0) {
            grid.innerHTML = `
                <div class="col-span-full text-center py-12">
                    <i class="fas fa-search text-6xl text-gray-300 mb-4"></i>
                    <p class="text-xl text-gray-500">No products found</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = productsToRender.map(product => `
            <div class="product-card bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">
                <div class="relative h-48 overflow-hidden">
                    <img src="${product.image}" alt="${product.name}" class="product-image w-full h-full object-cover">
                    <span class="absolute top-2 right-2 bg-green-600 text-white px-2 py-1 rounded text-sm font-semibold">
                        ${product.category}
                    </span>
                </div>
                <div class="p-4">
                    <h3 class="text-lg font-semibold text-gray-800 mb-2">${product.name}</h3>
                    <p class="text-gray-600 text-sm mb-3">${product.description}</p>
                    <div class="flex justify-between items-center mb-3">
                        <span class="text-2xl font-bold text-green-600">₹${product.price}</span>
                        <span class="text-sm text-gray-500">per ${product.unit}</span>
                    </div>
                    <div class="flex items-center justify-between mb-3">
                        <span class="text-sm text-gray-500">Stock: ${product.stock} ${product.unit}</span>
                    </div>
                    <button 
                        onclick="agriStore.addToCart(${product.id})" 
                        class="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-semibold"
                        ${product.stock === 0 ? 'disabled' : ''}
                    >
                        ${product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        `).join('');
    }

    filterProducts() {
        let filtered = this.products;

        // Filter by category
        if (this.currentCategory !== 'all') {
            filtered = filtered.filter(product => product.category === this.currentCategory);
        }

        // Filter by search query
        if (this.searchQuery) {
            filtered = filtered.filter(product => 
                product.name.toLowerCase().includes(this.searchQuery) ||
                product.category.toLowerCase().includes(this.searchQuery) ||
                product.description.toLowerCase().includes(this.searchQuery)
            );
        }

        this.renderProducts(filtered);
    }

    setActiveCategory(activeBtn) {
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.remove('bg-green-600', 'text-white');
            btn.classList.add('bg-gray-200', 'text-gray-700');
        });
        activeBtn.classList.remove('bg-gray-200', 'text-gray-700');
        activeBtn.classList.add('bg-green-600', 'text-white');
    }

    // Cart Management
    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product || product.stock === 0) return;

        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            if (existingItem.quantity < product.stock) {
                existingItem.quantity++;
            } else {
                this.showNotification('Maximum stock reached', 'error');
                return;
            }
        } else {
            this.cart.push({
                ...product,
                quantity: 1
            });
        }

        this.updateCartUI();
        this.saveCartToStorage();
        this.showNotification('Product added to cart', 'success');
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.updateCartUI();
        this.saveCartToStorage();
    }

    updateCartQuantity(productId, newQuantity) {
        const item = this.cart.find(item => item.id === productId);
        const product = this.products.find(p => p.id === productId);
        
        if (item && product) {
            if (newQuantity <= 0) {
                this.removeFromCart(productId);
            } else if (newQuantity <= product.stock) {
                item.quantity = newQuantity;
                this.updateCartUI();
                this.saveCartToStorage();
            } else {
                this.showNotification('Maximum stock reached', 'error');
            }
        }
    }

    updateCartUI() {
        const cartCount = document.getElementById('cart-count');
        const cartItems = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');
        const checkoutTotal = document.getElementById('checkout-total');

        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        cartCount.textContent = totalItems;
        cartTotal.textContent = `₹${totalPrice}`;
        checkoutTotal.textContent = `₹${totalPrice}`;

        if (this.cart.length === 0) {
            cartItems.innerHTML = `
                <div class="text-center py-8">
                    <i class="fas fa-shopping-cart text-4xl text-gray-300 mb-4"></i>
                    <p class="text-gray-500">Your cart is empty</p>
                </div>
            `;
        } else {
            cartItems.innerHTML = this.cart.map(item => `
                <div class="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                    <div class="flex items-center space-x-3">
                        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded">
                        <div>
                            <h4 class="font-semibold">${item.name}</h4>
                            <p class="text-sm text-gray-600">₹${item.price} per ${item.unit}</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2">
                        <button onclick="agriStore.updateCartQuantity(${item.id}, ${item.quantity - 1})" 
                                class="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300 transition">
                            <i class="fas fa-minus text-xs"></i>
                        </button>
                        <span class="w-8 text-center font-semibold">${item.quantity}</span>
                        <button onclick="agriStore.updateCartQuantity(${item.id}, ${item.quantity + 1})" 
                                class="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300 transition">
                            <i class="fas fa-plus text-xs"></i>
                        </button>
                        <button onclick="agriStore.removeFromCart(${item.id})" 
                                class="w-8 h-8 bg-red-500 text-white rounded hover:bg-red-600 transition ml-2">
                            <i class="fas fa-trash text-xs"></i>
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }

    openCart() {
        document.getElementById('cart-modal').classList.remove('hidden');
    }

    closeCart() {
        document.getElementById('cart-modal').classList.add('hidden');
    }

    openCheckout() {
        if (this.cart.length === 0) {
            this.showNotification('Your cart is empty', 'error');
            return;
        }
        this.closeCart();
        document.getElementById('checkout-modal').classList.remove('hidden');
    }

    closeCheckout() {
        document.getElementById('checkout-modal').classList.add('hidden');
    }

    // Order Processing
    processOrder() {
        const form = document.getElementById('checkout-form');
        const formData = new FormData(form);
        
        const order = {
            id: Date.now(),
            customer: {
                name: formData.get('name'),
                phone: formData.get('phone'),
                email: formData.get('email'),
                address: formData.get('address')
            },
            items: this.cart.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                total: item.price * item.quantity
            })),
            payment: {
                method: formData.get('payment'),
                status: 'pending'
            },
            total: this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            status: 'pending',
            date: new Date().toISOString()
        };

        this.orders.push(order);
        this.saveOrdersToStorage();

        // Update product stock
        this.cart.forEach(cartItem => {
            const product = this.products.find(p => p.id === cartItem.id);
            if (product) {
                product.stock -= cartItem.quantity;
            }
        });

        // Clear cart
        this.cart = [];
        this.updateCartUI();
        this.saveCartToStorage();

        // Close checkout and show success
        this.closeCheckout();
        this.showNotification('Order placed successfully! Order ID: #' + order.id, 'success');
        
        // Reset form
        form.reset();
    }

    // Admin Panel
    openAdminPanel() {
        // Create admin panel if not exists
        if (!document.getElementById('admin-panel')) {
            this.createAdminPanel();
        }
        document.getElementById('admin-panel').classList.remove('hidden');
        this.renderAdminOrders();
    }

    createAdminPanel() {
        const adminHTML = `
            <div id="admin-panel" class="fixed inset-0 bg-black bg-opacity-50 z-50 hidden flex items-center justify-center p-4">
                <div class="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
                    <div class="admin-header bg-green-800 text-white p-6 rounded-t-lg">
                        <div class="flex justify-between items-center">
                            <h2 class="text-2xl font-bold">Admin Panel</h2>
                            <button onclick="agriStore.closeAdminPanel()" class="text-white hover:text-green-200">
                                <i class="fas fa-times text-xl"></i>
                            </button>
                        </div>
                    </div>
                    
                    <div class="p-6">
                        <!-- Admin Stats -->
                        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                            <div class="bg-blue-50 p-4 rounded-lg">
                                <h3 class="text-sm font-semibold text-blue-600">Total Orders</h3>
                                <p class="text-2xl font-bold text-blue-800" id="total-orders">0</p>
                            </div>
                            <div class="bg-green-50 p-4 rounded-lg">
                                <h3 class="text-sm font-semibold text-green-600">Total Revenue</h3>
                                <p class="text-2xl font-bold text-green-800" id="total-revenue">₹0</p>
                            </div>
                            <div class="bg-yellow-50 p-4 rounded-lg">
                                <h3 class="text-sm font-semibold text-yellow-600">Pending Orders</h3>
                                <p class="text-2xl font-bold text-yellow-800" id="pending-orders">0</p>
                            </div>
                            <div class="bg-purple-50 p-4 rounded-lg">
                                <h3 class="text-sm font-semibold text-purple-600">Total Products</h3>
                                <p class="text-2xl font-bold text-purple-800">${this.products.length}</p>
                            </div>
                        </div>

                        <!-- Admin Tabs -->
                        <div class="flex space-x-4 mb-6 border-b">
                            <button onclick="agriStore.showAdminTab('orders')" class="admin-tab px-4 py-2 font-semibold text-green-600 border-b-2 border-green-600">
                                Orders
                            </button>
                            <button onclick="agriStore.showAdminTab('products')" class="admin-tab px-4 py-2 font-semibold text-gray-600 hover:text-green-600">
                                Products
                            </button>
                            <button onclick="agriStore.showAdminTab('add-order')" class="admin-tab px-4 py-2 font-semibold text-gray-600 hover:text-green-600">
                                Add Order
                            </button>
                        </div>

                        <!-- Orders Tab -->
                        <div id="orders-tab" class="admin-tab-content">
                            <div class="mb-4">
                                <input type="text" id="order-search" placeholder="Search orders..." 
                                       class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-green-600">
                            </div>
                            <div id="admin-orders-list" class="space-y-4">
                                <!-- Orders will be rendered here -->
                            </div>
                        </div>

                        <!-- Products Tab -->
                        <div id="products-tab" class="admin-tab-content hidden">
                            <div class="mb-4">
                                <button onclick="agriStore.showAddProductForm()" 
                                        class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                                    <i class="fas fa-plus mr-2"></i>Add New Product
                                </button>
                            </div>
                            <div id="admin-products-list" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                <!-- Products will be rendered here -->
                            </div>
                        </div>

                        <!-- Add Order Tab -->
                        <div id="add-order-tab" class="admin-tab-content hidden">
                            <form id="manual-order-form" class="space-y-4">
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
                                        <input type="text" name="customer_name" required 
                                               class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-green-600">
                                    </div>
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                        <input type="tel" name="customer_phone" required 
                                               class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-green-600">
                                    </div>
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                        <input type="email" name="customer_email" required 
                                               class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-green-600">
                                    </div>
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">Address</label>
                                        <input type="text" name="customer_address" required 
                                               class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-green-600">
                                    </div>
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Select Products</label>
                                    <div id="manual-order-products" class="space-y-2 max-h-60 overflow-y-auto">
                                        <!-- Product checkboxes will be rendered here -->
                                    </div>
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
                                    <select name="payment_method" required 
                                            class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-green-600">
                                        <option value="cash">Cash</option>
                                        <option value="upi">UPI</option>
                                        <option value="bank">Bank Transfer</option>
                                        <option value="phone">Phone Order</option>
                                    </select>
                                </div>
                                <button type="submit" class="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold">
                                    Create Manual Order
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', adminHTML);
        
        // Setup admin event listeners
        document.getElementById('order-search').addEventListener('input', (e) => {
            this.filterAdminOrders(e.target.value);
        });
        
        document.getElementById('manual-order-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.createManualOrder(e.target);
        });
    }

    renderAdminOrders() {
        const ordersList = document.getElementById('admin-orders-list');
        const totalOrders = document.getElementById('total-orders');
        const totalRevenue = document.getElementById('total-revenue');
        const pendingOrders = document.getElementById('pending-orders');

        if (this.orders.length === 0) {
            ordersList.innerHTML = `
                <div class="text-center py-8">
                    <i class="fas fa-clipboard-list text-4xl text-gray-300 mb-4"></i>
                    <p class="text-gray-500">No orders yet</p>
                </div>
            `;
        } else {
            ordersList.innerHTML = this.orders.map(order => `
                <div class="admin-card bg-white border rounded-lg p-4 shadow-sm">
                    <div class="flex justify-between items-start mb-3">
                        <div>
                            <h4 class="font-semibold">Order #${order.id}</h4>
                            <p class="text-sm text-gray-600">${order.customer.name} - ${order.customer.phone}</p>
                            <p class="text-sm text-gray-500">${new Date(order.date).toLocaleDateString()}</p>
                        </div>
                        <span class="status-${order.status} px-3 py-1 rounded-full text-sm font-semibold">
                            ${order.status.toUpperCase()}
                        </span>
                    </div>
                    <div class="mb-3">
                        <p class="text-sm text-gray-600 mb-1">Items: ${order.items.length}</p>
                        <p class="text-lg font-bold text-green-600">Total: ₹${order.total}</p>
                    </div>
                    <div class="flex space-x-2">
                        <button onclick="agriStore.updateOrderStatus(${order.id}, 'confirmed')" 
                                class="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition text-sm"
                                ${order.status !== 'pending' ? 'disabled' : ''}>
                            Confirm
                        </button>
                        <button onclick="agriStore.updateOrderStatus(${order.id}, 'completed')" 
                                class="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition text-sm"
                                ${order.status === 'completed' ? 'disabled' : ''}>
                            Complete
                        </button>
                        <button onclick="agriStore.generateInvoice(${order.id})" 
                                class="px-3 py-1 bg-purple-500 text-white rounded hover:bg-purple-600 transition text-sm">
                            Invoice
                        </button>
                    </div>
                </div>
            `).join('');
        }

        // Update stats
        totalOrders.textContent = this.orders.length;
        totalRevenue.textContent = `₹${this.orders.reduce((sum, order) => sum + order.total, 0)}`;
        pendingOrders.textContent = this.orders.filter(order => order.status === 'pending').length;
    }

    updateOrderStatus(orderId, newStatus) {
        const order = this.orders.find(o => o.id === orderId);
        if (order) {
            order.status = newStatus;
            if (newStatus === 'completed') {
                order.payment.status = 'completed';
            }
            this.saveOrdersToStorage();
            this.renderAdminOrders();
            this.showNotification(`Order #${orderId} status updated to ${newStatus}`, 'success');
        }
    }

    generateInvoice(orderId) {
        const order = this.orders.find(o => o.id === orderId);
        if (!order) return;

        const invoiceHTML = `
            <div class="invoice-container bg-white p-8 max-w-4xl mx-auto">
                <div class="invoice-header pb-4 mb-6">
                    <h1 class="text-3xl font-bold text-green-800 mb-2">INVOICE</h1>
                    <div class="flex justify-between items-start">
                        <div>
                            <h2 class="text-xl font-semibold">AgriStore</h2>
                            <p class="text-gray-600">Farm Road, Agriculture District</p>
                            <p class="text-gray-600">Phone: +91 98765 43210</p>
                            <p class="text-gray-600">Email: info@agristore.com</p>
                        </div>
                        <div class="text-right">
                            <p class="text-sm text-gray-600">Invoice #INV${order.id}</p>
                            <p class="text-sm text-gray-600">Date: ${new Date(order.date).toLocaleDateString()}</p>
                            <p class="text-sm text-gray-600">Order #${order.id}</p>
                        </div>
                    </div>
                </div>

                <div class="mb-6">
                    <h3 class="font-semibold mb-2">Bill To:</h3>
                    <p class="font-semibold">${order.customer.name}</p>
                    <p class="text-gray-600">${order.customer.phone}</p>
                    <p class="text-gray-600">${order.customer.email}</p>
                    <p class="text-gray-600">${order.customer.address}</p>
                </div>

                <table class="invoice-table w-full mb-6">
                    <thead>
                        <tr>
                            <th class="text-left p-2">Product</th>
                            <th class="text-center p-2">Qty</th>
                            <th class="text-right p-2">Price</th>
                            <th class="text-right p-2">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${order.items.map(item => `
                            <tr>
                                <td class="p-2">${item.name}</td>
                                <td class="text-center p-2">${item.quantity}</td>
                                <td class="text-right p-2">₹${item.price}</td>
                                <td class="text-right p-2">₹${item.total}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colspan="3" class="text-right p-2 font-semibold">Total:</td>
                            <td class="text-right p-2 font-bold text-lg">₹${order.total}</td>
                        </tr>
                    </tfoot>
                </table>

                <div class="mb-6">
                    <p class="text-sm text-gray-600">Payment Method: ${order.payment.method.toUpperCase()}</p>
                    <p class="text-sm text-gray-600">Payment Status: ${order.payment.status.toUpperCase()}</p>
                </div>

                <div class="text-center no-print">
                    <button onclick="window.print()" class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
                        <i class="fas fa-print mr-2"></i>Print Invoice
                    </button>
                </div>
            </div>
        `;

        const invoiceWindow = window.open('', '_blank');
        invoiceWindow.document.write(`
            <html>
                <head>
                    <title>Invoice #INV${order.id}</title>
                    <script src="https://cdn.tailwindcss.com"></script>
                    <style>
                        @media print {
                            .no-print { display: none !important; }
                        }
                    </style>
                </head>
                <body class="bg-gray-50 p-4">
                    ${invoiceHTML}
                </body>
            </html>
        `);
        invoiceWindow.document.close();
    }

    showAdminTab(tabName) {
        // Hide all tabs
        document.querySelectorAll('.admin-tab-content').forEach(tab => {
            tab.classList.add('hidden');
        });
        
        // Remove active state from all tab buttons
        document.querySelectorAll('.admin-tab').forEach(btn => {
            btn.classList.remove('text-green-600', 'border-b-2', 'border-green-600');
            btn.classList.add('text-gray-600');
        });
        
        // Show selected tab
        document.getElementById(`${tabName}-tab`).classList.remove('hidden');
        
        // Add active state to clicked button
        event.target.classList.remove('text-gray-600');
        event.target.classList.add('text-green-600', 'border-b-2', 'border-green-600');

        // Load tab-specific content
        if (tabName === 'products') {
            this.renderAdminProducts();
        } else if (tabName === 'add-order') {
            this.renderManualOrderProducts();
        }
    }

    renderAdminProducts() {
        const productsList = document.getElementById('admin-products-list');
        
        productsList.innerHTML = this.products.map(product => `
            <div class="bg-white border rounded-lg p-4 shadow-sm">
                <div class="flex justify-between items-start mb-2">
                    <h4 class="font-semibold">${product.name}</h4>
                    <span class="text-sm text-gray-500">${product.category}</span>
                </div>
                <div class="mb-2">
                    <p class="text-sm text-gray-600">Price: ₹${product.price}/${product.unit}</p>
                    <p class="text-sm text-gray-600">Stock: ${product.stock} ${product.unit}</p>
                </div>
                <div class="flex space-x-2">
                    <button onclick="agriStore.editProductPrice(${product.id})" 
                            class="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition text-sm">
                        Edit Price
                    </button>
                    <button onclick="agriStore.deleteProduct(${product.id})" 
                            class="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition text-sm">
                        Delete
                    </button>
                </div>
            </div>
        `).join('');
    }

    editProductPrice(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const newPrice = prompt(`Enter new price for ${product.name} (current: ₹${product.price}):`);
        if (newPrice && !isNaN(newPrice) && newPrice > 0) {
            product.price = parseFloat(newPrice);
            this.renderProducts();
            this.showNotification('Price updated successfully', 'success');
        }
    }

    deleteProduct(productId) {
        if (confirm('Are you sure you want to delete this product?')) {
            const index = this.products.findIndex(p => p.id === productId);
            if (index > -1) {
                this.products.splice(index, 1);
                this.renderProducts();
                this.showNotification('Product deleted successfully', 'success');
            }
        }
    }

    renderManualOrderProducts() {
        const container = document.getElementById('manual-order-products');
        
        container.innerHTML = this.products.map(product => `
            <div class="flex items-center space-x-3 p-2 border rounded">
                <input type="checkbox" id="product-${product.id}" name="products" value="${product.id}" 
                       class="product-checkbox" onchange="agriStore.toggleProductQuantity(${product.id})">
                <label for="product-${product.id}" class="flex-1">
                    ${product.name} - ₹${product.price}/${product.unit}
                </label>
                <input type="number" id="qty-${product.id}" min="1" max="${product.stock}" value="1" 
                       class="w-16 px-2 py-1 border rounded" disabled>
            </div>
        `).join('');
    }

    toggleProductQuantity(productId) {
        const checkbox = document.getElementById(`product-${productId}`);
        const quantityInput = document.getElementById(`qty-${productId}`);
        
        quantityInput.disabled = !checkbox.checked;
    }

    createManualOrder(form) {
        const formData = new FormData(form);
        const selectedProducts = [];
        
        // Get selected products
        document.querySelectorAll('.product-checkbox:checked').forEach(checkbox => {
            const productId = parseInt(checkbox.value);
            const product = this.products.find(p => p.id === productId);
            const quantity = parseInt(document.getElementById(`qty-${productId}`).value);
            
            if (product && quantity > 0 && quantity <= product.stock) {
                selectedProducts.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    quantity: quantity,
                    total: product.price * quantity
                });
                
                // Update stock
                product.stock -= quantity;
            }
        });

        if (selectedProducts.length === 0) {
            this.showNotification('Please select at least one product', 'error');
            return;
        }

        const order = {
            id: Date.now(),
            customer: {
                name: formData.get('customer_name'),
                phone: formData.get('customer_phone'),
                email: formData.get('customer_email'),
                address: formData.get('customer_address')
            },
            items: selectedProducts,
            payment: {
                method: formData.get('payment_method'),
                status: 'completed'
            },
            total: selectedProducts.reduce((sum, item) => sum + item.total, 0),
            status: 'confirmed',
            date: new Date().toISOString()
        };

        this.orders.push(order);
        this.saveOrdersToStorage();
        
        // Reset form and close admin panel
        form.reset();
        this.closeAdminPanel();
        
        this.showNotification('Manual order created successfully!', 'success');
    }

    filterAdminOrders(searchQuery) {
        const filteredOrders = searchQuery 
            ? this.orders.filter(order => 
                order.id.toString().includes(searchQuery) ||
                order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                order.customer.phone.includes(searchQuery)
              )
            : this.orders;
        
        this.renderFilteredOrders(filteredOrders);
    }

    renderFilteredOrders(orders) {
        const ordersList = document.getElementById('admin-orders-list');
        
        if (orders.length === 0) {
            ordersList.innerHTML = `
                <div class="text-center py-8">
                    <i class="fas fa-search text-4xl text-gray-300 mb-4"></i>
                    <p class="text-gray-500">No orders found</p>
                </div>
            `;
        } else {
            ordersList.innerHTML = orders.map(order => `
                <div class="admin-card bg-white border rounded-lg p-4 shadow-sm">
                    <div class="flex justify-between items-start mb-3">
                        <div>
                            <h4 class="font-semibold">Order #${order.id}</h4>
                            <p class="text-sm text-gray-600">${order.customer.name} - ${order.customer.phone}</p>
                            <p class="text-sm text-gray-500">${new Date(order.date).toLocaleDateString()}</p>
                        </div>
                        <span class="status-${order.status} px-3 py-1 rounded-full text-sm font-semibold">
                            ${order.status.toUpperCase()}
                        </span>
                    </div>
                    <div class="mb-3">
                        <p class="text-sm text-gray-600 mb-1">Items: ${order.items.length}</p>
                        <p class="text-lg font-bold text-green-600">Total: ₹${order.total}</p>
                    </div>
                    <div class="flex space-x-2">
                        <button onclick="agriStore.updateOrderStatus(${order.id}, 'confirmed')" 
                                class="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition text-sm"
                                ${order.status !== 'pending' ? 'disabled' : ''}>
                            Confirm
                        </button>
                        <button onclick="agriStore.updateOrderStatus(${order.id}, 'completed')" 
                                class="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition text-sm"
                                ${order.status === 'completed' ? 'disabled' : ''}>
                            Complete
                        </button>
                        <button onclick="agriStore.generateInvoice(${order.id})" 
                                class="px-3 py-1 bg-purple-500 text-white rounded hover:bg-purple-600 transition text-sm">
                            Invoice
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }

    closeAdminPanel() {
        document.getElementById('admin-panel').classList.add('hidden');
    }

    // Storage Management
    saveCartToStorage() {
        localStorage.setItem('agriStore_cart', JSON.stringify(this.cart));
    }

    loadCartFromStorage() {
        const savedCart = localStorage.getItem('agriStore_cart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
            this.updateCartUI();
        }
    }

    saveOrdersToStorage() {
        localStorage.setItem('agriStore_orders', JSON.stringify(this.orders));
    }

    loadOrdersFromStorage() {
        const savedOrders = localStorage.getItem('agriStore_orders');
        if (savedOrders) {
            this.orders = JSON.parse(savedOrders);
        }
    }

    // Notifications
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-20 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 ${
            type === 'success' ? 'bg-green-500 text-white' :
            type === 'error' ? 'bg-red-500 text-white' :
            'bg-blue-500 text-white'
        }`;
        notification.innerHTML = `
            <div class="flex items-center space-x-2">
                <i class="fas ${
                    type === 'success' ? 'fa-check-circle' :
                    type === 'error' ? 'fa-exclamation-circle' :
                    'fa-info-circle'
                }"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Initialize the application
const agriStore = new AgriStore();