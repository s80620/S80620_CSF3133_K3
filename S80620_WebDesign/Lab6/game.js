// Variables to store game scores and results
let results = [];

let wins = 0;
let losses = 0;
let draws = 0;

let gameStarted = false;
let roundNumber = 0;


// Function to start the game
function startGame() {

    let name = document.getElementById("playerName").value.trim();

    // Check whether name is empty
    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    gameStarted = true;

    document.getElementById("welcome").innerHTML =
        "Welcome, " + name + "!";

    // Display game start date and time
    document.getElementById("startTime").innerHTML =
        "Game started on: " + new Date();

    document.getElementById("result").innerHTML =
        "Choose Rock, Paper or Scissors to begin.";

}


// Function to generate computer choice
function getComputerChoice() {

    let choices = ["rock", "paper", "scissors"];

    let randomIndex = Math.floor(Math.random() * 3);

    return choices[randomIndex];

}


// Function to play one round
function playRound(playerChoice) {

    // Check whether the game has started
    if (!gameStarted) {

        alert("Click Start Game first.");
        return;

    }

    let computerChoice = getComputerChoice();

    let roundResult;

    // Determine the winner
    if (playerChoice === computerChoice) {

        roundResult = "Draw";
        draws++;

    }

    else if (

        (playerChoice === "rock" &&
         computerChoice === "scissors") ||

        (playerChoice === "scissors" &&
         computerChoice === "paper") ||

        (playerChoice === "paper" &&
         computerChoice === "rock")

    ) {

        roundResult = "Win";
        wins++;

    }

    else {

        roundResult = "Lose";
        losses++;

    }


    // Change player and computer images
    document.getElementById("playerImg").src =
        playerChoice + ".png";

    document.getElementById("computerImg").src =
        computerChoice + ".png";


    // Display player and computer choices
    document.getElementById("playerChoice").innerHTML =
        playerChoice;

    document.getElementById("computerChoice").innerHTML =
        computerChoice;


    // Display round result
    let resultElement = document.getElementById("result");

    resultElement.innerHTML =
        "You chose " + playerChoice +
        ". Computer chose " + computerChoice +
        ". Result: " + roundResult;


    // Change result colour
    if (roundResult === "Win") {

        resultElement.style.color = "green";

    }

    else if (roundResult === "Lose") {

        resultElement.style.color = "red";

    }

    else {

        resultElement.style.color = "grey";

    }


    // Store result in array
    results.push(roundResult);

    roundNumber++;


    // Update scoreboard
    document.getElementById("wins").innerHTML = wins;

    document.getElementById("losses").innerHTML = losses;

    document.getElementById("draws").innerHTML = draws;


    // Add round to history table
    document.getElementById("historyBody").innerHTML +=

        "<tr>" +
        "<td>" + roundNumber + "</td>" +
        "<td>" + playerChoice + "</td>" +
        "<td>" + computerChoice + "</td>" +
        "<td>" + roundResult + "</td>" +
        "</tr>";


    document.getElementById("summary").innerHTML = "";

}


// Function to show game summary
function showSummary() {

    if (!gameStarted) {

        alert("Click Start Game first.");
        return;

    }

    let totalWins = 0;

    // Count total wins using for loop
    for (let i = 0; i < results.length; i++) {

        if (results[i] === "Win") {

            totalWins++;

        }

    }


    let totalRounds = results.length;

    // Calculate win percentage
    let percentage = 0;

    if (totalRounds > 0) {

        percentage = Math.round(
            (totalWins / totalRounds) * 100
        );

    }


    // Display summary
    document.getElementById("summary").innerHTML =

        "You played " + totalRounds +
        " rounds and won " + percentage + "%.";

}


// Function to reset the game
function resetGame() {

    wins = 0;
    losses = 0;
    draws = 0;

    roundNumber = 0;

    results = [];

    gameStarted = false;


    // Reset scoreboard
    document.getElementById("wins").innerHTML = 0;

    document.getElementById("losses").innerHTML = 0;

    document.getElementById("draws").innerHTML = 0;


    // Clear history
    document.getElementById("historyBody").innerHTML = "";


    // Clear result and summary
    document.getElementById("result").innerHTML =
        "Game has been reset.";

    document.getElementById("result").style.color =
        "#243447";

    document.getElementById("summary").innerHTML = "";


    // Reset images and labels
    document.getElementById("playerImg").src = "rock.png";

    document.getElementById("computerImg").src = "rock.png";

    document.getElementById("playerChoice").innerHTML =
        "Waiting...";

    document.getElementById("computerChoice").innerHTML =
        "Waiting...";


    // Clear player information
    document.getElementById("playerName").value = "";

    document.getElementById("welcome").innerHTML = "";

    document.getElementById("startTime").innerHTML = "";

}