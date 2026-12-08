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

function playGame() {
  function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (
      (computerChoice === 'rock' && humanChoice === 'paper') ||
      (computerChoice === 'paper' && humanChoice === 'scissors') ||
      (computerChoice === 'scissors' && humanChoice === 'rock')
    ) {
      humanScore++;
      alert(`Human: ${humanChoice}\nComputer: ${computerChoice}`);
      alert(`Human: ${humanScore}\nComputer: ${computerScore}`);
    } else if (
      (humanChoice === 'rock' && computerChoice === 'paper') ||
      (humanChoice === 'paper' && computerChoice === 'scissors') ||
      (humanChoice === 'scissors' && computerChoice === 'rock')
    ) {
      computerScore++;
      alert(`Computer: ${computerChoice}\nHuman: ${humanChoice}`);
      alert(`Computer: ${computerScore}\nHuman: ${humanScore}`);
    } else {
      alert('Tie');
    }
  }

  const humanSelection = getHumanChoice();
  const computerSelection = getComputerChoice();

  playRound(humanSelection, computerSelection);
}

function getWinner() {
  if (humanScore > computerScore) {
    alert(`You won!`);
  } else if (computerScore > humanScore) {
    alert(`You lost!`);
  } else {
    alert(`Tie!`);
  }
}

for (let i = 0; i < 5; i++) {
  playGame();
}

getWinner();
