class game{
    constructor(){
        //html element for timer
        this.timerDisplay = document.getElementById('timer');
        //create the timer obj with 5 min limit
        this.timer = new Timer(this.timerDisplay, 5);
        //get start game button
        this.newGameBtn = document.getElementById('new-game-btn');
        //get reset game button
        this.resetGameBtn = document.getElementById('resetGame');
        //add event listener to start button
        this.newGameBtn.addEventListener('click', () => this.timer.start());
        //add event listener to reset button
        this.resetGameBtn.addEventListener('click', () => this.timer.reset());
    }
}

//initialize the game when page loads
const gameInstance = new game();