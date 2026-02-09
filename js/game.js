import Timer from "./timer.js";

export default class Game {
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