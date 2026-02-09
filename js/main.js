
const game = new Game();
const checkSetBtn = document.getElementById("check-set-btn");
const gameBoard = document.getElementById("game-board");
const reset = document.getElementById("reset-game-btn");
const cards = []
let selectedCards = [];

// First lets generate the first 12 cards.
for (let i = 0; i < 12; i++) {
    const newCard = new Card();
    cards.push(newCard);
    gameBoard.appendChild(newCard.cardElement);
}

reset.addEventListener("click", () => {
    // Clear the game board
    gameBoard.innerHTML = "";
    for (let i = 0; i < 12; i++) {
        const newCard = new Card();
        cards.push(newCard);
        gameBoard.appendChild(newCard.cardElement);
    }
});

// Only start the game when the start button is clicked, which will enable all features
const startGameBtn = document.getElementById("new-game-btn");
startGameBtn.addEventListener("click", () => {
    // For each card element, add an event listener that will support logic
    cards.forEach(card => {
        card.cardElement.addEventListener("click", () => {
            // If already selected then deselect
            if (card.cardElement.classList.contains("selected")) {
                card.cardElement.classList.remove("selected");
                // Checks the selectedCards array for the card that was deselected, and removes it from the array
                selectedCards = selectedCards.filter(c => c.cardElement !== card.cardElement);
            }
            // If not selected then select
            else if (selectedCards.length < 3) {
                card.cardElement.classList.add("selected");
                selectedCards.push(card);
            }
            // Enable / disable Check Set button if selectedCards array has 3 cards in it or not
            checkSetBtn.disabled = selectedCards.length !== 3;
        });
    });

    checkSetBtn.addEventListener("click", () => {
        // Checks for Set
        selectedCards.forEach(card => console.log(card.cardElement.dataset)); // Logs the data attributes of the selected cards to the console for testing purposes
        selectedCards.forEach(card => console.log(card.getProps()));
        const isSet = checkForSet(selectedCards);

        if (isSet) {
            console.log("Found a SET!");
        } else {
            console.log("Not a set.");
        }
        // Reset selection
        selectedCards.forEach(card => card.cardElement.classList.remove("selected"));
        selectedCards = [];
        checkSetBtn.disabled = true;
    });
});

// Function that return true if the card elements in the array form a set.
// PARAM: arrayOfCards (an array of 3 Card objects)
function checkForSet(arrayOfCards) {
    const checks = [true, true, true, true];

    const shapeCheck = [
        arrayOfCards[0].getProps().shape,
        arrayOfCards[1].getProps().shape,
        arrayOfCards[2].getProps().shape,
    ];
    const colorCheck = [
        arrayOfCards[0].getProps().color,
        arrayOfCards[1].getProps().color,
        arrayOfCards[2].getProps().color,
    ];
    const shadingCheck = [
        arrayOfCards[0].getProps().shading,
        arrayOfCards[1].getProps().shading,
        arrayOfCards[2].getProps().shading,
    ];
    const numOfShapesCheck = [
        arrayOfCards[0].getProps().numOfShapes,
        arrayOfCards[1].getProps().numOfShapes,
        arrayOfCards[2].getProps().numOfShapes,
    ];

    // Checks if the cards have all different or all same shapes
    if (shapeCheck.includes("diamond") && shapeCheck.includes("oval") && shapeCheck.includes("squiggle")) {
        checks[0] = true;
    } else {
        for (let i = 1; i < 3; i++) {
            if (shapeCheck[i] != shapeCheck[0]) {
                checks[0] = false;
            };
        };
    };

    // Checks if the cards have all different or all same color
    if (colorCheck.includes("red") && colorCheck.includes("green") && colorCheck.includes("purple")) {
        checks[1] = true;
    } else {
        for (let i = 1; i < 3; i++) {
            if (colorCheck[i] != colorCheck[0]) {
                checks[1] = false;
            };
        };
    };

    // Checks if the cards have all different or all same shading
    if (shadingCheck.includes("solid") && shadingCheck.includes("striped") && shadingCheck.includes("outlined")) {
        checks[2] = true;
    } else {
        for (let i = 1; i < 3; i++) {
            if (shadingCheck[i] != shadingCheck[0]) {
                checks[2] = false;
            };
        };
    };

    // Checks if the cards have all different or all same numOfShapes
    if (numOfShapesCheck.includes(1) && numOfShapesCheck.includes(2) && numOfShapesCheck.includes(3)) {
        checks[3] = true;
    } else {
        for (let i = 1; i < 3; i++) {
            if (numOfShapesCheck[i] != numOfShapesCheck[0]) {
                checks[3] = false;
            };
        };
    };

    // All of the checks need to be true, for cards in the array to form a set
    return (checks[0] && checks[1] && checks[2] && checks[3]);
};

// A Deck can only hold unique cards, and can hold upto 81 cards.
//
// DECK CLASS EXAMPLES:
// const newDeck = new Deck();  (to create a new deck object)
//
// FUNCTIONS:
// newDeck.insert(a Card object); (a deck can only hold unique cards, and rejects duplicates)
//
// const hasDuplicate = newDeck.contains(a Card object); (will return true if duplicate exists, false otherwise)
//
// newDeck.remove(a Card object); (the card will be removed from the deck)