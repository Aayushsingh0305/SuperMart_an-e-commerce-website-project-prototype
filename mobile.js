const products = [
    {
        name: "iPhone 16",
        price: 79999,
        image: "../img/ihone.jpg"
    },
    {
        name: "Samsung Galaxy S25",
        price: 74999,
        image: "../img/samsung.jpg"
    },
    {
        name: "OnePlus 13",
        price: 64999,
        image: "../img/oneplus.jpg"
    },
    {
        name: "Xiaomi 15",
        price: 39999,
        image: "../img/xiame.jpg"
    },
    {
        name: "Realme GT",
        price: 29999,
        image: "../img/realme.jpg"
    },
    {
        name: "Motorola Edge",
        price: 24999,
        image: "../img/moto.jpg"
    }
];

const container = document.getElementById("mobileList");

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