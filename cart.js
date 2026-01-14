/* =========================
   DOMINO'S CART SYSTEM
   ========================= */

// Get cart from storage
function getCart() {
    return JSON.parse(localStorage.getItem("dominosCart")) || [];
}

// Save cart
function saveCart(cart) {
    localStorage.setItem("dominosCart", JSON.stringify(cart));
    updateCartCount();
}

// Add item
function addToCart(name, price, image, btn) {
    let cart = getCart();
    let existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            name,
            price,
            image,
            quantity: 1
        });
    }

    saveCart(cart);

    // Button feedback
    if (btn) {
        btn.innerText = "ADDED ✔";
        btn.classList.add("added");
        setTimeout(() => {
            btn.innerText = "ADD";
            btn.classList.remove("added");
        }, 1000);
    }

    showToast("Item added to cart 🍕");
}

// Update cart badge
function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((s, i) => s + i.quantity, 0);
    const badge = document.getElementById("cartCount");

    if (badge) {
        badge.innerText = count;
        badge.style.display = count > 0 ? "flex" : "none";
    }
}

// Toast
function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    document.getElementById("toastMessage").innerText = msg;
    toast.classList.add("show");

    setTimeout(() => toast.classList.remove("show"), 2000);
}

// Load on every page
document.addEventListener("DOMContentLoaded", updateCartCount);
