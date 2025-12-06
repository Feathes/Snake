const board = document.querySelector(".board")
const startButton = document.querySelector(".btn-start")
const modal = document.querySelector(".modal")
const GameOverModal = document.querySelector(".game-over")
const StartGame = document.querySelector(".start-game")
const RestartButton = document.querySelector(".btn-restart")
const highScoreElemnt = document.querySelector("#high-score")
const scoreElemnet = document.querySelector("#score")
const Timeelement = document.querySelector("#time")


const gameovermusic = new Audio("music_gameover.mp3")
const bgMusic = new Audio("background-music.mp3");
const foodmusic = new Audio("food-music.mp3")
const movemusic = new Audio("music_move.mp3")
    // soft volume

const blockheight = 50;
const blockwidth = 50;

let highscore = localStorage.getItem("highscore") || 0;
let score = 0;
let time = `00-00`

highScoreElemnt.innerText = highscore


const cols = Math.floor(board.clientWidth / blockwidth)
const rows = Math.floor(board.clientHeight / blockheight)
let Isenterval = null
let timerinteervalId = null
let food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)
}

// for (let i = 0; i < rows * cols; i++) {
//     const block = document.createElement("div")
//     block.classList.add("block")
//     board.appendChild(block)

// }

const blocks = []

let snake = [{
        x: 2,
        y: 3
    }

]

let direction = "down"

// apeen d the boxes of the block

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement("div")
        block.classList.add("block")
        board.appendChild(block)
            // block.innerText = `${row}-${col}`
        blocks[`${row}-${col}`] = block
    }
}


// render the snake and food
function render() {

    let head = null;
    blocks[`${food.x}-${food.y}`].classList.add("food")

    if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 }
    } else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 }
    } else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y }
    } else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y }
    }

    //if sanke touch the border

    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        gameovermusic.play()
        clearInterval(Isenterval)
        modal.style.display = "flex"
        StartGame.style.display = "none"
        GameOverModal.style.display = "flex"
        return;

    }


    // IF TOUCH TSANKE ITSELF

    for (let i = 3; i < snake.length; i++) {
        if (snake[i].x == snake[0].x && snake[i].y == snake[0].y) {
            gameovermusic.play()
            clearInterval(Isenterval)
            modal.style.display = "flex"
            StartGame.style.display = "none"
            GameOverModal.style.display = "flex"
            return;

        }
    }





    // if food and snake conusme the food

    if (head.x == food.x && head.y == food.y) {
        foodmusic.play()

        blocks[`${food.x}-${food.y}`].classList.remove("food")
        food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
        blocks[`${food.x}-${food.y}`].classList.add("food")
        snake.unshift(head)
        score += 10
        scoreElemnet.innerText = score

        if (score > highscore) {
            highscore = score
            localStorage.setItem("highscore", highscore.toString())
        }
    }


    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove(
            "snake-head",
            "snake-body",
            "snake-tail"
        );
    });


    snake.unshift(head)
    snake.pop()
    snake.forEach((segment, index) => {
        const block = blocks[`${segment.x}-${segment.y}`];

        if (index === 0) {
            block.classList.add("snake-head");
        } else if (index == snake.length - 1) {
            block.classList.add("snake-tail"); // LAST index → TAIL
        } else {
            block.classList.add("snake-body");
        }
    });


}


// sanke styling


// start the game
startButton.addEventListener("click", StartGames)

function StartGames() {
    // bgMusic.play()
    modal.style.display = "none"
    Isenterval = setInterval(() => {
        render()
    }, 250);

    timerinteervalId = setInterval(() => {
        [min, sec] = time.split("-").map(Number)

        if (sec == 59) {
            min += 1;
            sec = 0
        } else {
            sec += 1
        }
        time = `${min.toString().padStart(2,"0")}-${sec.toString().padStart(2,"0")}`
        Timeelement.innerText = time
    }, 1000)

}

// restart the game

RestartButton.addEventListener("click", RestartGame)

function RestartGame() {

    score = 0;
    time = `00-00`

    scoreElemnet.innerText = score;
    Timeelement.innerText = time;
    highScoreElemnt.innerText = highscore
    blocks[`${food.x}-${food.y}`].classList.remove("food")

    Object.values(blocks).forEach(block => {
        block.classList.remove("snake-head", "snake-body", "snake-tail", "fill");
    });


    snake = [{
            x: 3,
            y: 5
        }

    ]

    modal.style.display = "none"
    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
    Isenterval = setInterval(() => {
        render()
    }, 250);


}

// our keyfunction to control the sanke

window.addEventListener("keydown", (e) => {
    movemusic.play()
    if (e.key === "ArrowUp") {
        movemusic.play()
        direction = "up"
    }
    if (e.key === "ArrowDown") {
        movemusic.play()

        direction = "down"
    }
    if (e.key === "ArrowLeft") {
        movemusic.play()

        direction = "left"
    }
    if (e.key === "ArrowRight") {
        movemusic.play()

        direction = "right"
    }
})  

// window.addEventListener("keydown", (e) => {
//     if (e.key === "Enter") {
//         RestartGame();
//     }
// })


// for mobile device

document.getElementById("up").onclick = () => direction = "up";
document.getElementById("down").onclick = () => direction = "down";
document.getElementById("left").onclick = () => direction = "left";
document.getElementById("right").onclick = () => direction = "right";