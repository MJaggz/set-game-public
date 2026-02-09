const game = new Game();
const checkSetBtn = document.getElementById("check-set-btn");
const gameBoard = document.getElementById("game-board");
const reset = document.getElementById("reset-game-btn");
const cards = []
let selectedCards = [];

// First lets generate the first 12 cards.
for (let i = 0; i < 12; i++) {
    const newCard = new Card();
    cards.push(newCard.cardElement);
    gameBoard.appendChild(newCard.cardElement);
}

reset.addEventListener("click", () => {
    // Clear the game board
    gameBoard.innerHTML = "";
    for (let i = 0; i < 12; i++) {
        const newCard = new Card();
        cards.push(newCard.cardElement);
        gameBoard.appendChild(newCard.cardElement);
    }
});

// Only start the game when the start button is clicked, which will enable all features
const startGameBtn = document.getElementById("new-game-btn");
startGameBtn.addEventListener("click", () => {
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
        // Checks for Set
        selectedCards.forEach(card => console.log(card.dataset)); // Logs the data attributes of the selected cards to the console for testing purposes
        const isSet = game.checkForSet(selectedCards);
        
        if (isSet) {
            console.log("Found a SET!");
        } else {
            console.log("Not a set.");
        }
        // Reset selection
        selectedCards.forEach(card => card.classList.remove("selected"));
        selectedCards = [];
        checkSetBtn.disabled = true;
    });
});


// // EXAMPLE TO SHOW HOW TO USE THE CARD OBJECT:
// const newRandomCard = new Card();
// gameBoard.appendChild(newRandomCard.cardElement);
// // HOW TO ACCESS A CARD'S PROPERTIES: (check the console in the website)
// console.log(newRandomCard.getProps());
