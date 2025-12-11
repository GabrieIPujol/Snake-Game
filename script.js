const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const gridSize = 20;
canvas.width = 400;
canvas.height = 400;

let snake = [{ x: gridSize * 5, y: gridSize * 5 }];
let direction = { x: gridSize, y: 0 };
let apple = randomApplePosition();
let score = 0;
let gameInterval;

function startGame() {
    gameInterval = setInterval(update, 200);
    document.addEventListener('keydown', changeDirection);
}

function update() {
    const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };

    if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height || collision(head)) {
        endGame();
        return;
    }

    snake.unshift(head);

    if (head.x === apple.x && head.y === apple.y) {
        score++;
        document.getElementById('score').textContent = score;
        apple = randomApplePosition();
    } else {
        snake.pop();
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawSnake();
    drawApple();
}

function drawSnake() {
    ctx.fillStyle = 'green';
    snake.forEach(part => {
        ctx.fillRect(part.x, part.y, gridSize, gridSize);
    });
}

function drawApple() {
    ctx.fillStyle = 'red';
    ctx.fillRect(apple.x, apple.y, gridSize, gridSize);
}

function randomApplePosition() {
    let x, y;
    do {
        x = Math.floor(Math.random() * (canvas.width / gridSize)) * gridSize;
        y = Math.floor(Math.random() * (canvas.height / gridSize)) * gridSize;
    } while (snake.some(part => part.x === x && part.y === y));
    return { x, y };
}

function collision(position) {
    return snake.some((part, index) => index !== 0 && part.x === position.x && part.y === position.y);
}

function changeDirection(event) {
    const keyPressed = event.keyCode;
    const LEFT = 37, UP = 38, RIGHT = 39, DOWN = 40;

    const goingUp = direction.y === -gridSize;
    const goingDown = direction.y === gridSize;
    const goingRight = direction.x === gridSize;
    const goingLeft = direction.x === -gridSize;

    if (keyPressed === LEFT && !goingRight) {
        direction = { x: -gridSize, y: 0 };
    } else if (keyPressed === UP && !goingDown) {
        direction = { x: 0, y: -gridSize };
    } else if (keyPressed === RIGHT && !goingLeft) {
        direction = { x: gridSize, y: 0 };
    } else if (keyPressed === DOWN && !goingUp) {
        direction = { x: 0, y: gridSize };
    }
}

function endGame() {
    clearInterval(gameInterval);
    alert('Fim de Jogo! Sua pontuação foi: ' + score);
    resetGame();
}

function resetGame() {
    snake = [{ x: gridSize * 5, y: gridSize * 5 }];
    direction = { x: gridSize, y: 0 };
    apple = randomApplePosition();
    score = 0;
    document.getElementById('score').textContent = score;
    startGame();
}

startGame();
