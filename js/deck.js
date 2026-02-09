export default class Deck {

  #diamondTree = new Deck.#TreeNode("diamond");
  #ovalTree = new Deck.#TreeNode("oval");
  #squiggleTree = new Deck.#TreeNode("squiggle");

  constructor() {

  };

  insert(newCard) {
    if (newCard.getProps().shape === "diamond") {
      if (this.#diamondTree.children[this.#getNumForProperty(newCard.getProps().color)] == null) {
        this.#diamondTree.children[this.#getNumForProperty(newCard.getProps().color)] = new Deck.#TreeNode(newCard.getProps().color);
      };
    }
    else if (newCard.getProps().shape === "oval") { }
    else if (newCard.getProps().shape === "sqiggle") { };
  };

  #getNumForProperty(prop) {
    const indexNum = 0;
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

  static #TreeNode = class {
    constructor(property) {
      this.property = property;
      this.children = [null, null, null];
    };
  };

};