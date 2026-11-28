(() => {
  'use strict';

  const LANG_STORAGE_KEY = 'tech_maker_lang_v1';
  const STORAGE_KEY = 'tech_maker_badges_v1';
  const SUPPORTED_LANGS = ['zh-Hant', 'en', 'ko'];

  let currentLang = loadLang();
  let unlockedBadges = loadBadges();
  let activeMachineKey = 'laser';
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let lastRobotMsgKey = null;
  let lastDroneMsgKey = 'msgReady';

  function loadLang() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
    } catch {
      // ignore storage errors
    }
    return 'zh-Hant';
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }

  function getDict() {
    return (window.I18N && window.I18N[currentLang]) || window.I18N['zh-Hant'];
  }

  function getNested(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function formatStr(template, vars) {
    return Object.entries(vars).reduce(
      (str, [key, val]) => str.replace(new RegExp(`\\{${key}\\}`, 'g'), String(val)),
      template
    );
  }

  // === 1. 多語系切換核心 ===
  function applyStaticTranslations() {
    const dict = getDict();
    document.documentElement.lang = currentLang;
    if (dict.pageTitle) document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = getNested(dict, el.dataset.i18n);
      if (typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const val = getNested(dict, el.dataset.i18nHtml);
      if (typeof val === 'string') el.innerHTML = val;
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
  }

  function setLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    currentLang = lang;
    saveLang(lang);
    applyStaticTranslations();
    renderBadgeUI();
    renderQuiz();
    renderQueue();
    renderMachineDetail(activeMachineKey);
    updateSafetyBtn();
    if (lastRobotMsgKey && robotStatus) {
      const msg = getDict().robot[lastRobotMsgKey];
      if (msg) robotStatus.textContent = msg;
    }
    if (lastDroneMsgKey && droneGameMsg) {
      const msg = getDict().drone[lastDroneMsgKey];
      if (msg) droneGameMsg.textContent = msg;
    }
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  // === 2. 集章系統 ===
  function loadBadges() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  function saveBadges() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(unlockedBadges));
    } catch {
      // ignore storage errors
    }
  }

  function unlockBadge(id) {
    if (!unlockedBadges.includes(id)) {
      unlockedBadges.push(id);
      saveBadges();
      renderBadgeUI();
      openBadgeModal();
    } else {
      renderBadgeUI();
    }
  }

  function renderBadgeUI() {
    const dict = getDict();
    const countEl = document.getElementById('badgeCountText');
    if (countEl) {
      countEl.textContent = String(unlockedBadges.length);
    }

    const showcase = document.getElementById('badgesShowcase');
    if (!showcase) return;

    showcase.innerHTML = dict.badges.map((b) => {
      const isUnlocked = unlockedBadges.includes(b.id);
      return `
        <div class="badge-slot ${isUnlocked ? 'unlocked' : ''}">
          <span class="b-icon">${isUnlocked ? b.icon : '🔒'}</span>
          <strong>${b.title}</strong>
          <small>${isUnlocked ? dict.modal.unlockedText : b.desc}</small>
        </div>
      `;
    }).join('');
  }

  const badgeModal = document.getElementById('badgeModal');
  const openBadgeModalBtn = document.getElementById('openBadgeModalBtn');
  const closeBadgeModalBtn = document.getElementById('closeBadgeModalBtn');
  const confirmBadgeModalBtn = document.getElementById('confirmBadgeModalBtn');
  const resetBadgesBtn = document.getElementById('resetBadgesBtn');

  function openBadgeModal() {
    renderBadgeUI();
    if (badgeModal) badgeModal.hidden = false;
  }

  function closeBadgeModal() {
    if (badgeModal) badgeModal.hidden = true;
  }

  openBadgeModalBtn?.addEventListener('click', openBadgeModal);
  closeBadgeModalBtn?.addEventListener('click', closeBadgeModal);
  confirmBadgeModalBtn?.addEventListener('click', closeBadgeModal);
  badgeModal?.addEventListener('click', (e) => {
    if (e.target === badgeModal) closeBadgeModal();
  });

  resetBadgesBtn?.addEventListener('click', () => {
    unlockedBadges = [];
    saveBadges();
    renderBadgeUI();
    updateSafetyBtn();
  });

  // === 3. 運算思維 Bebras 風格測驗 ===
  const quizContainer = document.getElementById('quizContainer');

  function renderQuiz() {
    if (!quizContainer) return;
    const quizDict = getDict().quiz;
    const items = quizDict.items;

    if (quizIndex >= items.length) {
      const passed = quizScore >= 2;
      if (passed) {
        unlockBadge('ct');
      }
      quizContainer.innerHTML = `
        <div class="quiz-feedback">
          <strong>${formatStr(quizDict.resultTitle, { score: quizScore, total: items.length })}</strong>
          <p>${passed ? quizDict.resultPass : quizDict.resultFail}</p>
        </div>
        <button type="button" class="btn btn-primary" id="retryQuizBtn">${quizDict.retryBtn}</button>
      `;
      document.getElementById('retryQuizBtn')?.addEventListener('click', () => {
        quizIndex = 0;
        quizScore = 0;
        quizAnswered = false;
        renderQuiz();
      });
      return;
    }

    const item = items[quizIndex];
    quizAnswered = false;

    quizContainer.innerHTML = `
      <div class="quiz-question">${item.question}</div>
      <div class="quiz-options">
        ${item.options.map((opt, idx) => `
          <button type="button" class="quiz-opt-btn" data-idx="${idx}">${opt}</button>
        `).join('')}
      </div>
      <div id="quizFeedbackArea"></div>
      <div class="quiz-footer">
        <span>${formatStr(quizDict.questionCounter, { current: quizIndex + 1, total: items.length })}</span>
        <button type="button" class="btn btn-primary" id="nextQuizBtn" style="display:none;">${quizDict.nextBtn}</button>
      </div>
    `;

    const optBtns = quizContainer.querySelectorAll('.quiz-opt-btn');
    optBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const chosen = Number(btn.dataset.idx);
        const isCorrect = chosen === item.answer;
        if (isCorrect) quizScore += 1;

        optBtns.forEach((b, i) => {
          b.disabled = true;
          if (i === item.answer) b.classList.add('correct');
          else if (i === chosen) b.classList.add('wrong');
        });

        const fb = document.getElementById('quizFeedbackArea');
        if (fb) {
          fb.innerHTML = `<div class="quiz-feedback">${isCorrect ? quizDict.correctPrefix : quizDict.wrongPrefix} ${item.explain}</div>`;
        }
        const nextBtn = document.getElementById('nextQuizBtn');
        if (nextBtn) {
          nextBtn.style.display = 'inline-flex';
          nextBtn.textContent = quizIndex === items.length - 1 ? quizDict.finishBtn : quizDict.nextBtn;
          nextBtn.addEventListener('click', () => {
            quizIndex += 1;
            renderQuiz();
          });
        }
      });
    });
  }

  // === 4. 積木程式頁籤切換 ===
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.tab;
      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      document.getElementById(targetId)?.classList.add('active');
    });
  });

  // === 5. 積木指令小遊戲（小河龜走迷宮） ===
  const GRID_SIZE = 4;
  const ROCKS = new Set(['1,0', '1,1', '2,3']);
  const START_POS = { r: 0, c: 0 };
  const GOAL_POS = { r: 3, c: 3 };

  let turtlePos = { ...START_POS };
  let commandQueue = [];
  let isRunning = false;

  const robotBoard = document.getElementById('robotBoard');
  const programList = document.getElementById('programList');
  const robotStatus = document.getElementById('robotStatus');

  function setRobotStatus(msgKey) {
    lastRobotMsgKey = msgKey;
    if (!robotStatus) return;
    robotStatus.textContent = msgKey ? getDict().robot[msgKey] : '';
  }

  function renderBoard() {
    if (!robotBoard) return;
    let html = '';
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const key = `${r},${c}`;
        const isRock = ROCKS.has(key);
        const isGoal = r === GOAL_POS.r && c === GOAL_POS.c;
        const isTurtle = r === turtlePos.r && c === turtlePos.c;

        let content = '';
        if (isTurtle) content = '🐢';
        else if (isGoal) content = '🏁';
        else if (isRock) content = '🪨';

        html += `<div class="grid-cell ${isRock ? 'cell-rock' : ''} ${isGoal ? 'cell-goal' : ''}">${content}</div>`;
      }
    }
    robotBoard.innerHTML = html;
  }

  function renderQueue() {
    if (!programList) return;
    const robotDict = getDict().robot;
    const cmdLabels = {
      UP: robotDict.shortUp,
      RIGHT: robotDict.shortRight,
      DOWN: robotDict.shortDown,
      LEFT: robotDict.shortLeft
    };
    if (commandQueue.length === 0) {
      programList.innerHTML = `<span class="empty-hint">${robotDict.emptyHint}</span>`;
      return;
    }
    programList.innerHTML = commandQueue
      .map((cmd, idx) => `<span class="queued-chip">${idx + 1}. ${cmdLabels[cmd]}</span>`)
      .join('');
  }

  document.querySelectorAll('.code-block').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (isRunning) return;
      if (commandQueue.length >= 12) {
        setRobotStatus('msgMax');
        return;
      }
      commandQueue.push(btn.dataset.cmd);
      renderQueue();
      setRobotStatus(null);
    });
  });

  document.getElementById('clearProgramBtn')?.addEventListener('click', () => {
    if (isRunning) return;
    commandQueue = [];
    turtlePos = { ...START_POS };
    renderQueue();
    renderBoard();
    setRobotStatus(null);
  });

  document.getElementById('runProgramBtn')?.addEventListener('click', async () => {
    if (isRunning || commandQueue.length === 0) return;
    isRunning = true;
    turtlePos = { ...START_POS };
    renderBoard();
    setRobotStatus('msgRunning');

    for (const cmd of commandQueue) {
      await new Promise((res) => setTimeout(res, 380));
      let nextR = turtlePos.r;
      let nextC = turtlePos.c;
      if (cmd === 'UP') nextR -= 1;
      if (cmd === 'DOWN') nextR += 1;
      if (cmd === 'LEFT') nextC -= 1;
      if (cmd === 'RIGHT') nextC += 1;

      if (nextR < 0 || nextR >= GRID_SIZE || nextC < 0 || nextC >= GRID_SIZE) {
        setRobotStatus('msgWall');
        isRunning = false;
        return;
      }
      if (ROCKS.has(`${nextR},${nextC}`)) {
        setRobotStatus('msgRock');
        isRunning = false;
        return;
      }

      turtlePos = { r: nextR, c: nextC };
      renderBoard();

      if (turtlePos.r === GOAL_POS.r && turtlePos.c === GOAL_POS.c) {
        setRobotStatus('msgWin');
        isRunning = false;
        unlockBadge('coding');
        return;
      }
    }

    setRobotStatus('msgNotYet');
    isRunning = false;
  });

  // === 6. 創客教室設備互動切換 ===
  const machineDetailBox = document.getElementById('machineDetailBox');
  const makerCards = document.querySelectorAll('.maker-card');

  function renderMachineDetail(key) {
    activeMachineKey = key;
    const dict = getDict();
    const m = dict.machines[key];
    if (!m || !machineDetailBox) return;
    machineDetailBox.innerHTML = `
      <div class="machine-detail-grid">
        <div>
          <h3>${m.title}</h3>
          <p>${m.subtitle}</p>
          <p><strong>${dict.maker.softwareLabel}</strong>${m.software}</p>
          <p><strong>${dict.maker.projectsLabel}</strong></p>
          <ul class="mini-bullets">
            ${m.projects.map((p) => `<li>${p}</li>`).join('')}
          </ul>
        </div>
        <div class="machine-steps-card">
          <h4>${dict.maker.stepsLabel}</h4>
          <ul class="mini-bullets">
            ${m.steps.map((s) => `<li>${s}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;
  }

  makerCards.forEach((card) => {
    card.addEventListener('click', () => {
      makerCards.forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      renderMachineDetail(card.dataset.machine);
    });
  });

  // === 7. 創客安全檢查表 ===
  const safetyChecks = document.querySelectorAll('.safety-check');
  const claimMakerBadgeBtn = document.getElementById('claimMakerBadgeBtn');

  function updateSafetyBtn() {
    if (!claimMakerBadgeBtn) return;
    const safetyDict = getDict().safety;
    const allChecked = Array.from(safetyChecks).every((cb) => cb.checked);
    claimMakerBadgeBtn.disabled = !allChecked;
    claimMakerBadgeBtn.textContent = unlockedBadges.includes('maker')
      ? safetyDict.btnClaimed
      : safetyDict.btn;
  }

  safetyChecks.forEach((cb) => cb.addEventListener('change', updateSafetyBtn));

  claimMakerBadgeBtn?.addEventListener('click', () => {
    unlockBadge('maker');
    updateSafetyBtn();
  });

  // === 8. 虛擬無人機足球互動模擬器 ===
  const dronePlayerEl = document.getElementById('dronePlayer');
  const droneGoalEl = document.getElementById('droneGoal');
  const droneObstacleEl = document.getElementById('droneObstacle');
  const droneScoreText = document.getElementById('droneScoreText');
  const droneGameMsg = document.getElementById('droneGameMsg');
  const droneResetBtn = document.getElementById('droneResetBtn');

  let dronePos = { x: 18, y: 55 };
  let goalPos = { x: 80, y: 45 };
  let cloudPos = { x: 50, y: 55 };
  let droneScore = 0;

  function setDroneMsg(msgKey) {
    lastDroneMsgKey = msgKey;
    if (droneGameMsg && getDict().drone[msgKey]) {
      droneGameMsg.textContent = getDict().drone[msgKey];
    }
  }

  function renderDroneArena() {
    if (dronePlayerEl) {
      dronePlayerEl.style.left = `${dronePos.x}%`;
      dronePlayerEl.style.top = `${dronePos.y}%`;
    }
    if (droneGoalEl) {
      droneGoalEl.style.left = `${goalPos.x}%`;
      droneGoalEl.style.top = `${goalPos.y}%`;
    }
    if (droneObstacleEl) {
      droneObstacleEl.style.left = `${cloudPos.x}%`;
      droneObstacleEl.style.top = `${cloudPos.y}%`;
    }
    if (droneScoreText) {
      droneScoreText.textContent = String(droneScore);
    }
  }

  function randomizeTargets() {
    goalPos = {
      x: 62 + Math.floor(Math.random() * 26),
      y: 26 + Math.floor(Math.random() * 54)
    };
    cloudPos = {
      x: 38 + Math.floor(Math.random() * 22),
      y: 28 + Math.floor(Math.random() * 50)
    };
  }

  function moveDrone(dir) {
    const step = 7;
    if (dir === 'up') dronePos.y = Math.max(20, dronePos.y - step);
    if (dir === 'down') dronePos.y = Math.min(88, dronePos.y + step);
    if (dir === 'left') dronePos.x = Math.max(8, dronePos.x - step);
    if (dir === 'right') dronePos.x = Math.min(92, dronePos.x + step);

    const distCloud = Math.hypot(dronePos.x - cloudPos.x, dronePos.y - cloudPos.y);
    if (distCloud < 10) {
      dronePos = { x: 16, y: 55 };
      setDroneMsg('msgCloud');
      renderDroneArena();
      return;
    }

    const distGoal = Math.hypot(dronePos.x - goalPos.x, dronePos.y - goalPos.y);
    if (distGoal < 11) {
      droneScore += 1;
      dronePos = { x: 16, y: 55 };
      randomizeTargets();
      if (droneScore >= 3) {
        setDroneMsg('msgWin');
        unlockBadge('drone');
      } else {
        setDroneMsg('msgGoal');
      }
    }

    renderDroneArena();
  }

  document.querySelectorAll('.dpad-btn[data-dir]').forEach((btn) => {
    btn.addEventListener('click', () => moveDrone(btn.dataset.dir));
  });

  droneResetBtn?.addEventListener('click', () => {
    droneScore = 0;
    dronePos = { x: 18, y: 55 };
    goalPos = { x: 80, y: 45 };
    cloudPos = { x: 50, y: 55 };
    setDroneMsg('msgReady');
    renderDroneArena();
  });

  document.addEventListener('keydown', (e) => {
    const activeTag = document.activeElement?.tagName;
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
    const keyMap = {
      ArrowUp: 'up',
      w: 'up',
      W: 'up',
      ArrowDown: 'down',
      s: 'down',
      S: 'down',
      ArrowLeft: 'left',
      a: 'left',
      A: 'left',
      ArrowRight: 'right',
      d: 'right',
      D: 'right'
    };
    const dir = keyMap[e.key];
    if (!dir) return;
    const droneSection = document.getElementById('pillar-drone');
    if (droneSection) {
      const rect = droneSection.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        e.preventDefault();
        moveDrone(dir);
      }
    }
  });

  // === 9. 初次啟動 ===
  applyStaticTranslations();
  renderBadgeUI();
  renderQuiz();
  renderBoard();
  renderQueue();
  renderMachineDetail(activeMachineKey);
  updateSafetyBtn();
  renderDroneArena();
})();
