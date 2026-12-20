const draggables = document.querySelectorAll('.card');
const dropZone = document.querySelector('.dropZone');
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
  if (dropZone.contains(card)) {
    cardsZone.appendChild(card);
    dropZone.removeChild(card);
  }
});

dropZone.addEventListener('dragover', (event) => {
  event.preventDefault();
});

dropZone.addEventListener('drop', (event) => {
  event.preventDefault();
  const currentCard = document.querySelector('.isDragging');
  if (currentCard) {
    dropZone.appendChild(currentCard);
  }
});
