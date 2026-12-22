// script for rock paper scissors game 
let attempt = 0;
let myScore = 0;
let compScore = 0;
let tie = 0;
const username = localStorage.getItem("username");
let canvas;
let ctx;
let stars = [];
let isDone = false;
let exitTimer = null;

function playRPS(userChoice) {
    if (isDone) {
        return;
    }
    const choices = ["Rock", "Paper", "Scissors"];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    let result = "";

    // Count every play as one attempt
    attempt++;

    if (userChoice === computerChoice) {
        result = "It's a tie!";
        tie++;
    } else if (
        (userChoice === "Rock" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Rock") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ) {
        result = "You win!";
        myScore++;

    } else {
        result = "You lose!";
        compScore++;
    }

    document.getElementById("result").textContent =
        `You chose ${userChoice}. Computer chose ${computerChoice}. ${result}`;
}



function quitGame() {
    if (confirm("Press OK to quit and see score!") === true) {
        isDone = true;

        //to hide heading, choice,result
        const text = document.getElementById("text");
        text.textContent = "Here's the score board!"
        const choice = document.getElementById("choice");
        const result = document.getElementById("result");

        choice.textContent = "";
        result.textContent = "";

        //show attempt
        document.getElementById("attempt").innerHTML = "Number of attempts: " + attempt;
        //show tie
        document.getElementById("tie").innerHTML = "Number of ties: " + tie;
        // Show my score
        document.getElementById("myScore").innerHTML = "Your score: " + myScore;

        // Show comp score
        document.getElementById("compScore").innerHTML = "Computer score: " + compScore;

        //show final result
        if (myScore > compScore) {
            document.getElementById("finalResult").innerHTML =
                `<span style="font-style: italic;">${username}</span> wins.`;
        } else if (myScore === compScore) {
            document.getElementById("finalResult").innerHTML = "Its a draw match.";
        } else {
            document.getElementById("finalResult").innerHTML = "Computer wins.";
        }

        // Start star effect only when the player wins
        if (myScore > compScore) {
            starShower();
        }

        const countdownElement = document.getElementById("exitCountdown");
        let remainingTime = 5;

        if (exitTimer) {
            clearInterval(exitTimer);
        }

        countdownElement.textContent = `Exiting in ${remainingTime}...`;

        exitTimer = setInterval(function () {
            remainingTime--;
            countdownElement.textContent = `Exiting in ${remainingTime}...`;

            if (remainingTime <= 0) {
                clearInterval(exitTimer);
                window.location.href = "games.html";
            }
        }, 1000);


    } else {

        // Continue playing
        document.getElementById("demo").innerHTML =
            "Let's play again!";
    }
}


