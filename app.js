let boxes = document.querySelectorAll(".box");

let resetBtn = document.querySelector("#reset-btn");
let newGame = document.querySelector("#new-game-btn");

let turnO = true; //playerX, playerO

let msg = document.querySelector("#win-msg");

let clickCount = 0;

let winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const resetGame = () =>{
    turnO = true;
    enableBoxes();
    clickCount = 0;
}
resetBtn.addEventListener("click",resetGame);
newGame.addEventListener("click",resetGame);

const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
}


const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
    msg.innerText = "";
}

boxes.forEach((box) =>{
    box.addEventListener("click", ()=>{
        if(turnO){
            turnO = false;
            box.innerText = "X";
            box.classList.remove( "ocolor");
            box.classList.add("xcolor");
        }
        else{
            turnO = true;
            box.innerText = "O";
            box.classList.remove("xcolor");
            box.classList.add("ocolor");
        }
        box.disabled = true;

        checkWinner();
    })
})

const checkWinner = () =>{
    for(let pattern of winPatterns){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                msg.innerText = `Congratulation! ${pos1Val} is Won the Game.`;
                disableBoxes();
                clickCount = 0;
            }
        }
    }
    clickCount++;
    if(clickCount===9){
        msg.innerText = `Game Draw ! No Winner`;
    }
}