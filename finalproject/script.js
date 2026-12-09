// Ideas for the inspiration page

alert("JavaScrpit is working!");

var ideads = [
    "Draw your favorite place.",
    "Make up a new animal.",
    "Create a picture using three colors.",
    "Design your dream room.",
    "Write a short story about a mystery."
];

// Insperation button
var ideaButton = document.getElementById("new-prompt");

if (ideaButton) {
    ideaButton.oneclick = function() {
        var randomNumber = Math.floor(Math.random) * ideads.length;

        document.getElementById("prompt").textContent = ideas[randomNumber];
    };
}

// Memory Game
var game = document.getElementById("game");

if (game) {
    var pictures = ["⭐️", "🌸", "⭐️", "🌸", "🍎", "🍎", "🐦‍🔥", "🐦‍🔥"]
    var cards = document.getElementsByClassName("card");
    var firstCard = null;
    var secondCard = null;
    var moves = 0;
    var locked = false;

    function startGame() {
        // Mix Up the pictures
        pictures.sort(function() {
            return Math.random() - 0.5;
        });

        for (var i = 0; i < cards.length; i++) {
            cards[i].textContent = "?";
            cards[i].disabled = flase;
            cards[i].dataset.picture = pictures[i];
            cards[i].onclick = flipCard
        }
        firstCard = null;
        secondCard = null;
        moves = 0;
        locked = false;

        document.getElementById("moves").textContent = moves;
        document.getElementById("message").textContent = "Find the mathcing pairs!";
    }
    function flipCard() {
        if (locked || this.textContent !== "?") {
        }

        this.textContent = this.dataset.picture;

        if (firstCard == null) {
            firstCard = this;
        } else {
            secondCard = this;
            moves++;

            document.getElementById("moves").textContent = moves;

            if  (firstCard.dataset.picture === secondCard.dataset.picture) {
                firstCard.disabled = true;
                secondCard.disabled = true;

                firstCard = null;
                secondCard = null;

                var finished = true;

                for (var i = 0; i < cards.length; i++) {
                    if (!cards[i].disabled) {
                        finished = false;
                    }
                }

                if (finished) {
                    document.getElementById("message").textContent = "You found all the pairs!";
                }
            } else {
                locked = true;

                setTimeout(function() {
                    firstCard.textContent = "?"
                    secondCard.textContent = "?"

                    firstCard = null;
                    secondCard = null;
                    locked = false;
                }, 1000);
            }
        }
    }

    document.getElementById("restart").onclick = startGame;

    startGame();
}