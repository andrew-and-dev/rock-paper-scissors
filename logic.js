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

let humanScore = 0;
let computerScore = 0;
let round = 0;

// Old function for console version
// function getHumanChoice() {
//   let choice = prompt(
//     "Enter your choice of: rock, paper or scissors.",
//     "rock",
//   ).toLowerCase();

//   if (choice !== "rock" && choice !== "paper" && choice !== "scissors") {
//     console.log("Invalid input!");
//     return getHumanChoice();
//   }
//   return choice;
// }

const currentRound = document.getElementById("info-round");
const roundNumber = document.getElementById("info-round-number");
const roundWinner = document.getElementById("info-round-winner");

function getHumanChoice(choice) {
  return choice;
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    roundWinner.innerText = `It's a draw, play again!`;
    currentRound.innerText = `You both had chosen - ${humanChoice}`;
    // console.log("It's a draw, play again!");
    // ReDO this part
    // return playRound(getHumanChoice().toLowerCase(), getComputerChoice())Your choice-${humanChoice}, computer choice-${computerChoice}.;
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    round++;
    roundWinner.innerText = `Humans come on top once again LOL!`;
    roundNumber.innerText = `Round:\n${round}`;
    currentRound.innerText = `Your choice-${humanChoice}, computer's choice-${computerChoice}`;
  } else {
    computerScore++;
    round++;
    roundWinner.innerText = `Computer won!\n You have a right to smash the screen...`;
    roundNumber.innerText = `Round:\n${round}`;
    currentRound.innerText = `Your choice-${humanChoice}, computer's choice-${computerChoice}`;
  }
  if (round === 5) {
    if (humanScore > computerScore) {
      currentRound.innerText = `Your score-${humanScore}, computer's score-${computerScore}`;
      roundWinner.innerText = `You won the game!\n Wanna play again? Press "restart"...`;
    } else {
      currentRound.innerText = `Your score-${humanScore}, computer's score-${computerScore}`;
      roundWinner.innerText = `You lost the game! Don't give up!\nPress "restart"...`;
    }
  }
}

function playOneRound() {
  playRound(getHumanChoice().toLowerCase(), getComputerChoice());
}

const mainControl = document.querySelector("#main-control");

mainControl.addEventListener("click", (e) => {
  let target = event.target;

  switch (target.id) {
    case "btn-rock":
      playRound(getHumanChoice("rock"), getComputerChoice());

      break;
    case "btn-paper":
      playRound(getHumanChoice("paper"), getComputerChoice());

      break;
    case "btn-scissors":
      playRound(getHumanChoice("scissors"), getComputerChoice());

      break;
    case "btn-restart":
      computerScore = humanScore = round = 0;
      currentRound.innerText =
        roundNumber.innerText =
        roundWinner.innerText =
          "";
      break;
  }
});

function playGame() {
  // playOneRound();
  // playOneRound();
  // playOneRound();
  // playOneRound();
  // playOneRound();

  // giveFinalResults();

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

// playGame();
