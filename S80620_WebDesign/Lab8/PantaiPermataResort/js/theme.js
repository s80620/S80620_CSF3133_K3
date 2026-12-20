
// =========================================
// PANTAI PERMAI RESORT - JAVASCRIPT
// =========================================


// 1. Display Current Year
const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// 2. Set Minimum Booking Date
const checkInInput = document.getElementById("checkIn");

if (checkInInput) {

    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    checkInInput.min = `${year}-${month}-${day}`;
}


// 3. Booking Form Validation
const bookingForm = document.getElementById("bookingForm");
const successMessage = document.getElementById("successMessage");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();
        event.stopPropagation();

        bookingForm.classList.add("was-validated");

        if (bookingForm.checkValidity()) {

            // Show success message
            successMessage.classList.remove("d-none");

            // Show Bootstrap Toast
            const toastElement = document.getElementById("bookingToast");

            if (toastElement) {

                const bookingToast =
                    bootstrap.Toast.getOrCreateInstance(toastElement);

                bookingToast.show();

            }

            // Reset form
            bookingForm.reset();

            // Remove validation styling
            bookingForm.classList.remove("was-validated");

        } else {

            successMessage.classList.add("d-none");

        }

    });

}


// 4. Close Mobile Navbar After Clicking Link
const navLinks = document.querySelectorAll(".navbar .nav-link");
const navbarMenu = document.getElementById("mainNavbar");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (navbarMenu && navbarMenu.classList.contains("show")) {

            const menu =
                bootstrap.Collapse.getOrCreateInstance(navbarMenu);

            menu.hide();

        }

    });

});


// 5. Highlight Navigation Link Based on Current Section
const sections = document.querySelectorAll("section[id]");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                const currentId = entry.target.getAttribute("id");

                navLinks.forEach(function(link) {

                    link.classList.remove("active");

                    if (link.getAttribute("href") === "#" + currentId) {

                        link.classList.add("active");

                    }

                });

            }

        });

    }, {
        rootMargin: "-30% 0px -60% 0px"
    });

    sections.forEach(function(section) {

        observer.observe(section);

    });

}
