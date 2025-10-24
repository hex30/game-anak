const screens = {
  menu: document.getElementById("menu-screen"),
  settings: document.getElementById("settings-screen"),
  game: document.getElementById("game-screen"),
  minigame: document.getElementById("minigame-screen"),
  end: document.getElementById("end-screen"),
};

const playBtn = document.getElementById("playBtn");
const settingsBtn = document.getElementById("settingsBtn");
const exitBtn = document.getElementById("exitBtn");
const backToMenu = document.getElementById("backToMenu");
const soundToggle = document.getElementById("soundToggle");
const resetLeaderboard = document.getElementById("resetLeaderboard");

const scoreEl = document.getElementById("score");
const timeLeftEl = document.getElementById("timeLeft");
const questionText = document.getElementById("questionText");
const choicesEl = document.getElementById("choices");

const finalScoreEl = document.getElementById("finalScore");
const restartBtn = document.getElementById("restartBtn");
const menuBtn = document.getElementById("menuBtn");
const saveScoreBtn = document.getElementById("saveScoreBtn");
const playerNameInput = document.getElementById("playerName");
const leaderboardList = document.getElementById("leaderboardList");

const miniTitle = document.getElementById("miniTitle");
const miniArea = document.getElementById("miniArea");
const miniTimer = document.getElementById("miniTimer");

// ==== SUARA ====
const bgMusic = document.getElementById("bgMusic");
const correctSound = document.getElementById("correctSound");
const wrongSound = document.getElementById("wrongSound");
const clickSound = document.getElementById("clickSound");

let stage = 1;
let score = 0;
let timer;
let timeRemaining;
let currentQuestion = 0;
let soundOn = true;
let questionSet = [];

const stage1 = [
  { q: "Buah apa kaya vitamin C?", a: ["Jeruk", "Nasi", "Roti", "Ayam"], c: 0 },
  {
    q: "Sayur yang mengandung vitamin A?",
    a: ["Wortel", "Tomat", "Kubis", "Kentang"],
    c: 0,
  },
  {
    q: "Makanan sumber vitamin B kompleks?",
    a: ["Daging", "Beras merah", "Susu", "Air putih"],
    c: 1,
  },
  {
    q: "Ikan membantu tubuh karena kaya vitamin D, apa fungsinya?",
    a: ["Kuatkan tulang", "Bikin ngantuk", "Buat manis", "Untuk rambut"],
    c: 0,
  },
  { q: "Buah pisang mengandung vitamin apa?", a: ["B", "C", "E", "A"], c: 0 },
  {
    q: "Telur mengandung vitamin ?",
    a: ["A dan D", "C dan E", "B dan C", "Hanya K"],
    c: 0,
  },
  { q: "Susu mengandung vitamin ?", a: ["D", "K", "C", "A"], c: 0 },
  {
    q: "Sayur bayam kaya vitamin ?",
    a: ["A dan C", "B dan K", "E dan D", "Semua salah"],
    c: 0,
  },
  { q: "Tomat mengandung vitamin ?", a: ["C dan A", "B", "D", "K"], c: 0 },
  { q: "Mangga segar kaya akan vitamin ?", a: ["C", "D", "B", "K"], c: 0 },
];
const stage2 = [
  { q: "Vitamin E banyak pada?", a: ["Kacang", "Air", "Garam", "Gula"], c: 0 },
  {
    q: "Vitamin K penting untuk?",
    a: ["Pembekuan darah", "Nafas", "Tidur", "Telinga"],
    c: 0,
  },
  {
    q: "Buah apel memiliki vitamin ?",
    a: ["A dan C", "Hanya B", "Hanya D", "Hanya K"],
    c: 0,
  },
  {
    q: "Sayur brokoli kaya akan?",
    a: ["Vitamin C", "Vitamin F", "Vitamin Z", "Tidak ada"],
    c: 0,
  },
  {
    q: "Vitamin B12 banyak pada?",
    a: ["Daging", "Beras", "Kentang", "Gula"],
    c: 0,
  },
];

function show(screen) {
  Object.values(screens).forEach((s) => s.classList.remove("active"));
  screen.classList.add("active");
}
function shuffleArray(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

// ==== FUNGSI SUARA ====
function playSound(sound) {
  if (!soundOn) return;
  sound.currentTime = 0;
  sound.play();
}

playBtn.onclick = () => {
  playSound(clickSound);
  if (soundOn) {
    bgMusic.volume = 0.5;
    bgMusic.loop = true;
    bgMusic.play().catch(() => console.log("Autoplay diblokir"));
  }
  startGame();
};

settingsBtn.onclick = () => {
  playSound(clickSound);
  if (soundOn) {
    bgMusic.volume = 0.5;
    bgMusic.loop = true;
    bgMusic.play().catch(() => console.log("Autoplay diblokir"));
  }
  show(screens.settings);
};

function startGame() {
  stage = 1;
  score = 0;
  currentQuestion = 0;
  scoreEl.textContent = score;
  questionSet = shuffleArray([...stage1]);
  show(screens.game);
  startStage(stage);
}

function startStage(num) {
  stage = num;
  timeRemaining = num === 1 ? 60 : num === 2 ? 30 : 20;
  updateTimer();
  clearInterval(timer);
  timer = setInterval(() => {
    timeRemaining--;
    updateTimer();
    if (timeRemaining <= 0) {
      clearInterval(timer);
      if (stage === 1) nextStage();
      else if (stage === 2) startMinigame();
      else endGame();
    }
  }, 1000);
  loadQuestion();
}

function updateTimer() {
  const m = String(Math.floor(timeRemaining / 60)).padStart(2, "0");
  const s = String(timeRemaining % 60).padStart(2, "0");
  timeLeftEl.textContent = `${m}:${s}`;
}

function loadQuestion() {
  const set =
    stage === 1 ? questionSet : stage === 2 ? shuffleArray([...stage2]) : [];
  if (currentQuestion >= set.length) {
    clearInterval(timer);
    if (stage === 1) nextStage();
    else startMinigame();
    return;
  }
  const q = set[currentQuestion];
  questionText.textContent = q.q;
  choicesEl.innerHTML = "";
  q.a.forEach((opt, i) => {
    const btn = document.createElement("div");
    btn.className = "choice";
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(i === q.c, btn);
    choicesEl.appendChild(btn);
  });
}

function selectAnswer(correct, btn) {
  if (correct) {
    score += 3;
    playSound(correctSound);
  } else {
    score -= 1;
    playSound(wrongSound);
  }
  scoreEl.textContent = score;
  [...choicesEl.children].forEach((b) => (b.onclick = null));
  setTimeout(() => {
    currentQuestion++;
    loadQuestion();
  }, 500);
}
function nextStage() {
  stage = 2;
  currentQuestion = 0;
  questionSet = shuffleArray([...stage2]);
  startStage(2);
}

// ==== MINI GAME RANDOM ====
function startMinigame() {
  clearInterval(timer);
  show(screens.minigame);
  timeRemaining = 20;
  miniTimer.textContent = timeRemaining;

  const games = ["vitaminC", "matchFruit", "whackWorm"];
  const selected = games[Math.floor(Math.random() * games.length)];
  miniArea.innerHTML = "";

  if (selected === "vitaminC") vitaminGame();
  else if (selected === "matchFruit") matchGame();
  else whackWormGame();

  timer = setInterval(() => {
    timeRemaining--;
    miniTimer.textContent = timeRemaining;
    if (timeRemaining <= 0) {
      clearInterval(timer);
      endGame();
    }
  }, 1000);
}

// 🍊 Tebak buah vitamin C
function vitaminGame() {
  miniTitle.textContent = "🍊 Pilih buah dengan Vitamin C";
  const fruits = ["🍎", "🍌", "🍊", "🍇", "🥭", "🍉", "🍓", "🍋"];
  fruits.forEach((f) => {
    const el = document.createElement("div");
    el.className = "fruit";
    el.textContent = f;
    el.onclick = () => {
      el.classList.add("disabled");
      if (["🍊", "🍋", "🍓"].includes(f)) score += 3;
      else score -= 1;
      scoreEl.textContent = score;
      el.onclick = null;
    };
    miniArea.appendChild(el);
  });
}

// 🧩 Cocokkan gambar buah
function matchGame() {
  miniTitle.textContent = "🧩 Temukan Pasangan Buah!";
  const fruits = ["🍎", "🍎", "🍌", "🍌", "🍊", "🍊", "🍇", "🍇"];
  const shuffled = shuffleArray(fruits);
  let selected = [];

  const wrapper = document.createElement("div");
  wrapper.className = "fruit-grid";

  shuffled.forEach((f) => {
    const card = document.createElement("div");
    card.className = "fruit-card";

    const inner = document.createElement("div");
    inner.className = "fruit-inner";

    const front = document.createElement("div");
    front.className = "fruit-front";
    front.textContent = "❓";

    const back = document.createElement("div");
    back.className = "fruit-back";
    back.textContent = f;
    back.dataset.value = f;

    inner.appendChild(front);
    inner.appendChild(back);
    card.appendChild(inner);

    card.onclick = () => {
      if (
        card.classList.contains("flipped") ||
        card.classList.contains("disabled")
      )
        return;

      // Jika sudah 2 kartu terbuka, tutup kartu pertama
      if (selected.length === 2) {
        selected[0].classList.remove("flipped");
        selected.shift();
      }

      card.classList.add("flipped");
      selected.push(card);

      if (selected.length === 2) {
        const [first, second] = selected;
        const firstVal = first.querySelector(".fruit-back").dataset.value;
        const secondVal = second.querySelector(".fruit-back").dataset.value;

        if (firstVal === secondVal) {
          // Cocok
          score += 3;
          scoreEl.textContent = score;
          selected.forEach((c) => c.classList.add("disabled"));
          selected = [];
        } else {
          // Tidak cocok
          score -= 1;
          scoreEl.textContent = score;
          setTimeout(() => {
            first.classList.remove("flipped");
            second.classList.remove("flipped");
            selected = [];
          }, 800);
        }
      }
    };

    wrapper.appendChild(card);
  });

  miniArea.appendChild(wrapper);
}

// 🐛 Pukul ulat di buah
function whackWormGame() {
  miniTitle.textContent = "🐛 Pukul Ulat di Buah!";
  miniArea.style.position = "relative";
  miniArea.style.height = "250px";
  miniArea.style.background = "url('buah-bg.jpg') center/cover no-repeat"; // ganti sesuai gambar kamu
  const wormInterval = setInterval(() => {
    const worm = document.createElement("div");
    worm.textContent = "🐛";
    worm.style.position = "absolute";
    worm.style.left = Math.random() * 80 + "%";
    worm.style.top = Math.random() * 80 + "%";
    worm.style.fontSize = "30px";
    worm.style.cursor = "pointer";
    miniArea.appendChild(worm);

    worm.onclick = () => {
      score += 1;
      scoreEl.textContent = score;
      worm.remove();
    };
    setTimeout(() => worm.remove(), 1500);
  }, 700);

  setTimeout(() => clearInterval(wormInterval), 20000);
}

// ====== END & LEADERBOARD ======
function endGame() {
  show(screens.end);
  finalScoreEl.textContent = score;
}

function loadLeaderboard() {
  leaderboardList.innerHTML = "";
  const data = JSON.parse(localStorage.getItem("leaderboard") || "[]");
  data
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .forEach((p, i) => {
      const li = document.createElement("li");
      li.textContent = `${i + 1}. ${p.name} — ${p.score} poin`;
      const del = document.createElement("button");
      del.textContent = "❌";
      del.className = "delete-btn";
      del.onclick = () => {
        data.splice(i, 1);
        localStorage.setItem("leaderboard", JSON.stringify(data));
        loadLeaderboard();
      };
      li.appendChild(del);
      leaderboardList.appendChild(li);
    });
}
loadLeaderboard();

saveScoreBtn.onclick = () => {
  const name = playerNameInput.value.trim() || "Anonim";
  const data = JSON.parse(localStorage.getItem("leaderboard") || "[]");
  data.push({ name, score });
  localStorage.setItem("leaderboard", JSON.stringify(data));
  playerNameInput.value = "";
  loadLeaderboard();
  show(screens.menu);
};
restartBtn.onclick = startGame;
menuBtn.onclick = () => show(screens.menu);
