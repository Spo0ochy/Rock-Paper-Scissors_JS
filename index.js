let humanScore = 0;
let computerScore = 0;

const humanHand = document.querySelector("#playerHand");
const computerHand = document.querySelector("#computerHand");

const result = document.querySelector(".result");
const showPlayerScore = document.querySelector("#playerScore");
const showComputerScore = document.querySelector("#computerScore");

showPlayerScore.textContent = humanScore;
showComputerScore.textContent = computerScore;

const button = document.querySelectorAll(".rps");
const resetButton = document.querySelector("#reset");

const para = document.querySelector(".selectChoice p");

const victory = document.querySelector("#victory");
const lose = document.querySelector("#lose");

const playRound = (humanChoice, computerChoice) => {
    const paraResult = document.createElement("p");

    if (humanChoice === "rock") {
        humanHand.setAttribute("src", "img/pierre.png");
    } else if (humanChoice === "paper") {
        humanHand.setAttribute("src", "img/papier.png");
    } else if (humanChoice === "scissors") {
         humanHand.setAttribute("src", "img/ciseaux.png");
    }

    if (computerChoice === "rock") {
        computerHand.setAttribute("src", "img/pierre.png");
    } else if (computerChoice === "paper") {
        computerHand.setAttribute("src", "img/papier.png");
    } else if (computerChoice === "scissors") {
         computerHand.setAttribute("src", "img/ciseaux.png");
    }

    if (humanChoice === computerChoice) {
        paraResult.textContent = "Tie!";
        result.append(paraResult);
    }
    else if (humanChoice === "rock") {
        if (computerChoice === "paper") {
            paraResult.textContent = "You lose! Paper beats rock!";
            result.append(paraResult);
            computerScore++;
        }
        else {
            paraResult.textContent = "You win! Rock beats Scissors!";
            result.append(paraResult);
            humanScore++;
        }
    }
    else if (humanChoice === "paper") {
        if (computerChoice === "scissors") {
            paraResult.textContent = "You lose! Scissors beats paper!";
            result.append(paraResult);
            computerScore++;
        }
        else {
            paraResult.textContent = "You win! Paper beats rock!";
            result.append(paraResult);
            humanScore++;
        }
    }
    else if (humanChoice === "scissors") {
        if (computerChoice === "rock") {
            paraResult.textContent = "You lose! Rock beats scissors!";
            result.append(paraResult);
            computerScore++;
        }
        else {
            paraResult.textContent = "You win! Scissors beats paper!";
            result.append(paraResult);
            humanScore++;
        }
    }
}

const getComputerChoice = () => {
    let rnd = Math.floor(Math.random() * 3) + 1;

    let choice = (rnd === 1) ? "rock" 
                : (rnd === 2) ? "paper" 
                : "scissors";

    return choice;
}

const playGame = (e) => {
    let computerChoice = getComputerChoice();
    let humanChoice = e.target.textContent.toLowerCase();
    
    console.log(computerChoice);
    console.log(humanChoice);
    
    playRound(humanChoice, computerChoice);
    
    showPlayerScore.textContent = humanScore;
    showComputerScore.textContent = computerScore;
    
    if (humanScore === 5 || computerScore === 5) {
        if (humanScore > computerScore) victory.style.display = "block";
        else lose.style.display = "block";
        resetGame();
    }
}

const resetGame = () => {
    button.forEach(button => button.style.display="none");
    resetButton.style.display = "block";
    para.textContent = "Reset?";

    resetButton.addEventListener("click", e => {
        humanScore = 0;
        computerScore = 0;
        showPlayerScore.textContent = humanScore;
        showComputerScore.textContent = computerScore;

        para.textContent = "What do you choose?";
        button.forEach(button => button.style.display="flex")
        resetButton.style.display = "none";

        result.textContent = "";

        victory.style.display = "none";
        lose.style.display = "none";
    })
}

button.forEach(button => {
    button.addEventListener("click", playGame);
})