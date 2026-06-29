let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartItems = document.getElementById("cartItems");

function displayCart() {

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((product, index) => {

        total += product.price;

        cartItems.innerHTML += `
        <div class="item">

            <img src="${product.thumbnail}">

            <div>

                <h2>${product.title}</h2>

                <p>${product.description}</p>

                <h3>₹${product.price}</h3>

                <button onclick="removeProduct(${index})">
                    Remove
                </button>

            </div>

        </div>
        `;

    });

    document.getElementById("totalPrice").innerHTML =
    `<h2>Total Bill : ₹${total.toFixed(2)}</h2>`;
}

function removeProduct(index){

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    displayCart();

}

displayCart();