# Learning With Long - Project Notes

## Project Overview
- Single HTML file SPA deployed on Vercel
- English Language Materials app for Cambridge exam preparation
- Hash-based routing: `#/material/{id}/{folderId}/{subfolderId}/{skillId}`
- Tech: Tailwind CSS, Font Awesome, SweetAlert2, Google Fonts Inter, html2canvas

## Development
- Feature branch: `claude/sleepy-carson-t3dt1u`
- Deploy branch: `main` (Vercel auto-deploy)
- Always merge to main and push after changes
- Validate JS syntax with Python+node before committing

## Student Code Verification
- ACTIVATED — students must enter code before any test
- Teacher code: `3106`, session storage key: `elm_teacher_logged_in`
- Teacher bypass code: `968903` — sets `isTeacherMode = true`, no restrictions (can always view answers)
- Student code input: NO placeholder text (empty input field)

## Student Link Scope — only two ways in (teacher's rule, 2026-12-31)
- 1) teacher logs in on the home page with `3106`; 2) a student opens a link the teacher SHARED. Nothing else opens for students (not logged in, not `isTeacherMode`)
- Every share button signs the link: `signShareLink(url)` adds `?k=<code>` (put first in the query, before `dict=`), code = `shareHash(shareTarget)` (salted FNV of the hash route without k, or `dict:<value>`). Signed in: `copyCurrentLink` (incl. Full Test `?mode=`), multi-unit `?multi=`, multi-part `?parts=`, assign `#/a/<token>`, Vocabulary `generateAssignmentLink` (`?dict=`), KET Authentic Tests `assignmentUrl()` (`?selection=`, signed since 2027-01-01 — authentic links copied on 2026-12-31 have no code, share again)
- `handleRouting()` → `checkStudentScope(hash, search, remember)`: home/login and other non-app pages always allowed; the exact signed link opens and is remembered in localStorage `elm_student_shared_links` ({k, s: steps, u}); a page strictly INSIDE that link (same k) opens (e.g. Listening from a shared test page); anything else (no code, wrong code, parent page, another test, changed query such as mode=exam→practice) is refused: "Không mở được trang này" and back to the shared link of that code, or the home page (login)
- Links shared before 2026-12-31 have no code and no longer open for students (teacher chose this) — share them again
- Unsigned `?dict=` links are not started by i-dictionary.js (checks `window.studentMayOpen` before `handleDictAssignment`)
- I Dictionary `ketBar()` hides the ← back arrow when `window.studentMayOpen(backHash)` is false
- Students (not logged in, not teacher mode) on EVERY page: right-click, F12, Ctrl+U/S, Ctrl+Shift+I/J/C/K, Mac Cmd+Option+I/J/C/U are blocked (`blockSourceForStudent()` in app.js; during a test the anti-cheat handlers count them). The salt is stored as char codes. Cannot block the browser menu or a typed view-source: address
- Client-side check: the salt is in the page source, so a determined student could forge a code; ordinary typing/editing of links is stopped

## Screenshot / print guard (during a test, students only)
- `shotGuard()` in app.js: a full-screen black cover "Không được chụp màn hình khi làm bài" (#shot-guard, top z-index) while `isTestActive()` and not teacher
- Shown on PrintScreen / Snapshot (and Cmd+Shift+3/4/5 if the browser gets them) for 2.5 s — counted as `screenshot` in the cheat columns, clipboard cleared — and whenever the window loses focus or is hidden (snipping tool, Win+Shift+S, app switch, app-switcher preview); removed on focus
- Printing during a test (`beforeprint` → html.no-print) prints only "Không được in bài khi đang làm bài."
- No watermark (teacher's choice). A web page cannot disable the OS screenshot: phone button screenshots, tools that capture before the page reacts, and photos with another device are not stopped

## Copy / paste guard (during a test, students only)
- app.js: copy / cut / paste blocked and counted (cheat columns) while `isTestActive()` — every module: tests, Listening Dictation, Vocabulary games (`dictExerciseActive`), Vocabulary for Reading / Listening (`vsAttemptActive`). Before 2026-12-31 paste was not blocked in the Vocabulary games and Vocabulary for Reading/Listening
- Text dragged from another window onto an answer box (`drop` on input/textarea) = paste: blocked + counted; drag-and-drop games inside the page are untouched
- Ctrl / Alt / Windows (Cmd) keys: during a test every key press with Ctrl, Alt or Meta (and the keys alone, Alt keyup too) is ignored (`MODIFIER_KEYS`). In full screen, Chrome/Edge on a computer also get `navigator.keyboard.lock()` (`lockSystemKeys()` after `requestFullscreen`, `unlockSystemKeys()` in `exitFullscreen`) so Windows key, Alt+Tab, Ctrl+W, Esc reach the page instead of the system (Esc must be held to leave full screen). Not in Safari/Firefox/phones; Ctrl+Alt+Del and Win+L can never be blocked. Teacher mode: no lock
- Checked 2027-01-01 in every module (Movers/Flyers Listening, Reading, Full Test, KET Authentic L/R, Compact unit, MOET, Listening Dictation, Vocab for Reading/Listening, Vocabulary Quiz/Matching/Anagram/Type/True-False, Irregular Verbs): full screen on start, held-Esc exit → warning, tab switch → warning, 3rd violation → auto-submit + one Sheet row. Script: scratchpad `apptest/allmods.js`
- Violation popups (`handleViolation`: "Cảnh báo!" and "Vi phạm quá nhiều lần!") have `allowEscapeKey: false` + `allowOutsideClick: false`: holding Esc to leave full screen sends repeated Esc presses that used to close the warning at once, so students never saw it (the violation was still counted). "Quay lại làm bài" re-enters full screen
- Ctrl+C/X/A/S/P/U keys blocked; right-click blocked; text selection off (`.test-no-select`) on the test views, the Vocabulary overlay and `#vs-root`; answer boxes stay typable

## Anti-spam (one rule for the whole app, teacher's rule 2027-01-02)
- Two answers chosen less than 2 s apart = spam: the second click is refused and a "Chậm lại!" popup with a 5-second countdown blocks answering ("Bạn chọn đáp án quá nhanh. Hãy suy nghĩ kỹ trước khi chọn."). Teacher mode: no limit
- `checkAntiSpam()` / `resetAntiSpam()` in app.js (also `window.`): every material (Starters/Movers/Flyers, KET…C1, Compact, MOET, Authentic), every answer click (ABC, conversation choice + shared options, story title, grammar cloze, match persons, drag/letter/colour slots, workbook letters, quiz). Reset when a test opens. Before 2027-01-02 it was only for a2-key/b1/b2/c1 with a 10 s gap and 15–30 s lock
- Vocabulary games (i-dictionary.js) call `window.checkAntiSpam`: Quiz, True/False, Matching swap, Anagram submit, Type the Answer, Irregular Verbs check (not the 3-times retype drills); reset at `startTimer()`. Vocabulary for Reading/Listening keep their own checker with the same 2 s / 5 s rule

## Answer Review Restriction
- Students must score >= 80% to view answers ("Xem lại bài làm")
- If score < 80%, the review button is disabled and a lock message is shown
- If score < 80% and student closes the result popup, the test closes entirely (no answer viewing)
- Teacher mode (code `968903`) bypasses this restriction entirely

## Student UI Rules
- Do NOT show material/book name (e.g., "Collins for Movers", "Compact A2 Key") in student-facing UI
- Only show test number, unit number, or topic name (e.g., "Test 1", "Unit 1 - My family, my friends & me")
- Always show student info (name, class) in the test header during exercises

## Listening Test Layout (Collins for Movers format — apply to ALL future tests)

### Part 1 (drag-match: "Listen and draw lines")
- Large image displayed prominently
- Names listed above/below image
- Students drag names to match actions
- Image referenced in JSON `"image"` field

### Part 2 (fill-blank: "Listen and write")
- **Side-by-side layout**: Image LEFT (40%), Form RIGHT (60%)
- Image uses `sticky top-4` positioning
- Uses `resp-row`/`resp-col` classes for mobile responsive
- Image referenced in JSON `"image"` field
- Form has `formTitle` header, example row, then input rows

### Part 3 (drag-match-letters: "Listen and write a letter")
- Two images: `peopleImage` (left) and `activitiesImage` (right)
- Side-by-side layout with people on left, activity options A-H on right
- Students type a letter (A-H) for each person

### Part 4 (multiple-choice-abc: "Listen and tick the box")
- Multiple choice with images for each option (A, B, C)
- Images array in JSON `"images"` field (can be multiple pages)
- Each question shows 3 image options

### Part 5 (color-write: "Listen and colour and write")
- Large coloring image displayed
- Students select colors or type words
- Image referenced in JSON `"image"` field

## Reading Test Layout (apply to ALL future tests)

### Part 1 (definition-match): Word bank with images (w-32 h-24), type answers
### Part 2 (conversation-choice): Clickable multiple choice (NOT typing)
### Part 3 (story-fill): Word bank with images, type answers, plus title question
### Part 4 (grammar-cloze): Side-by-side — passage LEFT (65%), options RIGHT (35%)
### Part 5 (story-write): Story segments with fill-in-the-blank typing (1-3 words)
### Part 6 (picture-write): Image + questions, Q3-4 worth 2 points each

## Result Card
- Shared `buildResultCard()` function for all result types
- **Landscape 4:3 ratio**, max-width 1020px
- Gradient header with material level name (e.g., "A1 Movers")
- SVG circular progress ring (180px) on LEFT, score table on RIGHT
- Shield display below ring (for Starters/Movers/Flyers)
- SweetAlert2 popup width: 90%, max-width: 1080px
- Buttons: "Xem lại bài làm" + "Lưu kết quả" (gradient styled)
- Full Test mode: combined listening+reading scores, dual shield cards

## Font Size
- Minimum font size across the entire app: **20px**
- No text element should be smaller than 20px
- CSS overrides: `.text-xs, .text-sm, .text-base, .text-lg { font-size: 20px !important; }`
- All inline `font-size` values must be >= 20px

## Responsive Design
- `.resp-row` / `.resp-col` classes for all side-by-side layouts
- `@media (max-width: 768px)` converts to vertical stacking
- All test views must use these classes for mobile support

## Audio Scripts
- Only show parts containing answer choices (not full transcripts)
- ALWAYS include audio script in JSON for ALL listening exercises
- Script format: `"script": [{ "speaker": "Name", "text": "dialogue" }, ...]`
- Use `<u>` tags to highlight answer portions in the script
- Scripts are shown when reviewing answers after submission

## JSON Data Files
- Path format: `./data/${materialId}_${folderId.replace(/\//g, '_')}.json`
- Two types: `"type": "listening-test"` and `"type": "reading-test"`
- Full Test loads both listening + reading JSON files

## Media Hosting (Audio & Images)
- All media files are hosted in a separate public repo: `nvlongforwork/learningwithlong-media`
- Base URL: `https://raw.githubusercontent.com/nvlongforwork/learningwithlong-media/main/`
- Audio path: `{base}/audio/compact-a2-key/unit{N}/`, `{base}/audio/collins-movers/test{N}/`
- Image path: `{base}/images/compact-a2-key/unit{N}/`, `{base}/images/collins-movers/test{N}/`
- Word bank images in `words/` subfolder
- Prefer .webp format for smaller file size
- Crop images cleanly — never cut off content, text, or visual elements
- New media uploads go to the `learningwithlong-media` repo, NOT the main app repo
- JSON data files must use full `raw.githubusercontent.com` URLs for all audio/image references

## Compact Series (A2 Key, B1 Preliminary, etc.) — Workbook Format
- Listening is part of Workbook (single JSON file), NOT a separate skill
- No intermediate skill selection — clicking a Unit goes directly to exercises
- Tab labels show exercise numbers: "Ex 1 - Grammar - have got"
- JSON type: `"reading-test"` (workbook uses reading test flow for all parts including listening)
- Listening parts use `"type": "multiple-choice-abc"` with `"audio"` field inside the workbook JSON
- Audio path: use full `raw.githubusercontent.com` URL (see Media Hosting section)

## Side-by-side Layout Rules (apply to ALL exercises with images)
- Images on LEFT, exercises on RIGHT
- Use `resp-row`/`resp-col` classes
- Image column: 35-40% width, `sticky top-4`
- Exercise column: 60-65% width
- Writing exercises: show live word count while typing
- Apply to: sentence-transform, fill-blank-reading, word-box-fill, picture-story-write

## Grading Rules
- Exercises without answers (free-writing, picture-story-write) should NOT be graded right/wrong
- Only exercises with definite answers get scored

## Writing Exercises
- Show live word count during writing
- After submission: show student's writing, word count check, self-check checklist (band descriptors), sample answer
- Checklist uses bands 1/3/5 for Content, Organisation, Language
- Score out of 15 (3 criteria × band 5 max)

## Listening Dictation (A2 Key → folder id `gap-filling`, shown as "Listening Dictation"; formerly "Gap Filling")
- Keep the id `gap-filling` (data files, audio paths, assignment links); only the display name changed. Sheet tab: KET-LISTENING DICTATION
- Data: `data/a2-key_gap-filling_test-{N}.json`, `"type": "reading-test"`, `"skillLabel": "Listening"`
- One tab per question; a run of questions (6–10, 11–15, 21–25) is one tab. Tab titles `Q1`, `Q6‑10` (non-breaking hyphen)
- Part type `listening-gap`: `heading`, `audio`, `lines[{speaker, text with {{n}} gaps, cont?}]`, `items[{num, answer, altAnswers, tag A/T/S}]`
- No Trap check section (the teacher asked to leave it out of every test)
- Gap numbers follow the teacher's handout (continuous within each Cambridge Part)
- Audio: Kokoro TTS (sherpa-onnx, kokoro-multi-lang-v1_0), British voices: narrator bf_emma(21), girl bf_isabella(22), woman bf_lily(23), teen girl bf_alice(20), boy bm_fable(25), man bm_george(26)/bm_lewis(27), presenter bm_daniel(24); speed 0.92; narrator reads the question first
- Words missing from the Kokoro lexicon are skipped silently — always add them to an extra lexicon and verify with Whisper before uploading
- Audio is generated one sentence at a time; a breathy tail after the last word (heard as an extra "s": "wall" → "walls", "nine" → "9s") is cut automatically, and the comma right after a number or answer word is dropped in the spoken text when it still causes it
- Spell names with spaced dashes in the spoken text ("P - I - L - S - E - Y"; letter A as "ay"); write numbers, times, prices and phone numbers as words
- Check every file with Whisper small.en and listen for each answer before uploading
- Tests: KFS - Test 1-4 (ids test-1..4, audio test{N}/), KFS2/KFS3 - Test 1-4 (ids kfs2-test-N / kfs3-test-N, audio kfs2-test{N}/ ...), Key 1/Key 2 - Test 1-4 (ids key1-test-N / key2-test-N, audio key1-test{N}/ ...); title = test name, shown on result card and Sheet
- Very short sentences ("Me too.") are joined to a neighbour before synthesis; quotes are removed from the spoken text (quoted words were skipped)
- When a word stays unclear after rewording, try another voice for that tab (Fable read "cheese"/"Me too" badly; Lily read "too hot" badly) — check with Whisper
- Audio path: `{media}/audio/a2-key-gap-filling/<test folder>/q{n}.mp3`
- Speed buttons 0.75×–1.25× (saved in localStorage `gap_speed`); audio can be replayed
- "Kiểm tra câu này" button under each tab (`gapCheckPart()`, state `gapChecked[partIdx]`, reset in `openReadingTest`): only when every gap of the tab is filled, after a confirm; checking LOCKS the tab (inputs read-only, lock icon on the tab) and marks each gap green ✓ / red ✗ without showing answers (answers still only in review ≥80%). Score = the locked answers
- Prices: students have no "£" key — put "£" as the item `prefix` (shown before the gap) and store only the amount as the answer, e.g. `{"prefix": "£", "answer": "6.50", "altAnswers": ["six pounds fifty", ...]}`. Same rule for every fill-in exercise: "£" goes in the label/prefix, never in the answer

## Vocabulary for Reading (A2 Key → folder `vocab-reading`)
- Code: `vocab-reading.js` (own full-screen view, opened after the student code via `askStudentCode(..., 'vocabseq')`)
- Data: `data/a2-key_vocab-reading_<test>.json`, `"type": "vocab-sequence"`, `passMark` 90, `reviewMark` 80, `exercises[]`
- Done in order and submitted ONCE: exercises 1-4 have only "Bài tiếp", grey with "còn N câu" until every question of the exercise is answered (a click on the grey button jumps to the first blank), the last exercise has "Nộp bài" (jumps to the first blank anywhere)
- Pass = total score >= 90% (You Passed / Try Again); answers + explanations only at >= 80% (or teacher). Best result in localStorage `vs_progress_<studentCode>_<title>`
- Teacher code: every step chip open, Next works with blanks, can submit with blanks
- Results (students only) go to Sheet 3 "KET-VOCAB FOR READING" of the online-exercises Apps Script (category `VOCAB_READING`, same URL as MOET / Listening Dictation): score, %, PASSED/TRY AGAIN, wrong matches in Bài 1, spam locks, one column per exercise (Bài 1 (Match) … Bài 5 (Little words))
- Anti-spam: an answer < 2 s after the previous one is refused and locks answering for 5 s
- Tab switch / leaving the app: same warnings as the other tests via app.js `handleViolation` (`window.vsAttemptActive` while an attempt runs, `window.vsAutoSubmit` on the 3rd violation, counts reset per attempt with `window.resetViolationCounts`). Full screen + anti-copy start on "Bắt đầu" / "Làm lại" (`enterFullscreen()` like the other tests; leaving full screen = a violation) and end when the attempt is submitted or left (`leaveFullscreen()`, no violation). Teacher code: no warnings. Sheet 3 gets the cheat columns (tab switches, copy, paste, … TỰ ĐỘNG NỘP, ĐÁNH GIÁ GIAN LẬN) — needs the online-exercises Apps Script redeployed
- One submission per attempt: `finish()` sets `state.finished`; answers are locked afterwards and the result popup cannot be closed with Esc (before, Esc + "Nộp bài" again sent another row, so students could change answers and resubmit until they passed)
- Types: `vs-match` (groups of at most 10 pairs, split evenly; right pair disappears, wrong flashes red; every 3 wrong attempts = 1 wrong question), `vs-samediff`, `vs-mc` (shared text via `textId`), `vs-fill` (`{{n}}` gaps, `altAnswers`)
- Tests: KFS - Test 1-4 (ids kfs-test-1..4), KFS2/KFS3 - Test 1-4 (ids kfs2-test-N / kfs3-test-N), Key 1/Key 2 - Test 1-4 (ids key1-test-N / key2-test-N), Succeed - Test 1-8 (ids succeed-test-N, from "Succeed in A2"), Simply - Test 1-5 (ids simply-test-N, from "A2 Simply"). Source: teacher docx (Step 1 = 3 parts × 10 pairs with Key/Test/Why; Steps 2-5) + student docx for the **bold** key words in Step 1 (rendered bold). "Now write about you" and the 5-minute quiz are left out

## Vocabulary for Listening (A2 Key → folder `vocab-listening`)
- Same frame as Vocabulary for Reading (`vocab-reading.js`, `"type": "vocab-sequence"`); the data file sets `moduleName` "Vocabulary for Listening", `category` `VOCAB_LISTENING` and `partCols`
- Data: `data/a2-key_vocab-listening_<id>.json`, subfolders "A2 Succeed Test 1-8" (ids succeed-test-N, from "Succeed in A2 - TEST N - Listening") "A2 Simply Test 1-5" (ids simply-test-N, from "A2 Simply - Test N - Listening") , "KFS 1 - Test 1-4" (ids kfs1-test-N, from "Key For Schools 1 - Listening - Test N") , "KFS 2 - Test 1-4" (ids kfs2-test-N, from "Key For Schools 2 - Listening - Test N") , "KFS 3 - Test 1-4" (ids kfs3-test-N, from "A2 Key for Schools 3 - Listening - Test N"), "Key 1 - Test 1-4" and "Key 2 - Test 1-4" (ids key1-test-N / key2-test-N); teacher + student docx. Builder: scratchpad `vlisten/tools/build_listen.py N teacher.txt student.md out.json "Title"` (pandoc -t plain / -t markdown)
- 6 exercises (114 questions): Bài 1 match (5 parts × 10, bold words from the student file), Bài 2 real answer (A/B/C after a conversation), Bài 3 what do you hear next (A/B), Bài 4 numbers/times/places (`vs-fill`, sentence shown as text — no audio; TIMES (teacher rule): dot or colon, leading zero, 24-hour for p.m. (1.30 / 1:30 / 01.30 / 13.30 / 13:30) and with the am/pm ending in any form (1.30 pm, 1:30pm, 1.30 p.m.); when the form has no a.m./p.m., 7–11 count as am and 12 as pm, and HH.00 also accepts "11 o'clock", prices 4,50 / 15.00, "morning(s)" both forms, 21(st) / 20th with or without the ending; `"digits": true` items (phone numbers, 2,300) compare digits only), Bài 5 little words (`vs-fill`), Bài 6 = Step 6 "Match the phrases with their Vietnamese meanings" (24 phrases, 4 groups of 6 as in the worksheet: Parts 1 and 2 (1–6 / 7–12), Parts 3, 4 and 5 (1–6 / 7–12); answer key from the teacher file; the "Say it" sentence is the explanation). Bài 4 also accepts 12 / 12.00 / 12:00 / 12 o'clock (+ midnight/midday), 1.5 / 1,5, Wednesdays / Wednesday
- Left out: "Now talk about you", "For the listening lesson: clues and traps", phrase dictation
- Results go to Sheet 4 "KET-VOCAB FOR LISTENING" of the online-exercises Apps Script (same columns as Vocabulary for Reading: Bài 1 … Bài 6, wrong matches of Bài 1 + Bài 6, spam locks, cheat columns). Sheets 4 and 5 are found by tab NAME and kept in order (4 = KET-VOCAB FOR LISTENING, 5 = VOCABULARY), so the old VOCABULARY rows just move to tab 5

## Vocabulary module (I Dictionary, `i-dictionary.js`) — KET look
- Same chrome as the KET test screens: sticky white top bar `ketBar()` (✕ / ←, "Topic · Activity", student name | class, timer chip, ✓/✗ chip), content in white cards (`.dict-quiz-layout`, `.tf-layout`, `#match-area`), quiz options with A–D letter badges
- Topic / activity lists: `ketBar` + white `.ket-panel` with title + "Chọn chủ đề / Chọn dạng bài", tiles `.ket-tile` in the material colour
- Laptop keeps the large projector sizes + zoom control; phones (≤768px) get compact sizes, zoom control hidden
- Results (Vocabulary Apps Script, sheet "Vocabulary"): `answered` and `status` are sent with every row; an auto-submit after 3 violations is sent with status "TỰ NỘP (vi phạm 3 lần)" and the note in "Dạng bài tập" (the old script counted unanswered questions as wrong). Timer is wall-clock (Date.now). Matching: no picture starts next to its own word, and "Nộp bài" needs at least one pairing
- Type the Answer + Anagram: 1st wrong try → "Sai! Thử lại (còn 1 lần)"; 2nd wrong try → `retypeDrill()` shows the right word and the student must type it correctly 3 times (no paste) before the next question. Any wrong try makes the question count as wrong
- British / American spelling (2027-01-01): `UK_US_SPELLING` + `window.ukUsCanon()` in app.js (~147 pairs BR→US: colour/color, favourite, centre, theatre, metre/litre/kilometre…, programme, realise/organise…, travelled, jewellery, grey, tyre, pyjamas, yoghurt, cheque, aeroplane, mum/mom, maths/math …). `normAns` (i-dictionary.js: Type the Answer, Anagram typing, retype drill, Irregular Verbs) and `norm` (vocab-reading.js fill answers) pass both sides through it, so either spelling is right. Different words (lift/elevator, flat/apartment, lorry/truck) are NOT treated as equal
- Speaker / pronunciation audio (2027-01-02): `speak()` plays a recorded mp3 first — `{media}/audio/vocabulary/<vocabAudioKey(text)>.mp3` (FNV-1a 32-bit of the exact text, UTF-16 units, 8 hex), one file for every `w` of TOPICS and every Irregular Verbs spoken text (2,248 files, 17 MB, Kokoro bm_lewis, British). Many computers have no English voice, so speechSynthesis stayed silent without an error; the browser voice is now only the fallback when an mp3 is missing / cannot play (e.g. a word added later — generate its mp3!), and a warning shows if that fallback does not start within 2.5 s. Generator: scratchpad `vtts/gen2.py` (says "Now. <word>." and cuts the lead-in — Kokoro mangles the first sound of an utterance: face→vase; each clip checked by Whisper after "The next word is", first confirmed lead-in kept; `clean.py` = spoken form: "(…)" removed, "/" → ",", café → cafe; extra lexicon `extra.txt`); 2,193 confirmed by Whisper, the rest homophones/repeats (bee, write, sent, sent…) or accent
- Pronunciation (Type the Answer, Anagram, Irregular Verbs): each new word is read aloud when it appears (`autoSpeakNew`, 450 ms delay, skipped if the question changed); read again on a right answer (verbs: V2 + V3) and on every right entry in the 3-times drill
- Result popup (`resultPopup`, class `dr-popup`): landscape 4:3 card — header "Kết quả", LEFT score ring (%, correct/total), stars, You Passed / Try Again, auto-submit note; RIGHT student, level, topic, activity, Đúng, Sai, Chưa làm (when > 0), time. Popup width min(960px, 94vw, (92vh − 90px)·4/3) so card + buttons fit the screen; sizes scale with screen height (clamp/vh); phones (≤768px) stack vertically
- "Làm lại" on the result popup calls `enterFullscreen()` before restarting (full screen + keyboard lock again, leaving full screen counts as a violation again)
- One result per attempt: `startTimer()` bumps `dictRun`; each scored game shadows `resultPopup` so only its own attempt can report, once. The result popup closes only via its buttons; "Quay lại" replaces the screen with "Bài đã nộp" (a link opened in a new tab has no history to go back to — before this, students closed the auto-submit popup and finished the old screen with anti-cheat off and the timer frozen)
- Results also go to Sheet 5 "VOCABULARY" (was Sheet 4 until 2026-12-29) of the online-exercises Apps Script (category `VOCABULARY`, same URL as MOET / Listening Dictation / Vocabulary for Reading): level, topic, activity, correct/total, wrong, not done, %, PASSED ≥90% / TRY AGAIN, status (HOÀN THÀNH / TỰ NỘP), time, cheat columns. Violation counts reset at every `startTimer()`. The old separate Vocabulary sheet (`VOCAB_SHEET_URL`) is switched off (`SEND_TO_OLD_VOCAB_SHEET = false`)
- Irregular Verbs (KET topic `a2key-irregular-verbs`, 88 verbs from the teacher's "KET - Irregular verbs" docx incl. freeze/sew/upset): `verbs: true`, `activities: ['anagram', 'type-answer']` (other activities are hidden and refused). No picture: card with V1 + Vietnamese meaning + speaker that reads V2 and V3 (`say` overrides the spoken text, e.g. read → "red"). `renderVerbForms()`: two boxes side by side (Past tense V2 / Past participle V3); Type mode shows first letter + gaps, Anagram mode shows letter tiles of the first form (typing also works). Every listed form counts (was/were, dreamt/dreamed). 1st wrong try → try again (right box kept), 2nd → `verbDrill()` shows both forms and the student writes them 3 times; any wrong try = wrong

## KET Authentic Tests (A2 Key → folder `authentic-tests`, `ket-authentic-tests.js`)
- 55 tests, Reading Parts 1–5 + Writing 6–7 + Speaking 1–2 (reading flow) and Listening Parts 1–5. Data `data/a2-key_authentic-tests_test-N_{reading,listening}.json`, manifest lists the tests
- Listening audio: Tests 1–13 128 kbps (older upload), Tests 14–55 added 2027-01-01 from the teacher's Drive zips, re-encoded 64 kbps mono → `{media}/audio/ket-authentic-tests/test-N/partK.mp3`
- Audio scripts (`part.script` = [{speaker, text}], whole Part speaker by speaker, shown in full review by `renderScriptLines`) for the 33 tests that have a teacher script docx: Test 9/23/31/44 = KFS3 T1–4, 25–30/32/33 = Succeed T1–8, 34–38 = Simply T1–5, 39–42 = KFS1 T1–4, 43/45/46/47 = KFS2 T1–4, 48–51 = Key1 T1–4, 52–55 = Key2 T1–4, 1–6 = Trainer 1 T1–6, 7/8/10–13 = Trainer 2 T1–6, 14–18 = DTP 1 T1–5, 19–22/24 = DTP 2 T6–10 (mapping checked by matching the questions) — all 55 tests have scripts since 2027-01-01. Tests 1–6 were redone from the teacher's PDF "script_test_1-6" (scanned book pages, OCR with tesseract column by column, scratchpad `auth/tools/parse_pdf.py` + `pdf_to_script.py`): Tests 1–2 = Exam Practice only (Training and Speaking left out), Tests 3–6 = whole Parts 1–5. The 20 tests from KFS1–3 / Key1–2 (9, 23, 31, 44 = KFS3; 39–42 = KFS1 = dictation ids test-1..4; 43, 45–47 = KFS2; 48–51 = Key1; 52–55 = Key2) were rebuilt from the clean Listening Dictation data `a2-key_gap-filling_<id>.json` (dialogue lines with the gaps filled; Parts 1/4 narrator = the test's own questions; Parts 2/3/5 keep the spoken "You will hear …" intro of the old script). All 55 tests (2027-01-01): question stems of Parts 1 and 4 that had stuck to the previous speaker's line were split into Narrator lines using the test's own questions, numbered/short speaker tags split (Man 1/Man 2, Boy 2, B:/G:/F;), stray question numbers moved onto the narrator line (scratchpad `auth/tools/split_questions.py`). DTP tests (14–22, 24): F1/F2 (M1/M2) speaker tags of Part 5 split, "Questions 1–5" prefixes removed, question numbers "2:" → "2.". Succeed / Simply tests 25–30, 32–38 were redone 2027-01-01 from the teacher's book PDFs "AUDIO_SCRIPT.pdf" (Succeed T1–8, complete) and "script_simply.pdf" (Simply T1–5; its T5 stops in Part 3, so Test 38 keeps the older Parts 3–5; pages 8–11 of that PDF are Succeed pages, 12–13 Simply T8): OCR with OMP_THREAD_LIMIT=1 (parallel tesseract without it thrashes), scratchpad `auth/tools/book_pdf.py`; this also restored T28 (Succeed T4) and the questions T29 Q18, T36 Q5, T38 Q3. Older notes: reviewed OCR fixes (scratchpad `auth/tools/fix_ocr2.py`: glued words, lost first letters, "!"/dropped "I", inline tags, stray letters, "Pause 5 seconds"); lost Succeed tags (N:, A:, vl:) assigned by F/M turn-taking; unreadable scan runs replaced by "…". Questions missing in the source: T29 Q18, T36 Q5, T38 Q3 Parser: scratchpad `auth/tools/parse_scripts.py` (splits Parts by the narrator's "Now look at Part Two" — the printed "Part 3" headings in the docx are often in the wrong place; removes Pause/[repeat]/page notes; scan noise from the source stays)
- Grade (teacher's Excel "A2_Key_Reading_Listening_Quy_doi.xlsx"): `ketScaleScore(skill, raw)` = the Excel formulas (Reading /30, Listening /25; below 7 / 6 = "Dưới 82"); `ketGradeOf`: A ≥140 (B1), B 133–139, C 120–132 (A2), Level A1 100–119, else "Chưa đạt A1". A selection with fewer Parts is scaled to the full paper first. Full Test = average of the two skill scales. `getKetCefrResult` (KET Full Test badges) uses the same formulas now
- `ket-authentic-tests.js startSelected()` sets `window.ketAuthenticPending`; openListeningTest / openReadingTest / openFullTest copy it to `authenticGrading` (cleared on every route change)
- Result popup: big grade banner (`buildKetGradeBanner`) under the student name; review rule instead of 80%: Grade A/B → "Xem lại bài làm & đáp án" (answers + audio script), Grade C → "Xem lại bài làm" (the test reopens read-only with the student's own answers, no right answers, no script: canReview stays false, submitted = true), lower → locked ("Cần đạt Grade C trở lên"). Teacher code: everything

- Answer review with Script + Hint (2027-01-01, `renderAuthListeningReview` / `renderAuthReadingReview` in app.js, used only in the FULL review — Grade B+ or teacher — of parts whose items carry the data; Grade C review and other materials keep the old renderers). Listening: one row per question, student's answer LEFT, that question's part of the script RIGHT, hidden until "Script"; "Hint" highlights `item.evidence` (and opens the script). Reading Parts 1–3: "Hint" highlights `item.evidence` in the notice / person text (`evidenceIn` = letter) / passage; Parts 4–5: passage with the answers filled in + `item.hint` (short Vietnamese explanation: quote = meaning, rule, why the other options are wrong)
- Data for all 55 tests × 55 questions (3,025), checked one by one: listening `item.script` (Parts 1/4 cut at the narrator's question number, Parts 2/3/5 cut between the evidence of consecutive questions) + `item.evidence` (sentences); annotations in scratchpad `auth/ev/L<t>.txt` / `R<t>.txt`, builders `auth/tools/ev_build.py` (listening, also uses the books' "(n)" marks and spoken Part 2 answers) and `ev_rbuild.py` (reading); dumps `ev_dump.py` / `ev_rdump.py`. Changing a script line shifts the sentence numbers: rebuild from the annotation files after any script edit

## Online results Apps Script v6 (`google-sheets-online-exercises.gs`, URL = `ONLINE_RESULTS_URL` = `GAP_FILLING_WEB_APP_URL`, 2027-01-01; deployment …wwLDjQ (v6.1) since 2027-01-01, also in moet-module.js)
- Tabs by NAME, kept in order: 1 READING, 2 LISTENING, 3 WRITING, 4 SPEAKING, 5 KET-VOCAB FOR READING, 6 KET-VOCAB FOR LISTENING, 7 KET-LISTENING DICTATION (old "GAP FILLING" name renamed), 8 MOET, 9 VOCABULARY (module Vocabulary — not in the teacher's list, kept). The old Sheet 1 (gid 0, MOET + reading/listening rows before v6) is not touched, only moved after the 9 tabs. Opening /exec creates and orders the tabs
- App: every Reading / Listening / Full Test / Quiz result (Movers, Flyers, KET, Compact, Authentic…) goes to this script (the old `RESULTS_WEB_APP_URL` script is no longer used) with examName + skill, NO category — v5 still accepts it (Sheet 1) and v6 routes it: Reading/Quiz → READING, Listening → LISTENING, Full Test → one row in each. Columns: exam, test, kind, student, class, code, score, %, CAMBRIDGE SCALE + GRADE (Authentic Tests), time, date, note, cheat columns, one column per Part
- Part columns (v6.1): READING / LISTENING rows get one column per Part; the app shortens titles ("Test 48 · Listening Part 1" → "Part 1", `partsForSheet`) so every test fills the same Part columns
- Writing / Speaking (`sendWritingToSheet` / `sendSpeakingToSheet`, category WRITING / SPEAKING): ONE row per submission (v6.1); each writing is a column "BÀI VIẾT 1", "BÀI VIẾT 2"… (cell: Part · words / min – ĐỦ/CHƯA ĐỦ + the text), each speaking question a column "CÂU 1", "CÂU 2"… (cell: [Part] question → answer); missing columns are added at the end. A tab with only a header row is re-headed to the current defaults — also sent from the Full Test view now; speaking Parts (free-writing titled "Speaking") no longer land in Writing. The old separate Writing/Speaking scripts are no longer used
- Mock test of the script: scratchpad `gs/mock.js`
