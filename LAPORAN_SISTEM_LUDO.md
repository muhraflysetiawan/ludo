# Laporan Arsitektur & Mekanisme Sistem Game Ludo Klasik

Dokumen ini menjelaskan cara kerja keseluruhan sistem permainan **Ludo Klasik 4 Pemain** pada berkas utama `script.js` (logika permainan & rendering p5.js), `index.html` (struktur antarmuka), dan `style.css` (tampilan visual). Setiap bagian disertai **kutipan baris kode asli beserta nomor barisnya** dan **penjelasan per baris kode**.

---

## 1. Pembuatan Arena Ludo, Penyusunan Tile, Titik Aman, Tile Misteri, Jalur Kemenangan, dan Penempatan Pion

### 1.1 Konfigurasi Pemain, Kandang, Jalur Kemenangan (`homeCol`), dan Titik Finish

Papan Ludo menggunakan grid berukuran **15 × 15** (`0..14` pada sumbu `x` dan `y`). Setiap pemain memiliki warna, titik awal (`startIndex`), area kandang 6×6 (`yardOrigin` & `yardSpots`), jalur kemenangan 5 petak (`homeCol`), dan titik akhir di segitiga tengah (`finishSpot`).

Sumber: `script.js` baris `4–42` (contoh konfigurasi Merah & Hijau; pola yang sama berlaku untuk Kuning baris `44–61` dan Biru baris `63–80`).

```javascript
// script.js:4-42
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
  // id 1 (Hijau: startIndex 13, yardOrigin {9,0}), id 2 (Kuning: startIndex 26, yardOrigin {9,9}), id 3 (Biru: startIndex 39, yardOrigin {0,9})
];
```

**Penjelasan per baris:**
- **Baris 4**: Mendeklarasikan array konstan `PLAYERS_CONFIG` berisi objek konfigurasi untuk 4 pemain.
- **Baris 6–10**: Identitas pemain (`id` 0–3), nama tampilan (`name`), warna utama (`color`), warna gelap untuk teks nomor pion (`darkColor`), serta warna latar lembut untuk lingkaran kandang (`lightBg`).
- **Baris 11**: `startIndex` adalah indeks awal pada array `MAIN_TRACK` tempat pion pertama kali turun saat keluar dari kandang (`0` untuk Merah, `13` Hijau, `26` Kuning, `39` Biru — terpaut tepat 13 petak satu sama lain).
- **Baris 12**: `yardOrigin` menentukan sudut kiri atas kotak kandang berukuran 6×6 petak (Merah di kiri-atas `{0,0}`, Hijau kanan-atas `{9,0}`, Kuning kanan-bawah `{9,9}`, Biru kiri-bawah `{0,9}`).
- **Baris 13–18**: `yardSpots` berisi 4 koordinat pecahan di dalam kandang untuk meletakkan 4 pion sebelum keluar.
- **Baris 19–21**: `homeCol` adalah 5 petak **jalur kemenangan** khusus warna pemain menuju segitiga tengah (Merah bergerak ke kanan pada `y: 7` dari `x: 1` sampai `5`).
- **Baris 22**: `finishSpot` adalah koordinat di dalam segitiga tengah tempat pion berhenti setelah menyelesaikan langkah ke-56.

---

### 1.2 Penyusunan 52 Tile Jalur Keliling (`MAIN_TRACK`) dan Titik Aman (`SAFE_INDICES`)

Jalur utama berbentuk silang disusun berurutan searah jarum jam sebanyak 52 petak (indeks `0` sampai `51`).

```javascript
// script.js:84-105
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
```

**Penjelasan per baris:**
- **Baris 84–101**: `MAIN_TRACK` menyimpan koordinat `{ x, y }` seluruh 52 petak jalur luar secara melingkar searah jarum jam. Setiap kuadran memiliki 13 petak (5 lurus + belok 6 + 2 ujung).
- **Baris 104**: `SAFE_INDICES` menggunakan struktur `Set` untuk menyimpan 8 indeks petak aman: 4 petak start berwarna (`0, 13, 26, 39`) dan 4 petak bintang (`8, 21, 34, 47`) untuk pencarian cepat $O(1)$.

---

### 1.3 Penempatan Tile Misteri (`?`) Secara Acak

Setiap awal permainan, sistem mengacak posisi tile misteri dengan aturan: pada setiap lengan papan (terdiri dari 3 kolom/baris), dipilih tepat **2 tile misteri**, maksimal **1 tile per kolom/baris**, dan **tidak boleh menimpa petak berwarna atau bintang**.

```javascript
// script.js:107-142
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
```

**Penjelasan per baris:**
- **Baris 107**: `mysteryIndices` menyimpan `Set` indeks global petak misteri yang aktif pada sesi game saat ini.
- **Baris 111–116**: Mendefinisikan 4 lengan papan (`Kiri`, `Atas`, `Kanan`, `Bawah`). Setiap lengan memiliki `lanes` berupa `Map` dengan kunci `6, 7, 8` (3 jalur baris/kolom pada lengan tersebut), fungsi `match` untuk menyaring area lengan, dan `key` untuk mengelompokkan per baris (`y`) atau per kolom (`x`).
- **Baris 118–124**: Mengiterasi 52 petak `MAIN_TRACK`. Jika `SAFE_INDICES.has(idx)` bernilai `true` (petak start berwarna atau bintang), petak dilewati. Petak lainnya dimasukkan ke `lanes` lengan yang sesuai.
- **Baris 126–128**: Menyiapkan `Set` hasil dan mengambil daftar jalur (`lanes`) yang tidak kosong pada tiap lengan.
- **Baris 130–133**: Mengacak urutan 3 jalur menggunakan algoritma *Fisher-Yates shuffle* agar pemilihan jalur benar-benar merata.
- **Baris 134–138**: Mengambil 2 jalur pertama (`k < 2`) yang berbeda sehingga pasti maksimal 1 tile misteri per kolom/baris, lalu memilih 1 indeks kandidat secara acak di masing-masing jalur dan memasukkannya ke `selected`.
- **Baris 141**: Mengembalikan 8 indeks tile misteri terpilih (2 per lengan × 4 lengan).

---

### 1.4 Rendering Arena Ludo di Canvas (`drawBoard`) dan Penempatan Pion (`getGridCoordForStep` & `drawTokens`)

Papan digambar oleh p5.js pada kanvas persegi 15×15 dengan ukuran petak dinamis `cellSize = size / 15`.

```javascript
// script.js:1349-1356
p.setup = () => {
  const wrapper = document.getElementById('board-wrapper');
  const size = Math.floor(wrapper.clientWidth);
  const canvas = p.createCanvas(size, size);
  canvas.parent('board-wrapper');
  cellSize = size / 15;
  p.pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
};
```

**Penjelasan per baris:**
- **Baris 1350–1353**: Membaca lebar elemen `#board-wrapper`, membuat kanvas persegi `size × size`, dan menempelkannya ke dalam kontainer HTML tersebut.
- **Baris 1354**: Membagi ukuran kanvas dengan `15` untuk mendapatkan ukuran piksel 1 petak (`cellSize`).
- **Baris 1355**: Membatasi ketajaman piksel retina maksimal `2` agar tetap tajam namun ringan.

```javascript
// script.js:1414-1522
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
    const startCell = MAIN_TRACK[cfg.startIndex];
    p.fill(cfg.color);
    p.rect(startCell.x * c, startCell.y * c, c, c);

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

    p.fill(cfg.color);
    p.stroke('#252525');
    p.strokeWeight(Math.max(1.5, c * 0.045));
    p.rect(ox, oy, 6 * c, 6 * c);

    p.fill('#FFFFFF');
    p.rect(ox + 0.8 * c, oy + 0.8 * c, 4.4 * c, 4.4 * c, c * 0.35);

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

  p.fill(PLAYERS_CONFIG[0].color);
  p.triangle(6 * c, 6 * c, 6 * c, 9 * c, cx, cy); // Kiri (Merah)
  p.fill(PLAYERS_CONFIG[1].color);
  p.triangle(6 * c, 6 * c, 9 * c, 6 * c, cx, cy); // Atas (Hijau)
  p.fill(PLAYERS_CONFIG[2].color);
  p.triangle(9 * c, 6 * c, 9 * c, 9 * c, cx, cy); // Kanan (Kuning)
  p.fill(PLAYERS_CONFIG[3].color);
  p.triangle(6 * c, 9 * c, 9 * c, 9 * c, cx, cy); // Bawah (Biru)

  // Bingkai luar papan tegas
  p.noFill();
  p.stroke('#252525');
  p.strokeWeight(Math.max(2, c * 0.07));
  p.rect(0, 0, 15 * c, 15 * c);
}
```

**Penjelasan per baris:**
- **Baris 1415–1424**: Menggambar 52 petak `MAIN_TRACK` berwarna putih dengan garis tepi gelap `#252525`.
- **Baris 1427–1438**: Mewarnai 4 petak start dan seluruh 5 petak `homeCol` sesuai warna pemain masing-masing.
- **Baris 1441–1457**: Menggambar latar ungu muda `#EDE9FE` dan huruf **`?`** tebal di tengah untuk setiap indeks pada `mysteryIndices`.
- **Baris 1460–1472**: Menggambar bintang 5 sudut di pusat 8 petak aman (`SAFE_INDICES`): bintang putih pada petak start berwarna, dan bintang hitam pada 4 petak aman putih.
- **Baris 1475–1496**: Menggambar 4 kandang 6×6, kotak putih bersudut melengkung di dalamnya, dan 4 lingkaran tempat pion awal (`yardSpots`).
- **Baris 1499–1515**: Menggambar 4 segitiga kemenangan di area tengah `3×3` (`x: 6..9, y: 6..9`) yang bertemu di titik pusat `{ 7.5, 7.5 }`.
- **Baris 1518–1521**: Menambahkan garis bingkai luar papan agar batas arena tegas.

Untuk menerjemahkan progres langkah pion (`steps`) menjadi posisi koordinat papan serta menangani pion yang bertumpuk di petak yang sama:

```javascript
// script.js:258-283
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
```

**Penjelasan per baris:**
- **Baris 260–262**: Jika `steps === -1` (di kandang), posisi pion ditempatkan pada `yardSpots[tokenId]`.
- **Baris 263–266**: Jika `steps === -2` (kondisi khusus hasil bertukar posisi ke petak tepat 1 langkah di belakang start milik sendiri), posisi berada di `(startIndex + 51) % 52`, ditambah `0.5` agar berada di tengah petak.
- **Baris 267–270**: Untuk `steps` `0..50` (jalur keliling utama), indeks global dihitung menggunakan rumus modulo melingkar `(startIndex + steps) % 52`.
- **Baris 271–274**: Untuk `steps` `51..55`, indeks dipetakan ke array `homeCol[steps - 51]`.
- **Baris 275–276**: Untuk `steps === 56`, pion berada di `finishSpot` dalam segitiga tengah.
- **Baris 279–283**: `getGlobalTrackIndex` mengembalikan indeks `0..51` di jalur utama, atau `-1` jika pion berada di kandang (`-1`), jalur rumah (`51..55`), atau finish (`56`).

```javascript
// script.js:1543-1606
function drawTokens(p) {
  renderedTokenPositions = [];
  const c = cellSize;

  const groups = new Map();

  for (const player of gameState.players) {
    for (const token of player.tokens) {
      if (moveAnim && moveAnim.token === token) continue;

      const coord = getGridCoordForStep(player.id, token.id, token.steps);
      const key = `${coord.x.toFixed(2)},${coord.y.toFixed(2)}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push({ token, coord });
    }
  }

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
      // ... lalu memanggil drawSingleToken & menyimpan (px, py) ke renderedTokenPositions
```

**Penjelasan per baris:**
- **Baris 1544–1548**: Mengosongkan daftar posisi klik `renderedTokenPositions` dan membuat `Map` `groups` untuk mengelompokkan pion berdasarkan koordinat petak yang sama.
- **Baris 1550–1560**: Mengumpulkan seluruh pion (kecuali pion yang sedang beranimasi melompat) ke dalam grup berdasarkan key koordinat `x,y`.
- **Baris 1563–1576**: Jika ada lebih dari 1 pion pada petak yang sama (`count > 1`), ukuran pion diperkecil (`0.82` atau `0.72`) dan disebar melingkar menggunakan trigonometri (`cos`/`sin`) dengan radius `0.22 * cellSize` agar seluruh pion bertumpuk tetap terlihat jelas.

---

## 2. Pengacakan Dadu, Pengaturan Giliran, dan Validasi Waktu Giliran

### 2.1 Pengacakan Dadu (`rollDice` & `renderDice`)

```javascript
// script.js:145-152 & 288-312
const DICE_PIPS = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8]
};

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
```

**Penjelasan per baris:**
- **Baris 145–152**: `DICE_PIPS` memetakan angka dadu `1–6` ke indeks titik pada grid `3×3` (`0..8`) sehingga tampilan visual titik dadu akurat.
- **Baris 289**: Penjaga fase (*guard*) — kocok dadu hanya diizinkan jika `gameState.phase === 'WAIT_ROLL'` agar tidak terjadi *double-roll*.
- **Baris 291–296**: Menghentikan timer giliran, memindahkan fase ke `'ROLLING'`, menambahkan kelas CSS `.rolling` (animasi getar dadu), dan meredupkan progress bar timer.
- **Baris 298–303**: Menjalankan interval setiap `55 ms` yang mengacak angka sementara `Math.floor(Math.random() * 6) + 1` (menghasilkan bilangan bulat merata `1..6`) dan menampilkannya lewat `renderDice(tempVal)`.
- **Baris 304–310**: Setelah 10 kali putaran (`~550 ms`), interval dihentikan, animasi getar dilepas, angka final `1..6` diacak sekali lagi (`finalVal`), dirender ke dadu, lalu diteruskan ke `onDiceResult(finalVal)`.

---

### 2.2 Pengaturan Giliran (`onDiceResult`, `finalizeTurnAfterAction`, `nextTurn`)

```javascript
// script.js:314-330 & 551-579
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
  // ... dilanjutkan pengecekan pion valid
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
```

**Penjelasan per baris:**
- **Baris 318–326**: Jika angka dadu `6`, penghitung `consecutiveSixes` bertambah. Jika mencapai `3` kali berturut-turut, giliran langsung hangus dan memanggil `nextTurn()`.
- **Baris 327–329**: Jika bukan angka `6`, `consecutiveSixes` di-reset ke `0`.
- **Baris 553–560**: Pada `finalizeTurnAfterAction`, jika `bonusTurn` bernilai `true` (karena mendapat 6, memakan lawan, masuk finish, atau bonus event), pemain yang sama kembali ke fase `'WAIT_ROLL'` dan memulai ulang timer roll.
- **Baris 561–563**: Jika tidak ada bonus, dipanggil `nextTurn()`.
- **Baris 567–571**: `turnSeq` dinaikkan `+1` (untuk menghitung durasi 1 putaran = 4 giliran), `currentPlayer` bergeser searah jarum jam dengan `(currentPlayer + 1) % 4` (`0 → 1 → 2 → 3 → 0`), lalu state di-reset ke `'WAIT_ROLL'`.
- **Baris 576–578**: Memperbarui tampilan UI, memulai timer giliran roll, dan mengecek apakah pemain berikutnya adalah Bot.

---

### 2.3 Validasi Waktu Giliran & Progress Bar (`startTurnTimer`, `updateTurnTimerUI`)

```javascript
// script.js:174-181 & 581-646
const ROLL_TIMEOUT_MS = 10000;
const SELECT_TIMEOUT_MS = 30000;

let turnTimerInterval = null;
let turnTimerDeadline = 0;
let turnTimerDuration = 0;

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
```

**Penjelasan per baris:**
- **Baris 174–175**: Menentukan batas waktu fase roll (`ROLL_TIMEOUT_MS = 10000` ms / 10 detik) dan fase pilih pion (`SELECT_TIMEOUT_MS = 30000` ms / 30 detik). *(Catatan: nilai konstanta di kode dapat disesuaikan ke `30000` dan `60000` kapan saja).*
- **Baris 581–584**: `clearTurnTimer()` membersihkan interval aktif agar timer lama tidak bertabrakan saat fase berganti.
- **Baris 586–594**: `setTurnTimerIdle()` meredupkan bar (`opacity = '0.35'`) saat sedang animasi, event misteri, giliran Bot, atau game selesai.
- **Baris 596–606**: `updateTurnTimerUI()` menghitung persentase sisa waktu `(remainingMs / totalMs) * 100` (dibatasi `0..100%`) dan mewarnai `#turn-timer-bar` tetap sesuai `cfg.color` pemain aktif.
- **Baris 610–619**: Jika game sudah selesai atau pemain aktif adalah Bot, timer tidak dijalankan (bar dalam mode *idle*).
- **Baris 621–624**: Menghitung target waktu berakhir `turnTimerDeadline = Date.now() + durationMs` berbasis jam sistem (`Date.now()`) agar waktu tetap akurat meskipun frame browser melambat.
- **Baris 626–633**: Interval tiap `100 ms` memvalidasi bahwa fase dan status manusia masih sama, lalu memperbarui panjang progress bar.
- **Baris 635–644**: Jika `remaining <= 0` (waktu habis):
  - Pada `'WAIT_ROLL'`: memanggil `rollDice()` untuk mengocok dadu secara acak.
  - Pada `'SELECT_TOKEN'`: memilih satu pion valid secara acak dari `gameState.validTokenIds` dan memanggil `executeTokenMove(..., { skipBonusTurn: true })` sehingga setelah pion bergerak, giliran langsung diteruskan ke pemain selanjutnya (tanpa bonus giliran).

---

## 3. Mekanisme Perpindahan Pion, Validasi Pion terhadap Tile, dan Mekanisme Menginjak Pion Lain

### 3.1 Validasi Pion terhadap Tile & Angka Dadu (`canTokenMove`)

```javascript
// script.js:331-349 & 364-370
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

function canTokenMove(token, diceVal) {
  if (isTokenFrozen(token)) return false;
  if (token.steps === 56) return false; // Sudah finish
  if (token.steps === -1) return diceVal === 6; // Butuh 6 untuk keluar kandang
  if (token.steps === -2) return true; // Tepat 1 petak sebelum start -> selalu bisa maju
  return token.steps + diceVal <= 56; // Harus pas masuk finish
}
```

**Penjelasan per baris:**
- **Baris 331–340**: Setelah dadu berhenti, sistem memeriksa keempat pion pemain aktif menggunakan `canTokenMove` dan menyimpan ID pion yang boleh digerakkan ke `gameState.validTokenIds`.
- **Baris 342–347**: Jika tidak ada pion yang valid (`validIds.length === 0`), giliran dilewati setelah jeda `950 ms`.
- **Baris 365**: Jika pion sedang dibekukan (`isTokenFrozen(token)` bernilai `true`), pion tidak boleh dipilih maju.
- **Baris 366**: Jika pion sudah finish (`steps === 56`), pion tidak bisa bergerak lagi.
- **Baris 367**: Jika pion masih di kandang (`steps === -1`), wajib mendapat dadu `6` untuk keluar ke petak start (`steps = 0`).
- **Baris 368**: Jika pion berada di petak tepat sebelum start (`steps === -2`), angka dadu `1..6` selalu valid untuk melangkah maju (`0..5`).
- **Baris 369**: Untuk pion di jalur utama atau jalur rumah, total langkah `token.steps + diceVal` tidak boleh melebihi `56` (harus pas untuk masuk segitiga finish).

---

### 3.2 Mekanisme Perpindahan Pion Bertahap (`executeTokenMove` & `ludoSketch.draw`)

```javascript
// script.js:411-449
function executeTokenMove(playerId, tokenId, options = {}) {
  if (gameState.phase !== 'SELECT_TOKEN') return;
  if (playerId !== gameState.currentPlayer) return;
  if (!gameState.validTokenIds.includes(tokenId)) return;

  clearTurnTimer();
  const token = gameState.players[playerId].tokens[tokenId];
  const diceVal = gameState.diceValue;

  gameState.phase = 'ANIMATING';
  gameState.validTokenIds = [];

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
```

```javascript
// script.js:1372-1382 & 1609-1620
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
// ...
  if (moveAnim) {
    const t = moveAnim.token;
    const fromCoord = getGridCoordForStep(t.playerId, t.id, moveAnim.fromStep);
    const toStep = moveAnim.pathSteps[moveAnim.stepIndex];
    const toCoord = getGridCoordForStep(t.playerId, t.id, toStep);

    const prog = moveAnim.progress;
    const currX = p.lerp(fromCoord.x, toCoord.x, prog) * c;
    const currY = p.lerp(fromCoord.y, toCoord.y, prog) * c;
    const hopHeight = p.sin(prog * p.PI) * (c * 0.35);
```

**Penjelasan per baris:**
- **Baris 412–414**: Memvalidasi bahwa game sedang di fase memilih pion, milik pemain yang sedang giliran, dan pion termasuk dalam daftar `validTokenIds`.
- **Baris 416–421**: Menghentikan timer pilihan pion, mengubah fase menjadi `'ANIMATING'`, dan mengosongkan sorotan pilihan pion.
- **Baris 423–435**: Menyusun array `pathSteps` berisi urutan langkah demi langkah: keluar kandang hanya `[0]`, dari `-2` ke `[0..diceVal-1]`, dan langkah normal `[steps+1 .. steps+diceVal]`.
- **Baris 437–446**: Menyimpan objek animasi `moveAnim` beserta flag `mode: 'NORMAL'` dan `skipBonusTurn` (bernilai `true` jika dipicu oleh timeout 30 detik/1 menit).
- **Baris 1372–1382**: Pada setiap frame `draw()`, `progress` bertambah `0.14`. Saat mencapai `1`, pion berpindah ke langkah berikutnya dalam `pathSteps` hingga semua langkah selesai dan `finishTokenAnimation()` dipanggil.
- **Baris 1615–1618**: Menginterpolasi koordinat menggunakan `p.lerp` antara petak asal dan tujuan serta membentuk kurva lompatan parabola `p.sin(prog * p.PI) * (c * 0.35)`.

---

### 3.3 Mekanisme Pion Menginjak Pion Lain (`resolveLandingEffects`)

```javascript
// script.js:468-511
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
```

**Penjelasan per baris:**
- **Baris 486–488**: Mengecek apakah pion yang baru mendarat berada di jalur utama (`isTokenOnMainTrack`) dan apakah petak tujuannya **bukan** petak aman (`!SAFE_INDICES.has(trackIdx)`).
- **Baris 489–492**: Memeriksa semua pion milik pemain lain (`otherP.id !== token.playerId`) yang memiliki indeks global sama (`=== trackIdx`).
- **Baris 493–496**: Jika pion lawan memiliki perisai aktif (`isTokenShielded(ot)`), injakan pertama hanya memecahkan perisainya (`ot.shieldUntilTurn = -1`), sehingga pion tersebut tetap bertahan dan bertumpuk dengan pion yang baru masuk.
- **Baris 497–503**: Jika pion lawan tidak memiliki perisai (termasuk tumpukan yang perisainya sudah pecah pada injakan sebelumnya), pion tersebut dikembalikan ke kandang (`ot.steps = -1`), status beku/perisainya dihapus, dan `capturedCount` bertambah (memberi bonus giliran kepada penginjak).

---

## 4. Mekanisme AI & Otomatisasi Pion, Dadu, dan Event saat Mode Bot

### 4.1 Otomatisasi Roll Dadu & Pemilihan Pion oleh Bot

```javascript
// script.js:648-655 & 354-361
function scheduleBotIfNeeded() {
  clearTimeout(botTimer);
  if (gameState.phase === 'WAIT_ROLL' && gameState.players[gameState.currentPlayer].isBot) {
    botTimer = setTimeout(() => {
      rollDice();
    }, 650);
  }
}

  // di dalam onDiceResult(val):
  if (player.isBot) {
    clearTimeout(botTimer);
    botTimer = setTimeout(() => {
      const chosenId = chooseBotToken(player, validIds, val);
      executeTokenMove(player.id, chosenId);
    }, 550);
  }
```

**Penjelasan per baris:**
- **Baris 649–654**: `scheduleBotIfNeeded()` dijalankan setiap memasuki fase `'WAIT_ROLL'`. Jika pemain saat ini berstatus `isBot`, Bot menunggu `650 ms` lalu otomatis memanggil `rollDice()`.
- **Baris 355–361**: Setelah hasil dadu keluar dan ada langkah valid, jika pemain adalah Bot, ia menunggu `550 ms`, menghitung pion terbaik lewat `chooseBotToken(...)`, lalu mengeksekusi gerakan pion tersebut.

---

### 4.2 Heuristik Skor AI (`chooseBotToken`)

```javascript
// script.js:372-409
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
```

**Penjelasan per baris:**
- **Baris 377–383**: AI mengevaluasi setiap pion valid (`validIds`) dan menghitung prediksi posisi tujuan (`targetSteps`).
- **Baris 385**: Prioritas tertinggi (`+100`) jika langkah tersebut langsung memasukkan pion ke finish (`56`).
- **Baris 386**: Prioritas tinggi (`+60`) untuk mengeluarkan pion dari kandang jika mendapat angka `6`.
- **Baris 388–398**: Jika petak tujuan berada di jalur utama dan bukan petak aman, AI memeriksa apakah ada pion lawan di sana: memberi `+85` jika lawan bisa langsung dimakan, atau `+15` jika lawan berstatus perisai (untuk memecah perisainya).
- **Baris 399–400**: Memberi nilai tambah `+25` jika mendarat di petak aman dan `+18` jika mendarat di petak misteri (`?`).
- **Baris 401–406**: Menambahkan jarak tempuh saat ini (`token.steps`) sebagai pemecah seri (*tie-breaker*) agar AI cenderung memajukan pion terdepan, lalu memilih `bestId` dengan skor tertinggi.

Selain itu, jika Bot mendarat di petak misteri, seluruh spinner di `mountTokenSpinner`, `mountDiceSpinner`, dan `renderEvent1UI` otomatis dipicu setelah jeda `600–650 ms` (`if (isBot) eventTimer = setTimeout(startSpin, 600);`), serta saat pemain manusia diubah menjadi Bot di tengah giliran (`toggleBot`), Bot langsung melanjutkan aksi giliran tersebut (baris `1310–1319`).

---

## 5. Validasi Pion Pemicu Event Misteri, serta Penjelasan Event 1 & Event 2

### 5.1 Validasi Pion Pemicu Event (`finishTokenAnimation` & `triggerMysteryEvent`)

```javascript
// script.js:526-540 & 883-913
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
  }
```

```javascript
// script.js:883-913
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
```

**Penjelasan per baris:**
- **Baris 529–538**: Event misteri **hanya** dipicu saat `anim.mode === 'NORMAL'` (bukan hasil perpindahan event lain atau tukar posisi), posisi akhir berada di jalur utama (`finalStep >= 0 && finalStep <= 50`), dan indeks globalnya terdaftar di `mysteryIndices`. Ini mencegah *loop* event berantai tanpa akhir.
- **Baris 884–888**: Menghentikan timer giliran dan sisa timer animasi sebelumnya.
- **Baris 890**: Mengacak `eventId` secara merata antara `1` sampai `6`.
- **Baris 894–902**: Mengubah fase ke `'EVENT_MODAL'` agar klik papan dan shortcut utama terkunci, serta menyimpan `triggerToken` dan `pendingBonusTurn` (agar jika sebelumnya pemain melempar 6/memakan lawan, hak bonusnya tetap terjaga setelah event selesai).
- **Baris 905–912**: Membuka popup `#modal-event` dan memanggil fungsi UI sesuai `eventId` terpilih.

---

### 5.2 Event 1: Spin Keberuntungan (`90% +6 / 10% -6`)

**Arti Event:** Pemain yang menginjak petak misteri memutar spin 1× dengan probabilitas **90% maju 6 langkah** dan **10% mundur 6 langkah** secara otomatis 1 detik setelah hasil berhenti.

```javascript
// script.js:937-1002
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
```

**Penjelasan per baris:**
- **Baris 945–947**: Jika `spinResult === 6`, membuat daftar langkah maju hingga 6 petak (dibatasi tidak melewati finish `56`). Jika `-6`, memanggil `buildBackwardPath(token.steps, 6)` untuk mundur 6 langkah (atau kembali ke `-1` jika melewati start).
- **Baris 954–965**: Menjalankan animasi pergerakan dengan `mode: 'EVENT_1'` sehingga saat selesai di `finishTokenAnimation()` tidak memicu ulang petak misteri.
- **Baris 976–977**: Menentukan peluang `Math.random() < 0.9` (90% maju `+6`, 10% mundur `-6`).
- **Baris 979–999**: Memutar animasi melambat selama 2 detik (`EVENT_SPIN_DURATION_MS = 2000`), mengunci warna hijau/merah pada hasil akhir, lalu menunggu `1000 ms` sebelum otomatis mengeksekusi `applySpinResult`.

---

### 5.3 Event 2: Bekukan Pion Lawan 1 Putaran

**Arti Event:** Sistem mengacak satu pion lawan yang sedang aktif di arena lewat spinner. Pion terpilih dibekukan selama **1 putaran penuh (`turnSeq + 4`)** sehingga tidak bisa dipilih untuk melangkah maju hingga putaran kembali ke pemain pemicu.

```javascript
// script.js:1018-1050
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
```

**Penjelasan per baris:**
- **Baris 1020–1021**: Mengambil seluruh pion lawan yang sedang berada di arena (`isTokenInArena`, artinya tidak di kandang dan belum finish) via `getArenaTokens`.
- **Baris 1023–1026**: Jika tidak ada pion lawan di arena, menampilkan pesan singkat dan otomatis menutup popup dalam `1,2 detik`.
- **Baris 1028–1034**: Memasang spinner acak (`mountTokenSpinner`) untuk memilih 1 pion target secara acak selama 2 detik.
- **Baris 1040**: Menetapkan masa beku `targetToken.frozenUntilTurn = gameState.turnSeq + 4` (4 perpindahan giliran = 1 putaran penuh untuk 4 pemain). Saat `isTokenFrozen(token)` dicek pada `canTokenMove` (baris 365), pion ini dilewati.
- **Baris 1041–1045**: Menutup popup setelah 1 detik dan melanjutkan giliran sesuai status `bonus`.

---

## 6. Penjelasan 4 Event Sisanya (Event 3–6), Mekanisme Tile Aman, dan Sistem Kemenangan

### 6.1 Event 3: Mundurkan Pion Lawan dengan Dadu

**Arti Event:** Spinner pertama mengacak target pion lawan di arena. Setelah target terkunci, popup berganti menampilkan dadu saja; angka dadu yang keluar memaksa pion lawan mundur sebanyak angka tersebut (jika melewati petak start, kembali ke kandang).

```javascript
// script.js:1051-1113 & 451-466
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
```

**Penjelasan per baris:**
- **Baris 1061–1070**: Memutar spinner pion lawan di arena hingga mengunci 1 `targetToken`.
- **Baris 1072–1080**: Setelah `650 ms`, merender `mountDiceSpinner` hanya berisi dadu berwarna milik pemain target (dengan border dan titik putih) tanpa tombol.
- **Baris 1082–1083 & 451–466**: `buildBackwardPath` menyusun langkah mundur satu per satu. Jika nilai `nextS < 0` (melewati petak start), langkah langsung diarahkan ke `-1` (kandang) dan berhenti.
- **Baris 1096–1106**: Menggerakkan pion target mundur menggunakan `mode: 'EVENT_3'`.

---

### 6.2 Event 4: Perisai Perlindungan 1 Putaran

**Arti Event:** Spinner mengacak salah satu pion milik pemain sendiri di arena untuk diberi perisai selama paling lama **1 putaran**. Jika diinjak lawan 1×, perisai hilang tetapi pion tidak mati (menumpuk); jika diinjak lagi tanpa perisai, seluruh tumpukan mati.

```javascript
// script.js:1116-1141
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
```

**Penjelasan per baris:**
- **Baris 1118–1119**: Mengambil semua pion milik pemain sendiri yang berada di arena (`ownTokens` — selalu minimal ada `triggerToken`).
- **Baris 1128**: Segera setelah spinner berhenti pada 1 pion, `token.shieldUntilTurn` diset ke `gameState.turnSeq + 4` (bertahan maksimal 1 putaran).
- **Baris 1131–1138**: Popup otomatis tertutup dalam `1000 ms` dan memanggil `finalizeTurnAfterAction`. Mekanisme serapan perisainya bekerja di `resolveLandingEffects` (baris 493–496).

---

### 6.3 Event 5: Bonus Putar Dadu Langsung Maju

**Arti Event:** Dadu muncul di dalam popup. Setelah diputar dan keluar angkanya (`1–6`), pion yang memicu petak misteri langsung maju sesuai angka dadu tersebut.

```javascript
// script.js:1144-1195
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
```

**Penjelasan per baris:**
- **Baris 1149–1161**: Menampilkan dadu di popup sesuai warna pemain aktif (`cfg.color`) dengan border dan titik putih.
- **Baris 1172–1173**: Menghitung jumlah langkah maju (`moveCount`) agar tidak melebihi petak finish `56`, lalu membangun `pathSteps` maju untuk `triggerToken`.
- **Baris 1180–1191**: Memulai animasi maju `triggerToken` dengan `mode: 'EVENT_5'` dan mencatat `bonusRollSix: rolledVal === 6` jika angka bonus yang keluar adalah `6`.

---

### 6.4 Event 6: Tukar Posisi Pion (Tanpa Memicu Event `?`)

**Arti Event:** Spinner mengacak salah satu pion lawan di jalur utama, lalu menukar posisinya dengan pion milik pemain yang baru saja menginjak petak misteri. Pion lawan yang berpindah ke petak misteri tidak memicu event.

```javascript
// script.js:1198-1242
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
```

**Penjelasan per baris:**
- **Baris 1201**: Menyaring pion lawan yang berada di jalur utama (`isTokenOnMainTrack`) karena jalur rumah (`51..55`) bersifat pribadi per warna.
- **Baris 1223–1226**: Mengambil indeks global kedua pion (`g1`, `g2`) dan titik start masing-masing pemilik (`s1`, `s2`).
- **Baris 1228–1229**: Mengonversi koordinat global tujuan ke langkah relatif (`steps`) masing-masing pemain dengan `(global - startIndex + 52) % 52`.
- **Baris 1231–1232**: Jika hasil konversi bernilai `51` (tepat 1 petak di belakang start pemiliknya sendiri), disimpan sebagai `-2` agar tergambar di `MAIN_TRACK` dan bukan di `homeCol`. Pertukaran terjadi langsung tanpa memanggil `triggerMysteryEvent`.

---

### 6.5 Mekanisme Tile Aman & Sistem Kemenangan

**Mekanisme Tile Aman:**
Pada `resolveLandingEffects` (baris `488`), pemeriksaan injakan dibatasi oleh kondisi:
```javascript
// script.js:487-489
const trackIdx = getGlobalTrackIndex(token.playerId, token.steps);
if (trackIdx !== -1 && !SAFE_INDICES.has(trackIdx)) {
```
- **Baris 487**: Mengambil indeks global petak tempat pion mendarat.
- **Baris 488**: Jika `SAFE_INDICES.has(trackIdx)` bernilai `true` (salah satu dari 4 petak start atau 4 petak bintang), maka blok penangkapan dilewati. Pion dari warna berbeda dapat berdiri dan bertumpuk dengan aman di petak tersebut (diatur penyebarannya oleh `drawTokens` baris `1570–1576`).

**Sistem Kemenangan:**
Kemenangan diperiksa di dalam `resolveLandingEffects` (baris `471–481`) dan ditampilkan melalui `showWinModal` (baris `1331–1343`):
```javascript
// script.js:471-481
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
```

**Penjelasan per baris:**
- **Baris 471**: Dicek tepat ketika sebuah pion mencapai langkah ke-`56` (segitiga tengah).
- **Baris 472**: Menggunakan `.every(t => t.steps === 56)` untuk memastikan apakah keempat pion milik pemain tersebut sudah mencapai finish.
- **Baris 473–478**: Jika seluruh 4 pion sudah finish, `gameState.winner` diisi ID pemenang, `phase` dikunci ke `'GAME_OVER'`, timer dihentikan (`clearTurnTimer()` di `showWinModal`), dan modal kemenangan `#modal-win` ditampilkan. Jika baru 1–3 pion yang finish, permainan berlanjut dengan bonus giliran untuk pemain tersebut (`finalStep === 56` di baris `532`).
