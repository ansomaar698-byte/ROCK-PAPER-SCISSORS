let userScore = 0;
let computerScore = 0;
let userHand;
let computerHand;
let roundResult;

const USER_OUTPUT = document.getElementById("user-scored");
const COMPUTER_OUTPUT = document.getElementById("computer-scored");
const ROCK = document.getElementById("rock");
const PAPER = document.getElementById("paper");
const SCISSORS = document.getElementById("scissors");
const RESULT = document.getElementById("result");
const SCORE_BOARD =  document.getElementById("score-board");


//
ROCK.addEventListener('click',function(){
computerChoice();
userHand='ROCK';
 calculateResult();
changeColor();
})

PAPER.addEventListener('click',function(){
computerChoice();
userHand='PAPER';
 calculateResult();
changeColor();
})

SCISSORS.addEventListener('click',function(){
computerChoice();
userHand='SCISSORS';
 calculateResult();
changeColor();
})

function changeColor(){
    if (roundResult== "Win"){
     SCORE_BOARD.style.backgroundColor = "green";
    }
    else if (roundResult== "Lose"){
      SCORE_BOARD.style.backgroundColor = "red";
    }else{
      SCORE_BOARD.style.backgroundColor = "wheat";
    }       
}


function computerChoice() {
let RandomNumber=Math.floor(Math.random()*3);
if(RandomNumber==0){
  computerHand='ROCK';
}
else if(RandomNumber==1){
  computerHand='PAPER';
}
else{
  computerHand='SCISSORS';
}

}

function calculateResult() {
  if(
(userHand=='ROCK'&&computerHand=='SCISSORS')||
(userHand=='PAPER'&&computerHand=='ROCK')||
(userHand=='SCISSORS'&&computerHand=='PAPER')

  )
{
  userScore++;
  USER_OUTPUT.innerHTML=userScore;
  RESULT.innerHTML=userHand+'<sup>(user)</sup>beats'+computerHand+'<sup>(COMPUTER)</sup>you Win';
  roundResult='Win';

}
else if(
  (userHand=='SCISSORS'&&computerHand=='ROCK')||
(userHand=='PAPER'&&computerHand=='SCISSORS')||
(userHand=='ROCK'&&computerHand=='PAPER')
){
computerScore++;
  COMPUTER_OUTPUT.innerHTML=computerScore;
  RESULT.innerHTML=computerHand+'<sup>(comp)</sup>beats'+userHand+'<sup>(user)</sup>you Lose';
  roundResult='Lose';


}
else{
  RESULT.innerHTML='its a draw both chose'+userHand;
  roundResult='Draw'
}

}
