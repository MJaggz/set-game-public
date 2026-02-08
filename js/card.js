export default class Card {

  // Private object that contains the card properties (shape, color, shading, numOfShapes)
  #cardProps = {};
  #cardElement = null;


  constructor() {
    // Array to store the randomly decides properties of the card
    const cardFeatureElements = [
      Card.#chooseRandomElem1To3(["diamond", "oval", "squiggle"]), //Randomly chooses shape given the options
      Card.#chooseRandomElem1To3(["red", "green", "purple"]), //Randomly chooses color given the options
      Card.#chooseRandomElem1To3(["solid", "striped", "outlined"]), //Randomly chooses shading given the options
      Card.#chooseRandomElem1To3([1, 2, 3]) //Randomly chooses number of shpaes b/w 1-3
    ];

    // Sets the card properties using the array above
    this.#setProps(cardFeatureElements[0], cardFeatureElements[1], cardFeatureElements[2], cardFeatureElements[3]);

    this.cardElement = this.#createNewCard();
    this.#addClickEvent();

  };

  // Private function that creates a random card element, according to specifications of the game
  #createNewCard() {

    // Creates div elements for a card, according to the index.html/css specification
    const newCard = document.createElement("div");
    newCard.classList.add("card");

    const innerCard = document.createElement("div");
    innerCard.classList.add("card-inner");

    const shapeContainer = document.createElement("div");
    shapeContainer.classList.add("shape-container");

    // Contains shape div elements, depending on the number of shapes as specified in the properties
    const shapeElems = [];

    if (this.#cardProps.numOfShapes === 1) {
      innerCard.classList.add("one-shape");
      shapeElems[0] = document.createElement("div");
    }
    else if (this.#cardProps.numOfShapes === 2) {
      innerCard.classList.add("two-shapes");
      shapeElems[0] = document.createElement("div");
      shapeElems[1] = document.createElement("div");
    } else {
      innerCard.classList.add("three-shapes");
      shapeElems[0] = document.createElement("div");
      shapeElems[1] = document.createElement("div");
      shapeElems[2] = document.createElement("div");
    };

    //Loop fills out features for each shape div element,
    // and appends them to 'shapeContainer'
    for (let i = 0; i < shapeElems.length; i++) {
      shapeElems[i].classList.add(this.#cardProps.shape);
      shapeElems[i].classList.add(this.#cardProps.color);
      shapeElems[i].classList.add(this.#cardProps.shading);

      shapeContainer.appendChild(shapeElems[i]);
    };

    innerCard.appendChild(shapeContainer);
    newCard.appendChild(innerCard);

    // Returns the fully formed card element, built according to specifications in index.html/css
    return newCard;
  };

    #addClickEvent() {
    this.#cardElement.addEventListener('click', () => {
      this.#cardElement.classList.toggle('selected');
      console.log("Card clicked! Properties:", this.#cardProps);
      // You'll need to communicate with the Game class here
    });
  }

  get cardElement() {
    return this.#cardElement;
  }

  // Private function to set the card properties
  #setProps(shape, color, shading, numOfShapes) {
    this.#cardProps.shape = shape;
    this.#cardProps.color = color;
    this.#cardProps.shading = shading;
    this.#cardProps.numOfShapes = numOfShapes;
  };

  // Function that returns the card properties (shape, color, shading, numOfShapes)
  getProps() {
    return this.#cardProps;
  };

  // Private function that randomly chooses one of three elements in the given array
  static #chooseRandomElem1To3(array) {
    return array[Math.floor(Math.random() * 3)];
  }
};