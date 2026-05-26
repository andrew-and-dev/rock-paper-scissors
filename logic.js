// The old version ********

// function getComputerChoice() {
//   let randomizer = Math.floor(Math.random() * 100) + 1;

//   if (randomizer < 33.333) {
//     return "rock";
//   } else if (randomizer > 66.666) {
//     return "paper";
//   } else {
//     return "scissors";
//   }
// }
//        ***********

function getComputerChoice() {
  let randomizer = Math.floor(Math.random() * 3);

  if (randomizer === 0) {
    return "rock";
  } else if (randomizer === 1) {
    return "paper";
  } else {
    return "scissors";
  }
}

function getHumanChoice() {
  let choice = prompt(
    "Enter your choice of: rock, paper or scissors.",
    "rock",
  ).toLowerCase();

  if (choice !== "rock" && choice !== "paper" && choice !== "scissors") {
    console.log("Invalid input!");
    return getHumanChoice();
  }
  return choice;
}

let humanScore = 0;
let computerScore = 0;

// Unnecessary piece of code,
// This happens only ONE time when the program starts.

// let humanSelection = getHumanChoice().toLowerCase();
// let computerSelection = getComputerChoice();

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    console.log("It's a draw, play again!");
    return playRound(getHumanChoice().toLowerCase(), getComputerChoice());
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;

    console.log(`You won! ${humanChoice} beats ${computerChoice}!
The score is: Yours - ${humanScore} Computer's - ${computerScore}`);
  } else {
    computerScore++;

    console.log(`You lost! ${computerChoice} beats ${humanChoice}!
The score is: Yours - ${humanScore} Computer's - ${computerScore}`);
  }
}

function playOneRound() {
  playRound(getHumanChoice().toLowerCase(), getComputerChoice());
}

function playGame() {
  playOneRound();
  playOneRound();
  playOneRound();
  playOneRound();
  playOneRound();

  giveFinalResults();

  humanScore = 0;
  computerScore = 0;
}

function giveFinalResults() {
  const humanFinalScore = humanScore;
  const computerFinalScore = computerScore;

  if (humanFinalScore > computerFinalScore) {
    console.log(`You won THE GAME! 
      The score is: Yours - ${humanFinalScore} Computer's - ${computerFinalScore}`);
  } else {
    console.log(`You lost THE GAME! Try again!
      The score is: Yours - ${humanFinalScore} Computer's - ${computerFinalScore}`);
  }
}

playGame();
