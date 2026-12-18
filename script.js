
// Add food items to the cart

function addToCart(name, price) {

    let cart = JSON.parse(
        localStorage.getItem("cart")
    ) || [];

    let existingItem = cart.find(
        item => item.name === name
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert(name + " added to cart!");
}

// Display cart items

function displayCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartItems = document.getElementById("cartItems");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    }

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="service-card">

                <h3>${item.name}</h3>

                <p>Price: ₹${item.price}</p>

                <button onclick="changeQuantity(${index}, -1)">
                    -
                </button>

                <strong>${item.quantity}</strong>

                <button onclick="changeQuantity(${index}, 1)">
                    +
                </button>

                <p>Subtotal: ₹${item.price * item.quantity}</p>

                <button onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        `;
    });

    document.getElementById("totalAmount").textContent = total;
}


// Change food quantity

function changeQuantity(index, change) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}


// Remove food item

function removeItem(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}


// Place demo order

function placeOrder() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Demo order placed successfully!");

    localStorage.removeItem("cart");

    displayCart();
}


document.addEventListener("DOMContentLoaded", displayCart);

// Seat Availability System

function displayTables() {

    const tableList = document.getElementById("tableList");

    if (!tableList) return;

    const occupiedTables = [2, 5, 7, 9, 11];

    for (let i = 1; i <= 12; i++) {

        const occupied = occupiedTables.includes(i);

        tableList.innerHTML += `
            <div class="table-card ${occupied ? 'occupied' : 'available'}">

                <span>🪑</span>

                <h3>Table ${i}</h3>

                <p>Total Seats: 4</p>

                <p>Available Seats: ${occupied ? 0 : 4}</p>

                <strong>
                    ${occupied ? 'Occupied' : 'Available'}
                </strong>

            </div>
        `;
    }
}

document.addEventListener("DOMContentLoaded", displayTables);
