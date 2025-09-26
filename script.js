let boxes = document.querySelectorAll(".box");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");

let turn0 = true;
let count = 0;

const winning = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 4, 8], [2, 4, 6],
  [0, 3, 6], [1, 4, 7], [2, 5, 8]
];

const resetGame = () => {
  turn0 = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.value !== "") return;

    if (turn0) { // Player O's turn
      box.value = "O";
      box.classList.add("player-o");
    } else { // Player X's turn
      box.value = "X";
      box.classList.add("player-x");
    }
    
    turn0 = !turn0;
    box.disabled = true;
    count++;

    let isWinner = checkWinner();
    if (count === 9 && !isWinner) {
      gameDraw();
    }
  });
});

const gameDraw = () => {
  msg.innerText = "Game was a Draw.";
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const checkWinner = () => {
  for (let pattern of winning) {
    let [a, b, c] = pattern;
    let val1 = boxes[a].value;
    let val2 = boxes[b].value;
    let val3 = boxes[c].value;

    if (val1 && val1 === val2 && val2 === val3) {
      showWinner(val1);
      return true;
    }
  }
  return false;
};

const showWinner = (winner) => {
  msg.innerText = `Congrats, winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

let disableBoxes = () => {
  boxes.forEach((box) => (box.disabled = true));
};

function enableBoxes() {
  boxes.forEach((box) => {
    box.disabled = false;
    box.value = "";
    // Remove the classes on reset
    box.classList.remove("player-x");
    box.classList.remove("player-o");
  });
}

resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);