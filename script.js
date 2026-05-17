const API_URL = '/api/groq';

const state = {
  players: [],
  selectedPlayerIndex: -1,
  currentRotation: 0,
  isSpinning: false,
  isLoading: false,
  gameStarted: false,
  requestCount: 0,
  recentContent: [],
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const setup = $('#setup');
const game = $('#game');
const playerInput = $('#playerInput');
const addBtn = $('#addBtn');
const playerList = $('#playerList');
const playerCount = $('#playerCount');
const startBtn = $('#startBtn');
const arena = $('#arena');
const playersContainer = $('#playersContainer');
const bottle = $('#bottle');

const spinBtn = $('#spinBtn');
const selectedPlayerDisplay = $('#selectedPlayerDisplay');
const truthBtn = $('#truthBtn');
const dareBtn = $('#dareBtn');
const contentDisplay = $('#contentDisplay');
const loadingIndicator = $('#loadingIndicator');
const difficultySelect = $('#difficultySelect');
const categorySelect = $('#categorySelect');
const resetBtn = $('#resetBtn');
const backBtn = $('#backBtn');

// ===== PLAYER MANAGEMENT =====
function addPlayer() {
  const name = playerInput.value.trim();
  if (!name) return;
  if (state.players.length >= 12) { alert('Max 12 players!'); return; }
  if (state.players.some(p => p.toLowerCase() === name.toLowerCase())) { alert('Name already exists!'); return; }
  state.players.push(name);
  playerInput.value = '';
  playerInput.focus();
  renderPlayerList();
}

function removePlayer(index) {
  state.players.splice(index, 1);
  renderPlayerList();
}

function renderPlayerList() {
  playerList.innerHTML = state.players.map((p, i) =>
    `<li><span class="num">#${i + 1}</span> ${esc(p)}<button class="remove-btn" data-index="${i}">✕</button></li>`
  ).join('');
  playerList.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', () => removePlayer(parseInt(btn.dataset.index)));
  });
  playerCount.textContent = `${state.players.length} player${state.players.length !== 1 ? 's' : ''}`;
  startBtn.disabled = state.players.length < 2;
}

function esc(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

// ===== START / RESET =====
function startGame() {
  if (state.players.length < 2) return;
  state.gameStarted = true;
  setup.classList.add('hidden');
  game.classList.remove('hidden');
  renderArena();
}

function resetGame() {
  state.players = [];
  state.selectedPlayerIndex = -1;
  state.currentRotation = 0;
  state.isSpinning = false;
  state.isLoading = false;
  state.gameStarted = false;
  state.requestCount = 0;
  state.recentContent = [];
  bottle.style.transition = 'none';
  bottle.style.transform = 'translate(-50%, -50%) rotate(0deg)';
  void bottle.offsetHeight;
  bottle.style.transition = '';
  renderPlayerList();
  selectedPlayerDisplay.textContent = '—';
  contentDisplay.innerHTML = '<span class="placeholder">Spin the bottle & pick a player first!</span>';
  contentDisplay.classList.remove('active');
  loadingIndicator.classList.add('hidden');
  game.classList.add('hidden');
  setup.classList.remove('hidden');
}

function goBackToSetup() {
  state.gameStarted = false;
  game.classList.add('hidden');
  setup.classList.remove('hidden');
}

// ===== ARENA =====
function renderArena() {
  playersContainer.innerHTML = '';
  selectedPlayerDisplay.textContent = '—';
  contentDisplay.innerHTML = '<span class="placeholder">Spin the bottle & pick a player first!</span>';
  contentDisplay.classList.remove('active');
  state.selectedPlayerIndex = -1;

  const rect = arena.getBoundingClientRect();
  const size = Math.min(rect.width, rect.height);
  const radius = size * 0.35;
  const n = state.players.length;

  state.players.forEach((name, i) => {
    const el = document.createElement('div');
    el.className = 'player-tag';
    el.dataset.index = i;
    el.innerHTML = `<span class="player-tag-inner"><span class="num">#${i + 1}</span>${esc(name)}</span>`;

    const angle = (i / n) * 360 - 90;
    const rad = (angle * Math.PI) / 180;
    const tx = Math.cos(rad) * radius;
    const ty = Math.sin(rad) * radius;

    el.style.transform = `translate(-50%, -50%) translate(${tx}px, ${ty}px) scale(0)`;
    el.style.opacity = '0';
    playersContainer.appendChild(el);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.transform = `translate(-50%, -50%) translate(${tx}px, ${ty}px) scale(1)`;
        el.style.opacity = '1';
      });
    });
  });
}

function highlightPlayer(index) {
  $$('.player-tag').forEach(el => el.classList.remove('selected'));
  const tag = document.querySelector(`.player-tag[data-index="${index}"]`);
  if (tag) {
    tag.classList.add('selected');
    tag.style.transform = tag.style.transform; // force reflow for animation
  }
}

// ===== BOTTLE SPIN =====
function spinBottle() {
  if (state.isSpinning) return;
  if (state.players.length < 2) return;

  state.isSpinning = true;
  spinBtn.disabled = true;
  truthBtn.disabled = true;
  dareBtn.disabled = true;
  selectedPlayerDisplay.textContent = '🌀 Spinning...';
  contentDisplay.innerHTML = '<span class="placeholder">Spinning the bottle...</span>';
  contentDisplay.classList.remove('active');
  loadingIndicator.classList.add('hidden');

  const n = state.players.length;
  const segment = 360 / n;
  const targetIndex = Math.floor(Math.random() * n);
  const targetAngle = targetIndex * segment;
  const fullSpins = 360 * (5 + Math.floor(Math.random() * 3));

  state.currentRotation += fullSpins + targetAngle;
  state.selectedPlayerIndex = targetIndex;

  bottle.style.transform = `translate(-50%, -50%) rotate(${state.currentRotation}deg)`;

  setTimeout(() => {
    const playerName = state.players[targetIndex];
    selectedPlayerDisplay.textContent = `🎯 ${esc(playerName)}`;
    highlightPlayer(targetIndex);

    state.isSpinning = false;
    spinBtn.disabled = false;
    truthBtn.disabled = false;
    dareBtn.disabled = false;
  }, 4000);
}

// ===== GROQ API (via proxy) =====
async function generateContent(type) {
  if (state.selectedPlayerIndex < 0) {
    contentDisplay.innerHTML = '<span class="placeholder">Spin the bottle first! 🍾</span>';
    return;
  }
  if (state.isLoading) return;

  state.isLoading = true;
  loadingIndicator.classList.remove('hidden');
  contentDisplay.innerHTML = '';
  truthBtn.disabled = true;
  dareBtn.disabled = true;

  state.requestCount++;
  const difficulty = difficultySelect.value;
  const category = categorySelect.value;
  const playerName = state.players[state.selectedPlayerIndex];
  const seed = `${Date.now()}-${state.requestCount}-${Math.random().toString(36).slice(2, 6)}`;

  const systemPrompt = `You are a truth or dare assistant. Generate exactly one unique ${type} for player "${playerName}". Never repeat any previous response. Be creative and concise. Output only the ${type} text.`;

  let userPrompt = `[${seed}] Generate a unique ${difficulty} ${type} for "${playerName}".`;
  if (category !== 'any') userPrompt += ` Category: ${category}.`;
  if (type === 'truth') {
    userPrompt += ` Make it a personal, unexpected question that ${playerName} must answer honestly. Tie it to something the player would never expect.`;
  } else {
    userPrompt += ` Make it an original action ${playerName} must perform. Be creative and safe for a party setting.`;
  }
  userPrompt += ` Return ONLY the ${type} text, nothing else. No quotes, no labels, no prefixes.`;

  try {
    const resp = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'meta-llama/llama-4-scout-17b-16e-instruct',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 1.0,
        max_tokens: 180,
      }),
    });

    if (!resp.ok) {
      const errText = await resp.text();
      throw new Error(`API ${resp.status}: ${errText}`);
    }

    const data = await resp.json();
    let text = data.choices[0].message.content.trim();
    if (text.startsWith('"') && text.endsWith('"')) text = text.slice(1, -1);

    state.recentContent.push(text);
    if (state.recentContent.length > 50) state.recentContent.shift();

    const uniqueSuffix = state.recentContent.filter(c => c === text).length > 1
      ? `<br><span style="font-size:0.65rem;color:var(--deep-pink)">♻️ Spun again — got a repeat!</span>`
      : '';

    const label = type === 'truth' ? '🤫 TRUTH' : '💪 DARE';
    const color = type === 'truth' ? '#0044ff' : '#ff0044';
    contentDisplay.innerHTML = `<span style="display:block;font-size:0.75rem;letter-spacing:2px;color:${color};margin-bottom:8px">${label}</span>${esc(text)}${uniqueSuffix}`;
    contentDisplay.classList.add('active');

  } catch (err) {
    console.error('API error:', err);
    const fallbacks = getFallbackContent(type, difficulty);
    const text = fallbacks[Math.floor(Math.random() * fallbacks.length)];
    const isNetwork = err.message.includes('Failed to fetch') || err.message.includes('NetworkError');
    const isApiErr = err.message.startsWith('API ');
    let detail;
    if (isNetwork) {
      detail = '⚠️ Server not running — run <strong>node server.js</strong> then refresh.';
    } else if (isApiErr) {
      detail = `⚠️ API error — check console (F12) for details. Using offline fallback.`;
    } else {
      detail = '⚠️ Unknown error — check console (F12). Using offline fallback.';
    }
    const label = type === 'truth' ? '🤫 TRUTH (offline)' : '💪 DARE (offline)';
    contentDisplay.innerHTML = `<span style="display:block;font-size:0.75rem;letter-spacing:2px;color:#888;margin-bottom:8px">${label}</span>${esc(text)}<br><br><span style="font-size:0.75rem;color:#888">${detail}</span>`;
    contentDisplay.classList.add('active');
  }

  state.isLoading = false;
  loadingIndicator.classList.add('hidden');
  truthBtn.disabled = false;
  dareBtn.disabled = false;
}

function getFallbackContent(type, difficulty) {
  if (type === 'truth') {
    const bank = {
      easy: [
        "What's the most embarrassing song on your playlist?",
        "What's the last lie you told?",
        "What's your most irrational fear?",
        "What's the weirdest food combination you enjoy?",
        "Have you ever stalked someone on social media?",
      ],
      medium: [
        "What's the most mischievous thing you've done in school?",
        "What secret have you never told your parents?",
        "What's the biggest trouble you've ever been in?",
        "Have you ever pretended to like a gift you hated?",
        "What's the most awkward date you've been on?",
      ],
      hard: [
        "What's the biggest secret you're keeping from your partner?",
        "What's the worst thing you've done to a friend?",
        "Have you ever betrayed someone's trust?",
        "What's the most shameful thing you've done for money?",
        "What truth would ruin your life if it came out?",
      ],
      extreme: [
        "What's the darkest thought you've ever had?",
        "What illegal thing have you done that you got away with?",
        "Who in this room would you swap lives with and why?",
        "What is your most controversial opinion?",
        "What have you done that you'll take to your grave?",
      ],
    };
    return bank[difficulty] || bank.medium;
  }
  const bank = {
    easy: [
      "Do your best impression of another player.",
      "Talk in an accent for the next 3 rounds.",
      "Sing the chorus of your least favorite song.",
      "Do 10 pushups right now.",
      "Speak in rhymes for the next 2 minutes.",
    ],
    medium: [
      "Let another player go through your phone for 30 seconds.",
      "Post an embarrassing selfie on your story.",
      "Do a dramatic reading of the last text you sent.",
      "Call a random contact and sing them Happy Birthday.",
      "Let the group pick your next text to send to anyone.",
    ],
    hard: [
      "Do a prank call and put it on speaker.",
      "Post 'I pick my nose' as your status for 1 hour.",
      "Let the group go through your search history for 1 minute.",
      "Send a voice note to your crush saying something the group decides.",
      "Do a TikTok dance in public (record it).",
    ],
    extreme: [
      "Let the group DM someone from your Instagram.",
      "Post a video of yourself doing the most embarrassing challenge the group picks.",
      "Call your parents and tell them something the group writes.",
      "Let the group pick your profile picture for 24 hours.",
      "Streak outside and shout 'I love chaos!' at the top of your lungs.",
    ],
  };
  return bank[difficulty] || bank.medium;
}

// ===== EVENTS =====
playerInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') addPlayer(); });
addBtn.addEventListener('click', addPlayer);
startBtn.addEventListener('click', startGame);
spinBtn.addEventListener('click', spinBottle);
truthBtn.addEventListener('click', () => generateContent('truth'));
dareBtn.addEventListener('click', () => generateContent('dare'));
resetBtn.addEventListener('click', resetGame);
backBtn.addEventListener('click', goBackToSetup);

let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => { if (state.gameStarted) renderArena(); }, 200);
});

renderPlayerList();
