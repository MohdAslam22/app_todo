let gameseq=[];
let userseq=[];
let btns=["red","green","yellow","blue"];
let started=false;
let level=0;


let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("started the game");
        started=true;
        levelup();
    }
});

function gameflash(btn){
btn.classList.add("flash") ;
setTimeout(function(){
    btn.classList.remove("flash");
},250);
}

function userflash(btn){
    btn.classList.add("flash-user") ;
    setTimeout(function(){
        btn.classList.remove("flash-user");
    },250);
    }
function levelup(){
    userseq=[];
    level ++;
    h2.innerText=`level ${level}`;
    // random btn chose
    let randoindex=Math.floor(Math.random()*4);
    let randcolor=btns[randoindex];
    let randbtn=document.querySelector(`.${randcolor}`);
    // console.log(randoindex);
    // console.log(randcolor);
    // console.log(randbtn);
    gameseq.push(randcolor);
    console.log(gameseq);
    gameflash(randbtn);
}

function check(ind){
   
    if(userseq[ind]===gameseq[ind]){
        // console.log("same btn press")

        if(userseq.length==gameseq.length){
            levelup();
        }
    }
    else{
        h2.innerHTML=`game over your score is <b>${level}</b> <br> press any key again for play`;
        document.querySelector("body").style.backgroundColor="pink";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },250)
        reset();
    }
}

function keypress(){
    // console.log("key was press");
    let btn=this;
    // console.log(btn);
    userflash(btn);

    userbtn=btn.getAttribute("id");
    // console.log("id is ",userbtn);
    userseq.push(userbtn);
    check(userseq.length-1);
}

let allbtn=document.querySelectorAll(".btn");

for(bt of allbtn){
    bt.addEventListener("click",keypress);
}


function reset(){
    started=false;
     gameseq=[];
 userseq=[];
level=0;
}