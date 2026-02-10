// Class to store unique Card objects. It can hold upto 81 Cards.
class Deck {

  #cardProperties = {
    shape: ["diamond", "oval", "squiggle"],
    color: ["red", "green", "purple"],
    shading: ["solid", "striped", "outline"],
    numOfShapes: [1, 2, 3]
  };

  // Array to hold 81 unique cards
  #holdingArray = [];

  constructor() {
    const { shape, color, shading, numOfShapes } = this.#cardProperties;

    // Loops thru all combinations of card properties, creates and pushes them to holding array
    for (i = 0; i < shape.length; i++) {
      for (j = 0; j < color.length; j++) {
        for (k = 0; k < shading.length; k++) {
          for (l = 0; l < numOfShapes.length; l++) {
            const newCard = new Card(shape[i], color[j], shading[k], numOfShapes[l]);
            this.#holdingArray.push(newCard);
          };
        };
      };
    };
  };

  // Returns a random card and removes it from deck
  dealCard() {
    return this.#holdingArray[Math.floor(Math.random * 81)];
  };
};