let flipped = [];
let matched = 0;
let timer;
let timeLeft = 0;
let usedAttempts = 0;
let maxAttempts = 0;

const board = document.querySelector(".game-board");
const timerEl = document.getElementById("timer");
const attemptsEl = document.getElementById("attempts");
const resetBtn = document.getElementById("reset-btn");
const difficultyBtns = document.querySelectorAll(".difficulty-btn");

const emojis = ["🐶", "🐱", "🐼", "🦊", "🐸"];
let cards = [];

const setDifficulty = (level) => {
  switch (level) {
    case "easy":
      timeLeft = 120;
      maxAttempts = 10;
      break;
    case "medium":
      timeLeft = 90;
      maxAttempts = 7;
      break;
    case "hard":
      timeLeft = 60;
      maxAttempts = 5;
      break;
  }
  usedAttempts = 0;
  matched = 0;
  updateTimer();
  updateAttempts();
};

const updateTimer = () => {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerEl.textContent = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
};

const updateAttempts = () =>
  (attemptsEl.textContent = `${usedAttempts}/${maxAttempts}`);

const shuffle = (arr) => arr.sort(() => Math.random() - 0.5);

const createBoard = () => {
  board.innerHTML = "";
  flipped = [];
  matched = 0;
  cards = shuffle([...emojis, ...emojis]);

  cards.forEach((emoji) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `<div class="card-front">?</div><div class="card-back">${emoji}</div>`;
    board.appendChild(card);

    card.addEventListener("click", () => flip(card, emoji));
  });

  updateAttempts();
  updateTimer();
};

const flip = (card, emoji) => {
  if (
    flipped.length < 2 &&
    !card.classList.contains("flipped") &&
    usedAttempts < maxAttempts &&
    timeLeft > 0
  ) {
    card.classList.add("flipped");
    flipped.push({ card, emoji });
  }

  if (flipped.length === 2) checkMatch();
};

const checkMatch = () => {
  const [first, second] = flipped;
  usedAttempts++;
  updateAttempts();

  if (first.emoji === second.emoji) {
    matched++;
    flipped = [];
  } else {
    setTimeout(() => {
      first.card.classList.remove("flipped");
      second.card.classList.remove("flipped");
      flipped = [];
    }, 800);
  }

  if (usedAttempts >= maxAttempts || matched === emojis.length) endGame();
};

const startTimer = () => {
  clearInterval(timer);
  timer = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(timer);
      endGame();
    } else {
      timeLeft--;
      updateTimer();
    }
  }, 1000);
};

const resetGame = () => {
  clearInterval(timer); // توقف تایمر قبلی
  flipped = [];
  matched = 0;
  usedAttempts = 0;

  // بازنشانی زمان بر اساس سختی فعال
  const activeDifficulty = document.querySelector(".difficulty-btn.active")
    .classList[1];
  switch (activeDifficulty) {
    case "easy":
      timeLeft = 120;
      maxAttempts = 10;
      break;
    case "medium":
      timeLeft = 90;
      maxAttempts = 7;
      break;
    case "hard":
      timeLeft = 60;
      maxAttempts = 5;
      break;
  }

  createBoard(); // بازسازی کارت‌ها
  updateAttempts(); // به‌روزرسانی Attempts در UI
  updateTimer(); // به‌روزرسانی Timer در UI
  startTimer(); // شروع تایمر جدید
};

const endGame = () => {
  clearInterval(timer);
  if (matched === emojis.length) alert("🎉 شما بردید!");
  else alert("⏰ بازی تمام شد!");
};

const changeDifficulty = (level) => {
  setDifficulty(level);
  resetGame();
  difficultyBtns.forEach((btn) =>
    btn.classList.toggle("active", btn.classList.contains(level))
  );
};

resetBtn.addEventListener("click", resetGame);
difficultyBtns.forEach((btn) =>
  btn.addEventListener("click", () => changeDifficulty(btn.classList[1]))
);

// شروع پیش‌فرض بدون فعال شدن تایمر
setDifficulty("easy");
createBoard();
