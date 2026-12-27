// தமிழ் இலக்கணம் v2 — Shared Interactive Lesson Engine
(() => {
  'use strict';

  // 1. Level Tabs
  const tabs = document.querySelectorAll('.level-tab');
  if (tabs.length) {
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        document.body.setAttribute('data-learner-level', tab.dataset.setLevel);
      });
    });
  }

  // 2. Self-Rule Reflection Persistence (localStorage per lesson)
  document.querySelectorAll('[data-self-rule]').forEach(box => {
    const key = 'v2_self_rule_' + box.dataset.selfRule;
    try {
      const saved = localStorage.getItem(key);
      if (saved) box.value = saved;
    } catch (_) {}
    const saveBtn = document.querySelector(`[data-save-rule="${box.dataset.selfRule}"]`);
    const fb = document.querySelector(`[data-rule-fb="${box.dataset.selfRule}"]`);
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const val = box.value.trim();
        if (!val) {
          if (fb) { fb.textContent = 'உங்கள் சொந்தச் சொற்களில் ஒரு வரி எழுதிப் பாருங்கள்!'; fb.style.color = 'var(--accent)'; }
          return;
        }
        try { localStorage.setItem(key, val); } catch (_) {}
        if (fb) {
          fb.textContent = '✅ அருமை! உங்கள் குறிப்பு உலாவியில் சேமிக்கப்பட்டது. இப்போது கீழே உள்ள மூல விதியுடன் ஒப்பிடுங்கள்.';
          fb.style.color = 'var(--success)';
        }
      });
    }
  });

  // 3. Auto-wire JSON-defined Fill-in-the-Blanks (if present)
  const blankEl = document.getElementById('v2-blanks-data');
  if (blankEl) {
    try {
      const blanks = JSON.parse(blankEl.textContent);
      const fb = document.getElementById('blank-fb');
      const checkBtn = document.getElementById('check-blanks');
      const resetBtn = document.getElementById('reset-blanks');
      if (checkBtn) {
        checkBtn.addEventListener('click', () => {
          let ok = 0;
          blanks.forEach(b => {
            const el = document.getElementById(b.id);
            if (!el) return;
            const val = el.value.trim().toLowerCase();
            el.classList.remove('ok', 'bad');
            if (b.ans.map(a => a.toLowerCase()).includes(val)) { el.classList.add('ok'); ok++; }
            else { el.classList.add('bad'); }
          });
          if (fb) {
            if (ok === blanks.length) {
              fb.textContent = '✅ அருமை! அனைத்து இடங்களையும் சரியாக நிரப்பிவிட்டீர்கள்.';
              fb.style.color = 'var(--success)';
            } else {
              fb.textContent = `❌ ${ok} / ${blanks.length} சரியாக உள்ளது. சிவப்புப் பெட்டிகளை மீண்டும் நிரப்பி முயலுங்கள்.`;
              fb.style.color = 'var(--accent)';
            }
          }
        });
      }
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          blanks.forEach(b => {
            const el = document.getElementById(b.id);
            if (el) { el.value = ''; el.classList.remove('ok', 'bad'); }
          });
          if (fb) fb.textContent = '';
        });
      }
    } catch (_) {}
  }

  // 4. Auto-wire JSON-defined Interactive Quiz (if present)
  const quizDataEl = document.getElementById('v2-quiz-data');
  const quizBox = document.getElementById('quiz');
  const qScore = document.getElementById('quiz-score');
  if (quizDataEl && quizBox) {
    try {
      const QUESTIONS = JSON.parse(quizDataEl.textContent);
      const solved = new Set();
      if (qScore) qScore.textContent = `மதிப்பெண்: 0 / ${QUESTIONS.length}`;

      QUESTIONS.forEach((itemObj, idx) => {
        const { q, opts, ans, why } = itemObj;
        const item = document.createElement('div');
        item.className = 'quiz-item';
        item.innerHTML = `<p style="margin:0; font-weight:700;">${idx + 1}. ${q}</p>`;
        const row = document.createElement('div');
        row.className = 'quiz-opts';
        const fb = document.createElement('p');
        fb.className = 'quiz-fb';
        fb.setAttribute('aria-live', 'polite');

        opts.forEach((opt, i) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'quiz-opt';
          b.textContent = opt;
          b.onclick = () => {
            [...row.children].forEach(c => c.classList.remove('correct', 'wrong'));
            if (i === ans) {
              b.classList.add('correct');
              fb.textContent = '✅ சரி! ' + (why || '');
              fb.style.color = 'var(--success)';
              solved.add(idx);
              if (qScore) qScore.textContent = `மதிப்பெண்: ${solved.size} / ${QUESTIONS.length}`;
            } else {
              b.classList.add('wrong');
              fb.textContent = '❌ மீண்டும் முயலுங்கள்.';
              fb.style.color = 'var(--accent)';
            }
          };
          row.appendChild(b);
        });
        item.append(row, fb);
        quizBox.appendChild(item);
      });
    } catch (_) {}
  }
})();
