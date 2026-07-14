function getComputerChoice() {
    
    let randomNumber = Math.floor(Math.random() * 3);

        if (randomNumber === 0) {
       return "rock";
         }

         else if (randomNumber === 1) {
       return "paper";
         }

         else {
       return "scissors";
         }
}


function getHumanChoice() {

    let choice = prompt("rock, paper or scissors?");

    return choice;
}


function playGame() {

    let humanScore = 0;
    let computerScore = 0;


    function playRound(humanChoice, computerChoice){

     humanChoice = humanChoice.toLowerCase();

      if (humanChoice === computerChoice) {
        console.log(`It's a tie!`);
      }

          else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
        ){
     humanScore++;
     console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        }
     else {
     computerScore++;
     console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        }
        }

    


    for (let i = 0; i < 5; i++) {

    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice(); 

    playRound(humanChoice, computerChoice);

    }

        if (humanScore > computerScore) {
    console.log("You won the game!");
    }

    else if (computerScore > humanScore) {
    console.log("Computer won the game!");
    }

    else {
    console.log("The game is a tie!");
    }
}





playGame();