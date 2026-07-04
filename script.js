

const images = [
{
    word:"DO HOMEWORK",
    img:"homework.jpg"
},
{
    word:"MAKE A CAKE",
    img:"cake.jpg"
},
{
    word:"DO EXERCISE",
    img:"exercise.jpg"
},
{
    word:"MAKE DINNER",
    img:"dinner.jpg"
},
{
    word:"DO THE DISHES",
    img:"dishes.jpg"
},
{
    word:"MAKE THE BED",
    img:"bed.jpg"
}
];

//==============================

let cards = [...images, ...images];

const board = document.getElementById("gameBoard");
const timer = document.getElementById("timer");
const moves = document.getElementById("moves");

const restart = document.getElementById("restart");

const modal = document.getElementById("winModal");
const finalTime = document.getElementById("finalTime");
const finalMoves = document.getElementById("finalMoves");
const playAgain = document.getElementById("playAgain");

let firstCard = null;
let secondCard = null;

let lock = false;

let moveCount = 0;
let matches = 0;

let seconds = 0;
let interval = null;

//==============================

function shuffle(array){

    for(let i=array.length-1;i>0;i--){

        const j=Math.floor(Math.random()*(i+1));

        [array[i],array[j]]=[array[j],array[i]];
    }

}

//==============================

function createBoard(){

    board.innerHTML="";

    cards.forEach(card=>{

        const div=document.createElement("div");

        div.className="card";

        div.dataset.word=card.word;

        div.innerHTML=`

        <div class="card-face front">

            ?

        </div>

        <div class="card-face back">

            <img src="${card.img}" alt="${card.word}">

            <span>${card.word}</span>

        </div>

        `;

        div.addEventListener("click",flipCard);

        board.appendChild(div);

    });

}

//==============================

function startTimer(){

    interval=setInterval(()=>{

        seconds++;

        const min=Math.floor(seconds/60);

        const sec=seconds%60;

        timer.textContent=
        `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;

    },1000);

}

//==============================

function flipCard(){

    if(lock) return;

    if(this===firstCard) return;

    if(!interval){

        startTimer();

    }

    this.classList.add("flip");

    if(!firstCard){

        firstCard=this;

        return;

    }

    secondCard=this;

    moveCount++;

    moves.textContent=moveCount;

    checkMatch();

}

//==============================

function checkMatch(){

    if(firstCard.dataset.word===secondCard.dataset.word){

        disableCards();

    }else{

        unflipCards();

    }

}

//==============================

function disableCards(){

    firstCard.classList.add("matched");

    secondCard.classList.add("matched");

    firstCard.removeEventListener("click",flipCard);

    secondCard.removeEventListener("click",flipCard);

    matches++;

    resetCards();

    if(matches===images.length){

        winGame();

    }

}

//==============================

function unflipCards(){

    lock=true;

    setTimeout(()=>{

        firstCard.classList.remove("flip");

        secondCard.classList.remove("flip");

        resetCards();

    },900);

}

//==============================

function resetCards(){

    firstCard=null;

    secondCard=null;

    lock=false;

}

//==============================

function winGame(){

    clearInterval(interval);

    confetti({

        particleCount:250,

        spread:180,

        origin:{y:0.6}

    });

    finalTime.textContent=timer.textContent;

    finalMoves.textContent=moveCount;

    modal.classList.add("active");

}

//==============================

function restartGame(){

    clearInterval(interval);

    interval=null;

    seconds=0;

    timer.textContent="00:00";

    moveCount=0;

    moves.textContent="0";

    matches=0;

    firstCard=null;

    secondCard=null;

    lock=false;

    modal.classList.remove("active");

    cards=[...images,...images];

    shuffle(cards);

    createBoard();

}

//==============================

restart.addEventListener("click",restartGame);

playAgain.addEventListener("click",restartGame);

shuffle(cards);

createBoard();