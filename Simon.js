let gameSeq = [];
let userSeq = [];

let btns = ["one", "two", "three", "four"];

let started = false;
let level = 0;

let h4 = document.querySelector("h4");

document.addEventListener("keypress", function () {
  if (started == false) {
    console.log("Game Started!");
    started = true;

    levelup();
  }
});

function gameFlash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250);
}

function userFlash(btn) {
  btn.classList.add("userflash");
  setTimeout(function () {
    btn.classList.remove("userflash");
  }, 250);
}

function levelup() {
  userSeq = [];
  level++;
  h4.innerText = `Level ${level}`;

  let randomidx = Math.floor(Math.random() * 4);
  let randomcolor = btns[randomidx];
  let randBtn = document.querySelector(`.${randomcolor}`);
  gameSeq.push(randomcolor);
  console.log(gameSeq);
  gameFlash(randBtn);
}

function checkAns(indx) {
  if (userSeq[indx] === gameSeq[indx]) {
    if (userSeq.length == gameSeq.length) {
      setTimeout(levelup, 1000);
    }
  } else {
    h4.innerHTML = `Game Over! Your Score Was <b> ${level} </b> <br> Press Any Key To Start!.`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function () {
      document.querySelector("body").style.backgroundColor = "white";
    }, 200);
    reset();
  }
}

function btnPress() {
  let btn = this;
  userFlash(btn);

  userColor = btn.getAttribute("id");
  userSeq.push(userColor);

  checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".box");
for (btn of allBtns) {
  btn.addEventListener("click", btnPress);
}

function reset() {
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
}
