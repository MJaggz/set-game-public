export class Card {

  // Private object that contains the card properties (shape, color, fill)
  #cardProps = {};

  constructor() {
    // Array to store the randomly decides properties of the card
    const cardFeatureElements = [
      Card.#chooseRandomElem1To3(["diamond", "oval", "squiggle"]), //Randomly chooses shape given the options
      Card.#chooseRandomElem1To3(["red", "green", "purple"]), //Randomly chooses color given the options
      Card.#chooseRandomElem1To3(["solid", "striped", "outlined"]) //Randomly chooses fill given the options
    ];

    // Sets the card properties using the array above
    this.#setProps(cardFeatureElements[0], cardFeatureElements[1], cardFeatureElements[2]);

    return this.#createNewCard();
  };

  // Private function that creates a random card element, according to specifications of the game
  #createNewCard() {
    const newCard = document.createElement("div");
    newCard.classList.add("card");

    const innerCard = document.createElement("div");
    innerCard.classList.add("card-inner");
    innerCard.classList.add(Card.#chooseRandomElem1To3(["one-shape", "two-shapes", "three-shapes"]));

    const shapeContainer = document.createElement("div");
    shapeContainer.classList.add("shape-container");

    const shapeElems = [];

    if (innerCard.classList.contains("one-shape")) {
      shapeElems[0] = document.createElement("div");
    }
    else if (innerCard.classList.contains("two-shapes")) {
      shapeElems[0] = document.createElement("div");
      shapeElems[1] = document.createElement("div");
    } else {
      shapeElems[0] = document.createElement("div");
      shapeElems[1] = document.createElement("div");
      shapeElems[2] = document.createElement("div");
    };

    for (elem in shapeElems) {
      elem.classList.add(this.#cardProps.shape);
      elem.classList.add(this.#cardProps.color);
      elem.classList.add(this.#cardProps.fill);

      shapeContainer.appendChild(elem);
    };

    innerCard.appendChild(shapeContainer);
    newCard.appendChild(innerCard);

    return newCard;
  };

  // Private function to set the card properties
  #setProps(shape, color, fill) {
    this.#cardProps.shape = shape;
    this.#cardProps.color = color;
    this.#cardProps.fill = fill;
  };

  // Function that returns the card properties (shape, color, fill)
  getProps() {
    return this.#cardProps;
  };

  // Private function that randomly chooses one of three elements in the array
  static #chooseRandomElem1To3(array) {
    return array[Math.floor(Math.random * 3)];
  }
};