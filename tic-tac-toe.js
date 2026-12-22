const username = localStorage.getItem("username");
const play_board = document.getElementById('game-play');
const squares = document.getElementsByClassName('square');
const players = ['X', 'O'];
const winningCombinations = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]
let userChoice;
let compChoice;

function startPlay() {
    const symbol = document.getElementById("symbol");

    userChoice = symbol.value.toUpperCase();

    if (userChoice === 'X') {
        compChoice = 'O';
    } else if (userChoice === 'O') {
        compChoice = 'X';
    } else {
        result.textContent = "Please enter X or O.";
        return;
    }

    result.textContent = `You are ${userChoice}. Computer is ${compChoice}.`;

    document.getElementById("user-choice").style.display = "none";
    document.getElementById("startPlay").style.display = "none";

}



function getSquares(char) {
    let emptySquares = [];
    for (let square of squares) {
        if (square.textContent === char) {
            emptySquares.push(square);
        }

    }
    return emptySquares;
}
function compPlay() {
    let emptySquares = getSquares('');
    if (emptySquares.length === 0) {
        return;
    }
    let randomSquare = Math.floor(Math.random() * emptySquares.length);
    emptySquares[randomSquare].textContent = compChoice;

}
function checkIfWon(choice) {
    let indexes = [];
    for (let sq of getSquares(choice)) {
        indexes.push(parseInt(sq.ariaLabel));
    }

    for (let combo of winningCombinations) {
        let hasWon = true;

        for (let id of combo) {
            if (!indexes.includes(id)) {
                hasWon = false;
                break;
            }
        }

        if (hasWon) {
            return true;
        }
    }

    return false;
}

function announceWinner(winner) {
    play_board.style.fontStyle = "italic";
    play_board.style.fontWeight = "bold";
    play_board.textContent = `${winner} wins.`;
}

function gamePlay(entry) {
    entry.textContent = userChoice;
    let isUserWon = checkIfWon(userChoice);
    if (isUserWon) {
        announceWinner(username);
        starShower();
        return;
    }
    compPlay();
    let isComputerWon = checkIfWon(compChoice);
    if (isComputerWon) {
        announceWinner("The Computer");
        return;
    }
    let empty_squares = getSquares("").length;
    if (empty_squares === 0) {
        play_board.textContent = "Its a draw match"
    }

}
for (let entry of squares) {

    entry.addEventListener('click', function () {
        gamePlay(entry);
    });

}
function restartGame() {
    location.reload();
}