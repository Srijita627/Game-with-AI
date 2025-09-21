const board = document.getElementById("board");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const modeBtn = document.getElementById("mode");

let cells = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isVsAI = false;
let gameOver = false;

// Scoreboard
let xWins = 0, oWins = 0, draws = 0;

// Create board UI
function createBoard() {
  board.innerHTML = "";
  cells.forEach((cell, index) => {
    const cellDiv = document.createElement("div");
    cellDiv.classList.add("cell");
    cellDiv.dataset.index = index;
    cellDiv.innerText = cell;
    cellDiv.addEventListener("click", handleClick);
    board.appendChild(cellDiv);
  });
}
createBoard();

// Handle player move
function handleClick(e) {
  const index = e.target.dataset.index;
  if (cells[index] === "" && !gameOver) {
    cells[index] = currentPlayer;
    e.target.innerText = currentPlayer;

    if (checkWin(currentPlayer)) {
      statusText.innerText = `${currentPlayer} Wins! 🎉`;
      highlightWin(currentPlayer);
      updateScore(currentPlayer);
      gameOver = true;
      return;
    }

    if (cells.every(cell => cell !== "")) {
      statusText.innerText = "Draw 🤝";
      draws++;
      document.getElementById("draws").innerText = draws;
      gameOver = true;
      return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.innerText = `Turn: ${currentPlayer}`;

    if (isVsAI && currentPlayer === "O") {
      setTimeout(aiMove, 500);
    }
  }
}

// AI Move (Minimax simplified)
function aiMove() {
  let bestScore = -Infinity;
  let move;
  cells.forEach((cell, index) => {
    if (cell === "") {
      cells[index] = "O";
      let score = minimax(cells, 0, false);
      cells[index] = "";
      if (score > bestScore) {
        bestScore = score;
        move = index;
      }
    }
  });
  cells[move] = "O";
  document.querySelector(`[data-index='${move}']`).innerText = "O";

  if (checkWin("O")) {
    statusText.innerText = "O Wins! 🤖🎉";
    highlightWin("O");
    updateScore("O");
    gameOver = true;
    return;
  }

  if (cells.every(cell => cell !== "")) {
    statusText.innerText = "Draw 🤝";
    draws++;
    document.getElementById("draws").innerText = draws;
    gameOver = true;
    return;
  }

  currentPlayer = "X";
  statusText.innerText = `Turn: ${currentPlayer}`;
}

// Minimax Algorithm
function minimax(boardState, depth, isMaximizing) {
  if (checkWin("O", boardState)) return 10 - depth;
  if (checkWin("X", boardState)) return depth - 10;
  if (boardState.every(cell => cell !== "")) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    boardState.forEach((cell, index) => {
      if (cell === "") {
        boardState[index] = "O";
        let score = minimax(boardState, depth + 1, false);
        boardState[index] = "";
        bestScore = Math.max(score, bestScore);
      }
    });
    return bestScore;
  } else {
    let bestScore = Infinity;
    boardState.forEach((cell, index) => {
      if (cell === "") {
        boardState[index] = "X";
        let score = minimax(boardState, depth + 1, true);
        boardState[index] = "";
        bestScore = Math.min(score, bestScore);
      }
    });
    return bestScore;
  }
}

// Check win
function checkWin(player, boardState = cells) {
  const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];
  return winPatterns.some(pattern =>
    pattern.every(index => boardState[index] === player)
  );
}

// Highlight winning cells
function highlightWin(player) {
  const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];
  winPatterns.forEach(pattern => {
    if (pattern.every(index => cells[index] === player)) {
      pattern.forEach(index => {
        document.querySelector(`[data-index='${index}']`).classList.add("win");
      });
    }
  });
}

// Update Scoreboard
function updateScore(player) {
  if (player === "X") {
    xWins++;
    document.getElementById("x-wins").innerText = xWins;
  } else {
    oWins++;
    document.getElementById("o-wins").innerText = oWins;
  }
}

// Restart game
restartBtn.addEventListener("click", () => {
  cells = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameOver = false;
  statusText.innerText = `Turn: ${currentPlayer}`;
  createBoard();
});

// Switch mode
modeBtn.addEventListener("click", () => {
  isVsAI = !isVsAI;
  modeBtn.innerText = isVsAI ? "Switch to 2 Player 👥" : "Switch to vs AI 🤖";
  restartBtn.click();
});
