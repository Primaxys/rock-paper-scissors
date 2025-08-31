//  Computer Logic
function getComputerChoice() {
  const randomVal = Math.random();
  if (randomVal < 0.33) {
    return "Rock";
  } else if (randomVal < 0.66) {
    return "Paper";
  } else {
    return "Scissors";
  }
}

// Human Logic
function getHumanChoice() {
  let humanChoice = window.prompt("Rock, Paper, Or Scissors?").toLowerCase();

  if (humanChoice == "rock") {
    return "rock";
  } else if (humanChoice == "paper") {
    return "paper";
  } else if (humanChoice == "scissors") {
    return "scissors";
  } else {
    return "Please select one of the values provided.";
  }
}

function playGame() {
  // Score Variables
  let humanScore = 0;
  let computerScore = 0;

  // Round Counter Variable
  let roundsPlayed = 0;

  // Button & Event Listeners

  const rockButton = document.querySelector("#rock");
  const paperButton = document.querySelector("#paper");
  const scissorsButton = document.querySelector("#scissors");

  rockButton.addEventListener("click", function () {
    playRound("Rock", getComputerChoice());
  });

  paperButton.addEventListener("click", function () {
    playRound("Paper", getComputerChoice());
  });

  scissorsButton.addEventListener("click", function () {
    playRound("Scissors", getComputerChoice());
  });

  // Round Logic

  function playRound(humanChoice, computerChoice) {
    const score = document.querySelector("#score");

    const results = document.querySelector("#results");
    results.textContent = "";

    // Placeholder for the result from the conditionals
    let resultMessage = "";

    // Win conditionals
    if (
      (humanChoice === "Paper" && computerChoice === "Rock") ||
      (humanChoice === "Scissors" && computerChoice === "Paper") ||
      (humanChoice === "Rock" && computerChoice === "Scissors")
    ) {
      resultMessage = `You win! ${humanChoice} beats ${computerChoice}`;
      humanScore++;

      // Lose Conditionals
    } else if (
      (humanChoice === "Rock" && computerChoice === "Paper") ||
      (humanChoice === "Paper" && computerChoice === "Scissors") ||
      (humanChoice === "Scissors" && computerChoice === "Rock")
    ) {
      resultMessage = `You lose! ${computerChoice} beats ${humanChoice}`;
      computerScore++;

      // Draw Conditional
    } else {
      resultMessage = `It's a tie! both players chose ${
        (humanChoice, computerChoice)
      }`;
    }

    // Adds the number of rounds played
    roundsPlayed++;

    // Scores of each player
    results.textContent = `${resultMessage}`;

    score.textContent = `Player Score: ${humanScore} Computer Score: ${computerScore}`;

    // calls the endGame function after it reaches 5 rounds
    if (roundsPlayed === 5) {
      endGame();
    }
  }

  function endGame() {
    const winner = document.querySelector("#winner");

    const gameMessage = document.createElement("p");

    // Announce the winner based on the score
    if (humanScore > computerScore) {
      gameMessage.textContent = "The player wins!";
    } else if (humanScore < computerScore) {
      gameMessage.textContent = "The computer wins!";
    } else {
      gameMessage.textContent = "It's a draw!";
    }
    winner.appendChild(gameMessage);

    // Disables the button and refresh the page after it reaches 5 rounds
    rockButton.disabled = true;
    paperButton.disabled = true;
    scissorsButton.disabled = true;
  }
}

playGame();
