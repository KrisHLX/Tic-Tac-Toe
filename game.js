const boxes = document.querySelectorAll(".box");
const resetBtn = document.getElementById("reset");

// Create popup elements for winner card
const popupCard = document.createElement("div");
popupCard.className = "popup-card";
popupCard.innerHTML = `
    <div class="popup-content">
        <h2 id="winner-text"></h2>
        <button id="close-popup">Close</button>
    </div>
`;
document.body.appendChild(popupCard);
const winnerText = document.getElementById("winner-text");
const closeBtn = document.getElementById("close-popup");

let currentPlayer = "X";
let board = Array(9).fill("");

const winningCombinations = [
    [0,1,2], [3,4,5], [6,7,8],  // Rows
    [0,3,6], [1,4,7], [2,5,8],  // Columns
    [0,4,8], [2,4,6]            // Diagonals
];

// Game logic
boxes.forEach((box, index) => {
    box.addEventListener("click", () => {
        if (board[index] === "" && !checkWinner()) {
            board[index] = currentPlayer;
            box.textContent = currentPlayer;
            box.classList.add(`player-${currentPlayer}`);

            if (checkWinner()) {
                showWinner(currentPlayer);
            } else if (board.every(cell => cell !== "")) {
                showWinner("None! It's a draw");
            } else {
                currentPlayer = currentPlayer === "X" ? "O" : "X";
            }
        }
    });
});

resetBtn.addEventListener("click", resetGame);
closeBtn.addEventListener("click", () => {
    popupCard.style.display = "none";
});

function checkWinner() {
    return winningCombinations.some(combo => {
        const [a, b, c] = combo;
        return board[a] && board[a] === board[b] && board[b] === board[c];
    });
}

function showWinner(winner) {
    popupCard.style.display = "flex";
    winnerText.textContent = `🎉 Player ${winner} Wins! 🎉`;
}

function resetGame() {
    board.fill("");
    boxes.forEach(box => {
        box.textContent = "";
        box.classList.remove("player-X", "player-O");
    });
    currentPlayer = "X";
    popupCard.style.display = "none";
}
