const START_DATE = new Date(2026, 11, 21);
const sessions = {
  morning: [
    { name: 'Plank', category: 'CORE · STABILITY', art: '▰', hint: 'Brace your core. Keep a straight line from shoulders to heels.', label: 'HOLD', value: 30, unit: 'SEC', sets: 3, timed: true },
    { name: 'Reverse crunch', category: 'CORE · CONTROL', art: '⌁', hint: 'Curl your hips up gently; lower slowly without swinging.', label: 'REPS', value: 12, unit: 'REPS', sets: 3 },
    { name: 'Mountain climbers', category: 'CORE · CONDITIONING', art: '↗', hint: 'Keep shoulders over wrists and alternate knees with control.', label: 'REPS', value: 20, unit: 'TOTAL', sets: 3 },
    { name: 'Dead bugs', category: 'CORE · COORDINATION', art: '✳', hint: 'Keep your lower back gently pressed down. Ten per side.', label: 'REPS', value: '10 / side', unit: '', sets: 3 },
    { name: 'Bicycle crunches', category: 'CORE · ENDURANCE', art: '⤺', hint: 'Rotate through your ribs and keep the movement smooth.', label: 'REPS', value: 20, unit: 'TOTAL', sets: 2 }
  ],
  afternoon: [
    { name: 'Push-ups', category: 'SAPS · UPPER BODY', art: '↟', hint: 'Use a full, comfortable range. Stop while your form is still strong.', label: 'ROUNDS', value: 'QUALITY', unit: 'REPS', sets: 3 },
    { name: 'Sit-ups', category: 'SAPS · CORE TEST', art: '↻', hint: 'Practice at a steady test pace. Keep each rep controlled.', label: 'ROUNDS', value: 'TEST PACE', unit: '', sets: 3 },
    { name: 'Chin-up builder', category: 'SAPS · PULL STRENGTH', art: '↑', hint: 'Build toward your first chin over the bar: assisted reps, slow lowers, or hangs.', label: 'ROUNDS', value: '3–5 REPS', unit: 'OR 10 SEC HANG', sets: 3 },
    { name: '20 m beep test', category: 'SAPS · SHUTTLE RUN', art: '⇄', hint: 'Turn smoothly at each line. Keep a little in reserve for the final shuttles.', label: 'TARGET', value: '35', unit: 'SHUTTLES', sets: 1 },
    { name: 'Punching bag run', category: 'SAPS · SPEED', art: '➜', hint: 'Run 30 metres with quick, relaxed steps. Aim for ten seconds.', label: 'TARGET', value: '10', unit: 'SEC / 30 M', sets: 3 },
    { name: 'Easy cooldown', category: 'RECOVERY · MOBILITY', art: '〜', hint: 'Walk until your breathing settles, then loosen your shoulders and hips.', label: 'TIME', value: '3–5', unit: 'MIN', sets: 1 }
  ]
};

const el = (id) => document.getElementById(id);
const today = new Date();
today.setHours(0, 0, 0, 0);
const dayOffset = Math.floor((today - START_DATE) / 86400000);
const isTrainingDay = dayOffset >= 0 ? dayOffset % 2 === 0 : Math.abs(dayOffset) % 2 === 0;
let selectedSession = 'morning';
let index = 0;
let set = 0;
let timer = null;
let secondsLeft = 0;
const storageKey = `form-plan-${today.toISOString().slice(0, 10)}`;
let progress = JSON.parse(localStorage.getItem(storageKey) || '{"morning":null,"afternoon":null}');

function save() {
  const existing = progress[selectedSession] || { index: 0, set: 0, done: false };
  progress[selectedSession] = { ...existing, index, set, done: existing.done };
  localStorage.setItem(storageKey, JSON.stringify(progress));
}
function loadSession(key) {
  selectedSession = key;
  const saved = progress[key];
  index = saved?.done ? sessions[key].length : (saved?.index || 0);
  set = saved?.set || 0;
  document.querySelectorAll('.session-tab').forEach((tab) => {
    const active = tab.dataset.session === key;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  render();
}
function renderSchedule() {
  el('today-label').textContent = today.toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'short' }).toUpperCase();
  const names = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  el('week-strip').innerHTML = names.map((name, i) => {
    const date = new Date(monday); date.setDate(monday.getDate() + i);
    const offset = Math.round((date - START_DATE) / 86400000);
    const workout = offset >= 0 && offset % 2 === 0;
    const current = date.getTime() === today.getTime();
    return `<div class="day-cell ${workout ? 'training' : ''} ${current ? 'today' : ''}" title="${workout ? 'Training day' : 'Recovery day'}"><b>${name}</b><i></i></div>`;
  }).join('');
  const weekday = today.toLocaleDateString('en-ZA', { weekday: 'long' });
  el('session-date').textContent = `${weekday.toUpperCase()} · ${isTrainingDay ? 'TRAINING DAY' : 'RECOVERY DAY'}`;
  el('session-title').textContent = isTrainingDay ? 'Show up for yourself.' : 'Make room to recover.';
  if (!isTrainingDay) {
    el('footer-status').textContent = 'Recovery is part of the plan. Your next workout is one day away.';
  }
}
function render() {
  const data = sessions[selectedSession];
  const saved = progress[selectedSession];
  el('morning-check').closest('.session-tab').classList.toggle('done', !!progress.morning?.done);
  el('afternoon-check').closest('.session-tab').classList.toggle('done', !!progress.afternoon?.done);
  el('session-count').innerHTML = `${selectedSession === 'morning' ? '01' : '02'} <small>/ 02</small>`;
  const card = el('exercise-card');
  if (!isTrainingDay) {
    card.innerHTML = `<div class="rest-card"><div class="rest-icon">☾</div><span class="exercise-category">RECOVERY · RESET</span><h3>Today is yours to recover.</h3><p>Take an easy walk, stretch gently, and get ready for your next training day.</p><div class="rest-next">NEXT SESSION <b>${new Date(today.getTime() + 86400000).toLocaleDateString('en-ZA', { weekday: 'long' })}</b></div></div>`;
    return;
  }
  if (index >= data.length || saved?.done) {
    card.innerHTML = `<div class="complete-state"><div class="complete-icon">✓</div><span class="exercise-category">${selectedSession === 'morning' ? 'MORNING SESSION' : 'AFTERNOON SESSION'} · COMPLETE</span><h3>That’s in the bank.</h3><p>Nice work showing up. Take a breath, hydrate, and let the progress add up.</p><button class="again-button" id="again-button">Review session <span>↗</span></button></div>`;
    el('again-button').addEventListener('click', () => { index = 0; set = 0; progress[selectedSession] = { index: 0, set: 0, done: false }; save(); render(); });
    return;
  }
  const exercise = data[index];
  el('exercise-category').textContent = exercise.category;
  el('exercise-index').textContent = `${String(index + 1).padStart(2, '0')} — ${String(data.length).padStart(2, '0')}`;
  el('exercise-art').textContent = exercise.art;
  el('exercise-name').textContent = exercise.name;
  el('exercise-hint').textContent = exercise.hint;
  el('prescription-label').textContent = exercise.label;
  el('prescription-value').innerHTML = `${exercise.value} ${exercise.unit ? `<small>${exercise.unit}</small>` : ''}`;
  el('set-value').innerHTML = `${String(set + 1).padStart(2, '0')} <small>/ ${String(exercise.sets).padStart(2, '0')}</small>`;
  el('set-track').innerHTML = Array.from({ length: exercise.sets }, (_, i) => `<span class="set-segment ${i < set ? 'complete' : ''}"></span>`).join('');
  el('button-label').textContent = exercise.timed ? `Start ${exercise.value} sec hold` : (set === exercise.sets - 1 ? 'Complete exercise' : 'Complete set');
  el('timer-line').textContent = '';
  el('timer-line').classList.remove('active');
  el('footer-status').textContent = selectedSession === 'morning' ? 'Easy pace between sets. Focus on clean movement.' : 'Quality over speed. Rest 45–60 seconds between sets.';
  if (saved?.done) progress[selectedSession].done = false;
}
function advanceSet() {
  clearInterval(timer); timer = null;
  const exercise = sessions[selectedSession][index];
  set++;
  if (set >= exercise.sets) { index++; set = 0; }
  if (index >= sessions[selectedSession].length) progress[selectedSession] = { index, set, done: true };
  else progress[selectedSession] = { index, set, done: false };
  save();
  const card = el('exercise-card');
  card.classList.add('changing');
  setTimeout(() => { render(); card.classList.remove('changing'); }, 160);
}
el('complete-button').addEventListener('click', () => {
  if (!isTrainingDay) return;
  const exercise = sessions[selectedSession][index];
  if (exercise?.timed && !timer) {
    secondsLeft = exercise.value;
    el('button-label').textContent = `Hold · ${secondsLeft}s`;
    el('timer-line').textContent = 'Stay steady. You’ve got this.';
    el('timer-line').classList.add('active');
    timer = setInterval(() => {
      secondsLeft--;
      if (secondsLeft <= 0) { advanceSet(); return; }
      el('button-label').textContent = `Hold · ${secondsLeft}s`;
    }, 1000);
    return;
  }
  advanceSet();
});
el('skip-button').addEventListener('click', () => {
  if (!isTrainingDay) return;
  clearInterval(timer); timer = null;
  index++; set = 0;
  progress[selectedSession] = { index, set, done: index >= sessions[selectedSession].length };
  save(); render();
});
document.querySelectorAll('.session-tab').forEach((tab) => tab.addEventListener('click', () => loadSession(tab.dataset.session)));
el('reset-button').addEventListener('click', () => {
  clearInterval(timer); timer = null;
  progress[selectedSession] = null; index = 0; set = 0;
  localStorage.setItem(storageKey, JSON.stringify(progress)); render();
  el('toast').textContent = 'Session restarted'; el('toast').classList.add('show');
  setTimeout(() => el('toast').classList.remove('show'), 1400);
});
renderSchedule();
loadSession('morning');
