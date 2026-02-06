from flask import Flask, jsonify, render_template
import random

app = Flask(__name__)

# ================= SUDOKU AI (CSP + BACKTRACKING) =================

def valid(board, r, c, num):
    for i in range(9):
        if board[r][i] == num or board[i][c] == num:
            return False
    br, bc = (r//3)*3, (c//3)*3
    for i in range(br, br+3):
        for j in range(bc, bc+3):
            if board[i][j] == num:
                return False
    return True

def solve(board):
    for r in range(9):
        for c in range(9):
            if board[r][c] == 0:
                for num in random.sample(range(1, 10), 9):
                    if valid(board, r, c, num):
                        board[r][c] = num
                        if solve(board):
                            return True
                        board[r][c] = 0
                return False
    return True

def generate_sudoku(holes=40):
    board = [[0]*9 for _ in range(9)]
    solve(board)
    while holes > 0:
        r, c = random.randint(0,8), random.randint(0,8)
        if board[r][c] != 0:
            board[r][c] = 0
            holes -= 1
    return board

# ================= ROUTES =================

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/new-game")
def new_game():
    return jsonify(generate_sudoku())

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=10000)

