const products = [
    {
        id: 1,
        name: "Headphones",
        price: 500,
        image: "./images/headphone.jpg"
    },

    {
        id: 2,
        name: "Keyboard",
        price: 800,
        image: "./images/keyboard.jpg"
    },

    {
        id: 3,
        name: "Mouse",
        price: 300,
        image: "./images/mouse.jpg"
    }
];

const productsContainer = document.querySelector(".products");

// Display Products
products.forEach(product => {

    productsContainer.innerHTML += `
    
        <div class="card">

            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>₱${product.price}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>

        </div>

    `;
});

// Checkout Function
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for your purchase!");
    
    clearCart();
}