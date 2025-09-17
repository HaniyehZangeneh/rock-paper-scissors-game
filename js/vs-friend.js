const ammo = document.querySelectorAll(".select-ammo");
const showPlayer1Score = document.querySelector(".player1-score");
const showPlayer2Score = document.querySelector(".player2-score");
const resultBox = document.querySelector(".result-box");
const resetButton = document.querySelector(".reset-button");

let currentPlayer = 1;
let player1Choice = null;
let player2Choice = null;
let player1Score = 0;
let player2Score = 0;

const checkWinner = (player1, player2) => {
  if (player1 === player2) {
    return "draw";
  } else if (player1 === "rock") {
    return player2 === "paper" ? "player2" : "player1";
  } else if (player1 === "paper") {
    return player2 === "scissors" ? "player2" : "player1";
  } else {
    return player2 === "rock" ? "player2" : "player1";
  }
};

const showWinner = (result) => {
  if (result === "player1") {
    player1Score++;
    resultBox.innerText = "Player 1 Won";
    resultBox.style.display = "block";
  } else if (result === "player2") {
    player2Score++;
    resultBox.innerText = "Player 2 Won";
    resultBox.style.display = "block";
  } else {
    resultBox.innerText = `It's a tie`;
    resultBox.style.display = "block";
  }

  showPlayer1Score.innerText = `Player One Score:${player1Score}`;
  showPlayer2Score.innerText = `Player Two Score:${player2Score}`;
  setTimeout(() => {
    resultBox.innerText = "";
    resultBox.style.display = "none";
  }, 2000);
};

const clickHandler = (event) => {
  if (event.target.tagName !== "IMG") return;

  const choice = event.target.dataset.ammo;

  if (currentPlayer === 1) {
    player1Choice = choice;
    currentPlayer = 2;
    console.log("Player 1 chose:", player1Choice);
  } else {
    player2Choice = choice;
    currentPlayer = 1;
    console.log("Player 2 chose:", player2Choice);

    const gameResult = checkWinner(player1Choice, player2Choice);
    showWinner(gameResult);
  }
};

const resetHandler = () => {
  player1Score = 0;
  player2Score = 0;

  showPlayer1Score.innerText = `Player One Score:${player1Score}`;
  showPlayer2Score.innerText = `Player Two Score:${player2Score}`;
};

ammo.forEach((el) => {
  el.addEventListener("click", clickHandler);
});
resetButton.addEventListener("click", resetHandler);
