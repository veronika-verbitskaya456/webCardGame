export function findWinner(choicePlayer, choiceComputer, steps) {
  const countSteps = steps.length;
  const posChoicePlayer = steps.indexOf(choicePlayer),
    posChoiceComputer = steps.indexOf(choiceComputer);
  if (posChoiceComputer === posChoicePlayer) {
    return 0;
  }
  const countWinSteps = (countSteps - 1) / 2;
  const lengthWinArea =
    (posChoicePlayer - posChoiceComputer + countSteps) % countSteps;
  if (
    1 <= lengthWinArea &&
    lengthWinArea !== 0 &&
    lengthWinArea <= countWinSteps
  ) {
    return 1;
  } else if (countWinSteps < lengthWinArea && lengthWinArea < countSteps) {
    return 2;
  }
}