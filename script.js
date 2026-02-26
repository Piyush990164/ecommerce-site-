let allProducts = [];
let cart = {};
let totalItems = 0;


fetch("products.json")
.then(response => response.json())
.then(data => {
    allProducts = data;
    displayProducts(allProducts);
});

function displayProducts(products) {
  const productDiv = document.getElementById("products");
  productDiv.innerHTML = "";

  products.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
    <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>Category: ${item.category}</p>
      <p>Price: ₹${item.price}</p>
      <button onclick="addToCart(${item.id})">Add to Cart</button>
    `;

    productDiv.appendChild(div);
  });
}


function filterCategory(category) {
  const filtered = allProducts.filter(
    product => product.category === category
  );
  displayProducts(filtered);
}

function showAll() {
  displayProducts(allProducts);
}


function addToCart(productId) {
  const product = allProducts.find(p => p.id === productId);
    

  if (!cart[productId]) {
    cart[productId] = {
      name: product.name,
      price: product.price,
      quantity: 0
    };
  }

  if (cart[productId].quantity < 10) {
    cart[productId].quantity++;
    totalItems++;
    document.getElementById("cart-count").innerText = totalItems;
    displayCart();
    calculateTotal();
  } else {
    showToast("Maximum 10 items allowed!", "error");
  }
}


function displayCart() {
  const cartDiv = document.getElementById("cart");
  cartDiv.innerHTML = "";

  for (let id in cart) {
    const item = cart[id];

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <p><strong>${item.name}</strong></p>
      <p>Price: ₹${item.price}</p>

      <button onclick="decreaseQty(${id})">➖</button>
      <span> ${item.quantity} </span>
      <button onclick="increaseQty(${id})">➕</button>

      <hr>
    `;

    cartDiv.appendChild(div);
  }
}

function increaseQty(productId) {
    calculateTotal();

  if (cart[productId].quantity < 10) {
    cart[productId].quantity++;
    totalItems++;
    document.getElementById("cart-count").innerText = totalItems;
    displayCart();
    calculateTotal();
  } else {
    showToast("Maximum 10 items allowed!", "error");
  }
}

function decreaseQty(productId) {
  if (cart[productId].quantity > 1) {
    cart[productId].quantity--;
    totalItems--;
  } else {
    totalItems--;
    delete cart[productId]; 
  }
  document.getElementById("cart-count").innerText = totalItems;
  displayCart();
  calculateTotal();
}


function calculateTotal() {
  let total = 0;

  for (let id in cart) {
    total += cart[id].price * cart[id].quantity;
  }

  document.getElementById("total-price").innerText = total;
}


function checkout() {
  if (Object.keys(cart).length === 0) {
    showToast("Your cart is empty!", "error");
    return;
  }

  let bill = "🧾 D-Mart Bill\n\n";

  for (let id in cart) {
    const item = cart[id];
    bill += `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`;
  }

  bill += "\n---------------------\n";
  bill += `Total Amount: ₹${document.getElementById("total-price").innerText}\n`;
  bill += "Thank you for shopping! 😊";

  document.getElementById("bill-text").innerText = bill;
  document.getElementById("bill-modal").style.display = "flex";


  // Clear cart after checkout
  cart = {};
  totalItems = 0;
  document.getElementById("cart-count").innerText = 0;
  document.getElementById("total-price").innerText = 0;
  displayCart();
}


function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");

    const toast = document.createElement("div");
    toast.classList.add("toast", type);
    toast.innerText = message;

    container.appendChild(toast);

    // trigger animation
    setTimeout(() => toast.classList.add("show"), 50);

    // auto remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}


function showBill(totalAmount, totalItems) {
    const modal = document.getElementById("bill-modal");
    const details = document.getElementById("bill-details");

    details.innerHTML = `
        <p>Total Items: ${totalItems}</p>
        <p>Total Amount: ₹${totalAmount}</p>
    `;

    modal.style.display = "flex";
}

function closeBill() {
    document.getElementById("bill-modal").style.display = "none";
}


function placeOrder() {
    cart = {}; // clear cart
    localStorage.removeItem("cart");
    displayCart(); 
    closeBill();
    showToast("Order placed successfully! 🎉", "success");
}

