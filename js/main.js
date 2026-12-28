const GAME_WIDTH = 800;
const GAME_HEIGHT = 600;

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Ensure fixed internal canvas resolution
canvas.width = GAME_WIDTH;
canvas.height = GAME_HEIGHT;

let lastTime = 0;

function update(deltaTime) {
  // Game state updates will be added in later phases.
  void deltaTime;
}

function render() {
  ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  drawBowlingAlley(ctx, GAME_WIDTH, GAME_HEIGHT);
}

function gameLoop(timestamp) {
  const deltaTime = lastTime ? (timestamp - lastTime) / 1000 : 0;
  lastTime = timestamp;

  update(deltaTime);
  render();

  requestAnimationFrame(gameLoop);
}

// Start the main game loop
requestAnimationFrame(gameLoop);
