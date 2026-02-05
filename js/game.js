class game{
    constructor(){
        //html element for timer
        this.timerDisplay = document.getElementById('timer');
        //create the timer obj with 5 min limit
        this.timer = new Timer(this.timerDisplay, 5);
        //get start game button
        this.startBtn = document.getElementById('startGame');
        //get reset game button
        this.resetBtn = document.getElementById('resetGame');
        //add event listener to start button
        this.startBtn.addEventListener('click', () => this.timer.start());
        //add event listener to reset button
        this.resetBtn.addEventListener('click', () => this.timer.reset());
    }
}

//initialize the game when page loads
const gameInstance = new game();