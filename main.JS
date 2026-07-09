const rock = document.getElementById("rockBtn");
const paper = document.getElementById("paperBtn")
const scissors = document.getElementById("scissorsBtn")
const playerImg = document.getElementById("player-img");
const npcImg = document.getElementById("computer-img");
let playerChoice;
let computerChoice
const playerScore = document.getElementById("player-score");
const npcScore = document.getElementById("computer-score");
const winner = document.getElementById("win-message")
const resetbtn = document.getElementById("restart")
let gameActive = true;

rock.addEventListener("click", ()=> {
    if (!gameActive) {
        return;
    }
    playerImg.src = "Rock.png";
    randomImg();
    playerChoice = "rock";
    checkWinner();
    drawCheck();
    gameActive = false;
});

paper.addEventListener("click", ()=> {
    if (!gameActive) {
        return;
    }
    playerImg.src = "paper.png";
    randomImg();
    playerChoice = "paper";
    checkWinner();
    drawCheck();
    gameActive = false;
});

scissors.addEventListener("click", ()=> {
    if (!gameActive) {
        return;
    }
    playerImg.src = "Scissors.png";
    randomImg();
    playerChoice = "scissors";
    checkWinner();
    drawCheck();
    gameActive = false;
});

function randomImg() {
    let randomChoice = Math.floor(Math.random()*3)
    if (randomChoice === 0) {
        npcImg.src = "Rock.png";
        computerChoice = "rock"
    }
    else if (randomChoice === 1) {
        npcImg.src = "paper.png";
        computerChoice = "paper"
    }
    else if(randomChoice === 2){
        npcImg.src = "Scissors.png";
        computerChoice = "scissors"
    }
}

function checkWinner() {
    if (playerChoice === "rock" && computerChoice === "scissors") {
        playerScore.textContent = +playerScore.textContent + 1;
        winner.textContent = "YOU WIN!";
    }
    else if (playerChoice === "paper" && computerChoice === "rock"){
        playerScore.textContent = +playerScore.textContent + 1;
        winner.textContent = "YOU WIN!";
    }
    else if (playerChoice === "scissors" && computerChoice === "paper"){
        playerScore.textContent = +playerScore.textContent + 1;
        winner.textContent = "YOU WIN!";
    }
    else if (playerChoice === "rock" && computerChoice === "paper"){
        npcScore.textContent = +npcScore.textContent + 1;
        winner.textContent = "COMPUTER WINS!";
    }
    else if (playerChoice === "paper" && computerChoice === "scissors"){
        npcScore.textContent = +npcScore.textContent + 1;
        winner.textContent = "COMPUTER WINS!";
    } 
    else if (playerChoice === "scissors" && computerChoice === "rock"){
        npcScore.textContent = +npcScore.textContent + 1;
        winner.textContent = "COMPUTER WINS!";
    }           
}

function drawCheck() {
    if (playerChoice === computerChoice) {
        winner.textContent = "DRAW!"
    }
}

resetbtn.addEventListener("click", ()=>{
    playerChoice = "";
    computerChoice = "";
    playerImg.src = "Question_mark.png";
    npcImg.src = "Question_mark.png";
    winner.textContent = "Choose your move!"
    gameActive = true;
});