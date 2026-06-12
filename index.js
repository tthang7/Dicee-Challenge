const DICE_SIDES = 6;
const diceImages = document.querySelectorAll(".dice img");
const title = document.querySelector("h1");

const rollDie = () => Math.floor(Math.random() * DICE_SIDES) + 1;

const setDiceImage = (image, roll) => {
  image.setAttribute("src", `images/dice${roll}.png`);
  image.setAttribute("alt", `Dice showing ${roll}`);
};

const getResultMessage = (playerOneRoll, playerTwoRoll) => {
  if (playerOneRoll === playerTwoRoll) {
    return "Draw!";
  }

  return playerOneRoll > playerTwoRoll ? "🚩 Player 1 Wins!" : "Player 2 Wins! 🚩";
};

const rolls = [rollDie(), rollDie()];

rolls.forEach((roll, index) => {
  setDiceImage(diceImages[index], roll);
});

title.textContent = getResultMessage(rolls[0], rolls[1]);
