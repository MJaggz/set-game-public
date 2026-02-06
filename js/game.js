class Game{
    constructor(){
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

