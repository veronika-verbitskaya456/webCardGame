import { defineComputerChoice } from './crypto.js';
import { verifyHmac } from './computerChoiceHmac.js';

class Stack {
  constructor(items = []) {
    this.stack = items;
  }

  push(item) {
    this.stack.push(item);
  }

  pop() {
    if (this.isEmpty()) {
      return 'Stack is null';
    }
    return this.stack.pop();
  }

  isEmpty() {
    return this.stack.length === 0;
  }
}

let state = {
  stack: new Stack(['Rock', 'Paper', 'Scissors']),
};

function createCard(title) {
  const card = document.createElement('div');
  card.className = 'card';
  card.draggable = true;
  const titleCard = document.createElement('p');
  titleCard.className = 'titleCard';
  titleCard.textContent = title;
  card.appendChild(titleCard);
  return card;
}

function findWinner(choicePlayer, choiceComputer, moves) {
  const countMoves = moves.length;
  const posChoicePlayer = moves.indexOf(choicePlayer),
    posChoiceComputer = moves.indexOf(choiceComputer);
  if (posChoiceComputer === posChoicePlayer) {
    return 0;
  }
  const countWinSteps = (countMoves - 1) / 2;
  const lengthWinArea =
    (posChoicePlayer - posChoiceComputer + countMoves) % countMoves;
  if (
    1 <= lengthWinArea &&
    lengthWinArea !== 0 &&
    lengthWinArea <= countWinSteps
  ) {
    return 1; //win player
  } else if (countWinSteps < lengthWinArea && lengthWinArea < countMoves) {
    return 2; //win PC
  }
}

const { randomChoice, secret, cryptoRandomChoice } = await defineComputerChoice(
  state.stack.stack,
);

console.log(randomChoice);
console.log(secret);
console.log(cryptoRandomChoice);

const dropZone = document.querySelector('.dropZone');
dropZone.appendChild(createCard(randomChoice));

const winnerButton = document.querySelector('.winnerButton');
winnerButton.addEventListener('click', () => {
  if (dropZone.childElementCount === 2) {
    const choicePlayer = dropZone.lastChild.textContent.trim();
    console.log(findWinner(choicePlayer, randomChoice, state.stack.stack));
    
  }
});


console.log(await verifyHmac(secret, randomChoice, cryptoRandomChoice));