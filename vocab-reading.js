// Vocabulary for Reading (A2 Key): a locked sequence of exercises.
// Data: data/a2-key_vocab-reading_<test>.json with "type": "vocab-sequence".
// - An exercise unlocks only after the previous one is passed (>= passMark, default 90%).
// - Anti-spam: an answer given less than 2 s after the previous one is refused and locks answering for 5 s.
// - Exercise 1 (matching) shows right/wrong at once; wrong attempts still count.
// - Exercises 2-5 hide answers; answers + explanations are shown only at >= reviewMark (default 80%) or to teachers.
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
    const norm = s => String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:]+$/g, '').replace(/\s+/g, ' ').trim();

    // ---------- progress (per student and test) ----------
    const progKey = () => 'vs_progress_' + (student().code || 'guest') + '_' + data.title;
    function loadProgress() { try { return JSON.parse(localStorage.getItem(progKey())) || {}; } catch (e) { return {}; } }
    function saveProgress(p) { try { localStorage.setItem(progKey(), JSON.stringify(p)); } catch (e) {} }
    function isUnlocked(i) {
        if (i === 0 || teacher()) return true;
        const p = loadProgress(); const prev = data.exercises[i - 1];
        return !!(p[prev.id] && p[prev.id].passed);
    }

    // ---------- anti-spam ----------
    let lastAnswerAt = 0, lockUntil = 0, lockTimer = null;
    function guardAnswer() {
        const now = Date.now();
        if (now < lockUntil) { showLock(); return false; }
        if (lastAnswerAt && now - lastAnswerAt < SPAM_GAP_MS) {
            lockUntil = now + SPAM_LOCK_MS; showLock(); return false;
        }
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
    function closeShell() {
        const r = document.getElementById('vs-root'); if (r) r.remove();
        const l = document.getElementById('vs-lock'); if (l) l.remove();
        document.body.style.overflow = '';
        root = null;
    }
    function header(sub, backFn) {
        const s = student();
        const eng = s.englishName ? ' (' + esc(s.englishName) + ')' : '';
        return '<div style="position:sticky;top:0;z-index:5;background:white;border-bottom:1px solid #e2e8f0;padding:12px 18px;display:flex;align-items:center;gap:12px;flex-wrap:wrap">'
            + '<button id="vs-back" style="width:48px;height:48px;border-radius:50%;border:2px solid #e2e8f0;background:white;cursor:pointer;font-size:22px;color:#475569" aria-label="Quay lại"><i class="fa-solid ' + (backFn ? 'fa-arrow-left' : 'fa-xmark') + '"></i></button>'
            + '<div style="flex:1;min-width:180px"><div style="font-weight:800;color:#1e293b;font-size:22px">' + esc(data.title) + '</div>'
            + (sub ? '<div style="color:#64748b;font-size:20px">' + esc(sub) + '</div>' : '') + '</div>'
            + (backFn && teacher() && state ? '<div style="display:flex;gap:8px">'
                + '<button class="vs-th-nav" data-d="-1" ' + (state.i > 0 ? '' : 'disabled') + ' style="border-radius:12px;padding:8px 14px;font-size:20px;font-weight:700;border:2px solid #c4b5fd;background:' + (state.i > 0 ? '#ede9fe' : '#f8fafc') + ';color:' + (state.i > 0 ? '#6d28d9' : '#cbd5e1') + ';cursor:pointer"><i class="fa-solid fa-arrow-left"></i> Trước</button>'
                + '<button class="vs-th-nav" data-d="1" ' + (state.i < data.exercises.length - 1 ? '' : 'disabled') + ' style="border-radius:12px;padding:8px 14px;font-size:20px;font-weight:700;border:2px solid #c4b5fd;background:' + (state.i < data.exercises.length - 1 ? '#ede9fe' : '#f8fafc') + ';color:' + (state.i < data.exercises.length - 1 ? '#6d28d9' : '#cbd5e1') + ';cursor:pointer">Next <i class="fa-solid fa-arrow-right"></i></button></div>' : '')
            + '<div style="display:flex;align-items:center;gap:10px;color:#334155;font-size:20px"><i class="fa-solid fa-user-check" style="color:' + color() + '"></i><b>' + esc(s.name) + eng + '</b>'
            + (s.class ? '<span style="color:#cbd5e1">|</span><span>' + esc(s.class) + '</span>' : '') + '</div></div>';
    }
    function bindBack(fn) { const b = document.getElementById('vs-back'); if (b) b.onclick = fn; }

    // ---------- home: the sequence ----------
    function renderHome() {
        state = null;
        const p = loadProgress();
        let html = header('Vocabulary for Reading', null)
            + '<div style="max-width:900px;margin:0 auto;padding:24px 16px">'
            + '<p style="color:#475569;margin-bottom:18px"><i class="fa-solid fa-circle-info" style="color:' + color() + '"></i> Làm lần lượt từng bài. Đạt <b>từ ' + passMark() + '%</b> mới mở được bài tiếp theo.</p>';
        data.exercises.forEach((ex, i) => {
            const rec = p[ex.id];
            const open = isUnlocked(i);
            const passed = rec && rec.passed;
            const badge = passed ? '<span style="background:#dcfce7;color:#15803d;padding:4px 14px;border-radius:999px;font-weight:700"><i class="fa-solid fa-circle-check"></i> Passed · ' + rec.best + '%</span>'
                : rec ? '<span style="background:#ffedd5;color:#c2410c;padding:4px 14px;border-radius:999px;font-weight:700">Cao nhất ' + rec.best + '%</span>'
                : open ? '<span style="background:#e0f2fe;color:#0369a1;padding:4px 14px;border-radius:999px;font-weight:700">Chưa làm</span>'
                : '<span style="background:#f1f5f9;color:#94a3b8;padding:4px 14px;border-radius:999px;font-weight:700"><i class="fa-solid fa-lock"></i> Khoá</span>';
            html += '<button class="vs-ex-card" data-i="' + i + '" ' + (open ? '' : 'disabled') + ' style="width:100%;text-align:left;display:flex;align-items:center;gap:16px;background:white;border:2px solid ' + (open ? color() + '55' : '#e2e8f0') + ';border-radius:20px;padding:18px 20px;margin-bottom:14px;cursor:' + (open ? 'pointer' : 'not-allowed') + ';opacity:' + (open ? 1 : .6) + '">'
                + '<div style="width:56px;height:56px;border-radius:16px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;color:white;background:' + (open ? color() : '#94a3b8') + '">' + (i + 1) + '</div>'
                + '<div style="flex:1;min-width:0"><div style="font-weight:800;color:#1e293b;font-size:22px">' + esc(ex.title) + '</div></div>' + badge + '</button>';
        });
        html += '</div>';
        root.innerHTML = html;
        bindBack(() => closeShell());
        root.querySelectorAll('.vs-ex-card').forEach(b => b.onclick = () => { if (!b.disabled) startExercise(+b.dataset.i); });
    }

    // ---------- exercise runner ----------
    function startExercise(i) {
        const ex = data.exercises[i];
        state = { i, ex, answers: {}, mistakes: 0, done: {}, group: 0, review: false, startedAt: Date.now(), order: null };
        lastAnswerAt = 0;
        if (ex.type === 'vs-match') state.order = ex.groups.map(g => ({ left: shuffle(g.map(p => p.id)), right: shuffle(g.map(p => p.id)) }));
        renderExercise();
    }
    function confirmLeave() {
        if (!state || state.review || state.finished) return renderHome();
        Swal.fire({ title: 'Thoát bài này?', html: '<div style="font-size:20px">Bài đang làm sẽ không được lưu.</div>', icon: 'warning', showCancelButton: true, confirmButtonText: 'Thoát', cancelButtonText: 'Làm tiếp', confirmButtonColor: '#ef4444' })
            .then(r => { if (r.isConfirmed) renderHome(); });
    }
    function renderExercise() {
        const ex = state.ex;
        let html = header(ex.title, true) + '<div style="max-width:1000px;margin:0 auto;padding:20px 16px 120px">'
            + '<p style="color:#475569;margin-bottom:18px;font-style:italic"><i class="fa-solid fa-circle-info" style="color:' + color() + '"></i> ' + esc(ex.instructions) + '</p>'
            + (state.review ? '<div style="background:#eff6ff;border:2px solid #bfdbfe;color:#1e40af;border-radius:16px;padding:12px 16px;margin-bottom:16px;font-weight:700"><i class="fa-solid fa-eye"></i> Đang xem đáp án và giải thích</div>' : '')
            + '<div id="vs-body"></div>' + teacherNav() + '</div>';
        root.innerHTML = html;
        root.scrollTop = 0;
        bindBack(confirmLeave);
        const tp = document.getElementById('vs-t-prev'), tn = document.getElementById('vs-t-next');
        if (tp) tp.onclick = () => startExercise(state.i - 1);
        if (tn) tn.onclick = () => startExercise(state.i + 1);
        root.querySelectorAll('.vs-th-nav').forEach(b => b.onclick = () => { if (!b.disabled) startExercise(state.i + (+b.dataset.d)); });
        const body = document.getElementById('vs-body');
        if (ex.type === 'vs-match') renderMatch(body);
        else if (ex.type === 'vs-samediff') renderSameDiff(body);
        else if (ex.type === 'vs-mc') renderMC(body);
        else if (ex.type === 'vs-fill') renderFill(body);
    }
    // Teacher mode only: move between exercises without submitting
    function teacherNav() {
        if (!teacher()) return '';
        const i = state.i, n = data.exercises.length;
        const b = (id, on, html) => '<button id="' + id + '" ' + (on ? '' : 'disabled') + ' style="' + btnCss(on ? '#7c3aed' : '#cbd5e1') + ';font-size:20px;padding:10px 20px">' + html + '</button>';
        return '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:28px;padding-top:18px;border-top:2px dashed #ddd6fe">'
            + b('vs-t-prev', i > 0, '<i class="fa-solid fa-arrow-left"></i> Bài trước')
            + '<span style="color:#7c3aed;font-weight:700;font-size:20px"><i class="fa-solid fa-chalkboard-user"></i> Giáo viên · Bài ' + (i + 1) + '/' + n + '</span>'
            + b('vs-t-next', i < n - 1, 'Bài tiếp <i class="fa-solid fa-arrow-right"></i>') + '</div>';
    }
    function submitBar(label) {
        if (state.review) return '<div style="display:flex;gap:12px;justify-content:center;margin-top:24px"><button id="vs-home" style="' + btnCss('#475569') + '"><i class="fa-solid fa-list"></i> Về danh sách bài</button></div>';
        return '<div style="display:flex;justify-content:center;margin-top:24px"><button id="vs-submit" style="' + btnCss(color()) + '"><i class="fa-solid fa-paper-plane"></i> ' + (label || 'Nộp bài') + '</button></div>';
    }
    function btnCss(c) { return 'background:' + c + ';color:white;border:none;border-radius:16px;padding:14px 28px;font-size:22px;font-weight:800;cursor:pointer;box-shadow:0 6px 16px ' + c + '40'; }
    function bindSubmit(countAnswered, total) {
        const h = document.getElementById('vs-home'); if (h) h.onclick = renderHome;
        const s = document.getElementById('vs-submit'); if (!s) return;
        s.onclick = () => {
            const n = countAnswered();
            if (n < total && !teacher()) {
                Swal.fire({ icon: 'warning', html: '<div style="font-size:20px">Em còn <b>' + (total - n) + '</b> câu chưa làm.</div>', confirmButtonText: 'Làm tiếp', confirmButtonColor: color() });
                return;
            }
            finish();
        };
    }

    // ---------- Exercise 1: matching ----------
    function renderMatch(body) {
        const ex = state.ex;
        const allPairs = ex.groups.flat();
        if (state.review) {
            body.innerHTML = '<div style="display:grid;gap:10px">' + allPairs.map(p =>
                '<div style="background:white;border-radius:16px;border:2px solid #e2e8f0;padding:14px 16px">'
                + '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><span style="background:#f1f5f9;border-radius:8px;padding:2px 10px;font-weight:700;color:#475569">' + esc(p.qnum) + '</span>'
                + '<b style="color:#1e293b">' + esc(p.q) + '</b><i class="fa-solid fa-arrow-right-arrow-left" style="color:' + color() + '"></i><b style="color:#0f766e">' + esc(p.t) + '</b></div>'
                + '<div style="color:#475569;margin-top:6px">' + esc(p.explain) + '</div></div>').join('') + '</div>' + submitBar();
            bindSubmit(() => 0, 0);
            return;
        }
        const g = state.group;
        const group = ex.groups[g];
        const byId = {}; allPairs.forEach(p => byId[p.id] = p);
        const remaining = group.filter(p => !state.done[p.id]).length;
        const totalLeft = allPairs.filter(p => !state.done[p.id]).length;
        let html = '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:16px">' + ex.groups.map((gr, k) => {
            const left = gr.filter(p => !state.done[p.id]).length;
            const on = k === g;
            return '<button class="vs-tab" data-k="' + k + '" style="border-radius:14px;padding:8px 18px;font-weight:800;font-size:20px;cursor:pointer;border:2px solid ' + (on ? color() : '#cbd5e1') + ';background:' + (on ? color() : 'white') + ';color:' + (on ? 'white' : '#334155') + '">Phần ' + (k + 1) + (left ? ' · còn ' + left : ' ✓') + '</button>';
        }).join('') + '<div style="margin-left:auto;align-self:center;color:#64748b">Số lần sai: <b id="vs-mist" style="color:#dc2626">' + state.mistakes + '</b> <span style="color:#94a3b8">(3 lần = 1 câu sai)</span></div></div>';
        if (!remaining) {
            html += '<div style="background:#dcfce7;border-radius:20px;padding:24px;text-align:center;color:#15803d;font-weight:800;font-size:24px">✓ Xong phần ' + (g + 1) + '!'
                + (totalLeft ? ' Chuyển sang phần còn lại để làm tiếp.' : '') + '</div>';
        } else {
            const col = (ids, side, label) => '<div><div style="font-weight:800;color:#475569;margin-bottom:10px;text-align:center">' + label + '</div><div style="display:grid;gap:10px">'
                + ids.filter(id => !state.done[id] && group.some(p => p.id === id)).map(id =>
                    '<button class="vs-m" data-side="' + side + '" data-id="' + id + '" style="text-align:left;background:white;border:2px solid #cbd5e1;border-radius:14px;padding:12px 14px;font-size:20px;color:#1e293b;cursor:pointer;min-height:56px;overflow-wrap:anywhere;transition:all .15s">'
                    + esc(side === 'L' ? byId[id].q : byId[id].t) + '</button>').join('') + '</div></div>';
            html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">' + col(state.order[g].left, 'L', ex.leftLabel) + col(state.order[g].right, 'R', ex.rightLabel) + '</div>';
        }
        html += '<div id="vs-feedback" style="margin-top:16px"></div>';
        if (!totalLeft) html += submitBar('Xem kết quả');
        body.innerHTML = html;
        body.querySelectorAll('.vs-tab').forEach(b => b.onclick = () => { state.group = +b.dataset.k; state.sel = null; renderExercise(); });
        if (!totalLeft) bindSubmit(() => 1, 1);
        let sel = null;
        const paint = () => body.querySelectorAll('.vs-m').forEach(b => {
            const on = sel && sel.side === b.dataset.side && sel.id === +b.dataset.id;
            b.style.borderColor = on ? color() : '#cbd5e1'; b.style.background = on ? color() + '1a' : 'white';
        });
        body.querySelectorAll('.vs-m').forEach(b => b.onclick = () => {
            const side = b.dataset.side, id = +b.dataset.id;
            if (!sel || sel.side === side) { sel = { side, id }; paint(); return; }
            // second click completes an attempt
            if (!guardAnswer()) { sel = null; paint(); return; }
            const leftId = side === 'L' ? id : sel.id, rightId = side === 'R' ? id : sel.id;
            const leftBtn = body.querySelector('.vs-m[data-side="L"][data-id="' + leftId + '"]');
            const rightBtn = body.querySelector('.vs-m[data-side="R"][data-id="' + rightId + '"]');
            sel = null;
            if (leftId === rightId) {
                state.done[leftId] = true;
                const p = byId[leftId];
                [leftBtn, rightBtn].forEach(x => { x.style.background = '#dcfce7'; x.style.borderColor = '#22c55e'; x.disabled = true; });
                const fb = document.getElementById('vs-feedback');
                fb.innerHTML = '<div style="background:#f0fdf4;border:2px solid #86efac;border-radius:16px;padding:12px 16px;color:#166534"><b>✓ Đúng!</b> ' + esc(p.q) + ' = <b>' + esc(p.t) + '</b><div style="color:#475569;margin-top:4px">' + esc(p.explain) + '</div></div>';
                setTimeout(() => { [leftBtn, rightBtn].forEach(x => { x.style.opacity = '0'; x.style.transform = 'scale(.9)'; }); }, 450);
                setTimeout(() => { const keep = fb.innerHTML; renderExercise(); document.getElementById('vs-feedback').innerHTML = keep; }, 800);
            } else {
                state.mistakes++;
                document.getElementById('vs-mist').textContent = state.mistakes;
                [leftBtn, rightBtn].forEach(x => { x.style.background = '#fee2e2'; x.style.borderColor = '#ef4444'; x.style.animation = 'vsShake .4s'; });
                document.getElementById('vs-feedback').innerHTML = '<div style="background:#fef2f2;border:2px solid #fca5a5;border-radius:16px;padding:12px 16px;color:#b91c1c;font-weight:700">✗ Chưa đúng – hai cụm này không cùng nghĩa. Lần sai này vẫn được tính (3 lần sai = 1 câu sai).</div>';
                setTimeout(() => { [leftBtn, rightBtn].forEach(x => { x.style.background = 'white'; x.style.borderColor = '#cbd5e1'; x.style.animation = ''; }); }, 900);
            }
        });
    }

    // ---------- Exercise 2: same or different ----------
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
            state.answers[b.dataset.key] = parse(b.dataset.val);
            renderExerciseKeepScroll();
        });
    }
    function renderExerciseKeepScroll() { const y = root.scrollTop; renderExercise(); root.scrollTop = y; }
    function renderSameDiff(body) {
        const ex = state.ex;
        body.innerHTML = ex.items.map(it => {
            const a = state.answers[it.num];
            const rv = v => state.review ? (v === it.answer ? 'right' : (a === v ? 'wrong' : '')) : '';
            return '<div style="background:white;border-radius:18px;border:2px solid #e2e8f0;padding:16px 18px;margin-bottom:14px">'
                + '<div style="display:flex;gap:12px"><b style="color:' + color() + '">' + it.num + '.</b><div style="flex:1">'
                + '<div style="color:#1e293b">' + esc(it.a) + '</div><div style="color:#1e293b;margin-top:6px;padding-top:6px;border-top:1px dashed #cbd5e1">' + esc(it.b) + '</div>'
                + '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">' + choiceBtn('vs-sd', it.num, 'S', 'SAME', a === 'S', rv('S')) + choiceBtn('vs-sd', it.num, 'D', 'DIFFERENT', a === 'D', rv('D')) + '</div>'
                + (state.review ? explainBox((it.answer === 'S' ? 'SAME. ' : 'DIFFERENT. ') + it.explain, a === it.answer) : '') + '</div></div></div>';
        }).join('') + submitBar();
        bindChoices('vs-sd', v => v);
        bindSubmit(() => Object.keys(state.answers).length, ex.items.length);
    }

    // ---------- Exercises 3 & 4: multiple choice ----------
    function renderMC(body) {
        const ex = state.ex;
        let lastText = null;
        body.innerHTML = ex.items.map(it => {
            let pre = '';
            if (it.text && (it.textId || it.text) !== lastText) {
                pre = '<div style="background:#fffbeb;border:2px solid #fde68a;border-radius:16px;padding:14px 18px;margin-bottom:12px;white-space:pre-line;color:#1e293b">'
                    + (it.textType ? '<div style="font-weight:800;color:#b45309;margin-bottom:6px">' + esc(it.textType) + '</div>' : '') + esc(it.text) + '</div>';
            }
            lastText = it.text ? (it.textId || it.text) : lastText;
            const a = state.answers[it.num];
            return '<div style="background:white;border-radius:18px;border:2px solid #e2e8f0;padding:16px 18px;margin-bottom:14px">' + pre
                + '<div style="display:flex;gap:12px"><b style="color:' + color() + '">' + it.num + '.</b><div style="flex:1">'
                + (it.question ? '<div style="color:#1e293b;font-weight:600;margin-bottom:10px">' + esc(it.question) + '</div>' : '')
                + '<div style="display:grid;gap:8px">' + it.options.map((o, k) => choiceBtn('vs-mc', it.num, k, '<b>' + LETTERS[k] + '</b>&nbsp; ' + esc(o), a === k, state.review ? (k === it.answer ? 'right' : (a === k ? 'wrong' : '')) : '')).join('') + '</div>'
                + (state.review ? explainBox(LETTERS[it.answer] + '. ' + it.explain, a === it.answer) : '') + '</div></div></div>';
        }).join('') + submitBar();
        bindChoices('vs-mc', v => +v);
        bindSubmit(() => Object.keys(state.answers).length, ex.items.length);
    }

    // ---------- Exercise 5: fill one word ----------
    function fillOk(it, v) { return [it.answer].concat(it.altAnswers || []).some(a => norm(a) === norm(v)); }
    function renderFill(body) {
        const ex = state.ex;
        const byNum = {}; ex.items.forEach(it => byNum[it.num] = it);
        const gap = n => {
            const it = byNum[n]; const v = state.answers[n] || '';
            if (state.review) {
                const ok = fillOk(it, v);
                return '<span style="white-space:nowrap"><b style="color:#94a3b8">(' + n + ')</b> <span style="padding:2px 10px;border-radius:8px;font-weight:700;' + (ok ? 'background:#dcfce7;color:#15803d' : 'background:#fee2e2;color:#b91c1c;text-decoration:line-through') + '">' + (esc(v) || '—') + '</span>'
                    + (ok ? '' : ' <span style="padding:2px 10px;border-radius:8px;font-weight:700;background:#f0fdf4;color:#15803d">' + esc([it.answer].concat(it.altAnswers || []).join(' / ')) + '</span>') + '</span>';
            }
            return '<span style="white-space:nowrap"><b style="color:#94a3b8">(' + n + ')</b> <input class="vs-fill" data-n="' + n + '" value="' + esc(v) + '" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:130px;font-size:20px;padding:2px 10px;border:none;border-bottom:3px solid ' + color() + ';background:#f8fafc;border-radius:8px 8px 0 0;outline:none"></span>';
        };
        let html = '<div style="background:white;border-radius:18px;border:2px solid #e2e8f0;padding:20px 22px;line-height:2.3;color:#1e293b">'
            + ex.paragraphs.map(p => '<p style="margin-bottom:10px">' + esc(p).replace(/\{\{(\d+)\}\}/g, (m, n) => gap(+n)) + '</p>').join('') + '</div>';
        if (state.review) html += '<div style="margin-top:16px;display:grid;gap:8px">' + ex.items.map(it => '<div style="background:white;border-radius:12px;border:2px solid #e2e8f0;padding:10px 14px"><b>(' + it.num + ') ' + esc([it.answer].concat(it.altAnswers || []).join(' / ')) + '</b> – ' + esc(it.explain) + '</div>').join('') + '</div>';
        body.innerHTML = html + submitBar();
        body.querySelectorAll('.vs-fill').forEach(inp => inp.oninput = () => { state.answers[inp.dataset.n] = inp.value; });
        bindSubmit(() => ex.items.filter(it => (state.answers[it.num] || '').trim()).length, ex.items.length);
    }

    // ---------- scoring & result ----------
    function score() {
        const ex = state.ex;
        if (ex.type === 'vs-match') {
            // Every 3 wrong attempts count as 1 wrong question
            const total = ex.groups.flat().length;
            const wrongQ = Math.min(total, Math.floor(state.mistakes / 3));
            return { correct: total - wrongQ, total, mistakes: state.mistakes, wrongQ, pct: Math.round((total - wrongQ) / total * 100) };
        }
        let correct = 0, total = ex.items.length;
        ex.items.forEach(it => {
            const a = state.answers[it.num];
            if (ex.type === 'vs-fill' ? fillOk(it, a) : a === it.answer) correct++;
        });
        return { correct, total, pct: Math.round(correct / total * 100) };
    }
    function finish() {
        const sc = score();
        state.finished = true;
        const passed = sc.pct >= passMark();
        const canReview = teacher() || sc.pct >= reviewMark();
        const p = loadProgress(); const rec = p[state.ex.id] || { best: 0, passed: false, attempts: 0 };
        rec.attempts = (rec.attempts || 0) + 1; rec.best = Math.max(rec.best || 0, sc.pct); rec.passed = rec.passed || passed;
        p[state.ex.id] = rec; saveProgress(p);
        const next = data.exercises[state.i + 1];
        const nextOpen = next && isUnlocked(state.i + 1);
        const secs = Math.round((Date.now() - state.startedAt) / 1000);
        const tStr = Math.floor(secs / 60) + ' phút ' + String(secs % 60).padStart(2, '0') + ' giây';
        const barColor = passed ? '#22c55e' : sc.pct >= 50 ? '#f59e0b' : '#ef4444';
        const detail = state.ex.type === 'vs-match'
            ? 'Đúng <b>' + sc.correct + ' / ' + sc.total + '</b> câu · Số lần nối sai: <b>' + sc.mistakes + '</b> (3 lần sai = 1 câu sai)'
            : 'Đúng <b>' + sc.correct + ' / ' + sc.total + '</b> câu';
        const html = '<div style="text-align:center;font-size:20px">'
            + '<div style="color:#64748b;margin-bottom:6px">' + esc(state.ex.title) + '</div>'
            + '<div style="font-size:64px;font-weight:800;color:' + barColor + '">' + sc.pct + '%</div>'
            + '<div style="color:#475569;margin:4px 0 12px">' + detail + ' · ' + tStr + '</div>'
            + '<div style="display:inline-flex;align-items:center;gap:10px;padding:10px 28px;border-radius:999px;font-size:30px;font-weight:800;' + (passed ? 'background:#dcfce7;color:#15803d;border:3px solid #86efac' : 'background:#ffedd5;color:#c2410c;border:3px solid #fdba74') + '">'
            + '<i class="fa-solid ' + (passed ? 'fa-circle-check' : 'fa-rotate-right') + '"></i>' + (passed ? 'You Passed' : 'Try Again') + '</div>'
            + '<div style="margin-top:14px;color:#64748b">' + (passed ? (next ? 'Bài ' + (state.i + 2) + ' đã được mở.' : 'Em đã hoàn thành tất cả các bài!') : 'Cần đạt từ ' + passMark() + '% để qua bài.') + '</div>'
            + (state.ex.type !== 'vs-match' && !canReview ? '<div style="margin-top:10px;color:#b91c1c"><i class="fa-solid fa-lock"></i> Đạt từ ' + reviewMark() + '% mới được xem đáp án và giải thích.</div>' : '')
            + '<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:20px">'
            + (canReview ? '<button id="vs-r-review" style="' + btnCss('#2563eb') + '"><i class="fa-solid fa-eye"></i> Xem đáp án</button>' : '')
            + (passed && nextOpen ? '<button id="vs-r-next" style="' + btnCss('#16a34a') + '">Bài tiếp theo <i class="fa-solid fa-arrow-right"></i></button>' : '')
            + '<button id="vs-r-retry" style="' + btnCss(color()) + '"><i class="fa-solid fa-rotate-right"></i> Làm lại</button>'
            + '<button id="vs-r-home" style="' + btnCss('#64748b') + '"><i class="fa-solid fa-list"></i> Danh sách</button>'
            + '</div></div>';
        Swal.fire({
            html, showConfirmButton: false, width: 760, allowOutsideClick: false, customClass: { popup: 'rounded-3xl' },
            didOpen: () => {
                const on = (id, fn) => { const b = document.getElementById(id); if (b) b.onclick = () => { Swal.close(); fn(); }; };
                on('vs-r-review', () => { state.review = true; renderExercise(); });
                on('vs-r-next', () => startExercise(state.i + 1));
                on('vs-r-retry', () => startExercise(state.i));
                on('vs-r-home', renderHome);
            }
        });
    }

    // ---------- entry ----------
    window.openVocabSequence = function (d) {
        data = d;
        if (!document.getElementById('vs-style')) {
            const st = document.createElement('style'); st.id = 'vs-style';
            st.textContent = '@keyframes vsShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}'
                + '#vs-root button:disabled{cursor:default}'
                + '@media (max-width:600px){#vs-root .vs-m{padding:10px!important}}';
            document.head.appendChild(st);
        }
        openShell();
        renderHome();
    };
})();
