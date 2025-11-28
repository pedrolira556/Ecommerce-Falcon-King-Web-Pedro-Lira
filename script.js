document.addEventListener('DOMContentLoaded', () => {
const menuToggle = document.querySelector('.menu-toggle');
    const menuNav = document.getElementById('MenuItens');

    menuToggle.addEventListener('click', () => {
        menuNav.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (menuNav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            menuToggle.setAttribute('aria-label', 'Fechar Menu');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            menuToggle.setAttribute('aria-label', 'Abrir Menu');
        }
    });

    document.querySelectorAll('#MenuItens a').forEach(item => {
        item.addEventListener('click', () => {
            if (menuNav.classList.contains('active')) {
                menuNav.classList.remove('active');
                document.querySelector('.menu-toggle i').classList.remove('fa-times');
                document.querySelector('.menu-toggle i').classList.add('fa-bars');
            }
        });
    });

    const cartSidebar = document.getElementById('cart-sidebar');
    const cartIconLink = document.querySelector('.cart-icon-link');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCountElement = document.getElementById('cart-count');
    const cartSubtotalElement = document.getElementById('cart-subtotal');
    const clearCartBtn = document.getElementById('clear-cart-btn');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    const toast = document.getElementById('toast');
    
    let cart = JSON.parse(localStorage.getItem('falconKingCart')) || [];

    const formatPrice = (price) => {
        return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    };

    const updateCartCount = () => {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;
        if (totalItems > 0) {
            cartCountElement.style.display = 'block';
        } else {
            cartCountElement.style.display = 'none';
        }
    };

    const updateCartTotal = () => {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartSubtotalElement.textContent = formatPrice(subtotal);
        return subtotal;
    };

    const renderCart = () => {
        cartItemsContainer.innerHTML = '';
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-message">Seu carrinho está vazio.</p>';
            clearCartBtn.style.display = 'none';
        } else {
            cart.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.classList.add('cart-item');
                itemElement.innerHTML = `
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>${formatPrice(item.price)} x ${item.quantity}</p>
                        <p>Total: ${formatPrice(item.price * item.quantity)}</p>
                    </div>
                    <button class="cart-item-remove" data-id="${item.id}" aria-label="Remover item">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                `;
                cartItemsContainer.appendChild(itemElement);
            });
            clearCartBtn.style.display = 'block';
        }

        updateCartCount();
        updateCartTotal();
        localStorage.setItem('falconKingCart', JSON.stringify(cart));
    };

    const addToCart = (productId, productName, productPrice) => {
        const id = parseInt(productId);
        const price = parseFloat(productPrice);

        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ id, name: productName, price, quantity: 1 });
        }
        
        renderCart();
        showToast();
    };

    const removeFromCart = (productId) => {
        const id = parseInt(productId);
        cart = cart.filter(item => item.id !== id);
        renderCart();
    };

    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const card = e.target.closest('.product-card');
            const id = card.getAttribute('data-product-id');
            const name = card.getAttribute('data-product-name');
            const price = card.getAttribute('data-product-price');
            
            addToCart(id, name, price);
        });
    });

    cartItemsContainer.addEventListener('click', (e) => {
        if (e.target.closest('.cart-item-remove')) {
            const btn = e.target.closest('.cart-item-remove');
            const id = btn.getAttribute('data-id');
            removeFromCart(id);
        }
    });

    cartIconLink.addEventListener('click', (e) => {
        e.preventDefault();
        cartSidebar.classList.add('open');
    });

    closeCartBtn.addEventListener('click', () => {
        cartSidebar.classList.remove('open');
    });

    clearCartBtn.addEventListener('click', () => {
        if (confirm("Tem certeza que deseja esvaziar o carrinho?")) {
            cart = [];
            renderCart();
        }
    });

    const showToast = () => {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    };

    renderCart();
});