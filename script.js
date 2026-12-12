let userScore=0;
let computerScore=0;

const choices=document.querySelectorAll(".choice");
const msg= document.getElementById("result-message");

const userScorePara=document.getElementById("user-score");
const computerScorePara=document.getElementById("computer-score");

const compChoice=()=>{
    const choices=["rock","paper","scissors"];
    const randomIndex=Math.floor(Math.random()*3);
    return choices[randomIndex];
};

const drawGame=()=>{
    msg.innerText="Game Draw! Play Again!";
    msg.style.backgroundColor="orange";
    msg.style.color="black";
};

const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        msg.innerText=`You Win! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
            msg.style.color="white";

    }
    else{
        computerScore++;
        computerScorePara.innerText=computerScore;
        msg.innerText=`You Lose! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor="red";
            msg.style.color="white";

    }
};

const playGame=(userChoice)=>{
    const computerChoice = compChoice();

    if(userChoice===computerChoice){
        drawGame();
    }else{
        let userWin=true;

        if(userChoice==="rock"){
            userWin=computerChoice==="paper"?false:true;
        }else if(userChoice==="paper"){
            userWin=computerChoice==="scissors"?false:true;
        }else if(userChoice==="scissors"){
            userWin=computerChoice==="rock"?false:true;
        }

        showWinner(userWin,userChoice,computerChoice);
    }
};

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
});

const resetBtn = document.querySelector("#reset-btn");

resetBtn.addEventListener("click", () => {
    userScore = 0;
    computerScore = 0;

    userScorePara.innerText = userScore;
    computerScorePara.innerText = computerScore;

    msg.innerText = "Make your move!";
    msg.style.color = "white";
    msg.style.backgroundColor = "#19226d";
});