const products = [
    {
        name: "Fresh Apples (1kg)",
        price: 180,
        image: "../img/apple.jpg"
    },
    {
        name: "Basmati Rice (5kg)",
        price: 499,
        image: "../img/rice.jpg"
    },
    {
        name: "Cooking Oil (1L)",
        price: 160,
        image: "../img/oil.jpg"
    },
    {
        name: "Milk Pack (1L)",
        price: 60,
        image: "../img/milk.jpg"
    },
    {
        name: "Sugar (1kg)",
        price: 45,
        image: "../img/sugar.jpg"
    },
    {
        name: "Bread",
        price: 40,
        image: "../img/bread.jpg"
    }
];

const container = document.getElementById("groceryList");

function renderProducts() {

    products.forEach((product) => {

        let card = document.createElement("div");
        card.classList.add("product");

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price.toLocaleString()}</p>

                <button onclick="addToCart('${product.name}', ${product.price}, '${product.image}')">
                    Add To Cart
                </button>
            </div>
        `;

        container.appendChild(card);
    });
}

function addToCart(name, price, image) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existing = cart.find(item => item.name === name);

    if(existing){
        existing.quantity += 1;
    } else {
        cart.push({
            name,
            price,
            image,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart!");
}

renderProducts();