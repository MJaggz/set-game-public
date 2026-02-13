let game = new Game();
const checkSetBtn = document.getElementById("check-set-btn");
const gameBoard = document.getElementById("game-board");
const popup = document.getElementById("set-popup");
let popupTimer = null;

const hintBtn = document.getElementById("hint-btn");
hintBtn.disabled = true;

const reset = document.getElementById("reset-game-btn");
if (reset) {
    reset.addEventListener("click", () => {
        game.resetGame();
    });
}
const cards = []
let selectedCards = [];

let deck = new Deck();

function resetBoard() {
    gameBoard.innerHTML = "";
    cards.length = 0;
    selectedCards.length = 0;
    checkSetBtn.disabled = true;
    hintBtn.disabled = true;
}

// First lets generate the first 12 cards.
function deal(amount = 12) {
    //clear board

    // const seen = new Set();

    for (let i = 0; i < amount; i++) {
        const newCardObj = deck.dealCard();
        cards.push(newCardObj.cardElement);
        gameBoard.appendChild(newCardObj.cardElement);
        //card props for uniqueness
        // const { shape, color, shading, numOfShapes } = newCardObj.getProps();
        // const key = `${shape}|${color}|${shading}|${numOfShapes}`;
        // if (seen.has(key)) {
        //     //duplicate card = re-roll
        //     continue;
        // } else {
        // seen.add(key);
        // newCardObj.cardElement.dataset.key = key;

    }
}


// Only start the game when the start button is clicked, which will enable all features
const startGameBtn = document.getElementById("new-game-btn");

startGameBtn.addEventListener("click", () => {
    game.timer.reset();
    game.timer.start();
    deck = new Deck(); // Reset the deck for a new game
    resetBoard();

    deal(12); // Deal the initial 12 cards to the board

    let setOnGameBoard = null;
    //Loop checks if cards array has set, otherwise deals 3 more cards; and repeat
    while (setOnGameBoard === null) {
        setOnGameBoard = findAnySet(cards);
        if (setOnGameBoard === null) {
            deal(3);
        } else {
            console.log("There is a set on board!");
        };
    };

    hintBtn.disabled = false; // Enable hint button

    hintBtn.addEventListener("click", () => {
        generateHint(setOnGameBoard); // Generate hint message
        hintBtn.disabled = true; // Disable hint btn after use
    });

    // For each card element, add an event listener that will support logic
    cards.forEach(card => {
        card.addEventListener("click", () => {
            // If already selected then deselect
            if (card.classList.contains("selected")) {
                card.classList.remove("selected");
                // Checks the selectedCards array for the card that was deselected, and removes it from the array
                selectedCards = selectedCards.filter(c => c !== card);
            }
            // If not selected then select
            else if (selectedCards.length < 3) {
                card.classList.add("selected");
                selectedCards.push(card);
            }
            // Enable / disable Check Set button if selectedCards array has 3 cards in it or not
            checkSetBtn.disabled = selectedCards.length !== 3;
        });
    });

    checkSetBtn.addEventListener("click", () => {
        //setValid is true if the selected cards form a set, false if not
        const setValid = isSet(
            selectedCards[0],
            selectedCards[1],
            selectedCards[2]
        );

        if (setValid) {
            console.log("Found a SET!");
            showPopupSuccess();
            //store the set in confirmed sets
            selectedCards.forEach(card => gameBoard.removeChild(card));
            deal(3); // Deal 3 new cards to replace the ones that were removed
            saveConfirmedSet(
                selectedCards[0],
                selectedCards[1],
                selectedCards[2]
            );
            console.log("Confirmed Sets:", getConfirmedSetCount());

            hintBtn.disabled = false; // Enables hint btn 

            setOnGameBoard = null;
            //Loop checks if cards array has set, otherwise deals 3 more cards; and repeat
            while (setOnGameBoard === null) {
                setOnGameBoard = findAnySet(cards);
                if (setOnGameBoard === null) {
                    deal(3);
                } else {
                    console.log("There is a set on board!");
                };
            };

        } else {
            console.log("Not a set.");
            showPopupFail();
        };
        // Reset selection
        selectedCards.forEach(card => card.classList.remove("selected"));
        selectedCards = [];
        checkSetBtn.disabled = true;
    });
});

// Function that generates a hint message
// PARAM: array of 3 cards that form a set
function generateHint(setOnBoard) {
    // Randomly picks between attirbutes of the set to display message
    switch (Math.floor(Math.random() * 4) + 1) {
        case 1:
            if (setOnBoard[0].dataset.shape == setOnBoard[1].dataset.shape) {
                console.log("HINT: The set of cards have all the same shapes.");
            } else {
                console.log("HINT: The set of cards have all different shapes.");
            };
            break;
        case 2:
            if (setOnBoard[0].dataset.color == setOnBoard[1].dataset.color) {
                console.log("HINT: The set of cards have all the same color.");
            } else {
                console.log("HINT: The set of cards have all different colors.");
            };
            break;
        case 3:
            if (setOnBoard[0].dataset.shading == setOnBoard[1].dataset.shading) {
                console.log("HINT: The set of cards have all the same shading.");
            } else {
                console.log("HINT: The set of cards have all different shading.");
            };
            break;
        case 4:
            if (setOnBoard[0].dataset.numOfShapes == setOnBoard[1].dataset.numOfShapes) {
                console.log("HINT: The set of cards have all the same number of shapes.");
            } else {
                console.log("HINT: The set of cards have all different number of shapes.");
            };
            break;
    };
};

// Function that return true if the card elements in the array form a set.
// PARAM: arrayOfCards (an array of 3 Card objects)
function checkForSet(arrayOfCards) {
    console.log(arrayOfCards);
    const checks = [true, true, true, true];

    const shapeCheck = [
        arrayOfCards[0].dataset.shape,
        arrayOfCards[1].dataset.shape,
        arrayOfCards[2].dataset.shape,
    ];
    console.log(shapeCheck);

    const colorCheck = [
        arrayOfCards[0].dataset.color,
        arrayOfCards[1].dataset.color,
        arrayOfCards[2].dataset.color,
    ];
    console.log(colorCheck);

    const shadingCheck = [
        arrayOfCards[0].dataset.shading,
        arrayOfCards[1].dataset.shading,
        arrayOfCards[2].dataset.shading,
    ];
    console.log(shadingCheck);

    const numOfShapesCheck = [
        arrayOfCards[0].dataset.numOfShapes,
        arrayOfCards[1].dataset.numOfShapes,
        arrayOfCards[2].dataset.numOfShapes,
    ];
    console.log(numOfShapesCheck);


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

function showPopupSuccess(msg, success){

    popup.classList.remove("hidden");
    popup.classList.add("show", "success");
    popup.textContent = "Set Found!";

}

function showPopupFail(msg, fail){
    popup.classList. remove("hidden");
    popup.classList.add("show","fail");
    popup.textContent = "Not a set. Try again!";

    clearTimeout(popupTimer);
    popupTimer - setTimeout(()=> {
        popup.classList.remove("show", "success");
        popup.classList.add("hidden");
    },1500);
}