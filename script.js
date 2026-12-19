// --- FIREBASE ---
const firebaseConfig = {
  apiKey: "AIzaSyClEsh10hPQuVOlrRLtufxfTmOtOVzV16w",
  authDomain: "wladik-a7309.firebaseapp.com",
  databaseURL: "https://wladik-a7309-default-rtdb.firebaseio.com",
  projectId: "wladik-a7309",
  storageBucket: "wladik-a7309.firebasestorage.app",
  messagingSenderId: "469703479191",
  appId: "1:469703479191:web:8a0bfc40747996b4113ed2",
  measurementId: "G-CJSS6LDQ24"
};

let db = null;
try {
  if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    db = firebase.database();
    db.ref('stats/visits').transaction(v => (v || 0) + 1);
  } else {
    console.warn('Firebase SDK не загружен');
  }
} catch (e) {
  console.warn('Ошибка инициализации Firebase:', e);
}

function trackAction(actionName) {
  if (!db || typeof firebase === 'undefined') return;
  try {
    db.ref('stats/actions/' + actionName).transaction(v => (v || 0) + 1);
    db.ref('stats/total').transaction(v => (v || 0) + 1);
    db.ref('stats/lastAction').set({
      action: actionName,
      timestamp: firebase.database.ServerValue.TIMESTAMP
    });
  } catch (e) {
    console.warn('Ошибка записи статистики:', e);
  }
}

// ================= ЦВЕТ И ТЁМНАЯ ТЕМА =================
const THEME_KEY = 'cute_char_theme';
const DARK_KEY = 'cute_char_dark';
const THEMES = ['pink', 'purple', 'green', 'blue', 'red'];
let isDarkMode = false;

function applyTheme(theme) {
  if (!THEMES.includes(theme)) theme = 'pink';
  THEMES.forEach(t => document.body.classList.remove('theme-' + t));
  if (theme !== 'pink') {
    document.body.classList.add('theme-' + theme);
  }
  localStorage.setItem(THEME_KEY, theme);
  document.querySelectorAll('.theme-dot').forEach(dot => {
    dot.classList.toggle('active', dot.dataset.theme === theme);
  });
}

function setTheme(theme) {
  applyTheme(theme);
}

function updateDarkButtons() {
  document.querySelectorAll('.dark-mode-btn').forEach(btn => {
    btn.textContent = isDarkMode ? '☀️' : '🌙';
    btn.title = isDarkMode ? 'Светлая тема' : 'Тёмная тема';
  });
}

function applyDarkMode(dark) {
  isDarkMode = !!dark;
  document.body.classList.toggle('dark', isDarkMode);
  localStorage.setItem(DARK_KEY, isDarkMode ? '1' : '0');
  updateDarkButtons();
}

function toggleDarkMode() {
  applyDarkMode(!isDarkMode);
}

function initAppearance() {
  const savedTheme = localStorage.getItem(THEME_KEY) || 'pink';
  applyTheme(savedTheme);
  const savedDark = localStorage.getItem(DARK_KEY) === '1';
  applyDarkMode(savedDark);
}

// --- АТМОСФЕРА: ЛЕПЕСТКИ САКУРЫ ---
const sakuraContainer = document.getElementById('sakuraContainer');
for (let i = 0; i < 15; i++) {
  const petal = document.createElement('div');
  petal.classList.add('petal');
  petal.style.left = Math.random() * 100 + '%';
  petal.style.animationDuration = (Math.random() * 5 + 5) + 's';
  petal.style.animationDelay = (Math.random() * 5) + 's';
  petal.style.width = (Math.random() * 10 + 10) + 'px';
  petal.style.height = petal.style.width;
  sakuraContainer.appendChild(petal);
}

// --- ЗАСТАВКА ---
const splashScreen = document.getElementById('splashScreen');
setTimeout(() => {
  splashScreen.classList.add('hidden');
}, 2500);

const blushSlider = document.getElementById('blushSlider');
const blushElements = document.querySelectorAll('.blush');
const skinBlush = document.getElementById('skinBlush');
const skinBlushNeck = document.getElementById('skinBlushNeck');
const pupils = document.querySelectorAll('.pupil');
const animeLines = document.getElementById('animeLines');
const sweatDrop = document.getElementById('sweatDrop');

const eyesOpen = document.getElementById('eyesOpen');
const eyesClosed = document.getElementById('eyesClosed');
const eyesSpiral = document.getElementById('eyesSpiral');
const eyesHeart = document.getElementById('eyesHeart');

const mouth = document.getElementById('mouthPath');
const heartsContainer = document.getElementById('hearts');
const bgHeartsContainer = document.getElementById('bgHearts');
const character = document.querySelector('.character');
const speechBubble = document.getElementById('speechBubble');
const catEars = document.getElementById('catEars');
const catWhiskers = document.querySelector('.cat-whiskers');
const food = document.getElementById('food');
const petGif = document.getElementById('petGif');

const earsBtn = document.getElementById('earsBtn');
const bowBtn = document.getElementById('bowBtn');
const collarBtn = document.getElementById('collarBtn');

let bgInterval = null;
let kissTimer = null;
let bubbleTimer = null;
let blushInterval = null;
let isKissing = false;
let kissType = null;
let isHugging = false;
let isPetting = false;
let patTimer = null;

let isAnimatingBlush = false;
let lastUserInputTime = 0;

const cheekPhrases = ['Любимая! (´｡• ᵕ •｡`)', 'Кошечка~ (˶ᵔ ᵕ ᵔ˶)', 'Моя хорошая... („• ֊ •„)', 'Щекотно~ (≧▽≦)', 'Ах, любимая! (⁄ ⁄•⁄ω⁄•⁄ ⁄)', 'Мур~ (=^･ω･^=)'];
const lipsPhrases = ['Люблю тебя, кошечка! (♡˙︶˙♡)', 'Моя любимая... (´｡• ω •｡`)', 'Неожиданно, но приятно! (⁄ ⁄>⁄ ▽ ⁄<⁄ ⁄)', 'М-м-м, любимая! (๑˃ᴗ˂)ﻭ', 'Ты самая лучшая! (｡♥‿♥｡)', 'Смущаешь меня, моя хорошая~ (〃▽〃)'];
const hugPhrases = ['Обнимаю тебя, любимая! (♡˙︶˙♡)', 'Мур-мур, как тепло... (´｡• ᵕ •｡`)', 'Ещё обнимашки! (≧◡≦)', 'Ты моя кошечка~ (˶ᵔ ᵕ ᵔ˶)', 'Так уютно... („• ֊ •„)'];
const feedPhrases = ['Ням-ням, спасибо, любимая! (๑´ڡ`๑)', 'Как вкусно, кошечка! (≧◡≦)', 'Спасибо~ (´｡• ᵕ •｡`)', 'Ещё печеньку, любимая? (´｡• ω •｡`)', 'Обожаю твои угощения! (♡˙︶˙♡)'];
const patPhrases = ['Мур~ (´｡• ᵕ •｡`)', 'Ещё погладь, любимая! (˶ᵔ ᵕ ᵔ˶)', 'Так приятно~ (♡˙︶˙♡)', 'Кошечка довольна! (=^･ω･^=)', 'Мур-мур... („• ֊ •„)', 'Обожаю, когда меня гладят~ (≧◡≦)'];

function getRandomPhrase(phraseArray) {
  return phraseArray[Math.floor(Math.random() * phraseArray.length)];
}

function updateFace() {
  const val = parseInt(blushSlider.value);

  eyesOpen.style.display = 'none';
  eyesClosed.style.display = 'none';
  eyesSpiral.style.display = 'none';
  eyesHeart.style.display = 'none';

  if (isKissing) {
    if (kissType === 'lips' && val > 50) {
      eyesHeart.style.display = 'block';
    } else {
      eyesClosed.style.display = 'block';
    }
  } else if (isPetting || isHugging || (food && food.style.display === 'block')) {
    eyesClosed.style.display = 'block';
  } else {
    if (val > 65) {
      eyesSpiral.style.display = 'block';
    } else {
      eyesOpen.style.display = 'block';
    }
  }

  if (isKissing) {
    if (kissType === 'lips') {
      mouth.setAttribute('d', 'M 90 132 Q 100 149 110 132 Q 100 154 90 132');
    } else {
      mouth.setAttribute('d', 'M 85 132 Q 100 146 115 132');
    }
  } else if (isPetting) {
    mouth.setAttribute('d', 'M 88 132 Q 100 144 112 132');
  } else if (isHugging) {
    mouth.setAttribute('d', 'M 85 132 Q 100 142 115 132');
  } else if (food && food.style.display === 'block') {
    mouth.setAttribute('d', 'M 90 132 Q 100 140 110 132');
  } else {
    if (val > 65) {
      mouth.setAttribute('d', 'M 85 134 Q 90 129 95 134 T 105 134 T 115 134');
    } else if (val > 30) {
      mouth.setAttribute('d', 'M 92 135 Q 100 141 108 135 Q 100 137 92 135');
    } else {
      mouth.setAttribute('d', 'M 88 132 Q 100 137 112 132');
    }
  }

  if (val > 65) {
    animeLines.classList.add('active');
    sweatDrop.classList.add('active');
  } else {
    animeLines.classList.remove('active');
    sweatDrop.classList.remove('active');
  }

  const lookAway = val > 50 ? (val - 50) / 10 : 0;
  pupils.forEach(pupil => {
    pupil.style.transform = `translateX(${lookAway}px)`;
  });
}

function updateSkin() {
  const val = parseInt(blushSlider.value);
  const opacity = val / 100;

  blushElements.forEach(el => {
    el.setAttribute('opacity', opacity);
    el.setAttribute('fill', val > 70 ? '#ff4d6d' : '#ff8fab');
  });

  const skinOpacity = val > 20 ? (val - 20) / 100 : 0;
  skinBlush.setAttribute('opacity', skinOpacity * 0.6);
  skinBlushNeck.setAttribute('opacity', skinOpacity * 0.5);

  if (val > 30) {
    if (!bgInterval) {
      bgInterval = setInterval(spawnBgHeart, 300);
    }
  } else {
    clearInterval(bgInterval);
    bgInterval = null;
  }
}

blushSlider.addEventListener('input', () => {
  updateFace();
  updateSkin();
  lastUserInputTime = Date.now();
});

function animateBlush(targetVal) {
  clearInterval(blushInterval);
  blushInterval = null;
  isAnimatingBlush = false;

  let currentVal = parseInt(blushSlider.value);
  if (currentVal === targetVal) return;

  isAnimatingBlush = true;
  let step = targetVal > currentVal ? 1 : -1;
  blushInterval = setInterval(() => {
    currentVal += step;
    blushSlider.value = currentVal;
    updateFace();
    updateSkin();

    if (currentVal === targetVal) {
      clearInterval(blushInterval);
      blushInterval = null;
      isAnimatingBlush = false;
    }
  }, 20);
}

const BLUSH_DECAY_STEP_MS = 150;
const BLUSH_DECAY_AMOUNT = 1;
const BLUSH_INPUT_COOLDOWN_MS = 500;

setInterval(() => {
  if (isAnimatingBlush || isKissing || isHugging || isPetting) return;
  if (food && food.style.display === 'block') return;
  if (Date.now() - lastUserInputTime < BLUSH_INPUT_COOLDOWN_MS) return;

  const val = parseInt(blushSlider.value);
  if (val <= 0) return;

  blushSlider.value = Math.max(0, val - BLUSH_DECAY_AMOUNT);
  updateFace();
  updateSkin();
}, BLUSH_DECAY_STEP_MS);

function showSpeech(text) {
  speechBubble.textContent = text;
  speechBubble.classList.add('show');
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => {
    speechBubble.classList.remove('show');
  }, 2000);
}

function reactToKiss(amountOfBlush, type, phraseArray) {
  isKissing = true;
  kissType = type;
  clearTimeout(kissTimer);

  updateFace();
  showSpeech(getRandomPhrase(phraseArray));

  let currentVal = parseInt(blushSlider.value);
  let targetVal = Math.min(currentVal + amountOfBlush, 100);
  animateBlush(targetVal);

  kissTimer = setTimeout(() => {
    isKissing = false;
    kissType = null;
    updateFace();
  }, 2000);
}

const heartSVG = `<svg viewBox="0 0 24 24" width="24" height="24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#fff" stroke="#2b2b2b" stroke-width="1.5"/></svg>`;
const bgHeartSVG = `<svg viewBox="0 0 24 24" width="24" height="24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#ffb6c1"/></svg>`;

function spawnHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.innerHTML = heartSVG;
  heart.style.left = Math.random() * 70 + 15 + '%';
  heart.style.top = Math.random() * 50 + 30 + '%';
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 1500);
}

function spawnBgHeart() {
  const heart = document.createElement('div');
  heart.classList.add('bg-heart');
  heart.innerHTML = bgHeartSVG;
  heart.style.left = Math.random() * 80 + 10 + '%';
  heart.style.top = '100%';
  heart.style.width = (Math.random() * 10 + 20) + 'px';
  heart.style.height = heart.style.width;
  bgHeartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 4000);
}

function triggerShyAnimation() {
  character.classList.remove('shy');
  void character.offsetWidth;
  character.classList.add('shy');
}

function kissCheek() {
  trackAction('kissCheek');
  reactToKiss(15, 'cheek', cheekPhrases);
  triggerShyAnimation();
  spawnHeart();
  setTimeout(spawnHeart, 200);
}

function kissLips() {
  trackAction('kissLips');
  reactToKiss(25, 'lips', lipsPhrases);
  triggerShyAnimation();
  for (let i = 0; i < 5; i++) {
    setTimeout(spawnHeart, i * 150);
  }
}

function hug() {
  if (isHugging) return;
  trackAction('hug');
  isHugging = true;
  showSpeech(getRandomPhrase(hugPhrases));
  triggerShyAnimation();
  spawnHeart();
  setTimeout(spawnHeart, 200);
  setTimeout(spawnHeart, 400);
  animateBlush(Math.min(parseInt(blushSlider.value) + 15, 100));
  updateFace();

  setTimeout(() => {
    isHugging = false;
    updateFace();
  }, 2000);
}

function feed() {
  if (food && food.style.display === 'block') return;
  trackAction('feed');
  if (food) food.style.display = 'block';
  showSpeech(getRandomPhrase(feedPhrases));
  triggerShyAnimation();
  animateBlush(Math.min(parseInt(blushSlider.value) + 10, 100));
  updateFace();

  setTimeout(() => {
    if (food) food.style.display = 'none';
    updateFace();
  }, 2500);
}

function pat() {
  if (isPetting) return;
  trackAction('pat');
  isPetting = true;

  if (petGif) petGif.classList.add('show');
  character.classList.add('pat');

  showSpeech(getRandomPhrase(patPhrases));
  spawnHeart();
  setTimeout(spawnHeart, 250);
  animateBlush(Math.min(parseInt(blushSlider.value) + 12, 100));
  updateFace();

  clearTimeout(patTimer);
  patTimer = setTimeout(() => {
    isPetting = false;
    if (petGif) petGif.classList.remove('show');
    character.classList.remove('pat');
    updateFace();
  }, 2500);
}

function toggleEars() {
  trackAction('toggleEars');
  const isActive = catEars.classList.toggle('active');
  if (isActive) {
    if (catWhiskers) catWhiskers.style.display = 'block';
    earsBtn.innerHTML = `<svg class="btn-icon" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="#fff" stroke="#ffb6c1" stroke-width="1.5"/></svg> Снять ушки`;
    showSpeech('Мур~ (=^･ω･^=)');
  } else {
    if (catWhiskers) catWhiskers.style.display = 'none';
    earsBtn.innerHTML = `<svg class="btn-icon" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="#fff" stroke="#ffb6c1" stroke-width="1.5"/></svg> Надеть ушки`;
    showSpeech('Ушки спрятались... („• ֊ •„)');
  }
}

function toggleBow() {
  trackAction('toggleBow');
  const bow = document.getElementById('bowTie');
  if (!bow) return;
  const isActive = bow.classList.toggle('active');
  if (isActive) {
    bowBtn.innerHTML = `<svg class="btn-icon" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="#fff" stroke="#ffb6c1" stroke-width="1.5"/></svg> Снять бантик`;
    showSpeech('Какой милый бантик! (♡˙︶˙♡)');
  } else {
    bowBtn.innerHTML = `<svg class="btn-icon" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="#fff" stroke="#ffb6c1" stroke-width="1.5"/></svg> Надеть бантик`;
    showSpeech('Без бантика тоже хорошо~ (´｡• ᵕ •｡`)');
  }
}

function toggleCollar() {
  trackAction('toggleCollar');
  const collar = document.getElementById('collar');
  if (!collar) return;
  const isActive = collar.classList.toggle('active');
  if (isActive) {
    collarBtn.innerHTML = `<svg class="btn-icon" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="#fff" stroke="#ffb6c1" stroke-width="1.5"/></svg> Снять ошейник`;
    showSpeech('Дзынь! (≧◡≦)');
  } else {
    collarBtn.innerHTML = `<svg class="btn-icon" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="#fff" stroke="#ffb6c1" stroke-width="1.5"/></svg> Надеть ошейник`;
    showSpeech('Ошейник снят. (´｡• ω •｡`)');
  }
}

// ================= СТАТИСТИКА И КОММЕНТАРИИ =================

const statsOverlay = document.getElementById('statsOverlay');
const statsList = document.getElementById('statsList');
const statsBottomBar = document.querySelector('.stats-bottom-bar');
const statBubbles = document.querySelectorAll('.stat-bubble');
const commentsDrawer = document.getElementById('commentsDrawer');
const commentsList = document.getElementById('commentsList');
const commentInput = document.getElementById('commentInput');
const likeBtn = document.getElementById('likeBtn');

let statsOpen = false;
let bubbleTimeouts = [];

function getDeviceId() {
  let id = localStorage.getItem('cute_char_device_id');
  if (!id) {
    id = 'dev_' + Math.random().toString(36).slice(2) + '_' + Date.now().toString(36);
    localStorage.setItem('cute_char_device_id', id);
  }
  return id;
}
const deviceId = getDeviceId();

function getNick() {
  return localStorage.getItem('cute_char_nick') || '';
}

function setNick(nick) {
  localStorage.setItem('cute_char_nick', nick);
  updateNickDisplay();
}

function updateNickDisplay() {
  const el = document.getElementById('currentNickDisplay');
  if (el) el.textContent = getNick() || 'не задан';
}

function askNick() {
  const current = getNick();
  const nick = prompt('Введите ваш ник для комментариев (обязательно):', current || '');
  if (nick === null) return false;
  const trimmed = nick.trim().slice(0, 24);
  if (!trimmed) {
    alert('Ник не может быть пустым!');
    return askNick();
  }
  setNick(trimmed);
  return true;
}

function changeNick() {
  askNick();
}

function openStats() {
  statsOpen = true;
  statsOverlay.classList.add('open');
  toggleComments(false);

  loadStatsData();
  updateLikeState();

  bubbleTimeouts.forEach(t => clearTimeout(t));
  bubbleTimeouts = [];
  statBubbles.forEach(b => b.classList.remove('show'));

  const isMobile = window.innerWidth <= 768;
  const ordered = isMobile ? Array.from(statBubbles).reverse() : Array.from(statBubbles);

  ordered.forEach((bubble, index) => {
    const t = setTimeout(() => {
      bubble.classList.add('show');
    }, 60 + index * 55);
    bubbleTimeouts.push(t);
  });

  if (db) {
    db.ref('stats').on('value', snap => {
      if (statsOpen) renderStats(snap.val() || {});
    });
    db.ref('stats/likes_list/' + deviceId).on('value', snap => {
      updateLikeState(!!snap.val());
    });
  }
}

function closeStats() {
  statsOpen = false;
  statsOverlay.classList.remove('open');
  toggleComments(false);
  if (db) {
    db.ref('stats').off('value');
    db.ref('stats/likes_list/' + deviceId).off('value');
  }
}

function loadStatsData() {
  if (!db) return;
  db.ref('stats').once('value').then(snap => {
    renderStats(snap.val() || {});
  });
}

function renderStats(data) {
  const likes = data.likes || 0;
  const visits = data.visits || 0;
  const total = data.total || 0;
  const actions = data.actions || {};

  document.getElementById('statLikes').textContent = likes;
  const lbc = document.getElementById('likeBtnCount');
  if (lbc) lbc.textContent = likes;
  document.getElementById('statVisits').textContent = visits;
  document.getElementById('statTotal').textContent = total;

  document.getElementById('statKissCheek').textContent = actions.kissCheek || 0;
  document.getElementById('statKissLips').textContent = actions.kissLips || 0;
  document.getElementById('statHug').textContent = actions.hug || 0;
  document.getElementById('statFeed').textContent = actions.feed || 0;
  document.getElementById('statPat').textContent = actions.pat || 0;
  document.getElementById('statEars').textContent = actions.toggleEars || 0;
  document.getElementById('statBow').textContent = actions.toggleBow || 0;
  document.getElementById('statCollar').textContent = actions.toggleCollar || 0;
}

let hasLiked = false;

function updateLikeState(alreadyLiked) {
  if (typeof alreadyLiked === 'boolean') hasLiked = alreadyLiked;
  if (!likeBtn) return;
  if (hasLiked) {
    likeBtn.classList.add('disabled');
    likeBtn.innerHTML = '<span class="like-icon">❤️</span> Уже поставлен';
  } else {
    likeBtn.classList.remove('disabled');
    likeBtn.innerHTML = '<span class="like-icon">❤️</span> <span id="likeBtnCount">0</span>';
    const countEl = document.getElementById('likeBtnCount');
    if (countEl) countEl.textContent = document.getElementById('statLikes').textContent;
  }
}

function likeApp() {
  if (!db || hasLiked) return;

  const likeRef = db.ref('stats/likes_list/' + deviceId);
  likeRef.once('value').then(snap => {
    if (snap.val()) {
      hasLiked = true;
      updateLikeState(true);
      return;
    }
    likeRef.set(true);
    db.ref('stats/likes').transaction(v => (v || 0) + 1);
    hasLiked = true;
    likeBtn.classList.add('liked');
    setTimeout(() => likeBtn.classList.remove('liked'), 350);
    updateLikeState(true);
    spawnHeart();
    setTimeout(spawnHeart, 150);
  });
}

let commentsListenerAttached = false;

function toggleComments(forceState) {
  const willOpen = typeof forceState === 'boolean' ? forceState : !commentsDrawer.classList.contains('open');
  if (willOpen) {
    const nick = getNick();
    if (!nick) {
      const ok = askNick();
      if (!ok) return;
    }
    updateNickDisplay();
    commentsDrawer.classList.add('open');
    if (statsList) statsList.style.visibility = 'hidden';
    if (statsBottomBar) statsBottomBar.style.visibility = 'hidden';

    if (!commentsListenerAttached) {
      attachCommentsListener();
    }
  } else {
    commentsDrawer.classList.remove('open');
    if (statsList) statsList.style.visibility = 'visible';
    if (statsBottomBar) statsBottomBar.style.visibility = 'visible';
  }
}

function attachCommentsListener() {
  if (!db) {
    commentsList.innerHTML = '<div class="comments-empty">База не подключена</div>';
    return;
  }
  commentsListenerAttached = true;
  db.ref('stats/comments').limitToLast(100).on('value', snap => {
    const val = snap.val() || {};
    const arr = Object.values(val).sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));

    commentsList.innerHTML = '';
    if (arr.length === 0) {
      commentsList.innerHTML = '<div class="comments-empty">Пока нет комментариев...</div>';
      return;
    }

    arr.forEach(item => {
      const div = document.createElement('div');
      div.className = 'comment-item';

      const nickSpan = document.createElement('span');
      nickSpan.className = 'comment-nick';
      nickSpan.textContent = (item.nick || 'Аноним') + ': ';
      div.appendChild(nickSpan);

      const textSpan = document.createElement('span');
      textSpan.textContent = item.text || '';
      div.appendChild(textSpan);

      const timeSpan = document.createElement('span');
      timeSpan.className = 'comment-time';
      if (item.timestamp) {
        const d = new Date(item.timestamp);
        timeSpan.textContent = d.toLocaleString('ru-RU', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
      }
      div.appendChild(timeSpan);

      commentsList.appendChild(div);
    });

    commentsList.scrollTop = commentsList.scrollHeight;
  });
}

function sendComment() {
  const text = commentInput.value.trim();
  if (!text || !db) return;

  let nick = getNick();
  if (!nick) {
    const ok = askNick();
    if (!ok) return;
    nick = getNick();
  }

  db.ref('stats/comments').push({
    nick: nick,
    text: text,
    timestamp: firebase.database.ServerValue.TIMESTAMP
  }).then(() => {
    commentInput.value = '';
  });
}

commentInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') sendComment();
});

updateFace();
updateSkin();
updateNickDisplay();
updateLikeState(false);
initAppearance();
