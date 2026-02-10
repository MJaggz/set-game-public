class Game {
    constructor() {
        //html element for timer
        this.timerDisplay = document.getElementById('timer');
        //create the timer obj with 5 min limit
        this.timer = new Timer(this.timerDisplay, 5);
        //get start game button
        this.newGameBtn = document.getElementById('new-game-btn');
        //add event listener to start button
        this.newGameBtn.addEventListener('click', () => this.timer.start());

        this.selectedCards = [];
        this.setsFound = 0;
        this.totalCards = 81;
    }
}