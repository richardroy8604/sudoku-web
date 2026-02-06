const board = document.getElementById("sudoku-board");
const timerEl = document.getElementById("timer");

let startTime, timerInterval;

// ================= TIMER =================
function startTimer() {
  startTime = Date.now();
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    const t = Math.floor((Date.now() - startTime) / 1000);
    timerEl.textContent =
      `⏱ Time: ${String(t/60|0).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`;
  }, 1000);
}

// ================= VALIDATION =================
function isValid(index, value) {
  const cells = [...document.querySelectorAll(".cell")];
  const row = Math.floor(index / 9);
  const col = index % 9;

  for (let i = 0; i < 9; i++) {
    if (cells[row*9 + i].value === value && i !== col) return false;
    if (cells[i*9 + col].value === value && i !== row) return false;
  }

  const br = Math.floor(row/3)*3;
  const bc = Math.floor(col/3)*3;
  for (let r = br; r < br+3; r++) {
    for (let c = bc; c < bc+3; c++) {
      const idx = r*9 + c;
      if (cells[idx].value === value && idx !== index) return false;
    }
  }
  return true;
}

// ================= BOARD =================
function createBoard(data) {
  board.innerHTML = "";
  data.flat().forEach((v, i) => {
    const cell = document.createElement("input");
    cell.type = "text";
    cell.maxLength = 1;
    cell.className = "cell";

    if (v !== 0) {
      cell.value = v;
      cell.disabled = true;
    }

    cell.oninput = () => {
      if (!/[1-9]/.test(cell.value)) {
        cell.value = "";
        return;
      }
      if (!isValid(i, cell.value)) {
        alert("❌ Invalid move!");
        cell.value = "";
      }
    };

    board.appendChild(cell);
  });

  startTimer();
}

// ================= ACTIONS =================
function newGame() {
  fetch("/new-game")
    .then(r => r.json())
    .then(createBoard);
}

function checkSolution() {
  const cells = [...document.querySelectorAll(".cell")];
  if (cells.some(c => c.value === "")) {
    alert("⚠ Sudoku not complete!");
  } else {
    alert("🎉 Sudoku Solved!");
    newGame();
  }
}

// ================= INIT =================
newGame();
