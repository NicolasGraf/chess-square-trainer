// Game state
let currentMode = 1; // 1 = Click the Square, 2 = Name the Square
let score = 0;
let streak = 0;
let totalAttempts = 0;
let correctAttempts = 0;
let currentTarget = null;
let isBoardFlipped = false;
let areCoordinatesVisible = true;

// Chess board setup
const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];

// DOM elements
const chessboard = document.getElementById('chessboard');
const mode1Btn = document.getElementById('mode1-btn');
const mode2Btn = document.getElementById('mode2-btn');
const flipBtn = document.getElementById('flip-btn');
const toggleCoordsBtn = document.getElementById('toggle-coords-btn');
const mode1Prompt = document.getElementById('mode1-prompt');
const mode2Prompt = document.getElementById('mode2-prompt');
const targetSquare = document.getElementById('target-square');
const squareInput = document.getElementById('square-input');
const submitBtn = document.getElementById('submit-btn');
const feedbackEl = document.getElementById('feedback');
const scoreEl = document.getElementById('score');
const streakEl = document.getElementById('streak');
const accuracyEl = document.getElementById('accuracy');
const newGameBtn = document.getElementById('new-game-btn');
const boardWrapper = document.querySelector('.board-wrapper');
const ranksContainer = document.querySelector('.ranks');
const filesContainer = document.querySelector('.files');

// Initialize the chess board
function createBoard() {
    chessboard.innerHTML = '';

    for (let rankIndex = 0; rankIndex < 8; rankIndex++) {
        for (let fileIndex = 0; fileIndex < 8; fileIndex++) {
            const square = document.createElement('div');
            const squareName = files[fileIndex] + ranks[rankIndex];

            square.className = 'square';
            square.dataset.square = squareName;

            // Determine if square is light or dark
            const isLight = (rankIndex + fileIndex) % 2 === 0;
            square.classList.add(isLight ? 'light' : 'dark');

            // Add click event for Mode 1
            square.addEventListener('click', () => handleSquareClick(squareName, square));

            chessboard.appendChild(square);
        }
    }
}

// Generate random square
function getRandomSquare() {
    const randomFile = files[Math.floor(Math.random() * 8)];
    const randomRank = ranks[Math.floor(Math.random() * 8)];
    return randomFile + randomRank;
}

// Start new round
function newRound() {
    clearFeedback();
    clearHighlights();
    currentTarget = getRandomSquare();

    if (currentMode === 1) {
        // Mode 1: Show square name, user clicks
        targetSquare.textContent = currentTarget;
    } else {
        // Mode 2: Highlight square, user names it
        highlightSquare(currentTarget);
        squareInput.value = '';
        squareInput.focus();
    }
}

// Handle square click (Mode 1)
function handleSquareClick(clickedSquare, squareElement) {
    if (currentMode !== 1) return;

    totalAttempts++;

    if (clickedSquare === currentTarget) {
        handleCorrectAnswer(squareElement);
    } else {
        handleIncorrectAnswer(squareElement);
    }
}

// Handle submit button (Mode 2)
function handleSubmit() {
    if (currentMode !== 2) return;

    const userAnswer = squareInput.value.toLowerCase().trim();

    if (!userAnswer) return;

    totalAttempts++;

    const targetSquareElement = document.querySelector(`[data-square="${currentTarget}"]`);

    if (userAnswer === currentTarget) {
        handleCorrectAnswer(targetSquareElement);
    } else {
        handleIncorrectAnswer(targetSquareElement);
    }
}

// Handle correct answer
function handleCorrectAnswer(squareElement) {
    correctAttempts++;
    score += 10;
    streak++;

    squareElement.classList.add('correct');
    showFeedback(`Correct! ${currentTarget.toUpperCase()}`, 'correct');

    updateStats();

    setTimeout(() => {
        newRound();
    }, 1000);
}

// Handle incorrect answer
function handleIncorrectAnswer(squareElement) {
    streak = 0;

    squareElement.classList.add('incorrect');

    // Show the correct square
    const correctSquareElement = document.querySelector(`[data-square="${currentTarget}"]`);
    setTimeout(() => {
        correctSquareElement.classList.add('correct');
    }, 300);

    showFeedback(`Incorrect! The correct answer is ${currentTarget.toUpperCase()}`, 'incorrect');

    updateStats();

    setTimeout(() => {
        newRound();
    }, 2000);
}

// Highlight square (Mode 2)
function highlightSquare(squareName) {
    const square = document.querySelector(`[data-square="${squareName}"]`);
    if (square) {
        square.classList.add('highlighted');
    }
}

// Clear highlights
function clearHighlights() {
    document.querySelectorAll('.square').forEach(square => {
        square.classList.remove('highlighted', 'correct', 'incorrect');
    });
}

// Show feedback
function showFeedback(message, type) {
    feedbackEl.textContent = message;
    feedbackEl.className = `feedback ${type}`;
}

// Clear feedback
function clearFeedback() {
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
}

// Update statistics
function updateStats() {
    scoreEl.textContent = score;
    streakEl.textContent = streak;

    const accuracy = totalAttempts > 0
        ? Math.round((correctAttempts / totalAttempts) * 100)
        : 0;
    accuracyEl.textContent = accuracy + '%';
}

// Switch to Mode 1
function switchToMode1() {
    currentMode = 1;
    mode1Btn.classList.add('active');
    mode2Btn.classList.remove('active');
    mode1Prompt.classList.add('active');
    mode2Prompt.classList.remove('active');
    newRound();
}

// Switch to Mode 2
function switchToMode2() {
    currentMode = 2;
    mode1Btn.classList.remove('active');
    mode2Btn.classList.add('active');
    mode1Prompt.classList.remove('active');
    mode2Prompt.classList.add('active');
    newRound();
}

// Reset game
function resetGame() {
    score = 0;
    streak = 0;
    totalAttempts = 0;
    correctAttempts = 0;
    updateStats();
    newRound();
}

// Update coordinates display
function updateCoordinates() {
    const ranksSpans = ranksContainer.querySelectorAll('span');
    const filesSpans = filesContainer.querySelectorAll('span');

    if (isBoardFlipped) {
        // Show reversed coordinates
        ranksSpans.forEach((span, index) => {
            span.textContent = ranks[7 - index];
        });
        filesSpans.forEach((span, index) => {
            span.textContent = files[7 - index];
        });
    } else {
        // Show normal coordinates
        ranksSpans.forEach((span, index) => {
            span.textContent = ranks[index];
        });
        filesSpans.forEach((span, index) => {
            span.textContent = files[index];
        });
    }
}

// Flip board
function flipBoard() {
    isBoardFlipped = !isBoardFlipped;
    boardWrapper.classList.toggle('flipped');
    updateCoordinates();
}

// Toggle coordinates visibility
function toggleCoordinates() {
    areCoordinatesVisible = !areCoordinatesVisible;
    boardWrapper.classList.toggle('hide-coords');
    toggleCoordsBtn.textContent = areCoordinatesVisible ? 'Hide Coordinates' : 'Show Coordinates';
}

// Event listeners
mode1Btn.addEventListener('click', switchToMode1);
mode2Btn.addEventListener('click', switchToMode2);
flipBtn.addEventListener('click', flipBoard);
toggleCoordsBtn.addEventListener('click', toggleCoordinates);
submitBtn.addEventListener('click', handleSubmit);
newGameBtn.addEventListener('click', resetGame);

// Allow Enter key to submit in Mode 2
squareInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSubmit();
    }
});

// Initialize the game
createBoard();
newRound();
