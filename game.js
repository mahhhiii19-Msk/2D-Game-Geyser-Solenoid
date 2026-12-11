// =========================================================
// GEYSER SOLENOID - Phase 1 Foundation
// Single-screen 2D Stealth Game (HTML5 Canvas)
// =========================================================

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// HUD & Control Elements
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const hudLevel = document.getElementById("hudLevel");
const hudPressureText = document.getElementById("hudPressureText");
const pressureFill = document.getElementById("pressureFill");
const pressureTrack = document.querySelector(".pressure-track");
const hudScore = document.getElementById("hudScore");
const hudTime = document.getElementById("hudTime");
const statusBadge = document.getElementById("statusBadge");

// ---------------------------------------------------------
// Five-Level Project Structure (Prepared for Phase 2+)
// ---------------------------------------------------------
const LEVELS = [
  {
    id: 1,
    name: "Basin Perimeter",
    timeLimit: 90,
    initialPressure: 32,
    redline: 80,
    solenoids: [
      { id: "S1", x: 320, y: 315, label: "SOLENOID A" },
      { id: "S2", x: 640, y: 300, label: "SOLENOID B" }
    ]
  },
  {
    id: 2,
    name: "Sulfur Terrace",
    timeLimit: 90,
    initialPressure: 35,
    redline: 80,
    solenoids: [
      { id: "S1", x: 260, y: 330, label: "SOLENOID A" },
      { id: "S2", x: 480, y: 270, label: "SOLENOID B" },
      { id: "S3", x: 700, y: 330, label: "SOLENOID C" }
    ]
  },
  {
    id: 3,
    name: "Silica Faultline",
    timeLimit: 85,
    initialPressure: 38,
    redline: 80,
    solenoids: [
      { id: "S1", x: 230, y: 290, label: "SOLENOID A" },
      { id: "S2", x: 480, y: 360, label: "SOLENOID B" },
      { id: "S3", x: 730, y: 290, label: "SOLENOID C" }
    ]
  },
  {
    id: 4,
    name: "Magma Conduit",
    timeLimit: 80,
    initialPressure: 40,
    redline: 80,
    solenoids: [
      { id: "S1", x: 220, y: 340, label: "SOLENOID A" },
      { id: "S2", x: 400, y: 260, label: "SOLENOID B" },
      { id: "S3", x: 580, y: 260, label: "SOLENOID C" },
      { id: "S4", x: 760, y: 340, label: "SOLENOID D" }
    ]
  },
  {
    id: 5,
    name: "Central Caldera Core",
    timeLimit: 75,
    initialPressure: 45,
    redline: 80,
    solenoids: [
      { id: "S1", x: 200, y: 320, label: "SOLENOID A" },
      { id: "S2", x: 380, y: 245, label: "SOLENOID B" },
      { id: "S3", x: 580, y: 245, label: "SOLENOID C" },
      { id: "S4", x: 760, y: 320, label: "SOLENOID D" }
    ]
  }
];

// ---------------------------------------------------------
// Core Game State
// ---------------------------------------------------------
const gameState = {
  isRunning: false,
  currentLevelIndex: 0,
  score: 0,
  pressure: LEVELS[0].initialPressure,
  remainingTime: LEVELS[0].timeLimit,
  lastTimestamp: 0,
  elapsedAnimationTime: 0,
  player: {
    x: 140,
    y: 360,
    radius: 18
  },
  solenoids: [],
  steamParticles: []
};

// Initialize ambient steam particles for the geyser basin
function initSteamParticles() {
  gameState.steamParticles = [];
  const ventXPositions = [180, 480, 790];

  for (let i = 0; i < 24; i++) {
    const ventX = ventXPositions[i % ventXPositions.length];
    gameState.steamParticles.push({
      x: ventX + (Math.random() * 28 - 14),
      y: 230 + Math.random() * 140,
      radius: 4 + Math.random() * 8,
      speedY: 14 + Math.random() * 18,
      alpha: 0.08 + Math.random() * 0.16,
      baseX: ventX
    });
  }
}

// Load a level configuration into gameState
function loadLevel(levelIndex) {
  const safeIndex = Math.max(0, Math.min(levelIndex, LEVELS.length - 1));
  const level = LEVELS[safeIndex];

  gameState.currentLevelIndex = safeIndex;
  gameState.pressure = level.initialPressure;
  gameState.remainingTime = level.timeLimit;
  gameState.player.x = 140;
  gameState.player.y = 360;
  gameState.solenoids = level.solenoids.map((s) => ({ ...s }));

  updateHUD();
}

// Format seconds into MM:SS
function formatTime(seconds) {
  const clamped = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

// Update all HUD elements
function updateHUD() {
  const levelNumber = gameState.currentLevelIndex + 1;
  const roundedPressure = Math.round(gameState.pressure);

  hudLevel.textContent = `${levelNumber} / ${LEVELS.length}`;
  hudPressureText.textContent = `${roundedPressure}%`;
  pressureFill.style.width = `${Math.max(0, Math.min(100, roundedPressure))}%`;
  pressureTrack.setAttribute("aria-valuenow", String(roundedPressure));
  hudScore.textContent = String(gameState.score);
  hudTime.textContent = formatTime(gameState.remainingTime);
}

// ---------------------------------------------------------
// Canvas Drawing Functions
// ---------------------------------------------------------
function drawGeothermalBasinBackground(timeSec) {
  const w = canvas.width;
  const h = canvas.height;

  // Sky / cavern atmosphere gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, "#091318");
  skyGrad.addColorStop(0.42, "#12242c");
  skyGrad.addColorStop(1, "#182328");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle geothermal horizon glow
  const glowGrad = ctx.createRadialGradient(w * 0.5, h * 0.36, 30, w * 0.5, h * 0.36, 420);
  glowGrad.addColorStop(0, "rgba(45, 212, 191, 0.14)");
  glowGrad.addColorStop(0.6, "rgba(245, 158, 11, 0.06)");
  glowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glowGrad;
  ctx.fillRect(0, 0, w, h);

  // Distant basalt ridges
  ctx.fillStyle = "#0e1a20";
  ctx.beginPath();
  ctx.moveTo(0, 215);
  ctx.lineTo(130, 150);
  ctx.lineTo(270, 195);
  ctx.lineTo(430, 130);
  ctx.lineTo(590, 185);
  ctx.lineTo(760, 140);
  ctx.lineTo(960, 200);
  ctx.lineTo(960, 260);
  ctx.lineTo(0, 260);
  ctx.closePath();
  ctx.fill();

  // Basin floor plateau
  const floorGrad = ctx.createLinearGradient(0, 220, 0, h);
  floorGrad.addColorStop(0, "#1c2b33");
  floorGrad.addColorStop(1, "#10181d");
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, 220, w, h - 220);

  // Mineral strata lines across the basin floor
  ctx.strokeStyle = "rgba(45, 212, 191, 0.08)";
  ctx.lineWidth = 1.5;
  for (let y = 250; y < h; y += 52) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(w * 0.3, y - 10, w * 0.7, y + 12, w, y - 4);
    ctx.stroke();
  }

  // Steaming geothermal pools
  drawGeothermalPool(180, 250, 74, 22, timeSec);
  drawGeothermalPool(480, 430, 118, 30, timeSec + 1.4);
  drawGeothermalPool(790, 248, 82, 24, timeSec + 2.6);

  // Subtle level title watermark in top-left of canvas
  const currentLevel = LEVELS[gameState.currentLevelIndex];
  ctx.fillStyle = "rgba(232, 241, 242, 0.55)";
  ctx.font = "600 13px 'Segoe UI', sans-serif";
  ctx.fillText(`SECTOR 0${currentLevel.id}: ${currentLevel.name.toUpperCase()}`, 22, 30);
}

function drawGeothermalPool(cx, cy, rx, ry, phase) {
  const pulse = 0.85 + Math.sin(phase * 1.8) * 0.15;

  // Sulfur-mineral outer rim
  ctx.fillStyle = "rgba(217, 119, 6, 0.25)";
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx + 8, ry + 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Mineral pool water
  const poolGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
  poolGrad.addColorStop(0, `rgba(94, 234, 212, ${0.55 * pulse})`);
  poolGrad.addColorStop(0.65, "rgba(20, 184, 166, 0.35)");
  poolGrad.addColorStop(1, "rgba(15, 23, 42, 0.7)");
  ctx.fillStyle = poolGrad;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawSteamParticles() {
  for (const p of gameState.steamParticles) {
    ctx.fillStyle = `rgba(214, 242, 245, ${p.alpha})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawSolenoidPlaceholder(solenoid, timeSec) {
  const { x, y, label } = solenoid;
  const plungerOffset = Math.sin(timeSec * 3) * 3;

  // Base shadow
  ctx.fillStyle = "rgba(0, 0, 0, 0.38)";
  ctx.beginPath();
  ctx.ellipse(x, y + 26, 30, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Steel housing
  ctx.fillStyle = "#2b3d47";
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 2;
  ctx.fillRect(x - 22, y - 16, 44, 38);
  ctx.strokeRect(x - 22, y - 16, 44, 38);

  // Copper solenoid coil bands
  ctx.fillStyle = "#d97706";
  ctx.fillRect(x - 16, y - 8, 32, 7);
  ctx.fillRect(x - 16, y + 3, 32, 7);

  // Magnetic plunger rod
  ctx.fillStyle = "#cbd5e1";
  ctx.fillRect(x - 5, y - 30 + plungerOffset, 10, 16);

  // Indicator light
  ctx.fillStyle = gameState.isRunning ? "#2dd4bf" : "#f59e0b";
  ctx.beginPath();
  ctx.arc(x, y + 15, 4, 0, Math.PI * 2);
  ctx.fill();

  // Label
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "600 11px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(label, x, y + 44);
  ctx.textAlign = "left";
}

function drawPlayerPlaceholder(player) {
  const { x, y, radius } = player;

  // Ground shadow
  ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
  ctx.beginPath();
  ctx.ellipse(x, y + 18, radius, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Stealth suit body
  ctx.fillStyle = "#1e293b";
  ctx.strokeStyle = "#2dd4bf";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Operator visor
  ctx.fillStyle = "#2dd4bf";
  ctx.fillRect(x + 2, y - 6, 11, 6);

  // Label
  ctx.fillStyle = "#e8f1f2";
  ctx.font = "700 11px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("PLAYER", x, y - 26);
  ctx.textAlign = "left";
}

function renderScene() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawGeothermalBasinBackground(gameState.elapsedAnimationTime);
  drawSteamParticles();

  for (const solenoid of gameState.solenoids) {
    drawSolenoidPlaceholder(solenoid, gameState.elapsedAnimationTime);
  }

  drawPlayerPlaceholder(gameState.player);
}

// ---------------------------------------------------------
// Update Loop (Phase 1 Foundation)
// ---------------------------------------------------------
function update(dt) {
  gameState.elapsedAnimationTime += dt;

  // Animate ambient steam particles
  for (const p of gameState.steamParticles) {
    p.y -= p.speedY * dt;
    p.x += Math.sin(gameState.elapsedAnimationTime * 2 + p.y * 0.05) * 6 * dt;

    if (p.y < 90) {
      p.y = 250 + Math.random() * 40;
      p.x = p.baseX + (Math.random() * 24 - 12);
    }
  }

  // When started, tick the countdown timer and subtle pressure idle drift
  if (gameState.isRunning) {
    gameState.remainingTime = Math.max(0, gameState.remainingTime - dt);

    const basePressure = LEVELS[gameState.currentLevelIndex].initialPressure;
    gameState.pressure = basePressure + Math.sin(gameState.elapsedAnimationTime * 1.5) * 3;

    if (gameState.remainingTime <= 0) {
      gameState.isRunning = false;
      statusBadge.textContent = "TIME EXPIRED — PRESS RESTART";
    }

    updateHUD();
  }
}

function gameLoop(timestamp) {
  if (!gameState.lastTimestamp) {
    gameState.lastTimestamp = timestamp;
  }

  const dt = Math.min(0.05, (timestamp - gameState.lastTimestamp) / 1000);
  gameState.lastTimestamp = timestamp;

  update(dt);
  renderScene();

  requestAnimationFrame(gameLoop);
}

// ---------------------------------------------------------
// Button Event Handlers
// ---------------------------------------------------------
startBtn.addEventListener("click", () => {
  if (gameState.remainingTime <= 0) {
    loadLevel(gameState.currentLevelIndex);
  }
  gameState.isRunning = true;
  statusBadge.textContent = "ACTIVE — PHASE 1 FOUNDATION";
  updateHUD();
});

restartBtn.addEventListener("click", () => {
  gameState.isRunning = false;
  gameState.score = 0;
  loadLevel(0);
  statusBadge.textContent = "READY — PRESS START GAME";
});

// ---------------------------------------------------------
// Initialize Phase 1 Setup
// ---------------------------------------------------------
initSteamParticles();
loadLevel(0);
renderScene();
requestAnimationFrame(gameLoop);
