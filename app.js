function getComputerChoice() {
  let hands = ['rock', 'paper', 'scissors'];
  const random = Math.floor(Math.random() * hands.length);
  return hands[random];
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  if (
    (humanChoice === 'rock' && computerChoice === 'scissors') ||
    (humanChoice === 'paper' && computerChoice === 'rock') ||
    (humanChoice === 'scissors' && computerChoice === 'paper')
  ) {
    humanPoints.textContent = `Human: ${++humanScore}`;
  } else if (
    (computerChoice === 'rock' && humanChoice === 'scissors') ||
    (computerChoice === 'paper' && humanChoice === 'rock') ||
    (computerChoice === 'scissors' && humanChoice === 'paper')
  ) {
    computerPoints.textContent = `Computer: ${++computerScore}`;
  }

  if (humanScore === 5) {
    message.textContent = 'The winner is: Human';
  } else if (computerScore === 5) {
    message.textContent = 'The winner is: Computer';
  }
}

const body = document.querySelector('body');

const container = document.createElement('div');
container.classList.add('container');

const display = document.createElement('div');
display.classList.add('display');

const result = document.createElement('div');
result.classList.add('result');

const humanResult = document.createElement('img');
const computerResult = document.createElement('p');

const message = document.createElement('div');
message.classList.add('message');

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
display.append(message);
display.appendChild(points);
result.appendChild(humanResult);
result.appendChild(computerResult);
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

rock.addEventListener('click', (e) => {
  humanResult.src = 'icons/rock.svg';
  const human = (e.target.value = 'rock');
  const computer = (computerResult.textContent = `${getComputerChoice()}`);
  playRound(human, computer);
});

paper.addEventListener('click', (e) => {
  humanResult.src = 'icons/paper.svg';
  const human = (e.target.value = 'paper');
  const computer = (computerResult.textContent = `${getComputerChoice()}`);
  playRound(human, computer);
});

scissors.addEventListener('click', (e) => {
  humanResult.src = 'icons/scissors.svg';
  const human = (e.target.value = 'scissors');
  const computer = (computerResult.textContent = `${getComputerChoice()}`);
  playRound(human, computer);
});
