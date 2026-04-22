let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; // true = O, false = X

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

// RESET GAME
const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide"); // hide message
};

// CLICK EVENTS
boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if (box.innerText !== "") return; // prevent overwrite

        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }

        box.disabled = true;
        checkWinner();
    });
});

// DISABLE ALL BOXES
const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

// ENABLE + CLEAR BOXES
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

// SHOW WINNER
const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
};

// CHECK WINNER
const checkWinner = () => {
    for (let pattern of winPatterns) {

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
            if (pos1 === pos2 && pos2 === pos3) {
                disableBoxes();
                showWinner(pos1);
            }
        }
    }
};

// BUTTON EVENTS
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);