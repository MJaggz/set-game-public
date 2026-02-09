export default class Deck {

  #diamondTree = new Deck.#TreeNode("diamond");
  #ovalTree = new Deck.#TreeNode("oval");
  #squiggleTree = new Deck.#TreeNode("squiggle");

  constructor() {

  };

  insert(newCard) {
    const{shape,color,shading, numOfShapes} = newCard.getProps();

    //pick root
    let root;
    if (shape === "diamond") root = this.#diamondTree;
    else if(shape === "oval") root = this.#ovalTree;
    else if (shape === "squiggle") root = this.#squiggleTree;
    else return flase;

    //create color node
    const c = this.#getNumForProperty(color);
    if(root.children[c] == null) root.children[c] = new Deck.#TreeNode(color);

    //create shading node
    const colorNode = root.children[c];
    const s = this.#getNumForProperty(shading);
    if(colorNode.children[s] == null) colorNode.children[s] = new Deck.#TreeNode(shading);

    //create number leaf
    const shadingNode = root.children[s];
    const n = this.#getNumForProperty(numOfShapes);

    //if lead occupied = duplicate
    if(shadingNode.children[n]!= null){
      return false;
    }

    //store card
    shadingNode.children[n]=new Deck.#TreeNode(numOfShapes);
    return true;
  }

  //   if (newCard.getProps().shape === "diamond") {
  //     if (this.#diamondTree.children[this.#getNumForProperty(newCard.getProps().color)] == null) {
  //       this.#diamondTree.children[this.#getNumForProperty(newCard.getProps().color)] = new Deck.#TreeNode(newCard.getProps().color);
  //     };
  //   }
  //   else if (newCard.getProps().shape === "oval") { }
  //   else if (newCard.getProps().shape === "sqiggle") { };
  // };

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

  static #TreeNode = class {
    constructor(property) {
      this.property = property;
      this.children = [null, null, null];
    };
  };

};