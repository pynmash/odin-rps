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

computerChoice = getComputerChoice();
console.log(computerChoice);
playerChoice = getPlayerChoice();
console.log(playerChoice);
