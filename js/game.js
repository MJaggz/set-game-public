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
    resetGame() {
    //Reset timer
    this.timer.reset();

    //Clear board Uii
    this.gameBoard.innerHTML = "";

    //Clear anything selected
    document.querySelectorAll(".selected").forEach(card => card.classList.remove("selected"));
    this.selectedCards = [];

    //Disable check set button until 3 cards are selected again
    this.checkSetBtn.disabled = true;

    //Reset stats + display
    this.setsFound = 0;
    this.totalCards = 81;
    this.setsFoundEl.textContent = "0";
    this.cardsLeftEl.textContent = "81";

    //Deal 12 cards
    //Use the existing deal12 function to populate the board with 12 new cards
    deal12();
  }
}