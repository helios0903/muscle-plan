/* ============================================
   增肌计划 — 18-Month Muscle Building PWA
   Full Application Logic
   ============================================ */

const App = (() => {
  'use strict';

  // =============================================
  // PROGRAM CONSTANTS
  // =============================================
  const PHASES = [
    { id: 1, months: '1-3',  weightStart: 68, weightEnd: 70, bench: [75,85],  squat: [60,75],   deadlift: [60,75],   focus: '技术重建 Technique Rebuilding', focusDetail: '建立正确的动作模式，打好力量基础。每组注意感受目标肌肉的发力，不要急于加重。' },
    { id: 2, months: '4-6',  weightStart: 70, weightEnd: 72, bench: [85,90],  squat: [75,90],   deadlift: [75,90],   focus: '高容量积累 High Volume', focusDetail: '增加训练量，积累肌肉生长刺激。适当增加每组次数和总组数，保持训练质量。' },
    { id: 3, months: '7-9',  weightStart: 72, weightEnd: 74, bench: [90,95],  squat: [90,105],  deadlift: [90,105],  focus: '力量突破 Strength Breakthrough', focusDetail: '冲击新重量！在保持良好技术的前提下，逐步增加训练强度，突破平台期。' },
    { id: 4, months: '10-12',weightStart: 74, weightEnd: 76, bench: [95,100], squat: [105,115], deadlift: [105,120], focus: '混合训练 Volume+Intensity Hybrid', focusDetail: '结合高容量和高强度训练，同时发展肌肉和力量。周期化安排不同训练日。' },
    { id: 5, months: '13-15',weightStart: 76, weightEnd: 78, bench: [100,105],squat: [115,125], deadlift: [120,130], focus: '力量主导 Strength Dominance', focusDetail: '以大重量复合动作为核心，追求绝对力量的提升。减少辅助动作，集中精力于主项。' },
    { id: 6, months: '16-18',weightStart: 78, weightEnd: 80, bench: [105,110],squat: [125,135], deadlift: [130,140], focus: '巩固塑形 Consolidation & Aesthetics', focusDetail: '巩固已获得的力量和肌肉，注重体型塑造和薄弱部位的补强。享受成果！' },
  ];

  const TRAINING_DAYS = {
    1: { // Monday — Upper A (Push)
      name: '上肢A（推）',
      nameEn: 'Upper A (Push Focus)',
      exercises: [
        { id: 'bench',       zh: '卧推',       en: 'Bench Press',       sets: 4, reps: 5,  isBig3: true,  isUpper: true,  backRisk: false },
        { id: 'incline_db',  zh: '上斜哑铃卧推', en: 'Incline DB Press',  sets: 3, reps: 10, isBig3: false, isUpper: true,  backRisk: false },
        { id: 'db_ohp',      zh: '哑铃肩推',    en: 'DB OHP',            sets: 3, reps: 10, isBig3: false, isUpper: true,  backRisk: false },
        { id: 'lateral',     zh: '侧平举',      en: 'Lateral Raise',     sets: 3, reps: 15, isBig3: false, isUpper: true,  backRisk: false },
        { id: 'tricep_push', zh: '三头下压',     en: 'Tricep Pushdown',   sets: 3, reps: 12, isBig3: false, isUpper: true,  backRisk: false },
      ]
    },
    2: { // Tuesday — Lower A (Quad)
      name: '下肢A（股四头）',
      nameEn: 'Lower A (Quad Focus)',
      exercises: [
        { id: 'squat',       zh: '深蹲',       en: 'Squat',              sets: 4, reps: 5,  isBig3: true,  isUpper: false, backRisk: true },
        { id: 'bss',         zh: '保加利亚分腿蹲', en: 'Bulgarian Split Squat', sets: 3, reps: 10, isBig3: false, isUpper: false, backRisk: false },
        { id: 'leg_press',   zh: '腿举',       en: 'Leg Press',          sets: 3, reps: 12, isBig3: false, isUpper: false, backRisk: false },
        { id: 'leg_curl',    zh: '腿弯举',     en: 'Leg Curl',           sets: 3, reps: 12, isBig3: false, isUpper: false, backRisk: false },
        { id: 'calf',        zh: '提踵',       en: 'Calf Raise',         sets: 3, reps: 15, isBig3: false, isUpper: false, backRisk: false },
      ]
    },
    4: { // Thursday — Upper B (Pull)
      name: '上肢B（拉）',
      nameEn: 'Upper B (Pull Focus)',
      exercises: [
        { id: 'pullup',      zh: '引体/高位下拉', en: 'Pull-up / Lat Pulldown', sets: 4, reps: 8, isBig3: false, isUpper: true, backRisk: false },
        { id: 'cable_row',   zh: '绳索划船',      en: 'Cable Row',              sets: 3, reps: 10, isBig3: false, isUpper: true, backRisk: false },
        { id: 'db_row',      zh: '哑铃划船',      en: 'DB Row',                 sets: 3, reps: 10, isBig3: false, isUpper: true, backRisk: false },
        { id: 'face_pull',   zh: '面拉',          en: 'Face Pull',              sets: 3, reps: 15, isBig3: false, isUpper: true, backRisk: false },
        { id: 'bicep_curl',  zh: '二头弯举',      en: 'Bicep Curl',             sets: 3, reps: 12, isBig3: false, isUpper: true, backRisk: false },
      ]
    },
    5: { // Friday — Lower B (Glute/Ham)
      name: '下肢B（臀/腘）',
      nameEn: 'Lower B (Glute/Ham)',
      exercises: [
        { id: 'deadlift',    zh: '硬拉',        en: 'RDL → Deadlift',     sets: 4, reps: 5,  isBig3: true,  isUpper: false, backRisk: true },
        { id: 'hip_thrust',  zh: '臀推',        en: 'Hip Thrust',          sets: 3, reps: 10, isBig3: false, isUpper: false, backRisk: false },
        { id: 'lying_curl',  zh: '俯卧腿弯举',  en: 'Lying Leg Curl',      sets: 3, reps: 12, isBig3: false, isUpper: false, backRisk: false },
        { id: 'wide_legpress',zh: '宽距腿举',   en: 'Wide Leg Press',      sets: 3, reps: 12, isBig3: false, isUpper: false, backRisk: false },
        { id: 'core',        zh: '核心训练',     en: 'Core Work',           sets: 3, reps: 15, isBig3: false, isUpper: false, backRisk: false },
      ]
    }
  };

  const REST_TIPS = [
    '💤 充足的睡眠是肌肉生长的关键。目标7-9小时。\nQuality sleep is key to muscle growth. Aim for 7-9 hours.',
    '🥩 确保今天摄入足够蛋白质（至少120g）。\nMake sure to hit your protein target today (at least 120g).',
    '🚶 轻度活动如散步30分钟可以促进恢复。\nLight activity like a 30-min walk aids recovery.',
    '💧 多喝水！目标每天2.5-3升。\nStay hydrated! Aim for 2.5-3L of water today.',
    '🧘 做10分钟拉伸或泡沫轴放松紧张的肌肉。\nSpend 10 minutes stretching or foam rolling tight muscles.',
    '📸 今天是拍照记录体型变化的好时机！\nGreat day to take a progress photo!',
  ];

  // =============================================
  // DATA LAYER
  // =============================================
  const data = {
    _cache: {},

    get(key) {
      if (this._cache[key] !== undefined) return this._cache[key];
      try {
        const raw = localStorage.getItem('mp_' + key);
        const val = raw ? JSON.parse(raw) : null;
        this._cache[key] = val;
        return val;
      } catch (e) {
        return null;
      }
    },

    set(key, value) {
      this._cache[key] = value;
      localStorage.setItem('mp_' + key, JSON.stringify(value));
    },

    getProfile() {
      return this.get('profile') || null;
    },

    setProfile(profile) {
      this.set('profile', profile);
    },

    getWorkoutLogs() {
      return this.get('workoutLogs') || [];
    },

    saveWorkout(log) {
      const logs = this.getWorkoutLogs();
      logs.push(log);
      this.set('workoutLogs', logs);
    },

    getBodyMetrics() {
      return this.get('bodyMetrics') || [];
    },

    saveBodyMetric(metric) {
      const metrics = this.getBodyMetrics();
      metrics.push(metric);
      this.set('bodyMetrics', metrics);
    },

    getSettings() {
      return this.get('settings') || { restTime: 90, units: 'metric', reminderTime: '06:30' };
    },

    setSettings(s) {
      this.set('settings', s);
    },

    // Get PR for a specific exercise
    getPR(exerciseId) {
      const logs = this.getWorkoutLogs();
      let maxWeight = 0;
      for (const log of logs) {
        for (const ex of log.exercises) {
          if (ex.id === exerciseId) {
            for (const s of ex.sets) {
              if (s.weight > maxWeight && s.reps > 0) maxWeight = s.weight;
            }
          }
        }
      }
      return maxWeight;
    },

    // Get last workout data for an exercise
    getLastWorkout(exerciseId) {
      const logs = this.getWorkoutLogs();
      for (let i = logs.length - 1; i >= 0; i--) {
        for (const ex of logs[i].exercises) {
          if (ex.id === exerciseId) return ex;
        }
      }
      return null;
    },

    // Get weekly average weight
    getWeeklyWeights() {
      const metrics = this.getBodyMetrics();
      if (metrics.length === 0) return [];
      const weekMap = {};
      for (const m of metrics) {
        const d = new Date(m.date);
        const weekStart = new Date(d);
        weekStart.setDate(d.getDate() - d.getDay());
        const key = weekStart.toISOString().split('T')[0];
        if (!weekMap[key]) weekMap[key] = [];
        weekMap[key].push(m.weight);
      }
      return Object.entries(weekMap).map(([week, weights]) => ({
        week,
        avg: weights.reduce((a, b) => a + b, 0) / weights.length
      })).sort((a, b) => a.week.localeCompare(b.week));
    },

    getStreak() {
      const logs = this.getWorkoutLogs();
      if (logs.length === 0) return 0;
      const weeks = new Set();
      for (const log of logs) {
        const d = new Date(log.date);
        const weekStart = new Date(d);
        weekStart.setDate(d.getDate() - d.getDay());
        weeks.add(weekStart.toISOString().split('T')[0]);
      }
      const sorted = [...weeks].sort().reverse();
      let streak = 0;
      const now = new Date();
      const currentWeekStart = new Date(now);
      currentWeekStart.setDate(now.getDate() - now.getDay());
      let checkWeek = new Date(currentWeekStart);

      for (let i = 0; i < 200; i++) {
        const key = checkWeek.toISOString().split('T')[0];
        if (weeks.has(key)) {
          streak++;
          checkWeek.setDate(checkWeek.getDate() - 7);
        } else {
          break;
        }
      }
      return streak;
    }
  };

  // =============================================
  // PROGRAM CALCULATIONS
  // =============================================
  const program = {
    getCurrentPhase(profile) {
      if (!profile) return { phase: PHASES[0], weekInPhase: 1, dayInProgram: 1, weekInProgram: 1, isDeloadWeek: false };
      const start = new Date(profile.startDate);
      const now = new Date();
      const diffMs = now - start;
      const dayInProgram = Math.max(1, Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1);
      const weekInProgram = Math.ceil(dayInProgram / 7);
      const monthInProgram = Math.min(18, Math.max(1, Math.ceil(dayInProgram / 30)));
      const phaseIndex = Math.min(5, Math.floor((monthInProgram - 1) / 3));
      const phase = PHASES[phaseIndex];
      const phaseStartDay = phaseIndex * 90;
      const dayInPhase = dayInProgram - phaseStartDay;
      const weekInPhase = Math.ceil(dayInPhase / 7);
      const isDeloadWeek = weekInPhase > 0 && weekInPhase % 4 === 0;
      return { phase, weekInPhase, dayInProgram, weekInProgram, monthInProgram, phaseIndex, isDeloadWeek };
    },

    getTodayTraining() {
      const dow = new Date().getDay(); // 0=Sun, 1=Mon, ...
      return TRAINING_DAYS[dow] || null;
    },

    getSuggestedWeight(exerciseId, exercise, isDeloadWeek) {
      const last = data.getLastWorkout(exerciseId);
      if (!last) {
        // Use profile starting weights for big 3
        const profile = data.getProfile();
        if (profile && profile.startingWeights) {
          if (exerciseId === 'bench') return profile.startingWeights.bench;
          if (exerciseId === 'squat') return profile.startingWeights.squat;
          if (exerciseId === 'deadlift') return profile.startingWeights.deadlift;
        }
        return 0;
      }
      // Find the max weight used last time
      let lastWeight = 0;
      let allSetsEasy = true;
      for (const s of last.sets) {
        if (s.weight > lastWeight) lastWeight = s.weight;
        if (s.rpe > 8) allSetsEasy = false;
      }
      if (isDeloadWeek) return Math.round(lastWeight * 0.65 / 2.5) * 2.5;
      // Auto-progression: if all sets RPE <= 8, suggest increase
      if (allSetsEasy && lastWeight > 0) {
        const increment = exercise.isUpper ? 2.5 : 5;
        return lastWeight + increment;
      }
      return lastWeight;
    },

    getDaysUntilNextPhase(profile) {
      if (!profile) return 0;
      const { phaseIndex, dayInProgram } = this.getCurrentPhase(profile);
      const nextPhaseStart = (phaseIndex + 1) * 90;
      return Math.max(0, nextPhaseStart - dayInProgram);
    },

    getPhaseProgress(profile) {
      if (!profile) return 0;
      const { phaseIndex, dayInProgram } = this.getCurrentPhase(profile);
      const phaseStart = phaseIndex * 90;
      const dayInPhase = dayInProgram - phaseStart;
      return Math.min(100, Math.round((dayInPhase / 90) * 100));
    }
  };

  // =============================================
  // ROUTER
  // =============================================
  const router = {
    currentView: 'today',

    go(view) {
      this.currentView = view;
      document.querySelectorAll('.main-content > .view').forEach(v => v.style.display = 'none');
      const target = document.getElementById('view-' + view);
      if (target) {
        target.style.display = 'block';
        target.innerHTML = '';
      }
      // Update nav
      document.querySelectorAll('.nav-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.view === view);
      });
      // Update header title
      const titles = {
        today: '今天 Today',
        workout: '训练记录 Workout',
        progress: '进度 Progress',
        metrics: '体重 Metrics',
        phases: '阶段计划 Phases',
        settings: '设置 Settings'
      };
      document.getElementById('header-title').textContent = titles[view] || '';
      // Render
      views[view]?.render();
      // Scroll to top
      document.querySelector('.main-content').scrollTop = 0;
    }
  };

  // =============================================
  // ONBOARDING
  // =============================================
  const onboarding = {
    step: 1,

    show() {
      document.getElementById('onboarding').style.display = 'block';
      document.getElementById('app').style.display = 'none';
      // Set default date to today
      document.getElementById('onboard-start-date').value = new Date().toISOString().split('T')[0];
    },

    next() {
      const currentStep = document.querySelector(`.onboard-step[data-step="${this.step}"]`);
      // Validate
      if (this.step === 2) {
        const d = document.getElementById('onboard-start-date').value;
        if (!d) { toast('请选择开始日期', 'warning'); return; }
      }
      if (this.step === 3) {
        const w = parseFloat(document.getElementById('onboard-weight').value);
        if (!w || w < 30) { toast('请输入有效体重', 'warning'); return; }
      }
      currentStep.style.display = 'none';
      this.step++;
      const nextStep = document.querySelector(`.onboard-step[data-step="${this.step}"]`);
      if (nextStep) {
        nextStep.style.display = 'block';
        nextStep.classList.add('fade-in');
      }
    },

    complete() {
      const profile = {
        startDate: document.getElementById('onboard-start-date').value,
        bodyweight: parseFloat(document.getElementById('onboard-weight').value),
        startingWeights: {
          bench: parseFloat(document.getElementById('onboard-bench').value) || 75,
          squat: parseFloat(document.getElementById('onboard-squat').value) || 60,
          deadlift: parseFloat(document.getElementById('onboard-deadlift').value) || 60,
        }
      };
      data.setProfile(profile);
      // Save initial body metric
      data.saveBodyMetric({ date: new Date().toISOString().split('T')[0], weight: profile.bodyweight, waist: null });
      // Show app
      document.getElementById('onboarding').style.display = 'none';
      document.getElementById('app').style.display = 'flex';
      updateHeader();
      router.go('today');
      toast('欢迎开始你的增肌之旅！💪', 'success');
    }
  };

  // =============================================
  // VIEWS
  // =============================================
  const views = {};

  // ---------- TODAY ----------
  views.today = {
    render() {
      const container = document.getElementById('view-today');
      const profile = data.getProfile();
      const { phase, weekInPhase, isDeloadWeek, phaseIndex } = program.getCurrentPhase(profile);
      const training = program.getTodayTraining();
      const now = new Date();
      const dateStr = now.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });

      // Weight progress
      const metrics = data.getBodyMetrics();
      const currentWeight = metrics.length > 0 ? metrics[metrics.length - 1].weight : (profile?.bodyweight || 68);
      const weightProgress = Math.min(100, Math.max(0, ((currentWeight - phase.weightStart) / (phase.weightEnd - phase.weightStart)) * 100));

      let html = `
        <div class="today-hero">
          <div class="today-date">${dateStr}</div>
          <div class="today-phase">阶段${phase.id} · 第${weekInPhase}周 ${isDeloadWeek ? '(减载周 Deload)' : ''}</div>
          <div class="today-phase" style="font-size:12px; color:var(--text-muted)">${phase.focus}</div>
        </div>
      `;

      if (isDeloadWeek) {
        html += `
          <div class="deload-banner">
            <h3>🧘 减载周 Deload Week</h3>
            <p>本周使用平时重量的60-70%，让身体充分恢复。\nUse 60-70% of working weights this week for recovery.</p>
          </div>
        `;
      }

      // Stats grid
      html += `
        <div class="stat-grid">
          <div class="stat-card">
            <div class="stat-value">${currentWeight}</div>
            <div class="stat-label">体重 kg</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${phase.weightEnd}</div>
            <div class="stat-label">目标 kg</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${data.getStreak()}</div>
            <div class="stat-label">🔥 连续周</div>
          </div>
        </div>
      `;

      // Weight progress bar
      html += `
        <div style="padding: 0 16px 16px">
          <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--text-secondary); margin-bottom:4px">
            <span>${phase.weightStart}kg</span>
            <span>体重进度 ${Math.round(weightProgress)}%</span>
            <span>${phase.weightEnd}kg</span>
          </div>
          <div class="progress-bar-container">
            <div class="progress-bar" style="width:${weightProgress}%"></div>
          </div>
        </div>
      `;

      if (training) {
        html += `
          <div class="today-hero" style="padding-top:0">
            <div class="today-workout-name">${training.name}</div>
            <div class="today-workout-sub">${training.nameEn}</div>
          </div>
          <div class="exercise-preview">
        `;
        for (const ex of training.exercises) {
          const suggested = program.getSuggestedWeight(ex.id, ex, isDeloadWeek);
          const suggestedStr = suggested > 0 ? `${suggested}kg` : '—';
          html += `
            <div class="exercise-preview-item">
              <div class="exercise-preview-name">
                ${ex.zh}
                <span class="en">${ex.en}</span>
              </div>
              <div class="exercise-preview-detail">
                ${ex.sets}×${ex.reps} · ${suggestedStr}
              </div>
            </div>
          `;
        }
        html += `
          </div>
          <div style="padding:16px">
            <button class="btn-primary btn-lg" onclick="App.router.go('workout')">开始训练 Start Workout 🔥</button>
          </div>
        `;
      } else {
        // Rest day
        const tip = REST_TIPS[Math.floor(Math.random() * REST_TIPS.length)];
        html += `
          <div class="rest-day-container">
            <div class="rest-day-icon">😴</div>
            <div class="rest-day-title">休息日 Rest Day</div>
            <div class="rest-day-tips">${tip}</div>
          </div>
        `;
      }

      // Check if weekly weigh-in needed
      const lastMetric = metrics[metrics.length - 1];
      if (lastMetric) {
        const daysSince = Math.floor((new Date() - new Date(lastMetric.date)) / (1000 * 60 * 60 * 24));
        if (daysSince >= 7) {
          html += `
            <div class="smart-alert alert-info" style="margin: 0 16px 16px">
              <span>⚖️</span>
              <span>距离上次称重已经${daysSince}天了，记得称一下体重！\n${daysSince} days since last weigh-in.</span>
            </div>
          `;
        }
      }

      container.innerHTML = html;
    }
  };

  // ---------- WORKOUT LOGGER ----------
  views.workout = {
    currentWorkout: null,
    restTimerDuration: 90,

    render() {
      const container = document.getElementById('view-workout');
      const profile = data.getProfile();
      const { phase, weekInPhase, isDeloadWeek, phaseIndex } = program.getCurrentPhase(profile);
      const training = program.getTodayTraining();

      if (!training) {
        container.innerHTML = `
          <div class="rest-day-container">
            <div class="rest-day-icon">😴</div>
            <div class="rest-day-title">今天是休息日</div>
            <div class="rest-day-tips">Rest Day — No workout scheduled.</div>
          </div>
        `;
        return;
      }

      const settings = data.getSettings();
      this.restTimerDuration = settings.restTime || 90;

      let html = `
        <div class="workout-header">
          <div class="workout-title">${training.name}</div>
          <div class="workout-phase-info">阶段${phase.id} · 第${weekInPhase}周 ${isDeloadWeek ? '· 减载周' : ''}</div>
        </div>
        <div class="timer-preset-bar">
          ${[60, 90, 120, 180].map(t => `
            <button class="timer-preset ${t === this.restTimerDuration ? 'active' : ''}"
              onclick="App.views.workout.setRestTime(${t})">${t}s</button>
          `).join('')}
        </div>
      `;

      for (let ei = 0; ei < training.exercises.length; ei++) {
        const ex = training.exercises[ei];
        const lastData = data.getLastWorkout(ex.id);
        const suggested = program.getSuggestedWeight(ex.id, ex, isDeloadWeek);
        const pr = data.getPR(ex.id);
        const lastWeightStr = lastData ? `上次 ${lastData.sets[0]?.weight || 0}kg` : '首次';

        html += `
          <div class="exercise-card" id="exercise-card-${ei}">
            <div class="exercise-card-header">
              <div>
                <div class="exercise-name">${ex.zh} <span class="en">${ex.en}</span></div>
                <div style="font-size:11px; color:var(--text-muted); margin-top:2px">${lastWeightStr} ${pr > 0 ? `· PR: ${pr}kg` : ''}</div>
              </div>
              <div class="exercise-suggestion">${suggested > 0 ? `建议 ${suggested}kg` : ''}</div>
            </div>
        `;

        // Lower back warning for phases 1-2
        if (ex.backRisk && phaseIndex < 2) {
          html += `<div class="lower-back-warn">⚠️ 注意腰部安全，控制动作质量 Watch your lower back form</div>`;
        }

        html += `<div class="set-rows">`;
        for (let si = 0; si < ex.sets; si++) {
          const defaultWeight = suggested > 0 ? suggested : '';
          html += `
            <div class="set-row" id="set-${ei}-${si}">
              <span class="set-num">S${si + 1}</span>
              <div class="weight-adjust">
                <button class="btn-adjust" onclick="App.views.workout.adjustWeight(${ei},${si},-2.5)">−</button>
                <input type="number" class="set-input" id="weight-${ei}-${si}" value="${defaultWeight}" step="2.5" placeholder="kg">
                <button class="btn-adjust" onclick="App.views.workout.adjustWeight(${ei},${si},2.5)">+</button>
              </div>
              <span class="set-x">×</span>
              <input type="number" class="set-input" id="reps-${ei}-${si}" value="${ex.reps}" style="width:48px" min="0" max="30">
              <select class="rpe-select" id="rpe-${ei}-${si}">
                <option value="">RPE</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="8.5">8.5</option>
                <option value="9">9</option>
                <option value="9.5">9.5</option>
                <option value="10">10</option>
              </select>
              <button class="set-check" id="check-${ei}-${si}" onclick="App.views.workout.completeSet(${ei},${si})">✓</button>
            </div>
          `;
        }
        html += `</div>`;

        // Notes
        html += `
            <div class="exercise-notes">
              <input type="text" id="notes-${ei}" placeholder="备注 Notes...">
            </div>
          </div>
        `;
      }

      html += `
        <div class="workout-actions">
          <button class="btn-success" onclick="App.views.workout.saveWorkout()">完成训练 Complete Workout ✅</button>
        </div>
        <div style="height:20px"></div>
      `;

      container.innerHTML = html;
    },

    setRestTime(seconds) {
      this.restTimerDuration = seconds;
      document.querySelectorAll('.timer-preset').forEach(b => {
        b.classList.toggle('active', b.textContent === seconds + 's');
      });
      const settings = data.getSettings();
      settings.restTime = seconds;
      data.setSettings(settings);
    },

    adjustWeight(ei, si, delta) {
      const input = document.getElementById(`weight-${ei}-${si}`);
      const current = parseFloat(input.value) || 0;
      const newVal = Math.max(0, current + delta);
      input.value = newVal;
    },

    completeSet(ei, si) {
      const btn = document.getElementById(`check-${ei}-${si}`);
      const isDone = btn.classList.toggle('done');
      if (isDone) {
        // Check for RPE warning (back risk)
        const training = program.getTodayTraining();
        const ex = training.exercises[ei];
        const rpe = parseFloat(document.getElementById(`rpe-${ei}-${si}`).value);
        const profile = data.getProfile();
        const { phaseIndex } = program.getCurrentPhase(profile);

        if (ex.backRisk && rpe >= 9 && phaseIndex < 2) {
          toast('⚠️ RPE较高，注意腰部安全！建议降低重量。\nHigh RPE — watch your lower back!', 'warning');
        }

        // Start rest timer
        timer.start(this.restTimerDuration);
      }
    },

    saveWorkout() {
      const training = program.getTodayTraining();
      if (!training) return;

      const profile = data.getProfile();
      const { phase, weekInPhase } = program.getCurrentPhase(profile);
      const exercises = [];
      let hasData = false;

      for (let ei = 0; ei < training.exercises.length; ei++) {
        const ex = training.exercises[ei];
        const sets = [];
        for (let si = 0; si < ex.sets; si++) {
          const weight = parseFloat(document.getElementById(`weight-${ei}-${si}`).value) || 0;
          const reps = parseInt(document.getElementById(`reps-${ei}-${si}`).value) || 0;
          const rpe = parseFloat(document.getElementById(`rpe-${ei}-${si}`).value) || 0;
          if (weight > 0 || reps > 0) hasData = true;
          sets.push({ weight, reps, rpe });
        }
        const notes = document.getElementById(`notes-${ei}`)?.value || '';
        exercises.push({ id: ex.id, zh: ex.zh, en: ex.en, sets, notes });
      }

      if (!hasData) {
        toast('请至少记录一组训练数据', 'warning');
        return;
      }

      // Check for PRs before saving
      const prsHit = [];
      for (const ex of exercises) {
        const oldPR = data.getPR(ex.id);
        for (const s of ex.sets) {
          if (s.weight > oldPR && s.reps > 0) {
            prsHit.push({ name: ex.zh, weight: s.weight, oldPR });
          }
        }
      }

      // Save
      const log = {
        date: new Date().toISOString().split('T')[0],
        timestamp: Date.now(),
        phase: phase.id,
        week: weekInPhase,
        dayName: training.name,
        exercises
      };
      data.saveWorkout(log);
      updateHeader();

      // Show PR celebration if any
      if (prsHit.length > 0) {
        const pr = prsHit[0];
        celebratePR(`${pr.name}: ${pr.weight}kg`, `之前纪录 Previous: ${pr.oldPR}kg`);
      } else {
        toast('训练已保存！干得漂亮！💪\nWorkout saved! Great job!', 'success');
      }

      // Check auto-progression suggestions
      setTimeout(() => {
        for (const ex of exercises) {
          const ratedSets = ex.sets.filter(s => s.rpe > 0);
          const allEasy = ratedSets.length > 0 && ratedSets.every(s => s.rpe <= 8);
          const training = program.getTodayTraining();
          const exDef = training?.exercises.find(e => e.id === ex.id);
          if (allEasy && exDef) {
            const inc = exDef.isUpper ? 2.5 : 5;
            toast(`📈 ${ex.zh}: 所有组RPE≤8，下次建议+${inc}kg`, 'info');
          }
        }
      }, 3500);

      router.go('today');
    }
  };

  // ---------- PROGRESS DASHBOARD ----------
  views.progress = {
    charts: {},

    render() {
      const container = document.getElementById('view-progress');
      const profile = data.getProfile();
      const { phase, weekInPhase, phaseIndex } = program.getCurrentPhase(profile);
      const phaseProgress = program.getPhaseProgress(profile);
      const streak = data.getStreak();

      let html = `
        <div style="padding:16px">
          <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px">
              <span style="font-weight:700">阶段${phase.id} 进度 Phase Progress</span>
              <span style="color:var(--highlight); font-weight:700">${phaseProgress}%</span>
            </div>
            <div class="progress-bar-container" style="height:10px">
              <div class="progress-bar" style="width:${phaseProgress}%"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--text-muted); margin-top:6px">
              <span>第${weekInPhase}周</span>
              <span>${phase.focus}</span>
            </div>
          </div>
        </div>
      `;

      // Phase roadmap
      html += `<div class="phase-roadmap">`;
      for (const p of PHASES) {
        const cls = p.id === phase.id ? 'current' : (p.id < phase.id ? 'done' : '');
        html += `
          <div class="roadmap-item ${cls}">
            <div class="roadmap-phase">P${p.id}</div>
            <div class="roadmap-label">M${p.months}<br>${p.focus.split(' ')[0]}</div>
          </div>
        `;
      }
      html += `</div>`;

      // Streak
      html += `
        <div style="padding:0 16px">
          <div class="card" style="text-align:center">
            <div style="font-size:36px; font-weight:900; color:var(--highlight)">🔥 ${streak}</div>
            <div style="font-size:13px; color:var(--text-secondary)">连续训练周数 Consecutive Training Weeks</div>
          </div>
        </div>
      `;

      // Charts
      html += `
        <div class="progress-section">
          <h3>📊 体重趋势 Weight Trend</h3>
          <div class="chart-container"><canvas id="chart-weight"></canvas></div>
        </div>
        <div class="progress-section">
          <h3>🏋️ 三大项进步 Big 3 Progress</h3>
          <div class="chart-container" style="height:260px"><canvas id="chart-lifts"></canvas></div>
        </div>
      `;

      // Lift summary cards
      const big3 = ['bench', 'squat', 'deadlift'];
      const big3Labels = { bench: '卧推 Bench', squat: '深蹲 Squat', deadlift: '硬拉 Deadlift' };
      html += `<div class="stat-grid" style="padding:0 16px">`;
      for (const id of big3) {
        const pr = data.getPR(id);
        const target = phase[id] ? phase[id][1] : 0;
        html += `
          <div class="stat-card">
            <div class="stat-value">${pr || '—'}</div>
            <div class="stat-label">${big3Labels[id]}<br>目标: ${target}kg</div>
          </div>
        `;
      }
      html += `</div>`;

      container.innerHTML = html;

      // Render charts after DOM update
      requestAnimationFrame(() => {
        this.renderWeightChart();
        this.renderLiftsChart();
      });
    },

    renderWeightChart() {
      const canvas = document.getElementById('chart-weight');
      if (!canvas) return;
      if (this.charts.weight) this.charts.weight.destroy();

      const weeklyWeights = data.getWeeklyWeights();
      const profile = data.getProfile();
      const { phase } = program.getCurrentPhase(profile);

      const labels = weeklyWeights.map(w => {
        const d = new Date(w.week);
        return `${d.getMonth() + 1}/${d.getDate()}`;
      });
      const values = weeklyWeights.map(w => Math.round(w.avg * 10) / 10);

      // Target line
      const targetLine = values.map(() => phase.weightEnd);

      this.charts.weight = new Chart(canvas, {
        type: 'line',
        data: {
          labels,
          datasets: [
            {
              label: '体重 Weight',
              data: values,
              borderColor: '#E8943A',
              backgroundColor: 'rgba(232,148,58,0.1)',
              fill: true,
              tension: 0.3,
              pointRadius: 3,
              pointBackgroundColor: '#E8943A',
            },
            {
              label: '目标 Target',
              data: targetLine,
              borderColor: 'rgba(76,175,80,0.5)',
              borderDash: [5, 5],
              pointRadius: 0,
              fill: false,
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: true, labels: { color: '#999', font: { size: 11 } } } },
          scales: {
            x: { ticks: { color: '#666', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
            y: { ticks: { color: '#666', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.05)' } }
          }
        }
      });
    },

    renderLiftsChart() {
      const canvas = document.getElementById('chart-lifts');
      if (!canvas) return;
      if (this.charts.lifts) this.charts.lifts.destroy();

      const logs = data.getWorkoutLogs();
      // Extract max weights per session for each big 3 lift
      const liftData = { bench: [], squat: [], deadlift: [] };
      const liftDates = { bench: [], squat: [], deadlift: [] };

      for (const log of logs) {
        for (const ex of log.exercises) {
          if (liftData[ex.id] !== undefined) {
            let maxW = 0;
            for (const s of ex.sets) { if (s.weight > maxW) maxW = s.weight; }
            if (maxW > 0) {
              liftData[ex.id].push(maxW);
              const d = new Date(log.date);
              liftDates[ex.id].push(`${d.getMonth() + 1}/${d.getDate()}`);
            }
          }
        }
      }

      // Use bench dates as base labels (longest)
      const maxLen = Math.max(liftData.bench.length, liftData.squat.length, liftData.deadlift.length);
      const labels = [];
      for (let i = 0; i < maxLen; i++) labels.push(`#${i + 1}`);

      this.charts.lifts = new Chart(canvas, {
        type: 'line',
        data: {
          labels,
          datasets: [
            {
              label: '卧推 Bench',
              data: liftData.bench,
              borderColor: '#E8943A',
              backgroundColor: 'rgba(232,148,58,0.1)',
              tension: 0.3,
              pointRadius: 3,
            },
            {
              label: '深蹲 Squat',
              data: liftData.squat,
              borderColor: '#4CAF50',
              backgroundColor: 'rgba(76,175,80,0.1)',
              tension: 0.3,
              pointRadius: 3,
            },
            {
              label: '硬拉 Deadlift',
              data: liftData.deadlift,
              borderColor: '#2196F3',
              backgroundColor: 'rgba(33,150,243,0.1)',
              tension: 0.3,
              pointRadius: 3,
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: true, labels: { color: '#999', font: { size: 11 } } } },
          scales: {
            x: { ticks: { color: '#666', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
            y: { ticks: { color: '#666', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.05)' }, beginAtZero: false }
          }
        }
      });
    }
  };

  // ---------- BODY METRICS ----------
  views.metrics = {
    render() {
      const container = document.getElementById('view-metrics');
      const profile = data.getProfile();
      const metrics = data.getBodyMetrics();
      const { phase } = program.getCurrentPhase(profile);

      let html = `
        <div class="metric-form">
          <h3 style="font-size:17px; font-weight:700; margin-bottom:16px">记录体重 Log Weight</h3>
          <div class="metric-row">
            <label style="min-width:60px">体重</label>
            <input type="number" id="metric-weight" class="input-field" style="margin:0; flex:1" step="0.1" placeholder="kg">
            <span class="unit">kg</span>
          </div>
          <div class="metric-row">
            <label style="min-width:60px">腰围</label>
            <input type="number" id="metric-waist" class="input-field" style="margin:0; flex:1" step="0.5" placeholder="可选 optional">
            <span class="unit">cm</span>
          </div>
          <button class="btn-primary" onclick="App.views.metrics.save()">保存 Save</button>
        </div>
      `;

      // Smart alerts
      if (metrics.length >= 4) {
        const recent = metrics.slice(-4);
        const oldest = recent[0].weight;
        const newest = recent[recent.length - 1].weight;
        const daySpan = (new Date(recent[recent.length - 1].date) - new Date(recent[0].date)) / (1000 * 60 * 60 * 24);
        const monthlyRate = daySpan > 0 ? ((newest - oldest) / daySpan) * 30 : 0;

        if (monthlyRate > 1.2) {
          html += `
            <div class="smart-alert alert-warning">
              <span>⚠️</span>
              <span>体重增长较快（${monthlyRate.toFixed(1)}kg/月），考虑减少约150kcal。\nGaining too fast — consider reducing 150kcal.</span>
            </div>
          `;
        } else if (Math.abs(newest - oldest) < 0.3 && daySpan > 18) {
          html += `
            <div class="smart-alert alert-warning">
              <span>📊</span>
              <span>体重近3周无变化，考虑增加约150kcal。\nNo weight change in ~3 weeks — consider adding 150kcal.</span>
            </div>
          `;
        } else if (monthlyRate > 0.3 && monthlyRate <= 1.2) {
          html += `
            <div class="smart-alert alert-success">
              <span>✅</span>
              <span>体重增长速度理想（${monthlyRate.toFixed(1)}kg/月），继续保持！\nGaining at a good rate. Keep it up!</span>
            </div>
          `;
        }
      }

      // Chart
      html += `
        <div class="progress-section" style="margin-top:8px">
          <h3>📈 体重趋势 Weight Trend</h3>
          <div class="chart-container"><canvas id="chart-metrics-weight"></canvas></div>
        </div>
      `;

      // History
      html += `<div class="metric-history"><h3 style="font-size:14px; font-weight:700; padding:8px 0; color:var(--text-secondary)">历史记录 History</h3>`;
      const sorted = [...metrics].reverse().slice(0, 20);
      for (const m of sorted) {
        html += `
          <div class="metric-history-item">
            <span class="metric-date">${m.date}</span>
            <span class="metric-value">${m.weight}kg ${m.waist ? `· ${m.waist}cm` : ''}</span>
          </div>
        `;
      }
      html += `</div><div style="height:20px"></div>`;

      container.innerHTML = html;

      requestAnimationFrame(() => this.renderChart());
    },

    save() {
      const weight = parseFloat(document.getElementById('metric-weight').value);
      const waist = parseFloat(document.getElementById('metric-waist').value) || null;
      if (!weight || weight < 30 || weight > 250) {
        toast('请输入有效体重', 'warning');
        return;
      }
      data.saveBodyMetric({ date: new Date().toISOString().split('T')[0], weight, waist });
      toast('体重已记录！ Weight logged!', 'success');
      this.render();
      updateHeader();
    },

    metricsChart: null,

    renderChart() {
      const canvas = document.getElementById('chart-metrics-weight');
      if (!canvas) return;
      if (this.metricsChart) this.metricsChart.destroy();
      const weeklyWeights = data.getWeeklyWeights();
      const profile = data.getProfile();
      const { phase } = program.getCurrentPhase(profile);

      this.metricsChart = new Chart(canvas, {
        type: 'line',
        data: {
          labels: weeklyWeights.map(w => {
            const d = new Date(w.week);
            return `${d.getMonth() + 1}/${d.getDate()}`;
          }),
          datasets: [
            {
              label: '周均体重',
              data: weeklyWeights.map(w => Math.round(w.avg * 10) / 10),
              borderColor: '#E8943A',
              backgroundColor: 'rgba(232,148,58,0.15)',
              fill: true,
              tension: 0.3,
              pointRadius: 4,
              pointBackgroundColor: '#E8943A',
            },
            {
              label: '阶段目标',
              data: weeklyWeights.map(() => phase.weightEnd),
              borderColor: 'rgba(76,175,80,0.4)',
              borderDash: [6, 4],
              pointRadius: 0,
              fill: false,
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: '#999', font: { size: 11 } } } },
          scales: {
            x: { ticks: { color: '#666', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
            y: { ticks: { color: '#666', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.05)' } }
          }
        }
      });
    }
  };

  // ---------- PHASE OVERVIEW ----------
  views.phases = {
    render() {
      const container = document.getElementById('view-phases');
      const profile = data.getProfile();
      const { phase: currentPhase, phaseIndex } = program.getCurrentPhase(profile);
      const daysUntilNext = program.getDaysUntilNextPhase(profile);

      let html = '';

      // Countdown
      if (phaseIndex < 5) {
        html += `
          <div class="phase-detail">
            <div class="phase-countdown">
              <div class="countdown-number">${daysUntilNext}</div>
              <div class="countdown-label">天后进入下一阶段 days until next phase</div>
            </div>
          </div>
        `;
      }

      html += `<div class="phase-detail" style="padding-top:0">`;

      for (const p of PHASES) {
        const isCurrent = p.id === currentPhase.id;
        const isDone = p.id < currentPhase.id;

        html += `
          <div class="phase-card-full ${isCurrent ? 'active' : ''}">
            <div class="phase-number">${isDone ? '✅' : isCurrent ? '🔥' : '🔒'} 阶段 ${p.id} · 月 ${p.months}</div>
            <div class="phase-title">${p.focus}</div>
            <div class="phase-meta">
              <span class="phase-tag">体重 ${p.weightStart}→${p.weightEnd}kg</span>
              <span class="phase-tag">卧推 ${p.bench[0]}→${p.bench[1]}kg</span>
              <span class="phase-tag">深蹲 ${p.squat[0]}→${p.squat[1]}kg</span>
              <span class="phase-tag">硬拉 ${p.deadlift[0]}→${p.deadlift[1]}kg</span>
            </div>
            <div class="phase-targets">
              ${p.focusDetail}
            </div>
            ${isCurrent ? `
              <div style="margin-top:12px">
                <div class="progress-bar-container" style="height:6px">
                  <div class="progress-bar" style="width:${program.getPhaseProgress(profile)}%"></div>
                </div>
                <div style="font-size:11px; color:var(--text-muted); margin-top:4px">${program.getPhaseProgress(profile)}% 完成</div>
              </div>
            ` : ''}
          </div>
        `;
      }

      html += `</div>`;
      container.innerHTML = html;
    }
  };

  // ---------- SETTINGS ----------
  views.settings = {
    render() {
      const container = document.getElementById('view-settings');
      const profile = data.getProfile();
      const settings = data.getSettings();

      let html = `<div class="settings-section">`;

      // Profile
      html += `
        <div class="settings-group">
          <h3>个人信息 Profile</h3>
          <div class="setting-row">
            <div class="setting-label">开始日期<span class="sub">Start Date</span></div>
            <input type="date" id="settings-start-date" class="input-field" style="margin:0; width:auto" value="${profile?.startDate || ''}">
          </div>
          <div class="setting-row">
            <div class="setting-label">当前体重<span class="sub">Current Weight</span></div>
            <div style="display:flex; align-items:center; gap:4px">
              <input type="number" id="settings-weight" class="input-field input-number" style="margin:0; width:70px; font-size:16px" value="${profile?.bodyweight || 68}" step="0.1">
              <span style="color:var(--text-secondary); font-size:13px">kg</span>
            </div>
          </div>
        </div>
      `;

      // Working weights
      html += `
        <div class="settings-group">
          <h3>训练重量 Working Weights (5RM)</h3>
          <div class="setting-row">
            <div class="setting-label">卧推 Bench</div>
            <div style="display:flex; align-items:center; gap:4px">
              <input type="number" id="settings-bench" class="input-field input-number" style="margin:0; width:70px; font-size:16px" value="${profile?.startingWeights?.bench || 75}" step="2.5">
              <span style="color:var(--text-secondary); font-size:13px">kg</span>
            </div>
          </div>
          <div class="setting-row">
            <div class="setting-label">深蹲 Squat</div>
            <div style="display:flex; align-items:center; gap:4px">
              <input type="number" id="settings-squat" class="input-field input-number" style="margin:0; width:70px; font-size:16px" value="${profile?.startingWeights?.squat || 60}" step="5">
              <span style="color:var(--text-secondary); font-size:13px">kg</span>
            </div>
          </div>
          <div class="setting-row">
            <div class="setting-label">硬拉 Deadlift</div>
            <div style="display:flex; align-items:center; gap:4px">
              <input type="number" id="settings-deadlift" class="input-field input-number" style="margin:0; width:70px; font-size:16px" value="${profile?.startingWeights?.deadlift || 60}" step="5">
              <span style="color:var(--text-secondary); font-size:13px">kg</span>
            </div>
          </div>
        </div>
      `;

      // Timer setting
      html += `
        <div class="settings-group">
          <h3>训练设置 Training</h3>
          <div class="setting-row">
            <div class="setting-label">默认休息时间<span class="sub">Default Rest Timer</span></div>
            <select id="settings-rest-time" class="rpe-select" style="min-width:80px">
              <option value="60" ${settings.restTime === 60 ? 'selected' : ''}>60s</option>
              <option value="90" ${settings.restTime === 90 ? 'selected' : ''}>90s</option>
              <option value="120" ${settings.restTime === 120 ? 'selected' : ''}>120s</option>
              <option value="180" ${settings.restTime === 180 ? 'selected' : ''}>180s</option>
            </select>
          </div>
        </div>
      `;

      // Save button
      html += `
        <button class="btn-primary" onclick="App.views.settings.save()">保存设置 Save Settings</button>
      `;

      // Data management
      html += `
        <div class="settings-group" style="margin-top:32px">
          <h3>数据管理 Data</h3>
          <div class="setting-row">
            <div class="setting-label">导出数据<span class="sub">Export Data</span></div>
            <button class="btn-secondary btn-sm" onclick="App.views.settings.exportData()">导出 Export</button>
          </div>
          <div class="setting-row">
            <div class="setting-label">导入数据<span class="sub">Import Data</span></div>
            <button class="btn-secondary btn-sm" onclick="document.getElementById('import-file').click()">导入 Import</button>
            <input type="file" id="import-file" accept=".json" style="display:none" onchange="App.views.settings.importData(event)">
          </div>
          <div class="setting-row">
            <div class="setting-label" style="color:var(--danger)">清除所有数据<span class="sub">Reset All Data</span></div>
            <button class="btn-danger btn-sm" onclick="App.views.settings.resetData()">重置 Reset</button>
          </div>
        </div>
      `;

      html += `</div><div style="height:20px"></div>`;
      container.innerHTML = html;
    },

    save() {
      const profile = data.getProfile() || {};
      profile.startDate = document.getElementById('settings-start-date').value;
      profile.bodyweight = parseFloat(document.getElementById('settings-weight').value) || 68;
      profile.startingWeights = {
        bench: parseFloat(document.getElementById('settings-bench').value) || 75,
        squat: parseFloat(document.getElementById('settings-squat').value) || 60,
        deadlift: parseFloat(document.getElementById('settings-deadlift').value) || 60,
      };
      data.setProfile(profile);

      const settings = data.getSettings();
      settings.restTime = parseInt(document.getElementById('settings-rest-time').value) || 90;
      data.setSettings(settings);

      updateHeader();
      toast('设置已保存！Settings saved!', 'success');
    },

    exportData() {
      const exportObj = {
        profile: data.getProfile(),
        workoutLogs: data.getWorkoutLogs(),
        bodyMetrics: data.getBodyMetrics(),
        settings: data.getSettings(),
        exportDate: new Date().toISOString()
      };
      const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `muscle-plan-backup-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast('数据已导出！Data exported!', 'success');
    },

    importData(event) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target.result);
          if (imported.profile) data.setProfile(imported.profile);
          if (imported.workoutLogs) data.set('workoutLogs', imported.workoutLogs);
          if (imported.bodyMetrics) data.set('bodyMetrics', imported.bodyMetrics);
          if (imported.settings) data.setSettings(imported.settings);
          data._cache = {};
          toast('数据已导入！Data imported!', 'success');
          updateHeader();
          router.go('today');
        } catch (err) {
          toast('导入失败：文件格式错误', 'warning');
        }
      };
      reader.readAsText(file);
    },

    resetData() {
      if (confirm('确定要清除所有数据吗？此操作不可撤销！\nAre you sure? This cannot be undone!')) {
        localStorage.clear();
        data._cache = {};
        location.reload();
      }
    }
  };

  // =============================================
  // REST TIMER
  // =============================================
  const timer = {
    interval: null,
    remaining: 0,
    total: 0,

    start(seconds) {
      this.stop();
      this.total = seconds;
      this.remaining = seconds;
      document.getElementById('rest-timer').style.display = 'flex';
      this.updateDisplay();
      this.interval = setInterval(() => {
        this.remaining--;
        this.updateDisplay();
        if (this.remaining <= 0) {
          this.finish();
        }
      }, 1000);
    },

    updateDisplay() {
      const mins = Math.floor(this.remaining / 60);
      const secs = this.remaining % 60;
      document.getElementById('timer-display').textContent =
        `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      // Update ring
      const ring = document.getElementById('timer-ring');
      const circumference = 2 * Math.PI * 54;
      const progress = this.total > 0 ? (this.total - this.remaining) / this.total : 0;
      ring.style.strokeDasharray = circumference;
      ring.style.strokeDashoffset = circumference * (1 - progress);
    },

    adjust(delta) {
      this.remaining = Math.max(0, this.remaining + delta);
      this.total = Math.max(this.total, this.remaining);
      this.updateDisplay();
    },

    stop() {
      if (this.interval) clearInterval(this.interval);
      this.interval = null;
      document.getElementById('rest-timer').style.display = 'none';
    },

    finish() {
      this.stop();
      // Play sound
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 800;
        gain.gain.value = 0.3;
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
        setTimeout(() => {
          const osc2 = ctx.createOscillator();
          const gain2 = ctx.createGain();
          osc2.connect(gain2);
          gain2.connect(ctx.destination);
          osc2.frequency.value = 1000;
          gain2.gain.value = 0.3;
          osc2.start();
          osc2.stop(ctx.currentTime + 0.3);
        }, 350);
      } catch (e) {}
      // Vibrate
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
      toast('⏱️ 休息结束！开始下一组！\nRest complete! Next set!', 'info');
    }
  };

  // =============================================
  // PR CELEBRATION
  // =============================================
  function celebratePR(detail, sub) {
    const overlay = document.getElementById('pr-celebration');
    document.getElementById('pr-detail').innerHTML = `${detail}<br><span style="font-size:13px">${sub}</span>`;
    overlay.style.display = 'flex';

    // Particles
    const particleContainer = document.getElementById('pr-particles');
    particleContainer.innerHTML = '';
    const colors = ['#E8943A', '#4CAF50', '#2196F3', '#f39c12', '#e74c3c', '#9b59b6'];
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.left = '50%';
      p.style.top = '50%';
      const angle = (Math.random() * 360) * (Math.PI / 180);
      const dist = 80 + Math.random() * 120;
      p.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      p.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
      p.style.animationDelay = `${Math.random() * 0.3}s`;
      particleContainer.appendChild(p);
    }

    // Vibrate
    if (navigator.vibrate) navigator.vibrate([100, 50, 100, 50, 200]);

    // Auto dismiss
    setTimeout(() => { overlay.style.display = 'none'; }, 3000);
    overlay.onclick = () => { overlay.style.display = 'none'; };
  }

  // =============================================
  // TOAST
  // =============================================
  function toast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const t = document.createElement('div');
    t.className = `toast toast-${type}`;
    t.textContent = message;
    container.appendChild(t);
    setTimeout(() => { t.remove(); }, 3000);
  }

  // =============================================
  // HEADER UPDATE
  // =============================================
  function updateHeader() {
    const profile = data.getProfile();
    if (!profile) return;
    const { phase } = program.getCurrentPhase(profile);
    document.getElementById('phase-badge').textContent = `P${phase.id}`;
    document.getElementById('streak-badge').textContent = `🔥 ${data.getStreak()}`;
  }

  // =============================================
  // INIT
  // =============================================
  function init() {
    // Hide splash after animation
    setTimeout(() => {
      document.getElementById('splash').style.display = 'none';

      const profile = data.getProfile();
      if (!profile) {
        onboarding.show();
      } else {
        document.getElementById('app').style.display = 'flex';
        updateHeader();
        router.go('today');
      }
    }, 2000);
  }

  // Register service worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }

  // Boot
  document.addEventListener('DOMContentLoaded', init);

  // Public API
  return {
    router,
    onboarding,
    views,
    timer,
    data,
    program,
    toast
  };
})();
