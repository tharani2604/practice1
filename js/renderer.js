/**
 * Draws a basic top-down bowling alley background onto the canvas.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} width
 * @param {number} height
 */
function drawBowlingAlley(ctx, width, height) {
  // Side floor / alley surroundings
  ctx.fillStyle = "#1c2233";
  ctx.fillRect(0, 0, width, height);

  // Subtle side wall carpet stripes
  ctx.fillStyle = "#232a3e";
  for (let y = 0; y < height; y += 40) {
    ctx.fillRect(0, y, width, 16);
  }

  // Lane geometry (centered horizontally)
  const laneWidth = 260;
  const gutterWidth = 34;
  const laneX = (width - laneWidth) / 2;
  const leftGutterX = laneX - gutterWidth;
  const rightGutterX = laneX + laneWidth;

  // Outer gutter rails
  const railWidth = 10;
  ctx.fillStyle = "#3a4256";
  ctx.fillRect(leftGutterX - railWidth, 0, railWidth, height);
  ctx.fillRect(rightGutterX + gutterWidth, 0, railWidth, height);

  // Gutters
  ctx.fillStyle = "#2a2f3d";
  ctx.fillRect(leftGutterX, 0, gutterWidth, height);
  ctx.fillRect(rightGutterX, 0, gutterWidth, height);

  // Gutter inner shadows
  ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
  ctx.fillRect(leftGutterX, 0, 6, height);
  ctx.fillRect(rightGutterX + gutterWidth - 6, 0, 6, height);

  // Main wooden lane base
  const laneGradient = ctx.createLinearGradient(0, 0, 0, height);
  laneGradient.addColorStop(0, "#d8a86a");
  laneGradient.addColorStop(0.5, "#e6be86");
  laneGradient.addColorStop(1, "#cfa063");
  ctx.fillStyle = laneGradient;
  ctx.fillRect(laneX, 0, laneWidth, height);

  // Wooden plank lines
  const plankCount = 13;
  const plankWidth = laneWidth / plankCount;
  for (let i = 0; i < plankCount; i++) {
    const x = laneX + i * plankWidth;
    if (i % 2 === 1) {
      ctx.fillStyle = "rgba(120, 72, 24, 0.08)";
      ctx.fillRect(x, 0, plankWidth, height);
    }
    ctx.strokeStyle = "rgba(110, 65, 20, 0.16)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  // Pin deck background at the top of the lane
  const pinDeckHeight = 130;
  ctx.fillStyle = "#202532";
  ctx.fillRect(leftGutterX, 0, laneWidth + gutterWidth * 2, 46);

  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.fillRect(laneX, 46, laneWidth, pinDeckHeight - 46);

  // Foul line near the bottom (separating approach from lane)
  const foulLineY = height - 110;
  ctx.fillStyle = "#c0392b";
  ctx.fillRect(laneX, foulLineY, laneWidth, 5);

  // Subtle darker approach area below the foul line
  ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
  ctx.fillRect(laneX, foulLineY + 5, laneWidth, height - (foulLineY + 5));

  // Lane guide dots on the approach
  ctx.fillStyle = "#4a2e14";
  const dotY = foulLineY + 28;
  for (let i = 0; i < 7; i++) {
    const dotX = laneX + 35 + i * ((laneWidth - 70) / 6);
    ctx.beginPath();
    ctx.arc(dotX, dotY, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Lane aiming arrows
  const arrowY = foulLineY - 125;
  ctx.fillStyle = "#4a2e14";
  const arrowOffsets = [-75, -50, -25, 0, 25, 50, 75];
  const centerX = width / 2;
  arrowOffsets.forEach((offset, idx) => {
    const distFromCenter = Math.abs(idx - 3);
    const y = arrowY - (3 - distFromCenter) * 14;
    const x = centerX + offset;

    ctx.beginPath();
    ctx.moveTo(x, y - 10);
    ctx.lineTo(x - 4, y + 6);
    ctx.lineTo(x + 4, y + 6);
    ctx.closePath();
    ctx.fill();
  });

  // Top lane boundary shadow (inside the pinsetter opening)
  const pitShadow = ctx.createLinearGradient(0, 46, 0, 76);
  pitShadow.addColorStop(0, "rgba(0, 0, 0, 0.45)");
  pitShadow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = pitShadow;
  ctx.fillRect(leftGutterX, 46, laneWidth + gutterWidth * 2, 30);

  // Subtle title label on the top left margin
  ctx.fillStyle = "rgba(240, 244, 248, 0.7)";
  ctx.font = "600 14px system-ui, sans-serif";
  ctx.fillText("LANE 1", 24, 34);
}
