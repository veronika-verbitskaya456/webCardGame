export function createCard(title, { draggable = true, isComputer = false } = {}) {
  const card = document.createElement('div');
  card.className =  isComputer ? 'card computerCard' : 'card';
  card.draggable = draggable;
  const titleCard = document.createElement('p');
  titleCard.className = 'titleCard';
  titleCard.textContent = title;
  card.appendChild(titleCard);
  return card;
}

export const boardView = {
  dropZone: document.querySelector('.dropZone'),
  hmacDisplay: document.querySelector('#hmacDisplay'),
  secretDisplay: document.querySelector('#secretDisplay'),
  verifyButton: document.querySelector('#verifyButton'),
  verifyStatus: document.querySelector('#verifyStatus'),
  cardsContainer: document.querySelector('.cards'),
  resultParagraph: document.querySelector('.result'),
  winnerButton: document.querySelector('.winnerButton'),
  nextButton: document.querySelector('.nextButton'),

  renderPlayerCards(steps) {
    this.cardsContainer.innerHTML = '';
    steps.forEach((step) => {
      const card = createCard(step);
      this.cardsContainer.appendChild(card);
    });
  },

  resetBoard(hmac) {
    this.dropZone.innerHTML = '';
    this.resultParagraph.textContent = '';
    this.resultParagraph.classList.remove('p-2');
    this.hmacDisplay.textContent = hmac;
    this.secretDisplay.textContent = '';
    this.secretDisplay.classList.add('hidden');
    this.verifyButton.classList.add('hidden');
    this.verifyStatus.textContent = '';
    this.winnerButton.classList.remove('hidden');
    this.nextButton.classList.add('hidden');
    const hiddenComputerCard = createCard('?', {
      draggable: false,
      isComputer: true,
    });
    this.dropZone.appendChild(hiddenComputerCard);
  },

  showRoundResult({ computerStep, secret, resultText }) {
    const computerCardTitle = this.dropZone.firstElementChild?.querySelector('.titleCard');
    if (computerCardTitle) {
      computerCardTitle.textContent = computerStep;
    }
    this.resultParagraph.textContent = resultText;
    this.resultParagraph.classList.add('p-2');
    this.secretDisplay.textContent = secret;
    this.secretDisplay.classList.remove('hidden');
    this.verifyButton.classList.remove('hidden');
    this.winnerButton.classList.add('hidden');
    this.nextButton.classList.remove('hidden');
  },

  showVerifyStatus(isValid) {
    this.verifyStatus.textContent = isValid ? 'Valid HMAC' : 'Invalid HMAC';
    this.verifyStatus.className = isValid
      ? 'font-bold text-emerald-700'
      : 'font-bold text-red-600';
  },
};