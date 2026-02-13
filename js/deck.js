// Class to store unique Card objects. It can hold upto 81 Cards.
class Deck {

  #cardProperties = {
    shape: ["diamond", "oval", "squiggle"],
    color: ["red", "green", "purple"],
    shading: ["solid", "striped", "outlined"],
    numOfShapes: [1, 2, 3]
  };

  // Array to hold 81 unique cards
  #holdingArray = [];

  constructor() {
    const { shape, color, shading, numOfShapes } = this.#cardProperties;

    // Loops thru all combinations of card properties, creates and pushes them to holding array
    for (let i = 0; i < shape.length; i++) {
      for (let j = 0; j < color.length; j++) {
        for (let k = 0; k < shading.length; k++) {
          for (let l = 0; l < numOfShapes.length; l++) {
            const newCard = new Card(shape[i], color[j], shading[k], numOfShapes[l]);
            this.#holdingArray.push(newCard);
          };
        };
      };
    };
  };

  // Returns a random card and removes it from deck
  dealCard() {
    const randomIndex = Math.floor(Math.random() * (this.#holdingArray.length));
    const removedCard = this.#holdingArray.splice(randomIndex, 1)[0];
    return removedCard;
  };

  // Returns the size of the deck
  size() {
    return this.#holdingArray.length;
  };

  isEmpty() {
    return this.#holdingArray.length === 0;
  }
};