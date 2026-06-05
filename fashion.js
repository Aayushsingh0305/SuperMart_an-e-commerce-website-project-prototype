const products = [
    {
        name: "Men's T-Shirt",
        price: 799,
        image: "../img/t2.jpg"
    },
    {
        name: "Blue Jeans",
        price: 1299,
        image: "../img/blue.jpg"
    },
    {
        name: "Sport Shoes",
        price: 2999,
        image: "../img/shoes.jpg"
    },
    {
        name: "Fashion Watch",
        price: 1999,
        image: "../img/watches.jpg"
    },
    {
        name: "Premium Hoodie",
        price: 1799,
        image: "../img/hoodies.jpg"
    }
];

const container = document.getElementById("fashionList");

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