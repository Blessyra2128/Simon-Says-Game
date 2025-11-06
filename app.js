// let gameseq=[];
// let userseq=[];

// let started = false;
// let level = 0;
// let btns =["yellow", "red", "green", "purple"];
// let h2 = document.querySelector("h2");



// document.addEventListener("keypress", function(){
//     if (started == false){
//         console.log("game started");
//         started = true;

//         levelUp();

//     }
// });

// function btnflash(btn){
//     if (!btn) return;
//     btn.classList.add("flash");
//     setTimeout(function(){
//         btn.classList.remove("flash");
//     }, 200);

// }

// function levelUp() {
//     userseq=[];
//     level++;
//     h2.innerText = `level ${level}`;
    

//     let randidx=Math.floor(Math.random()*4);
//     let randcolor =btns[randidx];
//     let randbtn = document.querySelector(`.${randcolor}`);

//     // console.log(randidx);
//     // console.log(randcolor);
//     // console.log(randbtn);

//     gameseq.push(randcolor);
//     console.log(gameseq);


//     btnflash(randbtn);
    
// }

// function checkans(idx){
//     // console.log("current level:", level);
//     // let idx = level - 1;

//     if(userseq[idx] == gameseq[idx]){
//         if(userseq.length == gameseq.length){
//           setTimeout(levelUp, 1000);
//         }
//         console.log("smaevalue");

//     } else {

//            if (level > highscore){
//             highscore =level;
//            } 


//         h2.innerHTML = `Game over! <b>Your Score was: ${level} </b> <br>press any key to start.`;
//         document.querySelector("body").style.backgroundColor ="red";
//         setTimeout( function(){
//             document.querySelector("body").style.backgroundColor ="white";

//         }, 200);

//         reset();
    
//     }
// }

// function btnPress(){
//     let btn = this;
//     btnflash(btn);

//     let userColor = btn.getAttribute("id");
//     userseq.push(userColor);
//     console.log(userColor);

//     checkans(userseq.length - 1);
    
// }

// let allbtns = document.querySelectorAll(".btn");
// for (btn of allbtns){
//     btn.addEventListener("click", btnPress);
// }

// function reset(){
//     started = false;
//     gameseq = [];
//     userseq =[];
//     level =0;

// }

let gameseq = [];
let userseq = [];

let started = false;
let level = 0;
let highscore = 0; // Track highest score
let btns = ["yellow", "red", "green", "purple"];
let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
    if (!started) {
        console.log("Game started");
        started = true;
        levelUp();
    }
});

function btnflash(btn) {
    if (!btn) return;
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 200);
}

function levelUp() {
    userseq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randidx = Math.floor(Math.random() * 4);
    let randcolor = btns[randidx];
    let randbtn = document.querySelector(`.${randcolor}`);

    gameseq.push(randcolor);
    console.log(gameseq);

    btnflash(randbtn);
}

function checkans(idx) {
    if (userseq[idx] === gameseq[idx]) {
        if (userseq.length === gameseq.length) {
            setTimeout(levelUp, 1000);
        }
        console.log("Correct sequence");
    } else {
        // Update highscore if the current score is higher
        if (level > highscore) {
            highscore = level;
        }

        h2.innerHTML = `Game Over! <b>Your Score: ${level}</b> <br> High Score: <b>${highscore}</b> <br>Press any key to restart.`;

        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(() => {
            document.querySelector("body").style.backgroundColor = "white";
        }, 200);

        reset();
    }
}

function btnPress() {
    let btn = this;
    btnflash(btn);

    let userColor = btn.getAttribute("id");
    userseq.push(userColor);
    console.log(userseq);

    checkans(userseq.length - 1);
}

let allbtns = document.querySelectorAll(".btn");
for (let btn of allbtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    gameseq = [];
    userseq = [];
    level = 0;
}
