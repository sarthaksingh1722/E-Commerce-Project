const id = new URLSearchParams(window.location.search).get("id");

fetch(`https://dummyjson.com/products/${id}`)
    .then(response => response.json())
    .then(product => {

        document.getElementById("product").innerHTML = `
            <h1>${product.title}</h1>

            <img src="${product.thumbnail}" alt="${product.title}">

            <p>${product.description}</p>

            <h2>₹${product.price}</h2>

            <button onclick="addToCart()">Add To Cart</button>
        `;

        window.currentProduct = product;
    });

function addToCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(window.currentProduct);

    localStorage.setItem("cart", JSON.stringify(cart));

    window.location.href = "cart.html";
}