function getComputerChoice() {
  let hands = ['rock', 'paper', 'scissors'];
  const random = Math.floor(Math.random() * hands.length);
  return hands[random];
}
