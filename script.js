score = 0;
boolValue = true;
// initialSpeed = 1000;

audio = new Audio("music.mp3");
audioGameOver = new Audio("gameover.mp3");

setTimeout(() => {
  audio.play();
}, 1000);

dino = document.querySelector("#dino");
heading = document.querySelector(".heading");
scoreDisplay = document.querySelector(".score");
obstacle = document.querySelector(".obstacle");
gameOver = document.querySelector(".gameOver");

document.addEventListener("keydown", (event) => {
  if (event.code == "ArrowUp") {
    console.log(dino);
    dino.classList.add("animateDino");
    setTimeout(() => {
      dino.classList.remove("animateDino");
    }, 700);
  }

  if (event.code == "ArrowLeft") {
    dinoLeft = parseInt(
      window.getComputedStyle(dino, null).getPropertyValue("left")
    );
    dino.style.left = dinoLeft - 120 + "px";
  }

  if (event.code == "ArrowRight") {
    dinoRight = parseInt(
      window.getComputedStyle(dino, null).getPropertyValue("left")
    );
    // console.log(dinoRight);

    dino.style.left = dinoRight + 120 + "px";
    console.log(dino.style.right);
  }
});

const startGame = setInterval(() => {
  dx = parseInt(window.getComputedStyle(dino, null).getPropertyValue("left"));
  dy = parseInt(window.getComputedStyle(dino, null).getPropertyValue("top"));

  ox = parseInt(
    window.getComputedStyle(obstacle, null).getPropertyValue("left")
  );
  oy = parseInt(
    window.getComputedStyle(obstacle, null).getPropertyValue("top")
  );

  offsetX = Math.abs(dx - ox);
  offsetY = Math.abs(dy - oy);

  if (boolValue && offsetX < 145) {
    score += 5;
    updateScore(score);
    // initialSpeed = initialSpeed + 3000;
    // console.log(initialSpeed);
    boolValue = false;
    const updatingBoolValue = setTimeout(() => {
      boolValue = true;
    }, 1000);
    setTimeout(() => {
      anidur = parseFloat(
        window
          .getComputedStyle(obstacle, null)
          .getPropertyValue("animation-duration")
      );
      newdur = anidur - 0.1;
      obstacle.style.animationDuration = newdur + "s";
    }, 500);
  } else if (offsetX < 93 && offsetY < 52) {
    gameOver.innerHTML =
      "Game Over!!! Reload the page to play again!!! Have Fun 🥳";
    obstacle.classList.remove("animateObstacle");
    audio.pause();
    audioGameOver.play();
    setTimeout(() => {
      audioGameOver.pause();
    }, 1000);
    clearInterval(startGame);
  }
}, 10);

function updateScore(score) {
  scoreDisplay.innerHTML = "Score is : " + score;
}
