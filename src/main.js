import { state } from './state/Stack.js';
import { findWinner } from './gameLogic/rules.js';
import { defineComputerChoice } from './gameLogic/crypto.js';
import { verifyHmac } from './gameLogic/computerChoiceHmac.js';
import { boardView } from './ui/boardView.js';
import { initSettingsModal } from './ui/settingsModal.js';
import { createCard } from './ui/boardView.js';

const ResultsGame = {
  1: 'Player won',
  2: 'Computer won',
  0: 'Draw',
};

let currentRound = {
  computerChoice: null,
  secret: null,
  cryptoComputerChoice: null,
};

async function startNewRound() {
  const steps = state.stack.getItems();
  boardView.renderPlayerCards(steps);
  currentRound = await defineComputerChoice(steps);
  boardView.resetBoard(currentRound.cryptoComputerChoice);
}

const winnerButton = document.querySelector('.winnerButton');
winnerButton.addEventListener('click', () => {
  if (boardView.dropZone.childElementCount < 2) {
    return;
  }

  const choicePlayer = boardView.dropZone.lastChild.textContent.trim();
  const { computerChoice, secret } = currentRound;
  const resultGame = findWinner(
    choicePlayer,
    computerChoice,
    state.stack.getItems(),
  );

  boardView.showRoundResult({
    computerStep: computerChoice,
    secret,
    resultText: ResultsGame[resultGame],
  });
});

boardView.verifyButton.addEventListener('click', async () => {
  const { secret, computerChoice, cryptoComputerChoice } = currentRound;
  const isValid = await verifyHmac(
    secret,
    computerChoice,
    cryptoComputerChoice,
  );
  boardView.showVerifyStatus(isValid);
});

const settingsModal = initSettingsModal({
  stack: state.stack,
  onSave: startNewRound,
});

document.querySelector('#settingsButton').addEventListener('click', () => {
  settingsModal.open();
});

boardView.nextButton.addEventListener('click', async () => {
  await startNewRound();
});
await startNewRound();