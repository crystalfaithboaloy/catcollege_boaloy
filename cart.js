let cart = [];

// Add to Cart
function addToCart(id) {

    // Find product in products array
    const product = products.find(p => p.id === id);

    // Check if product already exists in cart
    const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity += 1;
    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            quantity: 1
        });

    }

    updateCart();
}

// Update Cart UI
function updateCart() {

    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    // Clear cart display
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    // Loop through cart items
    cart.forEach(item => {

        const subtotal = item.price * item.quantity;

        total += subtotal;
        count += item.quantity;

        const div = document.createElement("div");

        div.innerHTML = `

            <strong>${item.name}</strong><br>

            ₱${item.price} × ${item.quantity} = ₱${subtotal}<br>

            <button onclick="changeQty(${item.id}, 1)">+</button>

            <button onclick="changeQty(${item.id}, -1)">-</button>

            <button onclick="removeItem(${item.id})">Remove</button>

            <hr>

        `;

        cartItems.appendChild(div);

    });

    // Update cart count
    cartCount.textContent = count;

    // Update total amount
    cartTotal.textContent = total;

    // Empty cart message
    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Cart is empty</p>";

        cartTotal.textContent = 0;

        cartCount.textContent = 0;
    }
}

// Change Quantity
function changeQty(id, change) {

    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += change;

    // Remove item if quantity becomes 0
    if (item.quantity <= 0) {

        cart = cart.filter(p => p.id !== id);

    }

    updateCart();
}

// Remove Item
function removeItem(id) {

    cart = cart.filter(p => p.id !== id);

    updateCart();
}

// Clear Cart
function clearCart() {

    cart = [];

    updateCart();
}

// Checkout
function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }

    alert("Thank you for your purchase!");

    clearCart();
}