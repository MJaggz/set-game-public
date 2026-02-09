// Class to store unique Card objects. It can hold upto 81 Cards.
class Deck {

  constructor() { };

  // A component to store and search for Card objects
  static #TreeNode = class {
    constructor() {
      this.children = [null, null, null];
    };
  };

  #diamondTree = new Deck.#TreeNode(); // Tree that only contains "diamond cards"
  #ovalTree = new Deck.#TreeNode(); // Tree that only contains "oval cards"
  #squiggleTree = new Deck.#TreeNode(); // Tree that only contains "squiggle cards"

  // Function that searches for a card in the deck.
  // returns true if it exists, else returns false.
  contains(givenCard) {
    let ifExists = false; // Variable to check if duplicate exists in deck
    const cardProps = givenCard.getProps(); // Object varable that has the card's properties

    // Using conditionals and chained operation to get to the end of the tree and find the Card
    if (cardProps.shape === "diamond") {
      ifExists = this.#diamondTree.children[this.#getNumForProperty(cardProps.color)]?.children[this.#getNumForProperty(cardProps.shading)]?.children[this.#getNumForProperty(cardProps.numOfShapes)]?.getProps() == cardProps;
    }
    else if (cardProps.shape === "oval") {
      ifExists = this.#ovalTree.children[this.#getNumForProperty(cardProps.color)]?.children[this.#getNumForProperty(cardProps.shading)]?.children[this.#getNumForProperty(cardProps.numOfShapes)]?.getProps() == cardProps;
    }
    else if (cardProps.shape === "squiggle") {
      ifExists = this.#squiggleTree.children[this.#getNumForProperty(cardProps.color)]?.children[this.#getNumForProperty(cardProps.shading)]?.children[this.#getNumForProperty(cardProps.numOfShapes)]?.getProps() == cardProps;
    };

    // The chaining operator '?' is used above will return 'undefined', if the branch doesn't exists.
    // Therefore, deck doesn't contain the Card.
    if (ifExists === undefined) ifExists = false;

    return ifExists;
  };

  // Function that removes a given card with the same properties from the deck.
  // PRECONDITION: a card with the given properties should exists in the deck.
  remove(givenCard) {
    const cardProps = givenCard.getProps(); // Object varable that has the card's properties

    // Using conditionals and chained operation to get to the end of the tree and find the Card to remove
    if (cardProps.shape === "diamond") {
      this.#diamondTree.children[this.#getNumForProperty(cardProps.color)].children[this.#getNumForProperty(cardProps.shading)].children[this.#getNumForProperty(cardProps.numOfShapes)] = null;
    }
    else if (cardProps.shape === "oval") {
      this.#ovalTree.children[this.#getNumForProperty(cardProps.color)].children[this.#getNumForProperty(cardProps.shading)].children[this.#getNumForProperty(cardProps.numOfShapes)] = null;
    }
    else if (cardProps.shape === "squiggle") {
      this.#squiggleTree.children[this.#getNumForProperty(cardProps.color)].children[this.#getNumForProperty(cardProps.shading)].children[this.#getNumForProperty(cardProps.numOfShapes)] = null;
    };
  };

  // Inserts the given Card object into the deck.
  // Returns true if successfully inserted. If card with same props already exists, it returns false.
  insert(newCard) {
    let noDuplicate = true; // Variable to check if duplicate already exists in deck
    const cardProps = newCard.getProps(); // Object varable that has the card's properties

    // Using conditionals and chained operation to get to the end of the trees and insert the Card into leaf node.
    if (cardProps.shape === "diamond") {
      if (this.#diamondTree.children[this.#getNumForProperty(cardProps.color)] === null) {
        this.#diamondTree.children[this.#getNumForProperty(cardProps.color)] = new Deck.#TreeNode();
      };

      if (this.#diamondTree.children[this.#getNumForProperty(cardProps.color)].children[this.#getNumForProperty(cardProps.shading)] === null) {
        this.#diamondTree.children[this.#getNumForProperty(cardProps.color)].children[this.#getNumForProperty(cardProps.shading)] = new Deck.#TreeNode();
      };

      if (this.#diamondTree.children[this.#getNumForProperty(cardProps.color)].children[this.#getNumForProperty(cardProps.shading)].children[this.#getNumForProperty(cardProps.numOfShapes)] === null) {
        this.#diamondTree.children[this.#getNumForProperty(cardProps.color)].children[this.#getNumForProperty(cardProps.shading)].children[this.#getNumForProperty(cardProps.numOfShapes)] = newCard;
      } else {
        noDuplicate = false;
      };
    }
    else if (cardProps.shape === "oval") {
      if (this.#ovalTree.children[this.#getNumForProperty(cardProps.color)] === null) {
        this.#ovalTree.children[this.#getNumForProperty(cardProps.color)] = new Deck.#TreeNode();
      };

      if (this.#ovalTree.children[this.#getNumForProperty(cardProps.color)].children[this.#getNumForProperty(cardProps.shading)] === null) {
        this.#ovalTree.children[this.#getNumForProperty(cardProps.color)].children[this.#getNumForProperty(cardProps.shading)] = new Deck.#TreeNode();
      };

      if (this.#ovalTree.children[this.#getNumForProperty(cardProps.color)].children[this.#getNumForProperty(cardProps.shading)].children[this.#getNumForProperty(cardProps.numOfShapes)] === null) {
        this.#ovalTree.children[this.#getNumForProperty(cardProps.color)].children[this.#getNumForProperty(cardProps.shading)].children[this.#getNumForProperty(cardProps.numOfShapes)] = newCard;
      } else {
        noDuplicate = false;
      };
    }
    else if (cardProps.shape === "squiggle") {
      if (this.#squiggleTree.children[this.#getNumForProperty(cardProps.color)] === null) {
        this.#squiggleTree.children[this.#getNumForProperty(cardProps.color)] = new Deck.#TreeNode();
      };

      if (this.#squiggleTree.children[this.#getNumForProperty(cardProps.color)].children[this.#getNumForProperty(cardProps.shading)] === null) {
        this.#squiggleTree.children[this.#getNumForProperty(cardProps.color)].children[this.#getNumForProperty(cardProps.shading)] = new Deck.#TreeNode();
      };

      if (this.#squiggleTree.children[this.#getNumForProperty(cardProps.color)].children[this.#getNumForProperty(cardProps.shading)].children[this.#getNumForProperty(cardProps.numOfShapes)] === null) {
        this.#squiggleTree.children[this.#getNumForProperty(cardProps.color)].children[this.#getNumForProperty(cardProps.shading)].children[this.#getNumForProperty(cardProps.numOfShapes)] = newCard;
      } else {
        noDuplicate = false;
      };
    };

    // Returns true if successfully inserted into deck, otherwise false if duplicate exists
    return noDuplicate;
  };

  // Private function that returns a number that conincides
  // with a specific property of a Card object. Used for indexing.
  #getNumForProperty(prop) {
    let indexNum = 0;
    if (prop === "diamond" || prop === "red" || prop === "solid" || prop === 1) {
      indexNum = 0;
    }
    else if (prop === "oval" || prop === "green" || prop === "striped" || prop === 2) {
      indexNum = 1;
    } else {
      indexNum = 2;
    };
    return indexNum;
  };

};