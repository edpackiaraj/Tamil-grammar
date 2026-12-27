// TNPSC தமிழ் ஊடாடும் தேர்வு & ஆதார மதிப்பாய்வு இயந்திரம்
(() => {
  'use strict';

  window.TNPSC_PAPERS = window.TNPSC_PAPERS || {};

  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function getLessonLink(topic) {
    const t = (topic || '').toLowerCase();
    if (t.includes('புணர்ச்சி') || t.includes('சந்தி')) return '../learn.html?level=higher';
    if (t.includes('வேற்றுமை') || t.includes('எச்சம்') || t.includes('இலக்கண')) return '../learn.html?level=school';
    if (t.includes('அடிப்படை') || t.includes('அகர')) return '../learn.html?level=primary';
    return '../learn.html';
  }

  function initExamPage() {
    const root = document.getElementById('exam-app');
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const paperId = params.get('paper') || Object.keys(window.TNPSC_PAPERS)[0];
    const paper = window.TNPSC_PAPERS[paperId];

    if (!paper) {
      root.innerHTML = `<div class="verify-note">தேர்வுத் தாள் கிடைக்கவில்லை. <a href="../tnpsc-tamil.html">TNPSC தமிழ் மையத்திற்குச் செல்லவும்</a>.</div>`;
      return;
    }

    document.title = `${paper.title} | தமிழ் இலக்கணம்`;
    const titleEl = document.getElementById('paper-title');
    const descEl = document.getElementById('paper-desc');
    const crumbEl = document.getElementById('paper-crumb');
    if (titleEl) titleEl.textContent = paper.title;
    if (descEl) descEl.textContent = paper.subtitle;
    if (crumbEl) crumbEl.textContent = paper.shortTitle || paper.title;

    let state = {
      mode: 'exam', // 'exam' | 'practice'
      categoryFilter: 'all',
      questions: [...paper.questions],
      currentIndex: 0,
      answers: {}, // { qIndex: optionIndex }
      marked: {},  // { qIndex: true }
      submitted: false,
      reviewFilter: 'all',
      fontScale: 1,
      elapsedSeconds: 0,
      timerRunning: true,
      timerId: null
    };

    function applyFilter(cat) {
      state.categoryFilter = cat;
      state.questions = cat === 'all'
        ? [...paper.questions]
        : paper.questions.filter(q => q.category === cat);
      state.currentIndex = 0;
      state.answers = {};
      state.marked = {};
      state.submitted = false;
      state.elapsedSeconds = 0;
      render();
    }

    function startTimer() {
      if (state.timerId) clearInterval(state.timerId);
      state.timerId = setInterval(() => {
        if (!state.submitted && state.timerRunning) {
          state.elapsedSeconds++;
          const tb = document.getElementById('exam-timer');
          if (tb) tb.textContent = `⏱ ${formatTime(state.elapsedSeconds)}`;
        }
      }, 1000);
    }

    function saveProgress(correct, total) {
      try {
        const key = 'tnpsc_tamil_progress';
        const prev = JSON.parse(localStorage.getItem(key) || '{}');
        const oldBest = prev[paper.id]?.bestScore || 0;
        prev[paper.id] = {
          title: paper.shortTitle || paper.title,
          lastScore: correct,
          total,
          bestScore: Math.max(oldBest, correct),
          lastDate: new Date().toISOString().slice(0, 10)
        };
        localStorage.setItem(key, JSON.stringify(prev));
      } catch (_) {}
    }

    function submitExam() {
      const answeredCount = Object.keys(state.answers).length;
      const total = state.questions.length;
      if (answeredCount < total) {
        const ok = window.confirm(`மொத்த ${total} வினாக்களில் ${answeredCount} வினாக்களுக்கு மட்டுமே பதிலளித்துள்ளீர்கள். தேர்வை முடிக்கலாமா?`);
        if (!ok) return;
      }
      state.submitted = true;
      state.timerRunning = false;
      let correct = 0;
      state.questions.forEach((q, idx) => {
        if (state.answers[idx] === q.answer) correct++;
      });
      saveProgress(correct, total);
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderTopBar() {
      const cats = ['all', ...Array.from(new Set(paper.questions.map(q => q.category)))];
      return `
        <div class="exam-topbar">
          <div class="exam-controls">
            <button type="button" class="mode-pill ${state.mode === 'exam' ? 'active' : ''}" data-mode="exam">தேர்வுப் பயன்முறை</button>
            <button type="button" class="mode-pill ${state.mode === 'practice' ? 'active' : ''}" data-mode="practice">கற்றல் பயன்முறை (உடனடி விடை)</button>
          </div>
          <div class="exam-controls">
            <span id="exam-timer" class="timer-badge">⏱ ${formatTime(state.elapsedSeconds)}</span>
            <button type="button" class="font-btn" id="font-dec" aria-label="எழுத்து அளவைக் குறை">அ-</button>
            <button type="button" class="font-btn" id="font-inc" aria-label="எழுத்து அளவைக் கூட்டு">அ+</button>
          </div>
        </div>
        <div class="mode-bar" role="group" aria-label="பகுதி வடிகட்டி">
          ${cats.map(c => `
            <button type="button" class="mode-pill ${state.categoryFilter === c ? 'active' : ''}" data-cat="${escapeHtml(c)}">
              ${c === 'all' ? `அனைத்தும் (${paper.questions.length})` : `${escapeHtml(c)} (${paper.questions.filter(q => q.category === c).length})`}
            </button>
          `).join('')}
        </div>
      `;
    }

    function renderQuestionView() {
      const q = state.questions[state.currentIndex];
      const total = state.questions.length;
      const chosen = state.answers[state.currentIndex];
      const showInstant = state.mode === 'practice' && chosen !== undefined;

      const optionsHtml = q.options.map((opt, oi) => {
        let cls = 'option-btn';
        if (chosen === oi) cls += ' selected';
        if (showInstant) {
          if (oi === q.answer) cls += ' correct';
          else if (chosen === oi) cls += ' wrong';
        }
        return `
          <button type="button" class="${cls}" data-opt="${oi}">
            <span class="opt-letter">(${LETTERS[oi]})</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `;
      }).join('');

      const instantProofHtml = showInstant ? `
        <div class="proof-box" style="margin-top:1rem;">
          <p><strong>${chosen === q.answer ? '✔ சரியான விடை!' : `✘ தவறு — சரியான விடை: (${LETTERS[q.answer]}) ${escapeHtml(q.options[q.answer])}`}</strong></p>
          <p><strong>விளக்கம்:</strong> ${escapeHtml(q.explanation)}</p>
          <p><strong>ஆதாரம்:</strong> ${escapeHtml(q.source)}</p>
        </div>
      ` : '';

      const paletteHtml = state.questions.map((_, idx) => {
        let cls = 'palette-btn';
        if (idx === state.currentIndex) cls += ' current';
        if (state.marked[idx]) cls += ' marked';
        else if (state.answers[idx] !== undefined) cls += ' answered';
        const markIcon = state.marked[idx] ? '★' : (state.answers[idx] !== undefined ? '✔' : '');
        return `<button type="button" class="${cls}" data-jump="${idx}" title="வினா ${idx + 1}">${idx + 1}${markIcon ? '' : ''}</button>`;
      }).join('');

      const answeredCount = Object.keys(state.answers).length;
      const markedCount = Object.keys(state.marked).filter(k => state.marked[k]).length;

      return `
        ${renderTopBar()}
        <div class="exam-shell has-palette" style="font-size:${state.fontScale}rem;">
          <div class="question-card">
            <div class="question-meta">
              <span><span class="q-badge">வினா ${state.currentIndex + 1} / ${total}</span> &nbsp; <span class="chip">${escapeHtml(q.category)}</span> · ${escapeHtml(q.topic)}</span>
              <span>அசல் வினா எண்: ${escapeHtml(q.origNo)}</span>
            </div>
            <div class="question-text">${escapeHtml(q.question)}</div>
            <div class="options-list">${optionsHtml}</div>
            ${instantProofHtml}
            <div class="question-actions">
              <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                <button type="button" class="btn btn-outline btn-small" id="btn-prev" ${state.currentIndex === 0 ? 'disabled' : ''}>← முந்தையது</button>
                <button type="button" class="btn btn-outline btn-small" id="btn-mark">${state.marked[state.currentIndex] ? '★ குறிப்பை நீக்கு' : '☆ மறுஆய்வுக்குக் குறி'}</button>
                <button type="button" class="btn btn-outline btn-small" id="btn-clear">விடை நீக்கு</button>
              </div>
              <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                ${state.currentIndex < total - 1
                  ? `<button type="button" class="btn btn-primary btn-small" id="btn-next">அடுத்தது →</button>`
                  : `<button type="button" class="btn btn-primary btn-small" id="btn-submit">தேர்வை முடித்து மதிப்பாய்வு காண்க ✔</button>`}
              </div>
            </div>
          </div>

          <aside class="palette-card" aria-label="வினா வழிசெலுத்தல் பலகம்">
            <h3 style="font-size:1.05rem; margin-bottom:0.4rem;">வினா பலகம்</h3>
            <div class="palette-legend">
              <span>✔ பதிலளித்தவை: ${answeredCount}</span>
              <span>★ மறுஆய்வு: ${markedCount}</span>
              <span>○ மீதம்: ${total - answeredCount}</span>
            </div>
            <div class="palette-grid">${paletteHtml}</div>
            <button type="button" class="btn btn-primary" style="width:100%;" id="btn-submit-side">தேர்வை சமர்ப்பித்து Review காண்க</button>
          </aside>
        </div>
      `;
    }

    function renderReviewView() {
      const total = state.questions.length;
      let correct = 0, wrong = 0, skipped = 0;
      const topicStats = {};

      state.questions.forEach((q, idx) => {
        const chosen = state.answers[idx];
        const t = q.topic || q.category;
        if (!topicStats[t]) topicStats[t] = { total: 0, wrong: 0, category: q.category };
        topicStats[t].total++;

        if (chosen === undefined) {
          skipped++;
        } else if (chosen === q.answer) {
          correct++;
        } else {
          wrong++;
          topicStats[t].wrong++;
        }
      });

      const pct = total ? Math.round((correct / total) * 100) : 0;
      const weakTopics = Object.entries(topicStats).filter(([, v]) => v.wrong > 0);

      const filtered = state.questions.map((q, idx) => ({ q, idx })).filter(({ q, idx }) => {
        const chosen = state.answers[idx];
        if (state.reviewFilter === 'wrong') return chosen !== undefined && chosen !== q.answer;
        if (state.reviewFilter === 'correct') return chosen === q.answer;
        if (state.reviewFilter === 'skipped') return chosen === undefined;
        if (state.reviewFilter === 'marked') return !!state.marked[idx];
        return true;
      });

      const reviewCards = filtered.length ? filtered.map(({ q, idx }) => {
        const chosen = state.answers[idx];
        const isCorrect = chosen === q.answer;
        const isSkipped = chosen === undefined;
        const statusCls = isSkipped ? 'status-skipped' : (isCorrect ? 'status-correct' : 'status-wrong');
        const pill = isSkipped
          ? `<span class="status-pill skip">○ விடுபட்டது</span>`
          : (isCorrect ? `<span class="status-pill ok">✔ சரி</span>` : `<span class="status-pill bad">✘ தவறு</span>`);

        return `
          <article class="review-card ${statusCls}">
            <div class="question-meta">
              <span><strong>வினா ${idx + 1}</strong> (அசல் எண்: ${escapeHtml(q.origNo)}) · <span class="chip">${escapeHtml(q.category)}</span> · ${escapeHtml(q.topic)}</span>
              ${pill}
            </div>
            <div class="question-text" style="font-size:1.05rem;">${escapeHtml(q.question)}</div>
            <p style="margin-bottom:0.4rem;">
              <strong>உங்கள் விடை:</strong> ${isSkipped ? 'பதிலளிக்கவில்லை' : `(${LETTERS[chosen]}) ${escapeHtml(q.options[chosen])}`}<br>
              <strong>சரியான விடை:</strong> <span style="color:#15803d; font-weight:700;">(${LETTERS[q.answer]}) ${escapeHtml(q.options[q.answer])}</span>
            </p>
            <div class="proof-box">
              <p><strong>📖 விளக்கம்:</strong> ${escapeHtml(q.explanation)}</p>
              <p><strong>📚 ஆதாரம் &amp; சான்று:</strong> ${escapeHtml(q.source)}</p>
              <p><a href="${getLessonLink(q.topic)}">சம்பந்தப்பட்ட பாடத்தைக் கற்க →</a> &nbsp;|&nbsp; <a href="../ask-doubt.html">சந்தேகம் கேட்க →</a></p>
            </div>
          </article>
        `;
      }).join('') : `<div class="verify-note">இந்த வடிகட்டியில் வினாக்கள் இல்லை.</div>`;

      return `
        <div class="exam-topbar">
          <div>
            <h2 style="margin:0;">தேர்வு முடிவு &amp; ஆதார மதிப்பாய்வு (Post-Exam Review)</h2>
            <p style="margin:0; color:var(--text-muted); font-size:0.92rem;">${escapeHtml(paper.title)} · எடுத்துக்கொண்ட நேரம்: ${formatTime(state.elapsedSeconds)}</p>
          </div>
          <div class="exam-controls">
            <button type="button" class="btn btn-primary btn-small" id="btn-retry">மீண்டும் தேர்வு எழுதுக ↻</button>
            <a href="../tnpsc-tamil.html" class="btn btn-outline btn-small">அனைத்து வினாத்தாள்கள்</a>
          </div>
        </div>

        <div class="score-summary-grid">
          <div class="score-stat"><span class="val">${correct} / ${total}</span><span class="lbl">மொத்த மதிப்பெண்</span></div>
          <div class="score-stat"><span class="val">${pct}%</span><span class="lbl">துல்லியம்</span></div>
          <div class="score-stat"><span class="val" style="color:#15803d;">${correct}</span><span class="lbl">சரியானவை</span></div>
          <div class="score-stat"><span class="val" style="color:#b91c1c;">${wrong}</span><span class="lbl">தவறானவை</span></div>
          <div class="score-stat"><span class="val" style="color:#64748b;">${skipped}</span><span class="lbl">விடுபட்டவை</span></div>
        </div>

        <div class="diagnostics-box">
          <h3 style="margin-bottom:0.4rem;">தலைப்பு வாரியான பகுப்பாய்வு</h3>
          ${weakTopics.length
            ? `<p style="margin-bottom:0.4rem;">கீழ்க்காணும் தலைப்புகளில் கூடுதல் பயிற்சி தேவை:</p>
               <ul style="margin:0; padding-left:1.25rem;">
                 ${weakTopics.map(([t, v]) => `<li><strong>${escapeHtml(t)}</strong>: ${v.wrong} பிழைகள் (${v.total} வினாக்களில்) — <a href="${getLessonLink(t)}">பாடம் படிக்க</a></li>`).join('')}
               </ul>`
            : `<p style="margin:0;">அருமை! பதிலளித்த அனைத்துத் தலைப்புகளிலும் பிழையின்றிச் சிறப்பாகச் செய்துள்ளீர்கள்.</p>`}
        </div>

        <div class="mode-bar" role="group" aria-label="மதிப்பாய்வு வடிகட்டி">
          <button type="button" class="mode-pill ${state.reviewFilter === 'all' ? 'active' : ''}" data-rf="all">அனைத்தும் (${total})</button>
          <button type="button" class="mode-pill ${state.reviewFilter === 'wrong' ? 'active' : ''}" data-rf="wrong">தவறானவை (${wrong})</button>
          <button type="button" class="mode-pill ${state.reviewFilter === 'correct' ? 'active' : ''}" data-rf="correct">சரியானவை (${correct})</button>
          <button type="button" class="mode-pill ${state.reviewFilter === 'skipped' ? 'active' : ''}" data-rf="skipped">விடுபட்டவை (${skipped})</button>
          <button type="button" class="mode-pill ${state.reviewFilter === 'marked' ? 'active' : ''}" data-rf="marked">குறித்தவை (${Object.keys(state.marked).filter(k => state.marked[k]).length})</button>
        </div>

        <div style="font-size:${state.fontScale}rem;">${reviewCards}</div>
      `;
    }

    function bindEvents() {
      root.querySelectorAll('[data-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.mode = btn.dataset.mode;
          render();
        });
      });

      root.querySelectorAll('[data-cat]').forEach(btn => {
        btn.addEventListener('click', () => applyFilter(btn.dataset.cat));
      });

      root.querySelectorAll('[data-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.answers[state.currentIndex] = Number(btn.dataset.opt);
          render();
        });
      });

      root.querySelectorAll('[data-jump]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.currentIndex = Number(btn.dataset.jump);
          render();
        });
      });

      root.querySelectorAll('[data-rf]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.reviewFilter = btn.dataset.rf;
          render();
        });
      });

      const prevBtn = document.getElementById('btn-prev');
      if (prevBtn) prevBtn.addEventListener('click', () => { if (state.currentIndex > 0) { state.currentIndex--; render(); } });

      const nextBtn = document.getElementById('btn-next');
      if (nextBtn) nextBtn.addEventListener('click', () => { if (state.currentIndex < state.questions.length - 1) { state.currentIndex++; render(); } });

      const markBtn = document.getElementById('btn-mark');
      if (markBtn) markBtn.addEventListener('click', () => { state.marked[state.currentIndex] = !state.marked[state.currentIndex]; render(); });

      const clearBtn = document.getElementById('btn-clear');
      if (clearBtn) clearBtn.addEventListener('click', () => { delete state.answers[state.currentIndex]; render(); });

      const submitBtn = document.getElementById('btn-submit');
      if (submitBtn) submitBtn.addEventListener('click', submitExam);

      const submitSideBtn = document.getElementById('btn-submit-side');
      if (submitSideBtn) submitSideBtn.addEventListener('click', submitExam);

      const retryBtn = document.getElementById('btn-retry');
      if (retryBtn) retryBtn.addEventListener('click', () => applyFilter(state.categoryFilter));

      const fDec = document.getElementById('font-dec');
      if (fDec) fDec.addEventListener('click', () => { state.fontScale = Math.max(0.85, +(state.fontScale - 0.1).toFixed(2)); render(); });

      const fInc = document.getElementById('font-inc');
      if (fInc) fInc.addEventListener('click', () => { state.fontScale = Math.min(1.35, +(state.fontScale + 0.1).toFixed(2)); render(); });
    }

    function render() {
      root.innerHTML = state.submitted ? renderReviewView() : renderQuestionView();
      bindEvents();
    }

    startTimer();
    render();
  }

  document.addEventListener('DOMContentLoaded', initExamPage);
})();
