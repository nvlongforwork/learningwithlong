// Vocabulary for Reading / Vocabulary for Listening (A2 Key): exercises done in order and submitted once, at the last exercise.
// The data file can set moduleName, category (Sheet category) and partCols (Sheet column names).
// Data: data/a2-key_vocab-reading_<test>.json with "type": "vocab-sequence".
// - Students move on only after answering every question of the current exercise ("Bài tiếp").
// - One "Nộp bài" button, on the last exercise. Any blank question anywhere -> jump to that exercise and question.
// - Pass = total >= passMark (90%). Answers + explanations only at >= reviewMark (80%) or for teachers.
// - Exercise 1 (matching) shows right/wrong at once; every 3 wrong tries count as 1 wrong question.
// - Anti-spam: an answer given less than 2 s after the previous one is refused and locks answering for 5 s.
// - Teacher code: free Prev/Next between exercises and can submit with blanks.
(function () {
    'use strict';
    const SPAM_GAP_MS = 2000;
    const SPAM_LOCK_MS = 5000;
    const LETTERS = ['A', 'B', 'C', 'D'];

    let data = null, root = null, state = null;

    const esc = t => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const color = () => (typeof getMaterialColor === 'function' ? getMaterialColor() : '#2B7A8C');
    const teacher = () => typeof isTeacherMode !== 'undefined' && isTeacherMode;
    const student = () => (typeof currentStudent !== 'undefined' && currentStudent) || { name: '', class: '', code: '' };
    const passMark = () => data.passMark || 90;
    const reviewMark = () => data.reviewMark || 80;
    const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
    const moduleName = () => (data && data.moduleName) || 'Vocabulary for Reading';
    // British and American spellings count as the same answer (window.ukUsCanon in app.js)
    const norm = s => { const v = String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:]+$/g, '').replace(/\s+/g, ' ').trim(); return window.ukUsCanon ? window.ukUsCanon(v) : v; };
    const cur = () => data.exercises[state.cur];
    const es = () => state.ex[state.cur];
    const lastIdx = () => data.exercises.length - 1;
    const btnCss = c => 'background:' + c + ';color:white;border:none;border-radius:16px;padding:14px 28px;font-size:22px;font-weight:800;cursor:pointer;box-shadow:0 6px 16px ' + c + '40';
    // Escape, then turn **word** into bold (used for the key words in exercise 1)
    const fmt = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b style="color:#0f172a">$1</b>');
    const plain = t => String(t || '').replace(/\*\*/g, '');
    const isBlank = a => a === undefined || a === null || (typeof a === 'string' && !a.trim());

    // ---------- best result (per student and test) ----------
    const progKey = () => 'vs_progress_' + (student().code || 'guest') + '_' + data.title;
    function loadProgress() { try { return JSON.parse(localStorage.getItem(progKey())) || {}; } catch (e) { return {}; } }
    function saveProgress(p) { try { localStorage.setItem(progKey(), JSON.stringify(p)); } catch (e) {} }

    // ---------- anti-spam ----------
    let lastAnswerAt = 0, lockUntil = 0, lockTimer = null;
    function guardAnswer() {
        if (state && state.finished && !state.review) return false;   // submitted: answers are locked
        const now = Date.now();
        if (now < lockUntil) { showLock(); return false; }
        if (lastAnswerAt && now - lastAnswerAt < SPAM_GAP_MS) { lockUntil = now + SPAM_LOCK_MS; if (state) state.spamLocks = (state.spamLocks || 0) + 1; showLock(); return false; }
        lastAnswerAt = now; return true;
    }
    function showLock() {
        let el = document.getElementById('vs-lock');
        if (!el) {
            el = document.createElement('div'); el.id = 'vs-lock';
            el.style.cssText = 'position:fixed;inset:0;z-index:100001;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:20px';
            document.body.appendChild(el);
        }
        const tick = () => {
            const left = Math.ceil((lockUntil - Date.now()) / 1000);
            if (left <= 0) { el.remove(); clearInterval(lockTimer); lockTimer = null; lastAnswerAt = 0; return; }
            el.innerHTML = '<div style="background:white;border-radius:24px;padding:28px 32px;max-width:520px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.3)">'
                + '<div style="font-size:56px">⏳</div>'
                + '<div style="font-size:26px;font-weight:800;color:#b91c1c;margin:8px 0">Bạn chọn quá nhanh!</div>'
                + '<div style="font-size:20px;color:#475569">Hãy đọc kỹ trước khi chọn. Chờ <b style="font-size:28px;color:#1e293b">' + left + '</b> giây để làm tiếp.</div></div>';
        };
        tick();
        if (!lockTimer) lockTimer = setInterval(tick, 250);
    }

    // ---------- shell ----------
    function openShell() {
        closeShell();
        root = document.createElement('div');
        root.id = 'vs-root';
        root.style.cssText = 'position:fixed;inset:0;z-index:1050;background:#f1f5f9;overflow-y:auto;font-size:20px';
        document.body.appendChild(root);
        document.body.style.overflow = 'hidden';
    }
    function leaveFullscreen() {
        // exitFullscreen() clears the "in full screen" flag first, so leaving it here is not counted as a violation
        if (typeof exitFullscreen === 'function' && (document.fullscreenElement || document.webkitFullscreenElement || (typeof fullscreenActive !== 'undefined' && fullscreenActive))) exitFullscreen();
    }
    function closeShell() {
        window.vsAttemptActive = false;
        leaveFullscreen();
        const r = document.getElementById('vs-root'); if (r) r.remove();
        const l = document.getElementById('vs-lock'); if (l) l.remove();
        document.body.style.overflow = '';
        root = null;
    }
    function studentChip() {
        const s = student();
        const eng = s.englishName ? ' (' + esc(s.englishName) + ')' : '';
        return '<div class="vs-stud" style="display:flex;align-items:center;gap:10px;color:#334155;font-size:20px;min-width:0"><i class="fa-solid fa-user-check" style="color:' + color() + '"></i><b>' + esc(s.name) + eng + '</b>'
            + (s.class ? '<span style="color:#cbd5e1">|</span><span>' + esc(s.class) + '</span>' : '') + '</div>';
    }
    // Step chips 1..5: students can open any exercise they have already reached; teachers any.
    function stepChips() {
        return '<div style="display:flex;gap:8px;flex-wrap:wrap">' + data.exercises.map((ex, k) => {
            const on = k === state.cur;
            const can = state.review || teacher() || k <= state.furthest;
            const complete = !state.review && firstMissing(k) === null;
            const bg = on ? color() : complete ? '#dcfce7' : 'white';
            const fg = on ? 'white' : complete ? '#15803d' : can ? '#334155' : '#cbd5e1';
            return '<button class="vs-step" data-k="' + k + '" ' + (can ? '' : 'disabled') + ' title="' + esc(ex.title) + '" style="width:48px;height:48px;border-radius:14px;font-size:20px;font-weight:800;border:2px solid ' + (on ? color() : complete ? '#86efac' : '#cbd5e1') + ';background:' + bg + ';color:' + fg + ';cursor:' + (can ? 'pointer' : 'not-allowed') + '">'
                + (complete && !on ? '✓' : (can ? k + 1 : '<i class="fa-solid fa-lock" style="font-size:20px"></i>')) + '</button>';
        }).join('') + '</div>';
    }

    // ---------- home ----------
    function renderHome() {
        state = null;
        window.vsAttemptActive = false;
        leaveFullscreen();
        const p = loadProgress();
        const best = p.best;
        const html = '<div style="position:sticky;top:0;z-index:5;background:white;border-bottom:1px solid #e2e8f0;padding:12px 18px;display:flex;align-items:center;gap:12px;flex-wrap:wrap">'
            + '<button id="vs-back" style="width:48px;height:48px;border-radius:50%;border:2px solid #e2e8f0;background:white;cursor:pointer;font-size:22px;color:#475569" aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button>'
            + '<div style="flex:1;min-width:180px"><div style="font-weight:800;color:#1e293b;font-size:22px">' + esc(data.title) + '</div><div style="color:#64748b;font-size:20px">' + esc(moduleName()) + '</div></div>'
            + studentChip() + '</div>'
            + '<div style="max-width:900px;margin:0 auto;padding:24px 16px">'
            + '<div style="background:white;border-radius:20px;border:2px solid #e2e8f0;padding:20px 22px;margin-bottom:18px;color:#334155;line-height:1.6">'
            + '<div style="font-weight:800;font-size:22px;color:#1e293b;margin-bottom:8px"><i class="fa-solid fa-circle-info" style="color:' + color() + '"></i> Cách làm</div>'
            + '<div>• Làm lần lượt ' + data.exercises.length + ' bài. Làm hết các câu của một bài mới sang được bài tiếp theo.</div>'
            + '<div>• Nộp bài một lần ở Bài ' + data.exercises.length + '. Đạt <b>từ ' + passMark() + '%</b> là <b>Passed</b>; từ ' + reviewMark() + '% được xem đáp án và giải thích.</div>'
            + '<div>• Không chọn đáp án liên tục: chọn quá nhanh sẽ bị khoá 5 giây.</div></div>'
            + (best != null ? '<div style="text-align:center;margin:0 0 12px;color:#475569">Kết quả cao nhất: <b style="color:' + (best >= passMark() ? '#15803d' : '#c2410c') + '">' + best + '%</b>' + (p.passed ? ' · <b style="color:#15803d">Passed</b>' : '') + ' · ' + (p.attempts || 0) + ' lần làm</div>' : '')
            + '<div style="text-align:center;margin:0 0 20px"><button id="vs-start" style="' + btnCss(color()) + '"><i class="fa-solid fa-play"></i> ' + (best != null ? 'Làm lại từ đầu' : 'Bắt đầu') + '</button></div>'
            + data.exercises.map((ex, i) => '<div style="display:flex;align-items:center;gap:14px;background:white;border-radius:16px;border:2px solid #e2e8f0;padding:12px 16px;margin-bottom:10px">'
                + '<div style="width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-weight:800;color:white;background:' + color() + '">' + (i + 1) + '</div>'
                + '<div style="font-weight:700;color:#1e293b">' + esc(ex.title) + '</div></div>').join('')
            + '</div>';
        root.innerHTML = html;
        document.getElementById('vs-back').onclick = closeShell;
        document.getElementById('vs-start').onclick = startAttempt;
    }

    // ---------- attempt ----------
    function startAttempt() {
        state = {
            cur: 0, furthest: 0, review: false, startedAt: Date.now(), spamLocks: 0,
            ex: data.exercises.map(ex => ({
                answers: {}, mistakes: 0, done: {}, group: 0,
                order: ex.type === 'vs-match' ? ex.groups.map(g => ({ left: shuffle(g.map(p => p.id)), right: shuffle(g.map(p => p.id)) })) : null
            }))
        };
        lastAnswerAt = 0;
        // Tab switch / leaving the app: same warnings as the other tests (3 times = auto-submit)
        if (window.resetViolationCounts) window.resetViolationCounts();
        window.vsAttemptActive = !teacher();
        // Full screen like the other tests (called from the "Bắt đầu" / "Làm lại" click, so the browser allows it)
        if (typeof toggleAntiCopy === 'function') toggleAntiCopy(true);
        if (typeof enterFullscreen === 'function') enterFullscreen();
        renderExercise();
    }
    function goTo(k, focusQ) {
        state.cur = k;
        if (!state.review) state.furthest = Math.max(state.furthest, k);
        renderExercise();
        if (focusQ) focusMissing(focusQ);
    }
    function confirmLeave() {
        if (!state || state.review) return renderHome();
        Swal.fire({ title: 'Thoát bài này?', html: '<div style="font-size:20px">Bài đang làm sẽ không được lưu.</div>', icon: 'warning', showCancelButton: true, confirmButtonText: 'Thoát', cancelButtonText: 'Làm tiếp', confirmButtonColor: '#ef4444' })
            .then(r => { if (r.isConfirmed) renderHome(); });
    }

    // First unanswered question of exercise k: null when complete; {q: num} or, for matching, {group}.
    function firstMissing(k) {
        const ex = data.exercises[k], st = state.ex[k];
        if (ex.type === 'vs-match') {
            for (let g = 0; g < ex.groups.length; g++) if (ex.groups[g].some(p => !st.done[p.id])) return { group: g };
            return null;
        }
        const it = ex.items.find(i => isBlank(st.answers[i.num]));
        return it ? { q: it.num } : null;
    }
    function countMissing(k) {
        const ex = data.exercises[k], st = state.ex[k];
        if (ex.type === 'vs-match') return ex.groups.flat().filter(p => !st.done[p.id]).length;
        return ex.items.filter(it => isBlank(st.answers[it.num])).length;
    }
    function focusMissing(miss) {
        if (!miss || miss.q == null) return;
        const el = document.getElementById('vs-q-' + miss.q);
        if (!el) return;
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.style.boxShadow = '0 0 0 4px #fca5a5'; el.style.borderColor = '#ef4444';
        const inp = el.querySelector('input'); if (inp) setTimeout(() => inp.focus(), 350);
        setTimeout(() => { el.style.boxShadow = ''; el.style.borderColor = el.tagName === 'SPAN' ? 'transparent' : '#e2e8f0'; }, 2600);
    }
    function toast(msg) {
        Swal.fire({ toast: true, position: 'top', icon: 'warning', html: '<span style="font-size:20px">' + msg + '</span>', showConfirmButton: false, timer: 2600 });
    }
    // "Bài tiếp": students must finish the current exercise first; otherwise jump to the missing question.
    function goNext() {
        const k = state.cur;
        const miss = firstMissing(k);
        if (miss && !teacher()) {
            toast('Em còn <b>' + countMissing(k) + '</b> câu chưa làm ở bài này.');
            if (miss.group != null && miss.group !== es().group) { es().group = miss.group; renderKeepScroll(); }
            focusMissing(miss);
            return;
        }
        goTo(k + 1);
    }
    // "Nộp bài" (last exercise only): any blank anywhere -> go to that exercise and question.
    function trySubmit() {
        if (state.finished) return;   // one submission per attempt
        if (!teacher()) {
            for (let k = 0; k < data.exercises.length; k++) {
                const miss = firstMissing(k);
                if (miss) {
                    toast('Em còn <b>' + countMissing(k) + '</b> câu chưa làm ở Bài ' + (k + 1) + '.');
                    if (miss.group != null) state.ex[k].group = miss.group;
                    goTo(k, miss);
                    return;
                }
            }
        }
        finish();
    }

    function renderExercise() {
        const ex = cur();
        const isLast = state.cur === lastIdx();
        const prevOn = state.cur > 0;
        let html = '<div class="vs-hd" style="position:sticky;top:0;z-index:5;background:white;border-bottom:1px solid #e2e8f0;padding:12px 18px;display:flex;align-items:center;gap:12px;flex-wrap:wrap">'
            + '<button id="vs-back" style="width:48px;height:48px;border-radius:50%;border:2px solid #e2e8f0;background:white;cursor:pointer;font-size:22px;color:#475569" aria-label="Quay lại"><i class="fa-solid fa-arrow-left"></i></button>'
            + '<div class="vs-hd-title" style="flex:1;min-width:200px"><div style="font-weight:800;color:#1e293b;font-size:22px">' + esc(data.title) + '</div><div class="vs-hd-sub" style="color:#64748b;font-size:20px">' + esc(ex.title) + '</div></div>'
            + stepChips() + studentChip() + '</div>'
            + '<div style="max-width:1000px;margin:0 auto;padding:20px 16px 120px">'
            + '<h2 class="vs-mtitle" style="display:none;font-size:22px;font-weight:800;color:#1e293b;margin-bottom:10px">' + esc(ex.title) + '</h2>'
            + '<p style="color:#475569;margin-bottom:18px;font-style:italic"><i class="fa-solid fa-circle-info" style="color:' + color() + '"></i> ' + esc(ex.instructions) + '</p>'
            + (state.review ? '<div style="background:#eff6ff;border:2px solid #bfdbfe;color:#1e40af;border-radius:16px;padding:12px 16px;margin-bottom:16px;font-weight:700"><i class="fa-solid fa-eye"></i> Đang xem đáp án và giải thích</div>' : '')
            + '<div id="vs-body"></div>'
            + '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:28px;flex-wrap:wrap">'
            + '<button id="vs-prev" style="' + btnCss('#64748b') + ';visibility:' + (prevOn ? 'visible' : 'hidden') + '"><i class="fa-solid fa-arrow-left"></i> Bài trước</button>';
        if (state.review) html += isLast ? '<button id="vs-home" style="' + btnCss('#475569') + '"><i class="fa-solid fa-house"></i> Về trang đầu</button>' : '<button id="vs-next" style="' + btnCss(color()) + '">Bài tiếp <i class="fa-solid fa-arrow-right"></i></button>';
        else html += isLast ? '<button id="vs-submit"></button>' : '<button id="vs-next"></button>';
        html += '</div></div>';
        root.innerHTML = html;
        root.scrollTop = 0;
        document.getElementById('vs-back').onclick = confirmLeave;
        root.querySelectorAll('.vs-step').forEach(b => b.onclick = () => { if (!b.disabled) goTo(+b.dataset.k); });
        if (prevOn) document.getElementById('vs-prev').onclick = () => goTo(state.cur - 1);
        const nx = document.getElementById('vs-next'); if (nx) nx.onclick = () => state.review ? goTo(state.cur + 1) : goNext();
        const sb = document.getElementById('vs-submit'); if (sb) sb.onclick = trySubmit;
        const hm = document.getElementById('vs-home'); if (hm) hm.onclick = renderHome;
        const body = document.getElementById('vs-body');
        updateNextBtn();
        if (ex.type === 'vs-match') renderMatch(body);
        else if (ex.type === 'vs-samediff') renderSameDiff(body);
        else if (ex.type === 'vs-mc') renderMC(body);
        else if (ex.type === 'vs-fill') renderFill(body);
    }
    // Students: Next / Submit stay grey (with the number of blank questions) until this exercise is complete.
    function updateNextBtn() {
        if (state.review) return;
        const isLast = state.cur === lastIdx();
        const b = document.getElementById(isLast ? 'vs-submit' : 'vs-next');
        if (!b) return;
        const left = countMissing(state.cur);
        const ready = left === 0 || teacher();
        const c = ready ? (isLast ? '#16a34a' : color()) : '#cbd5e1';
        b.style.cssText = btnCss(c) + (ready ? '' : ';color:#64748b;box-shadow:none;cursor:not-allowed');
        b.setAttribute('aria-disabled', ready ? 'false' : 'true');
        b.innerHTML = ready
            ? (isLast ? '<i class="fa-solid fa-paper-plane"></i> Nộp bài' : 'Bài tiếp <i class="fa-solid fa-arrow-right"></i>')
            : '<i class="fa-solid fa-lock"></i> ' + (isLast ? 'Nộp bài' : 'Bài tiếp') + ' · còn ' + left + ' câu';
    }
    function stepRefresh() {
        const wrap = root.querySelector('.vs-step'); if (!wrap) return;
        const holder = wrap.parentElement; const tmp = document.createElement('div'); tmp.innerHTML = stepChips();
        holder.replaceWith(tmp.firstChild);
        root.querySelectorAll('.vs-step').forEach(b => b.onclick = () => { if (!b.disabled) goTo(+b.dataset.k); });
    }
    function renderKeepScroll() { const y = root.scrollTop; renderExercise(); root.scrollTop = y; }

    // ---------- Exercise 1: matching ----------
    function renderMatch(body) {
        const ex = cur(), st = es();
        const allPairs = ex.groups.flat();
        if (state.review) {
            const titleOf = id => { let k = 0; for (const gr of ex.groups) { if (gr[0].id === id) return ex.groupTitles ? ex.groupTitles[k] : null; k++; } return null; };
            body.innerHTML = '<div style="display:grid;gap:10px">' + allPairs.map(p => (titleOf(p.id) ? '<div style="font-weight:800;color:' + color() + ';font-size:22px;margin-top:8px">' + esc(titleOf(p.id)) + '</div>' : '') +
                '<div style="background:white;border-radius:16px;border:2px solid #e2e8f0;padding:14px 16px">'
                + '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><span style="background:#f1f5f9;border-radius:8px;padding:2px 10px;font-weight:700;color:#475569">' + esc(p.qnum) + '</span>'
                + '<span style="color:#1e293b">' + fmt(p.q) + '</span><i class="fa-solid fa-arrow-right-arrow-left" style="color:' + color() + '"></i><b style="color:#0f766e">' + esc(p.t) + '</b></div>'
                + '<div style="color:#475569;margin-top:6px">' + esc(p.explain) + '</div></div>').join('') + '</div>';
            return;
        }
        const g = st.group;
        const group = ex.groups[g];
        const byId = {}; allPairs.forEach(p => byId[p.id] = p);
        const remaining = group.filter(p => !st.done[p.id]).length;
        const totalLeft = allPairs.filter(p => !st.done[p.id]).length;
        let html = '<div class="vs-tabs" style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:16px">' + ex.groups.map((gr, k) => {
            const left = gr.filter(p => !st.done[p.id]).length;
            const on = k === g;
            return '<button class="vs-tab" data-k="' + k + '" style="border-radius:14px;padding:8px 18px;font-weight:800;font-size:20px;cursor:pointer;border:2px solid ' + (on ? color() : '#cbd5e1') + ';background:' + (on ? color() : 'white') + ';color:' + (on ? 'white' : '#334155') + '">Phần ' + (k + 1) + '<span class="vs-tab-left">' + (left ? '<span class="vs-dot"> · </span>còn ' + left : ' ✓') + '</span></button>';
        }).join('') + '<div class="vs-mist-wrap" style="margin-left:auto;align-self:center;color:#64748b">Số lần sai: <b id="vs-mist" style="color:#dc2626">' + st.mistakes + '</b> <span style="color:#94a3b8">(3 lần = 1 câu sai)</span></div></div>';
        if (ex.groupTitles && ex.groupTitles[g]) html += '<div style="font-weight:800;color:' + color() + ';font-size:22px;margin-bottom:12px">' + (/^Parts? \d/.test(ex.groupTitles[g]) ? '' : 'Part ' + (g + 1) + ' – ') + esc(ex.groupTitles[g]) + '</div>';
        if (!remaining) {
            html += '<div style="background:#dcfce7;border-radius:20px;padding:24px;text-align:center;color:#15803d;font-weight:800;font-size:24px">✓ Xong phần ' + (g + 1) + '!'
                + (totalLeft ? ' Chuyển sang phần còn lại để làm tiếp.' : ' Bấm "Bài tiếp" để sang bài sau.') + '</div>';
        } else {
            const col = (ids, side, label) => '<div><div style="font-weight:800;color:#475569;margin-bottom:10px;text-align:center">' + label + '</div><div style="display:grid;gap:10px">'
                + ids.filter(id => !st.done[id] && group.some(p => p.id === id)).map(id =>
                    '<button class="vs-m" data-side="' + side + '" data-id="' + id + '" style="text-align:left;background:white;border:2px solid #cbd5e1;border-radius:14px;padding:12px 14px;font-size:20px;color:#1e293b;cursor:pointer;min-height:56px;overflow-wrap:anywhere;transition:all .15s">'
                    + (side === 'L' ? fmt(byId[id].q) : esc(byId[id].t)) + '</button>').join('') + '</div></div>';
            html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">' + col(st.order[g].left, 'L', ex.leftLabel) + col(st.order[g].right, 'R', ex.rightLabel) + '</div>';
        }
        html += '<div id="vs-feedback" style="margin-top:16px"></div>';
        body.innerHTML = html;
        body.querySelectorAll('.vs-tab').forEach(b => b.onclick = () => { st.group = +b.dataset.k; renderKeepScroll(); });
        let sel = null;
        const paint = () => body.querySelectorAll('.vs-m').forEach(b => {
            const on = sel && sel.side === b.dataset.side && sel.id === +b.dataset.id;
            b.style.borderColor = on ? color() : '#cbd5e1'; b.style.background = on ? color() + '1a' : 'white';
        });
        body.querySelectorAll('.vs-m').forEach(b => b.onclick = () => {
            const side = b.dataset.side, id = +b.dataset.id;
            if (!sel || sel.side === side) { sel = { side, id }; paint(); return; }
            if (!guardAnswer()) { sel = null; paint(); return; }
            const leftId = side === 'L' ? id : sel.id, rightId = side === 'R' ? id : sel.id;
            const leftBtn = body.querySelector('.vs-m[data-side="L"][data-id="' + leftId + '"]');
            const rightBtn = body.querySelector('.vs-m[data-side="R"][data-id="' + rightId + '"]');
            sel = null;
            if (leftId === rightId) {
                st.done[leftId] = true;
                const p = byId[leftId];
                [leftBtn, rightBtn].forEach(x => { x.style.background = '#dcfce7'; x.style.borderColor = '#22c55e'; x.disabled = true; });
                const fbHtml = '<div style="background:#f0fdf4;border:2px solid #86efac;border-radius:16px;padding:12px 16px;color:#166534"><b>✓ Đúng!</b> ' + esc(plain(p.q)) + ' = <b>' + esc(p.t) + '</b><div style="color:#475569;margin-top:4px">' + esc(p.explain) + '</div></div>';
                document.getElementById('vs-feedback').innerHTML = fbHtml;
                setTimeout(() => { [leftBtn, rightBtn].forEach(x => { x.style.opacity = '0'; x.style.transform = 'scale(.9)'; }); }, 450);
                setTimeout(() => { if (!state || state.review || state.cur !== 0) return; renderKeepScroll(); const fb = document.getElementById('vs-feedback'); if (fb) fb.innerHTML = fbHtml; }, 800);
            } else {
                st.mistakes++;
                document.getElementById('vs-mist').textContent = st.mistakes;
                [leftBtn, rightBtn].forEach(x => { x.style.background = '#fee2e2'; x.style.borderColor = '#ef4444'; x.style.animation = 'vsShake .4s'; });
                document.getElementById('vs-feedback').innerHTML = '<div style="background:#fef2f2;border:2px solid #fca5a5;border-radius:16px;padding:12px 16px;color:#b91c1c;font-weight:700">✗ Chưa đúng – hai cụm này không cùng nghĩa. Lần sai này vẫn được tính (3 lần sai = 1 câu sai).</div>';
                setTimeout(() => { [leftBtn, rightBtn].forEach(x => { x.style.background = 'white'; x.style.borderColor = '#cbd5e1'; x.style.animation = ''; }); }, 900);
            }
        });
    }

    // ---------- shared for choice exercises ----------
    function choiceBtn(cls, key, val, label, chosen, reviewState) {
        let bg = 'white', bd = '#cbd5e1', fg = '#334155';
        if (reviewState === 'right') { bg = '#dcfce7'; bd = '#22c55e'; fg = '#15803d'; }
        else if (reviewState === 'wrong') { bg = '#fee2e2'; bd = '#ef4444'; fg = '#b91c1c'; }
        else if (chosen) { bg = color(); bd = color(); fg = 'white'; }
        return '<button class="' + cls + '" data-key="' + key + '" data-val="' + val + '" ' + (state.review ? 'disabled' : '') + ' style="border-radius:14px;padding:10px 18px;font-size:20px;font-weight:700;cursor:' + (state.review ? 'default' : 'pointer') + ';border:2px solid ' + bd + ';background:' + bg + ';color:' + fg + ';text-align:left">' + label + '</button>';
    }
    function explainBox(text, ok) {
        return '<div style="margin-top:10px;padding:10px 14px;border-radius:12px;background:' + (ok ? '#f0fdf4' : '#fef2f2') + ';color:#334155"><i class="fa-solid fa-lightbulb" style="color:#eab308"></i> ' + esc(text) + '</div>';
    }
    function bindChoices(cls, parse) {
        root.querySelectorAll('.' + cls).forEach(b => b.onclick = () => {
            if (state.review) return;
            if (!guardAnswer()) return;
            es().answers[b.dataset.key] = parse(b.dataset.val);
            renderKeepScroll();
        });
    }
    const card = (num, inner) => '<div id="vs-q-' + num + '" style="background:white;border-radius:18px;border:2px solid #e2e8f0;padding:16px 18px;margin-bottom:14px;transition:box-shadow .2s,border-color .2s">' + inner + '</div>';

    // ---------- Exercise 2: same or different ----------
    function renderSameDiff(body) {
        const ex = cur(), st = es();
        body.innerHTML = ex.items.map(it => {
            const a = st.answers[it.num];
            const rv = v => state.review ? (v === it.answer ? 'right' : (a === v ? 'wrong' : '')) : '';
            return card(it.num, '<div style="display:flex;gap:12px"><b style="color:' + color() + '">' + it.num + '.</b><div style="flex:1">'
                + '<div style="color:#1e293b">' + esc(it.a) + '</div><div style="color:#1e293b;margin-top:6px;padding-top:6px;border-top:1px dashed #cbd5e1">' + esc(it.b) + '</div>'
                + '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">' + choiceBtn('vs-sd', it.num, 'S', 'SAME', a === 'S', rv('S')) + choiceBtn('vs-sd', it.num, 'D', 'DIFFERENT', a === 'D', rv('D')) + '</div>'
                + (state.review ? explainBox((it.answer === 'S' ? 'SAME. ' : 'DIFFERENT. ') + it.explain, a === it.answer) : '') + '</div></div>');
        }).join('');
        bindChoices('vs-sd', v => v);
    }

    // ---------- Exercises 3 & 4: multiple choice ----------
    function renderMC(body) {
        const ex = cur(), st = es();
        let lastText = null;
        body.innerHTML = ex.items.map(it => {
            let pre = '';
            if (it.text && (it.textId || it.text) !== lastText) {
                pre = '<div style="background:#fffbeb;border:2px solid #fde68a;border-radius:16px;padding:14px 18px;margin-bottom:12px;white-space:pre-line;color:#1e293b">'
                    + (it.textType ? '<div style="font-weight:800;color:#b45309;margin-bottom:6px">' + esc(it.textType) + '</div>' : '') + esc(it.text).replace(/^([ABC]) ([A-Z][a-z]+)$/gm, '<b style="color:#0f766e">$1 – $2</b>') + '</div>';
            }
            lastText = it.text ? (it.textId || it.text) : lastText;
            const a = st.answers[it.num];
            return card(it.num, pre + '<div style="display:flex;gap:12px"><b style="color:' + color() + '">' + it.num + '.</b><div style="flex:1">'
                + (it.question ? '<div style="color:#1e293b;font-weight:600;margin-bottom:10px">' + esc(it.question) + '</div>' : '')
                + '<div style="display:grid;gap:8px">' + it.options.map((o, k) => choiceBtn('vs-mc', it.num, k, '<b>' + LETTERS[k] + '</b>&nbsp; ' + esc(o), a === k, state.review ? (k === it.answer ? 'right' : (a === k ? 'wrong' : '')) : '')).join('') + '</div>'
                + (state.review ? explainBox(LETTERS[it.answer] + '. ' + it.explain, a === it.answer) : '') + '</div></div>');
        }).join('');
        bindChoices('vs-mc', v => +v);
    }

    // ---------- Exercise 5: fill one word ----------
    function fillOk(it, v) {
        // "digits": phone numbers / 2,300 – spaces, dashes and commas do not matter
        if (it.digits) { const d = String(v || '').replace(/\D/g, ''); return d !== '' && d === String(it.answer).replace(/\D/g, ''); }
        return [it.answer].concat(it.altAnswers || []).some(a => norm(a) === norm(v));
    }
    function renderFill(body) {
        const ex = cur(), st = es();
        const byNum = {}; ex.items.forEach(it => byNum[it.num] = it);
        const gap = n => {
            const it = byNum[n]; const v = st.answers[n] || '';
            if (state.review) {
                const ok = fillOk(it, v);
                return '<span style="white-space:nowrap"><b style="color:#94a3b8">(' + n + ')</b> <span style="padding:2px 10px;border-radius:8px;font-weight:700;' + (ok ? 'background:#dcfce7;color:#15803d' : 'background:#fee2e2;color:#b91c1c;text-decoration:line-through') + '">' + (esc(v) || '—') + '</span>'
                    + (ok ? '' : ' <span style="padding:2px 10px;border-radius:8px;font-weight:700;background:#f0fdf4;color:#15803d">' + esc([it.answer].concat(it.altAnswers || []).join(' / ')) + '</span>') + '</span>';
            }
            return '<span id="vs-q-' + n + '" style="white-space:nowrap;border:2px solid transparent;border-radius:10px;padding:2px;transition:box-shadow .2s,border-color .2s"><b style="color:#94a3b8">(' + n + ')</b> <input class="vs-fill" data-n="' + n + '" value="' + esc(v) + '" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:130px;font-size:20px;padding:2px 10px;border:none;border-bottom:3px solid ' + color() + ';background:#f8fafc;border-radius:8px 8px 0 0;outline:none"></span>';
        };
        let html = '<div style="background:white;border-radius:18px;border:2px solid #e2e8f0;padding:20px 22px;line-height:2.3;color:#1e293b">'
            + ex.paragraphs.map(p => '<p style="margin-bottom:10px">' + esc(p).replace(/\{\{(\d+)\}\}/g, (m, n) => gap(+n)) + '</p>').join('') + '</div>';
        if (state.review) html += '<div style="margin-top:16px;display:grid;gap:8px">' + ex.items.map(it => '<div style="background:white;border-radius:12px;border:2px solid #e2e8f0;padding:10px 14px"><b>(' + it.num + ') ' + esc([it.answer].concat(it.altAnswers || []).join(' / ')) + '</b> – ' + esc(it.explain) + '</div>').join('') + '</div>';
        body.innerHTML = html;
        body.querySelectorAll('.vs-fill').forEach(inp => { if (state.finished && !state.review) inp.readOnly = true; inp.oninput = () => { if (state.finished) return; st.answers[inp.dataset.n] = inp.value; updateNextBtn(); stepRefresh(); }; });
    }

    // ---------- scoring & result ----------
    function scoreOf(k) {
        const ex = data.exercises[k], st = state.ex[k];
        if (ex.type === 'vs-match') {
            const total = ex.groups.flat().length;
            const matched = ex.groups.flat().filter(p => st.done[p.id]).length; // unmatched pairs count as wrong
            const wrongQ = Math.floor(st.mistakes / 3); // every 3 wrong tries = 1 wrong question
            return { correct: Math.max(0, matched - wrongQ), total, mistakes: st.mistakes };
        }
        let correct = 0;
        ex.items.forEach(it => { const a = st.answers[it.num]; if (ex.type === 'vs-fill' ? fillOk(it, a) : a === it.answer) correct++; });
        return { correct, total: ex.items.length };
    }
    // Called by the app's violation handler after the 3rd tab switch: submit as it is, blanks count as wrong
    window.vsAutoSubmit = function () { if (state && !state.finished && !state.review) finish(true); };
    function finish(auto) {
        if (state.finished) return;
        state.finished = true;
        state.auto = !!auto;
        window.vsAttemptActive = false;
        leaveFullscreen();
        const vio = window.getViolationReport ? window.getViolationReport() : null;
        if (vio) { state.cheat = vio.report; if (auto) state.cheat.autoSubmitted = true; state.violations = vio.count; }
        const parts = data.exercises.map((ex, k) => Object.assign({ title: ex.title }, scoreOf(k)));
        const correct = parts.reduce((s, p) => s + p.correct, 0), total = parts.reduce((s, p) => s + p.total, 0);
        const pct = Math.round(correct / total * 100);
        const passed = pct >= passMark();
        const canReview = teacher() || pct >= reviewMark();
        const p = loadProgress();
        p.attempts = (p.attempts || 0) + 1; p.best = Math.max(p.best || 0, pct); p.passed = !!(p.passed || passed);
        saveProgress(p);
        const secs = Math.round((Date.now() - state.startedAt) / 1000);
        sendResult(parts, correct, total, passed, secs);
        const tStr = Math.floor(secs / 60) + ' phút ' + String(secs % 60).padStart(2, '0') + ' giây';
        const barColor = passed ? '#22c55e' : pct >= 50 ? '#f59e0b' : '#ef4444';
        const rows = parts.map(pt => {
            const pp = Math.round(pt.correct / pt.total * 100);
            const short = (pt.title.match(/^Bài \d+/) || [pt.title])[0];
            return '<tr><td style="text-align:left;padding:6px 10px;border-bottom:1px solid #f1f5f9"><b>' + esc(short) + '</b><span class="vs-rt-long">' + esc(pt.title.slice(short.length)) + '</span>' + (pt.mistakes != null ? '<div style="color:#94a3b8">Số lần nối sai: ' + pt.mistakes + '</div>' : '') + '</td>'
                + '<td style="padding:6px 10px;border-bottom:1px solid #f1f5f9;font-weight:700;white-space:nowrap">' + pt.correct + ' / ' + pt.total + '</td>'
                + '<td style="padding:6px 10px;border-bottom:1px solid #f1f5f9;font-weight:700;white-space:nowrap;color:' + (pp >= passMark() ? '#15803d' : pp >= 50 ? '#c2410c' : '#b91c1c') + '">' + pp + '%</td></tr>';
        }).join('');
        const html = '<div style="text-align:center;font-size:20px">'
            + '<div style="color:#64748b;margin-bottom:6px">' + esc(data.title) + ' · ' + esc(moduleName()) + '</div>'
            + '<div class="vs-rpct" style="font-size:64px;font-weight:800;line-height:1.1;color:' + barColor + '">' + pct + '%</div>'
            + '<div style="color:#475569;margin:4px 0 12px">Đúng <b>' + correct + ' / ' + total + '</b> câu · ' + tStr + '</div>'
            + '<div style="display:inline-flex;align-items:center;gap:10px;padding:10px 28px;border-radius:999px;font-size:30px;font-weight:800;' + (passed ? 'background:#dcfce7;color:#15803d;border:3px solid #86efac' : 'background:#ffedd5;color:#c2410c;border:3px solid #fdba74') + '">'
            + '<i class="fa-solid ' + (passed ? 'fa-circle-check' : 'fa-rotate-right') + '"></i>' + (passed ? 'You Passed' : 'Try Again') + '</div>'
            + '<table style="width:100%;margin-top:18px;border-collapse:collapse;font-size:20px"><thead><tr style="color:#64748b"><th style="text-align:left;padding:6px 10px">Bài</th><th style="padding:6px 10px">Đúng</th><th style="padding:6px 10px">%</th></tr></thead><tbody>' + rows + '</tbody></table>'
            + (state.auto ? '<div style="margin-top:12px;padding:10px 14px;border-radius:12px;background:#fef2f2;border:2px solid #fecaca;color:#b91c1c;font-weight:700"><i class="fa-solid fa-triangle-exclamation"></i> Bài bị tự nộp do chuyển tab / thoát app quá 3 lần.</div>' : '')
            + (passed ? '' : '<div style="margin-top:12px;color:#64748b">Cần đạt từ ' + passMark() + '% để Passed.</div>')
            + (!canReview ? '<div style="margin-top:8px;color:#b91c1c"><i class="fa-solid fa-lock"></i> Đạt từ ' + reviewMark() + '% mới được xem đáp án và giải thích.</div>' : '')
            + '<div class="vs-result-btns" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:20px">'
            + (canReview ? '<button id="vs-r-review" style="' + btnCss('#2563eb') + '"><i class="fa-solid fa-eye"></i> Xem đáp án</button>' : '')
            + '<button id="vs-r-retry" style="' + btnCss(color()) + '"><i class="fa-solid fa-rotate-right"></i> Làm lại</button>'
            + '<button id="vs-r-home" style="' + btnCss('#64748b') + '"><i class="fa-solid fa-house"></i> Trang đầu</button>'
            + '</div></div>';
        Swal.fire({
            html, showConfirmButton: false, width: 820, allowOutsideClick: false, allowEscapeKey: false, customClass: { popup: 'rounded-3xl' },
            didOpen: () => {
                const on = (id, fn) => { const b = document.getElementById(id); if (b) b.onclick = () => { Swal.close(); fn(); }; };
                on('vs-r-review', () => { state.review = true; goTo(0); });
                on('vs-r-retry', startAttempt);
                on('vs-r-home', renderHome);
            }
        });
    }

    // ---------- Google Sheet (Sheet 3 of the online-exercises file) ----------
    // Short column names so every test writes to the same part columns.
    const PART_COLS = ['Bài 1 (Match)', 'Bài 2 (Same/Different)', 'Bài 3 (New texts)', 'Bài 4 (Words together)', 'Bài 5 (Little words)'];
    function sendResult(parts, correct, total, passed, secs) {
        const url = typeof GAP_FILLING_WEB_APP_URL !== 'undefined' ? GAP_FILLING_WEB_APP_URL : '';
        const s = student();
        if (!url || teacher() || !s.name) return;
        const m = { mistakes: parts.reduce((t, p) => t + (p.mistakes || 0), 0) };   // all matching exercises together
        const cols = Array.isArray(data.partCols) ? data.partCols : PART_COLS;
        fetch(url, {
            method: 'POST', mode: 'no-cors', keepalive: true,
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
                category: data.category || 'VOCAB_READING', examName: 'KET',
                name: s.name, englishName: s.englishName || '', className: s.class || '', studentCode: s.code || '',
                testTitle: data.title, score: correct, total, passed,
                mistakes: m ? m.mistakes : 0, spamLocks: state.spamLocks || 0,
                parts: parts.map((p, k) => ({ title: cols[k] || p.title, correct: p.correct, total: p.total })),
                durationSeconds: secs, eventType: 'result',
                violationCount: state.violations || 0, autoSubmitted: !!state.auto, cheat: state.cheat || null
            })
        }).catch(e => console.error('Không gửi được kết quả ' + moduleName() + ':', e));
    }

    // ---------- entry ----------
    window.openVocabSequence = function (d) {
        data = d;
        if (!document.getElementById('vs-style')) {
            const st = document.createElement('style'); st.id = 'vs-style';
            st.textContent = '@keyframes vsShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}'
                + '#vs-root button:disabled{cursor:default}'
                + '@media (max-width:600px){#vs-root .vs-m{padding:10px!important}'
                + '#vs-root .vs-hd{padding:8px 10px!important;gap:8px!important}'
                + '#vs-root .vs-hd #vs-back{width:44px!important;height:44px!important}'
                + '#vs-root .vs-hd-title{min-width:0!important;flex:1 1 calc(100% - 60px)!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
                + '#vs-root .vs-hd-sub{display:none}'
                + '#vs-root .vs-mtitle{display:block!important}'
                + '#vs-root .vs-step{width:42px!important;height:42px!important;border-radius:12px!important}'
                + '#vs-root .vs-stud{width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block!important}'
                + '#vs-root .vs-stud > *{display:inline;margin-right:6px}'
                + '#vs-root .vs-tabs{display:grid!important;grid-template-columns:repeat(3,1fr);gap:8px!important}'
                + '#vs-root .vs-tab{padding:6px 4px!important;text-align:center;line-height:1.25}'
                + '#vs-root .vs-tab-left{display:block}'
                + '#vs-root .vs-dot{display:none}'
                + '#vs-root .vs-mist-wrap{grid-column:1/-1;margin-left:0!important}'
                + '.vs-rt-long{display:none}.vs-rpct{font-size:48px!important}'
                + '.swal2-popup .vs-result-btns button{flex:1 1 40%;padding:12px 10px!important;font-size:20px!important}}';
            document.head.appendChild(st);
        }
        openShell();
        renderHome();
    };
})();
