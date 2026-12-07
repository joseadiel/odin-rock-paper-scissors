function getComputerChoice() {
  let hands = ['rock', 'paper', 'scissors'];
  const random = Math.floor(Math.random() * hands.length);
  return hands[random];
}

function getHumanChoice() {
  let player = prompt('Choose (Rock, Paper, Scissors)');
  return player;
}

let humanScore = 0;
let computerScore = 0;
