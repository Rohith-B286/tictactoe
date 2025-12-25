let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

const alertBox = document.getElementById('alert-box');
const alertMessage = document.getElementById('alert-message');

function makeMove(index) {
    if (gameBoard[index] !== '' || !gameActive) {
        return;
    }

    // Mark the cell with the current player's symbol (X or O)
    gameBoard[index] = currentPlayer;
    document.getElementsByClassName('cell')[index].innerText = currentPlayer;

    if (checkWinner()) {
        gameActive = false;
        showAlert(`Player ${currentPlayer} wins!`);
    } else if (gameBoard.every(cell => cell !== '')) {
        gameActive = false;
        showAlert("It's a draw!");
    } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    }
}

function checkWinner() {
    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    return winningCombinations.some(combination => {
        const [a, b, c] = combination;
        return gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c];
    });
}

function showAlert(message) {
    alertMessage.textContent = message;
    alertBox.style.display = 'block'; // Show the alert box
}

function resetGame() {
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    currentPlayer = 'X';

    // Clear the board and the alert box
    const cells = document.getElementsByClassName('cell');
    Array.from(cells).forEach(cell => cell.innerText = '');

    alertBox.style.display = 'none'; // Hide the alert box
}
