let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.getElementById("msg");
const user_score=document.getElementById("user-score");
const comp_score=document.getElementById("comp-score");


const drawGame=()=>{
    msg.innerHTML="<h2>Game was draw play again!!</h2>";
        msg.style.backgroundColor="#010103";
        msg.style.color="white";
        msg.style.fontSize="30px";
}

const showWinner=(userWins,userChoice,compChoice)=>{
    if(userWins){
        userScore++;
        user_score.innerText=userScore;
        msg.innerHTML=`<h2>You won!! Your ${userChoice} beats the ${compChoice}</h2>`;
        msg.style.backgroundColor="green";
        msg.style.fontSize="30px";
        msg.style.color="white";
        
    }else{
        compScore++;
        comp_score.innerText=compScore;
        msg.innerHTML=`<h2>You lose!! ${compChoice} beats Your ${userChoice}</h2>`;
        msg.style.backgroundColor="red";
        msg.style.fontSize="30px";
        msg.style.color="white";
        
    }
}

const genCompChoice=()=>{
    const options=["stone","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];

}

const playGame=(userChoice)=>{
    console.log(`User choice = ${userChoice}`);
    const compChoice=genCompChoice();
    console.log(`Comp choice = ${compChoice}`);

    if(userChoice===compChoice){
        // Draw game
        drawGame();
    } else{
        let userWins=true;
        if(userChoice==="stone"){
        // comp-> paper/scissors
        userWins=compChoice==="paper"? false:true;
    }
        else if(userChoice==="paper"){
        // comp-> stone/scissors
        userWins=compChoice==="stone"? true:false;
    }
        else{
        // comp-> paper/stone
        userWins=compChoice==="paper"? true:false;
    }
    showWinner(userWins,userChoice,compChoice);
    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    })
})
