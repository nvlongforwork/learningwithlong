// =====================================================================
// LEARNING WITH LONG – KẾT QUẢ BÀI TẬP ONLINE
//   Sheet 1 (tab thứ nhất, gid=0): kết quả MOET
//                                  (+ MOVERS/FLYERS/KET như code cũ, nếu có gửi tới đây)
//   Sheet 2 (tab thứ hai)          : kết quả KET – Listening Dictation
//   Sheet 3 (tab thứ ba)           : kết quả KET – Vocabulary for Reading
//   Sheet 4 (tab thứ tư)           : kết quả KET – Vocabulary for Listening
//   Sheet 5 (tab thứ năm)          : kết quả module VOCABULARY (Quiz, Matching, Anagram,
//                                    Type the Answer, True/False – mọi cấp độ)
//   Sheet 4 và 5 được tìm theo TÊN tab ("KET-VOCAB FOR LISTENING", "VOCABULARY") và tự xếp
//   đúng thứ tự 4 → 5; tab nào chưa có sẽ tự được tạo. Dữ liệu cũ không bị di chuyển.
//
// Cách dùng: dán TOÀN BỘ file này thay cho code cũ trong Apps Script,
// bấm Lưu, rồi Triển khai → Quản lý các bản triển khai → (bút chì) Chỉnh sửa
// → Phiên bản: "Phiên bản mới" → Triển khai.
// Làm như vậy thì đường link /exec GIỮ NGUYÊN, không phải sửa app.
// =====================================================================

// ID file Google Sheets (đoạn giữa /d/ và /edit trong đường link của Sheets).
// Đây là file mà code cũ đang ghi vào. Để trống '' nếu muốn dùng file chứa script.
const SPREADSHEET_ID = '1w4Wn6B9SPEVziTepnkNaXFkc9QQ25rAnmKy2l31k1jc';

const TIME_ZONE = 'Asia/Ho_Chi_Minh';
const SCRIPT_VERSION = 'online-exercises-v5-listening-sheet4-vocabulary-sheet5-2026-12-29';

// Tiêu đề mặc định – chỉ được ghi khi tab còn trống.
// Nếu tab đã có tiêu đề, script đọc tiêu đề có sẵn và điền đúng cột theo tên,
// nên các dòng cũ không bị lệch.
const MOET_HEADERS = [
  'STT', 'TÊN BÀI THI', 'TÊN HỌC SINH', 'LỚP', 'SỐ CÂU ĐÚNG/ TỔNG SỐ CÂU',
  'ĐIỂM (THANG 10)', 'THỜI GIAN LÀM BÀI', 'NGÀY GIỜ LÀM BÀI', 'GHI CHÚ'
];
const GAP_HEADERS = [
  'STT', 'TÊN BÀI', 'TÊN HỌC SINH', 'LỚP', 'MÃ HỌC SINH', 'SỐ CÂU ĐÚNG/ TỔNG SỐ CÂU',
  'TỈ LỆ ĐÚNG', 'THỜI GIAN LÀM BÀI', 'NGÀY GIỜ LÀM BÀI', 'GHI CHÚ'
];
// Điểm từng phần: mỗi phần một cột, tên cột = tên phần (vd. "I. Choose the best answer", "Q6-10").
// Cột của phần nào chưa có sẽ tự được thêm vào cuối bảng. Ô ghi số câu đúng/tổng số câu, vd. 7/10.
const GAP_SHEET_NAME = 'KET-LISTENING DICTATION';
const VOCAB_HEADERS = [
  'STT', 'TÊN BÀI', 'TÊN HỌC SINH', 'LỚP', 'MÃ HỌC SINH', 'SỐ CÂU ĐÚNG/ TỔNG SỐ CÂU',
  'TỈ LỆ ĐÚNG', 'KẾT QUẢ', 'SỐ LẦN NỐI SAI (BÀI 1)', 'SỐ LẦN BỊ KHOÁ VÌ CHỌN BỪA',
  'THỜI GIAN LÀM BÀI', 'NGÀY GIỜ LÀM BÀI'
];
const VOCAB_SHEET_NAME = 'KET-VOCAB FOR READING';
const GAMES_HEADERS = [
  'STT', 'TÊN HỌC SINH', 'LỚP', 'MÃ HỌC SINH', 'CẤP ĐỘ', 'CHỦ ĐỀ', 'DẠNG BÀI',
  'SỐ CÂU ĐÚNG/ TỔNG SỐ CÂU', 'SỐ CÂU SAI', 'SỐ CÂU CHƯA LÀM', 'TỈ LỆ ĐÚNG', 'KẾT QUẢ',
  'TRẠNG THÁI', 'THỜI GIAN LÀM BÀI', 'NGÀY GIỜ LÀM BÀI'
];
const GAMES_SHEET_NAME = 'VOCABULARY';
const LISTEN_HEADERS = [
  'STT', 'TÊN BÀI', 'TÊN HỌC SINH', 'LỚP', 'MÃ HỌC SINH', 'SỐ CÂU ĐÚNG/ TỔNG SỐ CÂU',
  'TỈ LỆ ĐÚNG', 'KẾT QUẢ', 'SỐ LẦN NỐI SAI (BÀI 1 + BÀI 6)', 'SỐ LẦN BỊ KHOÁ VÌ CHỌN BỪA',
  'THỜI GIAN LÀM BÀI', 'NGÀY GIỜ LÀM BÀI'
];
const LISTEN_SHEET_NAME = 'KET-VOCAB FOR LISTENING';

// Cột gian lận (thêm vào cả 2 tab; tab cũ chưa có thì tự thêm vào cuối).
// App đếm cả những thao tác đã bị chặn (copy, dán, chuột phải, chụp màn hình, mở công cụ dev).
const CHEAT_HEADERS = [
  'SỐ LẦN CHUYỂN TAB/ THOÁT APP', 'SỐ LẦN COPY', 'SỐ LẦN DÁN', 'SỐ LẦN CHUỘT PHẢI',
  'SỐ LẦN CHỤP MÀN HÌNH', 'SỐ LẦN MỞ CÔNG CỤ DEV', 'TỰ ĐỘNG NỘP', 'ĐÁNH GIÁ GIAN LẬN'
];

// ---------------------------------------------------------------------

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}

function spreadsheet_() {
  const ss = SPREADSHEET_ID ? SpreadsheetApp.openById(SPREADSHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Không mở được file Sheets. Hãy điền SPREADSHEET_ID ở đầu file.');
  return ss;
}

// Sheet 1 = tab gid=0 (tab code cũ vẫn ghi), Sheet 2 = tab kế tiếp (tự tạo nếu chưa có).
function moetSheet_() {
  const ss = spreadsheet_();
  return ss.getSheetById(0) || ss.getSheets()[0];
}
function gapSheet_() {
  const ss = spreadsheet_();
  const first = moetSheet_();
  const other = ss.getSheets().filter(sh => sh.getSheetId() !== first.getSheetId());
  if (other.length) {
    // "Gap Filling" is now called "Listening Dictation": rename an old tab name once.
    const sh = other[0], nm = sh.getName();
    if (/gap\s*-?\s*filling/i.test(nm)) sh.setName(nm.replace(/gap\s*-?\s*filling/i, 'LISTENING DICTATION'));
    return sh;
  }
  return ss.insertSheet(GAP_SHEET_NAME, 1);
}
// Sheet 3 = the tab after Sheet 2 (created if missing).
function vocabSheet_() {
  const ss = spreadsheet_();
  const first = moetSheet_(), second = gapSheet_();
  const other = ss.getSheets().filter(sh => sh.getSheetId() !== first.getSheetId() && sh.getSheetId() !== second.getSheetId());
  if (other.length) return other[0];
  return ss.insertSheet(VOCAB_SHEET_NAME, 2);
}

// Sheet 4 = Vocabulary for Listening, Sheet 5 = VOCABULARY (module Vocabulary).
// Found by tab name (or by their header row if a tab was renamed), then kept in that order.
function findTab_(name, headerMark) {
  const ss = spreadsheet_();
  const sheets = ss.getSheets();
  const byName = sheets.find(sh => normHeader_(sh.getName()) === normHeader_(name));
  if (byName) return byName;
  return sheets.slice(3).find(sh => {
    const width = Math.max(sh.getLastColumn(), 1);
    const row = sh.getRange(1, 1, 1, width).getValues()[0].map(normHeader_);
    return headerMark.every(h => row.indexOf(h) >= 0);
  }) || null;
}
function placeTab_(sheet, position) {   // position: 1-based tab number
  const ss = spreadsheet_();
  const idx = ss.getSheets().map(sh => sh.getSheetId()).indexOf(sheet.getSheetId());
  if (idx !== position - 1 && ss.getSheets().length >= position) {
    ss.setActiveSheet(sheet);
    ss.moveActiveSheet(position);
  }
  return sheet;
}
function listenSheet_() {
  vocabSheet_();   // make sure Sheets 1-3 exist first
  let sh = findTab_(LISTEN_SHEET_NAME, ['SỐ LẦN NỐI SAI (BÀI 1 + BÀI 6)']);
  if (!sh) sh = spreadsheet_().insertSheet(LISTEN_SHEET_NAME, 3);
  return placeTab_(sh, 4);
}
function gamesSheet_() {
  const listen = listenSheet_();
  let sh = findTab_(GAMES_SHEET_NAME, ['CẤP ĐỘ', 'CHỦ ĐỀ', 'DẠNG BÀI']);
  if (!sh || sh.getSheetId() === listen.getSheetId()) sh = spreadsheet_().insertSheet(GAMES_SHEET_NAME, 4);
  return placeTab_(sh, 5);
}

// Mở link /exec trên trình duyệt để kiểm tra (không ghi dữ liệu).
function doGet() {
  try {
    const m = moetSheet_(), g = gapSheet_(), v = vocabSheet_(), l = listenSheet_(), w = gamesSheet_();
    return json_({ ok: true, version: SCRIPT_VERSION, sheet1: m.getName(), sheet2: g.getName(), sheet3: v.getName(), sheet4: l.getName(), sheet5: w.getName() });
  } catch (error) {
    return json_({ ok: false, version: SCRIPT_VERSION, error: String(error.message || error) });
  }
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const category = String(data.category || '').trim().toUpperCase();
    const examName = String(data.examName || '').trim().toUpperCase();
    let stt;
    if (category === 'GAP_FILLING') stt = addGapFilling_(data);
    else if (category === 'VOCAB_READING') stt = addVocabReading_(data);
    else if (category === 'VOCABULARY') stt = addVocabGame_(data);
    else if (category === 'VOCAB_LISTENING') stt = addVocabReading_(data, listenSheet_(), LISTEN_HEADERS, 'VOCABULARY FOR LISTENING');
    else if (examName === 'MOET') stt = addMoet_(data);
    else if (['MOVERS', 'FLYERS', 'KET'].includes(examName)) stt = addLegacyResult_(data);
    else throw new Error('Không rõ loại bài: ' + (category || examName || '(trống)'));
    if (stt === null) return json_({ ok: true, ignored: true });
    return json_({ ok: true, stt: stt });
  } catch (error) {
    console.error(error);
    return json_({ ok: false, error: String(error.message || error) });
  }
}

// --------------------------- tiện ích chung ---------------------------

function scoreText_(correct, total) {
  const c = Number(correct), t = Number(total);
  if (!Number.isInteger(c) || !Number.isInteger(t) || t <= 0 || c < 0 || c > t) {
    throw new Error('Điểm số không hợp lệ.');
  }
  return c + '/' + t;
}

function durationText_(seconds) {
  const s = Number(seconds);
  if (!Number.isFinite(s) || s < 0) throw new Error('Thời gian làm bài không hợp lệ.');
  return Math.floor(s / 60) + ' phút ' + String(Math.floor(s % 60)).padStart(2, '0') + ' giây';
}

function now_() {
  return Utilities.formatDate(new Date(), TIME_ZONE, 'dd/MM/yyyy HH:mm:ss');
}

function noteText_(data) {
  const v = Number(data.violationCount || 0);
  if (!Number.isInteger(v) || v < 3) return '';
  return 'VI PHẠM ' + v + '/3' + (data.autoSubmitted ? ' (TỰ NỘP)' : '');
}

function normHeader_(h) {
  return String(h || '').toUpperCase().replace(/\s+/g, ' ').trim();
}

// Ghi tiêu đề mặc định nếu tab trống; trả về danh sách tiêu đề đang dùng.
function headersOf_(sheet, defaults) {
  const width = Math.max(sheet.getLastColumn(), 1);
  let headers = sheet.getRange(1, 1, 1, width).getValues()[0].map(normHeader_);
  if (headers.every(h => h === '')) {
    if (sheet.getMaxColumns() < defaults.length) {
      sheet.insertColumnsAfter(sheet.getMaxColumns(), defaults.length - sheet.getMaxColumns());
    }
    sheet.getRange(1, 1, 1, defaults.length).setValues([defaults]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    headers = defaults.map(normHeader_);
  }
  while (headers.length && headers[headers.length - 1] === '') headers.pop();
  return headers;
}

// Chọn giá trị cho một cột dựa vào tên tiêu đề (dùng được cả với tiêu đề cũ của bạn).
function pick_(header, f) {
  const h = header;
  const c = f.cheat;
  // Sheet 4 (module Vocabulary) – checked first: "DẠNG BÀI", "SỐ CÂU SAI" would match the general rules below
  if (h === 'CẤP ĐỘ') return f.level || '';
  if (h === 'CHỦ ĐỀ') return f.topic || '';
  if (h === 'DẠNG BÀI' || h === 'DẠNG BÀI TẬP') return f.activity || '';
  if (h === 'SỐ CÂU SAI') return f.wrong != null ? f.wrong : '';
  if (h === 'SỐ CÂU CHƯA LÀM' || h === 'CHƯA LÀM') return f.notDone != null ? f.notDone : '';
  if (h === 'TRẠNG THÁI') return f.status || '';
  if (h === 'SỐ LẦN CHUYỂN TAB/ THOÁT APP') return c ? c.tabSwitch : '';
  if (h === 'SỐ LẦN COPY') return c ? c.copy : '';
  if (h === 'SỐ LẦN DÁN') return c ? c.paste : '';
  if (h === 'SỐ LẦN CHUỘT PHẢI') return c ? c.rightClick : '';
  if (h === 'SỐ LẦN CHỤP MÀN HÌNH') return c ? c.screenshot : '';
  if (h === 'SỐ LẦN MỞ CÔNG CỤ DEV') return c ? c.devtools : '';
  if (h === 'TỰ ĐỘNG NỘP') return c ? (c.autoSubmitted ? 'CÓ' : 'KHÔNG') : '';
  if (h === 'ĐÁNH GIÁ GIAN LẬN') return c ? c.verdict : '';
  if (h === 'KẾT QUẢ') return f.verdict || '';
  if (h.indexOf('NỐI SAI') >= 0) return f.mistakes != null ? f.mistakes : '';
  if (h.indexOf('CHỌN BỪA') >= 0) return f.spamLocks != null ? f.spamLocks : '';
  if (h === 'STT' || h === 'SỐ THỨ TỰ') return f.stt;
  if (h.indexOf('MÃ') === 0) return f.code;
  if (h.indexOf('TIẾNG ANH') >= 0 || h.indexOf('ENGLISH') >= 0) return f.englishName;
  if (h.indexOf('HỌC SINH') >= 0 || h.indexOf('HỌ TÊN') >= 0 || h.indexOf('HỌ VÀ TÊN') >= 0 || h === 'TÊN') return f.name;
  if (h.indexOf('LỚP') >= 0) return f.className;
  if (h.indexOf('TỪNG') >= 0 || h.indexOf('CHI TIẾT') >= 0) return f.details;
  if (h.indexOf('TỈ LỆ') >= 0 || h.indexOf('TỶ LỆ') >= 0 || h.indexOf('%') >= 0) return f.percent;
  if (h.indexOf('LISTENING') >= 0) return f.listening || '';
  if (h.indexOf('READING') >= 0) return f.reading || '';
  if (h.indexOf('THANG 10') >= 0) return f.score10 !== undefined ? f.score10 : f.scoreText;
  if (h.indexOf('ĐÚNG') >= 0 || h.indexOf('SỐ CÂU') >= 0 || h.indexOf('ĐIỂM') >= 0) return f.scoreText;
  if (h.indexOf('THỜI GIAN') >= 0) return f.duration;
  if (h.indexOf('NGÀY') >= 0 || h.indexOf('GIỜ') >= 0) return f.submittedAt;
  if (h.indexOf('KỸ NĂNG') >= 0 || h.indexOf('KĨ NĂNG') >= 0) return f.skill;
  if (h.indexOf('BÀI') >= 0 || h.indexOf('ĐỀ') >= 0) return f.testTitle;
  if (h.indexOf('GHI CHÚ') >= 0 || h.indexOf('VI PHẠM') >= 0) return f.note;
  return '';
}

// Số liệu gian lận app gửi lên -> các con số + đánh giá.
//   VI PHẠM  : chuyển tab/thoát app từ 3 lần (bài bị tự nộp) hoặc bị tự nộp
//   NGHI VẤN : có ít nhất 1 lần chuyển tab, copy, dán, chụp màn hình hoặc mở công cụ dev
//   KHÔNG    : không ghi nhận gì
function cheat_(data) {
  let raw = data.cheat;
  const n = v => { const x = Number(v); return Number.isInteger(x) && x >= 0 ? x : 0; };
  if (!raw || typeof raw !== 'object') {
    // App cũ chỉ gửi violationCount (từ 3 lần trở lên).
    const v = n(data.violationCount);
    if (!v && !data.autoSubmitted) return null;
    raw = { tabSwitch: v, autoSubmitted: !!data.autoSubmitted };
  }
  const c = {
    tabSwitch: n(raw.tabSwitch), copy: n(raw.copy), paste: n(raw.paste), rightClick: n(raw.rightClick),
    screenshot: n(raw.screenshot), devtools: n(raw.devtools), autoSubmitted: !!raw.autoSubmitted
  };
  c.verdict = (c.autoSubmitted || c.tabSwitch >= 3) ? 'VI PHẠM'
    : (c.tabSwitch + c.copy + c.paste + c.screenshot + c.devtools > 0) ? 'NGHI VẤN' : 'KHÔNG';
  return c;
}

// Thêm các cột cố định còn thiếu (vd. cột gian lận) vào cuối hàng tiêu đề.
function ensureHeaders_(sheet, headers, wanted) {
  wanted.forEach(name => {
    const key = normHeader_(name);
    if (headers.indexOf(key) >= 0) return;
    const col = headers.length + 1;
    if (sheet.getMaxColumns() < col) sheet.insertColumnsAfter(sheet.getMaxColumns(), col - sheet.getMaxColumns());
    sheet.getRange(1, col).setValue(name).setFontWeight('bold');
    headers.push(key);
  });
  return headers;
}

// Chuẩn hoá danh sách phần app gửi lên: [{title, correct, total}] -> [{header, text}]
function partColumns_(parts) {
  if (!Array.isArray(parts)) return [];
  const out = [];
  parts.forEach(p => {
    const title = String(p && p.title || '').replace(/\s*\(Q[^)]*\)\s*$/, '').trim().slice(0, 60);
    if (!title) return;
    out.push({ header: title, key: normHeader_(title), text: scoreText_(p.correct, p.total) });
  });
  return out;
}

const PART_NOTE = 'Điểm phần (số câu đúng/tổng số câu)';

// Các cột điểm phần được đánh dấu bằng ghi chú ở ô tiêu đề.
function headersOfParts_(sheet) {
  const width = Math.max(sheet.getLastColumn(), 1);
  const names = sheet.getRange(1, 1, 1, width).getValues()[0];
  const notes = sheet.getRange(1, 1, 1, width).getNotes()[0];
  const map = {};
  names.forEach((n, i) => { if (notes[i] === PART_NOTE) map[normHeader_(n)] = true; });
  return map;
}

// Thêm cột cho các phần chưa có tiêu đề (ở cuối hàng tiêu đề).
function ensurePartHeaders_(sheet, headers, partCols) {
  partCols.forEach(pc => {
    if (headers.indexOf(pc.key) >= 0) return;
    const col = headers.length + 1;
    if (sheet.getMaxColumns() < col) sheet.insertColumnsAfter(sheet.getMaxColumns(), col - sheet.getMaxColumns());
    sheet.getRange(1, col).setValue(pc.header).setFontWeight('bold').setNote(PART_NOTE);
    headers.push(pc.key);
  });
  return headers;
}

function appendRow_(sheet, defaults, fields, parts, noCheat) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const partCols = partColumns_(parts);
    const headers = ensurePartHeaders_(sheet, ensureHeaders_(sheet, headersOf_(sheet, defaults), noCheat ? [] : CHEAT_HEADERS), partCols);
    const partByKey = {};
    partCols.forEach(pc => { partByKey[pc.key] = pc.text; });
    const lastRow = sheet.getLastRow();
    let nextStt = 1;
    const sttCol = headers.indexOf('STT');
    if (sttCol >= 0 && lastRow > 1) {
      sheet.getRange(2, sttCol + 1, lastRow - 1, 1).getValues().forEach(row => {
        const n = Number(row[0]);
        if (Number.isInteger(n) && n >= nextStt) nextStt = n + 1;
      });
    }
    fields.stt = nextStt;
    // Cột của một phần nhận điểm phần đó; bài khác không có phần ấy thì để trống.
    const partKeys = headersOfParts_(sheet);
    const values = headers.map(h => {
      const v = h in partByKey ? partByKey[h] : (partKeys[h] ? '' : pick_(h, fields));
      if (v === undefined || v === null) return '';
      // Dấu ' ở đầu giữ "7/10" là chữ; không có nó Sheets đổi "3/5" thành ngày 3 tháng 5.
      return typeof v === 'string' && /^\d+\/\d+$/.test(v) ? "'" + v : v;
    });
    sheet.getRange(lastRow + 1, 1, 1, values.length).setValues([values]);
    SpreadsheetApp.flush();
    return nextStt;
  } finally {
    lock.releaseLock();
  }
}

function requireStudent_(data) {
  const name = String(data.name || '').trim();
  const className = String(data.className || '').trim();
  if (!name || !className) throw new Error('Thiếu tên hoặc lớp của học sinh.');
  return { name: name, className: className };
}

// ------------------------------- MOET --------------------------------
// App gửi: name, className, examName 'MOET', skill, score, total,
//          durationSeconds, testTitle, eventType, violationCount, autoSubmitted

function addMoet_(data) {
  if ((data.eventType || 'result') !== 'result') return null; // chỉ lưu kết quả cuối
  const st = requireStudent_(data);
  const testTitle = String(data.testTitle || '').trim().slice(0, 120);
  if (!testTitle) throw new Error('Thiếu tên đề MOET.');
  const scoreText = scoreText_(data.score, data.total);
  const score10 = Math.round(Number(data.score) / Number(data.total) * 100) / 10;
  return appendRow_(moetSheet_(), MOET_HEADERS, {
    testTitle: 'MOET - ' + testTitle,
    skill: 'KẾT QUẢ CUỐI',
    name: st.name,
    className: st.className,
    scoreText: scoreText,
    score10: score10,
    percent: Math.round(Number(data.score) / Number(data.total) * 100) + '%',
    duration: durationText_(data.durationSeconds),
    submittedAt: now_(),
    note: noteText_(data),
    cheat: cheat_(data)
  }, data.parts);
}

// ----------------------- KET Listening Dictation -----------------------
// App gửi: category 'GAP_FILLING', examName 'KET', name, englishName, className,
//          studentCode, testTitle, score, total, parts[{title, correct, total}],
//          durationSeconds, violationCount, autoSubmitted

function addGapFilling_(data) {
  if ((data.eventType || 'result') !== 'result') return null;
  const st = requireStudent_(data);
  const testTitle = String(data.testTitle || '').trim().slice(0, 120) || 'Listening Dictation';
  const scoreText = scoreText_(data.score, data.total);
  const englishName = String(data.englishName || '').trim();
  return appendRow_(gapSheet_(), GAP_HEADERS, {
    testTitle: testTitle,
    skill: 'LISTENING DICTATION',
    name: englishName ? st.name + ' (' + englishName + ')' : st.name,
    englishName: englishName,
    className: st.className,
    code: String(data.studentCode || '').trim(),
    scoreText: scoreText,
    percent: Math.round(Number(data.score) / Number(data.total) * 100) + '%',
    duration: durationText_(data.durationSeconds),
    submittedAt: now_(),
    note: noteText_(data),
    cheat: cheat_(data)
  }, data.parts);
}

// ----------------------- KET Vocabulary for Reading -----------------------
// App gửi: category 'VOCAB_READING', name, englishName, className, studentCode, testTitle,
//          score, total, passed, mistakes (lần nối sai ở Bài 1), spamLocks, parts[{title, correct, total}], durationSeconds,
//          violationCount, autoSubmitted, cheat{tabSwitch, copy, paste, rightClick, screenshot, devtools, autoSubmitted}

function addVocabReading_(data, sheet, headers, skill) {
  if ((data.eventType || 'result') !== 'result') return null;
  const st = requireStudent_(data);
  const testTitle = String(data.testTitle || '').trim().slice(0, 120) || 'Vocabulary for Reading';
  const scoreText = scoreText_(data.score, data.total);
  const pct = Math.round(Number(data.score) / Number(data.total) * 100);
  const englishName = String(data.englishName || '').trim();
  const n = v => { const x = Number(v); return Number.isFinite(x) && x >= 0 ? Math.floor(x) : ''; };
  return appendRow_(sheet || vocabSheet_(), headers || VOCAB_HEADERS, {
    testTitle: testTitle,
    skill: skill || 'VOCABULARY FOR READING',
    name: englishName ? st.name + ' (' + englishName + ')' : st.name,
    englishName: englishName,
    className: st.className,
    code: String(data.studentCode || '').trim(),
    scoreText: scoreText,
    percent: pct + '%',
    verdict: pct >= 90 ? 'PASSED' : 'TRY AGAIN',
    mistakes: n(data.mistakes),
    spamLocks: n(data.spamLocks),
    duration: durationText_(data.durationSeconds),
    submittedAt: now_(),
    cheat: cheat_(data)
  }, data.parts, false);
}

// ------------------- Module VOCABULARY (Sheet 4) -------------------
// App gửi: category 'VOCABULARY', name, englishName, className, studentCode, level, topic, activity,
//          score (số câu đúng), total, answered (số câu đã làm), autoSubmitted, durationSeconds,
//          violationCount, cheat{...}

function addVocabGame_(data) {
  if ((data.eventType || 'result') !== 'result') return null;
  const st = requireStudent_(data);
  const total = Number(data.total);
  const correct = Number(data.score);
  const scoreText = scoreText_(correct, total);
  let answered = data.answered === undefined || data.answered === null ? total : Number(data.answered);
  if (!Number.isInteger(answered) || answered < correct) answered = correct;
  if (answered > total) answered = total;
  const pct = Math.round(correct / total * 100);
  const englishName = String(data.englishName || '').trim();
  const auto = !!data.autoSubmitted;
  return appendRow_(gamesSheet_(), GAMES_HEADERS, {
    name: englishName ? st.name + ' (' + englishName + ')' : st.name,
    englishName: englishName,
    className: st.className,
    code: String(data.studentCode || '').trim(),
    level: String(data.level || '').trim().slice(0, 40),
    topic: String(data.topic || '').trim().slice(0, 80),
    activity: String(data.activity || '').trim().slice(0, 40),
    testTitle: String(data.topic || '').trim().slice(0, 80),
    scoreText: scoreText,
    wrong: answered - correct,
    notDone: total - answered,
    percent: pct + '%',
    verdict: pct >= 90 ? 'PASSED' : 'TRY AGAIN',
    status: auto ? 'TỰ NỘP (VI PHẠM)' : 'HOÀN THÀNH',
    duration: durationText_(data.durationSeconds),
    submittedAt: now_(),
    cheat: cheat_(data)
  }, null, false);
}

// Chạy hàm này một lần trong trình soạn thảo (nút ▶ Chạy) để thử ghi 1 dòng mẫu vào Sheet 2.
function testGapFilling() {
  const r = addGapFilling_({
    category: 'GAP_FILLING', name: 'Học sinh thử', englishName: 'Test', className: 'Lớp thử', studentCode: '0000',
    testTitle: 'KFS - Test 1', score: 90, total: 94, durationSeconds: 754,
    parts: [{ title: 'Q1', correct: 5, total: 5 }, { title: 'Q2', correct: 3, total: 4 }]
  });
  Logger.log('Đã ghi dòng STT ' + r);
}

// ---------------- MOVERS / FLYERS / KET (giữ nguyên như code cũ) ----------------
// Phần này y hệt code cũ (bản results-sheets-moet-final-score-2026-12-11), ghi vào Sheet 1,
// để các bài thi khác đang gửi tới link này vẫn được lưu như trước.

const LEGACY_HEADERS = [
  'STT', 'TÊN BÀI THI', 'KỸ NĂNG', 'TÊN HỌC SINH', 'LỚP',
  'SỐ CÂU ĐÚNG LISTENING/ TỔNG SỐ CÂU', 'SỐ CÂU ĐÚNG READING/ TỔNG SỐ CÂU',
  'TỔNG ĐIỂM', 'THỜI GIAN LÀM BÀI', 'NGÀY GIỜ LÀM BÀI'
];

function legacyScoreText_(correct, total, required) {
  if (correct === null || correct === undefined || total === null || total === undefined) {
    if (required) throw new Error('Thiếu điểm của một kỹ năng.');
    return '';
  }
  return scoreText_(correct, total);
}

function legacyEnsureHeaders_(sheet) {
  const missing = LEGACY_HEADERS.length - sheet.getMaxColumns();
  if (missing > 0) sheet.insertColumnsAfter(sheet.getMaxColumns(), missing);
  const existing = sheet.getRange(1, 1, 1, LEGACY_HEADERS.length).getValues()[0];
  const isBlank = existing.every(v => v === '');
  const isHeader = String(existing[0]).trim().toUpperCase() === 'STT';
  if (!isBlank && !isHeader) sheet.insertRowBefore(1);
  if (isBlank) {
    sheet.getRange(1, 1, 1, LEGACY_HEADERS.length).setValues([LEGACY_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
}

function addLegacyResult_(data) {
  const examName = String(data.examName || '').trim().toUpperCase();
  const skill = String(data.skill || '').trim().toUpperCase();
  const studentName = String(data.name || '').trim();
  const className = String(data.className || '').trim();
  const seconds = Number(data.durationSeconds);
  const eventType = data.eventType || 'result';
  const violationCount = Number(data.violationCount || 0);
  if (!studentName || !className ||
      !['LISTENING', 'READING', 'FULL TEST', 'QUIZ'].includes(skill) ||
      !['result', 'violation'].includes(eventType) ||
      !Number.isFinite(seconds) || seconds < 0 ||
      !Number.isInteger(violationCount) || violationCount < 0 ||
      (eventType === 'violation' && violationCount === 0)) {
    throw new Error('Thiếu hoặc sai thông tin bài làm.');
  }
  if (eventType === 'violation' && violationCount < 3) return null;

  const isViolation = eventType === 'violation';
  const listening = isViolation ? '' : legacyScoreText_(data.listeningCorrect, data.listeningTotal, skill === 'LISTENING' || skill === 'FULL TEST');
  const reading = isViolation ? '' : legacyScoreText_(data.readingCorrect, data.readingTotal, skill === 'READING' || skill === 'FULL TEST');
  const total = !isViolation && (skill === 'FULL TEST' || skill === 'QUIZ') ? scoreText_(data.score, data.total) : '';
  let skillLabel = skill === 'QUIZ' ? 'TRẮC NGHIỆM' : skill;
  if (violationCount >= 3) {
    skillLabel += ' - VI PHẠM ' + violationCount + '/3';
    if (data.autoSubmitted) skillLabel += ' (TỰ NỘP)';
  }
  const text = v => (typeof v === 'string' && /^\d+\/\d+$/.test(v) ? "'" + v : v);

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const sheet = moetSheet_();
    legacyEnsureHeaders_(sheet);
    const lastRow = sheet.getLastRow();
    let nextStt = 1;
    if (lastRow > 1) {
      sheet.getRange(2, 1, lastRow - 1, 1).getValues().forEach(row => {
        const n = Number(row[0]);
        if (Number.isInteger(n) && n >= nextStt) nextStt = n + 1;
      });
    }
    const values = [nextStt, examName, skillLabel, studentName, className,
      text(listening), text(reading), text(total), durationText_(seconds), now_()];
    sheet.getRange(lastRow + 1, 1, 1, values.length).setValues([values]);
    SpreadsheetApp.flush();
    return nextStt;
  } finally {
    lock.releaseLock();
  }
}
