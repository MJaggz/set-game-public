// Main JavaScript file for the Set game implementation
// This file initializes the game, handles user interactions, and manages game state
let game = new Game();
let setsFound = 0;
let popupTimer = null;
let selectedCards = [];
let deck = new Deck();

// Get references to key DOM elements for game interaction and display
const checkSetBtn = document.getElementById("check-set-btn");
const gameBoard = document.getElementById("game-board");
const popup = document.getElementById("set-popup");
const setsFoundText = document.getElementById("sets-found");
const cardsLeftText = document.getElementById("cards-left");
const hintBtn = document.getElementById("hint-btn");
const startGameBtn = document.getElementById("start-game-btn");
const resetGameBtn = document.getElementById("reset-game-btn");
const cards = []


// Since the game starts with no cards on the board, the hint and check set buttons are disabled until the first 12 cards are dealt
startGameBtn.addEventListener("click", startGame);
resetGameBtn.addEventListener("click", resetBoard);
hintBtn.addEventListener("click", hintBtnHandler);
checkSetBtn.addEventListener("click", checkSetBtnHandler);
//Timer end callback function to show end game popup and reset board after time is up
game.timer.onTimeUp = onTimeUp;

function onTimeUp() {
        //stop user interactions immediately
    checkSetBtn.disabled = true;
    hintBtn.disabled = true;

    //capture score before reset wipes it
    const finalScore = setsFound;

    // show end game popup
    showEndGamePopup(`Time's up! Congratulations! You got ${finalScore} sets.`);

    // reset board after popup
    setTimeout(() => {
        resetBoard();
    }, 4000);
}
// Function to generate a hint message based on a set of cards on the board
// Param: setOnBoard (an array of 3 Card objects that form a set on the board)
function generateHint(setOnBoard) {
    // Randomly picks between attirbutes of the set to display message
    switch (Math.floor(Math.random() * 4) + 1) {
        case 1:
            if (setOnBoard[0].dataset.shape === setOnBoard[1].dataset.shape) {
                showPopupSuccess("HINT: The set of cards have all the same shapes.");
                console.log(setOnBoard[0].dataset.shape);
                console.log(setOnBoard[1].dataset.shape);
            } else {
                showPopupSuccess("HINT: The set of cards have all different shapes.");
            };
            break;
        case 2:
            if (setOnBoard[0].dataset.color === setOnBoard[1].dataset.color) {
                showPopupSuccess("HINT: The set of cards have all the same color.");
                console.log(setOnBoard[0].dataset.color);
                console.log(setOnBoard[1].dataset.color);
            } else {
                showPopupSuccess("HINT: The set of cards have all different colors.");
            };
            break;
        case 3:
            if (setOnBoard[0].dataset.shading === setOnBoard[1].dataset.shading) {
                showPopupSuccess("HINT: The set of cards have all the same shading.");
                console.log(setOnBoard[0].dataset.shading);
                console.log(setOnBoard[1].dataset.shading);
            } else {
                showPopupSuccess("HINT: The set of cards have all different shading.");
                                console.log(setOnBoard[0].dataset.shading);
                console.log(setOnBoard[1].dataset.shading);
            };
            break;
        case 4:
            if (setOnBoard[0].dataset.numOfShapes === setOnBoard[1].dataset.numOfShapes) {
                showPopupSuccess("HINT: The set of cards have all the same number of shapes.");
            } else {
                showPopupSuccess("HINT: The set of cards have all different number of shapes.");
            };
            break;
    };
};
// Function to handle hint button click, generates a hint based on a set of cards on the board, and disables the hint button after use
function hintBtnHandler() {
    const potentialSet = findAnySet(cards);
    if (potentialSet) {
        generateHint(potentialSet);
        hintBtn.disabled = true;
    } else {
        showPopupSuccess("No sets left on the board!");
    }
}
// Function to handle check set button click, checks if the selected cards form a set, updates game state accordingly, and resets selection
function checkSetBtnHandler() {

    //setValid is true if the selected cards form a set, false if not
    const setValid = isSet(
        selectedCards[0],
        selectedCards[1],
        selectedCards[2]
    );
    console.log("set validity: " + setValid);
    if (setValid) {
        console.log("Found a SET!");
        setsFound++;
        setsFoundText.textContent = setsFound
        showPopupSuccess("Set Found!");
        //store the set in confirmed sets
        selectedCards.forEach(card => gameBoard.removeChild(card));
        // Inside checkSetBtnHandler, after removing from gameBoard:
        for (let i = cards.length - 1; i >= 0; i--) {
            if (selectedCards.includes(cards[i])) {
                cards.splice(i, 1);
            }
        }
        deal(3); // Deal 3 new cards to replace the ones that were removed
        cardsLeftText.textContent = deck.size();
        saveConfirmedSet(
            selectedCards[0],
            selectedCards[1],
            selectedCards[2]
        );
        console.log("Confirmed Sets:", getConfirmedSetCount());

        hintBtn.disabled = false; // Enables hint btn 
    } else {
        console.log("Not a set.");
        showPopupFail();
    };
    // Reset selection
    selectedCards.forEach(card => card.classList.remove("selected"));
    selectedCards = [];
    checkSetBtn.disabled = true;
}

// Function to show success popup message when a set is found, and hide it after 1.5 seconds
function showPopupSuccess(message) {
    popup.classList.remove("hidden");
    popup.classList.add("show", "success");
    popup.textContent = message;

    clearTimeout(popupTimer);
    popupTimer = setTimeout(() => {
        popup.classList.remove("show", "success", "fail");
        popup.classList.add("hidden");
    }, 2500);
};

// Function to show failure popup message when selected cards do not form a set, and hide it after 1.5 seconds
function showPopupFail() {
    popup.classList.remove("hidden");
    popup.classList.add("show", "fail");
    popup.textContent = "Not a set. Try again!";

    clearTimeout(popupTimer);
    popupTimer = setTimeout(() => {
        popup.classList.remove("show", "fail", "success");
        popup.classList.add("hidden");
    }, 1500);
};
//Big popup for end game message
function showEndGamePopup(message) {
  popup.classList.remove("hidden");
  popup.classList.add("show", "success", "endgame");//endgame makes it bigger
  popup.textContent = message;

  clearTimeout(popupTimer);
  popupTimer = setTimeout(() => {
    popup.classList.remove("show", "success", "fail", "endgame");
    popup.classList.add("hidden");
  }, 4000);//stays a bit longer
}

// Function to start the game, initializes game state, starts timer, and deals initial cards to the board
function startGame() {
    resetGameBtn.disabled = false; // Enable reset button once game starts
    startGameBtn.disabled = true; // Disable start button after game starts
    game.resetTimer(); // Start the timer when the game starts
    deck = new Deck(); // Reset the deck for a new game 
    deal(12); // Deal the initial 12 cards to the board
    cardsLeftText.textContent = deck.size();
    hintBtn.disabled = false; // Enable hint button
}

// Function to handle card click events, manages selection and deselection of cards, and enables/disables the check set button based on the number of selected cards
function handleCardClick(card) {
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
}
// Function to reset the game board, clear selections, reset game state, and prepare for a new game
function resetBoard() {
    gameBoard.innerHTML = "";
    cards.length = 0;
    selectedCards.length = 0;
    clearConfirmedSets();
    checkSetBtn.disabled = true;
    hintBtn.disabled = true;
    resetGameBtn.disabled = true; // Disable reset button until game starts
    deck = new Deck(); // Reset the deck for a new game
    game.timer.reset();
    setsFound = 0;
    setsFoundText.textContent = setsFound;
    cardsLeftText.textContent = deck.size();
    startGameBtn.disabled = false; // Enable start button to allow new game to start
}
// Function to deal a specified number of cards to the game board, and ensure that there is at least one set on the board after dealing
function deal(amount = 12) {
    // 1. Initial deal logic (same as your original)
    for (let i = 0; i < amount; i++) {
        const newCardObj = deck.dealCard();
        if (!newCardObj) break; // Safety check if deck is empty

        const card = newCardObj.cardElement;
        cards.push(card);
        gameBoard.appendChild(card);
        // Add click listener to each card
        card.addEventListener("click", () => {
            handleCardClick(card);
        });
    }
    // We check if there any set on the board after the initial deal, 
    // and if not we keep adding 3 cards until there is a set or the deck runs out of cards
    let setOnGameBoard = findAnySet(cards);

    // While no set is found, add 3 more cards directly inside this loop
    while (setOnGameBoard === null) {
        console.log("No set found, dealing 3 more...");

        for (let i = 0; i < 3; i++) {
            const extraCardObj = deck.dealCard();
            if (!extraCardObj) break;

            const extraCard = extraCardObj.cardElement;
            cards.push(extraCard);
            gameBoard.appendChild(extraCard);

            // Add listener to the extra cards too
            extraCard.addEventListener("click", () => {
                handleCardClick(extraCard);
            });
        }

        // Re-check if we have a set now
        setOnGameBoard = findAnySet(cards);

        if (deck.isEmpty() && setOnGameBoard === null) {
            // endGame(); // Optional: Handle end of game if deck runs out
            break;
        };
    }

    if (setOnGameBoard !== null) {
        console.log("There is a set on board!");
    }
}
