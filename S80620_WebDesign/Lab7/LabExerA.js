// Automatic Slideshow

let slideIndex = 0;

function showSlides() {

    const slides = document.getElementsByClassName("slide");

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;

    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    if (slides.length > 0) {
        slides[slideIndex - 1].style.display = "block";
    }

    setTimeout(showSlides, 3000);
}

showSlides();


// Volunteer Progress Bar

let progress = 0;

const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const progressText = document.getElementById("progressText");
const fullMessage = document.getElementById("fullMessage");
const progressContainer = document.querySelector(".progress-container");

function updateProgress() {

    progressBar.style.width = progress + "%";

    progressText.textContent = progress + "% registered";

    progressContainer.setAttribute(
        "aria-valuenow",
        String(progress)
    );

    if (progress >= 100) {

        fullMessage.textContent = "Registration full!";

        joinButton.disabled = true;

    } else {

        fullMessage.textContent = "";

        joinButton.disabled = false;
    }
}


// Join Button

joinButton.addEventListener("click", function () {

    progress = Math.min(progress + 10, 100);

    updateProgress();

});


// Reset Button

resetButton.addEventListener("click", function () {

    progress = 0;

    updateProgress();

});


// FAQ Function

const faqButtons = document.querySelectorAll(".collapsible");

faqButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const panel = button.nextElementSibling;

        const isOpen = panel.style.display === "block";

        panel.style.display = isOpen ? "none" : "block";

    });

});