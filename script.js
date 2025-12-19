const choices = ["rock", "paper", "scissors"];

function getComputerChoice() {
  computer_choice = choices[Math.floor(Math.random() * choices.length)];
  return computer_choice;
}

computerChoice = getComputerChoice();
console.log(computerChoice);
