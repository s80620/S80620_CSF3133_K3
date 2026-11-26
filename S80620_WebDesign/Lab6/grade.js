/*
Error 1 (grade.html, Line 9):
Missing return statement in onsubmit.
Correct: onsubmit="return checkMark(event)"

Error 2 (grade.html, Line 17):
showtable() uses incorrect function capitalization.
Correct: showTable()

Error 3 (grade.html, Line 19):
Incorrect JavaScript filename.
Correct: grades.js changed to grade.js

Error 4 (grade.js, Line 5):
Assignment operator (=) used instead of comparison (===).

Error 5 (grade.js, Line 9):
isNan() has incorrect capitalization.
Correct: isNaN()

Error 6 (grade.js, Line 14):
Logical AND (&&) should be logical OR (||).

Error 7 (grade.js, Line 28):
getElementByID() has incorrect capitalization.
Correct: getElementById()

Error 8 (grade.js, Line 30):
style.colour is incorrect.
Correct: style.color

Error 9 (grade.js, Line 38):
For loop starts at 1 instead of 0.
Correct: let i = 0

Error 10 (grade.js, Line 42):
innerHtml has incorrect capitalization.
Correct: innerHTML

Error 11:
Form submission reloads the page if the function returns true.
Correct: Use event.preventDefault() and return false.

Additional features:
- Empty mark validation.
- Grade colour changes.
- Random Mark button.
- Display current date and time.
*/

function checkMark() {

    let name = document.forms["gradeForm"]["name"].value;

    let mark = document.forms["gradeForm"]["mark"].value;


    if (name = "") {

        alert("Name must be filled out.");

        return false;

    }


    if (isNan(mark)) {

        alert("Please enter a valid numeric value.");

        return false;

    }


    mark = parseInt(mark);


    if (mark < 0 && mark > 100) {

        alert("Mark must be between 0 and 100.");

        return false;

    }


    let grade;

    if (mark >= 80) {

        grade = "A";

    } else if (mark >= 65) {

        grade = "B";

    } else if (mark >= 50) {

        grade = "C";

    } else {

        grade = "F";

    }


    document.getElementByID("result").innerHTML =
        name + " got grade " + grade;


    document.getElementById("result").style.colour = "green";

    return true;

}


function showTable() {

    let grades = ["A", "B", "C", "F"];

    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "<table>";

    for (let i = 1; i < grades.length; i++) {

        tableHTML += "<tr><td>" + grades[i] + "</td><td>" +
            ranges[i] + "</td></tr>";

    }

    tableHTML += "</table>";

    document.getElementById("tableContainer").innerHtml = tableHTML;

}