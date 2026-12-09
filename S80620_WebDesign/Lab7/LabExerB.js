// Get HTML Elements

const membershipForm =
    document.getElementById("membershipForm");

const requiredFields =
    Array.from(
        membershipForm.querySelectorAll("[required]")
    );

const formProgress =
    document.getElementById("formProgress");

const progressLabel =
    document.getElementById("progressLabel");

const readyMessage =
    document.getElementById("readyMessage");

const progressTrack =
    document.querySelector(".progress-track");

const formMessage =
    document.getElementById("formMessage");


// Update Form Progress

function updateFormProgress() {

    const completedFields =
        requiredFields.filter(function(field) {

            return field.value.trim() !== "";

        }).length;


    // Each field represents 25%

    const percentage = completedFields * 25;


    // Update Progress Bar

    formProgress.style.width = percentage + "%";


    // Update Percentage Text

    progressLabel.textContent =
        "Form completion: " + percentage + "%";


    progressTrack.setAttribute(
        "aria-valuenow",
        String(percentage)
    );


    // Display Message at 100%

    if (percentage === 100) {

        readyMessage.textContent =
            "Ready to submit!";

    } else {

        readyMessage.textContent = "";

    }

}


// Detect User Input

requiredFields.forEach(function(field) {

    field.addEventListener(
        "input",
        updateFormProgress
    );

    field.addEventListener(
        "change",
        updateFormProgress
    );

});


// Submit Registration Form

membershipForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        formMessage.textContent =
            "Thank you! Your registration form is complete.";

        membershipForm.reset();

        updateFormProgress();

    }
);


// Initial Progress

updateFormProgress();