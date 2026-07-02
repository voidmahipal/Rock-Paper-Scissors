function getComputerChoice() {
    return Math.floor((Math.random()*3));
}

function getHumanChoice() {
    let choice=prompt("Enter your choice : ");
    return choice;
}
let humanScore=0;
let computerScore=0;

function playRound(humanChoice,computerChoice) {

    humanChoice=humanChoice.toLowerCase();

    if(humanChoice==="rock" && computerChoice===0) {
        console.log("Tie,no one won!!");
        console.log("Your choice : "+humanChoice+". Computer choice was : Rock");
    } 
    else if(humanChoice==="rock" && computerChoice===1) {
        console.log("You lose! Paper beats Rock");
        computerScore++;
        console.log("Your choice : "+humanChoice+". Computer choice was : Paper");
    }
    else if(humanChoice==="rock" && computerChoice===2) {
        console.log("You win! Rock beats Scissors");
        humanScore++;
        console.log("Your choice : "+humanChoice+". Computer choice was : Scissors");
    }
    else if(humanChoice==="paper" && computerChoice===0) {
        console.log("You win! Paper beats Rock");
        humanScore++;
        console.log("Your choice : "+humanChoice+". Computer choice was : Rock");
    } 
    else if(humanChoice==="paper" && computerChoice===1) {
        console.log("Tie,no one won!!");
        console.log("Your choice : "+humanChoice+". Computer choice was : Paper");
    }
    else if(humanChoice==="paper" && computerChoice===2) {
        console.log("You lose! Scissors beats Paper");
        computerScore++;
        console.log("Your choice : "+humanChoice+". Computer choice was : Scissors");
    }
    else if(humanChoice==="scissors" && computerChoice===0) {
        console.log("You lose! Rock beats Scissors");
        computerScore++;
        console.log("Your choice : "+humanChoice+". Computer choice was : Rock");
    } 
    else if(humanChoice==="scissors" && computerChoice===1) {
        console.log("You win! Scissors beats Paper");
        humanScore++;
        console.log("Your choice : "+humanChoice+". Computer choice was : Paper");
    }
    else if(humanChoice==="scissors" && computerChoice===2) {
        console.log("Tie,no one won!!");
        console.log("Your choice : "+humanChoice+". Computer choice was : Scissors");
    }
    else{
        console.log("Invalid Choice!!");
    }
}

function playGame() {
    for(let i=0;i<5;i++) {
        playRound(getHumanChoice(),getComputerChoice());
    }
    if(humanScore>computerScore) {
        console.log("You won!!, Your Score : "+humanScore+"/5");
    }
    else if(humanScore<computerScore) {
        console.log("You lose!!, Your Score : "+humanScore+"/5");
    }
    else{
        console.log("Tied!!, Your Score : "+humanScore+"/5");
    }
}
playGame();