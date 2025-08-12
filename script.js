let cartItems = [];

function addToCart(productName, price) {
  // Check if item already exists in cart
  const existingItem = cartItems.find(item => item.name === productName);

  if (existingItem) {
    // If it exists, increase quantity
    existingItem.quantity++;
  } else {
    // Else, add it as new item
    cartItems.push({ name: productName, price, quantity: 1 });
  }

  updateCartCount();
  showCartNotification(productName);
}

// Update the cart count badge
function updateCartCount() {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cart-count").textContent = totalItems;
}

// Show a temporary notification (optional)
function showCartNotification(productName) {
  alert(`${productName} added to cart!`);
}

// Search bar functionality
function searchProducts() {
  const query = document.getElementById("search-bar").value.toLowerCase();
  const products = document.querySelectorAll(".product");

  products.forEach(product => {
    const name = product.querySelector("h2").textContent.toLowerCase();
    product.style.display = name.includes(query) ? "block" : "none";
  });
}
