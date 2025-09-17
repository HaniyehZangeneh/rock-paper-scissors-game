const choices = ["rock", "paper", "scissors"];

const ammo = document.querySelectorAll(".select-ammo");
const showPlayerScore = document.querySelector(".player-score");
const showComputerScore = document.querySelector(".computer-score");
const resetButton = document.querySelector(".reset-button");
const resultBox = document.querySelector(".result-box");

let yourScore = 0;
let computerScore = 0;

const checkWinner = (player, computer) => {
  if (player === computer) {
    return "draw";
  } else if (player === "rock") {
    return computer === "paper" ? "computer" : "player";
  } else if (player === "paper") {
    return computer === "scissors" ? "computer" : "player";
  } else {
    return computer === "rock" ? "computer" : "player";
  }
};

const showWinner = (result) => {
  if (result === "player") {
    yourScore++;
    resultBox.innerText = "You Won";
    resultBox.style.display = "block";
  } else if (result === "computer") {
    computerScore++;
    resultBox.innerText = "Computer Won";
    resultBox.style.display = "block";
  } else {
    resultBox.innerText = "It's a tie";
    resultBox.style.display = "block";
  }

  showPlayerScore.innerText = `Your Score : ${yourScore}`;
  showComputerScore.innerText = `Computer Score : ${computerScore}`;
  setTimeout(() => {
    resultBox.innerText = "";
    resultBox.style.display = "none";
  }, 2000);
};

const clickHandler = (event) => {
  if (event.target.tagName === "IMG") {
    const playerChoice = event.target.dataset.ammo;
    play(playerChoice);
  }
};

const play = (playerChoice) => {
  const randomChoice = Math.floor(Math.random() * choices.length);
  const computerChoice = choices[randomChoice];

  const gameResult = checkWinner(playerChoice, computerChoice);
  showWinner(gameResult);
};

const resetHandler = () => {
  computerScore = 0;
  yourScore = 0;

  showPlayerScore.innerText = `Your Score : ${yourScore}`;
  showComputerScore.innerText = `Computer Score : ${computerScore}`;
};

ammo.forEach((el) => {
  el.addEventListener("click", clickHandler);
});
resetButton.addEventListener("click", resetHandler);
