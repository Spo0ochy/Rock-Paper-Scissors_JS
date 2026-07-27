// Get computer choice randomly, either rock, paper or scissors
const getComputerChoice = () => {
    let rnd = Math.floor(Math.random() * 3) + 1;

    let choice = (rnd === 1) ? "rock" 
                : (rnd === 2) ? "paper" 
                : "scissors";

    return choice;
}

// Get the player choice
// Here we assume that they can only prompt correct values, we won't handle the other cases
const getHumanChoice = () => prompt("Rock, paper or scissors ?");

// The scores
let humanScore = 0;
let computerScore = 0;

// The round
const playRound = (humanChoice, computerChoice) => {
    // Manage case sensitivity, it will be in lower case 
    humanChoice = humanChoice.toLowerCase();

    // Wins-loses situations
    if (humanChoice === computerChoice) {
        console.log("Tie!");
    }
    else if (humanChoice === "rock") {
        if (computerChoice === "paper") {
            console.log("You lose! Paper beats rock!");
            computerScore++;
        }
        else {
            console.log("You won! Rock beats Scissors!");
            humanScore++;
        }
    }
    else if (humanChoice === "paper") {
        if (computerChoice === "scissors") {
            console.log("You lost! Scissors beats paper!");
            computerScore++;
        }
        else {
            console.log("You won! Paper beats rock!");
            humanScore++;
        }
    }
    else if (humanChoice === "scissors") {
        if (computerChoice === "rock") {
            console.log("You lost! Rock beats scissors!");
            computerScore++;
        }
        else {
            console.log("You won! Scissors beats paper!");
            humanScore++;
        }
    }
}