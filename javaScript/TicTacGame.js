let boxes=document.querySelectorAll(".box");
let resetButton=document.querySelector("#resetBTN");
let newBTN= document.querySelector("#newBTN");
let vinerMsg =document.querySelector(".winerMsg");
let mdg=document.querySelector("#msg");

turn0=true; //playerX , player0

const winPattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

let resetGame=()=>{
    turn0=true;
    enableBoxes();
    vinerMsg.classList.add("hide");
}

boxes.forEach((box)=>{
box.addEventListener("click",()=>{
    console.log("box was clicked");
    if(turn0){
        box.innerText="0";
        turn0=false;
    }
    else{
        box.innerText="X";
        turn0=true;
    }
    box.disabled=true;
     checkwinner();
    })
})
const disableBoxes=()=>
{
    for(let box of boxes){
        box.disabled=true;
    }
} 

const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";

    }
}

const showwinner=(winner)=>{
    msg.innerText='Congratulations,winner is ' + (winner);
    vinerMsg.classList.remove("hide");
    disableBoxes();
}
const checkwinner= ()=>{
    for(let pattern of winPattern){
        
       let pos1val=boxes[pattern[0]].innerText;
       let pos2val=boxes[pattern[1]].innerText;
       let pos3val=boxes[pattern[2]].innerText;
       if (pos1val !="" && pos2val !="" && pos3val !=""){
       if(pos1val===pos2val && pos2val==pos3val){
        console.log("Winner",pos1val);
        showwinner(pos1val);
       }
       }
    }
};

newBTN.addEventListener("click",resetGame);
resetButton.addEventListener("click",resetGame);
