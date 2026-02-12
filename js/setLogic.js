// Returns true if the three values are either all the same Orr all different
function allSameOrAllDifferent(v1, v2, v3) {
  const allSame = (v1 === v2 && v2 === v3);
  const allDifferent = (v1 !== v2 && v1 !== v3 && v2 !== v3);
  return allSame || allDifferent;
}

// Returns true if three card elements form a set
function isSet(cardA, cardB, cardC) {
  return (
    allSameOrAllDifferent(cardA.dataset.shape, cardB.dataset.shape, cardC.dataset.shape) &&
    allSameOrAllDifferent(cardA.dataset.color, cardB.dataset.color, cardC.dataset.color) &&
    allSameOrAllDifferent(cardA.dataset.shading, cardB.dataset.shading, cardC.dataset.shading) &&
    allSameOrAllDifferent(cardA.dataset.numOfShapes, cardB.dataset.numOfShapes, cardC.dataset.numOfShapes)
  );
}
function checkForSet(arrayOfCards) {
  // Safety: must have exactly 3 selected
  if (!arrayOfCards || arrayOfCards.length !== 3) return false;

  return isSet(arrayOfCards[0], arrayOfCards[1], arrayOfCards[2]);
}

// Returns an array [card1, card2, card3] if any set exists, else null
function findAnySet(cardsOnBoard) {
  for (let i = 0; i < cardsOnBoard.length - 2; i++) {
    for (let j = i + 1; j < cardsOnBoard.length - 1; j++) {
      for (let k = j + 1; k < cardsOnBoard.length; k++) {
        if (isSet(cardsOnBoard[i], cardsOnBoard[j], cardsOnBoard[k])) {
          return [cardsOnBoard[i], cardsOnBoard[j], cardsOnBoard[k]];
        }
      }
    }
  }
  return null;
}
