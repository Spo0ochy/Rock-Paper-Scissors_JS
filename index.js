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
            console.log("You win! Rock beats Scissors!");
            humanScore++;
        }
    }
    else if (humanChoice === "paper") {
        if (computerChoice === "scissors") {
            console.log("You lose! Scissors beats paper!");
            computerScore++;
        }
        else {
            console.log("You win! Paper beats rock!");
            humanScore++;
        }
    }
    else if (humanChoice === "scissors") {
        if (computerChoice === "rock") {
            console.log("You lose! Rock beats scissors!");
            computerScore++;
        }
        else {
            console.log("You win! Scissors beats paper!");
            humanScore++;
        }
    }
}

const playGame = () => {
    let humanChoice;
    let computerChoice;

    // I will use a loop here to play 5 times
    for (let i = 0; i < 5; i++) {
        humanChoice = getHumanChoice();
        computerChoice = getComputerChoice();

        playRound(humanChoice, computerChoice);

        console.log(`You : ${humanScore} - Computer : ${computerScore}`);
    }
}

playGame();