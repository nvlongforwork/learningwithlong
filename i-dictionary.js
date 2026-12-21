// I Dictionary — Interactive vocabulary exercises module
(function() {
'use strict';
var IMG_BASE = 'https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/images/starters/vocabulary/';

var TOPICS = {
    animals: {
        name: 'Animals', icon: 'fa-paw',
        words: [
            {w:'animal',img:'animals/animal.webp'},
            {w:'bear',img:'animals/bear.webp'},
            {w:'bee',img:'animals/bee.webp'},
            {w:'bird',img:'animals/bird.webp'},
            {w:'cat',img:'animals/cat.webp'},
            {w:'chicken',img:'animals/chicken.webp'},
            {w:'cow',img:'animals/cow.webp'},
            {w:'crocodile',img:'animals/crocodile.webp'},
            {w:'dog',img:'animals/dog.webp'},
            {w:'donkey',img:'animals/donkey.webp'},
            {w:'duck',img:'animals/duck.webp'},
            {w:'elephant',img:'animals/elephant.webp'},
            {w:'fish',img:'animals/fish.webp'},
            {w:'frog',img:'animals/frog.webp'},
            {w:'giraffe',img:'animals/giraffe.webp'},
            {w:'goat',img:'animals/goat.webp'},
            {w:'hippo',img:'animals/hippo.webp'},
            {w:'horse',img:'animals/horse.webp'},
            {w:'jellyfish',img:'animals/jellyfish.webp'},
            {w:'lizard',img:'animals/lizard.webp'},
            {w:'monkey',img:'animals/monkey.webp'},
            {w:'mouse',img:'animals/mouse.webp'},
            {w:'pet',img:'animals/pet.webp'},
            {w:'polar bear',img:'animals/polar-bear.webp'},
            {w:'sheep',img:'animals/sheep.webp'},
            {w:'snake',img:'animals/snake.webp'},
            {w:'spider',img:'animals/spider.webp'},
            {w:'tail',img:'animals/tail.webp'},
            {w:'tiger',img:'animals/tiger.webp'},
            {w:'zebra',img:'animals/zebra.webp'},
            {w:'zoo',img:'animals/zoo.webp'}
        ]
    }
};

var ACTIVITIES = [
    { id:'quiz', name:'Quiz', icon:'fa-circle-question', description:'Ch\u1ECDn \u0111\u00E1p \u00E1n \u0111\u00FAng' },
    { id:'matching', name:'Matching Up', icon:'fa-link', description:'N\u1ED1i t\u1EEB v\u1EDBi h\u00ECnh' },
    { id:'anagram', name:'Anagram', icon:'fa-shuffle', description:'S\u1EAFp x\u1EBFp ch\u1EEF c\u00E1i' },
    { id:'type-answer', name:'Type the Answer', icon:'fa-keyboard', description:'G\u00F5 t\u1EEB \u0111\u00FAng' },
    { id:'open-box', name:'Open the Box', icon:'fa-box-open', description:'Ch\u01A1i theo \u0111\u1ED9i' },
    { id:'true-false', name:'True / False', icon:'fa-check-double', description:'\u0110\u00FAng hay Sai?' }
];

// --- Setup: add topics to I Dictionary folders ---
var matIds = ['pre-a1-starters','a1-movers','a2-flyers'];
matIds.forEach(function(matId) {
    var mat = materialsData.find(function(m) { return m.id === matId; });
    if (!mat) return;
    var dict = mat.folders.find(function(f) { return f.id === 'i-dictionary'; });
    if (!dict) return;
    if (!dict.subfolders) dict.subfolders = [];
    Object.keys(TOPICS).forEach(function(topicId) {
        if (dict.subfolders.some(function(sf) { return sf.id === topicId; })) return;
        var topic = TOPICS[topicId];
        dict.subfolders.push({
            id: topicId,
            name: topic.name,
            vocabTopic: topicId,
            skills: ACTIVITIES.map(function(a) { return {id:a.id,name:a.name,icon:a.icon,description:a.description}; })
        });
    });
});

// --- Utilities ---
function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
}
function imgUrl(path) { return IMG_BASE + path; }
function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }

// --- Audio: British English TTS ---
var _gbVoice = null;
function _findGBVoice() {
    if (_gbVoice) return _gbVoice;
    var voices = speechSynthesis.getVoices();
    _gbVoice = voices.find(function(v) { return v.lang === 'en-GB' && v.name.indexOf('Female') >= 0; })
        || voices.find(function(v) { return v.lang === 'en-GB'; })
        || voices.find(function(v) { return v.lang.indexOf('en') === 0; })
        || null;
    return _gbVoice;
}
if (typeof speechSynthesis !== 'undefined') {
    speechSynthesis.onvoiceschanged = function() { _gbVoice = null; _findGBVoice(); };
}
function speak(word) {
    if (typeof speechSynthesis === 'undefined') return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(word);
    u.lang = 'en-GB';
    u.rate = 0.9;
    var v = _findGBVoice();
    if (v) u.voice = v;
    speechSynthesis.speak(u);
}
function speakerBtn(word) {
    return '<button onclick="event.stopPropagation();(function(){if(typeof speechSynthesis===\'undefined\')return;speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(\'' + esc(word.replace(/'/g, "\\'")) + '\');u.lang=\'en-GB\';u.rate=0.9;speechSynthesis.speak(u)})()" style="background:none;border:none;cursor:pointer;padding:4px 6px;font-size:22px;color:#64748b;vertical-align:middle" title="Nghe ph\u00E1t \u00E2m"><i class="fa-solid fa-volume-high"></i></button>';
}
function themeColor() {
    var el = document.getElementById('view-detail');
    return (el && el.style.getPropertyValue('--theme-color')) || '#E8A838';
}

function resultPopup(correct, total, onRetry) {
    var pct = Math.round(correct / total * 100);
    var color = themeColor();
    var emoji = pct >= 80 ? '\uD83C\uDF89' : pct >= 50 ? '\uD83D\uDC4D' : '\uD83D\uDCAA';
    var barColor = pct >= 80 ? '#22c55e' : pct >= 50 ? '#f59e0b' : '#ef4444';
    Swal.fire({
        html: '<div style="text-align:center;padding:20px 0">'
            + '<div style="font-size:72px;margin-bottom:12px">' + emoji + '</div>'
            + '<div style="font-size:28px;font-weight:800;color:#1e293b">' + correct + ' / ' + total + '</div>'
            + '<div style="font-size:22px;color:#64748b;margin-top:4px">' + pct + '% \u0111\u00FAng</div>'
            + '<div style="width:100%;height:12px;background:#e2e8f0;border-radius:99px;margin-top:16px;overflow:hidden">'
            + '<div style="width:' + pct + '%;height:100%;background:' + barColor + ';border-radius:99px;transition:width 0.6s"></div>'
            + '</div></div>',
        confirmButtonText: '<i class="fa-solid fa-rotate-right mr-2"></i>L\u00E0m l\u1EA1i',
        confirmButtonColor: color,
        showCancelButton: true,
        cancelButtonText: 'Quay l\u1EA1i',
        width: 400,
        customClass: { popup: 'rounded-3xl' }
    }).then(function(r) { if (r.isConfirmed && onRetry) onRetry(); else window.history.back(); });
}

// ========== QUIZ ==========
function renderQuiz(words, container) {
    var questions = shuffle(words).slice(0, Math.min(10, words.length));
    var current = 0, correct = 0, answered = false;
    var color = themeColor();

    function showQ() {
        var q = questions[current];
        var others = shuffle(words.filter(function(w) { return w.w !== q.w; })).slice(0, 3);
        var options = shuffle([q].concat(others));
        answered = false;

        var optHtml = '';
        options.forEach(function(o) {
            optHtml += '<button class="vocab-opt" data-word="' + esc(o.w) + '" style="padding:16px;border-radius:16px;border:3px solid #e2e8f0;background:white;font-size:22px;font-weight:700;cursor:pointer;transition:all 0.2s">' + esc(o.w) + speakerBtn(o.w) + '</button>';
        });

        container.innerHTML = '<div style="max-width:600px;margin:0 auto;text-align:center">'
            + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">'
            + '<span style="font-size:20px;color:#64748b;font-weight:600">C\u00E2u ' + (current+1) + ' / ' + questions.length + '</span>'
            + '<span style="font-size:20px;color:#22c55e;font-weight:700"><i class="fa-solid fa-check mr-1"></i>' + correct + '</span></div>'
            + '<img src="' + imgUrl(q.img) + '" style="width:200px;height:200px;object-fit:contain;border-radius:24px;border:3px solid #e2e8f0;margin:0 auto 24px;display:block;background:white;padding:12px">'
            + '<div style="font-size:22px;font-weight:700;color:#1e293b;margin-bottom:20px">\u0110\u00E2y l\u00E0 g\u00EC?</div>'
            + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">' + optHtml + '</div></div>';

        container.querySelectorAll('.vocab-opt').forEach(function(btn) {
            btn.onclick = function() {
                if (answered) return;
                answered = true;
                var isCorrect = btn.dataset.word === q.w;
                if (isCorrect) correct++;
                btn.style.background = isCorrect ? '#dcfce7' : '#fee2e2';
                btn.style.borderColor = isCorrect ? '#22c55e' : '#ef4444';
                btn.style.color = isCorrect ? '#16a34a' : '#dc2626';
                if (!isCorrect) {
                    var correctBtn = container.querySelector('[data-word="' + CSS.escape(q.w) + '"]');
                    if (correctBtn) { correctBtn.style.background = '#dcfce7'; correctBtn.style.borderColor = '#22c55e'; correctBtn.style.color = '#16a34a'; }
                }
                setTimeout(function() { current++; if (current < questions.length) showQ(); else resultPopup(correct, questions.length, function() { renderQuiz(words, container); }); }, 1200);
            };
        });
    }
    showQ();
}

// ========== MATCHING UP ==========
function renderMatching(words, container) {
    var items = shuffle(words).slice(0, Math.min(8, words.length));
    var color = themeColor();
    var selected = null, matched = 0;

    function render() {
        var shuffledWords = shuffle(items.slice());
        var shuffledImgs = shuffle(items.slice());
        var wHtml = '', iHtml = '';
        shuffledWords.forEach(function(w) {
            wHtml += '<div class="match-word" data-id="' + esc(w.w) + '" style="padding:14px 18px;border-radius:14px;border:3px solid #e2e8f0;background:white;font-size:22px;font-weight:700;cursor:pointer;text-align:center;transition:all 0.2s">' + esc(w.w) + speakerBtn(w.w) + '</div>';
        });
        shuffledImgs.forEach(function(w) {
            iHtml += '<div class="match-img" data-id="' + esc(w.w) + '" style="padding:8px;border-radius:14px;border:3px solid #e2e8f0;background:white;cursor:pointer;text-align:center;transition:all 0.2s"><img src="' + imgUrl(w.img) + '" style="width:72px;height:72px;object-fit:contain;margin:0 auto;display:block"></div>';
        });
        container.innerHTML = '<div style="max-width:700px;margin:0 auto">'
            + '<div style="text-align:center;margin-bottom:20px"><span style="font-size:22px;font-weight:700;color:#1e293b">N\u1ED1i t\u1EEB v\u1EDBi h\u00ECnh \u1EA3nh</span>'
            + '<div style="font-size:20px;color:#64748b;margin-top:4px">\u0110\u00E3 n\u1ED1i: <span id="match-count">' + matched + '</span> / ' + items.length + '</div></div>'
            + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">'
            + '<div style="display:flex;flex-direction:column;gap:10px">' + wHtml + '</div>'
            + '<div style="display:flex;flex-direction:column;gap:10px">' + iHtml + '</div>'
            + '</div></div>';

        function handleClick(type, el) {
            if (el.classList.contains('matched')) return;
            if (selected && selected.type === type) {
                selected.el.style.borderColor = '#e2e8f0'; selected.el.style.background = 'white';
                selected = { type: type, el: el, id: el.dataset.id };
                el.style.borderColor = color; el.style.background = color + '15';
                return;
            }
            if (!selected) {
                selected = { type: type, el: el, id: el.dataset.id };
                el.style.borderColor = color; el.style.background = color + '15';
                return;
            }
            if (selected.id === el.dataset.id) {
                selected.el.style.borderColor = '#22c55e'; selected.el.style.background = '#dcfce7';
                selected.el.classList.add('matched'); selected.el.style.pointerEvents = 'none'; selected.el.style.opacity = '0.6';
                el.style.borderColor = '#22c55e'; el.style.background = '#dcfce7';
                el.classList.add('matched'); el.style.pointerEvents = 'none'; el.style.opacity = '0.6';
                matched++;
                document.getElementById('match-count').textContent = matched;
                selected = null;
                if (matched === items.length) {
                    setTimeout(function() { resultPopup(items.length, items.length, function() { matched = 0; selected = null; renderMatching(words, container); }); }, 600);
                }
            } else {
                selected.el.style.borderColor = '#ef4444'; el.style.borderColor = '#ef4444';
                var prevEl = selected.el;
                setTimeout(function() { prevEl.style.borderColor = '#e2e8f0'; prevEl.style.background = 'white'; el.style.borderColor = '#e2e8f0'; el.style.background = 'white'; }, 600);
                selected = null;
            }
        }
        container.querySelectorAll('.match-word').forEach(function(el) { el.onclick = function() { handleClick('word', el); }; });
        container.querySelectorAll('.match-img').forEach(function(el) { el.onclick = function() { handleClick('img', el); }; });
    }
    render();
}

// ========== ANAGRAM ==========
function renderAnagram(words, container) {
    var questions = shuffle(words).slice(0, Math.min(10, words.length));
    var current = 0, correct = 0;
    var color = themeColor();

    function showQ() {
        var q = questions[current];
        var letters = shuffle(q.w.split(''));
        var letHtml = '';
        letters.forEach(function(l, i) {
            letHtml += '<button class="anagram-letter" data-idx="' + i + '" style="width:48px;height:48px;border-radius:12px;border:3px solid ' + color + ';background:white;font-size:24px;font-weight:800;cursor:pointer;color:' + color + ';transition:all 0.15s">' + esc(l) + '</button>';
        });

        container.innerHTML = '<div style="max-width:600px;margin:0 auto;text-align:center">'
            + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">'
            + '<span style="font-size:20px;color:#64748b;font-weight:600">C\u00E2u ' + (current+1) + ' / ' + questions.length + '</span>'
            + '<span style="font-size:20px;color:#22c55e;font-weight:700"><i class="fa-solid fa-check mr-1"></i>' + correct + '</span></div>'
            + '<img src="' + imgUrl(q.img) + '" style="width:160px;height:160px;object-fit:contain;border-radius:24px;border:3px solid #e2e8f0;margin:0 auto 20px;display:block;background:white;padding:12px">'
            + '<div style="font-size:22px;font-weight:700;color:#1e293b;margin-bottom:16px">S\u1EAFp x\u1EBFp c\u00E1c ch\u1EEF c\u00E1i</div>'
            + '<div id="anagram-answer" style="min-height:56px;border:3px dashed #cbd5e1;border-radius:16px;padding:12px;margin-bottom:16px;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center"></div>'
            + '<div id="anagram-letters" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:20px">' + letHtml + '</div>'
            + '<button id="anagram-clear" style="padding:10px 24px;border-radius:12px;border:2px solid #e2e8f0;background:white;font-size:20px;cursor:pointer;color:#64748b"><i class="fa-solid fa-eraser mr-2"></i>X\u00F3a</button>'
            + '</div>';

        var answerDiv = document.getElementById('anagram-answer');
        var picked = [];

        container.querySelectorAll('.anagram-letter').forEach(function(btn) {
            btn.onclick = function() {
                if (btn.disabled) return;
                btn.disabled = true; btn.style.opacity = '0.3';
                picked.push({ letter: btn.textContent, idx: btn.dataset.idx, btn: btn });
                updateAnswer();
            };
        });

        document.getElementById('anagram-clear').onclick = function() {
            picked.forEach(function(p) { p.btn.disabled = false; p.btn.style.opacity = '1'; });
            picked.length = 0;
            answerDiv.innerHTML = '';
        };

        function updateAnswer() {
            var word = picked.map(function(p) { return p.letter; }).join('');
            var spans = '';
            picked.forEach(function(p) {
                spans += '<span style="width:44px;height:44px;border-radius:10px;background:' + color + '20;display:inline-flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;color:' + color + '">' + p.letter + '</span>';
            });
            answerDiv.innerHTML = spans;
            if (word.length === q.w.length) {
                var isCorrect = word.toLowerCase() === q.w.toLowerCase();
                if (isCorrect) { correct++; speak(q.w); }
                answerDiv.style.borderColor = isCorrect ? '#22c55e' : '#ef4444';
                answerDiv.style.background = isCorrect ? '#dcfce7' : '#fee2e2';
                if (!isCorrect) {
                    setTimeout(function() {
                        answerDiv.style.borderColor = '#cbd5e1'; answerDiv.style.background = '';
                        picked.forEach(function(p) { p.btn.disabled = false; p.btn.style.opacity = '1'; });
                        picked.length = 0; answerDiv.innerHTML = '';
                    }, 800);
                } else {
                    setTimeout(function() { current++; if (current < questions.length) showQ(); else resultPopup(correct, questions.length, function() { renderAnagram(words, container); }); }, 1000);
                }
            }
        }
    }
    showQ();
}

// ========== TYPE THE ANSWER ==========
function renderTypeAnswer(words, container) {
    var questions = shuffle(words).slice(0, Math.min(10, words.length));
    var current = 0, correct = 0;
    var color = themeColor();

    function showQ() {
        var q = questions[current];
        var hint = q.w[0] + '_'.repeat(q.w.length - 1);
        container.innerHTML = '<div style="max-width:600px;margin:0 auto;text-align:center">'
            + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">'
            + '<span style="font-size:20px;color:#64748b;font-weight:600">C\u00E2u ' + (current+1) + ' / ' + questions.length + '</span>'
            + '<span style="font-size:20px;color:#22c55e;font-weight:700"><i class="fa-solid fa-check mr-1"></i>' + correct + '</span></div>'
            + '<img src="' + imgUrl(q.img) + '" style="width:200px;height:200px;object-fit:contain;border-radius:24px;border:3px solid #e2e8f0;margin:0 auto 20px;display:block;background:white;padding:12px">'
            + '<div style="font-size:20px;color:#94a3b8;margin-bottom:12px;letter-spacing:4px;font-weight:600">' + esc(hint) + '</div>'
            + '<div style="display:flex;gap:12px;justify-content:center;align-items:center">'
            + '<input type="text" id="type-input" autocomplete="off" autocapitalize="none" style="font-size:24px;font-weight:700;padding:14px 20px;border:3px solid #e2e8f0;border-radius:16px;text-align:center;width:260px;outline:none;transition:border-color 0.2s" placeholder="">'
            + '<button id="type-check" style="padding:14px 24px;border-radius:16px;border:none;background:' + color + ';color:white;font-size:22px;font-weight:700;cursor:pointer"><i class="fa-solid fa-check"></i></button>'
            + '</div>'
            + '<div id="type-feedback" style="margin-top:16px;font-size:22px;font-weight:700;min-height:36px"></div></div>';

        var input = document.getElementById('type-input');
        var feedback = document.getElementById('type-feedback');
        input.focus();

        function checkAnswer() {
            var ans = input.value.trim().toLowerCase();
            if (!ans) return;
            var isCorrect = ans === q.w.toLowerCase();
            if (isCorrect) correct++;
            input.style.borderColor = isCorrect ? '#22c55e' : '#ef4444';
            input.style.background = isCorrect ? '#dcfce7' : '#fee2e2';
            feedback.innerHTML = isCorrect
                ? '<span style="color:#22c55e"><i class="fa-solid fa-check-circle mr-2"></i>Ch\u00EDnh x\u00E1c!</span>' + speakerBtn(q.w)
                : '<span style="color:#ef4444"><i class="fa-solid fa-times-circle mr-2"></i>\u0110\u00E1p \u00E1n: <strong>' + esc(q.w) + '</strong></span>' + speakerBtn(q.w);
            setTimeout(function() { current++; if (current < questions.length) showQ(); else resultPopup(correct, questions.length, function() { renderTypeAnswer(words, container); }); }, 1500);
        }
        document.getElementById('type-check').onclick = checkAnswer;
        input.onkeydown = function(e) { if (e.key === 'Enter') checkAnswer(); };
    }
    showQ();
}

// ========== TRUE / FALSE ==========
function renderTrueFalse(words, container) {
    var total = Math.min(10, words.length);
    var questions = shuffle(words).slice(0, total).map(function(q) {
        var showCorrect = Math.random() > 0.4;
        if (showCorrect) return { img: q.img, shownWord: q.w, correct: true, actualWord: q.w };
        var wrong = shuffle(words.filter(function(w) { return w.w !== q.w; }))[0];
        return { img: q.img, shownWord: wrong.w, correct: false, actualWord: q.w };
    });
    var current = 0, correct = 0;
    var color = themeColor();

    function showQ() {
        var q = questions[current];
        container.innerHTML = '<div style="max-width:600px;margin:0 auto;text-align:center">'
            + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">'
            + '<span style="font-size:20px;color:#64748b;font-weight:600">C\u00E2u ' + (current+1) + ' / ' + questions.length + '</span>'
            + '<span style="font-size:20px;color:#22c55e;font-weight:700"><i class="fa-solid fa-check mr-1"></i>' + correct + '</span></div>'
            + '<img src="' + imgUrl(q.img) + '" style="width:200px;height:200px;object-fit:contain;border-radius:24px;border:3px solid #e2e8f0;margin:0 auto 20px;display:block;background:white;padding:12px">'
            + '<div style="font-size:28px;font-weight:800;color:#1e293b;margin-bottom:24px">' + esc(q.shownWord) + speakerBtn(q.shownWord) + '</div>'
            + '<div style="display:flex;gap:16px;justify-content:center">'
            + '<button class="tf-btn" data-answer="true" style="flex:1;max-width:200px;padding:18px;border-radius:16px;border:3px solid #22c55e;background:#f0fdf4;font-size:24px;font-weight:800;cursor:pointer;color:#16a34a;transition:all 0.2s"><i class="fa-solid fa-check mr-2"></i>TRUE</button>'
            + '<button class="tf-btn" data-answer="false" style="flex:1;max-width:200px;padding:18px;border-radius:16px;border:3px solid #ef4444;background:#fef2f2;font-size:24px;font-weight:800;cursor:pointer;color:#dc2626;transition:all 0.2s"><i class="fa-solid fa-xmark mr-2"></i>FALSE</button>'
            + '</div>'
            + '<div id="tf-feedback" style="margin-top:20px;font-size:22px;font-weight:700;min-height:36px"></div></div>';

        var done = false;
        container.querySelectorAll('.tf-btn').forEach(function(btn) {
            btn.onclick = function() {
                if (done) return;
                done = true;
                var userAnswer = btn.dataset.answer === 'true';
                var isCorrect = userAnswer === q.correct;
                if (isCorrect) correct++;
                btn.style.transform = 'scale(1.05)';
                var feedback = document.getElementById('tf-feedback');
                if (isCorrect) {
                    feedback.innerHTML = '<span style="color:#22c55e"><i class="fa-solid fa-check-circle mr-2"></i>\u0110\u00FAng r\u1ED3i!</span>';
                } else {
                    feedback.innerHTML = '<span style="color:#ef4444"><i class="fa-solid fa-times-circle mr-2"></i>Sai! \u0110\u00E2y l\u00E0 <strong>' + esc(q.actualWord) + '</strong></span>';
                }
                setTimeout(function() { current++; if (current < questions.length) showQ(); else resultPopup(correct, questions.length, function() { renderTrueFalse(words, container); }); }, 1500);
            };
        });
    }
    showQ();
}

// ========== OPEN THE BOX (Team Game) ==========
function renderOpenBox(words, container) {
    var color = themeColor();
    var totalBoxes = Math.min(20, words.length);
    var boxWords = shuffle(words).slice(0, totalBoxes);
    var allPoints = shuffle([100,100,100,100,200,200,200,200,300,300,300,300,400,400,400,500,500,500,100,200]);
    var points = allPoints.slice(0, totalBoxes);

    function setupTeams() {
        var btns = '';
        [2,3,4].forEach(function(n) {
            btns += '<button class="team-btn" data-teams="' + n + '" style="width:120px;padding:20px;border-radius:20px;border:3px solid ' + color + ';background:white;cursor:pointer;transition:all 0.2s">'
                + '<div style="font-size:36px;font-weight:800;color:' + color + '">' + n + '</div>'
                + '<div style="font-size:20px;color:#64748b;font-weight:600">' + n + ' \u0111\u1ED9i</div></button>';
        });
        container.innerHTML = '<div style="max-width:600px;margin:0 auto;text-align:center">'
            + '<div style="font-size:28px;font-weight:800;color:#1e293b;margin-bottom:8px"><i class="fa-solid fa-box-open mr-2" style="color:' + color + '"></i>Open the Box</div>'
            + '<div style="font-size:20px;color:#64748b;margin-bottom:24px">Ch\u1ECDn s\u1ED1 \u0111\u1ED9i ch\u01A1i</div>'
            + '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">' + btns + '</div></div>';
        container.querySelectorAll('.team-btn').forEach(function(btn) {
            btn.onmouseenter = function() { btn.style.background = color + '15'; };
            btn.onmouseleave = function() { btn.style.background = 'white'; };
            btn.onclick = function() { startGame(parseInt(btn.dataset.teams)); };
        });
    }

    function startGame(teamCount) {
        var teamColors = ['#3b82f6','#ef4444','#22c55e','#f59e0b'];
        var teamNamesArr = ['\u0110\u1ED9i 1','\u0110\u1ED9i 2','\u0110\u1ED9i 3','\u0110\u1ED9i 4'].slice(0, teamCount);
        var scores = new Array(teamCount).fill(0);
        var currentTeam = 0, opened = 0;

        function renderBoard() {
            var sbHtml = '';
            teamNamesArr.forEach(function(name, i) {
                var bg = i === currentTeam ? teamColors[i] : 'white';
                var fg = i === currentTeam ? 'white' : teamColors[i];
                sbHtml += '<div id="ob-team-' + i + '" style="padding:10px 20px;border-radius:14px;border:3px solid ' + teamColors[i] + ';background:' + bg + ';color:' + fg + ';font-size:20px;font-weight:700;min-width:120px;text-align:center;transition:all 0.3s">' + name + ': <span id="ob-score-' + i + '">' + scores[i] + '</span></div>';
            });
            var boxHtml = '';
            boxWords.forEach(function(w, i) {
                boxHtml += '<button class="ob-box" data-idx="' + i + '" style="aspect-ratio:1;border-radius:16px;border:3px solid ' + color + ';background:linear-gradient(135deg,' + color + ',' + color + 'dd);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:all 0.2s;position:relative"><i class="fa-solid fa-box" style="font-size:28px;color:white"></i><span style="font-size:20px;font-weight:700;color:white;margin-top:4px">' + points[i] + '</span></button>';
            });
            container.innerHTML = '<div style="max-width:800px;margin:0 auto">'
                + '<div id="ob-scoreboard" style="display:flex;gap:12px;justify-content:center;margin-bottom:16px;flex-wrap:wrap">' + sbHtml + '</div>'
                + '<div style="text-align:center;margin-bottom:12px"><span style="font-size:20px;font-weight:700;color:' + teamColors[currentTeam] + '"><i class="fa-solid fa-arrow-right mr-2"></i>L\u01B0\u1EE3t c\u1EE7a ' + teamNamesArr[currentTeam] + '</span></div>'
                + '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px">' + boxHtml + '</div></div>';

            container.querySelectorAll('.ob-box').forEach(function(btn) {
                btn.onclick = function() { openBoxQuestion(parseInt(btn.dataset.idx), btn); };
            });
        }

        function openBoxQuestion(idx, btn) {
            var w = boxWords[idx];
            var pt = points[idx];
            var others = shuffle(words.filter(function(x) { return x.w !== w.w; })).slice(0, 3);
            var options = shuffle([w].concat(others));

            btn.style.pointerEvents = 'none';
            btn.innerHTML = '<img src="' + imgUrl(w.img) + '" style="width:90%;height:90%;object-fit:contain">';
            btn.style.background = 'white';
            btn.style.border = '3px solid #e2e8f0';

            var optHtml = '';
            options.forEach(function(o) {
                optHtml += '<button class="ob-opt" data-word="' + esc(o.w) + '" style="padding:14px;border-radius:14px;border:3px solid #e2e8f0;background:white;font-size:22px;font-weight:700;cursor:pointer;transition:all 0.15s">' + esc(o.w) + speakerBtn(o.w) + '</button>';
            });

            Swal.fire({
                html: '<div style="text-align:center">'
                    + '<div style="font-size:20px;color:' + teamColors[currentTeam] + ';font-weight:700;margin-bottom:8px">' + teamNamesArr[currentTeam] + ' \u2014 ' + pt + ' \u0111i\u1EC3m</div>'
                    + '<img src="' + imgUrl(w.img) + '" style="width:140px;height:140px;object-fit:contain;margin:0 auto 16px;display:block;border-radius:20px;border:3px solid #e2e8f0;background:white;padding:8px">'
                    + '<div style="font-size:22px;font-weight:700;color:#1e293b;margin-bottom:16px">\u0110\u00E2y l\u00E0 g\u00EC?</div>'
                    + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px" id="ob-options">' + optHtml + '</div></div>',
                showConfirmButton: false,
                showCloseButton: false,
                allowOutsideClick: false,
                width: 450,
                customClass: { popup: 'rounded-3xl' },
                didOpen: function() {
                    document.querySelectorAll('.ob-opt').forEach(function(optBtn) {
                        optBtn.onclick = function() {
                            var isCorrect = optBtn.dataset.word === w.w;
                            if (isCorrect) {
                                scores[currentTeam] += pt;
                                optBtn.style.background = '#dcfce7'; optBtn.style.borderColor = '#22c55e'; optBtn.style.color = '#16a34a';
                            } else {
                                optBtn.style.background = '#fee2e2'; optBtn.style.borderColor = '#ef4444'; optBtn.style.color = '#dc2626';
                                var correctOpt = document.querySelector('.ob-opt[data-word="' + CSS.escape(w.w) + '"]');
                                if (correctOpt) { correctOpt.style.background = '#dcfce7'; correctOpt.style.borderColor = '#22c55e'; correctOpt.style.color = '#16a34a'; }
                            }
                            document.querySelectorAll('.ob-opt').forEach(function(b) { b.style.pointerEvents = 'none'; });
                            opened++;
                            currentTeam = (currentTeam + 1) % teamCount;
                            setTimeout(function() {
                                Swal.close();
                                if (opened >= totalBoxes) showFinalScores();
                                else renderBoard();
                            }, 1200);
                        };
                    });
                }
            });
        }

        function showFinalScores() {
            var maxScore = Math.max.apply(null, scores);
            var winners = [];
            scores.forEach(function(s, i) { if (s === maxScore) winners.push(i); });
            var rows = '';
            scores.forEach(function(s, i) {
                var bdr = winners.indexOf(i) >= 0 ? '#f59e0b' : '#e2e8f0';
                var bg = winners.indexOf(i) >= 0 ? '#fffbeb' : 'white';
                var crown = winners.indexOf(i) >= 0 ? '\uD83D\uDC51 ' : '';
                rows += '<div style="padding:16px 24px;border-radius:16px;border:3px solid ' + bdr + ';background:' + bg + ';display:flex;justify-content:space-between;align-items:center"><span style="font-size:22px;font-weight:700;color:' + teamColors[i] + '">' + crown + teamNamesArr[i] + '</span><span style="font-size:24px;font-weight:800;color:#1e293b">' + s + '</span></div>';
            });
            container.innerHTML = '<div style="max-width:600px;margin:0 auto;text-align:center;padding:40px 0">'
                + '<div style="font-size:72px;margin-bottom:16px">\uD83C\uDFC6</div>'
                + '<div style="font-size:28px;font-weight:800;color:#1e293b;margin-bottom:24px">K\u1EBFt qu\u1EA3</div>'
                + '<div style="display:flex;flex-direction:column;gap:12px;margin-bottom:24px">' + rows + '</div>'
                + '<button id="ob-replay" style="padding:14px 32px;border-radius:16px;border:none;background:' + color + ';color:white;font-size:22px;font-weight:700;cursor:pointer"><i class="fa-solid fa-rotate-right" style="margin-right:8px"></i>Ch\u01A1i l\u1EA1i</button>'
                + '</div>';
            document.getElementById('ob-replay').onclick = function() { renderOpenBox(words, container); };
        }

        renderBoard();
    }

    setupTeams();
}

// ========== MAIN RENDER FUNCTION ==========
window.renderVocabActivity = function(materialId, folderId, subfolderId, activityId, subfolder, container) {
    var topic = TOPICS[subfolder.vocabTopic];
    if (!topic) {
        container.innerHTML = '<div style="text-align:center;padding:40px"><p style="font-size:22px;color:#94a3b8">Kh\u00F4ng t\u00ECm th\u1EA5y ch\u1EE7 \u0111\u1EC1 n\u00E0y.</p></div>';
        return;
    }
    var w = topic.words;
    switch (activityId) {
        case 'quiz': renderQuiz(w, container); break;
        case 'matching': renderMatching(w, container); break;
        case 'anagram': renderAnagram(w, container); break;
        case 'type-answer': renderTypeAnswer(w, container); break;
        case 'open-box': renderOpenBox(w, container); break;
        case 'true-false': renderTrueFalse(w, container); break;
        default: container.innerHTML = '<div style="text-align:center;padding:40px"><p style="font-size:22px;color:#94a3b8">Ho\u1EA1t \u0111\u1ED9ng kh\u00F4ng h\u1EE3p l\u1EC7.</p></div>';
    }
};
})();
