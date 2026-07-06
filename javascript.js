function getComputerChoice() {
    return Math.floor((Math.random()*3));
}
let humanScore=0;
let computerScore=0;

function playRound(humanChoice,computerChoice) {

    if(humanChoice==="rock" && computerChoice===0) {
        return "Tie!! Your choice : "+humanChoice+". Computer choice : Rock";
    } 
    else if(humanChoice==="rock" && computerChoice===1) {
        computerScore++;
        return "You lose!! Your choice : "+humanChoice+". Computer choice was : Paper";
    }
    else if(humanChoice==="rock" && computerChoice===2) {
        humanScore++;
        return "You win!! Your choice : "+humanChoice+". Computer choice was : Scissors";
    }
    else if(humanChoice==="paper" && computerChoice===0) {
        humanScore++;
        return "You win!! Your choice : "+humanChoice+". Computer choice was : Rock";
    } 
    else if(humanChoice==="paper" && computerChoice===1) {
        return "Tie!! Your choice : "+humanChoice+". Computer choice was : Paper";
    }
    else if(humanChoice==="paper" && computerChoice===2) {
        computerScore++;
        return "You lose!! Your choice : "+humanChoice+". Computer choice was : Scissors";
    }
    else if(humanChoice==="scissors" && computerChoice===0) {
        computerScore++;
        return "You lose!! Your choice : "+humanChoice+". Computer choice was : Rock";
    } 
    else if(humanChoice==="scissors" && computerChoice===1) {
        humanScore++;
        return "You win!! Your choice : "+humanChoice+". Computer choice was : Paper";
    }
    else if(humanChoice==="scissors" && computerChoice===2) {
        return "Tie!! Your choice : "+humanChoice+". Computer choice was : Scissors";
    }
    else{
        console.log("Invalid Choice!!");
    }
}

const rock = document.querySelector("button");
const paper = rock.nextElementSibling;
const scissors = paper.nextElementSibling;

const resboard = document.querySelector(".res");

rock.addEventListener("click",()=> {
    let res = playRound("rock",getComputerChoice());

    const announce = document.createElement("p");
    announce.textContent = res;

    const score = document.createElement("p");
    score.textContent = "You : "+humanScore+" Computer : "+computerScore;

    resboard.appendChild(announce);
    resboard.appendChild(score);

    if(humanScore===5 || computerScore===5) {
        const winner = document.createElement("h3");
        winner.textContent = humanScore===5 ? "You won a round.👏" : "You lost a round🤣🫵";

        rock.disabled=true;
        paper.disabled=true;
        scissors.disabled=true;

        const restart = document.createElement("button");
        restart.textContent = "Wanna play another round?";

        resboard.appendChild(winner);
        resboard.appendChild(restart);

        restart.addEventListener("click",()=>{
            resboard.replaceChildren();
            rock.disabled=false;
            paper.disabled=false;
            scissors.disabled=false;
        })
        humanScore=0;
        computerScore=0;
    }   
})
paper.addEventListener("click",()=> {
    let res = playRound("paper",getComputerChoice());

    const announce = document.createElement("p");
    announce.textContent = res;

    const score = document.createElement("p");
    score.textContent = "You : "+humanScore+" Computer : "+computerScore;
    resboard.appendChild(announce);
    resboard.appendChild(score);

    if(humanScore===5 || computerScore===5) {
        const winner = document.createElement("h3");
        winner.textContent = humanScore===5 ? "You won a round.👏" : "You lost a round🤣🫵";

        rock.disabled=true;
        paper.disabled=true;
        scissors.disabled=true;

        const restart = document.createElement("button");
        restart.textContent = "Wanna play another round?";

        resboard.appendChild(winner);
        resboard.appendChild(restart);

        restart.addEventListener("click",()=>{
            resboard.replaceChildren();
            rock.disabled=false;
            paper.disabled=false;
            scissors.disabled=false;
        })
        humanScore=0;
        computerScore=0;
    }  
})
scissors.addEventListener("click",()=> {
    let res = playRound("scissors",getComputerChoice());

    const announce = document.createElement("p");
    announce.textContent = res;

    const score = document.createElement("p");
    score.textContent = "You : "+humanScore+" Computer : "+computerScore;

    resboard.appendChild(announce);
    resboard.appendChild(score);

    if(humanScore===5 || computerScore===5) {
        const winner = document.createElement("h3");
        winner.textContent = humanScore===5 ? "You won a round.👏" : "You lost a round🤣🫵";

        rock.disabled=true;
        paper.disabled=true;
        scissors.disabled=true;

        const restart = document.createElement("button");
        restart.textContent = "Wanna play another round?";

        resboard.appendChild(winner);
        resboard.appendChild(restart);

        restart.addEventListener("click",()=>{
            resboard.replaceChildren();
            rock.disabled=false;
            paper.disabled=false;
            scissors.disabled=false;
        })
        humanScore=0;
        computerScore=0;
    }  
})
