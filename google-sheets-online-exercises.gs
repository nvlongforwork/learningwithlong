// =====================================================================
// LEARNING WITH LONG – KẾT QUẢ BÀI TẬP ONLINE  (v6, 2027-01-01)
//   Sheet 1 "READING"                 : mọi bài Reading trong app (Movers, Flyers, KET, Compact,
//                                       Authentic Tests…) – kể cả phần Reading của Full Test
//   Sheet 2 "LISTENING"               : mọi bài Listening – kể cả phần Listening của Full Test
//   Sheet 3 "WRITING"                 : mọi bài Writing (mỗi Part một dòng, có bài viết + số từ)
//   Sheet 4 "SPEAKING"                : mọi bài Speaking (mỗi Part một dòng, câu hỏi + câu trả lời)
//   Sheet 5 "KET-VOCAB FOR READING"
//   Sheet 6 "KET-VOCAB FOR LISTENING"
//   Sheet 7 "KET-LISTENING DICTATION"
//   Sheet 8 "MOET"
//   Sheet 9 "VOCABULARY"              : module Vocabulary (Quiz, Matching, Anagram, …) – giữ như cũ
// Các tab được tìm theo TÊN; tab nào chưa có sẽ tự được tạo và xếp đúng thứ tự 1 → 9.
// Tab cũ (Sheet 1 cũ chứa MOET + Reading/Listening trước đây) KHÔNG bị xoá hay sửa: nó chỉ
// được dời ra sau 9 tab mới.
// Mọi tab đều có các cột gian lận như cũ.
//
// Cách dùng: dán TOÀN BỘ file này thay cho code cũ trong Apps Script, bấm Lưu,
// rồi Triển khai → Quản lý các bản triển khai → (bút chì) Chỉnh sửa
// → Phiên bản: "Phiên bản mới" → Triển khai.  Link /exec GIỮ NGUYÊN, không phải sửa app.
// Sau đó mở link /exec một lần trên trình duyệt: script tạo và xếp đủ 9 tab.
// =====================================================================

const SPREADSHEET_ID = '1w4Wn6B9SPEVziTepnkNaXFkc9QQ25rAnmKy2l31k1jc';
const TIME_ZONE = 'Asia/Ho_Chi_Minh';
const SCRIPT_VERSION = 'online-exercises-v6.1-part-columns-2027-01-01';

const READING_HEADERS = [
  'STT', 'KỲ THI', 'TÊN BÀI', 'LOẠI BÀI', 'TÊN HỌC SINH', 'LỚP', 'MÃ HỌC SINH',
  'SỐ CÂU ĐÚNG/ TỔNG SỐ CÂU', 'TỈ LỆ ĐÚNG', 'CAMBRIDGE SCALE', 'GRADE',
  'THỜI GIAN LÀM BÀI', 'NGÀY GIỜ LÀM BÀI', 'GHI CHÚ'
];
const LISTENING_HEADERS = READING_HEADERS;
// Writing / Speaking: một dòng cho mỗi lần nộp; mỗi bài viết là một cột "BÀI VIẾT 1", "BÀI VIẾT 2"…,
// mỗi câu Speaking là một cột "CÂU 1", "CÂU 2"… (cột còn thiếu tự được thêm vào cuối).
const WRITING_HEADERS = [
  'STT', 'KỲ THI', 'TÊN BÀI', 'TÊN HỌC SINH', 'LỚP', 'MÃ HỌC SINH',
  'SỐ BÀI VIẾT', 'THỜI GIAN LÀM BÀI', 'NGÀY GIỜ LÀM BÀI'
];
const SPEAKING_HEADERS = [
  'STT', 'KỲ THI', 'TÊN BÀI', 'TÊN HỌC SINH', 'LỚP', 'MÃ HỌC SINH',
  'SỐ CÂU ĐÃ TRẢ LỜI', 'THỜI GIAN LÀM BÀI', 'NGÀY GIỜ LÀM BÀI'
];
const VOCAB_HEADERS = [
  'STT', 'TÊN BÀI', 'TÊN HỌC SINH', 'LỚP', 'MÃ HỌC SINH', 'SỐ CÂU ĐÚNG/ TỔNG SỐ CÂU',
  'TỈ LỆ ĐÚNG', 'KẾT QUẢ', 'SỐ LẦN NỐI SAI (BÀI 1)', 'SỐ LẦN BỊ KHOÁ VÌ CHỌN BỪA',
  'THỜI GIAN LÀM BÀI', 'NGÀY GIỜ LÀM BÀI'
];
const LISTEN_HEADERS = [
  'STT', 'TÊN BÀI', 'TÊN HỌC SINH', 'LỚP', 'MÃ HỌC SINH', 'SỐ CÂU ĐÚNG/ TỔNG SỐ CÂU',
  'TỈ LỆ ĐÚNG', 'KẾT QUẢ', 'SỐ LẦN NỐI SAI (BÀI 1 + BÀI 6)', 'SỐ LẦN BỊ KHOÁ VÌ CHỌN BỪA',
  'THỜI GIAN LÀM BÀI', 'NGÀY GIỜ LÀM BÀI'
];
const GAP_HEADERS = [
  'STT', 'TÊN BÀI', 'TÊN HỌC SINH', 'LỚP', 'MÃ HỌC SINH', 'SỐ CÂU ĐÚNG/ TỔNG SỐ CÂU',
  'TỈ LỆ ĐÚNG', 'THỜI GIAN LÀM BÀI', 'NGÀY GIỜ LÀM BÀI', 'GHI CHÚ'
];
const MOET_HEADERS = [
  'STT', 'TÊN BÀI THI', 'TÊN HỌC SINH', 'LỚP', 'SỐ CÂU ĐÚNG/ TỔNG SỐ CÂU',
  'ĐIỂM (THANG 10)', 'THỜI GIAN LÀM BÀI', 'NGÀY GIỜ LÀM BÀI', 'GHI CHÚ'
];
const GAMES_HEADERS = [
  'STT', 'TÊN HỌC SINH', 'LỚP', 'MÃ HỌC SINH', 'CẤP ĐỘ', 'CHỦ ĐỀ', 'DẠNG BÀI',
  'SỐ CÂU ĐÚNG/ TỔNG SỐ CÂU', 'SỐ CÂU SAI', 'SỐ CÂU CHƯA LÀM', 'TỈ LỆ ĐÚNG', 'KẾT QUẢ',
  'TRẠNG THÁI', 'THỜI GIAN LÀM BÀI', 'NGÀY GIỜ LÀM BÀI'
];
const CHEAT_HEADERS = [
  'SỐ LẦN CHUYỂN TAB/ THOÁT APP', 'SỐ LẦN COPY', 'SỐ LẦN DÁN', 'SỐ LẦN CHUỘT PHẢI',
  'SỐ LẦN CHỤP MÀN HÌNH', 'SỐ LẦN MỞ CÔNG CỤ DEV', 'TỰ ĐỘNG NỘP', 'ĐÁNH GIÁ GIAN LẬN'
];

// Thứ tự tab. "old" = tên cũ của tab đó (được đổi sang tên mới, giữ nguyên dữ liệu).
const TABS = [
  { key: 'READING', name: 'READING', headers: READING_HEADERS },
  { key: 'LISTENING', name: 'LISTENING', headers: LISTENING_HEADERS },
  { key: 'WRITING', name: 'WRITING', headers: WRITING_HEADERS },
  { key: 'SPEAKING', name: 'SPEAKING', headers: SPEAKING_HEADERS },
  { key: 'VOCAB_READING', name: 'KET-VOCAB FOR READING', headers: VOCAB_HEADERS },
  { key: 'VOCAB_LISTENING', name: 'KET-VOCAB FOR LISTENING', headers: LISTEN_HEADERS },
  { key: 'GAP_FILLING', name: 'KET-LISTENING DICTATION', headers: GAP_HEADERS, old: /gap\s*-?\s*filling/i },
  { key: 'MOET', name: 'MOET', headers: MOET_HEADERS },
  { key: 'VOCABULARY', name: 'VOCABULARY', headers: GAMES_HEADERS }
];

// ---------------------------------------------------------------------

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
function spreadsheet_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  if (!ss) throw new Error('Không mở được file Sheets. Hãy kiểm tra SPREADSHEET_ID.');
  return ss;
}

// Tìm tab theo tên (hoặc tên cũ); chưa có thì tạo. Khi có tab mới, xếp lại cả 9 tab.
function tab_(key) {
  const ss = spreadsheet_();
  const def = TABS.filter(t => t.key === key)[0];
  let sh = findTab_(ss, def);
  if (!sh) { sh = ss.insertSheet(def.name, Math.min(TABS.indexOf(def), ss.getSheets().length)); arrangeTabs_(); }
  return sh;
}
function findTab_(ss, def) {
  const sheets = ss.getSheets();
  let sh = sheets.filter(s => normHeader_(s.getName()) === normHeader_(def.name))[0];
  if (!sh && def.old) {
    sh = sheets.filter(s => def.old.test(s.getName()))[0];
    if (sh) sh.setName(def.name);
  }
  return sh || null;
}
// Tạo tab còn thiếu và xếp 9 tab về đúng vị trí 1 → 9 (tab khác nằm sau).
function arrangeTabs_() {
  const ss = spreadsheet_();
  TABS.forEach((def, i) => {
    let sh = findTab_(ss, def);
    if (!sh) sh = ss.insertSheet(def.name, Math.min(i, ss.getSheets().length));
    headersOf_(sh, def.headers);
  });
  TABS.forEach((def, i) => {
    const sh = findTab_(ss, def);
    const idx = ss.getSheets().map(s => s.getSheetId()).indexOf(sh.getSheetId());
    if (idx !== i) { ss.setActiveSheet(sh); ss.moveActiveSheet(i + 1); }
  });
}

// Mở link /exec trên trình duyệt để kiểm tra (tạo + xếp tab, không ghi dòng nào).
function doGet() {
  try {
    arrangeTabs_();
    const names = spreadsheet_().getSheets().map(s => s.getName());
    return json_({ ok: true, version: SCRIPT_VERSION, tabs: names });
  } catch (error) {
    return json_({ ok: false, version: SCRIPT_VERSION, error: String(error.message || error) });
  }
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    let category = String(data.category || '').trim().toUpperCase();
    const examName = String(data.examName || '').trim().toUpperCase();
    // App cũ (chưa tải lại trang) gửi Movers/Flyers/KET không có category: chia theo kỹ năng
    if (!category && ['STARTERS', 'MOVERS', 'FLYERS', 'KET'].indexOf(examName) >= 0) {
      const skill = String(data.skill || '').trim().toUpperCase();
      category = skill === 'FULL TEST' ? 'FULL_TEST' : skill === 'LISTENING' ? 'LISTENING' : 'READING';
    }
    let stt;
    if (category === 'READING') stt = addSkill_(data, 'READING');
    else if (category === 'LISTENING') stt = addSkill_(data, 'LISTENING');
    else if (category === 'FULL_TEST') stt = addFullTest_(data);
    else if (category === 'WRITING') stt = addWriting_(data);
    else if (category === 'SPEAKING') stt = addSpeaking_(data);
    else if (category === 'GAP_FILLING') stt = addGapFilling_(data);
    else if (category === 'VOCAB_READING') stt = addVocabReading_(data, tab_('VOCAB_READING'), VOCAB_HEADERS, 'VOCABULARY FOR READING');
    else if (category === 'VOCAB_LISTENING') stt = addVocabReading_(data, tab_('VOCAB_LISTENING'), LISTEN_HEADERS, 'VOCABULARY FOR LISTENING');
    else if (category === 'VOCABULARY') stt = addVocabGame_(data);
    else if (examName === 'MOET') stt = addMoet_(data);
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
  // Tab chưa có dòng dữ liệu nào nhưng tiêu đề khác mặc định (vd. WRITING/SPEAKING của bản v6): ghi lại tiêu đề
  if (sheet.getLastRow() <= 1 && headers.slice(0, defaults.length).join('|') !== defaults.map(normHeader_).join('|')) {
    sheet.getRange(1, 1, 1, Math.max(headers.length, defaults.length)).clearContent().clearNote();
    sheet.getRange(1, 1, 1, defaults.length).setValues([defaults]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    headers = defaults.map(normHeader_);
  }
  return headers;
}

// Chọn giá trị cho một cột dựa vào tên tiêu đề (dùng được cả với tiêu đề cũ của bạn).
function pick_(header, f) {
  const h = header;
  const c = f.cheat;
  // v6 columns (checked first: "LOẠI BÀI", "BÀI VIẾT", "SỐ CÂU ĐÃ TRẢ LỜI" would match the general rules)
  if (h === 'KỲ THI') return f.exam || '';
  if (h === 'LOẠI BÀI') return f.kind || '';
  if (h === 'GRADE') return f.grade || '';
  if (h === 'CAMBRIDGE SCALE') return f.scale != null ? f.scale : '';
  if (h === 'PHẦN') return f.part || '';
  if (h === 'SỐ TỪ') return f.words != null ? f.words : '';
  if (h === 'SỐ TỪ TỐI THIỂU') return f.minWords != null ? f.minWords : '';
  if (h === 'ĐỦ SỐ TỪ') return f.enough || '';
  if (h === 'BÀI VIẾT') return f.text || '';
  if (h === 'SỐ CÂU ĐÃ TRẢ LỜI') return f.answeredText || '';
  if (h === 'SỐ BÀI VIẾT') return f.count != null ? f.count : '';
  if (h === 'CÂU HỎI VÀ CÂU TRẢ LỜI') return f.qa || '';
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
    out.push({ header: title, key: normHeader_(title), text: p.text !== undefined ? String(p.text) : scoreText_(p.correct, p.total) });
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


// ------------------------- READING / LISTENING -------------------------
// App gửi: category 'READING' | 'LISTENING', examName, kind (Reading / Listening / Trắc nghiệm),
//          name, englishName, className, studentCode, testTitle, score, total,
//          readParts / lisParts [{title, correct, total}], grade, scaleScore (KET Authentic Tests),
//          durationSeconds, violationCount, autoSubmitted, cheat{...}
function skillRow_(data, key, correct, total, parts, grade, scale, kind, note) {
  const st = requireStudent_(data);
  const englishName = String(data.englishName || '').trim();
  const pct = Math.round(Number(correct) / Number(total) * 100);
  return appendRow_(tab_(key), key === 'READING' ? READING_HEADERS : LISTENING_HEADERS, {
    exam: String(data.examName || '').trim().toUpperCase(),
    testTitle: String(data.testTitle || '').trim().slice(0, 160),
    kind: kind,
    skill: kind,
    name: englishName ? st.name + ' (' + englishName + ')' : st.name,
    englishName: englishName,
    className: st.className,
    code: String(data.studentCode || '').trim(),
    scoreText: scoreText_(correct, total),
    percent: pct + '%',
    grade: grade || '',
    scale: scale != null ? scale : '',
    duration: durationText_(data.durationSeconds),
    submittedAt: now_(),
    note: [note, noteText_(data)].filter(String).join(' · '),
    cheat: cheat_(data)
  }, parts);
}
function addSkill_(data, key) {
  if ((data.eventType || 'result') !== 'result') return null;
  const isRead = key === 'READING';
  const correct = data.score != null ? data.score : (isRead ? data.readingCorrect : data.listeningCorrect);
  const total = data.total != null ? data.total : (isRead ? data.readingTotal : data.listeningTotal);
  if (!Number(total)) return null;   // chỉ có Writing/Speaking: không có câu chấm điểm
  return skillRow_(data, key, correct, total, isRead ? data.readParts : data.lisParts,
    data.grade, data.scaleScore, String(data.kind || (isRead ? 'Reading' : 'Listening')), data.authentic ? 'Authentic Tests' : '');
}
// Full Test: một dòng ở READING (phần Reading) và một dòng ở LISTENING (phần Listening)
function addFullTest_(data) {
  if ((data.eventType || 'result') !== 'result') return null;
  const overall = data.grade ? 'Full Test: ' + data.grade + (data.scaleScore !== '' && data.scaleScore != null ? ' (' + data.scaleScore + ')' : '') : '';
  const note = [data.authentic ? 'Authentic Tests' : '', overall, 'Tổng ' + scoreText_(data.score, data.total)].filter(String).join(' · ');
  let stt = null;
  const rg = data.readGrade || {}, lg = data.lisGrade || {};
  if (Number(data.readingTotal) > 0) stt = skillRow_(data, 'READING', data.readingCorrect, data.readingTotal, data.readParts, rg.label, rg.scale, 'Full Test', note);
  if (Number(data.listeningTotal) > 0) stt = skillRow_(data, 'LISTENING', data.listeningCorrect, data.listeningTotal, data.lisParts, lg.label, lg.scale, 'Full Test', note);
  return stt;
}

// ----------------------------- WRITING -----------------------------
// App gửi: category 'WRITING', examName, name, englishName, className, studentCode, testTitle,
//          duration (chữ, vd. "12 phút 05 giây"), entries[{part, words, minWords, text}], cheat{...}
function addWriting_(data) {
  const st = requireStudent_(data);
  const englishName = String(data.englishName || '').trim();
  const entries = data.entries || [];
  if (!entries.length) return null;
  const cols = entries.map((en, i) => {
    const words = Number(en.words) || 0, min = Number(en.minWords) || 0;
    const head = [String(en.part || '').trim(), words + ' từ' + (min ? ' / tối thiểu ' + min + (words >= min ? ' – ĐỦ' : ' – CHƯA ĐỦ') : '')].filter(String).join(' · ');
    return { title: 'BÀI VIẾT ' + (i + 1), text: (head + '\n\n' + (String(en.text || '').trim() || '(chưa viết)')).slice(0, 45000) };
  });
  return appendRow_(tab_('WRITING'), WRITING_HEADERS, {
    exam: String(data.examName || '').trim().toUpperCase(),
    testTitle: String(data.testTitle || '').trim().slice(0, 160),
    name: englishName ? st.name + ' (' + englishName + ')' : st.name,
    englishName: englishName, className: st.className, code: String(data.studentCode || '').trim(),
    count: entries.length,
    duration: String(data.duration || ''), submittedAt: now_(),
    cheat: cheat_(data)
  }, cols);
}

// ----------------------------- SPEAKING -----------------------------
// App gửi: category 'SPEAKING', …, entries[{part, answered, total, qa[{question, answer}]}]
// Mỗi câu hỏi một cột "CÂU 1", "CÂU 2"… (đánh số liên tục qua các Part của lần nộp)
function addSpeaking_(data) {
  const st = requireStudent_(data);
  const englishName = String(data.englishName || '').trim();
  const cols = [];
  let answered = 0;
  (data.entries || []).forEach(en => {
    (en.qa || []).forEach(x => {
      const a = String(x.answer || '').trim();
      if (a) answered++;
      cols.push({ title: 'CÂU ' + (cols.length + 1), text: ((en.part ? '[' + en.part + '] ' : '') + String(x.question || '') + '\n→ ' + (a || '(chưa trả lời)')).slice(0, 45000) });
    });
  });
  if (!cols.length) return null;
  return appendRow_(tab_('SPEAKING'), SPEAKING_HEADERS, {
    exam: String(data.examName || '').trim().toUpperCase(),
    testTitle: String(data.testTitle || '').trim().slice(0, 160),
    name: englishName ? st.name + ' (' + englishName + ')' : st.name,
    englishName: englishName, className: st.className, code: String(data.studentCode || '').trim(),
    answeredText: "'" + answered + '/' + cols.length,
    duration: String(data.duration || ''), submittedAt: now_(),
    cheat: cheat_(data)
  }, cols);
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
  return appendRow_(tab_('MOET'), MOET_HEADERS, {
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
  return appendRow_(tab_('GAP_FILLING'), GAP_HEADERS, {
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
  return appendRow_(sheet || tab_('VOCAB_READING'), headers || VOCAB_HEADERS, {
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
  return appendRow_(tab_('VOCABULARY'), GAMES_HEADERS, {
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


// Chạy các hàm dưới đây trong trình soạn thảo (nút ▶ Chạy) để thử ghi 1 dòng mẫu.
function testArrangeTabs() { arrangeTabs_(); }
function testReading() {
  Logger.log(addSkill_({ category: 'READING', examName: 'KET', kind: 'Reading', name: 'Học sinh thử', englishName: 'Test', className: 'Lớp thử', studentCode: '0000',
    testTitle: 'AUTHENTIC TESTS · Test 1 R1 + Test 1 R2', score: 9, total: 11, readParts: [{ title: 'Part 1', correct: 5, total: 6 }, { title: 'Part 2', correct: 4, total: 5 }],
    grade: 'Grade B (Level A2)', scaleScore: 135, authentic: true, durationSeconds: 300, cheat: { tabSwitch: 0 } }, 'READING'));
}
function testWriting() {
  Logger.log(addWriting_({ category: 'WRITING', examName: 'KET', name: 'Học sinh thử', className: 'Lớp thử', testTitle: 'Test 1', duration: '10 phút 00 giây',
    entries: [{ part: 'Part 6', words: 28, minWords: 25, text: 'Hi Pat, ...' }], cheat: { tabSwitch: 0 } }));
}
