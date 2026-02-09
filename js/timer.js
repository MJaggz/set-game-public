//timer class for the countdown for Set game
export default class Timer {
    //constructor for the timer object
    constructor(displayElement, limitMinutes = 5) {
        //html element to display the timer
        this.displayElement = displayElement;
        //converting the time limit from mins to secs
        this.timeRemaining = limitMinutes * 60;
        //variable to store timer to stop it later
        this.interval = null;
        //one shot timer
        this.hasStarted = false;
    }
    //starting the countdown timer
    start() {
        //preventing multiple starts
        if (this.hasStarted) return;
        //sets timer as started
        this.hasStarted = true;
        //updates the display so user can see time
        this.updateDisplay();
        //setting interval to countdown every second
        this.interval = setInterval(() => {
            //decrementing time remaining
            this.timeRemaining--;
            //updating the display
            this.updateDisplay();
            //checking if time has run out
            if (this.timeRemaining <= 0) {
                this.timeRemaining = 0;
                //sstoping the repeating interval to prevent neg time
                clearInterval(this.interval);
                //calling the onFinish function
                this.onTimeUp();
            }
            //1000 ms = 1 sec
        }, 1000);
    }
    //updating the timer display
    updateDisplay() {
        //calculating mins and secs from total seconds
        const minutes = Math.floor(this.timeRemaining / 60);
        const seconds = this.timeRemaining % 60;
        //formatting time as mm:ss
        const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        //updating the html element with the formatted time
        this.displayElement.textContent = formattedTime;
    }
    //function to call when time is up
    onTimeUp() {
        //alert for time up
        alert("Time's up!");
    }
    //reset the timer back to initial time
    reset() {
        //clearing the interval if running
        clearInterval(this.interval);
        //resetting time remaining to 5 minutes
        this.timeRemaining = 5 * 60;
        //resetting the hasStarted flag
        this.hasStarted = false;
        //updating display to show reset time
        this.updateDisplay();
    }
}