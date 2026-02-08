import Card from "./card.js";

// const gameBoard = document.getElementById("game-board");

// EXAMPLE TO SHOW HOW TO USE THE CARD OBJECT:
// const newRandomCard = new Card();
// gameBoard.appendChild(newRandomCard.cardElement);
// HOW TO ACCESS A CARD'S PROPERTIES: (check the console in the website)
// console.log(newRandomCard.getProps());


//initialize the game when page loads
document.addEventListener('DOMContentLoaded', () => {
    // this starts the game and sets up event listeners
    const gameInstance = new Game();
    const gameBoard = document.getElementById("game-board");
    
    // EXAMPLE TO SHOW HOW TO USE THE CARD OBJECT:
    const newRandomCard = new Card();
    gameBoard.appendChild(newRandomCard.cardElement);

    // Gets all card elements
    cards = document.querySelectorAll('.card');
    selectedCards = [];
    // Checks all cards and adds click event listener to toggle selected class
    for (let card of cards) {
        card.addEventListener('click', () => {
            // Toggles the 'selected' class on the clicked card. Adds or removes the class based on current state.
            card.classList.toggle('selected');
            selectedCards.push(card);
            if (selectedCards.length === 3) {
                // This is where we could check for a valid set
                for (let selectedCard of selectedCards) {
                    selectedCard.classList.remove('selected');
                }
                selectedCards = []; 
            }
        });
    }
});