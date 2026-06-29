const productsContainer = document.getElementById("products");

fetch("https://dummyjson.com/products?limit=194")
  .then(response => response.json())
  .then(data => {

    data.products.forEach(product => {

      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${product.thumbnail}" alt="${product.title}">
        <h3>${product.title}</h3>
        <p>₹${product.price}</p>
        <button onclick="viewProduct(${product.id})">
          View Details
        </button>
      `;

      productsContainer.appendChild(card);

    });

  });

function viewProduct(id) {
  window.location.href = `product.html?id=${id}`;
}