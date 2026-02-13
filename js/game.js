class Game {
  constructor() {
    //html element for timer
    this.timerDisplay = document.getElementById('timer');
    //create the timer obj with 10 min limit
    this.timer = new Timer(this.timerDisplay, 10);
    //get start game button
    this.startGameBtn = document.getElementById('start-game-btn');
    //add event listener to start button
    this.startGameBtn.addEventListener('click', () => this.timer.start());

    this.setsFound = 0;
    this.totalCards = 81;
  }
  
  resetGame() {
    //Reset timer
    this.timer.reset();

    //Clear board Uii
    this.gameBoard.innerHTML = "";

    //Disable hint button
    hintBtn.disabled = true;

    //Clear anything selected
    document.querySelectorAll(".selected").forEach(card => card.classList.remove("selected"));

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

  resetTimer() { 
    this.timer.reset();
    this.timer.start();
  }
}