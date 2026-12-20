// =========================================
// TECHZONE GADGET STORE - JAVASCRIPT
// =========================================


// 1. Shopping Cart Array
let cartItems = [];


// 2. Get HTML Elements
const cartCount = document.getElementById("cartCount");
const cartItemsList = document.getElementById("cartItemsList");
const cartTotal = document.getElementById("cartTotal");

const toastElement = document.getElementById("cartToast");
const toastMessage = document.getElementById("cartToastMessage");


// 3. Display Current Year
const footerYear = document.getElementById("footerYear");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}


// 4. Format Price
function formatPrice(amount) {

    return "RM " + amount.toFixed(2);

}


// 5. Update Cart Information
function updateCart() {

    // Calculate total quantity
    let totalQuantity = 0;

    cartItems.forEach(function (item) {
        totalQuantity += item.quantity;
    });

    // Update cart badge
    cartCount.textContent = totalQuantity;


    // Calculate total price
    let totalPrice = 0;

    cartItems.forEach(function (item) {
        totalPrice += item.price * item.quantity;
    });


    // Display cart items
    cartItemsList.innerHTML = "";


    // If cart is empty
    if (cartItems.length === 0) {

        cartItemsList.innerHTML = `
            <p class="text-muted text-center">
                Your cart is empty.
            </p>
        `;

    } else {

        // Display each product
        cartItems.forEach(function (item) {

            const itemElement = document.createElement("div");

            itemElement.className =
                "cart-item d-flex justify-content-between align-items-center";

            const itemDetails = document.createElement("div");

            const itemName = document.createElement("strong");
            itemName.textContent = item.name;

            const itemQuantity = document.createElement("div");
            itemQuantity.className = "text-muted small";
            itemQuantity.textContent = "Quantity: " + item.quantity;

            itemDetails.appendChild(itemName);
            itemDetails.appendChild(itemQuantity);


            const itemPrice = document.createElement("strong");

            itemPrice.textContent = formatPrice(
                item.price * item.quantity
            );


            itemElement.appendChild(itemDetails);
            itemElement.appendChild(itemPrice);

            cartItemsList.appendChild(itemElement);

        });

    }


    // Update total price
    cartTotal.textContent = formatPrice(totalPrice);

}


// 6. Add Product to Cart
const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const productName = button.dataset.product;
        const productPrice = Number(button.dataset.price);


        // Check whether product already exists in cart
        const existingProduct = cartItems.find(function (item) {

            return item.name === productName;

        });


        if (existingProduct) {

            // Increase quantity
            existingProduct.quantity++;

        } else {

            // Add new product
            cartItems.push({

                name: productName,
                price: productPrice,
                quantity: 1

            });

        }


        // Update shopping cart
        updateCart();


        // Show Bootstrap Toast
        toastMessage.textContent =
            productName + " added to your cart successfully.";

        const cartToast = bootstrap.Toast.getOrCreateInstance(toastElement);

        cartToast.show();

    });

});


// 7. Contact Form
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (contactForm.checkValidity()) {

            alert("Thank you! Your message has been submitted.");

            contactForm.reset();

        } else {

            contactForm.reportValidity();

        }

    });

}


// 8. Checkout Button
const checkoutButton = document.getElementById("checkoutButton");

if (checkoutButton) {

    checkoutButton.addEventListener("click", function () {

        if (cartItems.length === 0) {

            alert("Your shopping cart is empty.");

            return;

        }


        alert("Thank you for shopping with TechZone!");

        // Clear cart after checkout
        cartItems = [];

        updateCart();


        // Close modal
        const cartModalElement = document.getElementById("cartModal");

        const cartModal = bootstrap.Modal.getOrCreateInstance(
            cartModalElement
        );

        cartModal.hide();

    });

}


// 9. Close Mobile Navigation After Clicking a Link
const navLinks = document.querySelectorAll(".navbar .nav-link");
const mainMenu = document.getElementById("mainMenu");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (mainMenu && mainMenu.classList.contains("show")) {

            const menu = bootstrap.Collapse.getOrCreateInstance(mainMenu);

            menu.hide();

        }

    });

});