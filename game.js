// =========================================================
// GEYSER SOLENOID - Phase 3: Solenoid Control Mechanics
// Single-screen 2D Stealth Game (HTML5 Canvas)
// =========================================================

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// HUD & Control Elements
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const muteBtn = document.getElementById("muteBtn");
const openLevelSelectBtn = document.getElementById("openLevelSelectBtn");
const hudLevel = document.getElementById("hudLevel");
const pressureGaugeCard = document.getElementById("pressureGaugeCard");
const hudPressureState = document.getElementById("hudPressureState");
const hudPressureText = document.getElementById("hudPressureText");
const pressureFill = document.getElementById("pressureFill");
const pressureTrack = document.querySelector(".pressure-track");
const hudScore = document.getElementById("hudScore");
const hudTime = document.getElementById("hudTime");
const emergencyHud = document.getElementById("emergencyHud");
const emergencyEruptionStatus = document.getElementById("emergencyEruptionStatus");
const emergencyCountdown = document.getElementById("emergencyCountdown");
const emergencyPlayerSafety = document.getElementById("emergencyPlayerSafety");
const eruptionControlPanel = document.getElementById("eruptionControlPanel");
const controlLed = document.getElementById("controlLed");
const controlStageText = document.getElementById("controlStageText");
const controlStabText = document.getElementById("controlStabText");
const controlStabFill = document.getElementById("controlStabFill");
const controlNodePills = document.getElementById("controlNodePills");
const bossHud = document.getElementById("bossHud");
const bossStageBadge = document.getElementById("bossStageBadge");
const bossHpText = document.getElementById("bossHpText");
const bossHpFill = document.getElementById("bossHpFill");
const canvasStage = document.getElementById("canvasStage");
const pressureWarningBanner = document.getElementById("pressureWarningBanner");
const statusBadge = document.getElementById("statusBadge");
const lockProgressBadge = document.getElementById("lockProgressBadge");
const selectLevel1Btn = document.getElementById("selectLevel1Btn");
const selectLevel2Btn = document.getElementById("selectLevel2Btn");
const selectLevel3Btn = document.getElementById("selectLevel3Btn");
const selectLevel4Btn = document.getElementById("selectLevel4Btn");
const selectLevel5Btn = document.getElementById("selectLevel5Btn");
const levelIntroOverlay = document.getElementById("levelIntroOverlay");
const introKicker = document.getElementById("introKicker");
const introTitle = document.getElementById("introTitle");
const introText = document.getElementById("introText");
const introHint = document.getElementById("introHint");
const beginLevelBtn = document.getElementById("beginLevelBtn");
const levelCompleteOverlay = document.getElementById("levelCompleteOverlay");
const completeTitle = document.getElementById("completeTitle");
const levelCompleteStats = document.getElementById("levelCompleteStats");
const victoryAchievements = document.getElementById("victoryAchievements");
const nextLevelBtn = document.getElementById("nextLevelBtn");
const restartLevelBtn = document.getElementById("restartLevelBtn");
const levelSelectBtn = document.getElementById("levelSelectBtn");
const levelSelectOverlay = document.getElementById("levelSelectOverlay");
const levelSelectGrid = document.getElementById("levelSelectGrid");
const unlockAllBtn = document.getElementById("unlockAllBtn");
const closeLevelSelectBtn = document.getElementById("closeLevelSelectBtn");
const levelFailOverlay = document.getElementById("levelFailOverlay");
const failTitle = document.getElementById("failTitle");
const failReason = document.getElementById("failReason");
const retryLevelBtn = document.getElementById("retryLevelBtn");

// ---------------------------------------------------------
// Five-Level Project Structure (Prepared for Phase 4+)
// ---------------------------------------------------------
const LEVELS = [
  {
    id: 1,
    name: "Calm Basin",
    timeLimit: 90,
    initialPressure: 32,
    redline: 80,
    solenoids: [
      { id: "S1", x: 260, y: 330, label: "LOCK 1", pinCount: 2, sequence: [0.50, 0.32] },
      { id: "S2", x: 480, y: 270, label: "LOCK 2", pinCount: 3, sequence: [0.50, 0.68, 0.34] },
      { id: "S3", x: 700, y: 330, label: "LOCK 3", pinCount: 3, sequence: [0.34, 0.66, 0.50] }
    ]
  },
  {
    id: 2,
    name: "Steam Corridor",
    timeLimit: 95,
    initialPressure: 34,
    redline: 80,
    requireNodeSequence: true,
    solenoids: [
      { id: "N1", x: 185, y: 295, label: "NODE 1", order: 1, pinCount: 2, sequence: [0.50, 0.34] },
      { id: "N2", x: 375, y: 385, label: "NODE 2", order: 2, pinCount: 2, sequence: [0.38, 0.64] },
      { id: "N3", x: 585, y: 295, label: "NODE 3", order: 3, pinCount: 2, sequence: [0.65, 0.42] },
      { id: "N4", x: 775, y: 385, label: "NODE 4", order: 4, pinCount: 3, sequence: [0.32, 0.68, 0.50] }
    ],
    hazardVents: [
      { x: 280, y: 340, hazardRadius: 38, idleDuration: 2.2, warningDuration: 1.8, eruptDuration: 2.0, offset: 0.0 },
      { x: 480, y: 340, hazardRadius: 38, idleDuration: 2.6, warningDuration: 1.8, eruptDuration: 2.2, offset: 1.9 },
      { x: 680, y: 340, hazardRadius: 38, idleDuration: 2.0, warningDuration: 1.8, eruptDuration: 2.1, offset: 3.5 }
    ]
  },
  {
    id: 3,
    name: "Pressure Zone",
    timeLimit: 100,
    initialPressure: 36,
    redline: 80,
    requireNodeSequence: true,
    isNetworkLevel: true,
    hasEruptionControl: true,
    solenoids: [
      { id: "N1", x: 180, y: 325, label: "NODE 1", chamberId: "A", order: 1, pinCount: 2, sequence: [0.50, 0.34] },
      { id: "N2", x: 415, y: 295, label: "NODE 2", chamberId: "B", order: 2, pinCount: 2, sequence: [0.36, 0.66] },
      { id: "N3", x: 555, y: 380, label: "NODE 3", chamberId: "B", order: 3, pinCount: 3, sequence: [0.50, 0.30, 0.70] },
      { id: "N4", x: 780, y: 325, label: "NODE 4", chamberId: "C", order: 4, pinCount: 3, sequence: [0.68, 0.35, 0.50] }
    ],
    networkAuxLinks: [
      { from: 0, to: 2 },
      { from: 1, to: 3 }
    ],
    pressureChambers: [
      { id: "A", label: "CHAMBER A", x: 60, y: 245, w: 250, h: 195, basePressure: 36, surgeSpeed: 0.75, phase: 0.0 },
      { id: "B", label: "CHAMBER B", x: 340, y: 245, w: 280, h: 195, basePressure: 44, surgeSpeed: 0.90, phase: 2.1 },
      { id: "C", label: "CHAMBER C", x: 650, y: 245, w: 250, h: 195, basePressure: 40, surgeSpeed: 0.82, phase: 4.2 }
    ],
    hazardVents: [
      { x: 325, y: 345, hazardRadius: 34, idleDuration: 2.5, warningDuration: 1.8, eruptDuration: 1.8, offset: 0.5 },
      { x: 635, y: 345, hazardRadius: 34, idleDuration: 2.5, warningDuration: 1.8, eruptDuration: 1.8, offset: 2.8 }
    ]
  },
  {
    id: 4,
    name: "Eruption Run",
    timeLimit: 105,
    initialPressure: 36,
    redline: 80,
    requireNodeSequence: true,
    isNetworkLevel: true,
    hasEruptionControl: true,
    solenoids: [
      { id: "N1", x: 150, y: 340, label: "NODE 1", chamberId: "A", order: 1, pinCount: 2, sequence: [0.50, 0.34] },
      { id: "N2", x: 385, y: 295, label: "NODE 2", chamberId: "A", order: 2, pinCount: 3, sequence: [0.36, 0.66, 0.50] },
      { id: "N3", x: 575, y: 385, label: "NODE 3", chamberId: "B", order: 3, pinCount: 3, sequence: [0.65, 0.35, 0.50] },
      { id: "N4", x: 815, y: 340, label: "NODE 4", chamberId: "B", order: 4, pinCount: 3, sequence: [0.32, 0.68, 0.50] }
    ],
    networkAuxLinks: [
      { from: 0, to: 2 },
      { from: 1, to: 3 }
    ],
    pressureChambers: [
      { id: "A", label: "CHAMBER A", x: 55, y: 245, w: 405, h: 195, basePressure: 38, surgeSpeed: 0.85, phase: 0.4 },
      { id: "B", label: "CHAMBER B", x: 500, y: 245, w: 405, h: 195, basePressure: 42, surgeSpeed: 0.92, phase: 2.5 }
    ],
    eruptionZones: [
      { label: "FISSURE 1", x: 225, y: 278, w: 92, h: 140, safeDuration: 3.0, warningDuration: 2.0, eruptDuration: 2.2, offset: 0.0 },
      { label: "FISSURE 2", x: 445, y: 278, w: 80, h: 140, safeDuration: 3.2, warningDuration: 2.0, eruptDuration: 2.2, offset: 2.2 },
      { label: "FISSURE 3", x: 645, y: 278, w: 92, h: 140, safeDuration: 2.8, warningDuration: 2.0, eruptDuration: 2.2, offset: 4.1 }
    ],
    safeZones: [
      { label: "SAFE ZONE 1", x: 92, y: 278, w: 118, h: 140 },
      { label: "SAFE ZONE 2", x: 328, y: 268, w: 108, h: 148 },
      { label: "SAFE ZONE 3", x: 528, y: 268, w: 108, h: 152 },
      { label: "SAFE ZONE 4", x: 748, y: 278, w: 124, h: 140 }
    ],
    hazardVents: [
      { x: 365, y: 400, hazardRadius: 32, idleDuration: 2.4, warningDuration: 1.8, eruptDuration: 1.8, offset: 0.6 },
      { x: 605, y: 275, hazardRadius: 32, idleDuration: 2.4, warningDuration: 1.8, eruptDuration: 1.8, offset: 3.0 }
    ]
  },
  {
    id: 5,
    name: "Geothermal Core",
    timeLimit: 115,
    initialPressure: 38,
    redline: 80,
    requireNodeSequence: true,
    isNetworkLevel: true,
    hasEruptionControl: true,
    isCoreLevel: true,
    hasBoss: true,
    coreCenter: { x: 480, y: 358 },
    bossStageConfigs: [
      {
        stage: 1,
        name: "SHIELD CALIBRATION",
        rhythmSpeed: 1.85,
        hpFloor: 67,
        nodeOrder: [0, 1, 2, 3],
        sequences: [[0.50, 0.34], [0.38, 0.64], [0.65, 0.35], [0.34, 0.66]]
      },
      {
        stage: 2,
        name: "THERMAL OVERDRIVE",
        rhythmSpeed: 2.25,
        hpFloor: 34,
        nodeOrder: [1, 3, 0, 2],
        sequences: [[0.42, 0.66], [0.32, 0.68], [0.55, 0.30], [0.68, 0.38]]
      },
      {
        stage: 3,
        name: "CORE MELTDOWN",
        rhythmSpeed: 2.65,
        hpFloor: 1,
        nodeOrder: [3, 2, 1, 0],
        sequences: [[0.30, 0.70, 0.50], [0.66, 0.34, 0.50], [0.35, 0.65], [0.50, 0.32]]
      }
    ],
    lavaPools: [
      { cx: 255, cy: 468, rx: 88, ry: 20, phase: 0.4 },
      { cx: 705, cy: 468, rx: 88, ry: 20, phase: 2.1 }
    ],
    solenoids: [
      { id: "N1", x: 155, y: 340, label: "NODE 1", chamberId: "A", order: 1, pinCount: 2, sequence: [0.50, 0.34] },
      { id: "N2", x: 350, y: 275, label: "NODE 2", chamberId: "B", order: 2, pinCount: 3, sequence: [0.36, 0.66, 0.50] },
      { id: "N3", x: 610, y: 275, label: "NODE 3", chamberId: "B", order: 3, pinCount: 3, sequence: [0.65, 0.35, 0.50] },
      { id: "N4", x: 805, y: 340, label: "NODE 4", chamberId: "C", order: 4, pinCount: 3, sequence: [0.32, 0.68, 0.50] }
    ],
    networkAuxLinks: [
      { from: 0, to: 2 },
      { from: 1, to: 3 }
    ],
    pressureChambers: [
      { id: "A", label: "CHAMBER A", x: 55, y: 245, w: 225, h: 195, basePressure: 38, surgeSpeed: 0.88, phase: 0.2 },
      { id: "B", label: "CHAMBER B", x: 300, y: 245, w: 360, h: 195, basePressure: 44, surgeSpeed: 0.96, phase: 1.9 },
      { id: "C", label: "CHAMBER C", x: 680, y: 245, w: 225, h: 195, basePressure: 40, surgeSpeed: 0.90, phase: 3.8 }
    ],
    safeZones: [
      { label: "SAFE ZONE 1", x: 95, y: 280, w: 120, h: 140 },
      { label: "SAFE ZONE 2", x: 300, y: 255, w: 110, h: 115 },
      { label: "SAFE ZONE 3", x: 550, y: 255, w: 110, h: 115 },
      { label: "SAFE ZONE 4", x: 745, y: 280, w: 120, h: 140 }
    ],
    eruptionZones: [
      { label: "FISSURE 1", x: 225, y: 280, w: 68, h: 140, safeDuration: 2.8, warningDuration: 2.0, eruptDuration: 2.2, offset: 0.0 },
      { label: "FISSURE 2", x: 667, y: 280, w: 68, h: 140, safeDuration: 2.8, warningDuration: 2.0, eruptDuration: 2.2, offset: 2.5 }
    ],
    hazardVents: [
      { x: 380, y: 405, hazardRadius: 32, idleDuration: 2.4, warningDuration: 1.8, eruptDuration: 1.9, offset: 0.8 },
      { x: 580, y: 405, hazardRadius: 32, idleDuration: 2.4, warningDuration: 1.8, eruptDuration: 1.9, offset: 3.1 }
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
// Lightweight Web Audio Sound Engine (Zero Dependencies)
// ---------------------------------------------------------
const SoundEngine = {
  ctx: null,
  muted: false,

  ensureContext() {
    if (this.muted) return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  },

  playTone(freq, duration, type = "sine", gainVal = 0.08, delay = 0) {
    const audioCtx = this.ensureContext();
    if (!audioCtx) return;
    try {
      const now = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch {
      // Ignore audio errors so gameplay is never blocked
    }
  },

  playPerfect() {
    this.playTone(587.33, 0.11, "triangle", 0.09, 0);
    this.playTone(880.0, 0.16, "triangle", 0.09, 0.07);
  },

  playGood() {
    this.playTone(440.0, 0.13, "sine", 0.08, 0);
  },

  playMiss() {
    this.playTone(145.0, 0.18, "sawtooth", 0.06, 0);
  },

  playStageClear() {
    this.playTone(523.25, 0.12, "triangle", 0.09, 0);
    this.playTone(659.25, 0.12, "triangle", 0.09, 0.09);
    this.playTone(783.99, 0.2, "triangle", 0.09, 0.18);
  },

  playVictory() {
    this.playTone(523.25, 0.14, "triangle", 0.1, 0);
    this.playTone(659.25, 0.14, "triangle", 0.1, 0.11);
    this.playTone(783.99, 0.14, "triangle", 0.1, 0.22);
    this.playTone(1046.5, 0.35, "triangle", 0.11, 0.33);
  }
};

// ---------------------------------------------------------
// Core Game State
// ---------------------------------------------------------
const MAX_PRESSURE = 100;
const MIN_PRESSURE = 0;
const PRESSURE_WARNING_THRESHOLD = 55;
const PRESSURE_CRITICAL_THRESHOLD = 80;
const PRESSURE_VENT_FLOOR = 15;

const gameState = {
  isRunning: false,
  levelCompleted: false,
  levelFailed: false,
  currentLevelIndex: 0,
  unlockedLevelIndex: 0,
  completedLevels: new Set(),
  activeSolenoidIndex: 0,
  score: 0,
  pressure: LEVELS[0].initialPressure,
  displayPressure: LEVELS[0].initialPressure,
  pulseCooldownTimer: 0,
  hazardCooldownTimer: 0,
  playerHazardFlash: 0,
  stabilization: 0,
  eruptionStage: 1,
  lastAnnouncedStage: 1,
  bossHealth: 100,
  bossStage: 1,
  bossStageOrderPos: 0,
  bossHitFlash: 0,
  bossTransitionTimer: 0,
  bossTransitionText: "",
  coreSurgeTimer: 14.0,
  coreSurgeFlash: 0,
  victorySequenceTimer: 0,
  arenaEmbers: [],
  remainingTime: LEVELS[0].timeLimit,
  lastTimestamp: 0,
  elapsedAnimationTime: 0,
  rhythmPhase: 0,
  rhythmSpeed: 1.85,
  missFlashTimer: 0,
  player: {
    x: 120,
    y: 350,
    radius: 18,
    speed: 175
  },
  keysPressed: {},
  solenoids: [],
  pressureChambers: [],
  eruptionZones: [],
  safeZones: [],
  hazardVents: [],
  steamParticles: [],
  pulseRings: [],
  pinEffects: [],
  feedback: {
    text: "",
    color: "#2dd4bf",
    timer: 0
  }
};

function clampPressure(value) {
  return Math.max(MIN_PRESSURE, Math.min(MAX_PRESSURE, value));
}

function getPressureState(pressure) {
  if (pressure >= PRESSURE_CRITICAL_THRESHOLD) {
    return "critical";
  }
  if (pressure >= PRESSURE_WARNING_THRESHOLD) {
    return "warning";
  }
  return "safe";
}

function createPinLocks(count) {
  const pins = [];
  for (let i = 0; i < count; i++) {
    pins.push({
      locked: false,
      lockFlash: 0
    });
  }
  return pins;
}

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
  gameState.levelCompleted = false;
  gameState.levelFailed = false;
  gameState.activeSolenoidIndex = 0;
  gameState.pressure = clampPressure(level.initialPressure);
  gameState.displayPressure = gameState.pressure;
  gameState.pulseCooldownTimer = 0;
  gameState.hazardCooldownTimer = 0;
  gameState.playerHazardFlash = 0;
  gameState.stabilization = 0;
  gameState.eruptionStage = 1;
  gameState.lastAnnouncedStage = 1;
  gameState.bossHealth = 100;
  gameState.bossStage = 1;
  gameState.bossStageOrderPos = 0;
  gameState.bossHitFlash = 0;
  gameState.bossTransitionTimer = 0;
  gameState.bossTransitionText = "";
  gameState.coreSurgeTimer = 14.0;
  gameState.coreSurgeFlash = 0;
  gameState.victorySequenceTimer = 0;
  gameState.remainingTime = level.timeLimit;
  gameState.rhythmPhase = 0;
  gameState.rhythmSpeed = 1.85;
  gameState.missFlashTimer = 0;
  gameState.player.x = 120;
  gameState.player.y = 350;
  gameState.pulseRings = [];
  gameState.pinEffects = [];
  gameState.feedback = { text: "", color: "#2dd4bf", timer: 0 };

  gameState.solenoids = level.solenoids.map((s) => ({
    ...s,
    sequence: s.sequence ? [...s.sequence] : Array(s.pinCount || 3).fill(0.5),
    plungerAnim: 0,
    coilFlash: 0,
    wrongFlash: 0,
    pins: createPinLocks(s.pinCount || 3)
  }));

  gameState.hazardVents = (level.hazardVents || []).map((v) => ({
    ...v,
    state: "idle",
    timeUntilRelease: v.idleDuration + v.warningDuration,
    timeUntilClear: 0
  }));

  gameState.pressureChambers = (level.pressureChambers || []).map((c) => ({
    ...c,
    currentPressure: c.basePressure,
    stabilizeTimer: 0,
    flashTimer: 0
  }));

  gameState.eruptionZones = (level.eruptionZones || []).map((z) => ({
    ...z,
    state: "safe",
    timeUntilErupt: z.safeDuration + z.warningDuration,
    timeUntilSafe: 0
  }));

  gameState.safeZones = (level.safeZones || []).map((sz) => ({ ...sz }));

  if (level.hasBoss) {
    initArenaEmbers();
    setupBossStage(1, false);
  } else {
    gameState.arenaEmbers = [];
  }

  updateLevelSwitcherUI();
  updateIntroOverlayContent();
  updateHUD();
}

function updateLevelSwitcherUI() {
  selectLevel1Btn.classList.toggle("active", gameState.currentLevelIndex === 0);
  selectLevel2Btn.classList.toggle("active", gameState.currentLevelIndex === 1);
  selectLevel3Btn.classList.toggle("active", gameState.currentLevelIndex === 2);
  selectLevel4Btn.classList.toggle("active", gameState.currentLevelIndex === 3);
  selectLevel5Btn.classList.toggle("active", gameState.currentLevelIndex === 4);
}

function updateIntroOverlayContent() {
  const level = LEVELS[gameState.currentLevelIndex];
  introKicker.textContent = `LEVEL ${level.id} INTRODUCTION`;
  introTitle.textContent = level.name.toUpperCase();

  if (level.id === 5) {
    introKicker.textContent = "FINAL BOSS \u2022 LEVEL 5";
    introTitle.textContent = "GEOTHERMAL CORE GUARDIAN";
    introText.innerHTML =
      "Defeat the <strong>Geothermal Core Guardian</strong> across <strong>3 challenge stages</strong>! " +
      "Activate <strong>NODE 1 &rarr; 4</strong> in sequence and stabilize the core to <strong>100%</strong>.";
    introHint.textContent = "Each stage increases rhythm speed \u2022 Move with WASD / Arrows, pulse from Safe Zones.";
    beginLevelBtn.textContent = "Challenge Guardian";
  } else if (level.id === 4) {
    introText.innerHTML =
      "Cross the active <strong>Eruption Run</strong> and activate <strong>NODE 1 &rarr; 4</strong> in sequence. " +
      "Watch <strong>fissure eruption countdowns</strong>, plan movement between safe areas, and manage chamber pressure.";
    introHint.textContent = "Erupting fissures temporarily block movement \u2022 Move with WASD / Arrows, pulse with SPACE / Click.";
    beginLevelBtn.textContent = "Start Level 4";
  } else if (level.id === 3) {
    introText.innerHTML =
      "Navigate the <strong>3 Pressure Chambers</strong> and activate <strong>NODE 1 &rarr; 4</strong> in sequence. " +
      "Avoid standing in <strong>DANGER</strong> chambers (&ge;75%) while timing your rhythmic pulses.";
    introHint.textContent = "Chamber pressure rises and falls \u2022 Move with WASD / Arrows, pulse with SPACE / Click.";
    beginLevelBtn.textContent = "Start Level 3";
  } else if (level.id === 2) {
    introText.innerHTML =
      "Activate all <strong>4 solenoid nodes</strong> in order (<strong>NODE 1 &rarr; 4</strong>) using rhythmic pulses. " +
      "Follow the glowing conduits, move with <strong>WASD / Arrows</strong>, and avoid erupting steam vents.";
    introHint.textContent = "Activating nodes out of sequence spikes pressure!";
    beginLevelBtn.textContent = "Start Level 2";
  } else {
    introText.innerHTML =
      "Activate all <strong>3 geothermal pin-locks</strong> by completing each lock's " +
      "<strong>rhythmic pulse sequence</strong>. Press <strong>SPACE</strong> or <strong>Click</strong> " +
      "when the yellow marker enters the glowing target window.";
    introHint.textContent = "Better timing earns higher scores \u2022 Keep pressure below the 80% redline.";
    beginLevelBtn.textContent = "Start Level 1";
  }
}

// Format seconds into MM:SS
function formatTime(seconds) {
  const clamped = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

// Update all HUD elements
function getActivatedLockCount() {
  return gameState.solenoids.filter((s) => s.pins.every((p) => p.locked)).length;
}

function isPlayerInSafeZone() {
  if (gameState.safeZones.length === 0) {
    return true;
  }
  const px = gameState.player.x;
  const py = gameState.player.y;
  return gameState.safeZones.some(
    (sz) => px >= sz.x && px <= sz.x + sz.w && py >= sz.y && py <= sz.y + sz.h
  );
}

function getEmergencyStatus() {
  const zones = gameState.eruptionZones;
  if (zones.length === 0) {
    return null;
  }

  const eruptingZones = zones.filter((z) => z.state === "erupting");
  const warningZones = zones.filter((z) => z.state === "warning");

  let eruptionText = "CLEAR";
  let severity = "safe";
  let countdown = 0;

  if (eruptingZones.length > 0) {
    eruptionText = "ERUPTION ACTIVE";
    severity = "critical";
    countdown = Math.min(...eruptingZones.map((z) => z.timeUntilSafe));
  } else if (warningZones.length > 0) {
    eruptionText = "WARNING — SEEK SAFE ZONE";
    severity = "warning";
    countdown = Math.min(...warningZones.map((z) => z.timeUntilErupt));
  } else {
    eruptionText = "CLEAR";
    severity = "safe";
    countdown = Math.min(...zones.map((z) => z.timeUntilErupt));
  }

  const inSafe = isPlayerInSafeZone();
  let safetyText = "IN SAFE ZONE";
  let safetyClass = "status-safe";
  if (!inSafe) {
    if (severity === "critical") {
      safetyText = "UNSAFE AREA";
      safetyClass = "status-danger";
    } else {
      safetyText = "TRANSIT CORRIDOR";
      safetyClass = "status-warning";
    }
  }

  return { eruptionText, severity, countdown, safetyText, safetyClass };
}

function updateHUD() {
  const levelNumber = gameState.currentLevelIndex + 1;
  const clampedPressure = clampPressure(gameState.displayPressure);
  const roundedPressure = Math.round(clampedPressure);
  const pressureState = getPressureState(clampedPressure);
  const activatedCount = getActivatedLockCount();
  const totalLocks = gameState.solenoids.length;

  hudLevel.textContent = `${levelNumber} / ${LEVELS.length}`;
  hudPressureText.textContent = `${roundedPressure}%`;
  pressureFill.style.width = `${clampedPressure.toFixed(1)}%`;
  pressureTrack.setAttribute("aria-valuenow", String(roundedPressure));

  // Update pressure state badges & warnings
  const stateClass = `state-${pressureState}`;
  pressureGaugeCard.className = `hud-card hud-gauge-card ${stateClass}`;
  hudPressureState.className = `pressure-state ${stateClass}`;
  hudPressureState.textContent = pressureState.toUpperCase();

  canvasStage.classList.toggle("critical-pressure", pressureState === "critical");

  if (pressureState === "critical") {
    pressureWarningBanner.textContent = "CRITICAL REDLINE — WAIT FOR PRESSURE TO VENT!";
    pressureWarningBanner.className = "pressure-warning-banner critical";
  } else if (pressureState === "warning") {
    pressureWarningBanner.textContent = "HIGH PRESSURE WARNING — PACE YOUR PULSES";
    pressureWarningBanner.className = "pressure-warning-banner warning";
  } else {
    pressureWarningBanner.className = "pressure-warning-banner hidden";
  }

  hudScore.textContent = String(gameState.score);
  hudTime.textContent = formatTime(gameState.remainingTime);
  const level = LEVELS[gameState.currentLevelIndex];
  if (level.isNetworkLevel) {
    lockProgressBadge.textContent = `NETWORK: ${activatedCount} / ${totalLocks} NODES`;
  } else {
    const progressNoun = level.requireNodeSequence ? "NODES" : "LOCKS";
    lockProgressBadge.textContent = `${progressNoun} ACTIVATED: ${activatedCount} / ${totalLocks}`;
  }

  // Update Emergency Status HUD (Level 4)
  const emergency = getEmergencyStatus();
  if (emergency) {
    emergencyHud.className = `emergency-hud state-${emergency.severity}`;
    emergencyEruptionStatus.textContent = emergency.eruptionText;
    emergencyEruptionStatus.className =
      `emergency-value ${emergency.severity === "critical" ? "status-danger" : (emergency.severity === "warning" ? "status-warning" : "status-safe")}`;
    emergencyCountdown.textContent = `${emergency.countdown.toFixed(1)}s`;
    emergencyPlayerSafety.textContent = emergency.safetyText;
    emergencyPlayerSafety.className = `emergency-value ${emergency.safetyClass}`;
  } else {
    emergencyHud.className = "emergency-hud hidden";
  }

  // Update Eruption Control Panel (Level 4)
  if (level.hasEruptionControl) {
    eruptionControlPanel.classList.remove("hidden");
    const pressureState = getPressureState(gameState.displayPressure);
    const stabilityLabel = pressureState === "critical" ? "CRITICAL" : (pressureState === "warning" ? "UNSTABLE" : "STABLE");
    const stageNames = ["LOW TREMOR", "THERMAL SURGE", "PEAK ERUPTION"];
    const stageName = stageNames[gameState.eruptionStage - 1] || "LOW TREMOR";

    controlStageText.textContent = `STAGE ${gameState.eruptionStage}: ${stageName} \u2022 ${stabilityLabel}`;
    controlLed.className = `control-led ${pressureState === "safe" ? "" : pressureState}`.trim();

    const roundedStab = Math.round(gameState.stabilization);
    controlStabText.textContent = `${roundedStab}%`;
    controlStabFill.style.width = `${roundedStab}%`;

    const pills = controlNodePills.querySelectorAll(".node-pill");
    pills.forEach((pill, idx) => {
      const s = gameState.solenoids[idx];
      const isDone = s && s.pins.every((p) => p.locked);
      const isNext = idx === gameState.activeSolenoidIndex && !isDone;
      pill.className = `node-pill${isDone ? " done" : (isNext ? " next" : "")}`;
      pill.textContent = isDone ? `N${idx + 1} \u2713` : `N${idx + 1}`;
    });
  } else {
    eruptionControlPanel.classList.add("hidden");
  }

  // Update Final Boss Health Bar (Level 5)
  if (level.hasBoss) {
    bossHud.classList.remove("hidden");
    const roundedHp = Math.max(0, Math.round(gameState.bossHealth));
    const stageCfg = level.bossStageConfigs[gameState.bossStage - 1];
    const stageLabel = stageCfg ? stageCfg.name : "";
    bossStageBadge.textContent = `STAGE ${gameState.bossStage} / 3: ${stageLabel}`;
    bossHpText.textContent = `${roundedHp}%`;
    bossHpFill.style.width = `${roundedHp}%`;
  } else {
    bossHud.classList.add("hidden");
  }
}

// ---------------------------------------------------------
// Solenoid Pulse & Pin-Lock Mechanics (Phase 3)
// ---------------------------------------------------------
function spawnPinActivationEffect(x, y, color) {
  for (let i = 0; i < 12; i++) {
    const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.3;
    const speed = 45 + Math.random() * 75;
    gameState.pinEffects.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 20,
      radius: 2.2 + Math.random() * 2.2,
      life: 0.45 + Math.random() * 0.25,
      maxLife: 0.7,
      color
    });
  }
}

function showFeedback(text, color) {
  gameState.feedback.text = text;
  gameState.feedback.color = color;
  gameState.feedback.timer = 1.15;
}

function initArenaEmbers() {
  gameState.arenaEmbers = [];
  for (let i = 0; i < 24; i++) {
    gameState.arenaEmbers.push({
      x: 90 + Math.random() * 780,
      y: 230 + Math.random() * 250,
      vy: 18 + Math.random() * 28,
      radius: 1.5 + Math.random() * 2.2,
      alpha: 0.35 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2
    });
  }
}

function setupBossStage(stageNumber, showBanner = true) {
  const level = LEVELS[gameState.currentLevelIndex];
  if (!level.hasBoss || !level.bossStageConfigs) {
    return;
  }
  const cfg = level.bossStageConfigs[stageNumber - 1];
  if (!cfg) {
    return;
  }

  gameState.bossStage = stageNumber;
  gameState.rhythmSpeed = cfg.rhythmSpeed;
  gameState.bossStageOrderPos = 0;

  gameState.solenoids.forEach((s, idx) => {
    const seq = cfg.sequences[idx] || [0.5, 0.35];
    s.sequence = [...seq];
    s.pins = createPinLocks(seq.length);
  });

  gameState.activeSolenoidIndex = cfg.nodeOrder[0];

  if (showBanner) {
    gameState.bossTransitionTimer = 1.8;
    gameState.bossTransitionText = `STAGE ${stageNumber}: ${cfg.name}`;
    showFeedback(`STAGE ${stageNumber} — ${cfg.name}!`, stageNumber === 3 ? "#f87171" : "#fbbf24");
  }
}

function damageBoss(amount) {
  const level = LEVELS[gameState.currentLevelIndex];
  if (!level.hasBoss || !level.bossStageConfigs) {
    return;
  }

  const cfg = level.bossStageConfigs[gameState.bossStage - 1];
  const hpFloor = cfg ? cfg.hpFloor : 0;
  gameState.bossHealth = Math.max(hpFloor, gameState.bossHealth - amount);
  gameState.bossHitFlash = 0.45;
}

function advanceActiveSolenoidIfComplete(solenoid) {
  if (gameState.levelCompleted) {
    return;
  }
  const allLocked = solenoid.pins.every((pin) => pin.locked);
  if (!allLocked) {
    return;
  }

  // Move to next unlocked lock/node, or advance boss stage / complete level
  if (solenoid.chamberId) {
    adjustChamberPressure(solenoid.chamberId, -14, 1.4);
  }
  const level = LEVELS[gameState.currentLevelIndex];
  if (level.hasEruptionControl) {
    gameState.stabilization = clampPressure(gameState.stabilization + 10);
  }
  if (level.hasBoss) {
    damageBoss(6);
  }

  // Boss Stage-Specific Sequence Progression
  if (level.hasBoss && level.bossStageConfigs) {
    const cfg = level.bossStageConfigs[gameState.bossStage - 1];
    const nextOrderIdx = cfg.nodeOrder.find((nodeIdx) =>
      gameState.solenoids[nodeIdx].pins.some((p) => !p.locked)
    );

    if (nextOrderIdx !== undefined) {
      gameState.activeSolenoidIndex = nextOrderIdx;
      gameState.bossStageOrderPos = cfg.nodeOrder.indexOf(nextOrderIdx);
      showFeedback(`${solenoid.label} Activated! — Chamber ${solenoid.chamberId} Stabilized`, "#2dd4bf");
      return;
    }

  // All 4 nodes in the current boss stage are completed
    if (gameState.bossStage < 3) {
      gameState.bossHealth = gameState.bossStage === 1 ? 66 : 33;
      gameState.stabilization = clampPressure(gameState.stabilization + 25);
      for (const c of gameState.pressureChambers) {
        adjustChamberPressure(c.id, -12, 1.2);
      }
      SoundEngine.playStageClear();
      setupBossStage(gameState.bossStage + 1, true);
      return;
    }

    // Stage 3 completed -> Trigger Dramatic Final Victory Sequence!
    gameState.bossHealth = 0;
    gameState.stabilization = 100;
    gameState.isRunning = false;
    gameState.levelCompleted = true;
    gameState.completedLevels.add(gameState.currentLevelIndex);
    gameState.victorySequenceTimer = 1.8;
    SoundEngine.playVictory();
    statusBadge.textContent = "VICTORY — GUARDIAN DEFEATED";
    showFeedback("GUARDIAN DEFEATED — CORE STABILIZED!", "#2dd4bf");
    spawnPinActivationEffect(level.coreCenter.x, level.coreCenter.y - 20, "#2dd4bf");
    spawnPinActivationEffect(level.coreCenter.x, level.coreCenter.y - 20, "#fde047");
    gameState.pulseRings.push({
      x: level.coreCenter.x,
      y: level.coreCenter.y - 20,
      radius: 20,
      maxRadius: 240,
      alpha: 1.0,
      color: "#2dd4bf"
    });
    return;
  } else {
    const nextIndex = gameState.solenoids.findIndex((s) => s.pins.some((p) => !p.locked));
    if (nextIndex !== -1) {
      gameState.activeSolenoidIndex = nextIndex;
      const chamberNote = solenoid.chamberId ? ` — Chamber ${solenoid.chamberId} Stabilized` : "";
      showFeedback(`${solenoid.label} Activated!${chamberNote}`, "#2dd4bf");
      return;
    }

    if (level.hasEruptionControl && gameState.stabilization < 100) {
      gameState.activeSolenoidIndex = gameState.solenoids.length - 1;
      showFeedback("Nodes Active — Pulse NODE 4 to Finish Stabilization!", "#fbbf24");
      return;
    }
  }

  // All locks/nodes (and stabilization / boss if Level 4/5) are complete
  const itemLabel = level.isNetworkLevel ? "solenoid nodes" : "pin-locks";
  gameState.isRunning = false;
  gameState.levelCompleted = true;
  gameState.completedLevels.add(gameState.currentLevelIndex);
  gameState.unlockedLevelIndex = Math.max(
    gameState.unlockedLevelIndex,
    Math.min(LEVELS.length - 1, gameState.currentLevelIndex + 1)
  );
  SoundEngine.playStageClear();

  if (level.id === 5) {
    statusBadge.textContent = "VICTORY — GUARDIAN DEFEATED";
    completeTitle.textContent = "VICTORY! GUARDIAN DEFEATED";
    levelCompleteStats.textContent =
      `3 / 3 Boss Stages Cleared & Core 100% Stabilized! Final Score: ${gameState.score}.`;
    renderVictoryAchievements();
    levelSelectBtn.classList.remove("hidden");
  } else {
    statusBadge.textContent = `LEVEL ${level.id} COMPLETED`;
    completeTitle.textContent = `LEVEL ${level.id} COMPLETED`;
    const stabNote = level.hasEruptionControl ? " Caldera 100% stabilized." : "";
    levelCompleteStats.textContent =
      `${level.name} cleared! All ${gameState.solenoids.length}/${gameState.solenoids.length} ${itemLabel} activated.${stabNote} Final Score: ${gameState.score}.`;
    victoryAchievements.classList.add("hidden");
    levelSelectBtn.classList.add("hidden");
  }

  if (level.id === 1) {
    nextLevelBtn.textContent = "Play Level 2";
    restartLevelBtn.textContent = "Restart Level 1";
  } else if (level.id === 2) {
    nextLevelBtn.textContent = "Play Level 3";
    restartLevelBtn.textContent = "Restart Level 2";
  } else if (level.id === 3) {
    nextLevelBtn.textContent = "Play Level 4";
    restartLevelBtn.textContent = "Restart Level 3";
  } else if (level.id === 4) {
    nextLevelBtn.textContent = "Play Level 5";
    restartLevelBtn.textContent = "Restart Level 4";
  } else {
    nextLevelBtn.textContent = "Play Again (Lvl 1)";
    restartLevelBtn.textContent = "Restart Level 5";
  }

  levelCompleteOverlay.classList.remove("hidden");
}

function getCurrentSequenceStep(solenoid) {
  if (!solenoid) {
    return { stepIndex: 0, totalSteps: 1, targetCenter: 0.5 };
  }
  const nextPinIndex = solenoid.pins.findIndex((p) => !p.locked);
  const stepIndex = nextPinIndex === -1 ? solenoid.pins.length - 1 : nextPinIndex;
  const totalSteps = solenoid.pins.length;
  const targetCenter = solenoid.sequence[stepIndex] ?? 0.5;
  return { stepIndex, totalSteps, targetCenter };
}

function adjustChamberPressure(chamberId, delta, stabilizeDuration = 0.8) {
  const chamber = gameState.pressureChambers.find((c) => c.id === chamberId);
  if (!chamber) {
    return;
  }
  chamber.currentPressure = clampPressure(chamber.currentPressure + delta);
  chamber.stabilizeTimer = Math.max(chamber.stabilizeTimer, stabilizeDuration);
  chamber.flashTimer = 0.45;
}

function triggerSolenoidPulse(targetIndex = gameState.activeSolenoidIndex) {
  if (!gameState.isRunning || gameState.remainingTime <= 0) {
    return;
  }

  const level = LEVELS[gameState.currentLevelIndex];
  const solenoid = gameState.solenoids[targetIndex];
  if (!solenoid) {
    return;
  }

  // In Level 4, require safe conditions (inside a Safe Zone or no active eruption) to solve locks
  const emergency = getEmergencyStatus();
  if (emergency && emergency.severity === "critical" && !isPlayerInSafeZone()) {
    showFeedback("Seek Safe Zone Before Pulsing!", "#fbbf24");
    return;
  }

  // Enforce strict node activation order when required (Level 2 & Level 3)
  if (level.requireNodeSequence && targetIndex !== gameState.activeSolenoidIndex) {
    const requiredNode = gameState.solenoids[gameState.activeSolenoidIndex];
    solenoid.wrongFlash = 1.0;
    gameState.pressure = clampPressure(gameState.pressure + 10);
    if (solenoid.chamberId) {
      adjustChamberPressure(solenoid.chamberId, 10, 0.4);
    }
    gameState.pulseCooldownTimer = 0.45;
    showFeedback(`Wrong Order — Activate ${requiredNode.label}`, "#f87171");
    gameState.pulseRings.push({
      x: solenoid.x,
      y: solenoid.y,
      radius: 16,
      maxRadius: 58,
      alpha: 0.9,
      color: "#ef4444"
    });
    updateHUD();
    return;
  }

  gameState.activeSolenoidIndex = targetIndex;

  // Trigger plunger snap & coil flash
  solenoid.plungerAnim = 1.0;
  solenoid.coilFlash = 1.0;
  gameState.pulseCooldownTimer = 0.55;

  // Evaluate rhythmic timing against the active sequence step's target window
  const { targetCenter } = getCurrentSequenceStep(solenoid);
  const cursorPos = 0.5 + 0.5 * Math.sin(gameState.rhythmPhase);
  const distanceFromTarget = Math.abs(cursorPos - targetCenter);

  let pulseColor = "#ef4444";

  if (distanceFromTarget <= 0.075) {
    // Perfect Pulse
    pulseColor = "#2dd4bf";
    gameState.score += 150;
    gameState.pressure = clampPressure(gameState.pressure + 4);
    if (solenoid.chamberId) {
      adjustChamberPressure(solenoid.chamberId, -12, 1.0);
    }
    if (level.hasEruptionControl) {
      const stabGain = emergency && emergency.severity !== "critical" ? 14 : 10;
      gameState.stabilization = clampPressure(gameState.stabilization + stabGain);
    }
    if (level.hasBoss) {
      damageBoss(9);
    }
    SoundEngine.playPerfect();
    showFeedback("Perfect Pulse", "#2dd4bf");
    activateNextPinLock(solenoid, pulseColor);
    if (level.hasEruptionControl && solenoid.pins.every((p) => p.locked)) {
      advanceActiveSolenoidIfComplete(solenoid);
    }
  } else if (distanceFromTarget <= 0.18) {
    // Good Timing
    pulseColor = "#f59e0b";
    gameState.score += 75;
    gameState.pressure = clampPressure(gameState.pressure + 9);
    if (solenoid.chamberId) {
      adjustChamberPressure(solenoid.chamberId, 7, 0.5);
    }
    if (level.hasEruptionControl) {
      const stabGain = emergency && emergency.severity !== "critical" ? 8 : 5;
      gameState.stabilization = clampPressure(gameState.stabilization + stabGain);
    }
    if (level.hasBoss) {
      damageBoss(6);
    }
    SoundEngine.playGood();
    showFeedback("Good Timing", "#fbbf24");
    activateNextPinLock(solenoid, pulseColor);
    if (level.hasEruptionControl && solenoid.pins.every((p) => p.locked)) {
      advanceActiveSolenoidIfComplete(solenoid);
    }
  } else {
    // Missed Pulse
    pulseColor = "#ef4444";
    gameState.pressure = clampPressure(gameState.pressure + 20);
    if (solenoid.chamberId) {
      adjustChamberPressure(solenoid.chamberId, 18, 0.3);
    }
    if (level.hasEruptionControl) {
      gameState.stabilization = clampPressure(gameState.stabilization - 6);
    }
    gameState.missFlashTimer = 0.45;
    SoundEngine.playMiss();
    showFeedback("Missed Pulse", "#f87171");
  }

  // Visible expanding electromagnetic pulse indicator
  gameState.pulseRings.push({
    x: solenoid.x,
    y: solenoid.y,
    radius: 16,
    maxRadius: 72,
    alpha: 0.95,
    color: pulseColor
  });

  updateHUD();
}

function activateNextPinLock(solenoid, effectColor) {
  const pinIndex = solenoid.pins.findIndex((pin) => !pin.locked);
  if (pinIndex === -1) {
    return;
  }

  const pin = solenoid.pins[pinIndex];
  pin.locked = true;
  pin.lockFlash = 1.0;

  // Calculate pin screen position for visual burst effect
  const spacing = 14;
  const startX = solenoid.x - ((solenoid.pins.length - 1) * spacing) / 2;
  const pinX = startX + pinIndex * spacing;
  const pinY = solenoid.y - 46;

  spawnPinActivationEffect(pinX, pinY, effectColor);
  advanceActiveSolenoidIfComplete(solenoid);
}

// ---------------------------------------------------------
// Canvas Drawing Functions
// ---------------------------------------------------------
function drawSkyAndMountains(timeSec) {
  const w = canvas.width;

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

  const floorGrad = ctx.createLinearGradient(0, 215, 0, h);
  floorGrad.addColorStop(0, "#1c2930");
  floorGrad.addColorStop(0.45, "#172228");
  floorGrad.addColorStop(1, "#0f171c");
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, 215, w, h - 215);

  ctx.strokeStyle = "rgba(45, 212, 191, 0.07)";
  ctx.lineWidth = 1.5;
  for (let y = 246; y < h; y += 54) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(w * 0.28, y - 12, w * 0.72, y + 14, w, y - 4);
    ctx.stroke();
  }

  for (const rock of BASIN_ROCKS) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
    ctx.beginPath();
    ctx.ellipse(rock.x + 2, rock.y + rock.h * 0.45, rock.w * 0.55, rock.h * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#26363f";
    ctx.beginPath();
    ctx.moveTo(rock.x - rock.w * 0.5, rock.y + rock.h * 0.35);
    ctx.lineTo(rock.x - rock.w * 0.32, rock.y - rock.h * 0.45);
    ctx.lineTo(rock.x + rock.w * 0.12, rock.y - rock.h * 0.55);
    ctx.lineTo(rock.x + rock.w * 0.5, rock.y + rock.h * 0.3);
    ctx.closePath();
    ctx.fill();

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

    ctx.strokeStyle = `rgba(234, 88, 12, ${0.28 * pulse})`;
    ctx.lineWidth = 8;
    tracePath();
    ctx.stroke();

    ctx.strokeStyle = `rgba(245, 158, 11, ${0.65 * pulse})`;
    ctx.lineWidth = 3.2;
    tracePath();
    ctx.stroke();

    ctx.strokeStyle = `rgba(253, 224, 71, ${0.88 * pulse})`;
    ctx.lineWidth = 1.3;
    tracePath();
    ctx.stroke();
  }
}

function drawGeothermalPool(pool, timeSec) {
  const { cx, cy, rx, ry, phase } = pool;
  const pulse = 0.84 + Math.sin(timeSec * 1.7 + phase) * 0.16;

  ctx.fillStyle = "rgba(217, 119, 6, 0.28)";
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx + 9, ry + 5, 0, 0, Math.PI * 2);
  ctx.fill();

  const poolGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
  poolGrad.addColorStop(0, `rgba(94, 234, 212, ${0.62 * pulse})`);
  poolGrad.addColorStop(0.65, "rgba(20, 184, 166, 0.38)");
  poolGrad.addColorStop(1, "rgba(15, 23, 42, 0.78)");
  ctx.fillStyle = poolGrad;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  const rippleProgress = (timeSec * 0.45 + phase) % 1;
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

    ctx.fillStyle = "#24333b";
    ctx.beginPath();
    ctx.ellipse(vent.x, vent.y + 4 * s, 20 * s, 8 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#334752";
    ctx.beginPath();
    ctx.ellipse(vent.x, vent.y, 13 * s, 5 * s, 0, 0, Math.PI * 2);
    ctx.fill();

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

function drawPinLocks(solenoid) {
  const pins = solenoid.pins;
  const spacing = 14;
  const startX = solenoid.x - ((pins.length - 1) * spacing) / 2;
  const baseY = solenoid.y - 46;

  // Pin-lock rack bar
  ctx.fillStyle = "#162229";
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 1.2;
  const rackWidth = pins.length * spacing + 8;
  ctx.fillRect(startX - 11, baseY - 10, rackWidth, 14);
  ctx.strokeRect(startX - 11, baseY - 10, rackWidth, 14);

  for (let i = 0; i < pins.length; i++) {
    const pin = pins[i];
    const px = startX + i * spacing;
    const py = pin.locked ? baseY - 2 : baseY - 8;

    // Pin body
    ctx.fillStyle = pin.locked ? "#2dd4bf" : "#64748b";
    ctx.fillRect(px - 3, py, 6, 10);

    // Lock flash highlight
    if (pin.lockFlash > 0) {
      ctx.strokeStyle = `rgba(253, 224, 71, ${pin.lockFlash})`;
      ctx.lineWidth = 2;
      ctx.strokeRect(px - 5, py - 2, 10, 14);
    }
  }
}

function drawSolenoidMachine(solenoid, index, timeSec) {
  const { x, y, label } = solenoid;
  const isLocked = solenoid.pins.every((pin) => pin.locked);
  const isActive = index === gameState.activeSolenoidIndex && !isLocked;

  // Magnetic plunger animation: combines subtle idle drift + strong snap on pulse
  const idleDrift = Math.sin(timeSec * 3) * 2;
  const pulseSnap = Math.sin(solenoid.plungerAnim * Math.PI) * 14;
  const plungerOffset = idleDrift + pulseSnap;

  // Active target ring around selected solenoid
  if (isActive && gameState.isRunning) {
    const ringAlpha = 0.45 + 0.3 * Math.sin(timeSec * 4.5);
    ctx.strokeStyle = `rgba(45, 212, 191, ${ringAlpha})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, y + 24, 42, 14, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Ground mounting pad
  ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
  ctx.beginPath();
  ctx.ellipse(x, y + 29, 34, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#1e2c33";
  ctx.strokeStyle = isActive ? "#2dd4bf" : "#475569";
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
  ctx.strokeStyle = solenoid.wrongFlash > 0.1 ? "#ef4444" : (isActive ? "#5eead4" : "#64748b");
  ctx.lineWidth = 2;
  ctx.fillRect(x - 22, y - 16, 44, 36);
  ctx.strokeRect(x - 22, y - 16, 44, 36);

  // Copper solenoid coil windings (flash bright amber/teal when pulsed)
  ctx.fillStyle = solenoid.coilFlash > 0.1 ? "#fbbf24" : "#d97706";
  ctx.fillRect(x - 16, y - 9, 32, 6);
  ctx.fillRect(x - 16, y + 1, 32, 6);
  ctx.fillStyle = "rgba(253, 224, 71, 0.25)";
  ctx.fillRect(x - 16, y - 9, 32, 2);
  ctx.fillRect(x - 16, y + 1, 32, 2);

  // Magnetic plunger rod & collar
  ctx.fillStyle = "#e2e8f0";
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
  ctx.fillStyle = isLocked ? "#2dd4bf" : (gameState.isRunning && isActive ? "#5eead4" : "#f59e0b");
  ctx.beginPath();
  ctx.arc(x + 10, y + 14, 3.8, 0, Math.PI * 2);
  ctx.fill();

  // Pin-lock objects mounted above the solenoid
  drawPinLocks(solenoid);

  // Label & activation status
  const statusTag = isLocked ? "ACTIVATED" : (isActive ? "NEXT" : "QUEUED");
  ctx.fillStyle = isLocked ? "#2dd4bf" : (isActive ? "#5eead4" : "#cbd5e1");
  ctx.font = "700 11px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`${label} • ${statusTag}`, x, y + 44);
  ctx.textAlign = "left";
}

function drawPulseAndPinEffects() {
  // Expanding pulse indicator rings
  for (const ring of gameState.pulseRings) {
    ctx.strokeStyle = ring.color;
    ctx.globalAlpha = Math.max(0, ring.alpha);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // Pin-lock activation spark particles
  for (const fx of gameState.pinEffects) {
    ctx.fillStyle = fx.color;
    ctx.globalAlpha = Math.max(0, fx.life / fx.maxLife);
    ctx.beginPath();
    ctx.arc(fx.x, fx.y, fx.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

function drawPlayerCharacter(player, timeSec) {
  const { x, y, radius } = player;
  const ringPulse = 0.55 + Math.sin(timeSec * 3.2) * 0.25;

  ctx.strokeStyle = gameState.playerHazardFlash > 0
    ? `rgba(239, 68, 68, ${Math.min(1, gameState.playerHazardFlash * 1.5)})`
    : `rgba(45, 212, 191, ${ringPulse})`;
  ctx.lineWidth = gameState.playerHazardFlash > 0 ? 3 : 2;
  ctx.beginPath();
  ctx.ellipse(x, y + 16, radius + 7, 9, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "rgba(0, 0, 0, 0.48)";
  ctx.beginPath();
  ctx.ellipse(x, y + 16, radius, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#334155";
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 1.5;
  ctx.fillRect(x - radius - 4, y - 8, 8, 16);
  ctx.strokeRect(x - radius - 4, y - 8, 8, 16);

  ctx.fillStyle = "#1e293b";
  ctx.strokeStyle = "#2dd4bf";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#2dd4bf";
  ctx.fillRect(x + 2, y - 6, 12, 6);

  ctx.fillStyle = "#e8f1f2";
  ctx.font = "700 11px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("PLAYER", x, y - 26);
  ctx.textAlign = "left";
}

function drawRhythmicTimingBar() {
  const barWidth = 340;
  const barHeight = 16;
  const barX = (canvas.width - barWidth) / 2;
  const barY = canvas.height - 50;

  const activeSolenoid = gameState.solenoids[gameState.activeSolenoidIndex];
  const { stepIndex, totalSteps, targetCenter } = getCurrentSequenceStep(activeSolenoid);

  // Backing panel (flashes red briefly on Missed Pulse)
  ctx.fillStyle = "rgba(11, 17, 20, 0.88)";
  ctx.strokeStyle = gameState.missFlashTimer > 0 ? "#ef4444" : "#2a404b";
  ctx.lineWidth = gameState.missFlashTimer > 0 ? 2.2 : 1.5;
  ctx.fillRect(barX - 16, barY - 34, barWidth + 32, 66);
  ctx.strokeRect(barX - 16, barY - 34, barWidth + 32, 66);

  // Sequence header & beat dots
  const lockLabel = activeSolenoid ? activeSolenoid.label : "LOCK";
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "700 10px 'Segoe UI', sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`${lockLabel} SEQUENCE (${stepIndex + 1}/${totalSteps}) — SPACE OR CLICK`, barX, barY - 16);

  // Draw sequence beat indicators on the right side of the header
  if (activeSolenoid) {
    const dotSpacing = 14;
    const dotsStartX = barX + barWidth - (totalSteps - 1) * dotSpacing;
    for (let i = 0; i < totalSteps; i++) {
      const dx = dotsStartX + i * dotSpacing;
      const dy = barY - 20;
      const isDone = activeSolenoid.pins[i].locked;
      const isCurrent = i === stepIndex && !isDone;

      ctx.beginPath();
      ctx.arc(dx, dy, isCurrent ? 5 : 4, 0, Math.PI * 2);
      ctx.fillStyle = isDone ? "#2dd4bf" : (isCurrent ? "#fde047" : "#334155");
      ctx.fill();
    }
  }

  // Track
  ctx.fillStyle = "#0b1317";
  ctx.fillRect(barX, barY, barWidth, barHeight);

  // Dynamic Good Timing window centered at targetCenter
  const goodWidth = barWidth * 0.36;
  const goodX = Math.max(barX, barX + targetCenter * barWidth - goodWidth / 2);
  const clampedGoodW = Math.min(goodWidth, barX + barWidth - goodX);
  ctx.fillStyle = "rgba(245, 158, 11, 0.38)";
  ctx.fillRect(goodX, barY, clampedGoodW, barHeight);

  // Dynamic Perfect Pulse window centered at targetCenter
  const perfectWidth = barWidth * 0.15;
  const perfectX = Math.max(barX, barX + targetCenter * barWidth - perfectWidth / 2);
  const clampedPerfectW = Math.min(perfectWidth, barX + barWidth - perfectX);
  ctx.fillStyle = "rgba(45, 212, 191, 0.62)";
  ctx.fillRect(perfectX, barY, clampedPerfectW, barHeight);

  // Target center line
  const targetLineX = barX + targetCenter * barWidth;
  ctx.fillStyle = "#e8f1f2";
  ctx.fillRect(targetLineX - 1, barY - 2, 2, barHeight + 4);

  // Moving timing cursor
  const cursorNorm = 0.5 + 0.5 * Math.sin(gameState.rhythmPhase);
  const cursorX = barX + cursorNorm * barWidth;

  ctx.fillStyle = "#fde047";
  ctx.fillRect(cursorX - 3, barY - 4, 6, barHeight + 8);
  ctx.textAlign = "left";
}

function drawFeedbackMessage() {
  if (gameState.feedback.timer <= 0 || !gameState.feedback.text) {
    return;
  }

  const alpha = Math.min(1, gameState.feedback.timer * 1.4);
  const yOffset = (1.15 - gameState.feedback.timer) * 14;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = "800 20px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(8, 13, 16, 0.75)";
  ctx.fillText(gameState.feedback.text, canvas.width / 2 + 1, canvas.height - 92 - yOffset + 2);
  ctx.fillStyle = gameState.feedback.color;
  ctx.fillText(gameState.feedback.text, canvas.width / 2, canvas.height - 92 - yOffset);
  ctx.restore();
}

function drawAtmosphericOverlay() {
  const w = canvas.width;
  const h = canvas.height;

  const vignette = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.28, w * 0.5, h * 0.5, w * 0.68);
  vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
  if (getPressureState(gameState.displayPressure) === "critical") {
    const redPulse = 0.28 + 0.16 * Math.sin(gameState.elapsedAnimationTime * 6);
    vignette.addColorStop(1, `rgba(185, 28, 28, ${redPulse})`);
  } else {
    vignette.addColorStop(1, "rgba(4, 9, 12, 0.45)");
  }
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);

  const currentLevel = LEVELS[gameState.currentLevelIndex];
  ctx.fillStyle = "rgba(232, 241, 242, 0.65)";
  ctx.font = "700 13px 'Segoe UI', sans-serif";
  ctx.fillText(`SECTOR 0${currentLevel.id}: ${currentLevel.name.toUpperCase()}`, 22, 30);
}

function drawNodeConnections(timeSec) {
  if (gameState.solenoids.length < 2) {
    return;
  }

  const level = LEVELS[gameState.currentLevelIndex];

  // Draw secondary auxiliary network conduits if defined (Level 3)
  if (level.networkAuxLinks) {
    for (const link of level.networkAuxLinks) {
      const a = gameState.solenoids[link.from];
      const b = gameState.solenoids[link.to];
      if (!a || !b) continue;

      const bothDone = a.pins.every((p) => p.locked) && b.pins.every((p) => p.locked);
      ctx.strokeStyle = bothDone ? "rgba(45, 212, 191, 0.35)" : "rgba(71, 85, 105, 0.35)";
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y + 8);
      ctx.lineTo(b.x, b.y + 8);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  for (let i = 0; i < gameState.solenoids.length - 1; i++) {
    const from = gameState.solenoids[i];
    const to = gameState.solenoids[i + 1];
    const fromDone = from.pins.every((p) => p.locked);
    const isNextLink = i === gameState.activeSolenoidIndex - 1 || (i === gameState.activeSolenoidIndex && !fromDone);

    // Conduit outer pipe
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(from.x, from.y + 8);
    ctx.lineTo(to.x, to.y + 8);
    ctx.stroke();

    // Inner energy line (teal if completed, pulsing amber if active link, slate if waiting)
    if (fromDone) {
      ctx.strokeStyle = "#2dd4bf";
      ctx.lineWidth = 3;
    } else if (isNextLink) {
      const pulse = 0.45 + 0.35 * Math.sin(timeSec * 4);
      ctx.strokeStyle = `rgba(245, 158, 11, ${pulse})`;
      ctx.lineWidth = 2.5;
    } else {
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 2;
    }

    ctx.beginPath();
    ctx.moveTo(from.x, from.y + 8);
    ctx.lineTo(to.x, to.y + 8);
    ctx.stroke();

    // Animated energy packet flowing along active or completed connections
    if (fromDone || isNextLink) {
      const flow = (timeSec * 0.75 + i * 0.25) % 1;
      const px = from.x + (to.x - from.x) * flow;
      const py = from.y + 8 + (to.y - from.y) * flow;
      ctx.fillStyle = fromDone ? "#99f6e4" : "#fde047";
      ctx.beginPath();
      ctx.arc(px, py, 3.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Directional midpoint chevron showing sequence flow
    const midX = (from.x + to.x) / 2;
    const midY = (from.y + to.y) / 2 + 8;
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    ctx.save();
    ctx.translate(midX, midY);
    ctx.rotate(angle);
    ctx.fillStyle = fromDone ? "#5eead4" : "#94a3b8";
    ctx.beginPath();
    ctx.moveTo(6, 0);
    ctx.lineTo(-4, -5);
    ctx.lineTo(-4, 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function drawNetworkProgressBar() {
  const level = LEVELS[gameState.currentLevelIndex];
  if (!level.isNetworkLevel) {
    return;
  }

  const startX = 22;
  const startY = 44;
  const nodeSpacing = 44;

  ctx.fillStyle = "rgba(11, 17, 20, 0.82)";
  ctx.strokeStyle = "#2a404b";
  ctx.lineWidth = 1.2;
  ctx.fillRect(startX - 6, startY - 4, gameState.solenoids.length * nodeSpacing + 8, 28);
  ctx.strokeRect(startX - 6, startY - 4, gameState.solenoids.length * nodeSpacing + 8, 28);

  for (let i = 0; i < gameState.solenoids.length; i++) {
    const s = gameState.solenoids[i];
    const isDone = s.pins.every((p) => p.locked);
    const isNext = i === gameState.activeSolenoidIndex && !isDone;
    const nx = startX + 14 + i * nodeSpacing;
    const ny = startY + 10;

    if (i < gameState.solenoids.length - 1) {
      ctx.strokeStyle = isDone ? "#2dd4bf" : "#475569";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(nx + 10, ny);
      ctx.lineTo(nx + nodeSpacing - 10, ny);
      ctx.stroke();
    }

    ctx.fillStyle = isDone ? "#2dd4bf" : (isNext ? "#f59e0b" : "#1e293b");
    ctx.strokeStyle = isDone ? "#99f6e4" : (isNext ? "#fde047" : "#64748b");
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(nx, ny, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDone || isNext ? "#0b1114" : "#cbd5e1";
    ctx.font = "800 10px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(String(i + 1), nx, ny + 3.5);
  }
  ctx.textAlign = "left";
}

function drawBossArena(timeSec) {
  const level = LEVELS[gameState.currentLevelIndex];
  if (!level.hasBoss || !level.coreCenter) {
    return;
  }

  const { x: cx, y: cy } = level.coreCenter;

  // Dramatic showdown overhead thermal spotlight
  const stageColor = gameState.bossStage === 3 ? "239, 68, 68" : (gameState.bossStage === 2 ? "249, 115, 22" : "45, 212, 191");
  const spotGrad = ctx.createRadialGradient(cx, cy - 30, 18, cx, cy - 30, 270);
  spotGrad.addColorStop(0, `rgba(${stageColor}, ${gameState.victorySequenceTimer > 0 ? 0.35 : 0.18})`);
  spotGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = spotGrad;
  ctx.fillRect(0, 120, canvas.width, 400);

  // Core Surge shockwave flash
  if (gameState.coreSurgeFlash > 0) {
    ctx.fillStyle = `rgba(249, 115, 22, ${gameState.coreSurgeFlash * 0.28})`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  // Boss arena containment ring on the floor
  ctx.strokeStyle = `rgba(${stageColor}, 0.32)`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 12, 210, 86, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Radial magma floor conduits from Energy Core to each node
  for (const s of gameState.solenoids) {
    ctx.strokeStyle = `rgba(${stageColor}, 0.16)`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy + 8);
    ctx.lineTo(s.x, s.y + 12);
    ctx.stroke();
  }

  // Animated floating arena embers
  for (const ember of gameState.arenaEmbers) {
    ctx.fillStyle = `rgba(251, 146, 60, ${ember.alpha})`;
    ctx.beginPath();
    ctx.arc(ember.x, ember.y, ember.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  // Final Eruption Surge Countdown Banner (Level 5 Showdown)
  if (gameState.isRunning && !gameState.levelCompleted) {
    const isImminent = gameState.coreSurgeTimer <= 3.0;
    ctx.fillStyle = isImminent ? "rgba(127, 29, 29, 0.88)" : "rgba(11, 17, 20, 0.82)";
    ctx.strokeStyle = isImminent ? "#ef4444" : "#2a404b";
    ctx.lineWidth = 1.5;
    ctx.fillRect(canvas.width / 2 - 125, 14, 250, 24);
    ctx.strokeRect(canvas.width / 2 - 125, 14, 250, 24);

    ctx.fillStyle = isImminent ? "#fecaca" : "#fbbf24";
    ctx.font = "800 10.5px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      isImminent
        ? `! CORE SURGE IN ${gameState.coreSurgeTimer.toFixed(1)}s — SAFE ZONE !`
        : `FINAL CORE SURGE IN ${gameState.coreSurgeTimer.toFixed(1)}s`,
      canvas.width / 2,
      30
    );
    ctx.textAlign = "left";
  }
}

function drawBossStageTransition() {
  if (gameState.bossTransitionTimer <= 0 || !gameState.bossTransitionText) {
    return;
  }
  const alpha = Math.min(1, gameState.bossTransitionTimer * 1.2);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "rgba(15, 10, 14, 0.82)";
  ctx.fillRect(canvas.width / 2 - 210, 62, 420, 38);
  ctx.strokeStyle = gameState.bossStage === 3 ? "#ef4444" : "#f59e0b";
  ctx.lineWidth = 2;
  ctx.strokeRect(canvas.width / 2 - 210, 62, 420, 38);

  ctx.fillStyle = "#fde047";
  ctx.font = "800 14px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(gameState.bossTransitionText, canvas.width / 2, 86);
  ctx.restore();
}

function drawGeothermalCoreEnvironment(timeSec) {
  const level = LEVELS[gameState.currentLevelIndex];
  if (!level.isCoreLevel) {
    return;
  }

  // Deep volcanic magma floor tint
  ctx.fillStyle = "rgba(124, 45, 18, 0.16)";
  ctx.fillRect(0, 220, canvas.width, canvas.height - 220);

  // Glowing lava pools
  if (level.lavaPools) {
    for (const pool of level.lavaPools) {
      const pulse = 0.82 + 0.18 * Math.sin(timeSec * 2.1 + pool.phase);
      ctx.fillStyle = "rgba(127, 29, 29, 0.55)";
      ctx.beginPath();
      ctx.ellipse(pool.cx, pool.cy, pool.rx + 8, pool.ry + 5, 0, 0, Math.PI * 2);
      ctx.fill();

      const lavaGrad = ctx.createRadialGradient(pool.cx, pool.cy, 4, pool.cx, pool.cy, pool.rx);
      lavaGrad.addColorStop(0, `rgba(253, 224, 71, ${0.85 * pulse})`);
      lavaGrad.addColorStop(0.55, `rgba(234, 88, 12, ${0.75 * pulse})`);
      lavaGrad.addColorStop(1, "rgba(127, 29, 29, 0.9)");
      ctx.fillStyle = lavaGrad;
      ctx.beginPath();
      ctx.ellipse(pool.cx, pool.cy, pool.rx, pool.ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Central Geothermal Energy Core
  if (level.coreCenter) {
    const { x, y } = level.coreCenter;
    const isStabilized = gameState.stabilization >= 80;
    const coreColor = isStabilized ? "45, 212, 191" : "249, 115, 22";
    const pulse = 0.78 + 0.22 * Math.sin(timeSec * 4.2);

    // Outer containment ring
    ctx.strokeStyle = `rgba(${coreColor}, 0.45)`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 38, 0, Math.PI * 2);
    ctx.stroke();

    // Rotating orbital segments
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(timeSec * 1.1);
    ctx.strokeStyle = isStabilized ? "#5eead4" : "#fbbf24";
    ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.arc(0, 0, 30, i * (Math.PI / 2), i * (Math.PI / 2) + 0.85);
      ctx.stroke();
    }
    ctx.restore();

    // Glowing plasma core
    const coreGrad = ctx.createRadialGradient(x, y, 3, x, y, 24);
    coreGrad.addColorStop(0, "#fef08a");
    coreGrad.addColorStop(0.5, `rgba(${coreColor}, ${0.9 * pulse})`);
    coreGrad.addColorStop(1, `rgba(${coreColor}, 0)`);
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#e8f1f2";
    ctx.font = "800 9.5px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("ENERGY CORE", x, y + 50);
    ctx.textAlign = "left";
  }
}

function drawCoreGuardian(timeSec) {
  const level = LEVELS[gameState.currentLevelIndex];
  if (!level.hasBoss || !level.coreCenter) {
    return;
  }

  const gx = level.coreCenter.x;
  const gy = level.coreCenter.y - 34 + Math.sin(timeSec * 2.6) * 5;
  const isDefeated = gameState.bossHealth <= 0;
  const stageColor = gameState.bossStage === 3 ? "#ef4444" : (gameState.bossStage === 2 ? "#f97316" : "#f59e0b");

  // Guardian aura (unique per stage)
  if (!isDefeated) {
    // Energy tendril linking Guardian to the current target node
    const targetNode = gameState.solenoids[gameState.activeSolenoidIndex];
    if (targetNode && gameState.isRunning) {
      ctx.strokeStyle = `rgba(251, 191, 36, ${0.22 + 0.18 * Math.sin(timeSec * 6)})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 5]);
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(targetNode.x, targetNode.y - 10);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    const auraAlpha = 0.24 + 0.16 * Math.sin(timeSec * (3 + gameState.bossStage * 2));
    ctx.strokeStyle = gameState.bossHitFlash > 0 ? "#5eead4" : stageColor;
    ctx.globalAlpha = auraAlpha;
    ctx.lineWidth = gameState.bossStage === 3 ? 4 : 3;
    ctx.beginPath();
    ctx.arc(gx, gy, 34, 0, Math.PI * 2);
    ctx.stroke();

    // Stage 2 & 3 secondary rotating shield arc
    if (gameState.bossStage >= 2) {
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(-timeSec * (gameState.bossStage === 3 ? 2.4 : 1.4));
      ctx.beginPath();
      ctx.arc(0, 0, 42, 0, Math.PI * 1.1);
      ctx.stroke();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  // Armored side wings/pylons
  ctx.fillStyle = gameState.bossHitFlash > 0 ? "#475569" : "#27272a";
  ctx.strokeStyle = isDefeated ? "#2dd4bf" : stageColor;
  ctx.lineWidth = 2;
  ctx.fillRect(gx - 30, gy - 10, 12, 22);
  ctx.strokeRect(gx - 30, gy - 10, 12, 22);
  ctx.fillRect(gx + 18, gy - 10, 12, 22);
  ctx.strokeRect(gx + 18, gy - 10, 12, 22);

  // Main obsidian-copper guardian body
  ctx.fillStyle = gameState.bossHitFlash > 0 ? "#e2e8f0" : "#1c1917";
  ctx.beginPath();
  ctx.moveTo(gx, gy - 24);
  ctx.lineTo(gx + 20, gy - 6);
  ctx.lineTo(gx + 14, gy + 18);
  ctx.lineTo(gx - 14, gy + 18);
  ctx.lineTo(gx - 20, gy - 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Magma eye / core visor
  ctx.fillStyle = isDefeated ? "#2dd4bf" : (gameState.bossStage === 3 ? "#fca5a5" : "#fde047");
  ctx.beginPath();
  ctx.arc(gx, gy - 2, 7, 0, Math.PI * 2);
  ctx.fill();

  // Boss label
  ctx.fillStyle = isDefeated ? "#5eead4" : "#fed7aa";
  ctx.font = "800 10px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(isDefeated ? "GUARDIAN DEFEATED" : `CORE GUARDIAN (S${gameState.bossStage})`, gx, gy - 32);
  ctx.textAlign = "left";
}

function drawSafeZones(timeSec) {
  if (gameState.safeZones.length === 0) {
    return;
  }

  const pulse = 0.55 + 0.25 * Math.sin(timeSec * 3);
  for (const sz of gameState.safeZones) {
    // Shelter floor pad
    ctx.fillStyle = "rgba(16, 185, 129, 0.08)";
    ctx.fillRect(sz.x, sz.y, sz.w, sz.h);

    ctx.strokeStyle = `rgba(45, 212, 191, ${pulse})`;
    ctx.lineWidth = 1.8;
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(sz.x, sz.y, sz.w, sz.h);
    ctx.setLineDash([]);

    // Safe Zone badge
    ctx.fillStyle = "rgba(6, 78, 59, 0.85)";
    ctx.fillRect(sz.x + 6, sz.y + sz.h - 20, 74, 15);
    ctx.fillStyle = "#6ee7b7";
    ctx.font = "800 9px 'Segoe UI', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(sz.label, sz.x + 11, sz.y + sz.h - 9);
  }
}

function drawEruptionZones(timeSec) {
  if (gameState.eruptionZones.length === 0) {
    return;
  }

  for (const zone of gameState.eruptionZones) {
    const { x, y, w, h, label, state, timeUntilErupt, timeUntilSafe } = zone;

    if (state === "safe") {
      ctx.fillStyle = "rgba(45, 212, 191, 0.05)";
      ctx.strokeStyle = "rgba(45, 212, 191, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.fillRect(x, y, w, h);
      ctx.strokeRect(x, y, w, h);

      ctx.fillStyle = "#94a3b8";
      ctx.font = "700 9.5px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`${label}`, x + w / 2, y + h / 2 - 4);
      ctx.fillStyle = "#5eead4";
      ctx.fillText(`SAFE (${timeUntilErupt.toFixed(1)}s)`, x + w / 2, y + h / 2 + 10);
      ctx.textAlign = "left";
    } else if (state === "warning") {
      const pulse = 0.22 + 0.16 * Math.sin(timeSec * 12);
      ctx.fillStyle = `rgba(245, 158, 11, ${pulse})`;
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2.2;
      ctx.fillRect(x, y, w, h);
      ctx.strokeRect(x, y, w, h);

      ctx.fillStyle = "#fde047";
      ctx.font = "800 10px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`! ERUPTION !`, x + w / 2, y + h / 2 - 4);
      ctx.fillText(`${timeUntilErupt.toFixed(1)}s`, x + w / 2, y + h / 2 + 10);
      ctx.textAlign = "left";
    } else {
      // Active erupting fissure zone (temporarily blocked)
      ctx.fillStyle = "rgba(239, 68, 68, 0.28)";
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 2.5;
      ctx.fillRect(x, y, w, h);
      ctx.strokeRect(x, y, w, h);

      // Animated magma/steam eruption plumes inside zone
      for (let i = 0; i < 3; i++) {
        const px = x + (w * (i + 1)) / 4;
        const progress = (timeSec * 1.6 + i * 0.33) % 1;
        const py = y + h - 18 - progress * (h - 24);
        const pr = 8 + progress * 10;
        ctx.fillStyle = `rgba(251, 146, 60, ${(1 - progress) * 0.65})`;
        ctx.beginPath();
        ctx.arc(px + Math.sin(timeSec * 9 + i) * 5, py, pr, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#fecaca";
      ctx.font = "800 10px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("BLOCKED", x + w / 2, y + h / 2 - 4);
      ctx.fillText(`CLEAR ${timeUntilSafe.toFixed(1)}s`, x + w / 2, y + h / 2 + 10);
      ctx.textAlign = "left";
    }
  }
}

function drawPressureChambers(timeSec) {
  if (gameState.pressureChambers.length === 0) {
    return;
  }

  for (const chamber of gameState.pressureChambers) {
    const p = Math.round(chamber.currentPressure);
    const state = getPressureState(p);
    const isCritical = state === "critical";
    const isWarning = state === "warning";

    // Chamber floor tint
    if (isCritical) {
      const pulse = 0.15 + 0.09 * Math.sin(timeSec * 8);
      ctx.fillStyle = `rgba(239, 68, 68, ${pulse})`;
    } else if (isWarning) {
      ctx.fillStyle = "rgba(245, 158, 11, 0.10)";
    } else {
      ctx.fillStyle = "rgba(45, 212, 191, 0.07)";
    }
    ctx.fillRect(chamber.x, chamber.y, chamber.w, chamber.h);

    // Chamber border
    ctx.strokeStyle = isCritical ? "#ef4444" : (isWarning ? "#f59e0b" : "#2a404b");
    ctx.lineWidth = isCritical ? 2.5 : (chamber.flashTimer > 0 ? 2.2 : 1.5);
    ctx.strokeRect(chamber.x, chamber.y, chamber.w, chamber.h);

    // Chamber status header & mini pressure bar
    const statusLabel = state.toUpperCase();
    const statusColor = isCritical ? "#fca5a5" : (isWarning ? "#fbbf24" : "#5eead4");

    ctx.fillStyle = "rgba(11, 17, 20, 0.88)";
    ctx.fillRect(chamber.x + 8, chamber.y + 6, chamber.w - 16, 22);

    ctx.fillStyle = statusColor;
    ctx.font = "700 10px 'Segoe UI', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`${chamber.label}: ${p}% ${statusLabel}`, chamber.x + 14, chamber.y + 20);

    // Mini pressure bar inside chamber header with 80% redline tick
    const barW = 54;
    const barX = chamber.x + chamber.w - barW - 14;
    const barY = chamber.y + 13;
    ctx.fillStyle = "#0b1317";
    ctx.fillRect(barX, barY, barW, 7);
    ctx.fillStyle = statusColor;
    ctx.fillRect(barX, barY, (barW * p) / 100, 7);
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(barX + barW * 0.8, barY - 1, 1.5, 9);

    // Clear warnings when approaching or at critical pressure
    if (isCritical) {
      ctx.fillStyle = "#ef4444";
      ctx.font = "800 10px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("! CRITICAL CHAMBER PRESSURE !", chamber.x + chamber.w / 2, chamber.y + chamber.h - 10);
      ctx.textAlign = "left";
    } else if (isWarning) {
      ctx.fillStyle = "#fbbf24";
      ctx.font = "700 10px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("APPROACHING CRITICAL", chamber.x + chamber.w / 2, chamber.y + chamber.h - 10);
      ctx.textAlign = "left";
    }
  }
}

function drawChamberNodeLinks(timeSec) {
  if (gameState.pressureChambers.length === 0) {
    return;
  }

  for (const solenoid of gameState.solenoids) {
    if (!solenoid.chamberId) {
      continue;
    }
    const chamber = gameState.pressureChambers.find((c) => c.id === solenoid.chamberId);
    if (!chamber) {
      continue;
    }

    const startX = chamber.x + chamber.w / 2;
    const startY = chamber.y + 28;
    const endX = solenoid.x;
    const endY = solenoid.y - 46;
    const state = getPressureState(chamber.currentPressure);

    ctx.strokeStyle =
      state === "critical"
        ? `rgba(239, 68, 68, ${0.55 + 0.3 * Math.sin(timeSec * 8)})`
        : state === "warning"
          ? "rgba(245, 158, 11, 0.55)"
          : "rgba(45, 212, 191, 0.45)";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Animated energy pulse traveling from chamber to active/completed node
    const isNodeDone = solenoid.pins.every((p) => p.locked);
    if (isNodeDone || solenoid === gameState.solenoids[gameState.activeSolenoidIndex]) {
      const flowT = (timeSec * 0.9) % 1;
      const fx = startX + (endX - startX) * flowT;
      const fy = startY + (endY - startY) * flowT;
      ctx.fillStyle = isNodeDone ? "#5eead4" : "#fbbf24";
      ctx.beginPath();
      ctx.arc(fx, fy, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawSteamCorridorArchitecture() {
  if (gameState.currentLevelIndex !== 1) {
    return;
  }

  const w = canvas.width;

  // Upper and lower basalt corridor retaining walls
  ctx.fillStyle = "rgba(15, 24, 30, 0.88)";
  ctx.fillRect(0, 215, w, 24);
  ctx.fillRect(0, 442, w, 26);

  ctx.strokeStyle = "#334752";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 239);
  ctx.lineTo(w, 239);
  ctx.moveTo(0, 442);
  ctx.lineTo(w, 442);
  ctx.stroke();

  // Subtle industrial corridor floor guide lines
  ctx.strokeStyle = "rgba(245, 158, 11, 0.16)";
  ctx.setLineDash([12, 10]);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(40, 345);
  ctx.lineTo(w - 40, 345);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawHazardVents(timeSec) {
  for (const vent of gameState.hazardVents) {
    const { x, y, hazardRadius, state, timeUntilRelease, timeUntilClear } = vent;

    // Base industrial grate
    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = state === "warning" ? "#f59e0b" : (state === "erupting" ? "#ef4444" : "#475569");
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, y, 22, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (state === "idle") {
      // Visible countdown until next steam release
      ctx.fillStyle = "rgba(15, 23, 42, 0.8)";
      ctx.fillRect(x - 38, y + 14, 76, 16);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "700 10px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`STEAM IN ${timeUntilRelease.toFixed(1)}s`, x, y + 25);
      ctx.textAlign = "left";
    } else if (state === "warning") {
      const pulse = 0.45 + 0.45 * Math.sin(timeSec * 12);
      ctx.strokeStyle = `rgba(245, 158, 11, ${pulse})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(x, y, hazardRadius, hazardRadius * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Rising pre-release warning sparks
      for (let i = 0; i < 3; i++) {
        const sparkY = y - ((timeSec * 45 + i * 18) % 42);
        const sparkX = x + Math.sin(timeSec * 8 + i * 2) * 8;
        ctx.fillStyle = "rgba(251, 191, 36, 0.75)";
        ctx.beginPath();
        ctx.arc(sparkX, sparkY, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#fbbf24";
      ctx.font = "800 11px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`! RELEASE ${timeUntilRelease.toFixed(1)}s !`, x, y - 24);
      ctx.textAlign = "left";
    } else if (state === "erupting") {
      // Unsafe hazard zone ring
      ctx.fillStyle = "rgba(239, 68, 68, 0.20)";
      ctx.strokeStyle = "rgba(248, 113, 113, 0.8)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(x, y, hazardRadius, hazardRadius * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Tall pressurized steam jet column
      const jetGrad = ctx.createLinearGradient(x, y, x, y - 165);
      jetGrad.addColorStop(0, "rgba(226, 248, 250, 0.88)");
      jetGrad.addColorStop(0.6, "rgba(186, 230, 253, 0.50)");
      jetGrad.addColorStop(1, "rgba(186, 230, 253, 0)");
      ctx.fillStyle = jetGrad;

      const wobble = Math.sin(timeSec * 18 + x) * 4;
      ctx.beginPath();
      ctx.moveTo(x - 14, y);
      ctx.lineTo(x - 28 + wobble, y - 165);
      ctx.lineTo(x + 28 + wobble, y - 165);
      ctx.lineTo(x + 14, y);
      ctx.closePath();
      ctx.fill();

      // Animated rising steam puffs inside the column
      for (let i = 0; i < 4; i++) {
        const progress = (timeSec * 1.4 + i * 0.25) % 1;
        const puffY = y - 14 - progress * 135;
        const puffR = 9 + progress * 12;
        ctx.fillStyle = `rgba(241, 245, 249, ${(1 - progress) * 0.45})`;
        ctx.beginPath();
        ctx.arc(x + Math.sin(timeSec * 7 + i) * 7, puffY, puffR, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#fca5a5";
      ctx.font = "800 11px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`UNSAFE (${timeUntilClear.toFixed(1)}s)`, x, y + 26);
      ctx.textAlign = "left";
    }
  }
}

function renderScene() {
  const t = gameState.elapsedAnimationTime;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawSkyAndMountains(t);
  drawRockyBasinGround();
  drawSteamCorridorArchitecture();
  drawGeothermalCoreEnvironment(t);
  drawBossArena(t);
  drawPressureChambers(t);
  drawSafeZones(t);
  drawEruptionZones(t);
  drawThermalCracks(t);

  for (const pool of GEOTHERMAL_POOLS) {
    drawGeothermalPool(pool, t);
  }

  drawSteamVents(t);
  drawSteamParticles();
  drawChamberNodeLinks(t);
  drawNodeConnections(t);
  drawHazardVents(t);

  for (let i = 0; i < gameState.solenoids.length; i++) {
    drawSolenoidMachine(gameState.solenoids[i], i, t);
  }

  drawPulseAndPinEffects();
  drawCoreGuardian(t);
  drawPlayerCharacter(gameState.player, t);
  drawAtmosphericOverlay();
  drawNetworkProgressBar();
  drawBossStageTransition();
  drawRhythmicTimingBar();
  drawFeedbackMessage();
}

// ---------------------------------------------------------
// Update Loop
// ---------------------------------------------------------
function updatePressureChambers(dt) {
  if (gameState.pressureChambers.length === 0) {
    return;
  }

  for (const chamber of gameState.pressureChambers) {
    if (chamber.flashTimer > 0) {
      chamber.flashTimer = Math.max(0, chamber.flashTimer - dt);
    }

    // Check if all nodes linked to this chamber are activated
    const linkedNodes = gameState.solenoids.filter((s) => s.chamberId === chamber.id);
    const allLinkedLocked = linkedNodes.length > 0 && linkedNodes.every((s) => s.pins.every((p) => p.locked));

    if (chamber.stabilizeTimer > 0) {
      chamber.stabilizeTimer = Math.max(0, chamber.stabilizeTimer - dt);
    } else if (allLinkedLocked) {
      // Stabilize completed chamber gradually toward safe baseline
      chamber.currentPressure += (chamber.basePressure - chamber.currentPressure) * Math.min(1, dt * 0.9);
    } else {
      // Gentle independent geothermal surge + stabilization wave
      const wave = Math.sin(gameState.elapsedAnimationTime * chamber.surgeSpeed + chamber.phase);
      const driftRate = wave > 0 ? 4.2 * wave : 2.8 * wave;
      chamber.currentPressure = clampPressure(chamber.currentPressure + driftRate * dt);
    }

    const chamberState = getPressureState(chamber.currentPressure);

    // Check if the player is inside this pressure chamber
    const px = gameState.player.x;
    const py = gameState.player.y;
    const inside =
      px >= chamber.x &&
      px <= chamber.x + chamber.w &&
      py >= chamber.y &&
      py <= chamber.y + chamber.h;

    if (inside) {
      if (chamberState === "critical") {
        gameState.pressure = clampPressure(gameState.pressure + 6.5 * dt);
        gameState.pulseCooldownTimer = Math.max(gameState.pulseCooldownTimer, 0.25);
        if (gameState.playerHazardFlash <= 0) {
          gameState.playerHazardFlash = 0.5;
          showFeedback(`Critical! ${chamber.label} Overpressurized`, "#f87171");
        }
      } else if (chamberState === "safe") {
        // Safe chamber helps vent central pressure slightly faster
        gameState.pressure = Math.max(PRESSURE_VENT_FLOOR, clampPressure(gameState.pressure - 2.0 * dt));
      }
    }
  }
}

function updateCoreSurgeChallenge(dt) {
  const level = LEVELS[gameState.currentLevelIndex];
  if (!level.hasBoss) {
    return;
  }

  gameState.coreSurgeTimer -= dt;
  if (gameState.coreSurgeTimer <= 0) {
    gameState.coreSurgeTimer = Math.max(10.0, 15.0 - gameState.bossStage * 1.5);
    gameState.coreSurgeFlash = 1.0;

    if (isPlayerInSafeZone()) {
      showFeedback("Core Surge Blocked by Safe Zone!", "#2dd4bf");
    } else {
      gameState.pressure = clampPressure(gameState.pressure + 15);
      gameState.playerHazardFlash = 0.7;
      showFeedback("Hit by Core Surge! Seek Safe Zone!", "#f87171");
    }
  }
}

function updateEruptionControlStages(dt) {
  const level = LEVELS[gameState.currentLevelIndex];
  if (!level.hasEruptionControl) {
    return;
  }

  // Cycle through 3 eruption stages every 14 seconds
  const stageCycle = Math.floor((gameState.elapsedAnimationTime / 14) % 3) + 1;
  gameState.eruptionStage = stageCycle;

  if (gameState.eruptionStage !== gameState.lastAnnouncedStage) {
    gameState.lastAnnouncedStage = gameState.eruptionStage;
    if (gameState.eruptionStage === 2) {
      showFeedback("STAGE 2 WARNING — THERMAL SURGE!", "#fbbf24");
    } else if (gameState.eruptionStage === 3) {
      showFeedback("STAGE 3 WARNING — PEAK ERUPTION!", "#f87171");
    } else {
      showFeedback("STAGE 1 — TREMOR EASING", "#2dd4bf");
    }
  }

  // Higher stages add gentle thermal pressure unless stabilization is high
  if (gameState.stabilization < 85 && gameState.eruptionStage > 1) {
    const stageDrift = gameState.eruptionStage === 3 ? 1.4 : 0.7;
    gameState.pressure = clampPressure(gameState.pressure + stageDrift * dt);
  }
}

function updateEruptionZones() {
  for (const zone of gameState.eruptionZones) {
    const eruptStart = zone.safeDuration + zone.warningDuration;
    const totalCycle = eruptStart + zone.eruptDuration;
    const cycleTime = (gameState.elapsedAnimationTime + zone.offset) % totalCycle;

    if (cycleTime < zone.safeDuration) {
      zone.state = "safe";
      zone.timeUntilErupt = eruptStart - cycleTime;
      zone.timeUntilSafe = 0;
    } else if (cycleTime < eruptStart) {
      zone.state = "warning";
      zone.timeUntilErupt = eruptStart - cycleTime;
      zone.timeUntilSafe = 0;
    } else {
      zone.state = "erupting";
      zone.timeUntilErupt = 0;
      zone.timeUntilSafe = totalCycle - cycleTime;
    }
  }
}

function handleEruptionZoneContact() {
  const px = gameState.player.x;
  const py = gameState.player.y;
  const r = gameState.player.radius * 0.6;

  for (const zone of gameState.eruptionZones) {
    if (zone.state !== "erupting") {
      continue;
    }
    const inside =
      px + r > zone.x &&
      px - r < zone.x + zone.w &&
      py + r > zone.y &&
      py - r < zone.y + zone.h;

    if (inside) {
      // Push player horizontally to nearest safe side of the eruption zone
      const distLeft = Math.abs(px - zone.x);
      const distRight = Math.abs(zone.x + zone.w - px);
      gameState.player.x = distLeft < distRight ? zone.x - r - 4 : zone.x + zone.w + r + 4;

      if (gameState.hazardCooldownTimer <= 0) {
        gameState.hazardCooldownTimer = 0.85;
        gameState.playerHazardFlash = 0.7;
        gameState.pressure = clampPressure(gameState.pressure + 15);
        gameState.pulseCooldownTimer = 0.45;
        showFeedback("Eruption Zone! Move to Safe Ground", "#f87171");
      }
      return;
    }
  }
}

function updateHazardVents() {
  for (const vent of gameState.hazardVents) {
    const releaseStart = vent.idleDuration + vent.warningDuration;
    const totalCycle = releaseStart + vent.eruptDuration;
    const cycleTime = (gameState.elapsedAnimationTime + vent.offset) % totalCycle;

    if (cycleTime < vent.idleDuration) {
      vent.state = "idle";
      vent.timeUntilRelease = releaseStart - cycleTime;
      vent.timeUntilClear = 0;
    } else if (cycleTime < releaseStart) {
      vent.state = "warning";
      vent.timeUntilRelease = releaseStart - cycleTime;
      vent.timeUntilClear = 0;
    } else {
      vent.state = "erupting";
      vent.timeUntilRelease = 0;
      vent.timeUntilClear = totalCycle - cycleTime;
    }
  }
}

function handleUnsafeSteamContact() {
  for (const vent of gameState.hazardVents) {
    if (vent.state !== "erupting") {
      continue;
    }
    const dx = gameState.player.x - vent.x;
    const dy = gameState.player.y - vent.y;
    const dist = Math.hypot(dx, dy);
    const minSafeDist = vent.hazardRadius + gameState.player.radius * 0.5;

    if (dist < minSafeDist) {
      // Gently push player out of the unsafe steam zone
      const angle = dist > 0.01 ? Math.atan2(dy, dx) : Math.PI;
      gameState.player.x = Math.max(45, Math.min(canvas.width - 45, vent.x + Math.cos(angle) * (minSafeDist + 6)));
      gameState.player.y = Math.max(255, Math.min(426, vent.y + Math.sin(angle) * (minSafeDist + 6)));

      if (gameState.hazardCooldownTimer <= 0) {
        gameState.hazardCooldownTimer = 0.85;
        gameState.playerHazardFlash = 0.7;
        gameState.pressure = clampPressure(gameState.pressure + 12);
        gameState.pulseCooldownTimer = 0.45;
        showFeedback("Unsafe Steam Area! Wait to Clear", "#f87171");
      }
      return;
    }
  }
}

function triggerLevelFailure(reasonText) {
  const level = LEVELS[gameState.currentLevelIndex];
  gameState.isRunning = false;
  gameState.levelFailed = true;
  statusBadge.textContent = `LEVEL ${level.id} FAILED`;
  failTitle.textContent = `LEVEL ${level.id} FAILED`;
  failReason.textContent = reasonText;
  retryLevelBtn.textContent = `Restart Level ${level.id}`;
  levelFailOverlay.classList.remove("hidden");
}

function updatePlayerMovement(dt) {
  let dx = 0;
  let dy = 0;

  if (gameState.keysPressed["ArrowLeft"] || gameState.keysPressed["KeyA"]) dx -= 1;
  if (gameState.keysPressed["ArrowRight"] || gameState.keysPressed["KeyD"]) dx += 1;
  if (gameState.keysPressed["ArrowUp"] || gameState.keysPressed["KeyW"]) dy -= 1;
  if (gameState.keysPressed["ArrowDown"] || gameState.keysPressed["KeyS"]) dy += 1;

  if (dx === 0 && dy === 0) {
    return;
  }

  const len = Math.hypot(dx, dy);
  const moveX = (dx / len) * gameState.player.speed * dt;
  const moveY = (dy / len) * gameState.player.speed * dt;

  const minY = gameState.currentLevelIndex === 1 ? 255 : 240;
  const maxY = gameState.currentLevelIndex === 1 ? 426 : 475;

  const candidateX = Math.max(45, Math.min(canvas.width - 45, gameState.player.x + moveX));
  const candidateY = Math.max(minY, Math.min(maxY, gameState.player.y + moveY));

  // Block movement through active erupting steam vents
  for (const vent of gameState.hazardVents) {
    if (vent.state !== "erupting") {
      continue;
    }
    const dist = Math.hypot(candidateX - vent.x, candidateY - vent.y);
    if (dist < vent.hazardRadius + gameState.player.radius * 0.5) {
      gameState.playerHazardFlash = 0.5;
      showFeedback("Unsafe Steam Area! Wait to Clear", "#f87171");
      return;
    }
  }

  // Block movement through active erupting fissure zones
  const r = gameState.player.radius * 0.6;
  for (const zone of gameState.eruptionZones) {
    if (zone.state !== "erupting") {
      continue;
    }
    if (
      candidateX + r > zone.x &&
      candidateX - r < zone.x + zone.w &&
      candidateY + r > zone.y &&
      candidateY - r < zone.y + zone.h
    ) {
      gameState.playerHazardFlash = 0.5;
      showFeedback("Eruption Blocked! Wait for Clear", "#f87171");
      return;
    }
  }

  gameState.player.x = candidateX;
  gameState.player.y = candidateY;
}

function update(dt) {
  gameState.elapsedAnimationTime += dt;
  updateEruptionZones();
  updateHazardVents();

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

  // Update solenoid animations
  for (const s of gameState.solenoids) {
    if (s.plungerAnim > 0) {
      s.plungerAnim = Math.max(0, s.plungerAnim - dt * 3.8);
    }
    if (s.coilFlash > 0) {
      s.coilFlash = Math.max(0, s.coilFlash - dt * 2.8);
    }
    if (s.wrongFlash > 0) {
      s.wrongFlash = Math.max(0, s.wrongFlash - dt * 2.5);
    }
    for (const pin of s.pins) {
      if (pin.lockFlash > 0) {
        pin.lockFlash = Math.max(0, pin.lockFlash - dt * 2.2);
      }
    }
  }

  // Update pulse rings
  for (let i = gameState.pulseRings.length - 1; i >= 0; i--) {
    const ring = gameState.pulseRings[i];
    ring.radius += 155 * dt;
    ring.alpha -= 2.1 * dt;
    if (ring.alpha <= 0 || ring.radius >= ring.maxRadius) {
      gameState.pulseRings.splice(i, 1);
    }
  }

  // Update pin-lock particle effects
  for (let i = gameState.pinEffects.length - 1; i >= 0; i--) {
    const fx = gameState.pinEffects[i];
    fx.x += fx.vx * dt;
    fx.y += fx.vy * dt;
    fx.vy += 90 * dt;
    fx.life -= dt;
    if (fx.life <= 0) {
      gameState.pinEffects.splice(i, 1);
    }
  }

  // Update feedback timer & miss flash timer
  if (gameState.feedback.timer > 0) {
    gameState.feedback.timer = Math.max(0, gameState.feedback.timer - dt);
  }
  if (gameState.missFlashTimer > 0) {
    gameState.missFlashTimer = Math.max(0, gameState.missFlashTimer - dt);
  }
  if (gameState.hazardCooldownTimer > 0) {
    gameState.hazardCooldownTimer = Math.max(0, gameState.hazardCooldownTimer - dt);
  }
  if (gameState.playerHazardFlash > 0) {
    gameState.playerHazardFlash = Math.max(0, gameState.playerHazardFlash - dt);
  }
  if (gameState.bossHitFlash > 0) {
    gameState.bossHitFlash = Math.max(0, gameState.bossHitFlash - dt);
  }
  if (gameState.bossTransitionTimer > 0) {
    gameState.bossTransitionTimer = Math.max(0, gameState.bossTransitionTimer - dt);
  }
  if (gameState.coreSurgeFlash > 0) {
    gameState.coreSurgeFlash = Math.max(0, gameState.coreSurgeFlash - dt * 1.8);
  }

  // Dramatic Final Victory Sequence countdown -> reveal Victory screen
  if (gameState.victorySequenceTimer > 0) {
    gameState.victorySequenceTimer = Math.max(0, gameState.victorySequenceTimer - dt);
    if (Math.random() < 0.35) {
      const c = LEVELS[4].coreCenter;
      spawnPinActivationEffect(
        c.x + (Math.random() * 140 - 70),
        c.y - 20 + (Math.random() * 80 - 40),
        Math.random() < 0.5 ? "#2dd4bf" : "#fde047"
      );
    }
    if (gameState.victorySequenceTimer === 0) {
      completeTitle.textContent = "VICTORY! GUARDIAN DEFEATED";
      levelCompleteStats.textContent =
        `3 / 3 Boss Stages Cleared, 4 / 4 Nodes Activated & Core 100% Stabilized! Final Score: ${gameState.score}.`;
      renderVictoryAchievements();
      nextLevelBtn.textContent = "Play Again (Lvl 1)";
      restartLevelBtn.textContent = "Restart Level 5";
      levelSelectBtn.classList.remove("hidden");
      levelCompleteOverlay.classList.remove("hidden");
    }
  }

  // Animate boss arena embers
  for (const ember of gameState.arenaEmbers) {
    ember.y -= ember.vy * dt;
    ember.x += Math.sin(gameState.elapsedAnimationTime * 2.5 + ember.phase) * 12 * dt;
    if (ember.y < 210) {
      ember.y = 480;
      ember.x = 90 + Math.random() * 780;
    }
  }

  // Active gameplay ticks
  if (gameState.isRunning) {
    updatePlayerMovement(dt);
    updateEruptionControlStages(dt);
    updateCoreSurgeChallenge(dt);
    updatePressureChambers(dt);
    handleEruptionZoneContact();
    handleUnsafeSteamContact();
    gameState.rhythmPhase += gameState.rhythmSpeed * dt;
    gameState.remainingTime = Math.max(0, gameState.remainingTime - dt);

    // Gradually vent pressure over time after a brief post-pulse cooldown
    if (gameState.pulseCooldownTimer > 0) {
      gameState.pulseCooldownTimer = Math.max(0, gameState.pulseCooldownTimer - dt);
    } else if (gameState.pressure > PRESSURE_VENT_FLOOR) {
      gameState.pressure = Math.max(
        PRESSURE_VENT_FLOOR,
        clampPressure(gameState.pressure - 5.5 * dt)
      );
    }

    // Smooth visual interpolation for the pressure gauge
    gameState.displayPressure += (gameState.pressure - gameState.displayPressure) * Math.min(1, dt * 10);

    if (gameState.pressure >= MAX_PRESSURE) {
      triggerLevelFailure("Central pressure reached 100% critical overpressure.");
    } else if (gameState.remainingTime <= 0) {
      triggerLevelFailure("Time expired before all nodes were stabilized.");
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
// Input & Button Event Handlers
// ---------------------------------------------------------
window.addEventListener("keydown", (event) => {
  gameState.keysPressed[event.code] = true;

  if (event.code === "Space") {
    event.preventDefault();
    if (!event.repeat) {
      triggerSolenoidPulse();
    }
  }
});

window.addEventListener("keyup", (event) => {
  gameState.keysPressed[event.code] = false;
});

window.addEventListener("blur", () => {
  gameState.keysPressed = {};
});

canvas.addEventListener("pointerdown", (event) => {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const clickX = (event.clientX - rect.left) * scaleX;
  const clickY = (event.clientY - rect.top) * scaleY;

  // If the player clicked near an unlocked solenoid, select and pulse it
  let targetIndex = gameState.activeSolenoidIndex;
  for (let i = 0; i < gameState.solenoids.length; i++) {
    const s = gameState.solenoids[i];
    const isAlreadyLocked = s.pins.every((p) => p.locked);
    const dist = Math.hypot(clickX - s.x, clickY - s.y);
    if (!isAlreadyLocked && dist <= 48) {
      targetIndex = i;
      break;
    }
  }

  triggerSolenoidPulse(targetIndex);
});

function renderVictoryAchievements() {
  const achievements = ["Guardian Defeated", "Core 100% Stabilized"];
  if (gameState.completedLevels.size >= 5) {
    achievements.push("5-Sector Master");
  }
  if (gameState.score >= 2500) {
    achievements.push("Precision Operator");
  }
  if (gameState.pressure < 70) {
    achievements.push("Cool Under Pressure");
  }

  victoryAchievements.innerHTML = achievements
    .map((label) => `<span class="achievement-chip">\u2605 ${label}</span>`)
    .join("");
  victoryAchievements.classList.remove("hidden");
}

function renderLevelSelectGrid() {
  levelSelectGrid.innerHTML = "";
  LEVELS.forEach((level, idx) => {
    const isCompleted = gameState.completedLevels.has(idx);
    const isUnlocked = idx <= gameState.unlockedLevelIndex;
    const statusClass = isCompleted ? "completed" : (isUnlocked ? "unlocked" : "locked");
    const badgeText = isCompleted ? "COMPLETED \u2713" : (isUnlocked ? "PLAYABLE" : "LOCKED");

    const card = document.createElement("button");
    card.type = "button";
    card.className = `level-card ${statusClass}`;
    card.innerHTML =
      `<span class="level-card-title">Level ${level.id}: ${level.name}</span>` +
      `<span class="level-card-sub">${level.solenoids.length} Solenoids &bull; ${level.timeLimit}s</span>` +
      `<span class="level-card-badge ${statusClass}">${badgeText}</span>`;

    card.addEventListener("click", () => {
      if (!isUnlocked) {
        showFeedback(`Complete Level ${idx} or Click Unlock All`, "#fbbf24");
        return;
      }
      levelSelectOverlay.classList.add("hidden");
      switchToLevel(idx, false);
    });

    levelSelectGrid.appendChild(card);
  });
}

function openLevelSelectModal() {
  gameState.isRunning = false;
  renderLevelSelectGrid();
  levelSelectOverlay.classList.remove("hidden");
}

function startCurrentLevel() {
  if (gameState.remainingTime <= 0 || gameState.levelCompleted || gameState.levelFailed) {
    gameState.score = 0;
    loadLevel(gameState.currentLevelIndex);
  }
  const level = LEVELS[gameState.currentLevelIndex];
  levelIntroOverlay.classList.add("hidden");
  levelCompleteOverlay.classList.add("hidden");
  levelFailOverlay.classList.add("hidden");
  levelSelectOverlay.classList.add("hidden");
  gameState.isRunning = true;
  const statusVerb = level.requireNodeSequence ? "ACTIVATE NODES IN ORDER" : "ACTIVATE 3 LOCKS";
  statusBadge.textContent = `LEVEL ${level.id}: ${level.name.toUpperCase()} — ${statusVerb}`;
  updateHUD();
}

function switchToLevel(levelIndex, autoStart = false) {
  gameState.isRunning = false;
  if (levelIndex === 0) {
    gameState.score = 0;
  }
  loadLevel(levelIndex);
  levelCompleteOverlay.classList.add("hidden");
  levelFailOverlay.classList.add("hidden");
  levelSelectOverlay.classList.add("hidden");
  victoryAchievements.classList.add("hidden");

  if (autoStart) {
    startCurrentLevel();
  } else {
    levelIntroOverlay.classList.remove("hidden");
    statusBadge.textContent = "READY — PRESS START GAME";
  }
}

startBtn.addEventListener("click", () => {
  startCurrentLevel();
  startBtn.blur();
});

beginLevelBtn.addEventListener("click", () => {
  startCurrentLevel();
  beginLevelBtn.blur();
});

restartBtn.addEventListener("click", () => {
  gameState.score = 0;
  switchToLevel(gameState.currentLevelIndex, false);
  restartBtn.blur();
});

restartLevelBtn.addEventListener("click", () => {
  gameState.score = 0;
  switchToLevel(gameState.currentLevelIndex, true);
  restartLevelBtn.blur();
});

retryLevelBtn.addEventListener("click", () => {
  gameState.score = 0;
  switchToLevel(gameState.currentLevelIndex, true);
  retryLevelBtn.blur();
});

levelSelectBtn.addEventListener("click", () => {
  levelCompleteOverlay.classList.add("hidden");
  openLevelSelectModal();
  levelSelectBtn.blur();
});

openLevelSelectBtn.addEventListener("click", () => {
  openLevelSelectModal();
  openLevelSelectBtn.blur();
});

closeLevelSelectBtn.addEventListener("click", () => {
  levelSelectOverlay.classList.add("hidden");
  closeLevelSelectBtn.blur();
});

unlockAllBtn.addEventListener("click", () => {
  gameState.unlockedLevelIndex = LEVELS.length - 1;
  renderLevelSelectGrid();
  unlockAllBtn.blur();
});

muteBtn.addEventListener("click", () => {
  SoundEngine.muted = !SoundEngine.muted;
  muteBtn.setAttribute("aria-pressed", String(SoundEngine.muted));
  muteBtn.innerHTML = SoundEngine.muted ? "&#128263; Muted" : "&#128266; Sound";
  muteBtn.blur();
});

nextLevelBtn.addEventListener("click", () => {
  const nextIndex = (gameState.currentLevelIndex + 1) % 5;
  switchToLevel(nextIndex, true);
  nextLevelBtn.blur();
});

selectLevel1Btn.addEventListener("click", () => {
  switchToLevel(0, false);
  selectLevel1Btn.blur();
});

selectLevel2Btn.addEventListener("click", () => {
  switchToLevel(1, false);
  selectLevel2Btn.blur();
});

selectLevel3Btn.addEventListener("click", () => {
  switchToLevel(2, false);
  selectLevel3Btn.blur();
});

selectLevel4Btn.addEventListener("click", () => {
  switchToLevel(3, false);
  selectLevel4Btn.blur();
});

selectLevel5Btn.addEventListener("click", () => {
  switchToLevel(4, false);
  selectLevel5Btn.blur();
});

// ---------------------------------------------------------
// Initialize Game
// ---------------------------------------------------------
initSteamParticles();
loadLevel(0);
renderScene();
requestAnimationFrame(gameLoop);
