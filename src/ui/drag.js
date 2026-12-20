import { boardView } from "./boardView.js";

const cardsZone = document.querySelector('.cards');

document.addEventListener('dragstart', (event) => {
  const card = event.target.closest('.card');
  if (card) {
    card.classList.add('isDragging');
  }
});

document.addEventListener('dragend', (event) => {
  const card = event.target.closest('.card');
  if (card) {
    card.classList.remove('isDragging');
  }
});

document.addEventListener('click', (event) => {
  const card = event.target.closest('.card');
  if (boardView.dropZone.contains(card)) {
    cardsZone.appendChild(card);
    boardView.dropZone.removeChild(card);
  }
});

boardView.dropZone.addEventListener('dragover', (event) => {
  event.preventDefault();
});

boardView.dropZone.addEventListener('drop', (event) => {
  event.preventDefault();
  const currentCard = document.querySelector('.isDragging');
  if (currentCard) {
    boardView.dropZone.appendChild(currentCard);
  }
});