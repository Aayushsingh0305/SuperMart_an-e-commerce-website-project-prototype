const products = [
    {
        name: "Python Programming",
        price: 499,
        image: "../img/pythob.jpg"
    },
    {
        name: "Java Complete Guide",
        price: 599,
        image: "../img/java.jpg"
    },
    {
        name: "DSA with C++",
        price: 699,
        image: "../img/dsa.jpg"
    },
    {
        name: "React Development",
        price: 799,
        image: "../img/react.jpg"
    },
    {
        name: "Web Development",
        price: 899,
        image: "../img/web.jpg"
    },
    {
        name: "Artificial Intelligence",
        price: 999,
        image: "../img/ai2.jpg"
    }
];

const container = document.getElementById("booksList");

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