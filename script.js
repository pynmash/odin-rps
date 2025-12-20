const choices = ["rock", "paper", "scissors"];
let playerScore = 0;
let computerScore = 0;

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
  if (playerChoice === computerChoice) {
    console.log("DRAW!");
  } else if (
    (player == "paper" && computer == "rock") ||
    (player == "scissors" && computer == "paper") ||
    (player == "rock" && computer == "scissors")
  ) {
    console.log("WINNER!");
    playerScore++;
  } else {
    console.log("YOU LOSE!");
    computerScore++;
  }
}

function playRound() {
  computerChoice = getComputerChoice();
  console.log(computerChoice);
  playerChoice = getPlayerChoice();
  console.log(playerChoice);
  console.log(`Player: ${playerChoice} | Computer: ${computerChoice}`);
  getWinner(playerChoice, computerChoice);
}

function main() {
  const rounds = 5;
  let round = 1;

  while (round <= rounds) {
    console.log(`Round: ${round}/${rounds}`);
    playRound();
    console.log(`SCORES\nPlayer: ${playerScore}\nComputer: ${computerScore}`);
    round++;
  }
}

main();