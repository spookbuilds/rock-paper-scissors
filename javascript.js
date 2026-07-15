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
                          // don't change above ^^^

    let humanScore = 0;
    let computerScore = 0;



const rockButton = document.querySelector("#rock");
const paperButton = document.querySelector("#paper");
const scissorsButton = document.querySelector("#scissors");
const results = document.querySelector("#results");
const score = document.querySelector("#score");

rockButton.addEventListener("click", function () {
  const computerChoice = getComputerChoice();
  playRound("rock", computerChoice);
});

paperButton.addEventListener("click", function () {
  const computerChoice = getComputerChoice();
  playRound("paper", computerChoice);
});

scissorsButton.addEventListener("click", function () {
  const computerChoice = getComputerChoice();
  playRound("scissors", computerChoice);
});

function checkWinner() {

    if (humanScore === 5) {
        results.textContent = "You won the game! 🎉";
    }

    else if (computerScore === 5) {
        results.textContent = "Computer won the game! 🤖";
    }

}


    function playRound(humanChoice, computerChoice){

     humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {
        results.textContent = `It's a tie!`;
      }

    else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ){
        humanScore++;
        results.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
    
    } else {
        computerScore++;
        results.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
        }
        score.textContent = `You: ${humanScore} | Computer: ${computerScore}`;

        checkWinner();

        }





playGame();