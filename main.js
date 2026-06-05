function addToCart(name, price, image) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(name + " added to cart!");
}

function updateCartCount(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let count = 0;

    cart.forEach(item => {
        count += item.quantity;
    });

    document.getElementById("cartCount").innerText = count;
}

updateCartCount();

function searchProducts(){

    let input = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    let products =
        document.querySelectorAll(".product");

    products.forEach(product => {

        let productName =
            product.querySelector("h3")
            .innerText
            .toLowerCase();

        if(productName.includes(input)){
            product.style.display = "block";
        }
        else{
            product.style.display = "none";
        }

    });
}
function scrollToProducts(){

    document
    .getElementById("productsSection")
    .scrollIntoView({
        behavior:"smooth"
    });
}