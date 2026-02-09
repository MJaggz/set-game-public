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

    // Function that return true if the card elements in the array form a set.
    // PARAM: arrayOfCards (an array of 3 Card objects)
    checkForSet(arrayOfCards) {
        const checks = [true, true, true, true];

        const shapeCheck = [
            arrayOfCards[0].shape,
            arrayOfCards[1].shape,
            arrayOfCards[2].shape,
        ];
        const colorCheck = [
            arrayOfCards[0].color,
            arrayOfCards[1].color,
            arrayOfCards[2].color,
        ];
        const shadingCheck = [
            arrayOfCards[0].shading,
            arrayOfCards[1].shading,
            arrayOfCards[2].shading,
        ];
        const numOfShapesCheck = [
            arrayOfCards[0].numOfShapes,
            arrayOfCards[1].numOfShapes,
            arrayOfCards[2].numOfShapes,
        ];

        // Checks if the cards have all different or all same shapes
        if (shapeCheck.includes("diamond") && shapeCheck.includes("oval") && shapeCheck.includes("squiggle")) { checks[0] = true; }
        else {
            for (let i = 1; i < 3; i++) {
                if (shapeCheck[i] != shapeCheck[0]) {
                    checks[0] = false;
                };
            };
        };

        // Checks if the cards have all different or all same color
        if (colorCheck.includes("red") && colorCheck.includes("green") && colorCheck.includes("purple")) { checks[1] = true; }
        else {
            for (let i = 1; i < 3; i++) {
                if (colorCheck[i] != colorCheck[0]) {
                    checks[1] = false;
                };
            };
        };

        // Checks if the cards have all different or all same shading
        if (shadingCheck.includes("solid") && shadingCheck.includes("striped") && shadingCheck.includes("outlined")) { checks[2] = true; }
        else {
            for (let i = 1; i < 3; i++) {
                if (shadingCheck[i] != shadingCheck[0]) {
                    checks[2] = false;
                };
            };
        };

        // Checks if the cards have all different or all same numOfShapes
        if (numOfShapesCheck.includes(1) && numOfShapesCheck.includes(2) && numOfShapesCheck.includes(3)) { checks[3] = true; }
        else {
            for (let i = 1; i < 3; i++) {
                if (numOfShapesCheck[i] != numOfShapesCheck[0]) {
                    checks[3] = false;
                };
            };
        };

        // All of the checks need to be true, for cards in the array to form a set
        return (checks[0] && checks[1] && checks[2] && checks[3]);
    };

}

