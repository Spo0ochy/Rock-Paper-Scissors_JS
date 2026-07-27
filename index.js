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

