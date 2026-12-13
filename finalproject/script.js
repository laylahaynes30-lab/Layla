
const cardGrid = document.getElementById("card-grid");
const movesText = document.getElementById("moves");
const message = document.getElementById("message");
const restartButton = document.getElementById("restart");

let firstCard = null;
let secondCard = null;
let moves = 0;
let matches = 0;
let locked = false;

const symbols = ["★", "♥", "☀", "♫", "●", "◆"];

function startGame() {
    cardGrid.innerHTML = "";

    firstCard = null;
    secondCard = null;
    moves = 0;
    matches = 0;
    locked = false;

    movesText.textContent = moves;
    message.textContent = "";

    let cards = [...symbols, ...symbols];

    cards.sort(() => Math.random() - 0.5);

    cards.forEach(function(symbol) {
        let card = document.createElement("button");

        card.classList.add("card");
        card.textContent = "?";
        card.dataset.symbol = symbol;

        card.addEventListener("click", function() {
            flipCard(card);
        });

        cardGrid.appendChild(card);
    });
}

function flipCard(card) {
    if (locked || card.classList.contains("matched")) {
        return;
    }

    if (card === firstCard) {
        return;
    }

    card.textContent = card.dataset.symbol;

    if (firstCard === null) {
        firstCard = card;
    } else {
        secondCard = card;
        moves++;
        movesText.textContent = moves;

        checkMatch();
    }
}

function checkMatch() {
    if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matches++;

        firstCard = null;
        secondCard = null;

        if (matches === symbols.length) {
            message.textContent = "You won! Great job!";
        }

    } else {
        locked = true;

        setTimeout(function() {
            firstCard.textContent = "?";
            secondCard.textContent = "?";

            firstCard = null;
            secondCard = null;

            locked = false;
        }, 1000);
    }
}

restartButton.addEventListener("click", startGame);

startGame();
