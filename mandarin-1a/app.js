/**
 * 一上國語期末大挑戰 - 遊戲核心引擎、排行榜、闖關地圖與生字閃卡
 */

(function () {
  'use strict';

  const { renderZhuyin, renderChar, renderBopoOnly, stripMarkup, hydrateDOM } = window.ZhuyinEngine;
  const { AVATARS, CATEGORIES, LESSONS, QUESTIONS } = window.CurriculumData;

  const STORAGE_KEYS = {
    LEADERBOARD: 'g1_mandarin_leaderboard_v1',
    STARS: 'g1_mandarin_stars_v1',
    PREFS: 'g1_mandarin_prefs_v2'
  };

  // ==================== 狀態管理 ====================
  const state = {
    view: 'home',
    zhuyinOn: true,
    voiceOn: false,
    soundOn: true,
    selectedAvatar: AVATARS[0].emoji,
    selectedScope: 'full', // 'full' | 'lesson-1'..'lesson-6' | 'cat-zhuyin'..
    lbFilter: 'all',

    // 測驗狀態
    quiz: {
      active: false,
      playerName: '',
      avatar: AVATARS[0].emoji,
      scopeKey: 'full',
      scopeLabel: '全範圍積分賽',
      questions: [],
      index: 0,
      score: 0,
      correctCount: 0,
      combo: 0,
      maxCombo: 0,
      answered: false,
      timerSec: 25,
      timerId: null,
      wrongItems: []
    },

    // 閃卡狀態
    flashcard: {
      filterLesson: 0, // 0 = 全部
      list: [],
      index: 0,
      flipped: false
    },

    modalLessonId: null
  };

  // ==================== 音效引擎 (Web Audio API) ====================
  let audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = 'sine', delay = 0, gainVal = 0.16) {
    if (!state.soundOn) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  function playSound(kind) {
    if (!state.soundOn) return;
    if (kind === 'correct') {
      playTone(523.25, 0.14, 'triangle', 0, 0.18);
      playTone(659.25, 0.16, 'triangle', 0.1, 0.18);
      playTone(783.99, 0.25, 'triangle', 0.2, 0.2);
    } else if (kind === 'combo') {
      playTone(587.33, 0.12, 'triangle', 0, 0.18);
      playTone(783.99, 0.12, 'triangle', 0.08, 0.18);
      playTone(987.77, 0.14, 'triangle', 0.16, 0.2);
      playTone(1174.66, 0.28, 'triangle', 0.24, 0.22);
    } else if (kind === 'wrong') {
      playTone(280, 0.18, 'sawtooth', 0, 0.1);
      playTone(210, 0.26, 'sawtooth', 0.14, 0.1);
    } else if (kind === 'victory') {
      const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      const delays = [0, 0.12, 0.24, 0.36, 0.52, 0.64];
      notes.forEach((n, i) => playTone(n, 0.25, 'triangle', delays[i], 0.18));
    } else if (kind === 'flip') {
      playTone(440, 0.08, 'sine', 0, 0.1);
    }
  }

  // ==================== 語音朗讀 (Web Speech API 強化版) ====================
  let cachedZhVoice = null;
  let speakTimer = null;
  let activeSpeakBtn = null;
  let toastTimer = null;

  function pickTaiwanVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;

    const preferred = [
      v => /zh[-_]TW/i.test(v.lang) && /HsiaoChen|Yating|Hanhan|Google/i.test(v.name),
      v => /zh[-_]TW/i.test(v.lang),
      v => /國語|臺灣|台灣|Taiwan/i.test(v.name),
      v => /^zh/i.test(v.lang)
    ];

    for (const test of preferred) {
      const found = voices.find(test);
      if (found) {
        cachedZhVoice = found;
        return found;
      }
    }
    return null;
  }

  if ('speechSynthesis' in window) {
    pickTaiwanVoice();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', pickTaiwanVoice);
    } else {
      window.speechSynthesis.onvoiceschanged = pickTaiwanVoice;
    }
  }

  function showVoiceToast(msg) {
    const toast = document.getElementById('voice-toast');
    if (!toast) return;
    toast.innerHTML = renderZhuyin(msg);
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 3600);
  }

  function clearSpeakingUI() {
    if (activeSpeakBtn) {
      activeSpeakBtn.classList.remove('speaking');
      activeSpeakBtn = null;
    }
  }

  function stopSpeech() {
    clearTimeout(speakTimer);
    clearSpeakingUI();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speakText(rawText, btnEl) {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      showVoiceToast('目前瀏覽器不支援語音，請改用系統的瀏覽器開啟喔！');
      return;
    }

    const clean = stripMarkup(rawText)
      .replace(/＿＿＿＿/g, '空格')
      .replace(/＿＿/g, '空格')
      .replace(/「|」|《|》/g, '')
      .trim();
    if (!clean) return;

    const synth = window.speechSynthesis;
    const wasBusy = synth.speaking || synth.pending;
    clearTimeout(speakTimer);
    clearSpeakingUI();
    if (wasBusy) synth.cancel();

    const run = () => {
      const utter = new SpeechSynthesisUtterance(clean);
      const voice = cachedZhVoice || pickTaiwanVoice();
      if (voice) {
        utter.voice = voice;
        utter.lang = voice.lang;
      } else {
        utter.lang = 'zh-TW';
      }
      utter.rate = 0.88;
      utter.pitch = 1.05;
      utter.volume = 1;

      if (btnEl) {
        activeSpeakBtn = btnEl;
        btnEl.classList.add('speaking');
      }

      utter.onend = () => clearSpeakingUI();
      utter.onerror = () => {
        clearSpeakingUI();
        showVoiceToast('若聽不到語音，請直接點兩下網頁檔用瀏覽器開啟喔！');
      };

      // 防止 Chromium 提早回收 utterance 導致語音中斷
      window.__activeUtter = utter;
      if (synth.paused) synth.resume();
      synth.speak(utter);
    };

    // 修正 Windows Chrome/Edge cancel 後立刻 speak 會靜音的問題
    speakTimer = setTimeout(run, wasBusy ? 80 : 10);
  }

  function buildQuestionSpeechText(item, includeOptions) {
    let qText = item.q;
    // 看國字選注音題目：避免唸出考點字而洩漏答案
    if (item.bopoOptions) {
      qText = '請問畫面上框起來的這個字，注音是什麼？';
    }
    if (!includeOptions || item.bopoOptions) {
      return qText;
    }
    const letters = ['A', 'B', 'C', 'D'];
    const optStr = item.shuffledOptions
      .map((opt, idx) => `選項 ${letters[idx]}，${stripMarkup(opt)}`)
      .join('。');
    return `${qText}。${optStr}`;
  }

  // ==================== 彩帶動畫 ====================
  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#FF6B35', '#FBBF24', '#34D399', '#3B82F6', '#EC4899', '#A855F7'];
    const particles = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height * 0.5,
      w: 8 + Math.random() * 8,
      h: 6 + Math.random() * 10,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frame++;
      if (frame < 130) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  // ==================== LocalStorage 讀寫 ====================
  function loadLeaderboard() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.LEADERBOARD);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveLeaderboard(list) {
    try {
      localStorage.setItem(STORAGE_KEYS.LEADERBOARD, JSON.stringify(list));
    } catch (e) {}
  }

  function loadStars() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.STARS);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveStars(map) {
    try {
      localStorage.setItem(STORAGE_KEYS.STARS, JSON.stringify(map));
    } catch (e) {}
  }

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.PREFS);
      if (!raw) return;
      const prefs = JSON.parse(raw);
      if (typeof prefs.zhuyinOn === 'boolean') state.zhuyinOn = prefs.zhuyinOn;
      if (typeof prefs.voiceOn === 'boolean') state.voiceOn = prefs.voiceOn;
      if (typeof prefs.soundOn === 'boolean') state.soundOn = prefs.soundOn;
      if (prefs.selectedAvatar) state.selectedAvatar = prefs.selectedAvatar;
    } catch (e) {}
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEYS.PREFS, JSON.stringify({
        zhuyinOn: state.zhuyinOn,
        voiceOn: state.voiceOn,
        soundOn: state.soundOn,
        selectedAvatar: state.selectedAvatar
      }));
    } catch (e) {}
  }

  // ==================== 工具函式 ====================
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getScopeLabel(scopeKey) {
    if (scopeKey === 'full') return '全範圍（第1～6課）';
    if (scopeKey.startsWith('lesson-')) {
      const id = Number(scopeKey.split('-')[1]);
      const lesson = LESSONS.find(l => l.id === id);
      return lesson ? `${lesson.num}《${lesson.title}》` : '單課挑戰';
    }
    if (scopeKey.startsWith('cat-')) {
      const catId = scopeKey.replace('cat-', '');
      const cat = CATEGORIES[catId];
      return cat ? `${cat.name}專攻` : '專題挑戰';
    }
    return '全部範圍';
  }

  function formatDateShort(ts) {
    const d = new Date(ts);
    const m = d.getMonth() + 1;
    const day = d.getDate();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${m}/${day} ${hh}:${mm}`;
  }

  // ==================== 視圖切換 ====================
  function switchView(viewName) {
    stopQuizTimer();
    stopSpeech();

    state.view = viewName;
    document.querySelectorAll('.view-section').forEach(sec => {
      sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    if (viewName === 'home') renderHomeMiniPodium();
    if (viewName === 'lessons') renderLessonsMap();
    if (viewName === 'flashcards') renderFlashcardView();
    if (viewName === 'leaderboard') renderLeaderboard();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== 首頁設定渲染 ====================
  function renderAvatarPicker() {
    const container = document.getElementById('avatar-picker');
    container.innerHTML = AVATARS.map(av => `
      <button type="button" class="avatar-option ${av.emoji === state.selectedAvatar ? 'selected' : ''}" data-avatar="${av.emoji}">
        <span class="avatar-emoji">${av.emoji}</span>
        <span class="avatar-name">${renderZhuyin(av.name)}</span>
      </button>
    `).join('');

    container.querySelectorAll('.avatar-option').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedAvatar = btn.dataset.avatar;
        savePrefs();
        renderAvatarPicker();
      });
    });
  }

  function renderScopePicker() {
    const container = document.getElementById('scope-picker');
    const scopes = [
      { key: 'full', emoji: '🏆', label: '全範圍（第1～6課・12題）', isFull: true },
      ...LESSONS.map(l => ({
        key: `lesson-${l.id}`,
        emoji: l.emoji,
        label: `${l.num}《${l.title}》`
      }))
    ];

    container.innerHTML = scopes.map(sc => `
      <button type="button" class="scope-btn ${sc.isFull ? 'scope-full' : ''} ${state.selectedScope === sc.key ? 'selected' : ''}" data-scope="${sc.key}">
        <span>${sc.emoji}</span>
        <span>${renderZhuyin(sc.label)}</span>
      </button>
    `).join('');

    container.querySelectorAll('.scope-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedScope = btn.dataset.scope;
        renderScopePicker();
      });
    });
  }

  function renderHomeMiniPodium() {
    const container = document.getElementById('home-mini-podium');
    const lb = loadLeaderboard().slice(0, 3);
    const medals = ['🥇', '🥈', '🥉'];

    if (lb.length === 0) {
      container.innerHTML = `
        <div class="mini-podium-title">
          <span>🏆 ${renderZhuyin('英雄排行榜')}</span>
        </div>
        <div style="text-align:center; padding: 14px 4px; color: #64748B; font-weight:700;">
          ${renderZhuyin('目前還沒有紀錄，快來當第一名！')}
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="mini-podium-title">
        <span>🏆 ${renderZhuyin('目前前三名')}</span>
        <button type="button" id="btn-mini-go-lb" style="font-size:0.88rem; color:#2563EB; font-weight:800;">
          ${renderZhuyin('看全部')} ➡️
        </button>
      </div>
      ${lb.map((item, idx) => `
        <div class="mini-podium-row">
          <div class="mini-podium-left">
            <span>${medals[idx]}</span>
            <span>${item.avatar}</span>
            <span>${escapeText(item.name)}</span>
          </div>
          <span class="mini-podium-score">${item.score} ${renderZhuyin('分')}</span>
        </div>
      `).join('')}
    `;

    const goBtn = document.getElementById('btn-mini-go-lb');
    if (goBtn) goBtn.addEventListener('click', () => switchView('leaderboard'));
  }

  function escapeText(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // ==================== 測驗引擎 ====================
  function buildQuizQuestions(scopeKey) {
    let pool = [];
    let targetCount = 12;

    if (scopeKey === 'full') {
      // 每課平均抽 2 題，共 12 題，確保六課都複習到
      LESSONS.forEach(lesson => {
        const lqs = shuffle(QUESTIONS.filter(q => q.lesson === lesson.id));
        pool.push(...lqs.slice(0, 2));
      });
      pool = shuffle(pool);
    } else if (scopeKey.startsWith('lesson-')) {
      const id = Number(scopeKey.split('-')[1]);
      pool = shuffle(QUESTIONS.filter(q => q.lesson === id));
      targetCount = Math.min(10, pool.length);
      pool = pool.slice(0, targetCount);
    } else {
      pool = shuffle(QUESTIONS).slice(0, 12);
    }

    // 同時將每題選項隨機打亂，並更新正確答案索引
    return pool.map(q => {
      const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
      const mixed = shuffle(indexed);
      return {
        ...q,
        shuffledOptions: mixed.map(m => m.text),
        correctIndex: mixed.findIndex(m => m.isCorrect)
      };
    });
  }

  function startQuiz(scopeKeyOverride) {
    const nameInput = document.getElementById('player-name-input');
    let name = (nameInput.value || '').trim();
    if (!name) {
      name = '小小挑戰者';
    }

    const scopeKey = scopeKeyOverride || state.selectedScope;
    const questions = buildQuizQuestions(scopeKey);

    state.quiz = {
      active: true,
      playerName: name,
      avatar: state.selectedAvatar,
      scopeKey,
      scopeLabel: getScopeLabel(scopeKey),
      questions,
      index: 0,
      score: 0,
      correctCount: 0,
      combo: 0,
      maxCombo: 0,
      answered: false,
      timerSec: 25,
      timerId: null,
      wrongItems: []
    };

    document.getElementById('hud-avatar').textContent = state.quiz.avatar;
    document.getElementById('hud-name').textContent = state.quiz.playerName;
    document.getElementById('hud-scope').innerHTML = renderZhuyin(state.quiz.scopeLabel);

    switchView('quiz');
    renderCurrentQuestion();
  }

  function stopQuizTimer() {
    if (state.quiz.timerId) {
      clearInterval(state.quiz.timerId);
      state.quiz.timerId = null;
    }
  }

  function startQuizTimer() {
    stopQuizTimer();
    state.quiz.timerSec = 25;
    updateTimerUI();

    state.quiz.timerId = setInterval(() => {
      if (state.quiz.answered) {
        stopQuizTimer();
        return;
      }
      state.quiz.timerSec = Math.max(0, state.quiz.timerSec - 1);
      updateTimerUI();
      if (state.quiz.timerSec <= 0) {
        stopQuizTimer();
      }
    }, 1000);
  }

  function updateTimerUI() {
    const pct = (state.quiz.timerSec / 25) * 100;
    document.getElementById('timer-sec').textContent = state.quiz.timerSec;
    document.getElementById('timer-fill').style.width = `${pct}%`;
  }

  function updateQuizHud() {
    const q = state.quiz;
    document.getElementById('hud-progress').textContent = `${q.index + 1} / ${q.questions.length}`;
    document.getElementById('hud-score').textContent = q.score;
    document.getElementById('hud-combo').textContent = q.combo;

    const comboPill = document.getElementById('hud-combo-pill');
    comboPill.classList.toggle('hot', q.combo >= 2);
  }

  function renderCurrentQuestion() {
    const qState = state.quiz;
    const item = qState.questions[qState.index];
    qState.answered = false;

    updateQuizHud();
    startQuizTimer();

    const lesson = LESSONS.find(l => l.id === item.lesson);
    const cat = CATEGORIES[item.cat];

    document.getElementById('q-lesson-tag').innerHTML = renderZhuyin(lesson ? `${lesson.num}《${lesson.title}》` : '');
    document.getElementById('q-cat-tag').innerHTML = `${cat.emoji} ${renderZhuyin(cat.name)}`;
    document.getElementById('q-text').innerHTML = renderZhuyin(item.q);

    const speakAllBtn = document.getElementById('btn-speak-all');
    if (speakAllBtn) {
      speakAllBtn.classList.toggle('hidden', !!item.bopoOptions);
    }

    const feedbackPanel = document.getElementById('feedback-panel');
    feedbackPanel.classList.add('hidden');
    feedbackPanel.classList.remove('is-wrong');

    const letters = ['A', 'B', 'C', 'D'];
    const grid = document.getElementById('options-grid');
    grid.innerHTML = item.shuffledOptions.map((optText, idx) => {
      const contentHtml = item.bopoOptions ? renderBopoOnly(optText) : renderZhuyin(optText);
      return `
        <button type="button" class="option-btn" data-idx="${idx}">
          <span class="option-letter">${letters[idx]}</span>
          <span class="option-text">${contentHtml}</span>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => handleAnswer(Number(btn.dataset.idx)));
    });

    if (state.voiceOn) {
      speakText(buildQuestionSpeechText(item, false), document.getElementById('btn-speak-question'));
    }
  }

  function handleAnswer(selectedIdx) {
    const qState = state.quiz;
    if (qState.answered) return;
    qState.answered = true;
    stopQuizTimer();

    const item = qState.questions[qState.index];
    const isCorrect = selectedIdx === item.correctIndex;

    const buttons = document.querySelectorAll('#options-grid .option-btn');
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === item.correctIndex) {
        btn.classList.add('correct');
      } else if (idx === selectedIdx && !isCorrect) {
        btn.classList.add('wrong');
      }
    });

    const feedbackPanel = document.getElementById('feedback-panel');
    const feedbackEmoji = document.getElementById('feedback-emoji');
    const feedbackTitle = document.getElementById('feedback-title');
    const feedbackPoints = document.getElementById('feedback-points');
    const feedbackExp = document.getElementById('feedback-exp');

    if (isCorrect) {
      qState.correctCount++;
      qState.combo++;
      if (qState.combo > qState.maxCombo) qState.maxCombo = qState.combo;

      const basePts = 100;
      const speedPts = qState.timerSec * 2;
      const comboPts = qState.combo >= 2 ? (qState.combo - 1) * 25 : 0;
      const gained = basePts + speedPts + comboPts;
      qState.score += gained;

      playSound(qState.combo >= 3 ? 'combo' : 'correct');

      feedbackPanel.classList.remove('is-wrong');
      feedbackEmoji.textContent = qState.combo >= 3 ? '🔥' : '🎉';
      feedbackTitle.innerHTML = renderZhuyin(
        qState.combo >= 3 ? `太厲害了！${qState.combo} 連擊！` : '答對了！你好棒！'
      );
      feedbackPoints.innerHTML = renderZhuyin(
        `＋${gained} 分（基本 ${basePts} ＋ 速度 ${speedPts}${comboPts > 0 ? ` ＋ 連擊 ${comboPts}` : ''}）`
      );
    } else {
      qState.combo = 0;
      qState.wrongItems.push({
        q: item.q,
        correctText: item.shuffledOptions[item.correctIndex],
        bopoOptions: item.bopoOptions,
        exp: item.exp
      });

      playSound('wrong');

      feedbackPanel.classList.add('is-wrong');
      feedbackEmoji.textContent = '💪';
      feedbackTitle.innerHTML = renderZhuyin('沒關係，再接再厲！');
      feedbackPoints.innerHTML = renderZhuyin('看看下面的小解析，下次就會囉！');
    }

    feedbackExp.innerHTML = renderZhuyin(item.exp);
    const nextBtn = document.getElementById('btn-next-question');
    const isLast = qState.index >= qState.questions.length - 1;
    nextBtn.innerHTML = isLast
      ? `<span>🏁</span><span>${renderZhuyin('看成績與排行榜')}</span>`
      : `<span>${renderZhuyin('下一題')}</span><span>➡️</span>`;

    updateQuizHud();
    feedbackPanel.classList.remove('hidden');
  }

  function goNextQuestion() {
    const qState = state.quiz;
    if (qState.index < qState.questions.length - 1) {
      qState.index++;
      renderCurrentQuestion();
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    stopQuizTimer();
    const q = state.quiz;
    const accuracy = Math.round((q.correctCount / q.questions.length) * 100);

    // 星星評等
    let stars = 1;
    if (accuracy >= 90) stars = 3;
    else if (accuracy >= 65) stars = 2;

    // 如果是單課模式，保存該課最高星數
    if (q.scopeKey.startsWith('lesson-')) {
      const lessonId = q.scopeKey.split('-')[1];
      const starMap = loadStars();
      starMap[lessonId] = Math.max(starMap[lessonId] || 0, stars);
      saveStars(starMap);
    }

    // 寫入排行榜
    const record = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: q.playerName,
      avatar: q.avatar,
      score: q.score,
      correct: q.correctCount,
      total: q.questions.length,
      accuracy,
      maxCombo: q.maxCombo,
      scopeKey: q.scopeKey,
      scopeLabel: q.scopeLabel,
      date: Date.now()
    };

    const lb = loadLeaderboard();
    lb.push(record);
    lb.sort((a, b) => b.score - a.score || b.accuracy - a.accuracy || b.maxCombo - a.maxCombo);
    const trimmed = lb.slice(0, 50);
    saveLeaderboard(trimmed);

    const rank = trimmed.findIndex(r => r.id === record.id) + 1;

    // 渲染結果頁
    document.getElementById('result-avatar').textContent = q.avatar;
    document.getElementById('result-stars').textContent = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
    document.getElementById('res-score').textContent = q.score;
    document.getElementById('res-acc').textContent = `${accuracy}%`;
    document.getElementById('res-combo').textContent = q.maxCombo;

    let headline = '挑戰完成！繼續加油喔！';
    if (accuracy === 100) headline = '滿分神童！全部都答對太強囉！';
    else if (accuracy >= 80) headline = '超級厲害！期末考一定沒問題！';
    else if (accuracy >= 60) headline = '表現不錯喔！多練習會更棒！';
    document.getElementById('result-headline').innerHTML = `${escapeText(q.playerName)}，${renderZhuyin(headline)}`;

    let rankText = `🏅 進入英雄排行榜第 ${rank} 名！`;
    if (rank === 1) rankText = '👑 恭喜登頂！目前排行榜第 1 名！';
    else if (rank === 2) rankText = '🥈 太棒了！衝上排行榜第 2 名！';
    else if (rank === 3) rankText = '🥉 恭喜登上頒獎台第 3 名！';
    document.getElementById('result-rank-badge').innerHTML = renderZhuyin(rankText);

    // 錯題檢討
    const wrongWrap = document.getElementById('wrong-review');
    const wrongList = document.getElementById('wrong-list');
    if (q.wrongItems.length > 0) {
      wrongWrap.classList.remove('hidden');
      wrongList.innerHTML = q.wrongItems.map((w, idx) => {
        const ansHtml = w.bopoOptions ? renderBopoOnly(w.correctText) : renderZhuyin(w.correctText);
        return `
          <div class="wrong-item">
            <div class="wrong-q">${idx + 1}. ${renderZhuyin(w.q)}</div>
            <div class="wrong-ans">${renderZhuyin('正確答案：')} ${ansHtml}</div>
            <div class="wrong-exp">💡 ${renderZhuyin(w.exp)}</div>
          </div>
        `;
      }).join('');
    } else {
      wrongWrap.classList.add('hidden');
    }

    switchView('result');
    playSound('victory');
    if (accuracy >= 70 || rank <= 3) {
      launchConfetti();
    }
  }

  // ==================== 六課闖關地圖 ====================
  function renderLessonsMap() {
    const grid = document.getElementById('lessons-grid');
    const starMap = loadStars();

    grid.innerHTML = LESSONS.map(lesson => {
      const stars = starMap[lesson.id] || 0;
      const starText = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
      return `
        <div class="lesson-card" style="border-top: 8px solid ${lesson.color};">
          <div class="lesson-top">
            <div class="lesson-emoji">${lesson.emoji}</div>
            <div class="lesson-stars" title="已獲得星星">${starText}</div>
          </div>
          <div>
            <div class="lesson-num">${renderZhuyin(lesson.num)}</div>
            <div class="lesson-title">${renderZhuyin(lesson.title)}</div>
          </div>
          <div class="lesson-meta">
            ${renderZhuyin(`生字 ${lesson.chars.length} 個・課文複習與闖關`)}
          </div>
          <div class="lesson-btns">
            <button type="button" class="btn-secondary btn-view-lesson" data-lesson="${lesson.id}">
              📖 ${renderZhuyin('看課文')}
            </button>
            <button type="button" class="btn-primary btn-play-lesson" data-lesson="${lesson.id}">
              ⚔️ ${renderZhuyin('去闖關')}
            </button>
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.btn-view-lesson').forEach(btn => {
      btn.addEventListener('click', () => openLessonModal(Number(btn.dataset.lesson)));
    });

    grid.querySelectorAll('.btn-play-lesson').forEach(btn => {
      btn.addEventListener('click', () => startQuiz(`lesson-${btn.dataset.lesson}`));
    });
  }

  function openLessonModal(lessonId) {
    const lesson = LESSONS.find(l => l.id === lessonId);
    if (!lesson) return;
    state.modalLessonId = lessonId;

    document.getElementById('modal-lesson-title').innerHTML =
      `${lesson.emoji} ${renderZhuyin(`${lesson.num}《${lesson.title}》`)}`;

    document.getElementById('modal-lesson-text').innerHTML = lesson.text
      .map(line => `<div>${renderZhuyin(line)}</div>`)
      .join('');

    document.getElementById('modal-lesson-chars').innerHTML = lesson.chars
      .map(c => `<span class="modal-char-pill">${renderChar(c.char, c.bopo)}</span>`)
      .join('');

    document.getElementById('lesson-modal').classList.remove('hidden');
  }

  function closeLessonModal() {
    document.getElementById('lesson-modal').classList.add('hidden');
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  // ==================== 生字閃卡複習室 ====================
  function getAllCharsWithLesson() {
    const all = [];
    LESSONS.forEach(lesson => {
      lesson.chars.forEach(c => {
        all.push({
          ...c,
          lessonId: lesson.id,
          lessonNum: lesson.num,
          lessonTitle: lesson.title
        });
      });
    });
    return all;
  }

  function buildFlashcardList() {
    const all = getAllCharsWithLesson();
    if (state.flashcard.filterLesson === 0) {
      state.flashcard.list = all;
    } else {
      state.flashcard.list = all.filter(c => c.lessonId === state.flashcard.filterLesson);
    }
    if (state.flashcard.index >= state.flashcard.list.length) {
      state.flashcard.index = 0;
    }
  }

  function renderFlashcardFilters() {
    const bar = document.getElementById('flashcard-filters');
    const items = [
      { id: 0, label: '全部（74字）' },
      ...LESSONS.map(l => ({ id: l.id, label: `${l.num}（${l.chars.length}字）` }))
    ];

    bar.innerHTML = items.map(it => `
      <button type="button" class="filter-btn ${state.flashcard.filterLesson === it.id ? 'active' : ''}" data-fc-lesson="${it.id}">
        ${renderZhuyin(it.label)}
      </button>
    `).join('');

    bar.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.flashcard.filterLesson = Number(btn.dataset.fcLesson);
        state.flashcard.index = 0;
        state.flashcard.flipped = false;
        renderFlashcardView();
      });
    });
  }

  function renderFlashcardView() {
    buildFlashcardList();
    renderFlashcardFilters();

    const list = state.flashcard.list;
    const item = list[state.flashcard.index];
    if (!item) return;

    const wrap = document.getElementById('flashcard-wrap');
    wrap.classList.toggle('flipped', state.flashcard.flipped);

    document.getElementById('flashcard-counter').textContent = `${state.flashcard.index + 1} / ${list.length}`;
    document.getElementById('fc-lesson-badge').innerHTML = renderZhuyin(`${item.lessonNum}《${item.lessonTitle}》`);
    document.getElementById('fc-big-char').innerHTML = renderChar(item.char, item.bopo);
    document.getElementById('fc-mini-char').innerHTML = renderChar(item.char, item.bopo);

    document.getElementById('fc-stroke-badges').innerHTML = `
      <span class="stroke-pill">${renderZhuyin(`部首：${item.radical}部`)}</span>
      <span class="stroke-pill">${renderZhuyin(`總筆畫：${item.total} 畫`)}</span>
    `;

    document.getElementById('fc-words').innerHTML = renderZhuyin(item.words);
    document.getElementById('fc-tip').innerHTML = renderZhuyin(item.tip);

    // 快速選字格
    const quickGrid = document.getElementById('char-quick-grid');
    quickGrid.innerHTML = list.map((c, idx) => `
      <button type="button" class="char-chip ${idx === state.flashcard.index ? 'active' : ''}" data-fc-idx="${idx}">
        ${renderChar(c.char, c.bopo)}
      </button>
    `).join('');

    quickGrid.querySelectorAll('.char-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        state.flashcard.index = Number(btn.dataset.fcIdx);
        state.flashcard.flipped = false;
        playSound('flip');
        renderFlashcardView();
      });
    });
  }

  // ==================== 英雄排行榜 ====================
  function renderLeaderboard() {
    let list = loadLeaderboard();
    if (state.lbFilter === 'full') {
      list = list.filter(r => r.scopeKey === 'full');
    } else if (state.lbFilter === 'lesson') {
      list = list.filter(r => r.scopeKey && r.scopeKey.startsWith('lesson-'));
    }

    // 頒獎台（順序：2, 1, 3）
    const podium = document.getElementById('podium-stage');
    const top3 = [list[1], list[0], list[2]];
    const podiumMeta = [
      { cls: 'podium-2', medal: '🥈', title: '第 2 名' },
      { cls: 'podium-1', medal: '🥇', title: '第 1 名' },
      { cls: 'podium-3', medal: '🥉', title: '第 3 名' }
    ];

    podium.innerHTML = top3.map((rec, i) => {
      const m = podiumMeta[i];
      if (!rec) {
        return `
          <div class="podium-slot ${m.cls}">
            <div class="podium-avatar">❔</div>
            <div class="podium-name">${renderZhuyin('等待挑戰者')}</div>
            <div class="podium-score">—</div>
            <div class="podium-bar">
              <span>${m.medal}</span>
              <span style="font-size:0.95rem;">${renderZhuyin(m.title)}</span>
            </div>
          </div>
        `;
      }
      return `
        <div class="podium-slot ${m.cls}">
          <div class="podium-avatar">${rec.avatar}</div>
          <div class="podium-name">${escapeText(rec.name)}</div>
          <div class="podium-score">${rec.score} ${renderZhuyin('分')}</div>
          <div class="podium-bar">
            <span>${m.medal}</span>
            <span style="font-size:0.95rem;">${renderZhuyin(m.title)}</span>
          </div>
        </div>
      `;
    }).join('');

    // 完整列表
    const lbList = document.getElementById('lb-list');
    if (list.length === 0) {
      lbList.innerHTML = `<div class="lb-empty">${renderZhuyin('目前還沒有挑戰紀錄，快點按「我也要挑戰」來搶下第一名吧！')}</div>`;
      return;
    }

    const medals = ['🥇', '🥈', '🥉'];
    lbList.innerHTML = list.map((rec, idx) => {
      const rank = idx + 1;
      const rankLabel = rank <= 3 ? medals[idx] : `#${rank}`;
      const rowCls = rank <= 3 ? `rank-${rank}` : '';
      return `
        <div class="lb-row ${rowCls}">
          <div class="lb-rank">${rankLabel}</div>
          <div class="lb-player">
            <span class="lb-player-avatar">${rec.avatar}</span>
            <span>${escapeText(rec.name)}</span>
          </div>
          <span class="lb-badge">${renderZhuyin(rec.scopeLabel || '全部範圍')}</span>
          <span class="lb-meta">${renderZhuyin(`答對率 ${rec.accuracy}%・連擊 ${rec.maxCombo}`)}</span>
          <div class="lb-points">${rec.score} ${renderZhuyin('分')}</div>
        </div>
      `;
    }).join('');
  }

  // ==================== 注音 & 音效切換 ====================
  function applyPrefsUI() {
    document.body.classList.toggle('hide-zhuyin', !state.zhuyinOn);

    const zyBtn = document.getElementById('btn-toggle-zhuyin');
    zyBtn.classList.toggle('active', state.zhuyinOn);
    document.getElementById('zhuyin-toggle-label').innerHTML = renderZhuyin(state.zhuyinOn ? '注音：開' : '注音：關');

    const voiceBtn = document.getElementById('btn-toggle-voice');
    if (voiceBtn) {
      voiceBtn.classList.toggle('active', state.voiceOn);
      document.getElementById('voice-toggle-label').innerHTML = renderZhuyin(state.voiceOn ? '朗讀：開' : '朗讀：關');
    }

    const sndBtn = document.getElementById('btn-toggle-sound');
    sndBtn.classList.toggle('active', state.soundOn);
    document.getElementById('sound-toggle-label').innerHTML = renderZhuyin(state.soundOn ? '音效：開' : '音效：關');
  }

  // ==================== 事件綁定與初始化 ====================
  function bindEvents() {
    // 導覽列
    document.getElementById('btn-brand-home').addEventListener('click', () => switchView('home'));
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // 工具列開關
    document.getElementById('btn-toggle-zhuyin').addEventListener('click', () => {
      state.zhuyinOn = !state.zhuyinOn;
      savePrefs();
      applyPrefsUI();
    });

    document.getElementById('btn-toggle-voice').addEventListener('click', () => {
      state.voiceOn = !state.voiceOn;
      savePrefs();
      applyPrefsUI();
      if (state.voiceOn) {
        speakText('自動語音朗讀已經開啟');
      } else {
        stopSpeech();
      }
    });

    document.getElementById('btn-toggle-sound').addEventListener('click', () => {
      state.soundOn = !state.soundOn;
      savePrefs();
      applyPrefsUI();
      if (state.soundOn) playSound('flip');
    });

    // 首頁開始挑戰
    document.getElementById('btn-start-game').addEventListener('click', () => startQuiz());
    document.getElementById('player-name-input').addEventListener('keydown', e => {
      if (e.key === 'Enter') startQuiz();
    });

    // 答題區按鈕
    document.getElementById('btn-quit-quiz').addEventListener('click', () => switchView('home'));
    document.getElementById('btn-next-question').addEventListener('click', goNextQuestion);
    document.getElementById('btn-speak-question').addEventListener('click', e => {
      const item = state.quiz.questions[state.quiz.index];
      if (item) speakText(buildQuestionSpeechText(item, false), e.currentTarget);
    });
    document.getElementById('btn-speak-all').addEventListener('click', e => {
      const item = state.quiz.questions[state.quiz.index];
      if (item) speakText(buildQuestionSpeechText(item, true), e.currentTarget);
    });

    // 結算頁按鈕
    document.getElementById('btn-res-leaderboard').addEventListener('click', () => switchView('leaderboard'));
    document.getElementById('btn-res-replay').addEventListener('click', () => startQuiz(state.quiz.scopeKey));
    document.getElementById('btn-res-next-student').addEventListener('click', () => {
      const input = document.getElementById('player-name-input');
      input.value = '';
      switchView('home');
      setTimeout(() => input.focus(), 120);
    });

    // 閃卡互動
    const fcWrap = document.getElementById('flashcard-wrap');
    fcWrap.addEventListener('click', e => {
      if (e.target.closest('#btn-fc-speak')) return;
      state.flashcard.flipped = !state.flashcard.flipped;
      fcWrap.classList.toggle('flipped', state.flashcard.flipped);
      playSound('flip');
    });

    document.getElementById('btn-fc-speak').addEventListener('click', e => {
      e.stopPropagation();
      const item = state.flashcard.list[state.flashcard.index];
      if (item) speakText(`${item.char}，${item.words}`, e.currentTarget);
    });

    document.getElementById('btn-fc-prev').addEventListener('click', () => {
      const len = state.flashcard.list.length;
      state.flashcard.index = (state.flashcard.index - 1 + len) % len;
      state.flashcard.flipped = false;
      playSound('flip');
      renderFlashcardView();
    });

    document.getElementById('btn-fc-next').addEventListener('click', () => {
      const len = state.flashcard.list.length;
      state.flashcard.index = (state.flashcard.index + 1) % len;
      state.flashcard.flipped = false;
      playSound('flip');
      renderFlashcardView();
    });

    document.getElementById('btn-fc-random').addEventListener('click', () => {
      const len = state.flashcard.list.length;
      if (len <= 1) return;
      let next = state.flashcard.index;
      while (next === state.flashcard.index) {
        next = Math.floor(Math.random() * len);
      }
      state.flashcard.index = next;
      state.flashcard.flipped = false;
      playSound('flip');
      renderFlashcardView();
    });

    // 排行榜篩選與操作
    document.querySelectorAll('[data-lb-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.lbFilter = btn.dataset.lbFilter;
        document.querySelectorAll('[data-lb-filter]').forEach(b => {
          b.classList.toggle('active', b === btn);
        });
        renderLeaderboard();
      });
    });

    document.getElementById('btn-lb-play').addEventListener('click', () => switchView('home'));
    document.getElementById('btn-lb-clear').addEventListener('click', () => {
      if (window.confirm('確定要清空所有排行榜紀錄嗎？此動作無法復原喔！')) {
        saveLeaderboard([]);
        renderLeaderboard();
        renderHomeMiniPodium();
      }
    });

    // 課文彈窗
    document.getElementById('btn-close-modal').addEventListener('click', closeLessonModal);
    document.getElementById('lesson-modal').addEventListener('click', e => {
      if (e.target.id === 'lesson-modal') closeLessonModal();
    });
    document.getElementById('btn-speak-lesson').addEventListener('click', e => {
      const lesson = LESSONS.find(l => l.id === state.modalLessonId);
      if (lesson) speakText(`${lesson.num}，${lesson.title}。${lesson.text.join('')}`, e.currentTarget);
    });
    document.getElementById('btn-modal-start-lesson').addEventListener('click', () => {
      const id = state.modalLessonId;
      closeLessonModal();
      if (id) startQuiz(`lesson-${id}`);
    });
  }

  function init() {
    loadPrefs();
    hydrateDOM(document);
    applyPrefsUI();
    renderAvatarPicker();
    renderScopePicker();
    renderHomeMiniPodium();
    bindEvents();
    const initialView = new URLSearchParams(window.location.search).get('view');
    if (['lessons', 'flashcards', 'leaderboard'].includes(initialView)) {
      switchView(initialView);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
