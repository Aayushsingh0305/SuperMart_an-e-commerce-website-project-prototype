let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.querySelector(".cart-container");

function loadCart() {

    cartContainer.innerHTML = "";

    let total = 0;

    if(cart.length === 0){

    cartContainer.innerHTML = `
    <div class="empty-cart">
        <h2>🛒 Your Cart is Empty</h2>
        <p>Add products and start shopping.</p>

        <a href="main.html" class="continue-shopping">
            Continue Shopping
        </a>
    </div>
    `;

    return;
}

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        cartContainer.innerHTML += `
        <div class="cart-item">

            <img src="${item.image}" width="120">

            <div class="item-details">
                <h3>${item.name}</h3>

                <p class="price">
                    ₹${item.price.toLocaleString()}
                </p>

                <div class="quantity">
                    Quantity:
                    <input
                        type="number"
                        min="1"
                        value="${item.quantity}"
                        onchange="updateQuantity(${index}, this.value)"
                    >
                </div>
            </div>

            <button class="remove-btn"
                onclick="removeItem(${index})">
                Remove
            </button>

        </div>
        `;
    });

    cartContainer.innerHTML += `
    <div class="summary">
        <h2>Order Summary</h2>
        <p>Subtotal: ₹${total.toLocaleString()}</p>
        <p>Delivery: Free</p>
        <h3>Total: ₹${total.toLocaleString()}</h3>

        <button class="checkout-btn"
        onclick="window.location.href='payment.html'">
        Proceed to Checkout
        </button>
    </div>
    `;
}

function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    loadCart();
}

function updateQuantity(index, quantity) {

    cart[index].quantity = Number(quantity);

    localStorage.setItem("cart", JSON.stringify(cart));

    loadCart();
}

loadCart();