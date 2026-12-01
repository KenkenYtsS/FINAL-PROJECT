let cart = [];

function addToCart(name, price) {
  cart.push({name, price});
  updateCart();
  alert(name + " added to cart!");
}

function updateCart() {
  let items = document.getElementById("cartItems");
  let total = 0;

  items.innerHTML = "";

  cart.forEach((item, index) => {
    total += item.price;

    items.innerHTML += `
      <div class="cart-item">
        ${item.name} - ₱${item.price}
        <button onclick="removeItem(${index})">
          Remove
        </button>
      </div>
    `;
  });

  if (cart.length === 0) {
    items.innerHTML = "Your cart is empty.";
  }

  document.getElementById("total").innerText = total;
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function clearCart() {
  cart = [];
  updateCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  let total = cart.reduce((sum, item) => sum + item.price, 0);

  alert("Thank you for shopping!\nYour total is ₱" + total);

}