const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

let ballX = canvas.width / 2;
let ballY = canvas.height / 2;
let ballRadius = 10

let dx = 4
let dy = -4

requestAnimationFrame(update);

function drawBall(x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
}

function update(timestamp) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ballX = ballX + dx
    ballY = ballY + dy
    if(ballY - ballRadius <= 0 || ballY + ballRadius >= canvas.height) {
        dy = -dy
    }
    if(ballX - ballRadius <= 0 || ballX + ballRadius >= canvas.width) {
        dx = - dx
    }
    drawBall(ballX, ballY, ballRadius);

    requestAnimationFrame(update);
}