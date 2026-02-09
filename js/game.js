import Card from "./card.js";

class Game {
    constructor() {
        //html element for timer
        this.timerDisplay = document.getElementById('timer');
        //create the timer obj with 5 min limit
        this.timer = new Timer(this.timerDisplay, 5);
        //get start game button
        this.newGameBtn = document.getElementById('new-game-btn');
        //get reset game button
        this.resetGameBtn = document.getElementById('reset-game-btn');
        //add event listener to start button
        this.newGameBtn.addEventListener('click', () => this.timer.start());
        //add event listener to reset button
        this.resetGameBtn.addEventListener('click', () => this.timer.reset());

        this.selectedCards = [];
        this.setsFound = 0;
        this.totalCards = 81;
    }

}

//initialize the game when page loads
document.addEventListener('DOMContentLoaded', () => {
    // this starts the game and sets up event listeners
    const gameInstance = new Game();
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
    if (shapeCheck.includes("diamond") && shapeCheck.includes("oval") && shapeCheck.includes("squiggle")) { checks[0] = true; }
    else {
        for (i = 1; i < 3; i++) {
            if (shapeCheck[i] != shapeCheck[0]) {
                checks[0] = false;
            };
        };
    };

    // Checks if the cards have all different or all same color
    if (colorCheck.includes("red") && colorCheck.includes("green") && colorCheck.includes("purple")) { checks[1] = true; }
    else {
        for (i = 1; i < 3; i++) {
            if (colorCheck[i] != colorCheck[0]) {
                checks[1] = false;
            };
        };
    };

    // Checks if the cards have all different or all same shading
    if (shadingCheck.includes("solid") && shadingCheck.includes("striped") && shadingCheck.includes("outlined")) { checks[2] = true; }
    else {
        for (i = 1; i < 3; i++) {
            if (shadingCheck[i] != shadingCheck[0]) {
                checks[2] = false;
            };
        };
    };

    // Checks if the cards have all different or all same numOfShapes
    if (numOfShapesCheck.includes(1) && numOfShapesCheck.includes(2) && numOfShapesCheck.includes(3)) { checks[3] = true; }
    else {
        for (i = 1; i < 3; i++) {
            if (numOfShapesCheck[i] != numOfShapesCheck[0]) {
                checks[3] = false;
            };
        };
    };

    // All of the checks need to be true, for cards in the array to form a set
    return (checks[0] && checks[1] && checks[2] && checks[3]);
};