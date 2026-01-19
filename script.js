/***********************
 CART FUNCTIONALITY
************************/

let cart = [];

// Add item to cart
function addToCart(name, price) {
    let item = cart.find(i => i.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
    alert(name + " added to cart ☕");
}

// Update cart display
function updateCart() {
    let cartList = document.getElementById("cart-items");
    let totalPrice = document.getElementById("total-price");

    cartList.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}`;
        cartList.appendChild(li);
        total += item.price * item.quantity;
    });

    totalPrice.textContent = "Total: ₹" + total;
}

// Show / Hide cart
function toggleCart() {
    document.getElementById("cart").classList.toggle("hidden");
}

// Clear cart
function clearCart() {
    cart = [];
    updateCart();
    alert("Cart cleared 🛒");
}

/***********************
 CONTACT US FUNCTIONALITY
************************/

function submitContactForm(event) {
    event.preventDefault(); // stop page refresh

    let name = document.getElementById("contact-name").value.trim();
    let email = document.getElementById("contact-email").value.trim();
    let message = document.getElementById("contact-message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields ❌");
        return;
    }

    alert(
        "Thank you for contacting Coffee Bliss ☕\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Message received successfully!"
    );

    // Clear form after submission
    document.getElementById("contact-form").reset();
}
