const choices = ["rock", "paper", "scissors"];


function getComputerChoice() {
  computer_choice = choices[Math.floor(Math.random() * choices.length)];
  return computer_choice;
}

function getPlayerChoice() {
  let input = null;
  while (!choices.includes(input))
    input = prompt("Rock, Paper or Scissors?").toLowerCase();
  return input;
}

function getWinner(player, computer) {
  const winningPairs = [
    ["paper", "rock"],
    ["scissors", "paper"],
    ["rock", "scissors"],
  ];
  let choices = [player, computer];
  if (playerChoice === computerChoice) {
    console.log("DRAW!");
  } else if (
    choices == winningPairs[0] ||
    winningPairs[1] ||
    choices == winningPairs[2]
  ) {
    console.log("WINNER!");
  } else {
    console.log("YOU LOSE!");
  }
}

function round() {
  computerChoice = getComputerChoice();
  console.log(computerChoice);
  playerChoice = getPlayerChoice();
  console.log(playerChoice);
  getWinner(playerChoice, computerChoice);
}


