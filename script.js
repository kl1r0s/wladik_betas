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

// --- для авто-угасания смущения ---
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

// --- авто-угасание смущения ---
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
  reactToKiss(15, 'cheek', cheekPhrases);
  triggerShyAnimation();
  spawnHeart();
  setTimeout(spawnHeart, 200);
}

function kissLips() {
  reactToKiss(25, 'lips', lipsPhrases);
  triggerShyAnimation();
  for (let i = 0; i < 5; i++) {
    setTimeout(spawnHeart, i * 150);
  }
}

function hug() {
  if (isHugging) return;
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

updateFace();
updateSkin();
