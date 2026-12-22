// script for up down game

var gameArea = {
    canvas: document.getElementById("gameCanvas"),

    start: function () {
        this.canvas.width = 480;
        this.canvas.height = 270;
        this.context = this.canvas.getContext("2d");

        // Draw red square
        this.context.fillStyle = "red";
        this.context.fillRect(0, 0, 30, 30);
    }
};

function startGame() {
    gameArea.start();
}

startGame();