// =========================================================
// GEYSER SOLENOID - Phase 2: Geothermal Environment Design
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
// Five-Level Project Structure (Prepared for Phase 3+)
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
// Environment Layout Data (Static Basin Features)
// ---------------------------------------------------------
const MOUNTAIN_LAYERS = [
  {
    color: "#0b151b",
    rimColor: "rgba(245, 158, 11, 0.14)",
    points: [
      [0, 195], [85, 120], [175, 162], [290, 92], [415, 158],
      [530, 84], [655, 148], [775, 102], [885, 154], [960, 124]
    ]
  },
  {
    color: "#111f27",
    rimColor: "rgba(45, 212, 191, 0.15)",
    points: [
      [0, 214], [115, 154], [225, 192], [350, 134], [470, 186],
      [605, 140], [720, 188], [840, 145], [960, 196]
    ]
  }
];

const GEOTHERMAL_POOLS = [
  { cx: 185, cy: 256, rx: 76, ry: 22, phase: 0.0 },
  { cx: 485, cy: 438, rx: 122, ry: 30, phase: 1.5 },
  { cx: 795, cy: 254, rx: 84, ry: 23, phase: 2.7 }
];

const THERMAL_CRACKS = [
  { phase: 0.2, points: [[60, 440], [125, 420], [170, 442], [235, 426], [278, 452]] },
  { phase: 1.4, points: [[290, 238], [342, 256], [390, 246], [435, 268]] },
  { phase: 2.1, points: [[525, 345], [575, 362], [618, 350], [665, 378], [712, 366]] },
  { phase: 3.0, points: [[745, 445], [805, 422], [858, 438], [912, 412]] },
  { phase: 0.9, points: [[110, 310], [154, 326], [192, 314]] }
];

const STEAM_VENTS = [
  { x: 118, y: 245, scale: 0.9 },
  { x: 472, y: 226, scale: 1.05 },
  { x: 848, y: 240, scale: 0.95 },
  { x: 285, y: 472, scale: 0.85 },
  { x: 678, y: 468, scale: 0.9 }
];

const BASIN_ROCKS = [
  { x: 64, y: 236, w: 42, h: 20 },
  { x: 258, y: 224, w: 34, h: 16 },
  { x: 552, y: 228, w: 46, h: 18 },
  { x: 896, y: 234, w: 44, h: 20 },
  { x: 82, y: 486, w: 54, h: 22 },
  { x: 405, y: 492, w: 48, h: 18 },
  { x: 855, y: 488, w: 52, h: 22 }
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

function spawnSteamParticle(vent, randomizeHeight = false) {
  return {
    vent,
    x: vent.x + (Math.random() * 14 - 7),
    y: vent.y - (randomizeHeight ? Math.random() * 110 : 6),
    radius: (5 + Math.random() * 6) * vent.scale,
    speedY: 16 + Math.random() * 16,
    driftPhase: Math.random() * Math.PI * 2,
    alpha: randomizeHeight ? 0.04 + Math.random() * 0.14 : 0.22
  };
}

// Initialize ambient steam particles across all steam vents
function initSteamParticles() {
  gameState.steamParticles = [];
  for (const vent of STEAM_VENTS) {
    for (let i = 0; i < 7; i++) {
      gameState.steamParticles.push(spawnSteamParticle(vent, true));
    }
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
function drawSkyAndMountains(timeSec) {
  const w = canvas.width;
  const h = canvas.height;

  // Atmospheric cavern/caldera sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 230);
  skyGrad.addColorStop(0, "#071015");
  skyGrad.addColorStop(0.55, "#0f2028");
  skyGrad.addColorStop(1, "#1e2729");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, 230);

  // Warm geothermal horizon glow + cool upper mist
  const warmGlow = ctx.createRadialGradient(w * 0.5, 205, 25, w * 0.5, 205, 460);
  warmGlow.addColorStop(0, `rgba(245, 158, 11, ${0.18 + Math.sin(timeSec * 0.9) * 0.03})`);
  warmGlow.addColorStop(0.45, "rgba(45, 212, 191, 0.10)");
  warmGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = warmGlow;
  ctx.fillRect(0, 0, w, 240);

  // Distant mountain ranges
  for (const layer of MOUNTAIN_LAYERS) {
    ctx.fillStyle = layer.color;
    ctx.beginPath();
    ctx.moveTo(layer.points[0][0], layer.points[0][1]);
    for (let i = 1; i < layer.points.length; i++) {
      ctx.lineTo(layer.points[i][0], layer.points[i][1]);
    }
    ctx.lineTo(w, 235);
    ctx.lineTo(0, 235);
    ctx.closePath();
    ctx.fill();

    // Subtle ridge rim lighting
    ctx.strokeStyle = layer.rimColor;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(layer.points[0][0], layer.points[0][1]);
    for (let i = 1; i < layer.points.length; i++) {
      ctx.lineTo(layer.points[i][0], layer.points[i][1]);
    }
    ctx.stroke();
  }
}

function drawRockyBasinGround() {
  const w = canvas.width;
  const h = canvas.height;

  // Main rocky basalt floor
  const floorGrad = ctx.createLinearGradient(0, 215, 0, h);
  floorGrad.addColorStop(0, "#1c2930");
  floorGrad.addColorStop(0.45, "#172228");
  floorGrad.addColorStop(1, "#0f171c");
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, 215, w, h - 215);

  // Mineral terrace contours
  ctx.strokeStyle = "rgba(45, 212, 191, 0.07)";
  ctx.lineWidth = 1.5;
  for (let y = 246; y < h; y += 54) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(w * 0.28, y - 12, w * 0.72, y + 14, w, y - 4);
    ctx.stroke();
  }

  // Scattered basalt rocks and boulders
  for (const rock of BASIN_ROCKS) {
    // Rock shadow
    ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
    ctx.beginPath();
    ctx.ellipse(rock.x + 2, rock.y + rock.h * 0.45, rock.w * 0.55, rock.h * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rock body
    ctx.fillStyle = "#26363f";
    ctx.beginPath();
    ctx.moveTo(rock.x - rock.w * 0.5, rock.y + rock.h * 0.35);
    ctx.lineTo(rock.x - rock.w * 0.32, rock.y - rock.h * 0.45);
    ctx.lineTo(rock.x + rock.w * 0.12, rock.y - rock.h * 0.55);
    ctx.lineTo(rock.x + rock.w * 0.5, rock.y + rock.h * 0.3);
    ctx.closePath();
    ctx.fill();

    // Top-left rock highlight
    ctx.strokeStyle = "rgba(148, 163, 184, 0.24)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(rock.x - rock.w * 0.46, rock.y + rock.h * 0.25);
    ctx.lineTo(rock.x - rock.w * 0.32, rock.y - rock.h * 0.45);
    ctx.lineTo(rock.x + rock.w * 0.12, rock.y - rock.h * 0.55);
    ctx.stroke();
  }
}

function drawThermalCracks(timeSec) {
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (const crack of THERMAL_CRACKS) {
    const pulse = 0.65 + 0.35 * Math.sin(timeSec * 2.2 + crack.phase);

    const tracePath = () => {
      ctx.beginPath();
      ctx.moveTo(crack.points[0][0], crack.points[0][1]);
      for (let i = 1; i < crack.points.length; i++) {
        ctx.lineTo(crack.points[i][0], crack.points[i][1]);
      }
    };

    // Outer orange thermal bloom
    ctx.strokeStyle = `rgba(234, 88, 12, ${0.28 * pulse})`;
    ctx.lineWidth = 8;
    tracePath();
    ctx.stroke();

    // Mid amber glow
    ctx.strokeStyle = `rgba(245, 158, 11, ${0.65 * pulse})`;
    ctx.lineWidth = 3.2;
    tracePath();
    ctx.stroke();

    // Inner bright yellow magma core
    ctx.strokeStyle = `rgba(253, 224, 71, ${0.88 * pulse})`;
    ctx.lineWidth = 1.3;
    tracePath();
    ctx.stroke();
  }
}

function drawGeothermalPool(pool, timeSec) {
  const { cx, cy, rx, ry, phase } = pool;
  const pulse = 0.84 + Math.sin(timeSec * 1.7 + phase) * 0.16;

  // Sulfur-mineral outer crust
  ctx.fillStyle = "rgba(217, 119, 6, 0.28)";
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx + 9, ry + 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Mineral pool water
  const poolGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
  poolGrad.addColorStop(0, `rgba(94, 234, 212, ${0.62 * pulse})`);
  poolGrad.addColorStop(0.65, "rgba(20, 184, 166, 0.38)");
  poolGrad.addColorStop(1, "rgba(15, 23, 42, 0.78)");
  ctx.fillStyle = poolGrad;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  // Gentle expanding surface ripple
  const rippleProgress = ((timeSec * 0.45 + phase) % 1);
  ctx.strokeStyle = `rgba(153, 246, 228, ${(1 - rippleProgress) * 0.35})`;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(
    cx,
    cy,
    rx * (0.25 + rippleProgress * 0.65),
    ry * (0.25 + rippleProgress * 0.65),
    0,
    0,
    Math.PI * 2
  );
  ctx.stroke();
}

function drawSteamVents(timeSec) {
  for (const vent of STEAM_VENTS) {
    const s = vent.scale;

    // Vent base mound
    ctx.fillStyle = "#24333b";
    ctx.beginPath();
    ctx.ellipse(vent.x, vent.y + 4 * s, 20 * s, 8 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Vent chimney rim
    ctx.fillStyle = "#334752";
    ctx.beginPath();
    ctx.ellipse(vent.x, vent.y, 13 * s, 5 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Inner geothermal glow inside vent opening
    const ventGlow = 0.55 + 0.35 * Math.sin(timeSec * 3 + vent.x);
    ctx.fillStyle = `rgba(251, 146, 60, ${ventGlow * 0.55})`;
    ctx.beginPath();
    ctx.ellipse(vent.x, vent.y, 7 * s, 2.8 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawSteamParticles() {
  for (const p of gameState.steamParticles) {
    ctx.fillStyle = `rgba(214, 242, 245, ${p.alpha})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawSolenoidMachine(solenoid, timeSec) {
  const { x, y, label } = solenoid;
  const plungerOffset = Math.sin(timeSec * 3) * 3;

  // Ground mounting pad
  ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
  ctx.beginPath();
  ctx.ellipse(x, y + 29, 34, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#1e2c33";
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 1.5;
  ctx.fillRect(x - 28, y + 18, 56, 10);
  ctx.strokeRect(x - 28, y + 18, 56, 10);

  // Geothermal conduit pipe into the basin floor
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + 22, y + 10);
  ctx.lineTo(x + 34, y + 10);
  ctx.lineTo(x + 34, y + 26);
  ctx.stroke();

  // Industrial steel housing
  ctx.fillStyle = "#2b3d47";
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 2;
  ctx.fillRect(x - 22, y - 16, 44, 36);
  ctx.strokeRect(x - 22, y - 16, 44, 36);

  // Copper solenoid coil windings
  ctx.fillStyle = "#d97706";
  ctx.fillRect(x - 16, y - 9, 32, 6);
  ctx.fillRect(x - 16, y + 1, 32, 6);
  ctx.fillStyle = "rgba(253, 224, 71, 0.25)";
  ctx.fillRect(x - 16, y - 9, 32, 2);
  ctx.fillRect(x - 16, y + 1, 32, 2);

  // Magnetic plunger rod & collar
  ctx.fillStyle = "#cbd5e1";
  ctx.fillRect(x - 5, y - 32 + plungerOffset, 10, 18);
  ctx.fillStyle = "#94a3b8";
  ctx.fillRect(x - 8, y - 20, 16, 4);

  // Mini analog gauge dial on housing
  ctx.fillStyle = "#0f172a";
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(x - 10, y + 14, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Active status beacon
  const beaconColor = gameState.isRunning ? "#2dd4bf" : "#f59e0b";
  ctx.fillStyle = beaconColor;
  ctx.beginPath();
  ctx.arc(x + 10, y + 14, 3.8, 0, Math.PI * 2);
  ctx.fill();

  // Label
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "700 11px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(label, x, y + 44);
  ctx.textAlign = "left";
}

function drawPlayerCharacter(player, timeSec) {
  const { x, y, radius } = player;
  const ringPulse = 0.55 + Math.sin(timeSec * 3.2) * 0.25;

  // Visible position ring on the ground
  ctx.strokeStyle = `rgba(45, 212, 191, ${ringPulse})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(x, y + 16, radius + 7, 9, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Ground shadow
  ctx.fillStyle = "rgba(0, 0, 0, 0.48)";
  ctx.beginPath();
  ctx.ellipse(x, y + 16, radius, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Back-mounted pressure stabilizer pack
  ctx.fillStyle = "#334155";
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 1.5;
  ctx.fillRect(x - radius - 4, y - 8, 8, 16);
  ctx.strokeRect(x - radius - 4, y - 8, 8, 16);

  // Stealth operator suit body
  ctx.fillStyle = "#1e293b";
  ctx.strokeStyle = "#2dd4bf";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Operator visor
  ctx.fillStyle = "#2dd4bf";
  ctx.fillRect(x + 2, y - 6, 12, 6);

  // Label
  ctx.fillStyle = "#e8f1f2";
  ctx.font = "700 11px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("PLAYER", x, y - 26);
  ctx.textAlign = "left";
}

function drawAtmosphericOverlay() {
  const w = canvas.width;
  const h = canvas.height;

  // Subtle edge vignette for depth
  const vignette = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.28, w * 0.5, h * 0.5, w * 0.68);
  vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
  vignette.addColorStop(1, "rgba(4, 9, 12, 0.45)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);

  // Sector watermark
  const currentLevel = LEVELS[gameState.currentLevelIndex];
  ctx.fillStyle = "rgba(232, 241, 242, 0.65)";
  ctx.font = "700 13px 'Segoe UI', sans-serif";
  ctx.fillText(`SECTOR 0${currentLevel.id}: ${currentLevel.name.toUpperCase()}`, 22, 30);
}

function renderScene() {
  const t = gameState.elapsedAnimationTime;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawSkyAndMountains(t);
  drawRockyBasinGround();
  drawThermalCracks(t);

  for (const pool of GEOTHERMAL_POOLS) {
    drawGeothermalPool(pool, t);
  }

  drawSteamVents(t);
  drawSteamParticles();

  for (const solenoid of gameState.solenoids) {
    drawSolenoidMachine(solenoid, t);
  }

  drawPlayerCharacter(gameState.player, t);
  drawAtmosphericOverlay();
}

// ---------------------------------------------------------
// Update Loop (Phase 2 Environment & Phase 1 Controls)
// ---------------------------------------------------------
function update(dt) {
  gameState.elapsedAnimationTime += dt;

  // Animate rising, drifting, expanding steam from vents
  for (let i = 0; i < gameState.steamParticles.length; i++) {
    const p = gameState.steamParticles[i];
    p.y -= p.speedY * dt;
    p.x += Math.sin(gameState.elapsedAnimationTime * 2 + p.driftPhase) * 9 * dt;
    p.radius += 2.2 * dt;
    p.alpha -= 0.045 * dt;

    if (p.alpha <= 0.01 || p.y < 60) {
      gameState.steamParticles[i] = spawnSteamParticle(p.vent, false);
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
  statusBadge.textContent = "ACTIVE — GEOTHERMAL BASIN ONLINE";
  updateHUD();
});

restartBtn.addEventListener("click", () => {
  gameState.isRunning = false;
  gameState.score = 0;
  loadLevel(0);
  statusBadge.textContent = "READY — PRESS START GAME";
});

// ---------------------------------------------------------
// Initialize Game
// ---------------------------------------------------------
initSteamParticles();
loadLevel(0);
renderScene();
requestAnimationFrame(gameLoop);
