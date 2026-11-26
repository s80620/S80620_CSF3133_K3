// Function to check student name and mark
function checkMark(event) {

    // Prevent page from refreshing
    if (event) {

        event.preventDefault();

    }


    // Get student input
    let name = document.getElementById("name").value.trim();

    let markInput = document.getElementById("mark").value.trim();


    // Check empty name
    if (name === "") {

        alert("Name must be filled out.");

        return false;

    }


    // Check empty mark
    if (markInput === "") {

        alert("Mark field cannot be empty.");

        return false;

    }


    // Check whether mark is numeric
    if (isNaN(markInput)) {

        alert("Please enter a valid numeric value.");

        return false;

    }


    // Convert input to number
    let mark = Number(markInput);


    // Check mark range
    if (mark < 0 || mark > 100) {

        alert("Mark must be between 0 and 100.");

        return false;

    }


    // Determine student grade
    let grade;


    if (mark >= 80) {

        grade = "A";

    }

    else if (mark >= 65) {

        grade = "B";

    }

    else if (mark >= 50) {

        grade = "C";

    }

    else {

        grade = "F";

    }


    // Display result
    let resultElement = document.getElementById("result");

    resultElement.innerHTML =
        name + " got grade " + grade;


    // Change result colour according to grade
    if (grade === "A" || grade === "B") {

        resultElement.style.color = "green";

    }

    else if (grade === "C") {

        resultElement.style.color = "orange";

    }

    else {

        resultElement.style.color = "red";

    }


    // Display date and time
    document.getElementById("checkedTime").innerHTML =

        "Checked on: " + new Date();


    return false;

}


// Function to generate random mark
function generateRandomMark() {

    // Generate random number from 0 to 100
    let randomMark = Math.floor(Math.random() * 101);


    // Display random mark in input field
    document.getElementById("mark").value = randomMark;

}


// Function to display grade table
function showTable() {

    // Arrays for grades and mark ranges
    let grades = ["A", "B", "C", "F"];

    let ranges = ["80-100", "65-79", "50-64", "0-49"];


    // Create table HTML
    let tableHTML = "<table>";


    // Add table heading
    tableHTML +=
        "<tr>" +
        "<th>Grade</th>" +
        "<th>Mark Range</th>" +
        "</tr>";


    // Display all grades using for loop
    for (let i = 0; i < grades.length; i++) {

        tableHTML +=

            "<tr>" +

            "<td>" + grades[i] + "</td>" +

            "<td>" + ranges[i] + "</td>" +

            "</tr>";

    }


    // Close table
    tableHTML += "</table>";


    // Display table on webpage
    document.getElementById("tableContainer").innerHTML =
        tableHTML;

}