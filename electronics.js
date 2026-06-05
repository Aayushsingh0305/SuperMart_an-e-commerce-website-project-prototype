const products = [
    {
        name: "iPhone 16",
        price: 79999,
        image: "../img/ihone.jpg"
    },
    {
        name: "Gaming Laptop",
        price: 89999,
        image: "../img/laptop.jpg"
    },
    {
        name: "Smart Watch",
        price: 4999,
        image: "../img/smart.jpg"
    },
    {
        name: "Wireless Headphones",
        price: 2999,
        image: "../img/headphone.jpg"
    },
    {
        name: "55-inch Smart TV",
        price: 49999,
        image: "../img/tv.jpg"
    },
    {
        name: "DSLR Camera",
        price: 59999,
        image: "../img/cam.jpg"
    }
];

const container = document.getElementById("productList");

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