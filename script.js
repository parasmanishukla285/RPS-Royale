
const playerScoreElement = document.getElementById("playerScore");
const computerScoreElement = document.getElementById("computerScore");

const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");

const playerChoiceName = document.getElementById("playerChoiceName");
const computerChoiceName = document.getElementById("computerChoiceName");

const resultBox = document.getElementById("resultBox");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");

const winsElement = document.getElementById("wins");
const lossesElement = document.getElementById("losses");
const drawsElement = document.getElementById("draws");

const choiceButtons = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("resetBtn");

let playerScore = 0;
let computerScore = 0;

let wins = 0;
let losses = 0;
let draws = 0;

// Actual Rock, Paper and Scissors drawings

const drawings = {
    rock: `
        <svg viewBox="0 0 100 100" aria-hidden="true">
            <path d="M18 65 L25 36 L43 19 L70 25 L86 49 L81 73 L58 84 L31 80 Z"/>
            <path d="M25 36 L49 43 L70 25"/>
            <path d="M49 43 L58 84 M49 43 L31 80"/>
            <path d="M49 43 L86 49 L58 84"/>
            <path d="M25 36 L18 65"/>
        </svg>
    `,

    paper: `
        <svg viewBox="0 0 100 100" aria-hidden="true">
            <path d="M27 13 H62 L78 29 V87 H27 Z"/>
            <path d="M62 13 V29 H78"/>
            <path d="M39 45 H66 M39 56 H66 M39 67 H59"/>
        </svg>
    `,

    scissors: `
        <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="29" cy="70" r="11"/>
            <circle cx="48" cy="78" r="11"/>
            <path d="M37 62 L76 18 L82 22 L51 68"/>
            <path d="M37 78 L76 18"/>
            <path d="M51 68 L82 22"/>
        </svg>
    `
};

const choices = ["rock", "paper", "scissors"];

// Find the winner

function getWinner(player, computer) {

    if (player === computer) {
        return "draw";
    }

    if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
    ) {
        return "win";
    }

    return "lose";
}

// Display selected drawing

function showMove(element, choice) {
    element.innerHTML = drawings[choice];
}

// Update scoreboard

function updateScore() {

    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;

    winsElement.textContent = wins;
    lossesElement.textContent = losses;
    drawsElement.textContent = draws;

}

// Display game result

function showResult(result) {

    resultBox.className = "result-box";

    if (result === "win") {

        resultTitle.textContent = "You won!";
        resultMessage.textContent = "Nice move. You outplayed the computer.";

        resultBox.classList.add("win");

        playerScore++;
        wins++;

    } else if (result === "lose") {

        resultTitle.textContent = "Computer wins!";
        resultMessage.textContent = "Not your round. Try another move.";

        resultBox.classList.add("lose");

        computerScore++;
        losses++;

    } else {

        resultTitle.textContent = "It's a draw!";
        resultMessage.textContent = "Both of you made the same move.";

        resultBox.classList.add("draw");

        draws++;

    }

    updateScore();

}

// Main game function

function playGame(playerMove) {

    const computerMove =
        choices[Math.floor(Math.random() * choices.length)];

    showMove(playerDisplay, playerMove);
    showMove(computerDisplay, computerMove);

    playerChoiceName.textContent = playerMove.toUpperCase();
    computerChoiceName.textContent = computerMove.toUpperCase();

    const result = getWinner(playerMove, computerMove);

    showResult(result);

}

// Handle choice buttons

choiceButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const playerMove = button.dataset.choice;

        playGame(playerMove);

    });

});

// Reset game

function resetGame() {

    playerScore = 0;
    computerScore = 0;

    wins = 0;
    losses = 0;
    draws = 0;

    playerDisplay.innerHTML = '<span class="placeholder">?</span>';
    computerDisplay.innerHTML = '<span class="placeholder">?</span>';

    playerChoiceName.textContent = "Waiting for you";
    computerChoiceName.textContent = "Waiting for you";

    resultBox.className = "result-box";

    resultTitle.textContent = "Ready to play?";
    resultMessage.textContent = "Pick your move below to start the game.";

    updateScore();

}

resetBtn.addEventListener("click", resetGame);

// Initial scoreboard

updateScore();
