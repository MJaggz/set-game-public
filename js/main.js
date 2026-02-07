import Card from "./card.js";

const gameBoard = document.getElementById("game-board");

// EXAMPLE TO SHOW HOW TO USE THE CARD OBJECT:
const newRandomCard = new Card();
gameBoard.appendChild(newRandomCard.cardElement);
// HOW TO ACCESS A CARD'S PROPERTIES: (check the console in the website)
console.log(newRandomCard.getProps());