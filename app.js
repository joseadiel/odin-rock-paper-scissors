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
  // playGame();
}

// getWinner();

const body = document.querySelector('body');

const container = document.createElement('div');
container.classList.add('container');

const display = document.createElement('div');
display.classList.add('display');

const result = document.createElement('div');
result.classList.add('result');

const humanResult = document.createElement('p');
humanResult.textContent = 'Human';

const computeResult = document.createElement('p');
computeResult.textContent = 'Computer';

const points = document.createElement('div');
points.classList.add('points');

const humanPoints = document.createElement('p');
humanPoints.textContent = `Human: ${humanScore}`;

const computerPoints = document.createElement('p');
computerPoints.textContent = `Computer: ${computerScore}`;

const buttons = document.createElement('div');
buttons.classList.add('buttons');

body.appendChild(container);
container.appendChild(display);
container.appendChild(buttons);
display.appendChild(result);
display.appendChild(points);
result.appendChild(humanResult);
result.appendChild(computeResult);
points.appendChild(humanPoints);
points.appendChild(computerPoints);

const rock = document.createElement('button');
rock.id = 'rock';
rock.classList.add('btn');
rock.textContent = 'Rock';

const paper = document.createElement('button');
paper.id = 'paper';
paper.classList.add('btn');
paper.textContent = 'Paper';

const scissors = document.createElement('button');
scissors.id = 'scissors';
scissors.classList.add('btn');
scissors.textContent = 'Scissors';

buttons.appendChild(rock);
buttons.appendChild(paper);
buttons.appendChild(scissors);
