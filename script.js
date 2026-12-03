/*************************************************************************
 * KONFIGURASI PAPAN LUDO 15x15 & DATA PEMAIN
 *************************************************************************/
const PLAYERS_CONFIG = [
  {
    id: 0,
    name: 'Merah',
    color: '#E53935',
    darkColor: '#B71C1C',
    lightBg: '#FFEBEE',
    startIndex: 0, // (1,6)
    yardOrigin: { x: 0, y: 0 },
    yardSpots: [
      { x: 1.85, y: 1.85 },
      { x: 4.15, y: 1.85 },
      { x: 1.85, y: 4.15 },
      { x: 4.15, y: 4.15 }
    ],
    homeCol: [
      { x: 1, y: 7 }, { x: 2, y: 7 }, { x: 3, y: 7 }, { x: 4, y: 7 }, { x: 5, y: 7 }
    ],
    finishSpot: { x: 6.45, y: 7.5 }
  },
  {
    id: 1,
    name: 'Hijau',
    color: '#43A047',
    darkColor: '#1B5E20',
    lightBg: '#E8F5E9',
    startIndex: 13, // (8,1)
    yardOrigin: { x: 9, y: 0 },
    yardSpots: [
      { x: 10.85, y: 1.85 },
      { x: 13.15, y: 1.85 },
      { x: 10.85, y: 4.15 },
      { x: 13.15, y: 4.15 }
    ],
    homeCol: [
      { x: 7, y: 1 }, { x: 7, y: 2 }, { x: 7, y: 3 }, { x: 7, y: 4 }, { x: 7, y: 5 }
    ],
    finishSpot: { x: 7.5, y: 6.45 }
  },
  {
    id: 2,
    name: 'Kuning',
    color: '#FBC02D',
    darkColor: '#F57F17',
    lightBg: '#FFFDE7',
    startIndex: 26, // (13,8)
    yardOrigin: { x: 9, y: 9 },
    yardSpots: [
      { x: 10.85, y: 10.85 },
      { x: 13.15, y: 10.85 },
      { x: 10.85, y: 13.15 },
      { x: 13.15, y: 13.15 }
    ],
    homeCol: [
      { x: 13, y: 7 }, { x: 12, y: 7 }, { x: 11, y: 7 }, { x: 10, y: 7 }, { x: 9, y: 7 }
    ],
    finishSpot: { x: 8.55, y: 7.5 }
  },
  {
    id: 3,
    name: 'Biru',
    color: '#1E88E5',
    darkColor: '#0D47A1',
    lightBg: '#E3F2FD',
    startIndex: 39, // (6,13)
    yardOrigin: { x: 0, y: 9 },
    yardSpots: [
      { x: 1.85, y: 10.85 },
      { x: 4.15, y: 10.85 },
      { x: 1.85, y: 13.15 },
      { x: 4.15, y: 13.15 }
    ],
    homeCol: [
      { x: 7, y: 13 }, { x: 7, y: 12 }, { x: 7, y: 11 }, { x: 7, y: 10 }, { x: 7, y: 9 }
    ],
    finishSpot: { x: 7.5, y: 8.55 }
  }
];

// 52 Petak Jalur Keliling (Searah Jarum Jam)
const MAIN_TRACK = [
  // Merah -> atas
  { x: 1, y: 6 }, { x: 2, y: 6 }, { x: 3, y: 6 }, { x: 4, y: 6 }, { x: 5, y: 6 },
  { x: 6, y: 5 }, { x: 6, y: 4 }, { x: 6, y: 3 }, { x: 6, y: 2 }, { x: 6, y: 1 }, { x: 6, y: 0 },
  { x: 7, y: 0 }, { x: 8, y: 0 },
  // Hijau -> kanan
  { x: 8, y: 1 }, { x: 8, y: 2 }, { x: 8, y: 3 }, { x: 8, y: 4 }, { x: 8, y: 5 },
  { x: 9, y: 6 }, { x: 10, y: 6 }, { x: 11, y: 6 }, { x: 12, y: 6 }, { x: 13, y: 6 }, { x: 14, y: 6 },
  { x: 14, y: 7 }, { x: 14, y: 8 },
  // Kuning -> bawah
  { x: 13, y: 8 }, { x: 12, y: 8 }, { x: 11, y: 8 }, { x: 10, y: 8 }, { x: 9, y: 8 },
  { x: 8, y: 9 }, { x: 8, y: 10 }, { x: 8, y: 11 }, { x: 8, y: 12 }, { x: 8, y: 13 }, { x: 8, y: 14 },
  { x: 7, y: 14 }, { x: 6, y: 14 },
  // Biru -> kiri
  { x: 6, y: 13 }, { x: 6, y: 12 }, { x: 6, y: 11 }, { x: 6, y: 10 }, { x: 6, y: 9 },
  { x: 5, y: 8 }, { x: 4, y: 8 }, { x: 3, y: 8 }, { x: 2, y: 8 }, { x: 1, y: 8 }, { x: 0, y: 8 },
  { x: 0, y: 7 }, { x: 0, y: 6 }
];

// 8 Petak Aman (4 start + 4 bintang klasik)
const SAFE_INDICES = new Set([0, 8, 13, 21, 26, 34, 39, 47]);

// 4 Petak Misteri (?) diacak setiap awal game (2 per 3 kolom/baris, maks 1 per kolom/baris, bukan di petak berwarna/bintang)
let mysteryIndices = new Set();

function generateRandomMysteryTiles() {
  // 4 lengan papan (masing-masing terdiri dari 3 kolom/baris)
  const arms = [
    { lanes: new Map([[6, []], [7, []], [8, []]]), match: c => c.x <= 5, key: c => c.y }, // Kiri
    { lanes: new Map([[6, []], [7, []], [8, []]]), match: c => c.y <= 5, key: c => c.x }, // Atas
    { lanes: new Map([[6, []], [7, []], [8, []]]), match: c => c.x >= 9, key: c => c.y }, // Kanan
    { lanes: new Map([[6, []], [7, []], [8, []]]), match: c => c.y >= 9, key: c => c.x }  // Bawah
  ];

  MAIN_TRACK.forEach((cell, idx) => {
    if (SAFE_INDICES.has(idx)) return; // Tidak boleh di petak start berwarna atau bintang
    const arm = arms.find(a => a.match(cell));
    if (arm) {
      arm.lanes.get(arm.key(cell)).push(idx);
    }
  });

  const selected = new Set();
  arms.forEach((arm) => {
    const nonEmptyLanes = Array.from(arm.lanes.values()).filter(list => list.length > 0);
    // Acak urutan 3 kolom/baris lalu ambil 2 berbeda -> masing-masing maksimal 1 tile misteri
    for (let i = nonEmptyLanes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [nonEmptyLanes[i], nonEmptyLanes[j]] = [nonEmptyLanes[j], nonEmptyLanes[i]];
    }
    for (let k = 0; k < 2 && k < nonEmptyLanes.length; k++) {
      const candidates = nonEmptyLanes[k];
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      selected.add(pick);
    }
  });

  return selected;
}

// Posisi titik dadu (pips) pada grid 3x3 (index 0..8)
const DICE_PIPS = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8]
};

/*************************************************************************
 * STATE PERMAINAN
 *************************************************************************/
let gameState = {
  currentPlayer: 0,
  turnSeq: 0, // Naik +1 setiap giliran berpindah ke pemain berikutnya (4 = 1 putaran penuh)
  phase: 'WAIT_ROLL', // WAIT_ROLL | ROLLING | SELECT_TOKEN | ANIMATING | EVENT_MODAL | GAME_OVER
  diceValue: 1,
  consecutiveSixes: 0,
  validTokenIds: [],
  players: [], // { id, isBot, tokens: [{ id, playerId, steps, frozenUntilTurn, shieldUntilTurn }] }
  winner: null
};

// State animasi langkah pion
let moveAnim = null;

// State popup event misteri
let activeEvent = null;

const ROLL_TIMEOUT_MS = 10000;
const SELECT_TIMEOUT_MS = 30000;

let botTimer = null;
let rollInterval = null;
let turnTimerInterval = null;
let turnTimerDeadline = 0;
let turnTimerDuration = 0;
let eventTimer = null;
let eventSpinInterval = null;
let eventSpinTimer = null;
let p5Instance = null;
let cellSize = 40;
let renderedTokenPositions = []; // Disimpan tiap frame untuk hit-testing klik yang akurat

/*************************************************************************
 * INISIALISASI & RESET GAME
 *************************************************************************/
function initGame(preserveBotSettings = false) {
  clearTimeout(botTimer);
  clearInterval(rollInterval);
  clearTurnTimer();
  clearTimeout(eventTimer);
  clearInterval(eventSpinInterval);
  clearTimeout(eventSpinTimer);
  moveAnim = null;
  activeEvent = null;

  const prevBots = preserveBotSettings
    ? gameState.players.map(p => p.isBot)
    : [false, false, false, false];

  gameState = {
    currentPlayer: 0,
    turnSeq: 0,
    phase: 'WAIT_ROLL',
    diceValue: 1,
    consecutiveSixes: 0,
    validTokenIds: [],
    players: PLAYERS_CONFIG.map((cfg, idx) => ({
      id: idx,
      isBot: prevBots[idx] || false,
      tokens: [0, 1, 2, 3].map(tid => ({
        id: tid,
        playerId: idx,
        steps: -1, // -1 = kandang, -2 = petak tepat di belakang start (hasil tukar), 0..50 = jalur utama, 51..55 = jalur rumah, 56 = finish
        frozenUntilTurn: -1,
        shieldUntilTurn: -1
      }))
    })),
    winner: null
  };

  document.getElementById('modal-win').classList.add('hidden');
  document.getElementById('modal-win').classList.remove('flex');
  closeEventModal();

  mysteryIndices = generateRandomMysteryTiles();

  renderDice(1);
  updateUI('Giliran Merah. Tekan "Kocok Dadu" untuk memulai!');
  startTurnTimer('WAIT_ROLL');
  scheduleBotIfNeeded();
}

/*************************************************************************
 * HELPER STATUS PION & KOORDINAT
 *************************************************************************/
function isTokenFrozen(token) {
  return token.frozenUntilTurn > gameState.turnSeq;
}

function isTokenShielded(token) {
  return token.shieldUntilTurn > gameState.turnSeq;
}

function isTokenInArena(token) {
  return token.steps === -2 || (token.steps >= 0 && token.steps < 56);
}

function isTokenOnMainTrack(token) {
  return token.steps === -2 || (token.steps >= 0 && token.steps <= 50);
}

function getGridCoordForStep(playerId, tokenId, steps) {
  const cfg = PLAYERS_CONFIG[playerId];
  if (steps === -1) {
    return { x: cfg.yardSpots[tokenId].x, y: cfg.yardSpots[tokenId].y };
  }
  if (steps === -2) {
    const trackIdx = (cfg.startIndex + 51) % 52;
    return { x: MAIN_TRACK[trackIdx].x + 0.5, y: MAIN_TRACK[trackIdx].y + 0.5 };
  }
  if (steps >= 0 && steps <= 50) {
    const trackIdx = (cfg.startIndex + steps) % 52;
    return { x: MAIN_TRACK[trackIdx].x + 0.5, y: MAIN_TRACK[trackIdx].y + 0.5 };
  }
  if (steps >= 51 && steps <= 55) {
    const colIdx = steps - 51;
    return { x: cfg.homeCol[colIdx].x + 0.5, y: cfg.homeCol[colIdx].y + 0.5 };
  }
  // steps === 56 (Finish)
  return { x: cfg.finishSpot.x, y: cfg.finishSpot.y };
}

function getGlobalTrackIndex(playerId, steps) {
  if (steps === -2) return (PLAYERS_CONFIG[playerId].startIndex + 51) % 52;
  if (steps < 0 || steps > 50) return -1;
  return (PLAYERS_CONFIG[playerId].startIndex + steps) % 52;
}

/*************************************************************************
 * LOGIKA DADU & GILIRAN
 *************************************************************************/
function rollDice() {
  if (gameState.phase !== 'WAIT_ROLL') return;

  clearTurnTimer();
  gameState.phase = 'ROLLING';
  const diceEl = document.getElementById('dice-visual');
  diceEl.classList.add('rolling');
  updateUI(`${PLAYERS_CONFIG[gameState.currentPlayer].name} sedang mengocok dadu...`);
  setTurnTimerIdle();

  let ticks = 0;
  clearInterval(rollInterval);
  rollInterval = setInterval(() => {
    const tempVal = Math.floor(Math.random() * 6) + 1;
    renderDice(tempVal);
    ticks++;
    if (ticks >= 10) {
      clearInterval(rollInterval);
      diceEl.classList.remove('rolling');
      const finalVal = Math.floor(Math.random() * 6) + 1;
      renderDice(finalVal);
      onDiceResult(finalVal);
    }
  }, 55);
}

function onDiceResult(val) {
  gameState.diceValue = val;
  const pName = PLAYERS_CONFIG[gameState.currentPlayer].name;

  if (val === 6) {
    gameState.consecutiveSixes++;
    if (gameState.consecutiveSixes === 3) {
      updateUI(`${pName} dapat 6 tiga kali berturut-turut! Giliran berpindah.`);
      setTurnTimerIdle();
      gameState.consecutiveSixes = 0;
      setTimeout(() => nextTurn(), 1100);
      return;
    }
  } else {
    gameState.consecutiveSixes = 0;
  }

  // Cari pion yang bisa digerakkan (pion beku tidak bisa dipilih)
  const player = gameState.players[gameState.currentPlayer];
  const validIds = [];
  for (const token of player.tokens) {
    if (canTokenMove(token, val)) {
      validIds.push(token.id);
    }
  }

  gameState.validTokenIds = validIds;

  if (validIds.length === 0) {
    updateUI(`${pName} dapat ${val}, tapi tidak ada langkah valid.`);
    setTurnTimerIdle();
    setTimeout(() => nextTurn(), 950);
    return;
  }

  gameState.phase = 'SELECT_TOKEN';
  const validNums = validIds.map(id => id + 1).join(', ');
  updateUI(`${pName} dapat ${val}. Tekan ${validNums} atau klik pion di papan!`);
  startTurnTimer('SELECT_TOKEN');

  // Jika Bot, pilih otomatis setelah jeda singkat
  if (player.isBot) {
    clearTimeout(botTimer);
    botTimer = setTimeout(() => {
      const chosenId = chooseBotToken(player, validIds, val);
      executeTokenMove(player.id, chosenId);
    }, 550);
  }
}

function canTokenMove(token, diceVal) {
  if (isTokenFrozen(token)) return false;
  if (token.steps === 56) return false; // Sudah finish
  if (token.steps === -1) return diceVal === 6; // Butuh 6 untuk keluar kandang
  if (token.steps === -2) return true; // Tepat 1 petak sebelum start -> selalu bisa maju
  return token.steps + diceVal <= 56; // Harus pas masuk finish
}

function chooseBotToken(player, validIds, diceVal) {
  // Prioritas Bot: 1) Finish, 2) Makan lawan, 3) Keluar kandang, 4) Pion terjauh
  let bestId = validIds[0];
  let bestScore = -1;

  for (const tid of validIds) {
    const token = player.tokens[tid];
    let score = 0;
    const targetSteps =
      token.steps === -1 ? 0 :
      token.steps === -2 ? diceVal - 1 :
      token.steps + diceVal;

    if (targetSteps === 56) score += 100;
    if (token.steps === -1 && diceVal === 6) score += 60;

    const targetTrack = getGlobalTrackIndex(player.id, targetSteps);
    if (targetTrack !== -1 && !SAFE_INDICES.has(targetTrack)) {
      for (const otherP of gameState.players) {
        if (otherP.id === player.id) continue;
        for (const ot of otherP.tokens) {
          if (getGlobalTrackIndex(otherP.id, ot.steps) === targetTrack) {
            score += isTokenShielded(ot) ? 15 : 85;
          }
        }
      }
    }
    if (targetTrack !== -1 && SAFE_INDICES.has(targetTrack)) score += 25;
    if (targetTrack !== -1 && mysteryIndices.has(targetTrack)) score += 18;
    score += Math.max(0, token.steps);

    if (score > bestScore) {
      bestScore = score;
      bestId = tid;
    }
  }
  return bestId;
}

function executeTokenMove(playerId, tokenId, options = {}) {
  if (gameState.phase !== 'SELECT_TOKEN') return;
  if (playerId !== gameState.currentPlayer) return;
  if (!gameState.validTokenIds.includes(tokenId)) return;

  clearTurnTimer();
  const token = gameState.players[playerId].tokens[tokenId];
  const diceVal = gameState.diceValue;

  gameState.phase = 'ANIMATING';
  gameState.validTokenIds = [];

  // Susun daftar langkah untuk animasi hop per petak
  const pathSteps = [];
  if (token.steps === -1) {
    pathSteps.push(0);
  } else if (token.steps === -2) {
    for (let s = 0; s < diceVal; s++) {
      pathSteps.push(s);
    }
  } else {
    for (let s = token.steps + 1; s <= token.steps + diceVal; s++) {
      pathSteps.push(s);
    }
  }

  moveAnim = {
    token,
    fromStep: token.steps,
    pathSteps,
    stepIndex: 0,
    progress: 0,
    mode: 'NORMAL',
    pendingBonusTurn: false,
    skipBonusTurn: Boolean(options.skipBonusTurn)
  };
  updateUI(`${PLAYERS_CONFIG[playerId].name} menggerakkan pion #${tokenId + 1}...`);
  setTurnTimerIdle();
}

function buildBackwardPath(fromStep, backCount) {
  const pathSteps = [];
  if (fromStep === -2) {
    pathSteps.push(-1);
    return pathSteps;
  }
  for (let i = 1; i <= backCount; i++) {
    const nextS = fromStep - i;
    if (nextS < 0) {
      pathSteps.push(-1);
      break;
    }
    pathSteps.push(nextS);
  }
  return pathSteps;
}

function resolveLandingEffects(token) {
  const pName = PLAYERS_CONFIG[token.playerId].name;

  if (token.steps === 56) {
    const allFinished = gameState.players[token.playerId].tokens.every(t => t.steps === 56);
    if (allFinished) {
      gameState.winner = token.playerId;
      gameState.phase = 'GAME_OVER';
      updateUI(`🏆 ${pName} Menang!`);
      showWinModal(token.playerId);
      return { won: true, capturedCount: 0, shieldBroken: false };
    }
    return { won: false, capturedCount: 0, shieldBroken: false };
  }

  let capturedCount = 0;
  let shieldBroken = false;

  if (isTokenOnMainTrack(token)) {
    const trackIdx = getGlobalTrackIndex(token.playerId, token.steps);
    if (trackIdx !== -1 && !SAFE_INDICES.has(trackIdx)) {
      for (const otherP of gameState.players) {
        if (otherP.id === token.playerId) continue;
        for (const ot of otherP.tokens) {
          if (getGlobalTrackIndex(otherP.id, ot.steps) === trackIdx) {
            if (isTokenShielded(ot)) {
              // Perlindungan menyerap 1 kali injakan, perisai hilang tapi pion tetap hidup (bertumpuk)
              ot.shieldUntilTurn = -1;
              shieldBroken = true;
            } else {
              // Pion tanpa perisai (termasuk tumpukan yang perisainya sudah pecah) mati & kembali ke kandang
              ot.steps = -1;
              ot.frozenUntilTurn = -1;
              ot.shieldUntilTurn = -1;
              capturedCount++;
            }
          }
        }
      }
    }
  }

  return { won: false, capturedCount, shieldBroken };
}

function finishTokenAnimation() {
  const anim = moveAnim;
  const token = anim.token;
  const finalStep = anim.pathSteps[anim.pathSteps.length - 1];
  token.steps = finalStep;
  moveAnim = null;

  // Jika pion kembali ke kandang karena mundur, bersihkan status arena
  if (finalStep === -1) {
    token.frozenUntilTurn = -1;
    token.shieldUntilTurn = -1;
  }

  const res = resolveLandingEffects(token);
  if (res.won) return;

  if (anim.mode === 'NORMAL') {
    let bonusTurn = anim.skipBonusTurn
      ? false
      : ((gameState.diceValue === 6) || (finalStep === 56) || (res.capturedCount > 0));
    const trackIdx = getGlobalTrackIndex(token.playerId, finalStep);

    // Cek apakah mendarat di Petak Misteri (?)
    if (finalStep >= 0 && finalStep <= 50 && mysteryIndices.has(trackIdx)) {
      triggerMysteryEvent(token, bonusTurn);
      return;
    }

    finalizeTurnAfterAction(bonusTurn, res.shieldBroken ? 'Perisai lawan pecah!' : null);
  } else if (anim.mode === 'EVENT_1' || anim.mode === 'EVENT_5') {
    const bonusTurn = anim.pendingBonusTurn || anim.bonusRollSix || (finalStep === 56) || (res.capturedCount > 0);
    finalizeTurnAfterAction(bonusTurn);
  } else {
    // EVENT_3 (pion lawan dimundurkan)
    finalizeTurnAfterAction(anim.pendingBonusTurn);
  }
}

function finalizeTurnAfterAction(bonusTurn, customNote) {
  const pName = PLAYERS_CONFIG[gameState.currentPlayer].name;
  if (bonusTurn) {
    gameState.phase = 'WAIT_ROLL';
    const msg = customNote
      ? `${customNote} ${pName} mendapat bonus lempar dadu!`
      : `${pName} mendapat bonus lempar dadu! Kocok lagi.`;
    updateUI(msg);
    startTurnTimer('WAIT_ROLL');
    scheduleBotIfNeeded();
  } else {
    nextTurn(customNote);
  }
}

function nextTurn(prefixNote) {
  gameState.turnSeq++;
  gameState.currentPlayer = (gameState.currentPlayer + 1) % 4;
  gameState.consecutiveSixes = 0;
  gameState.validTokenIds = [];
  gameState.phase = 'WAIT_ROLL';
  const pName = PLAYERS_CONFIG[gameState.currentPlayer].name;
  const msg = prefixNote
    ? `${prefixNote} Giliran ${pName}. Tekan "Kocok Dadu"!`
    : `Giliran ${pName}. Tekan "Kocok Dadu"!`;
  updateUI(msg);
  startTurnTimer('WAIT_ROLL');
  scheduleBotIfNeeded();
}

function clearTurnTimer() {
  clearInterval(turnTimerInterval);
  turnTimerInterval = null;
}

function setTurnTimerIdle() {
  const barEl = document.getElementById('turn-timer-bar');
  if (!barEl) return;

  const cfg = PLAYERS_CONFIG[gameState.currentPlayer];
  barEl.style.width = '100%';
  barEl.style.backgroundColor = cfg.color;
  barEl.style.opacity = '0.35';
}

function updateTurnTimerUI(remainingMs, totalMs) {
  const barEl = document.getElementById('turn-timer-bar');
  if (!barEl) return;

  const cfg = PLAYERS_CONFIG[gameState.currentPlayer];
  const pct = Math.max(0, Math.min(100, (remainingMs / totalMs) * 100));

  barEl.style.opacity = '1';
  barEl.style.width = `${pct.toFixed(1)}%`;
  barEl.style.backgroundColor = cfg.color;
}

function startTurnTimer(phaseType) {
  clearTurnTimer();
  if (gameState.phase === 'GAME_OVER') {
    setTurnTimerIdle();
    return;
  }

  const player = gameState.players[gameState.currentPlayer];
  if (player.isBot) {
    setTurnTimerIdle();
    return;
  }

  const durationMs = phaseType === 'WAIT_ROLL' ? ROLL_TIMEOUT_MS : SELECT_TIMEOUT_MS;
  turnTimerDuration = durationMs;
  turnTimerDeadline = Date.now() + durationMs;
  updateTurnTimerUI(durationMs, durationMs);

  turnTimerInterval = setInterval(() => {
    if (gameState.phase !== phaseType || gameState.players[gameState.currentPlayer].isBot) {
      clearTurnTimer();
      return;
    }

    const remaining = Math.max(0, turnTimerDeadline - Date.now());
    updateTurnTimerUI(remaining, turnTimerDuration);

    if (remaining <= 0) {
      clearTurnTimer();
      if (phaseType === 'WAIT_ROLL') {
        rollDice();
      } else if (phaseType === 'SELECT_TOKEN' && gameState.validTokenIds.length > 0) {
        const randomIdx = Math.floor(Math.random() * gameState.validTokenIds.length);
        const chosenId = gameState.validTokenIds[randomIdx];
        executeTokenMove(gameState.currentPlayer, chosenId, { skipBonusTurn: true });
      }
    }
  }, 100);
}

function scheduleBotIfNeeded() {
  clearTimeout(botTimer);
  if (gameState.phase === 'WAIT_ROLL' && gameState.players[gameState.currentPlayer].isBot) {
    botTimer = setTimeout(() => {
      rollDice();
    }, 650);
  }
}

/*************************************************************************
 * SISTEM EVENT MISTERI (?) — 6 EVENT ACAK
 *************************************************************************/
const EVENT_TITLES = {
  1: 'Spin Keberuntungan',
  2: 'Bekukan Lawan',
  3: 'Mundurkan Lawan',
  4: 'Perisai Perlindungan',
  5: 'Putar Dadu!',
  6: 'Tukar Posisi'
};

function getArenaTokens(filterFn) {
  const list = [];
  for (const player of gameState.players) {
    for (const token of player.tokens) {
      if (isTokenInArena(token) && filterFn(token)) {
        list.push(token);
      }
    }
  }
  return list;
}

const EVENT_SPIN_DURATION_MS = 2000;

function runTimedDeceleratingSpin({ totalSteps, durationMs = EVENT_SPIN_DURATION_MS, onStep, onComplete }) {
  const weights = [];
  let weightSum = 0;
  for (let i = 0; i < totalSteps; i++) {
    const progress = i / Math.max(1, totalSteps - 1);
    const w = 1 + Math.pow(progress, 2) * 3.5;
    weights.push(w);
    weightSum += w;
  }

  let step = 0;
  const tick = () => {
    if (!activeEvent || activeEvent.resolved) return;
    onStep(step);
    if (step >= totalSteps) {
      onComplete();
      return;
    }
    const delay = Math.max(20, Math.round((weights[step] / weightSum) * durationMs));
    step++;
    eventSpinTimer = setTimeout(tick, delay);
  };
  tick();
}

function mountTokenSpinner({ body, candidates, description, isBot, onLocked }) {
  body.innerHTML = `
    <p class="text-sm text-white/80 text-center">${description}</p>
    <div id="token-spin-badge" class="event-spin-badge bg-[#2f2f2f] text-white" role="button" tabindex="0" aria-label="Putar Spin">
      <span id="spinner-pin-val" class="text-4xl font-extrabold leading-none">?</span>
      <span id="spinner-pin-sub" class="text-[11px] font-semibold uppercase tracking-wider text-white/75 mt-1.5">Klik / Spasi</span>
    </div>
    <p id="spinner-msg" class="text-xs text-white/75 text-center min-h-[1.25rem]">Klik spin di atas atau tekan Spasi</p>
  `;

  const badge = document.getElementById('token-spin-badge');
  const pinVal = document.getElementById('spinner-pin-val');
  const pinSub = document.getElementById('spinner-pin-sub');
  const msgEl = document.getElementById('spinner-msg');

  const showCandidate = (idx) => {
    const token = candidates[idx];
    const cfg = PLAYERS_CONFIG[token.playerId];
    const textColor = cfg.id === 2 ? '#252525' : '#FFFFFF';

    badge.style.backgroundColor = cfg.color;
    badge.style.color = textColor;
    badge.style.borderColor = cfg.id === 2 ? '#252525' : '#FFFFFF';
    pinVal.textContent = `#${token.id + 1}`;
    pinSub.textContent = cfg.name;
    pinSub.style.color = textColor;
  };

  let hasSpun = false;

  const startSpin = () => {
    if (hasSpun || !activeEvent || activeEvent.resolved) return;
    hasSpun = true;
    activeEvent.onSpace = null;
    badge.classList.add('rolling');
    msgEl.textContent = 'Mengacak pion...';

    const winIdx = Math.floor(Math.random() * candidates.length);
    let totalSteps = candidates.length === 1 ? 16 : winIdx;
    while (candidates.length > 1 && totalSteps < 16) {
      totalSteps += candidates.length;
    }

    runTimedDeceleratingSpin({
      totalSteps,
      onStep: (step) => {
        showCandidate(step % candidates.length);
      },
      onComplete: () => {
        badge.classList.remove('rolling');
        badge.classList.add('locked');
        onLocked(candidates[winIdx], { msgEl, badge, body });
      }
    });
  };

  badge.onclick = startSpin;
  badge.onkeydown = (e) => {
    if (e.code === 'Enter') {
      e.preventDefault();
      startSpin();
    }
  };
  if (activeEvent) activeEvent.onSpace = startSpin;

  if (isBot) {
    eventTimer = setTimeout(startSpin, 600);
  }
}

function mountDiceSpinner({ body, headerHtml, diceBgColor, pipColor, borderColor, initialMsg, rollingMsg, isBot, onRolled }) {
  body.innerHTML = `
    ${headerHtml}
    <div id="event-dice" class="event-dice-box" role="button" tabindex="0" aria-label="Putar Dadu">
      ${Array.from({ length: 9 }, (_, i) => `<span class="pip" data-pip="${i}"></span>`).join('')}
    </div>
    <p id="event-dice-msg" class="text-xs text-white/75 text-center min-h-[1.25rem]">${initialMsg}</p>
  `;

  const diceEl = document.getElementById('event-dice');
  const msgEl = document.getElementById('event-dice-msg');

  if (diceBgColor) diceEl.style.backgroundColor = diceBgColor;
  if (borderColor) diceEl.style.borderColor = borderColor;
  if (pipColor) diceEl.style.setProperty('--pip-color', pipColor);

  const renderEventDicePips = (val) => {
    const active = DICE_PIPS[val] || [];
    diceEl.querySelectorAll('.pip').forEach((el, idx) => {
      el.classList.toggle('visible', active.includes(idx));
    });
  };
  renderEventDicePips(1);

  let hasRolled = false;

  const startDiceSpin = () => {
    if (hasRolled || !activeEvent || activeEvent.resolved) return;
    hasRolled = true;
    activeEvent.onSpace = null;
    diceEl.classList.add('rolling');
    msgEl.textContent = rollingMsg;

    const totalSteps = 20;
    const rolledVal = Math.floor(Math.random() * 6) + 1;

    runTimedDeceleratingSpin({
      totalSteps,
      onStep: (step) => {
        if (step < totalSteps) {
          renderEventDicePips(Math.floor(Math.random() * 6) + 1);
        } else {
          renderEventDicePips(rolledVal);
        }
      },
      onComplete: () => {
        diceEl.classList.remove('rolling');
        diceEl.style.cursor = 'default';
        onRolled(rolledVal, { msgEl, diceEl });
      }
    });
  };

  diceEl.onclick = startDiceSpin;
  diceEl.onkeydown = (e) => {
    if (e.code === 'Enter') {
      e.preventDefault();
      startDiceSpin();
    }
  };
  if (activeEvent) activeEvent.onSpace = startDiceSpin;

  if (isBot) {
    eventTimer = setTimeout(startDiceSpin, 650);
  }
}

function renderEmptyEventUI(body, message) {
  body.innerHTML = `
    <p class="text-sm text-white/80 text-center py-2">${message}</p>
    <p class="text-xs text-white/50 text-center">Menutup otomatis...</p>
  `;
  const finishEmpty = () => {
    if (!activeEvent || activeEvent.resolved) return;
    activeEvent.resolved = true;
    const bonus = activeEvent.pendingBonusTurn;
    activeEvent = null;
    closeEventModal();
    finalizeTurnAfterAction(bonus);
  };
  if (activeEvent) activeEvent.onSpace = finishEmpty;
  eventTimer = setTimeout(finishEmpty, 1200);
}

function openEventModal(eventId, playerId) {
  const cfg = PLAYERS_CONFIG[playerId];
  const modal = document.getElementById('modal-event');
  const titleEl = document.getElementById('event-title');
  const badgeEl = document.getElementById('event-player-badge');

  titleEl.textContent = EVENT_TITLES[eventId];
  badgeEl.textContent = cfg.name + (gameState.players[playerId].isBot ? ' (Bot)' : '');
  badgeEl.style.backgroundColor = cfg.color;
  badgeEl.style.color = cfg.id === 2 ? '#252525' : '#FFFFFF';

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeEventModal() {
  const modal = document.getElementById('modal-event');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function triggerMysteryEvent(triggerToken, pendingBonusTurn) {
  clearTurnTimer();
  clearTimeout(eventTimer);
  clearInterval(eventSpinInterval);
  clearTimeout(eventSpinTimer);
  setTurnTimerIdle();

  const eventId = Math.floor(Math.random() * 6) + 1;
  const player = gameState.players[triggerToken.playerId];
  const pName = PLAYERS_CONFIG[triggerToken.playerId].name;

  gameState.phase = 'EVENT_MODAL';
  activeEvent = {
    id: eventId,
    triggerToken,
    pendingBonusTurn,
    selectedTarget: null,
    onSpace: null,
    resolved: false
  };

  updateUI(`${pName} mendarat di Petak Misteri (?)!`);
  openEventModal(eventId, triggerToken.playerId);

  if (eventId === 1) renderEvent1UI(player.isBot);
  else if (eventId === 2) renderEvent2UI(player.isBot);
  else if (eventId === 3) renderEvent3UI(player.isBot);
  else if (eventId === 4) renderEvent4UI(player.isBot);
  else if (eventId === 5) renderEvent5UI(player.isBot);
  else if (eventId === 6) renderEvent6UI(player.isBot);
}

/* --- EVENT 1: Spin 90% +6 / 10% -6 (Tanpa Button, Klik/Spasi, 1 Detik Auto Jalan) --- */
function renderEvent1UI(isBot) {
  const body = document.getElementById('event-body');
  body.innerHTML = `
    <p class="text-sm text-white/80 text-center">
      Maju 6 langkah atau mundur 6 langkah!
    </p>
    <div id="event1-badge" class="event-spin-badge bg-[#2f2f2f] text-white" role="button" tabindex="0" aria-label="Putar Spin">
      <span id="event1-val" class="text-4xl font-extrabold leading-none">?</span>
      <span id="event1-sub" class="text-[11px] font-semibold uppercase tracking-wider text-white/75 mt-1.5">Klik / Spasi</span>
    </div>
    <p id="event1-result" class="text-xs text-center text-white/75 min-h-[1.25rem]">Klik spin di atas atau tekan Spasi</p>
  `;

  const badge = document.getElementById('event1-badge');
  const valEl = document.getElementById('event1-val');
  const subEl = document.getElementById('event1-sub');
  const resEl = document.getElementById('event1-result');

  let hasSpun = false;
  let spinResult = null; // 6 or -6

  const applySpinResult = () => {
    if (!activeEvent || activeEvent.resolved) return;
    activeEvent.resolved = true;
    const token = activeEvent.triggerToken;
    const bonus = activeEvent.pendingBonusTurn;
    activeEvent = null;
    closeEventModal();

    const pathSteps = spinResult === 6
      ? Array.from({ length: Math.min(6, 56 - token.steps) }, (_, i) => token.steps + i + 1)
      : buildBackwardPath(token.steps, 6);

    if (pathSteps.length === 0) {
      finalizeTurnAfterAction(bonus);
      return;
    }

    gameState.phase = 'ANIMATING';
    moveAnim = {
      token,
      fromStep: token.steps,
      pathSteps,
      stepIndex: 0,
      progress: 0,
      mode: 'EVENT_1',
      pendingBonusTurn: bonus
    };
    updateUI(`${PLAYERS_CONFIG[token.playerId].name} mendapat ${spinResult > 0 ? '+6' : '-6'} dari Petak Misteri!`);
  };

  const startSpin = () => {
    if (hasSpun || !activeEvent || activeEvent.resolved) return;
    hasSpun = true;
    activeEvent.onSpace = null;
    badge.classList.add('rolling');
    subEl.textContent = 'Memutar...';
    resEl.textContent = 'Menentukan hasil spin...';

    const totalSteps = 20;
    const isForward = Math.random() < 0.9;
    spinResult = isForward ? 6 : -6;

    runTimedDeceleratingSpin({
      totalSteps,
      onStep: (step) => {
        if (step < totalSteps) {
          const previewForward = step % 2 === 0;
          valEl.textContent = previewForward ? '+6' : '-6';
          badge.style.backgroundColor = previewForward ? '#16A34A' : '#DC2626';
        } else {
          valEl.textContent = isForward ? '+6' : '-6';
          subEl.textContent = isForward ? 'MAJU 6!' : 'MUNDUR 6!';
          badge.style.backgroundColor = isForward ? '#16A34A' : '#DC2626';
        }
      },
      onComplete: () => {
        badge.classList.remove('rolling');
        badge.classList.add('locked');
        resEl.textContent = isForward
          ? 'Maju 6 langkah!'
          : 'Mundur 6 langkah!';
        eventTimer = setTimeout(applySpinResult, 1000);
      }
    });
  };

  badge.onclick = startSpin;
  badge.onkeydown = (e) => {
    if (e.code === 'Enter') {
      e.preventDefault();
      startSpin();
    }
  };
  if (activeEvent) activeEvent.onSpace = startSpin;

  if (isBot) {
    eventTimer = setTimeout(startSpin, 600);
  }
}

/* --- EVENT 2: Bekukan Pion Lawan 1 Putaran (Spin Badge Tanpa Button, 1 Detik Auto) --- */
function renderEvent2UI(isBot) {
  const body = document.getElementById('event-body');
  const triggerId = activeEvent.triggerToken.playerId;
  const targets = getArenaTokens(ot => ot.playerId !== triggerId);

  if (targets.length === 0) {
    renderEmptyEventUI(body, 'Tidak ada pion lawan di arena saat ini untuk dibekukan.');
    return;
  }

  mountTokenSpinner({
    body,
    candidates: targets,
    description: 'Pion lawan tidak akan bisa bergerak selama 1 putaran!',
    isBot,
    onLocked: (targetToken, { msgEl }) => {
      const targetName = `${PLAYERS_CONFIG[targetToken.playerId].name} #${targetToken.id + 1}`;
      msgEl.textContent = `${targetName} dibekukan 1 putaran!`;

      eventTimer = setTimeout(() => {
        if (!activeEvent || activeEvent.resolved) return;
        activeEvent.resolved = true;
        targetToken.frozenUntilTurn = gameState.turnSeq + 4;
        const bonus = activeEvent.pendingBonusTurn;
        activeEvent = null;
        closeEventModal();
        finalizeTurnAfterAction(bonus, `${targetName} dibekukan 1 putaran!`);
      }, 1000);
    }
  });
}

/* --- EVENT 3: Spinner Pion Lawan -> Popup Dadu Saja Tanpa Button, 1 Detik Auto Jalan --- */
function renderEvent3UI(isBot) {
  const body = document.getElementById('event-body');
  const triggerId = activeEvent.triggerToken.playerId;
  const targets = getArenaTokens(ot => ot.playerId !== triggerId);

  if (targets.length === 0) {
    renderEmptyEventUI(body, 'Tidak ada pion lawan di arena saat ini untuk dimundurkan.');
    return;
  }

  mountTokenSpinner({
    body,
    candidates: targets,
    description: 'Lawanmu akan bergerak mundur!',
    isBot,
    onLocked: (targetToken, { msgEl }) => {
      const targetCfg = PLAYERS_CONFIG[targetToken.playerId];
      msgEl.textContent = `Target terpilih: ${targetCfg.name} #${targetToken.id + 1}!`;

      eventTimer = setTimeout(() => {
        if (!activeEvent || activeEvent.resolved) return;
        mountDiceSpinner({
          body,
          headerHtml: '',
          diceBgColor: targetCfg.color,
          borderColor: '#FFFFFF',
          pipColor: '#FFFFFF',
          initialMsg: 'Klik dadu atau tekan Spasi',
          rollingMsg: 'Mengocok dadu mundur...',
          isBot,
          onRolled: (rolledVal, { msgEl: diceMsgEl }) => {
            const pathSteps = buildBackwardPath(targetToken.steps, rolledVal);
            const willReturnYard = pathSteps[pathSteps.length - 1] === -1;

            diceMsgEl.textContent = willReturnYard
              ? `Angka ${rolledVal}! Pion ${targetCfg.name} #${targetToken.id + 1} kembali ke kandang!`
              : `Angka ${rolledVal}! Pion ${targetCfg.name} #${targetToken.id + 1} mundur ${rolledVal} petak.`;

            eventTimer = setTimeout(() => {
              if (!activeEvent || activeEvent.resolved) return;
              activeEvent.resolved = true;
              const bonus = activeEvent.pendingBonusTurn;
              activeEvent = null;
              closeEventModal();

              gameState.phase = 'ANIMATING';
              moveAnim = {
                token: targetToken,
                fromStep: targetToken.steps,
                pathSteps,
                stepIndex: 0,
                progress: 0,
                mode: 'EVENT_3',
                pendingBonusTurn: bonus
              };
              updateUI(`Pion ${targetCfg.name} #${targetToken.id + 1} dipaksa mundur!`);
            }, 1000);
          }
        });
      }, 650);
    }
  });
}

/* --- EVENT 4: Perisai Perlindungan Pion Sendiri (Spin Badge, Auto Pasang & Tutup 1 Detik) --- */
function renderEvent4UI(isBot) {
  const body = document.getElementById('event-body');
  const triggerId = activeEvent.triggerToken.playerId;
  const ownTokens = getArenaTokens(t => t.playerId === triggerId);

  mountTokenSpinner({
    body,
    candidates: ownTokens,
    description: 'Lindungi pionmu!',
    isBot,
    onLocked: (token, { msgEl }) => {
      const label = `${PLAYERS_CONFIG[token.playerId].name} #${token.id + 1}`;
      token.shieldUntilTurn = gameState.turnSeq + 4;
      msgEl.textContent = `Perisai terpasang pada ${label}!`;

      eventTimer = setTimeout(() => {
        if (!activeEvent || activeEvent.resolved) return;
        activeEvent.resolved = true;
        const bonus = activeEvent.pendingBonusTurn;
        activeEvent = null;
        closeEventModal();
        finalizeTurnAfterAction(bonus, `🛡️ Pion ${label} mendapat perisai 1 putaran!`);
      }, 1000);
    }
  });
}

/* --- EVENT 5: Bonus Putar Dadu di Popup -> Pion Pemilik Event Otomatis Maju --- */
function renderEvent5UI(isBot) {
  const body = document.getElementById('event-body');
  const triggerToken = activeEvent.triggerToken;
  const cfg = PLAYERS_CONFIG[triggerToken.playerId];

  mountDiceSpinner({
    body,
    headerHtml: `
      <p class="text-sm text-white/80 text-center">
        Putar dadu!
      </p>
    `,
    diceBgColor: cfg.color,
    borderColor: '#FFFFFF',
    pipColor: '#FFFFFF',
    initialMsg: 'Klik dadu atau tekan Spasi',
    rollingMsg: 'Mengocok dadu bonus...',
    isBot,
    onRolled: (rolledVal, { msgEl }) => {
      msgEl.textContent = `Angka ${rolledVal}! Pion ${cfg.name} #${triggerToken.id + 1} maju ${rolledVal} petak!`;

      eventTimer = setTimeout(() => {
        if (!activeEvent || activeEvent.resolved) return;
        activeEvent.resolved = true;
        const bonus = activeEvent.pendingBonusTurn;
        activeEvent = null;
        closeEventModal();

        const moveCount = Math.min(rolledVal, 56 - triggerToken.steps);
        const pathSteps = Array.from({ length: moveCount }, (_, i) => triggerToken.steps + i + 1);

        if (pathSteps.length === 0) {
          finalizeTurnAfterAction(bonus || rolledVal === 6);
          return;
        }

        gameState.phase = 'ANIMATING';
        moveAnim = {
          token: triggerToken,
          fromStep: triggerToken.steps,
          pathSteps,
          stepIndex: 0,
          progress: 0,
          mode: 'EVENT_5',
          bonusRollSix: rolledVal === 6,
          pendingBonusTurn: bonus
        };
        updateUI(`${cfg.name} #${triggerToken.id + 1} maju ${rolledVal} petak dari Bonus Dadu!`);
      }, 1000);
    }
  });
}

/* --- EVENT 6: Tukar Posisi Pion (Spin Badge Tanpa Button, 1 Detik Auto Tukar) --- */
function renderEvent6UI(isBot) {
  const body = document.getElementById('event-body');
  const triggerToken = activeEvent.triggerToken;
  const targets = getArenaTokens(ot => ot.playerId !== triggerToken.playerId && isTokenOnMainTrack(ot));

  if (targets.length === 0) {
    renderEmptyEventUI(body, 'Tidak ada pion lawan di jalur utama untuk ditukar posisinya.');
    return;
  }

  const p1Label = `${PLAYERS_CONFIG[triggerToken.playerId].name} #${triggerToken.id + 1}`;

  mountTokenSpinner({
    body,
    candidates: targets,
    description: `Tukar posisi dengan lawanmu!`,
    isBot,
    onLocked: (targetToken, { msgEl }) => {
      const p2Label = `${PLAYERS_CONFIG[targetToken.playerId].name} #${targetToken.id + 1}`;
      msgEl.textContent = `${p1Label} bertukar posisi dengan ${p2Label}!`;

      eventTimer = setTimeout(() => {
        if (!activeEvent || activeEvent.resolved) return;
        activeEvent.resolved = true;

        const g1 = getGlobalTrackIndex(triggerToken.playerId, triggerToken.steps);
        const g2 = getGlobalTrackIndex(targetToken.playerId, targetToken.steps);
        const s1 = PLAYERS_CONFIG[triggerToken.playerId].startIndex;
        const s2 = PLAYERS_CONFIG[targetToken.playerId].startIndex;

        const raw1 = (g2 - s1 + 52) % 52;
        const raw2 = (g1 - s2 + 52) % 52;

        triggerToken.steps = raw1 === 51 ? -2 : raw1;
        targetToken.steps = raw2 === 51 ? -2 : raw2;

        const bonus = activeEvent.pendingBonusTurn;
        activeEvent = null;
        closeEventModal();

        finalizeTurnAfterAction(bonus, `🔄 ${p1Label} bertukar posisi dengan ${p2Label}!`);
      }, 1000);
    }
  });
}

/*************************************************************************
 * PEMBARUAN ANTARMUKA (DOM)
 *************************************************************************/
function renderDice(val) {
  const pips = document.querySelectorAll('#dice-visual .pip');
  const active = DICE_PIPS[val] || [];
  pips.forEach((el, idx) => {
    if (active.includes(idx)) {
      el.classList.add('visible');
    } else {
      el.classList.remove('visible');
    }
  });
}

function updateDiceAppearance(cfg) {
  const diceEl = document.getElementById('dice-visual');
  diceEl.style.backgroundColor = cfg.color;
  diceEl.style.borderColor = '#FFFFFF';
  diceEl.style.setProperty('--pip-color', '#FFFFFF');
}

function updateUI(statusMsg) {
  const cfg = PLAYERS_CONFIG[gameState.currentPlayer];
  const badge = document.getElementById('turn-badge');
  badge.textContent = cfg.name + (gameState.players[cfg.id].isBot ? ' (Bot)' : '');
  badge.style.backgroundColor = cfg.color;
  badge.style.color = cfg.id === 2 ? '#252525' : '#FFFFFF'; // Kontras tinggi untuk Kuning

  updateDiceAppearance(cfg);

  const btnRoll = document.getElementById('btn-roll');
  const isHumanTurn = !gameState.players[gameState.currentPlayer].isBot;
  btnRoll.disabled = !(gameState.phase === 'WAIT_ROLL' && isHumanTurn);

  renderPlayersPanel();
}

function renderPlayersPanel() {
  const container = document.getElementById('players-list');
  container.innerHTML = gameState.players.map((p) => {
    const cfg = PLAYERS_CONFIG[p.id];
    const isCurrent = p.id === gameState.currentPlayer && gameState.phase !== 'GAME_OVER';

    return `
      <button type="button" onclick="toggleBot(${p.id})"
        aria-label="${cfg.name}${p.isBot ? ' (Bot)' : ''}"
        title="${cfg.name} — klik untuk ${p.isBot ? 'ubah ke Manusia' : 'jadikan Bot'}"
        style="background-color: ${cfg.color};"
        class="h-12 w-full rounded-xl flex items-center justify-center text-xl transition active:scale-95 ${
          isCurrent
            ? 'ring-2 ring-white ring-offset-2 ring-offset-[#1e1e1e] shadow-lg'
            : 'opacity-85 hover:opacity-100'
        }">
        ${p.isBot ? 'Bot' : ''}
      </button>
    `;
  }).join('');
}

window.toggleBot = function(playerId) {
  if (gameState.phase === 'GAME_OVER') return;
  const p = gameState.players[playerId];
  p.isBot = !p.isBot;
  updateUI();
  if (playerId === gameState.currentPlayer) {
    if (p.isBot) {
      clearTurnTimer();
      if (gameState.phase === 'WAIT_ROLL') {
        setTurnTimerIdle();
        scheduleBotIfNeeded();
      } else if (gameState.phase === 'SELECT_TOKEN' && gameState.validTokenIds.length > 0) {
        setTurnTimerIdle();
        const chosenId = chooseBotToken(p, gameState.validTokenIds, gameState.diceValue);
        setTimeout(() => executeTokenMove(playerId, chosenId), 400);
      }
    } else {
      clearTimeout(botTimer);
      if (gameState.phase === 'WAIT_ROLL') {
        startTurnTimer('WAIT_ROLL');
      } else if (gameState.phase === 'SELECT_TOKEN') {
        startTurnTimer('SELECT_TOKEN');
      }
    }
  }
};

function showWinModal(winnerId) {
  clearTurnTimer();
  setTurnTimerIdle();
  const cfg = PLAYERS_CONFIG[winnerId];
  const modal = document.getElementById('modal-win');
  const icon = document.getElementById('win-icon');
  const msg = document.getElementById('win-message');

  icon.style.backgroundColor = cfg.color;
  msg.textContent = `Pemain ${cfg.name} berhasil memasukkan keempat pionnya ke segitiga tengah!`;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

/*************************************************************************
 * RENDERING PAPAN & PION MENGGUNAKAN P5.JS
 *************************************************************************/
const ludoSketch = (p) => {
  p.setup = () => {
    const wrapper = document.getElementById('board-wrapper');
    const size = Math.floor(wrapper.clientWidth);
    const canvas = p.createCanvas(size, size);
    canvas.parent('board-wrapper');
    cellSize = size / 15;
    p.pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
  };

  p.windowResized = () => {
    const wrapper = document.getElementById('board-wrapper');
    if (!wrapper) return;
    const size = Math.floor(wrapper.clientWidth);
    if (size > 0) {
      p.resizeCanvas(size, size);
      cellSize = size / 15;
    }
  };

  p.draw = () => {
    p.background('#FFFFFF');

    // Update animasi langkah pion jika sedang berjalan
    if (moveAnim) {
      moveAnim.progress += 0.14;
      if (moveAnim.progress >= 1) {
        moveAnim.fromStep = moveAnim.pathSteps[moveAnim.stepIndex];
        moveAnim.stepIndex++;
        moveAnim.progress = 0;
        if (moveAnim.stepIndex >= moveAnim.pathSteps.length) {
          finishTokenAnimation();
        }
      }
    }

    drawBoard(p);
    drawTokens(p);
  };

  // Klik mouse / sentuhan layar pada canvas
  p.mousePressed = () => {
    if (gameState.phase !== 'SELECT_TOKEN') return;
    if (gameState.players[gameState.currentPlayer].isBot) return;
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

    // Cek pion valid yang terdekat dengan titik klik
    let clickedToken = null;
    let minDist = cellSize * 0.65;

    for (const item of renderedTokenPositions) {
      if (item.playerId !== gameState.currentPlayer) continue;
      if (!gameState.validTokenIds.includes(item.tokenId)) continue;
      const d = p.dist(p.mouseX, p.mouseY, item.px, item.py);
      if (d < minDist) {
        minDist = d;
        clickedToken = item;
      }
    }

    if (clickedToken) {
      executeTokenMove(clickedToken.playerId, clickedToken.tokenId);
    }
  };
};

function drawBoard(p) {
  const c = cellSize;

  // 1. Gambar semua petak jalur keliling (putih dengan border #252525)
  p.stroke('#252525');
  p.strokeWeight(Math.max(1, c * 0.035));
  for (let i = 0; i < MAIN_TRACK.length; i++) {
    const cell = MAIN_TRACK[i];
    p.fill('#FFFFFF');
    p.rect(cell.x * c, cell.y * c, c, c);
  }

  // 2. Warnai 4 petak Start & 4 Jalur Rumah (Home Column)
  PLAYERS_CONFIG.forEach((cfg) => {
    // Petak Start
    const startCell = MAIN_TRACK[cfg.startIndex];
    p.fill(cfg.color);
    p.rect(startCell.x * c, startCell.y * c, c, c);

    // 5 Petak Home Column
    cfg.homeCol.forEach((hc) => {
      p.fill(cfg.color);
      p.rect(hc.x * c, hc.y * c, c, c);
    });
  });

  // 3. Gambar Petak Misteri (?) acak (2 per 3 kolom/baris)
  mysteryIndices.forEach((idx) => {
    const cell = MAIN_TRACK[idx];
    p.fill('#EDE9FE');
    p.stroke('#252525');
    p.strokeWeight(Math.max(1, c * 0.035));
    p.rect(cell.x * c, cell.y * c, c, c);

    p.push();
    p.fill('#252525');
    p.noStroke();
    p.textFont('Inter');
    p.textStyle(p.BOLD);
    p.textSize(c * 0.58);
    p.textAlign(p.CENTER, p.CENTER);
    p.text('?', (cell.x + 0.5) * c, (cell.y + 0.5) * c + c * 0.03);
    p.pop();
  });

  // 4. Gambar 8 Ikon Bintang pada Petak Aman
  SAFE_INDICES.forEach((idx) => {
    const cell = MAIN_TRACK[idx];
    const isStart = idx === 0 || idx === 13 || idx === 26 || idx === 39;
    drawStar(
      p,
      (cell.x + 0.5) * c,
      (cell.y + 0.5) * c,
      c * 0.34,
      c * 0.15,
      5,
      isStart ? '#FFFFFF' : '#252525'
    );
  });

  // 5. Gambar 4 Kandang (Home Yard 6x6)
  PLAYERS_CONFIG.forEach((cfg) => {
    const ox = cfg.yardOrigin.x * c;
    const oy = cfg.yardOrigin.y * c;

    // Kotak luar berwarna pemain
    p.fill(cfg.color);
    p.stroke('#252525');
    p.strokeWeight(Math.max(1.5, c * 0.045));
    p.rect(ox, oy, 6 * c, 6 * c);

    // Kotak dalam putih bersih
    p.fill('#FFFFFF');
    p.rect(ox + 0.8 * c, oy + 0.8 * c, 4.4 * c, 4.4 * c, c * 0.35);

    // 4 Lingkaran tempat pion di kandang
    cfg.yardSpots.forEach((spot) => {
      p.fill(cfg.lightBg);
      p.stroke(cfg.color);
      p.strokeWeight(Math.max(1.5, c * 0.05));
      p.circle(spot.x * c, spot.y * c, c * 1.05);
    });
  });

  // 6. Gambar Segitiga Finish di Tengah (3x3 dari x:6..9, y:6..9)
  const cx = 7.5 * c;
  const cy = 7.5 * c;
  p.stroke('#252525');
  p.strokeWeight(Math.max(1.5, c * 0.045));

  // Kiri (Merah)
  p.fill(PLAYERS_CONFIG[0].color);
  p.triangle(6 * c, 6 * c, 6 * c, 9 * c, cx, cy);
  // Atas (Hijau)
  p.fill(PLAYERS_CONFIG[1].color);
  p.triangle(6 * c, 6 * c, 9 * c, 6 * c, cx, cy);
  // Kanan (Kuning)
  p.fill(PLAYERS_CONFIG[2].color);
  p.triangle(9 * c, 6 * c, 9 * c, 9 * c, cx, cy);
  // Bawah (Biru)
  p.fill(PLAYERS_CONFIG[3].color);
  p.triangle(6 * c, 9 * c, 9 * c, 9 * c, cx, cy);

  // Bingkai luar papan tegas
  p.noFill();
  p.stroke('#252525');
  p.strokeWeight(Math.max(2, c * 0.07));
  p.rect(0, 0, 15 * c, 15 * c);
}

function drawStar(p, x, y, radius1, radius2, npoints, fillColor) {
  const angle = p.TWO_PI / npoints;
  const halfAngle = angle / 2.0;
  p.push();
  p.fill(fillColor);
  p.noStroke();
  p.beginShape();
  for (let a = -p.HALF_PI; a < p.TWO_PI - p.HALF_PI; a += angle) {
    let sx = x + p.cos(a) * radius1;
    let sy = y + p.sin(a) * radius1;
    p.vertex(sx, sy);
    sx = x + p.cos(a + halfAngle) * radius2;
    sy = y + p.sin(a + halfAngle) * radius2;
    p.vertex(sx, sy);
  }
  p.endShape(p.CLOSE);
  p.pop();
}

function drawTokens(p) {
  renderedTokenPositions = [];
  const c = cellSize;

  // Kelompokkan pion yang berada di petak yang sama untuk menangani tumpukan (stacking)
  const groups = new Map();

  for (const player of gameState.players) {
    for (const token of player.tokens) {
      // Pion yang sedang dianimasikan digambar terpisah paling atas
      if (moveAnim && moveAnim.token === token) continue;

      const coord = getGridCoordForStep(player.id, token.id, token.steps);
      const key = `${coord.x.toFixed(2)},${coord.y.toFixed(2)}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push({ token, coord });
    }
  }

  // Gambar setiap kelompok pion
  groups.forEach((items) => {
    const count = items.length;
    items.forEach((item, idx) => {
      let offsetX = 0;
      let offsetY = 0;
      let scaleFactor = 1;

      if (count > 1) {
        scaleFactor = count === 2 ? 0.82 : 0.72;
        const radius = c * 0.22;
        const angle = (p.TWO_PI / count) * idx - p.HALF_PI;
        offsetX = p.cos(angle) * radius;
        offsetY = p.sin(angle) * radius;
      }

      const px = item.coord.x * c + offsetX;
      const py = item.coord.y * c + offsetY;

      const isHighlight =
        gameState.phase === 'SELECT_TOKEN' &&
        item.token.playerId === gameState.currentPlayer &&
        gameState.validTokenIds.includes(item.token.id);

      drawSingleToken(
        p,
        px,
        py,
        item.token.playerId,
        item.token.id + 1,
        scaleFactor,
        isHighlight,
        0,
        isTokenFrozen(item.token),
        isTokenShielded(item.token)
      );

      renderedTokenPositions.push({
        playerId: item.token.playerId,
        tokenId: item.token.id,
        px,
        py
      });
    });
  });

  // Gambar pion yang sedang beranimasi melompat (hop) di lapisan teratas
  if (moveAnim) {
    const t = moveAnim.token;
    const fromCoord = getGridCoordForStep(t.playerId, t.id, moveAnim.fromStep);
    const toStep = moveAnim.pathSteps[moveAnim.stepIndex];
    const toCoord = getGridCoordForStep(t.playerId, t.id, toStep);

    const prog = moveAnim.progress;
    const currX = p.lerp(fromCoord.x, toCoord.x, prog) * c;
    const currY = p.lerp(fromCoord.y, toCoord.y, prog) * c;
    const hopHeight = p.sin(prog * p.PI) * (c * 0.35);

    drawSingleToken(
      p,
      currX,
      currY,
      t.playerId,
      t.id + 1,
      1.08,
      false,
      hopHeight,
      isTokenFrozen(t),
      isTokenShielded(t)
    );
  }
}

function drawSingleToken(p, px, py, playerId, tokenNumber, scaleFactor, isHighlight, hopHeight, isFrozen, isShielded) {
  const cfg = PLAYERS_CONFIG[playerId];
  const baseRadius = cellSize * 0.34 * scaleFactor;

  p.push();

  // Ring berdenyut jika pion bisa dipilih
  if (isHighlight) {
    const pulse = 1 + 0.22 * p.sin(p.frameCount * 0.16);
    p.noFill();
    p.stroke('#252525');
    p.strokeWeight(Math.max(2, cellSize * 0.08));
    p.circle(px, py, baseRadius * 2.45 * pulse);

    p.stroke('#FFFFFF');
    p.strokeWeight(Math.max(1.5, cellSize * 0.045));
    p.circle(px, py, baseRadius * 2.15 * pulse);
  }

  // Bayangan pion
  p.noStroke();
  p.fill(0, 0, 0, 55);
  p.ellipse(px, py + baseRadius * 0.35, baseRadius * 1.9, baseRadius * 1.3);

  const drawY = py - hopHeight;

  // Aura Perisai (Event 4)
  if (isShielded) {
    p.noFill();
    p.stroke('#10B981');
    p.strokeWeight(Math.max(2, cellSize * 0.065));
    p.circle(px, drawY, baseRadius * 2.45);
  }

  // Badan pion (bergeser ke atas saat hop)
  p.fill(cfg.color);
  p.stroke(isFrozen ? '#06B6D4' : '#252525');
  p.strokeWeight(Math.max(1.8, cellSize * (isFrozen ? 0.075 : 0.055)));
  p.circle(px, drawY, baseRadius * 2);

  // Lapisan es tipis jika pion sedang beku (Event 2)
  if (isFrozen) {
    p.noStroke();
    p.fill(165, 243, 252, 110);
    p.circle(px, drawY, baseRadius * 1.9);
  }

  // Ring putih bagian dalam agar kontras & klasik
  p.fill('#FFFFFF');
  p.noStroke();
  p.circle(px, drawY, baseRadius * 1.12);

  // Nomor pion (1-4) di tengah lingkaran putih agar tetap selaras dengan style pion
  const numSize = Math.max(8, baseRadius * 0.85);
  p.fill(cfg.id === 2 ? '#252525' : cfg.darkColor);
  p.noStroke();
  p.textFont('Inter');
  p.textStyle(p.BOLD);
  p.textSize(numSize);
  p.textAlign(p.CENTER, p.CENTER);
  p.text(String(tokenNumber), px, drawY + numSize * 0.04);

  // Lencana mini sudut untuk status Beku & Perisai
  if (isFrozen) {
    const bx = px - baseRadius * 0.78;
    const by = drawY - baseRadius * 0.78;
    p.fill('#06B6D4');
    p.stroke('#FFFFFF');
    p.strokeWeight(Math.max(1, cellSize * 0.03));
    p.circle(bx, by, baseRadius * 0.65);
  }
  if (isShielded) {
    const sx = px + baseRadius * 0.78;
    const sy = drawY - baseRadius * 0.78;
    p.fill('#10B981');
    p.stroke('#FFFFFF');
    p.strokeWeight(Math.max(1, cellSize * 0.03));
    p.circle(sx, sy, baseRadius * 0.65);
  }

  p.pop();
}

/*************************************************************************
 * EVENT LISTENERS & STARTUP
 *************************************************************************/
window.addEventListener('DOMContentLoaded', () => {
  // Mulai p5.js
  p5Instance = new p5(ludoSketch);

  // Mulai game baru
  initGame(false);

  const handleRollTrigger = () => {
    if (!gameState.players[gameState.currentPlayer].isBot) {
      rollDice();
    }
  };

  // Tombol Kocok Dadu & klik langsung pada dadu besar
  document.getElementById('btn-roll').addEventListener('click', handleRollTrigger);
  document.getElementById('dice-visual').addEventListener('click', handleRollTrigger);
  document.getElementById('dice-visual').addEventListener('keydown', (e) => {
    if (e.code === 'Enter') {
      e.preventDefault();
      handleRollTrigger();
    }
  });

  // Shortcut Keyboard: Spasi untuk kocok dadu / spin event, Numpad/Angka 1-4 untuk pilih pion
  window.addEventListener('keydown', (e) => {
    const rulesOpen = !document.getElementById('modal-rules').classList.contains('hidden');
    const winOpen = !document.getElementById('modal-win').classList.contains('hidden');
    const eventOpen = !document.getElementById('modal-event').classList.contains('hidden');
    if (rulesOpen || winOpen) return;

    if (eventOpen) {
      if (e.code === 'Space' && activeEvent && !activeEvent.resolved && typeof activeEvent.onSpace === 'function') {
        const owner = gameState.players[activeEvent.triggerToken.playerId];
        if (!owner.isBot) {
          e.preventDefault();
          activeEvent.onSpace();
        }
      }
      return;
    }

    if (e.code === 'Space') {
      e.preventDefault();
      if (gameState.phase === 'WAIT_ROLL' && !gameState.players[gameState.currentPlayer].isBot) {
        rollDice();
      }
      return;
    }

    const keyMatch = e.code.match(/^(?:Numpad|Digit)([1-4])$/);
    const numStr = keyMatch ? keyMatch[1] : (['1', '2', '3', '4'].includes(e.key) ? e.key : null);
    if (numStr && gameState.phase === 'SELECT_TOKEN' && !gameState.players[gameState.currentPlayer].isBot) {
      const tokenId = Number(numStr) - 1;
      if (gameState.validTokenIds.includes(tokenId)) {
        e.preventDefault();
        executeTokenMove(gameState.currentPlayer, tokenId);
      }
    }
  });

  // Tombol Ulangi Game & Main Lagi
  document.getElementById('btn-reset').addEventListener('click', () => initGame(true));
  document.getElementById('btn-play-again').addEventListener('click', () => initGame(true));

  // Modal Aturan Main
  const modalRules = document.getElementById('modal-rules');
  document.getElementById('btn-rules').addEventListener('click', () => {
    modalRules.classList.remove('hidden');
    modalRules.classList.add('flex');
  });
  const closeRules = () => {
    modalRules.classList.add('hidden');
    modalRules.classList.remove('flex');
  };
  document.getElementById('btn-close-rules').addEventListener('click', closeRules);
  document.getElementById('btn-close-rules-2').addEventListener('click', closeRules);
  modalRules.addEventListener('click', (e) => {
    if (e.target === modalRules) closeRules();
  });
});
