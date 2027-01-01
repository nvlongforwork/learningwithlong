// --- Dữ liệu các cấp độ học (Materials) dựa trên yêu cầu ---
const materialsData = [
    { id: 'pre-a1-starters', name: 'Pre-A1 Starters', description: 'Trình độ cơ bản nhất cho trẻ em mới bắt đầu.', color: '#E8A838' },
    { id: 'a1-movers', name: 'A1 Movers', description: 'Bước thứ hai trong hành trình học tiếng Anh.', color: '#8B5DA0', folders: [
        { id: 'collins-for-movers', name: 'Collins for Movers', subfolders: [
            { id: 'test-1', name: 'Test 1', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] },
            { id: 'test-2', name: 'Test 2', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] },
            { id: 'test-3', name: 'Test 3', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] },
            { id: 'listening-part-1', name: 'Listening Part 1', partFilter: 'Part 1', partSkill: 'listening' },
            { id: 'listening-part-2', name: 'Listening Part 2', partFilter: 'Part 2', partSkill: 'listening' },
            { id: 'listening-part-3', name: 'Listening Part 3', partFilter: 'Part 3', partSkill: 'listening' },
            { id: 'listening-part-4', name: 'Listening Part 4', partFilter: 'Part 4', partSkill: 'listening' },
            { id: 'listening-part-5', name: 'Listening Part 5', partFilter: 'Part 5', partSkill: 'listening' },
            { id: 'reading-part-1', name: 'Reading Part 1', partFilter: 'Part 1', partSkill: 'reading' },
            { id: 'reading-part-2', name: 'Reading Part 2', partFilter: 'Part 2', partSkill: 'reading' },
            { id: 'reading-part-3', name: 'Reading Part 3', partFilter: 'Part 3', partSkill: 'reading' },
            { id: 'reading-part-4', name: 'Reading Part 4', partFilter: 'Part 4', partSkill: 'reading' },
            { id: 'reading-part-5', name: 'Reading Part 5', partFilter: 'Part 5', partSkill: 'reading' },
            { id: 'reading-part-6', name: 'Reading Part 6', partFilter: 'Part 6', partSkill: 'reading' }
        ]},
        { id: 'movers-1', name: 'Movers 1', subfolders: [
            { id: 'test-1', name: 'Test 1', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] },
            { id: 'test-2', name: 'Test 2', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] },
            { id: 'test-3', name: 'Test 3', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] }
        ]}
    ] },
    { id: 'a2-flyers', name: 'A2 Flyers', description: 'Cấp độ cao nhất trong hệ thống YLE cho trẻ.', color: '#5B9A6F', folders: [
        { id: 'flyers-1', name: 'Flyers 1', subfolders: [
            { id: 'test-1', name: 'Test 1', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] },
            { id: 'test-2', name: 'Test 2', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] },
            { id: 'test-3', name: 'Test 3', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] }
        ]},
        { id: 'collins-for-flyers', name: 'Collins for Flyers', subfolders: [
            { id: 'test-1', name: 'Test 1', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] },
            { id: 'test-2', name: 'Test 2', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] },
            { id: 'test-3', name: 'Test 3', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] },
            { id: 'listening-part-1', name: 'Listening Part 1', partFilter: 'Part 1', partSkill: 'listening' },
            { id: 'listening-part-2', name: 'Listening Part 2', partFilter: 'Part 2', partSkill: 'listening' },
            { id: 'listening-part-3', name: 'Listening Part 3', partFilter: 'Part 3', partSkill: 'listening' },
            { id: 'listening-part-4', name: 'Listening Part 4', partFilter: 'Part 4', partSkill: 'listening' },
            { id: 'listening-part-5', name: 'Listening Part 5', partFilter: 'Part 5', partSkill: 'listening' },
            { id: 'reading-part-1', name: 'Reading Part 1', partFilter: 'Part 1', partSkill: 'reading' },
            { id: 'reading-part-2', name: 'Reading Part 2', partFilter: 'Part 2', partSkill: 'reading' },
            { id: 'reading-part-3', name: 'Reading Part 3', partFilter: 'Part 3', partSkill: 'reading' },
            { id: 'reading-part-4', name: 'Reading Part 4', partFilter: 'Part 4', partSkill: 'reading' },
            { id: 'reading-part-5', name: 'Reading Part 5', partFilter: 'Part 5', partSkill: 'reading' },
            { id: 'reading-part-6', name: 'Reading Part 6', partFilter: 'Part 6', partSkill: 'reading' },
            { id: 'reading-part-7', name: 'Reading Part 7', partFilter: 'Part 7', partSkill: 'reading' }
        ]}
    ] },
    { id: 'a2-key', name: 'A2 Key', description: 'Chứng chỉ tiếng Anh tổng quát trình độ A2 (KET).', color: '#2B7A8C', folders: [
        { id: 'compact-a2-key', name: 'Compact A2 Key for School', subfolders: [
            { id: 'unit-1', name: 'My family, my friends & me' },
            { id: 'unit-2', name: 'In my free time' },
            { id: 'unit-3', name: 'Eating in, eating out' },
            { id: 'unit-4', name: 'What are you doing now?' },
            { id: 'unit-5', name: 'Great places to visit' },
            { id: 'unit-6', name: 'Getting there' },
            { id: 'unit-7', name: 'School rules!' },
            { id: 'unit-8', name: 'We had a great time!' },
            { id: 'unit-9', name: "What's on?" },
            { id: 'unit-10', name: 'Are you an outdoors person?' },
            { id: 'unit-11', name: 'Healthy body, healthy mind' },
            { id: 'unit-12', name: 'Technology & me' },
            { id: 'rw-part-1', name: 'Reading & Writing Part 1', partFilter: 'Reading & Writing Part 1' },
            { id: 'rw-part-2', name: 'Reading & Writing Part 2', partFilter: 'Reading & Writing Part 2' },
            { id: 'rw-part-3', name: 'Reading & Writing Part 3', partFilter: 'Reading & Writing Part 3' },
            { id: 'rw-part-4', name: 'Reading & Writing Part 4', partFilter: 'Reading & Writing Part 4' },
            { id: 'rw-part-5', name: 'Reading & Writing Part 5', partFilter: 'Reading & Writing Part 5' },
            { id: 'rw-part-6', name: 'Reading & Writing Part 6', partFilter: 'Reading & Writing Part 6' },
            { id: 'rw-part-7', name: 'Reading & Writing Part 7', partFilter: 'Reading & Writing Part 7' },
            { id: 'listening-part-1', name: 'Listening Part 1', partFilter: 'Listening Part 1' },
            { id: 'listening-part-2', name: 'Listening Part 2', partFilter: 'Listening Part 2' },
            { id: 'listening-part-3', name: 'Listening Part 3', partFilter: 'Listening Part 3' },
            { id: 'listening-part-4', name: 'Listening Part 4', partFilter: 'Listening Part 4' },
            { id: 'listening-part-5', name: 'Listening Part 5', partFilter: 'Listening Part 5' }
        ]},
        { id: 'complete-a2-key', name: 'Complete A2 Key for School', subfolders: [
            { id: 'unit-1', name: 'Hi, how are you?' },
            { id: 'unit-2', name: "We're going home." },
            { id: 'unit-3', name: 'Dinner time.' },
            { id: 'unit-4', name: "I'm shopping!" },
            { id: 'unit-5', name: "It's my favourite sport!" },
            { id: 'unit-6', name: 'Have you got any homework?' },
            { id: 'unit-7', name: "Let's go to the museum." },
            { id: 'unit-8', name: 'Did you get my message?' },
            { id: 'unit-9', name: 'I love that film!' },
            { id: 'unit-10', name: "It's going to be sunny." },
            { id: 'unit-11', name: 'I like to keep fit.' },
            { id: 'unit-12', name: 'Have you ever been on a plane?' },
            { id: 'unit-13', name: "What's your hobby?" },
            { id: 'unit-14', name: 'Keep in touch!' }
        ]},
        { id: 'a2-key-trainer-1', name: 'A2 Key Trainer 1', subfolders: [
            { id: 'test-1', name: 'Test 1', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] },
            { id: 'test-2', name: 'Test 2', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] },
            { id: 'test-3', name: 'Test 3', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] },
            { id: 'test-4', name: 'Test 4', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] },
            { id: 'test-5', name: 'Test 5', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] },
            { id: 'test-6', name: 'Test 6', skills: [{id:'listening',name:'Listening'},{id:'reading',name:'Reading'},{id:'full-test',name:'Full Test'}] }
        ]},
        { id: 'vocab-reading', name: 'Vocabulary for Reading', subfolders: [
            { id: 'kfs-test-1', name: 'KFS - Test 1' },
            { id: 'kfs-test-2', name: 'KFS - Test 2' },
            { id: 'kfs-test-3', name: 'KFS - Test 3' },
            { id: 'kfs-test-4', name: 'KFS - Test 4' },
            { id: 'kfs2-test-1', name: 'KFS2 - Test 1' },
            { id: 'kfs2-test-2', name: 'KFS2 - Test 2' },
            { id: 'kfs2-test-3', name: 'KFS2 - Test 3' },
            { id: 'kfs2-test-4', name: 'KFS2 - Test 4' },
            { id: 'kfs3-test-1', name: 'KFS3 - Test 1' },
            { id: 'kfs3-test-2', name: 'KFS3 - Test 2' },
            { id: 'kfs3-test-3', name: 'KFS3 - Test 3' },
            { id: 'kfs3-test-4', name: 'KFS3 - Test 4' },
            { id: 'key1-test-1', name: 'Key 1 - Test 1' },
            { id: 'key1-test-2', name: 'Key 1 - Test 2' },
            { id: 'key1-test-3', name: 'Key 1 - Test 3' },
            { id: 'key1-test-4', name: 'Key 1 - Test 4' },
            { id: 'key2-test-1', name: 'Key 2 - Test 1' },
            { id: 'key2-test-2', name: 'Key 2 - Test 2' },
            { id: 'key2-test-3', name: 'Key 2 - Test 3' },
            { id: 'key2-test-4', name: 'Key 2 - Test 4' },
            { id: 'succeed-test-1', name: 'Succeed - Test 1' },
            { id: 'succeed-test-2', name: 'Succeed - Test 2' },
            { id: 'succeed-test-3', name: 'Succeed - Test 3' },
            { id: 'succeed-test-4', name: 'Succeed - Test 4' },
            { id: 'succeed-test-5', name: 'Succeed - Test 5' },
            { id: 'succeed-test-6', name: 'Succeed - Test 6' },
            { id: 'succeed-test-7', name: 'Succeed - Test 7' },
            { id: 'succeed-test-8', name: 'Succeed - Test 8' },
            { id: 'simply-test-1', name: 'Simply - Test 1' },
            { id: 'simply-test-2', name: 'Simply - Test 2' },
            { id: 'simply-test-3', name: 'Simply - Test 3' },
            { id: 'simply-test-4', name: 'Simply - Test 4' },
            { id: 'simply-test-5', name: 'Simply - Test 5' }
        ]},
        { id: 'vocab-listening', name: 'Vocabulary for Listening', subfolders: [
            { id: 'succeed-test-1', name: 'A2 Succeed Test 1' },
            { id: 'succeed-test-2', name: 'A2 Succeed Test 2' },
            { id: 'succeed-test-3', name: 'A2 Succeed Test 3' },
            { id: 'succeed-test-4', name: 'A2 Succeed Test 4' },
            { id: 'succeed-test-5', name: 'A2 Succeed Test 5' },
            { id: 'succeed-test-6', name: 'A2 Succeed Test 6' },
            { id: 'succeed-test-7', name: 'A2 Succeed Test 7' },
            { id: 'succeed-test-8', name: 'A2 Succeed Test 8' },
            { id: 'simply-test-1', name: 'A2 Simply Test 1' },
            { id: 'simply-test-2', name: 'A2 Simply Test 2' },
            { id: 'simply-test-3', name: 'A2 Simply Test 3' },
            { id: 'simply-test-4', name: 'A2 Simply Test 4' },
            { id: 'simply-test-5', name: 'A2 Simply Test 5' },
            { id: 'kfs1-test-1', name: 'KFS 1 - Test 1' },
            { id: 'kfs1-test-2', name: 'KFS 1 - Test 2' },
            { id: 'kfs1-test-3', name: 'KFS 1 - Test 3' },
            { id: 'kfs1-test-4', name: 'KFS 1 - Test 4' },
            { id: 'kfs2-test-1', name: 'KFS 2 - Test 1' },
            { id: 'kfs2-test-2', name: 'KFS 2 - Test 2' },
            { id: 'kfs2-test-3', name: 'KFS 2 - Test 3' },
            { id: 'kfs2-test-4', name: 'KFS 2 - Test 4' },
            { id: 'kfs3-test-1', name: 'KFS 3 - Test 1' },
            { id: 'kfs3-test-2', name: 'KFS 3 - Test 2' },
            { id: 'kfs3-test-3', name: 'KFS 3 - Test 3' },
            { id: 'kfs3-test-4', name: 'KFS 3 - Test 4' },
            { id: 'key1-test-1', name: 'Key 1 - Test 1' },
            { id: 'key1-test-2', name: 'Key 1 - Test 2' },
            { id: 'key1-test-3', name: 'Key 1 - Test 3' },
            { id: 'key1-test-4', name: 'Key 1 - Test 4' },
            { id: 'key2-test-1', name: 'Key 2 - Test 1' },
            { id: 'key2-test-2', name: 'Key 2 - Test 2' },
            { id: 'key2-test-3', name: 'Key 2 - Test 3' },
            { id: 'key2-test-4', name: 'Key 2 - Test 4' }
        ]},
        { id: 'gap-filling', name: 'Listening Dictation', subfolders: [
            { id: 'test-1', name: 'KFS - Test 1' },
            { id: 'test-2', name: 'KFS - Test 2' },
            { id: 'test-3', name: 'KFS - Test 3' },
            { id: 'test-4', name: 'KFS - Test 4' },
            { id: 'kfs2-test-1', name: 'KFS2 - Test 1' },
            { id: 'kfs2-test-2', name: 'KFS2 - Test 2' },
            { id: 'kfs2-test-3', name: 'KFS2 - Test 3' },
            { id: 'kfs2-test-4', name: 'KFS2 - Test 4' },
            { id: 'kfs3-test-1', name: 'KFS3 - Test 1' },
            { id: 'kfs3-test-2', name: 'KFS3 - Test 2' },
            { id: 'kfs3-test-3', name: 'KFS3 - Test 3' },
            { id: 'kfs3-test-4', name: 'KFS3 - Test 4' },
            { id: 'key1-test-1', name: 'Key 1 - Test 1' },
            { id: 'key1-test-2', name: 'Key 1 - Test 2' },
            { id: 'key1-test-3', name: 'Key 1 - Test 3' },
            { id: 'key1-test-4', name: 'Key 1 - Test 4' },
            { id: 'key2-test-1', name: 'Key 2 - Test 1' },
            { id: 'key2-test-2', name: 'Key 2 - Test 2' },
            { id: 'key2-test-3', name: 'Key 2 - Test 3' },
            { id: 'key2-test-4', name: 'Key 2 - Test 4' }
        ]}
    ] },
    { id: 'b1-preliminary', name: 'B1 Preliminary', description: 'Nắm vững các kiến thức cơ bản ngôn ngữ (PET).', color: '#C45341' },
    { id: 'b2-first', name: 'B2 First', description: 'Chứng minh đủ khả năng làm việc/học tập (FCE).', color: '#4A7FB5' },
    { id: 'c1-advanced', name: 'C1 Advanced', description: 'Chứng chỉ trình độ tiếng Anh cao cấp (CAE).', color: '#5B5EA6' },
    { id: 'vocabulary', name: 'Vocabulary', description: 'Từ vựng theo chủ đề cho các cấp độ YLE.', color: '#10b981', folders: [
        { id: 'starters', name: 'Starters' },
        { id: 'movers', name: 'Movers' },
        { id: 'flyers', name: 'Flyers' },
        { id: 'a2-key', name: 'A2 Key' }
    ] }
];

// Mật khẩu giáo viên cố định theo yêu cầu
const TEACHER_CODE = '3106';
const TEACHER_BYPASS_CODE = '968903';
const TEACHER_BYPASS_CODES = ['968903'];
function isBypassCode(code) { return TEACHER_BYPASS_CODES.includes(code.trim()); }

function togglePasswordVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    const icon = btn.querySelector('i');
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fa-solid fa-eye-slash text-slate-400';
    } else {
        input.type = 'password';
        icon.className = 'fa-solid fa-eye text-slate-400';
    }
}

let isLoggedIn = sessionStorage.getItem('elm_teacher_logged_in') === 'true';
let isTeacherMode = sessionStorage.getItem('elm_teacher_mode') === 'true';

// Khóa copy/paste/cut khi đang làm bài (trừ giáo viên) — every module: tests, Listening Dictation,
// Vocabulary games (dictExerciseActive) and Vocabulary for Reading / Listening (vsAttemptActive)
['copy', 'cut', 'paste'].forEach(evt => {
    document.addEventListener(evt, function(e) {
        const isInTest = isTestActive() || ['view-quiz', 'view-listening', 'view-reading', 'view-fulltest'].some(id => {
            const el = document.getElementById(id);
            return el && el.classList.contains('active');
        });
        if (isInTest && !isTeacherMode) {
            e.preventDefault();
            countCheat(evt === 'paste' ? 'paste' : 'copy');
        }
    });
});

// Tham chiếu các phần tử DOM
const viewLogin = document.getElementById('view-login');
const viewDashboard = document.getElementById('view-dashboard');
const viewDetail = document.getElementById('view-detail');
const mainNav = document.getElementById('main-nav');

// --- Render UI Dashboard (Danh sách khóa học) ---
function renderDashboard() {
    const grid = document.getElementById('materials-grid');
    grid.innerHTML = '';

    materialsData.forEach(mat => {
        // Tạo mã màu bg với opacity
        const bgColorWithOpacity = mat.color + '25';

        const levelIcons = {
            'pre-a1-starters': 'fa-star',
            'a1-movers': 'fa-rocket',
            'a2-flyers': 'fa-plane',
            'a2-key': 'fa-key',
            'b1-preliminary': 'fa-graduation-cap',
            'b2-first': 'fa-award',
            'c1-advanced': 'fa-crown',
            'vocabulary': 'fa-book-open'
        };
        const icon = levelIcons[mat.id] || 'fa-book';
        const cardHtml = `
            <a href="#/material/${mat.id}" class="material-card aspect-square flex flex-col justify-center items-center text-center group block rounded-3xl p-6 hover-bounce cursor-pointer relative overflow-hidden" style="--theme-color: ${mat.color}; --theme-bg-color: ${bgColorWithOpacity};">
                <div class="absolute -right-6 -top-6 w-28 h-28 rounded-full transition-all group-hover:scale-[1.8] z-0 duration-500 card-bg-decor"></div>
                <div class="absolute bottom-0 left-0 right-0 h-1.5 transition-all duration-300 group-hover:h-2" style="background: ${mat.color};"></div>
                <div class="relative z-10 flex flex-col justify-center items-center h-full w-full">
                    <div class="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 text-2xl transition-all duration-300 card-icon" style="background-color: ${bgColorWithOpacity}; color: ${mat.color};">
                        <i class="fa-solid ${icon}"></i>
                    </div>
                    <h3 class="text-xl sm:text-2xl font-bold text-slate-800 mb-2 transition-colors duration-300 card-title">${mat.name}</h3>
                    <p class="text-slate-500 text-sm leading-relaxed">${mat.description}</p>
                </div>
            </a>
        `;
        grid.innerHTML += cardHtml;
    });
}

// --- Render UI Chi tiết Bài Học & Thư mục ---
function renderDetail(pathString) {
    multiSelectMode = false;
    selectedUnits.clear();
    const [pathOnly, queryStr] = pathString.split('?');
    const pathParts = pathOnly.split('/');
    const materialId = pathParts[0];
    const folderId = pathParts[1];
    const subfolderId = pathParts[2];
    const skillId = pathParts[3];
    const urlParams = new URLSearchParams(queryStr || '');

    const material = materialsData.find(m => m.id === materialId);

    if (!material) {
        Swal.fire('Lỗi', 'Không tìm thấy tài liệu này!', 'error')
            .then(() => window.location.hash = '#/dashboard');
        return;
    }

    const viewDetail = document.getElementById('view-detail');
    viewDetail.style.setProperty('--theme-color', material.color);
    viewDetail.style.setProperty('--theme-bg-color', material.color + '25');

    let titleText = material.name;
    let subtitleText = 'Danh sách thư mục';
    let isShowingQuiz = false;
    let quizFolderPath = '';

    const container = document.getElementById('dynamic-content-container');
    const backBtn = document.getElementById('back-btn');
    container.innerHTML = '';

    const folder = folderId ? (material.folders || []).find(f => f.id === folderId) : null;
    const subfolder = (folder && folder.subfolders) ? folder.subfolders.find(sf => sf.id === subfolderId) : null;

    // Xử lý nút Quay lại
    const isAssignLink = (window.location.hash || '').startsWith('#/a/');
    if (isAssignLink) {
        backBtn.onclick = null;
        backBtn.innerHTML = '';
        backBtn.style.display = 'none';
    } else if (skillId && subfolderId) {
        backBtn.style.display = '';
        backBtn.onclick = () => window.location.hash = `#/material/${materialId}/${folderId}/${subfolderId}`;
        backBtn.innerHTML = '<i class="fa-solid fa-arrow-left"></i> Quay lại';
    } else if (subfolderId) {
        backBtn.style.display = '';
        backBtn.onclick = () => window.location.hash = `#/material/${materialId}/${folderId}`;
        backBtn.innerHTML = '<i class="fa-solid fa-arrow-left"></i> Quay lại';
    } else if (folderId) {
        backBtn.style.display = '';
        backBtn.onclick = () => window.location.hash = `#/material/${materialId}`;
        backBtn.innerHTML = '<i class="fa-solid fa-arrow-left"></i> Quay lại thư mục';
    } else {
        backBtn.style.display = '';
        backBtn.onclick = () => window.location.hash = '#/dashboard';
        backBtn.innerHTML = '<i class="fa-solid fa-arrow-left"></i> Quay lại danh sách';
    }

    // Level 4: skill (listening/reading) -> show quiz
    if (skillId && subfolder && subfolder.vocabTopic && typeof window.renderVocabActivity === 'function') {
        const skill = subfolder.skills ? subfolder.skills.find(s => s.id === skillId) : null;
        if (skill) {
            titleText = `${subfolder.name} / ${skill.name}`;
            subtitleText = skill.description || '';
            window.renderVocabActivity(materialId, folderId, subfolderId, skillId, subfolder, container);
        }
    }
    else if (skillId && subfolder) {
        const skill = subfolder.skills ? subfolder.skills.find(s => s.id === skillId) : null;
        if (skill) {
            titleText = `${subfolder.name} / ${skill.name}`;
            subtitleText = 'Bài tập thực hành';
            isShowingQuiz = true;
            quizFolderPath = `${folderId}/${subfolderId}/${skillId}`;
        }
    }
    // Level 3: subfolder with vocabTopic -> show activity cards (fullscreen)
    else if (subfolderId && subfolder && subfolder.vocabTopic && subfolder.skills) {
        titleText = subfolder.name;
        subtitleText = 'Chọn hoạt động';
        if (typeof window.renderDictActivities === 'function') {
            window.renderDictActivities(materialId, folderId, subfolderId, subfolder);
        } else {
            let html = '<div class="grid grid-cols-2 sm:grid-cols-3 gap-6">';
            subfolder.skills.forEach(s => {
                html += `
                    <a href="#/material/${materialId}/${folderId}/${subfolderId}/${s.id}" class="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover-bounce flex flex-col items-center justify-center text-center cursor-pointer relative overflow-hidden group" style="background-color: var(--theme-bg-color); min-height: 160px;">
                        <i class="fa-solid ${s.icon || 'fa-gamepad'} text-4xl mb-3 opacity-80" style="color: var(--theme-color);"></i>
                        <span class="relative z-10 text-lg sm:text-xl font-bold transition-transform group-hover:scale-105" style="color: var(--theme-color);">${s.name}</span>
                        ${s.description ? `<span class="text-sm text-slate-500 mt-1">${s.description}</span>` : ''}
                    </a>`;
            });
            html += '</div>';
            container.innerHTML = html;
        }
    }
    // Level 3: subfolder with skills -> show skills list
    else if (subfolderId && subfolder && subfolder.skills) {
        titleText = subfolder.name;
        subtitleText = 'Chọn kỹ năng';
        let html = '<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">';
        subfolder.skills.forEach(s => {
            const icon = s.id === 'listening' ? 'fa-headphones' : s.id === 'full-test' ? 'fa-clipboard-list' : s.id === 'workbook' ? 'fa-pencil' : 'fa-book-open';
            html += `
                <a href="#/material/${materialId}/${folderId}/${subfolderId}/${s.id}" class="aspect-square bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover-bounce flex flex-col items-center justify-center text-center cursor-pointer relative overflow-hidden group" style="background-color: var(--theme-bg-color);">
                    <i class="fa-solid ${icon} text-4xl mb-3 opacity-80" style="color: var(--theme-color);"></i>
                    <span class="relative z-10 text-lg sm:text-xl font-bold transition-transform group-hover:scale-105" style="color: var(--theme-color);">${s.name}</span>
                </a>
            `;
        });
        html += '</div>';
        container.innerHTML = html;
    }
    // Level 3: subfolder with partFilter + assign param -> load assigned exercises directly
    else if (subfolderId && subfolder && subfolder.partFilter && urlParams.has('assign')) {
        titleText = subfolder.name;
        subtitleText = 'Bài tập được giao';
        container.innerHTML = `<div class="text-center py-8"><i class="fa-solid fa-spinner fa-spin text-3xl" style="color: var(--theme-color);"></i><p class="mt-3 text-slate-500">Đang tải bài tập...</p></div>`;
        loadAssignedExercises(materialId, folderId, folder, subfolder, urlParams.get('assign'), container);
    }
    // Level 3: subfolder with partFilter -> show exercise list
    else if (subfolderId && subfolder && subfolder.partFilter) {
        titleText = subfolder.name;
        subtitleText = 'Chọn bài tập';
        container.innerHTML = `<div class="text-center py-8"><i class="fa-solid fa-spinner fa-spin text-3xl" style="color: var(--theme-color);"></i><p class="mt-3 text-slate-500">Đang tải danh sách bài...</p></div>`;
        loadPartExerciseList(materialId, folderId, folder, subfolder, container);
    }
    // Level 3: subfolder without skills -> show quiz directly
    else if (subfolderId && subfolder) {
        titleText = subfolder.name;
        subtitleText = 'Bài tập thực hành';
        isShowingQuiz = true;
        quizFolderPath = `${folderId}/${subfolderId}`;
        currentPartFilter = null;
    }
    // Level 2: folder with ?multi= or ?parts= -> auto load multi quiz
    else if (folderId && folder && folder.subfolders && (urlParams.has('multi') || urlParams.has('parts'))) {
        titleText = folder.name;
        subtitleText = 'Bài tập được giao';
        container.innerHTML = `<div class="text-center py-8"><i class="fa-solid fa-spinner fa-spin text-3xl" style="color: var(--theme-color);"></i><p class="mt-3 text-slate-500" style="font-size:20px">Đang tải bài tập...</p></div>`;
        if (urlParams.has('multi')) {
            const unitIds = urlParams.get('multi').split(',').filter(Boolean);
            selectedUnits = new Set(unitIds);
            openMultiUnitQuiz(materialId, folderId);
        } else {
            const partIds = urlParams.get('parts').split(',').filter(Boolean);
            selectedParts = new Set(partIds);
            openMultiPartQuiz(materialId, folderId);
        }
    }
    // Level 2: I Dictionary folder -> fullscreen view
    else if (folderId && folder && folder.subfolders && folder.isVocab && typeof window.renderDictTopics === 'function') {
        titleText = folder.name;
        subtitleText = 'Chọn chủ đề';
        window.renderDictTopics(materialId, folderId, folder);
    }
    // Level 2: folder with subfolders -> show subfolders
    else if (folderId && folder && folder.subfolders) {
        titleText = folder.name;
        const unitSubs = folder.subfolders.filter(sf => !sf.partFilter);
        const partSubs = folder.subfolders.filter(sf => sf.partFilter);
        const hasBothSections = unitSubs.length > 0 && partSubs.length > 0;
        subtitleText = hasBothSections ? 'Chọn bài kiểm tra' : (partSubs.length > 0 ? 'Chọn dạng bài' : 'Chọn bài kiểm tra');
        let html = '';
        if (unitSubs.length > 1) {
            html += `<div class="flex items-center justify-between mb-4 flex-wrap gap-2">`;
            if (hasBothSections) {
                html += `<h3 class="text-xl font-bold text-slate-700 flex items-center gap-2"><i class="fa-solid fa-book-open" style="color: var(--theme-color);"></i> Theo Unit</h3>`;
            } else {
                html += `<div></div>`;
            }
            html += `<button id="btn-multi-select" onclick="toggleMultiSelect('${materialId}','${folderId}')" class="py-2 px-4 rounded-xl border-2 font-bold transition-all" style="font-size:20px;border-color:var(--theme-color);color:var(--theme-color);background:white;">
                <i class="fa-solid fa-list-check mr-2"></i>Chọn nhiều
            </button>`;
            html += `</div>`;
        } else if (hasBothSections) {
            html += `<h3 class="text-xl font-bold text-slate-700 mb-4 flex items-center gap-2"><i class="fa-solid fa-book-open" style="color: var(--theme-color);"></i> Theo Unit</h3>`;
        }
        html += `<div id="unit-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">`;
        unitSubs.forEach(sf => {
            html += `
                <a href="#/material/${materialId}/${folderId}/${sf.id}" data-unit-id="${sf.id}" class="unit-card aspect-square rounded-3xl p-6 border shadow-sm hover-bounce flex flex-col items-center justify-center text-center cursor-pointer relative overflow-hidden group border-slate-200 bg-slate-50" style="opacity:0.5;">
                    <i class="fa-solid fa-file-lines text-4xl mb-3 opacity-60 unit-card-icon" style="color:#94a3b8;"></i>
                    <span class="relative z-10 text-lg sm:text-xl font-bold transition-transform group-hover:scale-105 unit-card-text" style="color:#94a3b8;">${sf.name}</span>
                </a>
            `;
        });
        html += '</div>';
        html += `<div id="multi-select-bar" class="hidden mt-6 p-4 rounded-2xl border-2 flex items-center justify-between flex-wrap gap-3" style="border-color:var(--theme-color);background:var(--theme-bg-color);">
            <span id="multi-select-count" style="font-size:20px;font-weight:700;color:var(--theme-color);">Đã chọn: 0 unit</span>
            <div class="flex gap-3 flex-wrap">
                <button id="btn-start-multi" onclick="openMultiUnitQuiz('${materialId}','${folderId}')" disabled class="py-3 px-6 text-white font-bold rounded-xl transition-all shadow-lg" style="font-size:20px;background:#22c55e;opacity:0.5;cursor:not-allowed;">
                    <i class="fa-solid fa-play mr-2"></i>Làm bài
                </button>
                <button id="btn-assign-multi" onclick="assignMultiUnit('${materialId}','${folderId}')" disabled class="py-3 px-6 text-white font-bold rounded-xl transition-all shadow-lg" style="font-size:20px;background:var(--theme-color);opacity:0.5;cursor:not-allowed;">
                    <i class="fa-solid fa-share-from-square mr-2"></i>Giao bài
                </button>
            </div>
        </div>`;
        if (partSubs.length > 0) {
            if (partSubs.length > 1) {
                html += `<div class="flex items-center justify-between mt-8 mb-4 flex-wrap gap-2">`;
                if (hasBothSections) {
                    html += `<h3 class="text-xl font-bold text-slate-700 flex items-center gap-2"><i class="fa-solid fa-layer-group" style="color: var(--theme-color);"></i> Theo Part</h3>`;
                } else {
                    html += `<div></div>`;
                }
                html += `<button id="btn-multi-select-part" onclick="toggleMultiSelectPart('${materialId}','${folderId}')" class="py-2 px-4 rounded-xl border-2 font-bold transition-all" style="font-size:20px;border-color:var(--theme-color);color:var(--theme-color);background:white;">
                    <i class="fa-solid fa-list-check mr-2"></i>Chọn nhiều
                </button>`;
                html += `</div>`;
            } else if (hasBothSections) {
                html += `<h3 class="text-xl font-bold text-slate-700 mt-8 mb-4 flex items-center gap-2"><i class="fa-solid fa-layer-group" style="color: var(--theme-color);"></i> Theo Part</h3>`;
            }
            html += `<div id="part-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">`;
            partSubs.forEach(sf => {
                const sfIcon = sf.partFilter.startsWith('Listening') ? 'fa-headphones' : 'fa-book-open';
                html += `
                    <a href="#/material/${materialId}/${folderId}/${sf.id}" data-part-card-id="${sf.id}" class="part-select-card aspect-square bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover-bounce flex flex-col items-center justify-center text-center cursor-pointer relative overflow-hidden group" style="background-color: var(--theme-bg-color);">
                        <i class="fa-solid ${sfIcon} text-4xl mb-3 opacity-80" style="color: var(--theme-color);"></i>
                        <span class="relative z-10 text-lg sm:text-xl font-bold transition-transform group-hover:scale-105" style="color: var(--theme-color);">${sf.name}</span>
                        <span class="part-count-badge text-sm text-slate-400 mt-1" data-part-id="${sf.id}"><i class="fa-solid fa-spinner fa-spin"></i></span>
                    </a>
                `;
            });
            html += '</div>';
            html += `<div id="multi-select-bar-part" class="hidden mt-6 p-4 rounded-2xl border-2 flex items-center justify-between flex-wrap gap-3" style="border-color:var(--theme-color);background:var(--theme-bg-color);">
                <span id="multi-select-count-part" style="font-size:20px;font-weight:700;color:var(--theme-color);">Đã chọn: 0 part</span>
                <div class="flex gap-3 flex-wrap">
                    <button id="btn-start-multi-part" onclick="openMultiPartQuiz('${materialId}','${folderId}')" disabled class="py-3 px-6 text-white font-bold rounded-xl transition-all shadow-lg" style="font-size:20px;background:#22c55e;opacity:0.5;cursor:not-allowed;">
                        <i class="fa-solid fa-play mr-2"></i>Làm bài
                    </button>
                    <button id="btn-assign-multi-part" onclick="assignMultiPart('${materialId}','${folderId}')" disabled class="py-3 px-6 text-white font-bold rounded-xl transition-all shadow-lg" style="font-size:20px;background:var(--theme-color);opacity:0.5;cursor:not-allowed;">
                        <i class="fa-solid fa-share-from-square mr-2"></i>Giao bài
                    </button>
                </div>
            </div>`;
        }
        container.innerHTML = html;
        checkUnitContent(materialId, folderId, unitSubs);
        if (partSubs.length > 0) {
            loadPartCounts(materialId, folderId, folder);
        }
    }
    // Level 2: folder without subfolders -> show quiz directly
    else if (folderId && folder) {
        titleText = folder.name;
        subtitleText = 'Bài tập thực hành';
        isShowingQuiz = true;
        quizFolderPath = folderId;
    }
    // Level 1: no folders -> show quiz
    else if (!material.folders || material.folders.length === 0) {
        subtitleText = 'Bài tập thực hành';
        isShowingQuiz = true;
        quizFolderPath = '';
    }
    // Level 1: show folder list
    else {
        let html = '<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">';
        material.folders.forEach(f => {
            const fIcon = 'fa-folder-open';
            html += `
                <a href="#/material/${material.id}/${f.id}" class="aspect-square bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover-bounce flex flex-col items-center justify-center text-center cursor-pointer relative overflow-hidden group" style="background-color: var(--theme-bg-color);">
                    <i class="fa-solid ${fIcon} text-4xl mb-3 opacity-80" style="color: var(--theme-color);"></i>
                    <span class="relative z-10 text-lg sm:text-xl font-bold transition-transform group-hover:scale-105" style="color: var(--theme-color);">${f.name}</span>
                </a>
            `;
        });
        html += '</div>';
        container.innerHTML = html;
    }

    if (isShowingQuiz) {
        container.innerHTML = `
            <div class="text-center py-12 px-4 bg-slate-50 rounded-3xl border border-slate-100 shadow-inner">
                <div class="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-5xl shadow-sm hover-bounce" style="color: var(--theme-color);">
                    <i class="fa-solid fa-gamepad"></i>
                </div>
                <h3 class="text-2xl sm:text-3xl font-bold text-slate-800 mb-3">Sẵn sàng làm bài?</h3>
                <p class="text-slate-500 mb-8 max-w-md mx-auto">Bài tập được thiết kế giao diện toàn màn hình, giúp bạn tập trung tối đa và dễ dàng theo dõi tiến độ.</p>

                <button onclick="openFullscreenQuiz('${titleText.replace(/'/g, "\\'")}', '${material.id}', '${quizFolderPath}')" class="py-4 px-10 text-white font-bold text-lg rounded-2xl hover:opacity-90 transition-all shadow-lg hover-bounce inline-flex items-center gap-3" style="background-color: var(--theme-color);">
                    <span>Bắt đầu làm bài ngay</span>
                    <i class="fa-solid fa-arrow-right"></i>
                </button>
            </div>
        `;
    }

    document.getElementById('detail-title').innerText = titleText;
    document.getElementById('detail-subtitle').innerText = subtitleText;

    const teacherTools = document.getElementById('teacher-tools');

    if (isLoggedIn) {
        teacherTools.classList.remove('hidden');
        backBtn.style.display = 'flex';
    } else {
        teacherTools.classList.add('hidden');
        backBtn.style.display = 'none';
    }
}

// --- Phạm vi link của học sinh ---
// Học sinh (chưa đăng nhập mã giáo viên) chỉ được mở link được giao và các trang bên trong nó.
// Mỗi link mở lần đầu được nhớ trên máy (localStorage). Sửa link để đi lên thư mục cha của một
// link đã nhận -> bị chặn và đưa về lại link đó. Một link mới khác hẳn (bài giao sau) vẫn mở được.
const STUDENT_SCOPE_KEY = 'elm_student_shared_links';
// --- Only two ways in (teacher's rule) ---
// 1. the teacher logs in on the home page with the teacher code;
// 2. a student opens a link the teacher shared. Every share button adds a hidden code ?k=... made
//    from the exact link, so a link a student types or edits (a parent page, another test, a
//    changed query) has no valid code and is refused. Pages inside the shared link (e.g. a test
//    opened from a shared unit page) open while the same code is in the address.
// Links shared before this change have no code and no longer open for students.
const SHARE_SALT = [108, 119, 108, 45, 50, 48, 50, 54, 45, 115, 104, 97, 114, 101].map(c => String.fromCharCode(c)).join('');
function shareHash(str) {   // two 32-bit FNV-1a rounds → ~12 base36 characters
    let h1 = 0x811c9dc5, h2 = 0x01000193 ^ 0x5bd1e995;
    const t = SHARE_SALT + '|' + str;
    for (let i = 0; i < t.length; i++) {
        const c = t.charCodeAt(i);
        h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
        h2 = Math.imul(h2 ^ c, 0x5bd1e995) >>> 0; h2 ^= h2 >>> 13;
    }
    return h1.toString(36) + (h2 >>> 0).toString(36);
}
// What a code signs: the hash route (without k) for app pages, or the dict value for Vocabulary links
function shareTarget(hash, search) {
    hash = hash || ''; search = (search || '').replace(/^\?/, '');
    if (hash.startsWith('#/material/') || hash.startsWith('#/a/')) return hash;
    const m = search.match(/(?:^|&)dict=([^&]*)/);
    return m ? 'dict:' + m[1] : null;
}
function shareCodeOf(search) { const m = (search || '').match(/[?&]k=([a-z0-9]+)/); return m ? m[1] : ''; }
// Adds the code to a link that is about to be shared (removes an old code first)
function signShareLink(url) {
    url = String(url);
    const hi = url.indexOf('#');
    let before = hi >= 0 ? url.slice(0, hi) : url, hash = hi >= 0 ? url.slice(hi) : '';
    const qi = before.indexOf('?');
    let base = qi >= 0 ? before.slice(0, qi) : before;
    let query = qi >= 0 ? before.slice(qi + 1).split('&').filter(kv => kv && !/^k=/.test(kv)).join('&') : '';
    const target = shareTarget(hash, query);
    if (!target) return url;
    return base + '?k=' + shareHash(target) + (query ? '&' + query : '') + hash;
}
window.signShareLink = signShareLink;

function studentScopeActive() { return !isLoggedIn && !isTeacherMode; }
// Each shared link the student opened: { k: code, s: [steps], u: 'the link as opened' }
function readScopeRoots() { try { const v = JSON.parse(localStorage.getItem(STUDENT_SCOPE_KEY) || '[]'); return Array.isArray(v) ? v.filter(x => x && x.k && Array.isArray(x.s)) : []; } catch (e) { return []; } }
function saveScopeRoots(list) { try { localStorage.setItem(STUDENT_SCOPE_KEY, JSON.stringify(list.slice(-60))); } catch (e) {} }
// A link as a list of steps: material / folder / subfolder / skill, plus one extra step for a
// selection query (?assign=, ?selection=, ?multi=, ?parts=) so the plain folder page counts as its parent.
function linkSteps(hash, search) {
    hash = hash || ''; search = search || '';
    let path = '', query = '';
    if (hash.startsWith('#/a/')) {
        const info = decodeAssign(hash.slice(4));
        if (!info) return null;
        path = [info.materialId, info.folderId, info.subfolderId].join('/'); query = 'assign=' + info.assign;
    } else if (hash.startsWith('#/material/')) {
        const rest = hash.slice('#/material/'.length).split('?');
        path = rest[0]; query = rest[1] || '';
    } else if (/[?&]dict=/.test(search)) {
        try {
            const p = {};
            atob(search.split('dict=')[1].split('&')[0]).split('&').forEach(kv => { const i = kv.indexOf('='); p[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); });
            const levelToFolder = { 'pre-a1-starters': 'starters', 'a1-movers': 'movers', 'a2-flyers': 'flyers', 'a2-key': 'a2-key' };
            path = ['vocabulary', levelToFolder[p.mat] || p.mat, p.topic, p.act].join('/');
        } catch (e) { return null; }
    } else return null;
    const steps = path.split('/').map(x => decodeURIComponent(x)).filter(Boolean);
    const sel = (query.match(/(?:^|&)(assign|selection|multi|parts)=[^&]*/) || [])[0];
    if (sel) steps.push('?' + sel.replace(/^&/, ''));
    return steps;
}
const isPrefixOf = (a, b) => a.length <= b.length && a.every((x, i) => x === b[i]);
// true = may open. Pages that are not app pages (home = login, dashboard) are always allowed.
function checkStudentScope(hash, search, remember) {
    checkStudentScope.blockedFor = null;
    if (!studentScopeActive()) return true;
    const target = shareTarget(hash, search);
    if (!target) return true;
    const k = shareCodeOf(search);
    const roots = readScopeRoots();
    const steps = linkSteps(hash, search);
    if (k && k === shareHash(target)) {          // the shared link itself
        if (remember && steps) {
            const rest = roots.filter(r => r.k !== k);
            rest.push({ k: k, s: steps, u: window.location.search + window.location.hash });
            saveScopeRoots(rest);
        }
        return true;
    }
    const root = k ? roots.find(r => r.k === k) : null;
    if (root && steps && steps.length > root.s.length && isPrefixOf(root.s, steps)) return true;   // a page inside it
    checkStudentScope.blockedFor = root || null;
    return false;
}
window.studentMayOpen = function (hash) { return checkStudentScope(hash, window.location.search, false); };
// Where a refused student goes: back to the shared link of this code, else the home page (login)
function scopeReturnUrl() {
    const root = checkStudentScope.blockedFor;
    return root && root.u ? root.u : '#/';
}

// --- Router (Quản lý chuyển trang bằng URL Hash) ---
// Giúp tạo ra các link duy nhất cho từng bài tập
function handleRouting() {
    if (isExamMode && !ftSubmitted && !isTeacherMode) {
        const ftView = document.getElementById('view-fulltest');
        if (ftView && ftView.classList.contains('active')) {
            history.pushState(null, '', '#/exam');
            return;
        }
    }
    const hash = window.location.hash || '#/';
    window.ketAuthenticPending = false;

    // Học sinh: không được mở thư mục cha của link đã được giao
    if (!checkStudentScope(hash, window.location.search, true)) {
        const back = scopeReturnUrl();
        if (back.indexOf('dict=') >= 0) { window.location.replace(window.location.pathname + back); return; }   // Vocabulary link: reload it
        history.replaceState(null, '', window.location.pathname + (back === '#/' ? '' : back.split('#')[0]) + '#' + (back.split('#')[1] || '/'));
        handleRouting();
        // shown after the page is drawn again (some pages close open popups while drawing)
        const toHome = back === '#/';
        setTimeout(() => Swal.fire({ icon: 'warning', title: 'Không mở được trang này', html: '<p style="font-size:20px">Em chỉ được mở đúng link bài tập mà thầy cô đã gửi.</p>', confirmButtonText: toHome ? 'Về trang chủ' : 'Quay lại bài tập', allowOutsideClick: false }), 400);
        return;
    }

    // Ẩn tất cả view trước khi hiển thị view mới
    document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));

    if (hash.startsWith('#/a/')) {
        const token = hash.replace('#/a/', '');
        const info = decodeAssign(token);
        if (!info || !info.assign) {
            Swal.fire({ icon: 'error', title: 'Link không hợp lệ', text: 'Link bài tập này không đúng hoặc đã bị thay đổi.', confirmButtonColor: '#20a1a0' });
        } else {
            const path = `${info.materialId}/${info.folderId}/${info.subfolderId}?assign=${info.assign}`;
            renderDetail(path);
            viewDetail.classList.add('active');
            if (isLoggedIn) mainNav.classList.remove('hidden');
            else mainNav.classList.add('hidden');
        }
        return;
    }
    else if (hash.startsWith('#/material/')) {
        // Route: Chi tiết tài liệu hoặc thư mục
        const path = hash.replace('#/material/', '');
        renderDetail(path);
        viewDetail.classList.add('active');

        // Hiển thị Navbar nếu là giáo viên, ẩn nếu là học sinh
        if (isLoggedIn) mainNav.classList.remove('hidden');
        else mainNav.classList.add('hidden');
    }
    else if (hash === '#/dashboard') {
        // Route: Bảng điều khiển chọn tài liệu (Bắt buộc phải đăng nhập)
        if (!isLoggedIn) {
            window.location.hash = '#/';
            return;
        }
        renderDashboard();
        viewDashboard.classList.add('active');
        mainNav.classList.remove('hidden');
    }
    else {
        // Assignment link từ I Dictionary: bypass login
        if (window.location.search.indexOf('dict=') !== -1) {
            mainNav.classList.add('hidden');
            return;
        }
        // Route mặc định: Màn hình đăng nhập
        if (isLoggedIn) {
            window.location.hash = '#/dashboard';
            return;
        }
        viewLogin.classList.add('active');
        mainNav.classList.add('hidden');
    }
}

// --- Xử lý sự kiện Đăng nhập ---
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const codeInput = document.getElementById('teacher-code').value;

    if (codeInput === TEACHER_CODE) {
        isLoggedIn = true;
        sessionStorage.setItem('elm_teacher_logged_in', 'true');
        document.getElementById('teacher-code').value = '';

        Swal.fire({
            title: 'Thành công!',
            text: 'Chào mừng giáo viên đăng nhập.',
            icon: 'success',
            timer: 1500,
            showConfirmButton: false,
            confirmButtonColor: '#20a1a0'
        }).then(() => {
            window.location.hash = '#/dashboard';
        });
    } else {
        Swal.fire({
            title: 'Lỗi!',
            text: 'Mã giáo viên không chính xác.',
            icon: 'error',
            confirmButtonColor: '#20a1a0'
        });
    }
});

// --- Xử lý sự kiện Đăng xuất ---
document.getElementById('logout-btn').addEventListener('click', function() {
    Swal.fire({
        title: 'Đăng xuất?',
        text: 'Bạn có chắc chắn muốn thoát khỏi hệ thống?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#20a1a0',
        cancelButtonColor: '#ef4444',
        confirmButtonText: 'Đăng xuất',
        cancelButtonText: 'Hủy'
    }).then((result) => {
        if (result.isConfirmed) {
            isLoggedIn = false;
            isTeacherMode = false;
            sessionStorage.removeItem('elm_teacher_logged_in');
            sessionStorage.removeItem('elm_teacher_mode');
            window.location.hash = '#/';
        }
    });
});

// --- Hàm Copy Link dành cho giáo viên để gửi cho học sinh ---
async function copyCurrentLink() {
    const currentUrl = window.location.href;
    const hash = window.location.hash || '';
    const isFullTest = hash.includes('/full-test');

    let finalUrl = currentUrl;
    if (isFullTest) {
        const matColor = getMaterialColor();
        const { value, isDismissed } = await Swal.fire({
            html: `<div style="text-align:center;padding:10px 0">
                <div style="font-size:24px;font-weight:800;color:#1e293b;margin-bottom:6px">Chọn chế độ cho link</div>
                <div style="font-size:20px;color:#64748b;margin-bottom:20px">Học sinh sẽ làm bài ở chế độ nào?</div>
                <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap" id="copy-mode-cards">
                    <label style="cursor:pointer;flex:1;min-width:180px;max-width:220px">
                        <input type="radio" name="copy-mode" value="practice" style="display:none" checked>
                        <div class="copy-mode-card" style="border:3px solid #e2e8f0;border-radius:20px;padding:20px 16px;text-align:center;transition:all 0.2s;background:white">
                            <div style="width:56px;height:56px;border-radius:16px;background:linear-gradient(135deg,#dbeafe,#bfdbfe);display:flex;align-items:center;justify-content:center;margin:0 auto 12px">
                                <i class="fa-solid fa-dumbbell" style="font-size:24px;color:#3b82f6"></i>
                            </div>
                            <div style="font-size:20px;font-weight:700;color:#1e293b">Luyện tập</div>
                            <div style="font-size:20px;color:#64748b;margin-top:4px">Không giới hạn thời gian</div>
                        </div>
                    </label>
                    <label style="cursor:pointer;flex:1;min-width:180px;max-width:220px">
                        <input type="radio" name="copy-mode" value="exam" style="display:none">
                        <div class="copy-mode-card" style="border:3px solid #e2e8f0;border-radius:20px;padding:20px 16px;text-align:center;transition:all 0.2s;background:white">
                            <div style="width:56px;height:56px;border-radius:16px;background:linear-gradient(135deg,#fee2e2,#fecaca);display:flex;align-items:center;justify-content:center;margin:0 auto 12px">
                                <i class="fa-solid fa-graduation-cap" style="font-size:24px;color:#ef4444"></i>
                            </div>
                            <div style="font-size:20px;font-weight:700;color:#1e293b">Phòng thi ảo</div>
                            <div style="font-size:20px;color:#64748b;margin-top:4px">Có giới hạn thời gian</div>
                        </div>
                    </label>
                </div>
            </div>`,
            confirmButtonText: '<i class="fa-solid fa-copy" style="margin-right:6px"></i> Copy link',
            confirmButtonColor: matColor,
            showCancelButton: true,
            cancelButtonText: 'Huỷ',
            width: 520,
            didOpen: () => {
                const cards = document.querySelectorAll('#copy-mode-cards .copy-mode-card');
                const radios = document.querySelectorAll('input[name="copy-mode"]');
                function updateCards() {
                    radios.forEach((r, i) => {
                        cards[i].style.borderColor = r.checked ? matColor : '#e2e8f0';
                        cards[i].style.boxShadow = r.checked ? '0 0 0 1px ' + matColor : 'none';
                    });
                }
                radios.forEach(r => r.addEventListener('change', updateCards));
                updateCards();
            },
            preConfirm: () => {
                const checked = document.querySelector('input[name="copy-mode"]:checked');
                return checked ? checked.value : 'practice';
            }
        });
        if (isDismissed) return;
        const base = window.location.origin + window.location.pathname + hash.split('?')[0];
        finalUrl = base + '?mode=' + (value || 'practice');
    }

    finalUrl = signShareLink(finalUrl);   // hidden code: students can open only this exact link
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(finalUrl).then(showCopySuccess);
    } else {
        let textArea = document.createElement("textarea");
        textArea.value = finalUrl;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            showCopySuccess();
        } catch (err) {
            Swal.fire('Lỗi', 'Không thể copy link tự động.', 'error');
        }
        textArea.remove();
    }
}

function showCopySuccess() {
    const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 2000,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
        }
    });
    Toast.fire({
        icon: 'success',
        title: 'Đã copy link bài tập thành công!'
    });
}

// --- LOGIC GIAO DIỆN LÀM BÀI FULL SCREEN (QUIZ) ---
let currentQuizTheme = '#20a1a0';
let currentMaterialId = '';
let currentPartFilter = null;
let quizData = [];
let userAnswers = {};
let activeQ = 0;
let quizSubmitted = false;
let quizStartTime = null;
let quizTitle = '';
let fullTestMode = false;
let fullTestReadingData = null;
let fullTestReadingTitle = '';
let fullTestListeningScore = null;

const RESULTS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbye9ZIMhvURVtKNpRCvHnViw-VkQlAVPfeeaOXYkEV_3v7d47I09nL8XfJEqpfvNw6A3A/exec';

// British / American spelling: both are right in every typed answer (colour = color, centre = center,
// programme = program, grey = gray …). Both sides of a comparison are turned into the US form.
const UK_US_SPELLING = {'aeroplane':'airplane','aeroplanes':'airplanes','ageing':'aging','aluminium':'aluminum','analogue':'analog','analyse':'analyze','analysed':'analyzed','apologise':'apologize','apologised':'apologized','armour':'armor','axe':'ax','behaviour':'behavior','calibre':'caliber','cancelled':'canceled','cancelling':'canceling','catalogue':'catalog','centimetre':'centimeter','centimetres':'centimeters','centre':'center','centres':'centers','cheque':'check','cheques':'checks','chilli':'chili','chillies':'chilies','colour':'color','coloured':'colored','colourful':'colorful','colours':'colors','cosy':'cozy','criticise':'criticize','defence':'defense','dialogue':'dialog','disc':'disk','discs':'disks','doughnut':'donut','doughnuts':'donuts','draught':'draft','enrol':'enroll','enrolment':'enrollment','favourite':'favorite','favourites':'favorites','fibre':'fiber','finalise':'finalize','flavour':'flavor','flavours':'flavors','fuelled':'fueled','fulfil':'fulfill','gaol':'jail','gramme':'gram','grammes':'grams','grey':'gray','greys':'grays','harbour':'harbor','honour':'honor','humour':'humor','instalment':'installment','jewellery':'jewelry','judgement':'judgment','kerb':'curb','kilogramme':'kilogram','kilogrammes':'kilograms','kilometre':'kilometer','kilometres':'kilometers','labelled':'labeled','labelling':'labeling','labour':'labor','licence':'license','licences':'licenses','litre':'liter','litres':'liters','lustre':'luster','manoeuvre':'maneuver','maths':'math','meagre':'meager','memorise':'memorize','memorised':'memorized','metre':'meter','metres':'meters','millimetre':'millimeter','millimetres':'millimeters','modelled':'modeled','modelling':'modeling','mould':'mold','mouldy':'moldy','moustache':'mustache','mum':'mom','mummy':'mommy','mums':'moms','neighbour':'neighbor','neighbourhood':'neighborhood','neighbours':'neighbors','odour':'odor','offence':'offense','omelette':'omelet','omelettes':'omelets','organisation':'organization','organise':'organize','organised':'organized','organising':'organizing','paralyse':'paralyze','parlour':'parlor','personalise':'personalize','plough':'plow','practise':'practice','practised':'practiced','practising':'practicing','pretence':'pretense','programme':'program','programmes':'programs','pyjama':'pajama','pyjamas':'pajamas','quarrelled':'quarreled','realise':'realize','realised':'realized','realising':'realizing','recognise':'recognize','recognised':'recognized','rumour':'rumor','sabre':'saber','savoury':'savory','sceptical':'skeptical','signalled':'signaled','skilful':'skillful','socialise':'socialize','sombre':'somber','specialise':'specialize','spectre':'specter','storey':'story','storeys':'stories','sulphur':'sulfur','summarise':'summarize','sympathise':'sympathize','theatre':'theater','theatres':'theaters','tonne':'ton','tonnes':'tons','travelled':'traveled','traveller':'traveler','travellers':'travelers','travelling':'traveling','tyre':'tire','tyres':'tires','vapour':'vapor','wilful':'willful','woollen':'woolen','yoghurt':'yogurt','yoghurts':'yogurts'};
function ukUsCanon(s) { return String(s == null ? '' : s).replace(/[A-Za-z]+/g, w => { const l = w.toLowerCase(); return UK_US_SPELLING[l] || l; }); }
window.ukUsCanon = ukUsCanon;

function isMultipleChoiceOnlyTest(data) {
    const choiceTypes = new Set(['multiple-choice-abc', 'conversation-choice', 'grammar-cloze', 'reading-match-persons']);
    return Array.isArray(data.parts) && data.parts.length > 0 &&
        data.parts.every(part => choiceTypes.has(part.type));
}

// Every Reading / Listening / Full Test result goes to the online-exercises Apps Script (same URL as
// MOET, Listening Dictation, Vocabulary): Reading → Sheet 1 "READING", Listening → Sheet 2 "LISTENING",
// a Full Test → one row in each. Writing and Speaking answers go to Sheets 3 / 4 (sendWritingToSheet).
const partsForSheet = list => (list || []).filter(p => p && p.total > 0).map(p => ({
    // "Test 48 · Listening Part 1" → "Part 1", so every test fills the same Part columns
    title: String(p.title || '').replace(/<[^>]*>/g, '').replace(/\u2011/g, '-').replace(/\s*\(Q[^)]*\)\s*$/, '')
        .replace(/^.*?·\s*/, '').replace(/^(?:Reading|Listening)\s+(?=Part\b)/i, '').trim(),
    correct: p.correct != null ? p.correct : p.score, total: p.total
}));
function sendResultToSlides({ skill, score = null, total = null, listeningCorrect = null, listeningTotal = null, readingCorrect = null, readingTotal = null, durationSeconds, testTitle, eventType = 'result', lisParts = null, readParts = null, grade = '', scaleScore = '', lisGrade = null, readGrade = null }) {
    const examNames = { 'pre-a1-starters': 'STARTERS', 'a1-movers': 'MOVERS', 'a2-flyers': 'FLYERS', 'a2-key': 'KET' };
    const examName = examNames[currentMaterialId];
    if (!currentStudent || isTeacherMode || !examName) return;
    if (isGapFillingTest()) { if (eventType === 'result') sendGapFillingResult({ score, total, durationSeconds, testTitle }); return; }
    if (eventType !== 'result') return;
    const sk = String(skill || '').toLowerCase();
    if (sk !== 'full test' && sk !== 'listening' && !readParts) readParts = lastReadingPartScores;
    const gradeOf = c => c == null ? null : (typeof c === 'object' ? { label: c.label, scale: c.scale } : null);
    // text/plain avoids a CORS preflight; Apps Script receives the JSON in e.postData.contents.
    fetch(ONLINE_RESULTS_URL, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        // No "category": the script routes by examName + skill, so the old script (v5) still takes the
        // row until the new one (v6, 8 tabs) is deployed; v6 puts it in READING / LISTENING / both.
        body: JSON.stringify({
            examName,
            skill,
            kind: sk === 'quiz' ? 'Trắc nghiệm' : sk === 'full test' ? 'Full Test' : (skill || ''),
            authentic: !!authenticGrading,
            name: currentStudent.name,
            englishName: currentStudent.englishName || '',
            className: currentStudent.class,
            studentCode: currentStudent.code || '',
            testTitle,
            score, total,
            listeningCorrect, listeningTotal, readingCorrect, readingTotal,
            lisParts: partsForSheet(lisParts), readParts: partsForSheet(readParts),
            grade, scaleScore,
            lisGrade: gradeOf(lisGrade), readGrade: gradeOf(readGrade),
            durationSeconds,
            eventType,
            violationCount: tabSwitchCount >= MAX_TAB_SWITCHES ? tabSwitchCount : 0,
            autoSubmitted: !!forceAutoSubmit,
            cheat: cheatReport()
        })
    }).catch(error => console.error('Không gửi được kết quả:', error));
}

// Listening Dictation (A2 Key, folder id 'gap-filling') results go to Sheet 2 of the online-exercises file.
// Per-part scores of the last submitted reading-flow test ({title, correct, total}), sent with the result.
let lastReadingPartScores = null;
function partScoresForSheet() {
    return (lastReadingPartScores || []).filter(p => p.total > 0).map(p => ({
        title: String(p.title || '').replace(/\u2011/g, '-').replace(/\s*\(Q[^)]*\)\s*$/, '').trim(),
        correct: p.correct, total: p.total
    }));
}
const GAP_FILLING_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbz57RFpWkdt2yBxuFpraPi8EQ7DTrGU5Ep3QObp_FBksyDYK_mqP92sQyyjt9eiwwLDjQ/exec';
const ONLINE_RESULTS_URL = GAP_FILLING_WEB_APP_URL;   // the one online-exercises script (all 8 result tabs)
function isGapFillingTest() {
    return currentMaterialId === 'a2-key' && !!readingData && Array.isArray(readingData.parts) && readingData.parts.some(p => p.type === 'listening-gap');
}
function sendGapFillingResult({ score, total, durationSeconds, testTitle }) {
    if (!currentStudent || isTeacherMode || !GAP_FILLING_WEB_APP_URL) return;
    const parts = partScoresForSheet();
    fetch(GAP_FILLING_WEB_APP_URL, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
            examName: 'KET',
            category: 'GAP_FILLING',
            name: currentStudent.name,
            englishName: currentStudent.englishName || '',
            className: currentStudent.class,
            studentCode: currentStudent.code || '',
            testTitle,
            score,
            total,
            parts,
            durationSeconds,
            eventType: 'result',
            violationCount: tabSwitchCount >= MAX_TAB_SWITCHES ? tabSwitchCount : 0,
            autoSubmitted: !!forceAutoSubmit,
            cheat: cheatReport()
        })
    }).catch(error => console.error('Không gửi được kết quả Listening Dictation:', error));
}

// Old separate Writing / Speaking scripts (no longer used: Writing and Speaking now go to Sheets 3 / 4 of ONLINE_RESULTS_URL)
const WRITING_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbxUH3zZS1eTTQiMzRYCkNP4hGKv5d-yl_mCzvYJolFe1S_iBTBg0_tWAgfzmGzU1Mh-yQ/exec';
const SPEAKING_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbyxfUjomAK4MXX5SwTzP8vf0-edZSQXrvdzI24prOjLr0wOpYNlxEt7BhNoSBQgBVO6lQ/exec';

// Writing → Sheet 3 "WRITING", Speaking → Sheet 4 "SPEAKING" of the online-exercises script
// (one row per Part: the text the student wrote / the answer to each speaking question).
// Speaking Parts are free-writing Parts whose title says "Speaking"; every other free-writing /
// picture-story-write Part is Writing.
const isSpeakingPart = part => part && part.type === 'free-writing' && /speaking/i.test(part.title || '');
function postWritingSpeaking(category, testTitle, entries, timeStr) {
    if (!currentStudent || isTeacherMode || !entries.length) return;
    const examNames = { 'pre-a1-starters': 'STARTERS', 'a1-movers': 'MOVERS', 'a2-flyers': 'FLYERS', 'a2-key': 'KET', 'moet': 'MOET' };
    fetch(ONLINE_RESULTS_URL, {
        method: 'POST', mode: 'no-cors', keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
            category,
            examName: examNames[currentMaterialId] || String(currentMaterialId || '').toUpperCase(),
            name: currentStudent.name, englishName: currentStudent.englishName || '',
            className: currentStudent.class, studentCode: currentStudent.code || '',
            testTitle, duration: timeStr || '',
            entries,
            cheat: cheatReport(), autoSubmitted: !!forceAutoSubmit
        })
    }).catch(error => console.error('Không gửi được bài ' + category + ':', error));
}
const wordCount = t => String(t || '').split(/\s+/).filter(Boolean).length;
function sendSpeakingToSheet(testTitle, parts, answers, timeStr) {
    const entries = [];
    parts.forEach((part, i) => {
        if (!isSpeakingPart(part) || !part.items) return;
        const ans = Array.isArray(answers[i]) ? answers[i] : [];
        const qa = part.items.map((item, j) => ({ question: item.question || '', answer: String(ans[j] || '').trim() }));
        entries.push({ part: String(part.title || '').replace(/<[^>]*>/g, ''), answered: qa.filter(x => x.answer).length, total: qa.length, qa });
    });
    postWritingSpeaking('SPEAKING', testTitle, entries, timeStr);
}
function sendWritingToSheet(testTitle, parts, answers, timeStr) {
    const entries = [];
    parts.forEach((part, i) => {
        if (part.type !== 'picture-story-write' && (part.type !== 'free-writing' || isSpeakingPart(part))) return;
        const ans = answers[i];
        const text = (Array.isArray(ans) ? ans.filter(a => typeof a === 'string' && a.trim()).join('\n\n') : String(ans || '')).trim();
        entries.push({ part: String(part.title || '').replace(/<[^>]*>/g, ''), words: wordCount(text), minWords: Number(part.minWords) || '', text });
    });
    postWritingSpeaking('WRITING', testTitle, entries, timeStr);
}

const shieldThresholds = {
    'pre-a1-starters': {
        reading: [{ shields: 5, score: 21 }, { shields: 4, score: 19 }, { shields: 3, score: 16 }, { shields: 2, score: 13 }],
        listening: [{ shields: 5, score: 18 }, { shields: 4, score: 16 }, { shields: 3, score: 13 }, { shields: 2, score: 11 }]
    },
    'a1-movers': {
        reading: [{ shields: 5, score: 33 }, { shields: 4, score: 29 }, { shields: 3, score: 24 }, { shields: 2, score: 18 }],
        listening: [{ shields: 5, score: 21 }, { shields: 4, score: 18 }, { shields: 3, score: 14 }, { shields: 2, score: 11 }]
    },
    'a2-flyers': {
        reading: [{ shields: 5, score: 42 }, { shields: 4, score: 36 }, { shields: 3, score: 30 }, { shields: 2, score: 24 }],
        listening: [{ shields: 5, score: 23 }, { shields: 4, score: 20 }, { shields: 3, score: 17 }, { shields: 2, score: 14 }]
    }
};

function getShields(materialId, skillType, score) {
    const thresholds = shieldThresholds[materialId];
    if (!thresholds) return 0;
    const levels = thresholds[skillType];
    if (!levels) return 0;
    for (const level of levels) {
        if (score >= level.score) return level.shields;
    }
    return 1;
}

function renderShieldIcons(count) {
    let html = '';
    for (let i = 0; i < 5; i++) {
        if (i < count) html += '<i class="fa-solid fa-shield" style="color:#f59e0b;font-size:28px;margin:0 2px;"></i>';
        else html += '<i class="fa-solid fa-shield" style="color:#e2e8f0;font-size:28px;margin:0 2px;"></i>';
    }
    return html;
}

function getMaterialDisplayName() {
    const m = materialsData.find(x => x.id === currentMaterialId);
    return m ? m.name : '';
}
function getMaterialColor() {
    const m = materialsData.find(x => x.id === currentMaterialId);
    return m ? m.color : '#20a1a0';
}

function buildResultCard({ testTitle, skillLabel, partScores, totalScore, totalMax, pct, shields, studentName, studentEng, studentClass, timeStr, reviewBtnId, saveBtnId, writingBtnId, ketGrade }) {
    // KET Authentic Tests: the grade decides the review (none / own answers / answers + audio script)
    const reviewLocked = ketGrade ? (!isTeacherMode && ketGrade.review === 'none') : (!isTeacherMode && pct < 80);
    const matName = getMaterialDisplayName();
    const matColor = getMaterialColor();
    const totalColor = pct >= 80 ? '#22c55e' : pct >= 50 ? '#eab308' : '#ef4444';
    const emoji = pct >= 80 ? '🎉' : pct >= 50 ? '👍' : '💪';
    const ringPct = Math.min(pct, 100);
    const circumference = 2 * Math.PI * 54;
    const offset = circumference - (ringPct / 100) * circumference;

    const shownParts = partScores.filter(ps => ps.total > 0);
    const compactRows = shownParts.length > 4;
    const splitTable = shownParts.length > 8;
    let partRows = shownParts.map(ps => {
        const pp = Math.round(((ps.correct ?? ps.score) / ps.total) * 100);
        const c = pp >= 80 ? '#22c55e' : pp >= 50 ? '#f59e0b' : '#ef4444';
        return `<tr style="border-bottom:1px solid #f1f5f9">
            <td class="rc-td" style="padding:${compactRows ? '7px 14px' : '14px 20px'};font-weight:600;color:#334155;font-size:20px">${ps.title}</td>
            <td class="rc-td rc-score" style="padding:${compactRows ? '7px 14px' : '14px 20px'};text-align:center;font-weight:700;color:#1e293b;font-size:20px;white-space:nowrap;--rc-c:${c}">${ps.correct ?? ps.score} / ${ps.total}</td>
            <td class="rc-td rc-pct" style="padding:${compactRows ? '7px 14px' : '14px 20px'};text-align:center;white-space:nowrap"><span class="rc-badge" style="background:${c};color:white;padding:${compactRows ? '3px 12px' : '5px 16px'};border-radius:20px;font-weight:700;font-size:20px">${pp}%</span></td>
        </tr>`;
    });
    // Many parts (e.g. 13 dictation tabs): two tables side by side on wide screens
    const tableHtml = rows => `<table style="width:100%;border-collapse:collapse;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0">
                    <thead><tr style="background:linear-gradient(135deg,#f8fafc,#f1f5f9)">
                        <th class="rc-th" style="padding:10px 14px;text-align:left;color:#475569;font-size:20px;text-transform:uppercase;letter-spacing:1px;font-weight:700;white-space:nowrap">Phần</th>
                        <th class="rc-th" style="padding:10px 14px;text-align:center;color:#475569;font-size:20px;text-transform:uppercase;letter-spacing:1px;font-weight:700;white-space:nowrap">Điểm</th>
                        <th class="rc-th rc-pct" style="padding:10px 14px;text-align:center;color:#475569;font-size:20px;text-transform:uppercase;letter-spacing:1px;font-weight:700">%</th>
                    </tr></thead>
                    <tbody>${rows.join('')}</tbody>
                </table>`;
    const half = Math.ceil(partRows.length / 2);
    const tablesHtml = splitTable
        ? `<div class="rc-split" style="display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start">${tableHtml(partRows.slice(0, half))}${tableHtml(partRows.slice(half))}</div>`
        : tableHtml(partRows);

    return `
    <div id="result-card" style="font-family:Inter,sans-serif;text-align:left;max-width:1020px;margin:0 auto;display:flex;flex-direction:column;padding:10px">
        <div style="background:linear-gradient(135deg, ${matColor}, ${matColor}dd);border-radius:20px;padding:20px 24px;text-align:center;color:white;position:relative;overflow:hidden">
            <div style="position:absolute;top:-30px;right:-30px;width:150px;height:150px;background:rgba(255,255,255,0.1);border-radius:50%"></div>
            <div style="position:absolute;bottom:-40px;left:-15px;width:120px;height:120px;background:rgba(255,255,255,0.08);border-radius:50%"></div>
            <div style="font-size:20px;text-transform:uppercase;letter-spacing:3px;opacity:0.9;margin-bottom:4px;font-weight:700">${matName}</div>
            <div style="font-size:24px;font-weight:800;margin-bottom:4px">${testTitle}</div>
            <div style="font-size:20px;opacity:0.85;font-weight:500"><i class="fa-solid fa-${skillLabel === 'Listening' ? 'headphones' : skillLabel === 'Reading' ? 'book-open' : 'clipboard-list'}" style="margin-right:6px"></i>${skillLabel}</div>
        </div>
        <div style="text-align:center;margin:12px 0 8px">
            <div style="font-size:22px;font-weight:800;color:#1e293b">${studentName}${studentEng}</div>
            <div style="font-size:20px;color:#64748b;margin-top:4px">
                ${studentClass ? `<i class="fa-solid fa-school" style="margin-right:4px"></i>${studentClass} &nbsp;|&nbsp;` : ''}
                <i class="fa-solid fa-clock" style="margin-right:4px"></i>${timeStr}
            </div>
        </div>
        ${ketGrade ? buildKetGradeBanner(ketGrade) : ''}
        <div class="rc-body" style="display:flex;gap:24px;align-items:${splitTable || compactRows ? 'flex-start' : 'center'}">
            <div class="rc-ring-col" style="flex:0 0 auto;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 12px">
                <svg class="rc-ring" width="160" height="160" viewBox="0 0 130 130" style="display:inline-block">
                    <circle cx="65" cy="65" r="54" fill="none" stroke="#e2e8f0" stroke-width="10"/>
                    <circle cx="65" cy="65" r="54" fill="none" stroke="${totalColor}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}" transform="rotate(-90 65 65)" style="transition:stroke-dashoffset 1s ease"/>
                    <text x="65" y="58" text-anchor="middle" style="font-size:32px;font-weight:800;fill:${totalColor}">${pct}%</text>
                    <text x="65" y="78" text-anchor="middle" style="font-size:20px;font-weight:600;fill:#64748b">${totalScore}/${totalMax}</text>
                </svg>
                <div class="rc-emoji" style="font-size:28px;margin-top:4px">${emoji}</div>
                ${shields !== null && shields !== undefined ? `<div class="rc-shield" style="text-align:center;margin-top:10px;padding:10px 16px;background:linear-gradient(135deg,#fffbeb,#fef3c7);border-radius:14px;border:1px solid #fde68a">
                    <div style="margin-bottom:4px">${renderShieldIcons(shields)}</div>
                    <div style="font-size:20px;font-weight:800;color:#b45309">${shields}/5 khiên</div>
                </div>` : ''}
            </div>
            <div class="rc-table-col" style="flex:1;min-width:0;overflow:auto">
                ${tablesHtml}
            </div>
        </div>
        ${ketGrade ? ketReviewNote(ketGrade.review) : ''}
        ${(!ketGrade && !isTeacherMode && pct < 80) ? `<div style="text-align:center;margin-top:10px;padding:10px 16px;background:#fef2f2;border:1px solid #fecaca;border-radius:12px;color:#dc2626;font-size:20px;font-weight:600"><i class="fa-solid fa-lock" style="margin-right:6px"></i>Đạt từ 80% trở lên để xem đáp án</div>` : ''}
        <div class="rc-buttons" style="display:flex;gap:12px;justify-content:center;margin-top:14px;flex-wrap:wrap">
            <button id="${reviewBtnId}" ${reviewLocked ? 'disabled' : ''} style="padding:12px 24px;background:${reviewLocked ? '#94a3b8' : `linear-gradient(135deg,${matColor},${matColor}cc)`};color:white;border:none;border-radius:14px;font-weight:700;cursor:${reviewLocked ? 'not-allowed' : 'pointer'};font-size:20px;box-shadow:0 4px 12px ${reviewLocked ? 'rgba(0,0,0,0.1)' : `${matColor}40`};opacity:${reviewLocked ? '0.6' : '1'}"><i class="fa-solid fa-${reviewLocked ? 'lock' : 'eye'}" style="margin-right:8px"></i>${ketGrade && ketGrade.review === 'full' ? 'Xem lại bài làm & đáp án' : 'Xem lại bài làm'}</button>
            <button id="${saveBtnId}" style="padding:12px 24px;background:linear-gradient(135deg,#6366f1,#818cf8);color:white;border:none;border-radius:14px;font-weight:700;cursor:pointer;font-size:20px;box-shadow:0 4px 12px rgba(99,102,241,0.3)"><i class="fa-solid fa-download" style="margin-right:8px"></i>Lưu kết quả</button>
            ${writingBtnId ? `<button id="${writingBtnId}" style="padding:12px 24px;background:linear-gradient(135deg,#f59e0b,#f97316);color:white;border:none;border-radius:14px;font-weight:700;cursor:pointer;font-size:20px;box-shadow:0 4px 12px rgba(245,158,11,0.3)"><i class="fa-solid fa-file-word" style="margin-right:8px"></i>Tải bài viết</button>` : ''}
        </div>
    </div>`;
}

function getPartContentName(part) {
    const instr = part.instructions || '';
    const aboutMatch = instr.match(/about (.+?)[\.\?!]/i);
    if (aboutMatch) {
        let name = aboutMatch[1].trim();
        return name.charAt(0).toUpperCase() + name.slice(1);
    }
    if (part.formTitle) return part.formTitle;
    if (part.storyTitle) return part.storyTitle;
    if (part.persons && part.persons.length > 0) return part.persons.map(p => p.name).join(', ');
    if (part.names && part.names.length > 0) return part.names.slice(0, 4).join(', ');
    if (part.people && part.people.length > 0) return part.people.map(p => p.name || p).slice(0, 4).join(', ');
    if (part.wordBank && part.wordBank.length > 0) return part.wordBank.slice(0, 4).join(', ') + '...';
    if (part.script && part.script.length > 0) {
        const speakers = [...new Set(part.script.filter(s => s.speaker !== 'Narrator').map(s => s.speaker))];
        if (speakers.length > 0 && speakers.length <= 3) return speakers.join(' & ');
    }
    if (part.storySegments && part.storySegments.length > 0) {
        if (part.storySegments[0].title) return part.storySegments[0].title;
        const firstSeg = part.storySegments[0].text || part.storySegments[0];
        const clean = (typeof firstSeg === 'string' ? firstSeg : '').replace(/<[^>]+>/g, '').trim();
        return clean.length > 50 ? clean.substring(0, 47) + '...' : clean;
    }
    if (part.storyParts && part.storyParts.length > 0) {
        const firstPart = part.storyParts[0].text || part.storyParts[0];
        const clean = (typeof firstPart === 'string' ? firstPart : '').replace(/<[^>]+>/g, '').trim();
        return clean.length > 50 ? clean.substring(0, 47) + '...' : clean;
    }
    if (part.image) {
        const imgMatch = part.image.match(/\/([^\/]+)\.\w+$/);
        if (imgMatch) {
            let imgName = imgMatch[1].replace(/^part\d+-?/i, '').replace(/[-_]/g, ' ').trim();
            if (imgName) return imgName.charAt(0).toUpperCase() + imgName.slice(1);
        }
    }
    if (part.items && part.items.length > 0) {
        const q = part.items[0].question || '';
        const cleanQ = q.replace(/^You will hear\s*/i, '').replace(/[\.\?]$/, '');
        return cleanQ.length > 50 ? cleanQ.substring(0, 47) + '...' : cleanQ;
    }
    return part.type || part.id;
}

function getJsonPathsForUnit(materialId, folderId, unit) {
    if (unit.skills) {
        return [
            { path: `./data/${materialId}_${folderId}_${unit.id}_listening.json`, skill: 'listening' },
            { path: `./data/${materialId}_${folderId}_${unit.id}_reading.json`, skill: 'reading' }
        ];
    }
    return [{ path: `./data/${materialId}_${folderId}_${unit.id}.json`, skill: null }];
}

async function scanAllParts(materialId, folderId, folder) {
    const units = folder.subfolders.filter(sf => !sf.partFilter);
    const fetches = [];
    units.forEach(unit => {
        getJsonPathsForUnit(materialId, folderId, unit).forEach(entry => {
            fetches.push(
                fetch(entry.path + '?v=' + Date.now()).then(r => r.ok ? r.json() : null)
                    .then(data => ({ data, unit, skill: entry.skill }))
                    .catch(() => ({ data: null, unit, skill: entry.skill }))
            );
        });
    });
    return Promise.all(fetches);
}

let multiSelectMode = false;
let selectedUnits = new Set();

function toggleMultiSelect(materialId, folderId) {
    multiSelectMode = !multiSelectMode;
    selectedUnits.clear();
    const btn = document.getElementById('btn-multi-select');
    const bar = document.getElementById('multi-select-bar');
    const grid = document.getElementById('unit-grid');
    if (!btn || !grid) return;

    if (multiSelectMode) {
        btn.style.background = 'var(--theme-color)';
        btn.style.color = 'white';
        btn.innerHTML = '<i class="fa-solid fa-xmark mr-2"></i>Hủy chọn';
        bar.classList.remove('hidden');
        grid.querySelectorAll('.unit-card').forEach(card => {
            if (card.style.opacity === '1') {
                card.removeAttribute('href');
                card.style.cursor = 'pointer';
                card.onclick = function(e) {
                    e.preventDefault();
                    const uid = this.getAttribute('data-unit-id');
                    if (selectedUnits.has(uid)) {
                        selectedUnits.delete(uid);
                        this.style.outline = 'none';
                        this.style.outlineOffset = '';
                        const chk = this.querySelector('.multi-check');
                        if (chk) chk.remove();
                    } else {
                        selectedUnits.add(uid);
                        this.style.outline = '3px solid var(--theme-color)';
                        this.style.outlineOffset = '-3px';
                        if (!this.querySelector('.multi-check')) {
                            const chk = document.createElement('div');
                            chk.className = 'multi-check';
                            chk.style.cssText = 'position:absolute;top:8px;right:8px;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-size:16px;z-index:10;background:var(--theme-color);';
                            chk.innerHTML = '<i class="fa-solid fa-check"></i>';
                            this.appendChild(chk);
                        }
                    }
                    updateMultiSelectCount();
                };
            }
        });
    } else {
        btn.style.background = 'white';
        btn.style.color = 'var(--theme-color)';
        btn.innerHTML = '<i class="fa-solid fa-list-check mr-2"></i>Chọn nhiều';
        bar.classList.add('hidden');
        grid.querySelectorAll('.unit-card').forEach(card => {
            card.style.outline = 'none';
            card.style.outlineOffset = '';
            const chk = card.querySelector('.multi-check');
            if (chk) chk.remove();
            card.onclick = null;
            const uid = card.getAttribute('data-unit-id');
            if (card.style.opacity === '1') {
                card.setAttribute('href', `#/material/${materialId}/${folderId}/${uid}`);
            }
        });
    }
    updateMultiSelectCount();
}

function updateMultiSelectCount() {
    const countEl = document.getElementById('multi-select-count');
    const startBtn = document.getElementById('btn-start-multi');
    const assignBtn = document.getElementById('btn-assign-multi');
    if (countEl) countEl.textContent = `Đã chọn: ${selectedUnits.size} unit`;
    const enabled = selectedUnits.size >= 1;
    [startBtn, assignBtn].forEach(btn => {
        if (!btn) return;
        btn.disabled = !enabled;
        btn.style.opacity = enabled ? '1' : '0.5';
        btn.style.cursor = enabled ? 'pointer' : 'not-allowed';
    });
}

async function openMultiUnitQuiz(materialId, folderId) {
    if (selectedUnits.size < 2) return;
    const unitIds = Array.from(selectedUnits).sort();
    currentMaterialId = materialId;
    currentQuizTheme = document.getElementById('view-detail').style.getPropertyValue('--theme-color') || '#20a1a0';

    try {
        Swal.fire({ title: 'Đang tải dữ liệu...', allowOutsideClick: false, didOpen: () => Swal.showLoading() });
        const fetches = unitIds.map(uid => fetch(`./data/${materialId}_${folderId}_${uid}.json?v=${Date.now()}`));
        const responses = await Promise.all(fetches);
        const allData = [];
        for (let i = 0; i < responses.length; i++) {
            if (!responses[i].ok) continue;
            const d = await responses[i].json();
            if (d) allData.push({ unitId: unitIds[i], data: d });
        }
        if (allData.length === 0) {
            Swal.fire({ title: 'Lỗi', text: 'Không tìm thấy dữ liệu bài tập', icon: 'error' });
            return;
        }

        const material = materialsData.find(m => m.id === materialId);
        const folder = material ? (material.folders || []).find(f => f.id === folderId) : null;
        const unitNames = unitIds.map(uid => {
            const sf = folder ? folder.subfolders.find(s => s.id === uid) : null;
            return sf ? sf.name : uid;
        });
        const combinedTitle = unitNames.join(' + ');

        const mergedData = { type: allData[0].data.type, title: combinedTitle, parts: [] };
        allData.forEach(item => {
            if (item.data.parts) {
                item.data.parts.forEach(part => {
                    mergedData.parts.push(part);
                });
            }
        });

        Swal.close();
        fullTestMode = false;
        if (mergedData.type === 'listening-test') {
            askStudentCode(mergedData, combinedTitle, 'listening');
        } else {
            askStudentCode(mergedData, combinedTitle, 'reading');
        }
    } catch(err) {
        Swal.fire({ title: 'Lỗi', text: err.message, icon: 'error' });
    }
}

function assignMultiUnit(materialId, folderId) {
    if (selectedUnits.size === 0) return;
    const unitIds = Array.from(selectedUnits).sort();
    const material = materialsData.find(m => m.id === materialId);
    const folder = material ? (material.folders || []).find(f => f.id === folderId) : null;
    const unitNames = unitIds.map(uid => {
        const sf = folder ? folder.subfolders.find(s => s.id === uid) : null;
        return sf ? sf.name : uid;
    });
    const link = signShareLink(`${window.location.origin}${window.location.pathname}#/material/${materialId}/${folderId}?multi=${unitIds.join(',')}`);
    navigator.clipboard.writeText(link).catch(() => {});
    const nameList = unitNames.map((n, i) => `<div class="flex items-center gap-2 py-1"><span class="bg-slate-100 text-slate-600 w-6 h-6 rounded-full flex items-center justify-center font-bold" style="font-size:14px">${i+1}</span><span style="font-size:20px">${n}</span></div>`).join('');
    Swal.fire({
        title: '<i class="fa-solid fa-share-from-square mr-2"></i> Giao bài',
        html: `<div class="text-left">
            <p class="text-slate-500 mb-2" style="font-size:20px">${selectedUnits.size} unit đã chọn:</p>
            <div class="bg-slate-50 rounded-xl p-3 mb-4 border max-h-48 overflow-y-auto">${nameList}</div>
            <div class="flex items-center gap-2"><span class="text-green-500 font-medium" style="font-size:20px"><i class="fa-solid fa-check mr-1"></i>Đã copy link</span></div>
        </div>`,
        confirmButtonText: '<i class="fa-solid fa-copy mr-2"></i>Copy lại',
        confirmButtonColor: '#20a1a0',
        showCloseButton: true
    }).then(r => {
        if (r.isConfirmed) navigator.clipboard.writeText(link).catch(() => {});
    });
}

let selectedParts = new Set();
let multiSelectPartMode = false;

function toggleMultiSelectPart(materialId, folderId) {
    multiSelectPartMode = !multiSelectPartMode;
    selectedParts.clear();
    const btn = document.getElementById('btn-multi-select-part');
    const bar = document.getElementById('multi-select-bar-part');
    const grid = document.getElementById('part-grid');
    if (!btn || !grid) return;

    if (multiSelectPartMode) {
        btn.style.background = 'var(--theme-color)';
        btn.style.color = 'white';
        btn.innerHTML = '<i class="fa-solid fa-xmark mr-2"></i>Hủy chọn';
        bar.classList.remove('hidden');
        grid.querySelectorAll('.part-select-card').forEach(card => {
            card.removeAttribute('href');
            card.style.cursor = 'pointer';
            card.onclick = function(e) {
                e.preventDefault();
                const pid = this.getAttribute('data-part-card-id');
                if (selectedParts.has(pid)) {
                    selectedParts.delete(pid);
                    this.style.outline = 'none';
                    this.style.outlineOffset = '';
                    const chk = this.querySelector('.multi-check');
                    if (chk) chk.remove();
                } else {
                    selectedParts.add(pid);
                    this.style.outline = '3px solid var(--theme-color)';
                    this.style.outlineOffset = '-3px';
                    if (!this.querySelector('.multi-check')) {
                        const chk = document.createElement('div');
                        chk.className = 'multi-check';
                        chk.style.cssText = 'position:absolute;top:8px;right:8px;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-size:16px;z-index:10;background:var(--theme-color);';
                        chk.innerHTML = '<i class="fa-solid fa-check"></i>';
                        this.appendChild(chk);
                    }
                }
                updateMultiSelectCountPart();
            };
        });
    } else {
        btn.style.background = 'white';
        btn.style.color = 'var(--theme-color)';
        btn.innerHTML = '<i class="fa-solid fa-list-check mr-2"></i>Chọn nhiều';
        bar.classList.add('hidden');
        grid.querySelectorAll('.part-select-card').forEach(card => {
            card.style.outline = 'none';
            card.style.outlineOffset = '';
            const chk = card.querySelector('.multi-check');
            if (chk) chk.remove();
            card.onclick = null;
            const pid = card.getAttribute('data-part-card-id');
            card.setAttribute('href', `#/material/${materialId}/${folderId}/${pid}`);
        });
    }
    updateMultiSelectCountPart();
}

function updateMultiSelectCountPart() {
    const countEl = document.getElementById('multi-select-count-part');
    const startBtn = document.getElementById('btn-start-multi-part');
    const assignBtn = document.getElementById('btn-assign-multi-part');
    if (countEl) countEl.textContent = `Đã chọn: ${selectedParts.size} part`;
    const enabled = selectedParts.size >= 1;
    [startBtn, assignBtn].forEach(btn => {
        if (!btn) return;
        btn.disabled = !enabled;
        btn.style.opacity = enabled ? '1' : '0.5';
        btn.style.cursor = enabled ? 'pointer' : 'not-allowed';
    });
}

async function openMultiPartQuiz(materialId, folderId) {
    if (selectedParts.size === 0) return;
    const partIds = Array.from(selectedParts);
    const material = materialsData.find(m => m.id === materialId);
    const folder = material ? (material.folders || []).find(f => f.id === folderId) : null;
    if (!folder) return;
    const partSubs = partIds.map(pid => folder.subfolders.find(sf => sf.id === pid)).filter(Boolean);
    currentMaterialId = materialId;
    currentQuizTheme = document.getElementById('view-detail').style.getPropertyValue('--theme-color') || '#20a1a0';

    try {
        Swal.fire({ title: 'Đang tải dữ liệu...', allowOutsideClick: false, didOpen: () => Swal.showLoading() });
        const results = await scanAllParts(materialId, folderId, folder);
        const mergedParts = [];
        partSubs.forEach(psf => {
            results.forEach(({ data, skill }) => {
                if (!data) return;
                data.parts.forEach(part => {
                    if (part.title === psf.partFilter && (!psf.partSkill || psf.partSkill === skill)) {
                        mergedParts.push(part);
                    }
                });
            });
        });
        if (mergedParts.length === 0) {
            Swal.fire({ title: 'Lỗi', text: 'Không tìm thấy bài tập', icon: 'error' });
            return;
        }
        const partNames = partSubs.map(p => p.name);
        const combinedTitle = partNames.join(' + ');
        const firstPart = mergedParts[0];
        const dataType = firstPart.audio ? 'listening-test' : 'reading-test';
        const mergedData = { type: dataType, title: combinedTitle, parts: mergedParts };
        Swal.close();
        fullTestMode = false;
        currentPartFilter = null;
        askStudentCode(mergedData, combinedTitle, dataType === 'listening-test' ? 'listening' : 'reading');
    } catch(err) {
        Swal.fire({ title: 'Lỗi', text: err.message, icon: 'error' });
    }
}

function assignMultiPart(materialId, folderId) {
    if (selectedParts.size === 0) return;
    const partIds = Array.from(selectedParts);
    const material = materialsData.find(m => m.id === materialId);
    const folder = material ? (material.folders || []).find(f => f.id === folderId) : null;
    const partNames = partIds.map(pid => {
        const sf = folder ? folder.subfolders.find(s => s.id === pid) : null;
        return sf ? sf.name : pid;
    });
    const link = signShareLink(`${window.location.origin}${window.location.pathname}#/material/${materialId}/${folderId}?parts=${partIds.join(',')}`);
    navigator.clipboard.writeText(link).catch(() => {});
    const nameList = partNames.map((n, i) => `<div class="flex items-center gap-2 py-1"><span class="bg-slate-100 text-slate-600 w-6 h-6 rounded-full flex items-center justify-center font-bold" style="font-size:14px">${i+1}</span><span style="font-size:20px">${n}</span></div>`).join('');
    Swal.fire({
        title: '<i class="fa-solid fa-share-from-square mr-2"></i> Giao bài',
        html: `<div class="text-left">
            <p class="text-slate-500 mb-2" style="font-size:20px">${selectedParts.size} part đã chọn:</p>
            <div class="bg-slate-50 rounded-xl p-3 mb-4 border max-h-48 overflow-y-auto">${nameList}</div>
            <div class="flex items-center gap-2"><span class="text-green-500 font-medium" style="font-size:20px"><i class="fa-solid fa-check mr-1"></i>Đã copy link</span></div>
        </div>`,
        confirmButtonText: '<i class="fa-solid fa-copy mr-2"></i>Copy lại',
        confirmButtonColor: '#20a1a0',
        showCloseButton: true
    }).then(r => {
        if (r.isConfirmed) navigator.clipboard.writeText(link).catch(() => {});
    });
}

async function checkUnitContent(materialId, folderId, unitSubs) {
    const themeColor = document.getElementById('view-detail').style.getPropertyValue('--theme-color') || '#20a1a0';
    const themeBg = document.getElementById('view-detail').style.getPropertyValue('--theme-bg-color') || '#e6f7f7';
    await Promise.all(unitSubs.map(async sf => {
        const card = document.querySelector(`[data-unit-id="${sf.id}"]`);
        if (!card) return;
        if (sf.vocabTopic) {
            card.style.opacity = '1';
            card.style.backgroundColor = themeBg;
            card.style.borderColor = themeColor + '33';
            card.querySelector('.unit-card-icon').style.color = themeColor;
            card.querySelector('.unit-card-text').style.color = themeColor;
            return;
        }
        const base = `./data/${materialId}_${folderId}_${sf.id}`;
        const paths = sf.skills
            ? [`${base}_listening.json`, `${base}_reading.json`]
            : [`${base}.json`];
        try {
            const results = await Promise.all(paths.map(p => fetch(p, { method: 'HEAD' })));
            const hasContent = results.some(r => r.ok);
            if (hasContent) {
                card.style.opacity = '1';
                card.style.backgroundColor = themeBg;
                card.style.borderColor = themeColor + '33';
                card.querySelector('.unit-card-icon').style.color = themeColor;
                card.querySelector('.unit-card-text').style.color = themeColor;
            }
        } catch(e) {}
    }));
}

async function loadPartCounts(materialId, folderId, folder) {
    const results = await scanAllParts(materialId, folderId, folder);
    const countMap = {};
    results.forEach(({ data, skill }) => {
        if (!data) return;
        data.parts.forEach(part => {
            const partSubs = folder.subfolders.filter(sf => sf.partFilter);
            partSubs.forEach(ps => {
                if (part.title === ps.partFilter && (!ps.partSkill || ps.partSkill === skill)) {
                    countMap[ps.id] = (countMap[ps.id] || 0) + 1;
                }
            });
        });
    });
    document.querySelectorAll('.part-count-badge').forEach(badge => {
        const sfId = badge.getAttribute('data-part-id');
        const count = countMap[sfId] || 0;
        badge.innerHTML = count > 0 ? `${count} bài` : '<span class="text-slate-300">Chưa có bài</span>';
    });
}

async function loadPartExerciseList(materialId, folderId, folder, subfolder, container) {
    const results = await scanAllParts(materialId, folderId, folder);
    const exercises = [];
    results.forEach(({ data, unit, skill }) => {
        if (!data) return;
        data.parts.forEach((part, partIdx) => {
            if (part.title === subfolder.partFilter && (!subfolder.partSkill || subfolder.partSkill === skill)) {
                const contentName = getPartContentName(part);
                const unitLabel = unit.name;
                exercises.push({ part, partIdx, unit, skill, contentName, unitLabel, dataType: data.type });
            }
        });
    });
    if (exercises.length === 0) {
        container.innerHTML = `<div class="text-center py-12 bg-slate-50 rounded-3xl border border-slate-100">
            <i class="fa-solid fa-inbox text-5xl text-slate-300 mb-4"></i>
            <p class="text-slate-500 text-xl">Chưa có bài tập cho phần này.</p>
        </div>`;
        return;
    }
    let html = `<div class="flex items-center justify-between mb-4">
        <p class="text-slate-500">${exercises.length} bài tập</p>
        <button onclick="toggleExerciseMultiSelect()" class="px-4 py-2 rounded-xl font-bold border-2 transition-all" style="border-color:var(--theme-color);color:var(--theme-color);background:white;" id="btn-exercise-multi-select"><i class="fa-solid fa-list-check mr-2"></i>Chọn nhiều</button>
    </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4" id="exercise-grid">`;
    exercises.forEach((ex, idx) => {
        const icon = (ex.skill === 'listening' || subfolder.partSkill === 'listening' || (ex.part.audio)) ? 'fa-headphones' : 'fa-book-open';
        html += `
            <div class="bg-white rounded-2xl p-5 border-2 shadow-sm hover-bounce cursor-pointer group relative overflow-hidden part-exercise-card transition-all" style="background-color: var(--theme-bg-color); border-color: var(--theme-bg-color);"
                 data-part-idx="${idx}" onclick="handleExerciseClick(${idx}, event)">
                <div class="absolute top-2 left-2 w-8 h-8 rounded-full bg-white text-slate-500 font-bold flex items-center justify-center shadow-sm" style="font-size:20px">${idx+1}</div>
                <div class="absolute top-3 right-3 w-7 h-7 rounded-md border-2 border-slate-300 flex items-center justify-center bg-white part-checkbox transition-all hidden" id="part-cb-${idx}">
                </div>
                <div class="flex items-start gap-3 pr-8 pl-8">
                    <div class="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style="background-color: color-mix(in srgb, var(--theme-color) 15%, white);">
                        <i class="fa-solid ${icon} text-xl" style="color: var(--theme-color);"></i>
                    </div>
                    <div>
                        <p class="font-bold text-slate-800 text-lg group-hover:text-turtle-600 transition-colors">${ex.contentName}</p>
                        <p class="text-slate-400 text-sm mt-1"><i class="fa-solid fa-folder-open mr-1"></i>${ex.unitLabel}</p>
                    </div>
                </div>
            </div>`;
    });
    html += `</div>
    <div id="exercise-multi-bar" class="hidden">
        <div class="flex items-center justify-between mb-3">
            <span class="text-slate-600 font-medium" id="exercise-selected-count">Đã chọn: 0 bài</span>
            <button onclick="toggleSelectAllExercises()" class="px-3 py-1.5 rounded-lg text-sm font-medium border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition-colors" id="btn-select-all-exercises">Chọn tất cả</button>
        </div>
    </div>
    <div id="part-start-bar" class="fixed bottom-0 left-0 right-0 bg-white border-t-2 shadow-2xl p-4 items-center justify-center gap-4 z-50" style="display:none; border-color: var(--theme-color);">
        <span class="text-slate-600 font-medium" id="part-selected-count">0 bài đã chọn</span>
        <button onclick="startPartPractice()" class="px-6 py-3 rounded-xl text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all bg-green-500 hover:bg-green-600" id="btn-exercise-start" disabled>
            <i class="fa-solid fa-play mr-2"></i>Làm bài
        </button>
        <button onclick="generateAssignmentLink()" class="px-6 py-3 rounded-xl text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all" style="background: var(--theme-color);" id="btn-exercise-assign" disabled>
            <i class="fa-solid fa-share-from-square mr-2"></i>Giao bài
        </button>
    </div>`;
    container.innerHTML = html;
    window._partExercises = exercises;
    window._partExerciseMeta = { materialId, folderId, subfolder };
    window._selectedPartIdxs = new Set();
    window._exerciseMultiMode = false;
}

function handleExerciseClick(idx, event) {
    if (window._exerciseMultiMode) {
        togglePartExercise(idx, event);
    } else {
        const meta = window._partExerciseMeta;
        window.location.hash = `/a/${encodeAssign(meta.materialId, meta.folderId, meta.subfolder.id, String(idx))}`;
    }
}

function toggleExerciseMultiSelect() {
    window._exerciseMultiMode = !window._exerciseMultiMode;
    window._selectedPartIdxs.clear();
    const btn = document.getElementById('btn-exercise-multi-select');
    const multiBar = document.getElementById('exercise-multi-bar');
    const grid = document.getElementById('exercise-grid');
    if (!btn || !grid) return;

    if (window._exerciseMultiMode) {
        btn.style.background = 'var(--theme-color)';
        btn.style.color = 'white';
        btn.innerHTML = '<i class="fa-solid fa-xmark mr-2"></i>Hủy chọn';
        if (multiBar) multiBar.classList.remove('hidden');
        grid.querySelectorAll('.part-checkbox').forEach(cb => cb.classList.remove('hidden'));
    } else {
        btn.style.background = 'white';
        btn.style.color = 'var(--theme-color)';
        btn.innerHTML = '<i class="fa-solid fa-list-check mr-2"></i>Chọn nhiều';
        if (multiBar) multiBar.classList.add('hidden');
        grid.querySelectorAll('.part-checkbox').forEach(cb => {
            cb.classList.add('hidden');
            cb.style.background = '#fff';
            cb.style.borderColor = '#cbd5e1';
            cb.innerHTML = '';
        });
        grid.querySelectorAll('.part-exercise-card').forEach(card => {
            card.style.borderColor = 'var(--theme-bg-color)';
        });
        const bar = document.getElementById('part-start-bar');
        if (bar) bar.style.display = 'none';
    }
    updatePartStartBar();
}

function togglePartExercise(idx, event) {
    const sel = window._selectedPartIdxs;
    if (sel.has(idx)) sel.delete(idx); else sel.add(idx);
    const card = document.querySelector(`[data-part-idx="${idx}"]`);
    const cb = document.getElementById(`part-cb-${idx}`);
    const themeColor = document.getElementById('view-detail').style.getPropertyValue('--theme-color') || '#20a1a0';
    if (sel.has(idx)) {
        card.style.borderColor = themeColor;
        cb.style.background = themeColor;
        cb.style.borderColor = themeColor;
        cb.innerHTML = '<i class="fa-solid fa-check text-white text-sm"></i>';
    } else {
        card.style.borderColor = 'var(--theme-bg-color)';
        cb.style.background = '#fff';
        cb.style.borderColor = '#cbd5e1';
        cb.innerHTML = '';
    }
    updatePartStartBar();
}

function toggleSelectAllExercises() {
    const sel = window._selectedPartIdxs;
    const all = window._partExercises.length;
    const selectAll = sel.size < all;
    for (let i = 0; i < all; i++) {
        if (selectAll && !sel.has(i)) togglePartExercise(i);
        else if (!selectAll && sel.has(i)) togglePartExercise(i);
    }
    const btn = document.getElementById('btn-select-all-exercises');
    if (btn) btn.textContent = selectAll ? 'Bỏ chọn tất cả' : 'Chọn tất cả';
}

function updatePartStartBar() {
    const count = window._selectedPartIdxs.size;
    const bar = document.getElementById('part-start-bar');
    const label = document.getElementById('part-selected-count');
    const countLabel = document.getElementById('exercise-selected-count');
    const btnAll = document.getElementById('btn-select-all-exercises');
    const btnStart = document.getElementById('btn-exercise-start');
    const btnAssign = document.getElementById('btn-exercise-assign');
    if (bar) bar.style.display = (window._exerciseMultiMode && count > 0) ? 'flex' : 'none';
    if (label) label.textContent = `${count} bài đã chọn`;
    if (countLabel) countLabel.textContent = `Đã chọn: ${count} bài`;
    if (btnAll) btnAll.textContent = (count === window._partExercises.length) ? 'Bỏ chọn tất cả' : 'Chọn tất cả';
    const enabled = count >= 1;
    if (btnStart) { btnStart.disabled = !enabled; btnStart.style.opacity = enabled ? '1' : '0.5'; }
    if (btnAssign) { btnAssign.disabled = !enabled; btnAssign.style.opacity = enabled ? '1' : '0.5'; }
}

function generateAssignmentLink() {
    const sel = window._selectedPartIdxs;
    if (sel.size === 0) return;
    const meta = window._partExerciseMeta;
    const sorted = [...sel].sort((a, b) => a - b);
    const names = sorted.map(i => window._partExercises[i].contentName);
    const assignParam = sorted.join(',');
    const token = encodeAssign(meta.materialId, meta.folderId, meta.subfolder.id, assignParam);
    const link = signShareLink(`${window.location.origin}${window.location.pathname}#/a/${token}`);
    navigator.clipboard.writeText(link).catch(() => {});
    const nameList = names.map((n, i) => `<div class="flex items-center gap-2 py-1"><span class="bg-slate-100 text-slate-600 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">${i+1}</span><span>${n}</span></div>`).join('');
    Swal.fire({
        title: '<i class="fa-solid fa-share-from-square mr-2"></i> Giao bài',
        html: `<div class="text-left">
            <p class="text-slate-500 mb-2 text-sm">${meta.subfolder.name} — ${sel.size} bài:</p>
            <div class="bg-slate-50 rounded-xl p-3 mb-4 border max-h-40 overflow-y-auto" style="font-size:20px">${nameList}</div>
            <div class="flex items-center gap-2 mb-2"><p class="text-slate-500 text-sm">Link giao bài:</p><span class="text-green-500 text-sm font-medium" id="assign-copy-status"><i class="fa-solid fa-check mr-1"></i>Đã copy</span></div>
            <div class="flex gap-2">
                <input type="text" value="${link}" readonly class="flex-1 px-3 py-2 border rounded-lg text-sm bg-white" id="assign-link-input" style="font-size:20px" onclick="this.select();navigator.clipboard.writeText(this.value);document.getElementById('assign-copy-status').innerHTML='<i class=\\'fa-solid fa-check mr-1\\'></i>Đã copy'">
                <button onclick="navigator.clipboard.writeText(document.getElementById('assign-link-input').value);document.getElementById('assign-copy-status').innerHTML='<i class=\\'fa-solid fa-check mr-1\\'></i>Đã copy'" class="px-4 py-2 rounded-lg text-white font-bold transition-all" style="background:var(--theme-color)"><i class="fa-solid fa-copy"></i></button>
            </div>
        </div>`,
        showConfirmButton: false,
        showCloseButton: true,
        width: '90%',
        customClass: { popup: 'rounded-3xl' }
    });
}

function startPartPractice() {
    const sel = window._selectedPartIdxs;
    if (sel.size === 0) return;
    const meta = window._partExerciseMeta;
    const sorted = [...sel].sort((a, b) => a - b);
    const assignParam = sorted.join(',');
    window.location.hash = `/a/${encodeAssign(meta.materialId, meta.folderId, meta.subfolder.id, assignParam)}`;
}

async function loadAssignedExercises(materialId, folderId, folder, subfolder, assignStr, container) {
    const results = await scanAllParts(materialId, folderId, folder);
    const exercises = [];
    results.forEach(({ data, unit, skill }) => {
        if (!data) return;
        data.parts.forEach((part, partIdx) => {
            if (part.title === subfolder.partFilter && (!subfolder.partSkill || subfolder.partSkill === skill)) {
                const contentName = getPartContentName(part);
                exercises.push({ part, partIdx, unit, skill, contentName, unitLabel: unit.name, dataType: data.type });
            }
        });
    });
    const indices = assignStr.split(',').map(Number).filter(i => i >= 0 && i < exercises.length);
    if (indices.length === 0) {
        container.innerHTML = `<div class="text-center py-12 bg-slate-50 rounded-3xl border"><i class="fa-solid fa-triangle-exclamation text-5xl text-amber-400 mb-4"></i><p class="text-slate-500 text-xl">Link bài tập không hợp lệ.</p></div>`;
        return;
    }
    const parts = indices.map(i => exercises[i].part);
    const firstEx = exercises[indices[0]];
    const combinedData = { type: firstEx.dataType, title: subfolder.name, parts };
    const quizType = firstEx.dataType === 'listening-test' ? 'listening' : 'reading';
    currentMaterialId = materialId;
    currentQuizTheme = document.getElementById('view-detail').style.getPropertyValue('--theme-color') || '#20a1a0';
    fullTestMode = false;
    currentPartFilter = null;
    const label = indices.length === 1
        ? `${subfolder.name} - ${firstEx.contentName}`
        : `${subfolder.name} (${indices.length} bài)`;
    askStudentCode(combinedData, label, quizType);
}

async function openFullscreenQuiz(title, materialId, folderId) {
    currentMaterialId = materialId;
    // Lấy màu chủ đạo của thư mục/tài liệu hiện tại
    currentQuizTheme = document.getElementById('view-detail').style.getPropertyValue('--theme-color') || '#20a1a0';

    // Xây dựng đường dẫn file JSON tương ứng với bài học
    // Cấu trúc: ./data/[mã_tài_liệu]_[mã_thư_mục].json (nếu có thư mục)
    // Full Test mode: load both listening and reading
    if (folderId && folderId.endsWith('/full-test')) {
        const basePath = `${materialId}_${folderId.replace(/\/full-test$/, '').replace(/\//g, '_')}`;
        const listeningPath = `./data/${basePath}_listening.json`;
        const readingPath = `./data/${basePath}_reading.json`;

        try {
            Swal.fire({ title: 'Đang tải dữ liệu...', allowOutsideClick: false, didOpen: () => Swal.showLoading() });
            const [lisRes, readRes] = await Promise.all([fetch(listeningPath), fetch(readingPath)]);
            if (!lisRes.ok || !readRes.ok) throw new Error('Không tìm thấy dữ liệu bài thi');
            const lisData = await lisRes.json();
            const readData = await readRes.json();
            Swal.close();

            fullTestMode = true;
            askStudentCode({ _ftLis: lisData, _ftRead: readData }, title, 'fulltest');
            return;
        } catch (err) {
            Swal.fire({ title: 'Lỗi', text: err.message, icon: 'error' });
            return;
        }
    }

    let jsonFileName = materialId;
    if (folderId) {
        jsonFileName += `_${folderId.replace(/\//g, '_')}`;
    }
    const jsonPath = `./data/${jsonFileName}.json`;

    try {
        Swal.fire({
            title: 'Đang tải dữ liệu...',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });

        const response = await fetch(jsonPath + '?v=' + Date.now());

        if (!response.ok) {
            throw new Error('Nội dung không tồn tại (404)');
        }

        const data = await response.json();

        if (data && data.type === 'listening-test') {
            Swal.close();
            fullTestMode = false;
            askStudentCode(data, title, 'listening');
            return;
        }

        if (data && data.type === 'reading-test') {
            Swal.close();
            fullTestMode = false;
            askStudentCode(data, title, 'reading');
            return;
        }

        if (data && data.type === 'vocab-sequence' && typeof window.openVocabSequence === 'function') {
            Swal.close();
            fullTestMode = false;
            askStudentCode(data, title, 'vocabseq');
            return;
        }

        if (!data || data.length === 0) {
            throw new Error('Dữ liệu rỗng');
        }

        // Đóng popup tải dữ liệu
        Swal.close();
        askStudentCode(data, title, 'quiz');

    } catch (error) {
        console.warn("Chưa có dữ liệu bài tập: ", error.message);

        // Báo lỗi bằng SweetAlert nếu chưa có nội dung
        Swal.fire({
            title: 'Thông báo',
            text: 'Nội dung hiện tại chưa có sẵn.',
            icon: 'info',
            confirmButtonColor: currentQuizTheme
        });
    }
}

function openMultipleChoiceQuiz(data, title) {
    toggleAntiCopy(true);
    enterFullscreen();   // same rule as the other tests (no data uses this old quiz flow at the moment)
    quizData = data;
    quizTitle = title;
    quizStartTime = Date.now();
    userAnswers = {};
    activeQ = 0;
    quizSubmitted = false;
    tabSwitchCount = 0; resetCheatCounts();
    forceAutoSubmit = false;

    document.getElementById('quiz-title').innerText = title;
    document.getElementById('quiz-progress').style.backgroundColor = currentQuizTheme;
    document.getElementById('btn-submit-quiz').style.backgroundColor = currentQuizTheme;
    document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
    document.getElementById('view-quiz').classList.add('active');
    document.getElementById('main-nav').classList.add('hidden');
    renderQuizView();
}

function renderQuizView() {
    const qData = quizData[activeQ];

    // 1. Cập nhật thanh Tiến độ (Progress Bar)
    const answeredCount = Object.keys(userAnswers).length;
    const progressPercent = quizSubmitted ? 100 : (answeredCount / quizData.length) * 100;
    const progressBar = document.getElementById('quiz-progress');
    progressBar.style.width = `${progressPercent}%`;
    if (quizSubmitted) progressBar.style.backgroundColor = '#22c55e'; // Xanh lá khi đã nộp
    else progressBar.style.backgroundColor = currentQuizTheme;

    // 2. Cập nhật Câu hỏi
    document.getElementById('q-num').innerText = (activeQ + 1);
    document.getElementById('q-num').style.color = currentQuizTheme;
    document.getElementById('q-text').innerText = qData.question;

    // 3. Render Các Nút Đáp Án
    const ansContainer = document.getElementById('a-container');
    ansContainer.innerHTML = ''; // Clear cũ

    qData.options.forEach((opt, idx) => {
        const isSelected = userAnswers[activeQ] === idx;
        const isCorrect = qData.correct === idx;

        let btnClass = "w-full p-5 sm:p-6 text-lg sm:text-xl rounded-2xl border-2 text-left transition-all font-medium flex items-center shadow-sm ";

        if (quizSubmitted) {
            btnClass += "cursor-default ";
            if (isCorrect) {
                // Đáp án đúng -> Xanh lá
                btnClass += "bg-green-50 border-green-500 text-green-700 font-bold z-10 relative scale-[1.02] shadow-md";
            } else if (isSelected && !isCorrect) {
                // Chọn sai -> Đỏ
                btnClass += "bg-red-50 border-red-400 text-red-700 opacity-80";
            } else {
                // Không chọn và không đúng -> Mờ đi
                btnClass += "bg-white border-slate-100 text-slate-400 opacity-50";
            }
        } else {
            btnClass += "cursor-pointer hover:-translate-y-1 hover:shadow-md ";
            if (isSelected) {
                btnClass += `bg-slate-50 text-slate-800 shadow-md ring-1 `;
            } else {
                btnClass += "bg-white border-slate-200 text-slate-600 hover:border-slate-300";
            }
        }

        const btn = document.createElement('button');
        btn.className = btnClass;

        // Tô màu viền động theo theme nếu đang được chọn (lúc chưa nộp)
        if (isSelected && !quizSubmitted) {
            btn.style.borderColor = currentQuizTheme;
            btn.style.setProperty('--tw-ring-color', currentQuizTheme);
        }

        // Render Icon đánh dấu A, B, C, D hoặc icon Đúng/Sai
        let letters = ['A', 'B', 'C', 'D'];
        let iconHtml = `<div class="w-8 h-8 rounded-full border-2 border-slate-200 text-slate-400 flex items-center justify-center mr-4 shrink-0 font-bold text-sm bg-white">${letters[idx]}</div>`;

        if (quizSubmitted) {
            if (isCorrect) {
                iconHtml = `<div class="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center mr-4 shrink-0 shadow-sm"><i class="fa-solid fa-check"></i></div>`;
            } else if (isSelected && !isCorrect) {
                iconHtml = `<div class="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center mr-4 shrink-0 shadow-sm"><i class="fa-solid fa-xmark"></i></div>`;
            }
        } else if (isSelected) {
            iconHtml = `<div class="w-8 h-8 rounded-full text-white flex items-center justify-center mr-4 shrink-0 shadow-sm font-bold text-sm" style="background-color: ${currentQuizTheme}; border-color: ${currentQuizTheme}">${letters[idx]}</div>`;
        }

        btn.innerHTML = `${iconHtml} <span class="flex-1">${opt}</span>`;

        if (!quizSubmitted) {
            btn.onclick = () => selectAnswer(idx);
        }
        ansContainer.appendChild(btn);
    });

    // 4. Render Giải thích (Nếu đã nộp bài)
    if (quizSubmitted) {
        const exp = document.createElement('div');
        exp.className = "mt-4 p-5 sm:p-6 bg-blue-50 border border-blue-200 rounded-2xl text-blue-900 animate-[fadeIn_0.5s_ease-out] shadow-sm";
        exp.innerHTML = `<h4 class="font-bold flex items-center gap-2 mb-2 text-blue-700 text-lg"><i class="fa-solid fa-lightbulb text-yellow-500 text-xl"></i> Giải thích đáp án</h4><p class="leading-relaxed text-base">${qData.explanation}</p>`;
        ansContainer.appendChild(exp);
    }

    // 5. Cập nhật Bảng Câu Hỏi (Navigator ở Footer)
    const navContainer = document.getElementById('quiz-navigator');
    navContainer.innerHTML = '';

    quizData.forEach((_, idx) => {
        const isAnswered = userAnswers[idx] !== undefined;
        const isCurrent = activeQ === idx;

        const navBtn = document.createElement('button');
        // Chỉnh nút bấm navigator hình vuông bo góc, gọn gàng
        navBtn.className = "w-10 h-10 sm:w-12 sm:h-12 rounded-2xl font-bold flex items-center justify-center transition-all hover-bounce text-sm sm:text-base shadow-sm ";

        if (quizSubmitted) {
            const isCorrect = quizData[idx].correct === userAnswers[idx];
            if (isCorrect) {
                navBtn.className += "bg-green-500 text-white border-b-4 border-green-700 ";
            } else if (isAnswered) {
                navBtn.className += "bg-red-500 text-white border-b-4 border-red-700 ";
            } else {
                navBtn.className += "bg-slate-200 text-slate-500 border-b-4 border-slate-300 ";
            }
        } else {
            if (isCurrent) {
                navBtn.className += "text-white shadow-lg scale-110 -translate-y-1 border-b-4 ";
                navBtn.style.backgroundColor = currentQuizTheme;
                navBtn.style.borderColor = 'rgba(0,0,0,0.2)';
            } else if (isAnswered) {
                navBtn.className += "bg-slate-700 text-white border-b-4 border-slate-900 ";
            } else {
                navBtn.className += "bg-white border-2 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50 ";
            }
        }

        if (quizSubmitted && isCurrent) {
            navBtn.classList.add('ring-4', 'ring-blue-300', 'scale-110', '-translate-y-1');
        }

        navBtn.innerText = idx + 1;
        navBtn.onclick = () => {
            activeQ = idx;
            renderQuizView();
        };
        navContainer.appendChild(navBtn);
    });

    // 6. Cập nhật nút Nộp bài / Thoát
    const btnSubmit = document.getElementById('btn-submit-quiz');
    if (quizSubmitted) {
        btnSubmit.innerHTML = '<i class="fa-solid fa-door-open mr-2"></i> Quay lại lớp';
        btnSubmit.onclick = closeQuiz;
        btnSubmit.style.backgroundColor = '#475569';
    } else {
        btnSubmit.innerHTML = '<i class="fa-solid fa-paper-plane mr-2"></i> Nộp bài ngay';
        btnSubmit.onclick = submitQuizAction;
        btnSubmit.style.backgroundColor = currentQuizTheme;
    }
}

function selectAnswer(optIdx) {
    if (!checkAntiSpam()) return;
    userAnswers[activeQ] = optIdx;

    // Tự động chuyển sang câu tiếp theo (có delay nhẹ để xem hiệu ứng click)
    let nextQ = activeQ + 1;
    if (nextQ < quizData.length && userAnswers[nextQ] === undefined) {
        setTimeout(() => {
            activeQ = nextQ;
            renderQuizView();
        }, 300);
    }

    // Render lại ngay để tô màu đáp án
    renderQuizView();
}

function submitQuizAction() {
    const answeredCount = Object.keys(userAnswers).length;

    if (answeredCount < quizData.length) {
        Swal.fire({
            title: 'Khoan đã!',
            html: `Bạn còn <b>${quizData.length - answeredCount} câu hỏi</b> chưa trả lời.<br>Bạn có chắc chắn muốn nộp bài lúc này?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: currentQuizTheme,
            cancelButtonColor: '#94a3b8',
            confirmButtonText: 'Nộp luôn',
            cancelButtonText: 'Làm tiếp'
        }).then((result) => {
            if (result.isConfirmed) calculateScore();
        });
    } else {
        Swal.fire({
            title: 'Xác nhận nộp bài',
            text: "Bạn đã hoàn thành tất cả câu hỏi. Nộp bài nhé?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: currentQuizTheme,
            cancelButtonColor: '#94a3b8',
            confirmButtonText: 'Đồng ý nộp',
            cancelButtonText: 'Kiểm tra lại'
        }).then((result) => {
            if (result.isConfirmed) calculateScore();
        });
    }
}

function calculateScore() {
    let score = 0;
    quizData.forEach((q, idx) => {
        if (userAnswers[idx] === q.correct) score += 1;
    });

    quizSubmitted = true;
    sendResultToSlides({
        skill: 'Quiz', score, total: quizData.length,
        durationSeconds: Math.floor((Date.now() - quizStartTime) / 1000),
        testTitle: quizTitle
    });

    Swal.fire({
        title: 'Nộp bài thành công!',
        html: `
            <div class="py-4">
                <p class="text-slate-500 mb-2">Điểm số của bạn:</p>
                <div class="text-5xl font-bold" style="color: ${currentQuizTheme}">${score} / ${quizData.length}</div>
                <p class="mt-4 text-sm text-slate-600">Tuyệt vời! Hãy xem lại đáp án đúng và lời giải thích nhé.</p>
            </div>
        `,
        icon: 'success',
        confirmButtonColor: currentQuizTheme,
        confirmButtonText: 'Xem giải thích chi tiết'
    }).then(() => {
        activeQ = 0; // Quay về câu 1
        renderQuizView();
    });
}

function closeQuiz() {
    if (!quizSubmitted) {
        Swal.fire({
            title: 'Thoát bài tập?',
            text: "Tiến độ làm bài của bạn sẽ không được lưu lại.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#94a3b8',
            confirmButtonText: 'Thoát',
            cancelButtonText: 'Ở lại'
        }).then((result) => {
            if (result.isConfirmed) executeCloseQuiz();
        });
    } else {
        executeCloseQuiz();
    }
}

function executeCloseQuiz() {
    document.getElementById('view-quiz').classList.remove('active');
    document.getElementById('view-detail').classList.add('active');
    if (isLoggedIn) document.getElementById('main-nav').classList.remove('hidden');
    tabSwitchCount = 0; resetCheatCounts();
}

// --- CHỐNG CHUYỂN TAB & FULLSCREEN ---
let tabSwitchCount = 0;
const MAX_TAB_SWITCHES = 3;
// Cheating signals counted during a test (blocked actions are still counted) and sent with the result.
let cheatCounts = { copy: 0, paste: 0, rightClick: 0, screenshot: 0, devtools: 0 };
function resetCheatCounts() { cheatCounts = { copy: 0, paste: 0, rightClick: 0, screenshot: 0, devtools: 0 }; }
function countCheat(kind) { if (isTestActive() && !isTeacherMode && kind in cheatCounts) cheatCounts[kind]++; }
function cheatReport() { return Object.assign({ tabSwitch: tabSwitchCount, autoSubmitted: !!forceAutoSubmit }, cheatCounts); }
let forceAutoSubmit = false;
// Lets modules in other files (vocab-reading.js) start a fresh attempt with zero violations
window.resetViolationCounts = function () { tabSwitchCount = 0; resetCheatCounts(); forceAutoSubmit = false; };
window.getViolationReport = function () { return { report: cheatReport(), count: tabSwitchCount, max: MAX_TAB_SWITCHES }; };
let fullscreenActive = false;
let violationDialogOpen = false;

function isTestActive() {
    if (window.dictExerciseActive) return true;
    if (window.vsAttemptActive) return true;   // Vocabulary for Reading attempt in progress
    return [
        ['view-quiz', quizSubmitted],
        ['view-listening', listeningSubmitted],
        ['view-reading', readingSubmitted],
        ['view-fulltest', ftSubmitted]
    ].some(([id, submitted]) => {
        const el = document.getElementById(id);
        return el && el.classList.contains('active') && !submitted;
    });
}

function handleViolation() {
    if (!isTestActive()) return;
    if (isTeacherMode || violationDialogOpen) return;
    tabSwitchCount++;
    violationDialogOpen = true;
    if (tabSwitchCount >= MAX_TAB_SWITCHES) {
        Swal.fire({
            title: 'Vi phạm quá nhiều lần!',
            html: `<p style="font-size:20px">Bạn đã vi phạm <b>${tabSwitchCount}/${MAX_TAB_SWITCHES}</b> lần.<br>Bài làm sẽ được tự động nộp.</p>`,
            icon: 'error',
            confirmButtonText: 'Đã hiểu',
            confirmButtonColor: '#ef4444',
            allowOutsideClick: false,
            allowEscapeKey: false   // Esc is often still held (leaving full screen) and would close it unseen
        }).then(() => {
            violationDialogOpen = false;
            forceAutoSubmit = true;
            if (document.getElementById('view-fulltest').classList.contains('active') && !ftSubmitted) { doSubmitFullTest(); }
            else if (document.getElementById('view-listening').classList.contains('active') && !listeningSubmitted) { submitListeningTest(); }
            else if (document.getElementById('view-reading').classList.contains('active') && !readingSubmitted) { doSubmitReading(); }
            else if (document.getElementById('view-quiz').classList.contains('active') && !quizSubmitted) { calculateScore(); }
            else if (window.vsAttemptActive && typeof window.vsAutoSubmit === 'function') { window.vsAutoSubmit(); }
            else if (window.dictExerciseActive && typeof window.dictAutoSubmit === 'function') { window.dictAutoSubmit(); window.dictAutoSubmit = null; }
            else if (window.dictExerciseActive && typeof window.closeDictOverlay === 'function') { window.closeDictOverlay(); }
            forceAutoSubmit = false;
        });
    } else {
        Swal.fire({
            title: 'Cảnh báo!',
            html: `<p style="font-size:20px">Không được chuyển tab, thoát toàn màn hình hoặc thoát ứng dụng trong khi làm bài!<br>Lần vi phạm: <b>${tabSwitchCount}/${MAX_TAB_SWITCHES}</b></p>`,
            icon: 'warning',
            confirmButtonText: 'Quay lại làm bài',
            confirmButtonColor: '#f59e0b',
            allowOutsideClick: false,
            allowEscapeKey: false   // holding Esc to leave full screen used to close this warning at once, unseen
        }).then(() => {
            violationDialogOpen = false;
            enterFullscreen();
        });
    }
}

function dismissLockscreen() {}

document.addEventListener('visibilitychange', function() {
    if (!isTestActive() || isTeacherMode) return;
    if (!document.hidden) {
        handleViolation();
    }
});

window.addEventListener('focus', function() {
    if (!isTestActive() || isTeacherMode) return;
    if (!violationDialogOpen) handleViolation();
});

window.addEventListener('pagehide', function(e) {
    if (isTestActive() && !isTeacherMode) e.preventDefault();
});

window.addEventListener('beforeunload', function(e) {
    if (isTestActive() && !isTeacherMode) {
        e.preventDefault();
        e.returnValue = '';
    }
});

// --- Students: no right-click and no source / developer-tools shortcuts on ANY page ---
// (during a test the handlers below also count these as cheating). A web page cannot block the
// browser menu or a typed view-source: address; this stops the usual keys and the right-click menu.
function blockSourceForStudent() { return studentScopeActive() && !isTestActive(); }
document.addEventListener('contextmenu', e => { if (blockSourceForStudent()) e.preventDefault(); });
document.addEventListener('keydown', e => {
    if (!blockSourceForStudent()) return;
    const c = e.code || '', mod = e.ctrlKey || e.metaKey;
    const devtools = e.key === 'F12'
        || (mod && e.shiftKey && ['KeyI', 'KeyJ', 'KeyC', 'KeyK'].includes(c))   // Ctrl+Shift+I/J/C/K
        || (e.metaKey && e.altKey && ['KeyI', 'KeyJ', 'KeyC', 'KeyU'].includes(c)) // Mac Cmd+Option+I/J/C/U
        || (mod && !e.shiftKey && ['KeyU', 'KeyS'].includes(c));                  // view source, save page
    if (devtools) { e.preventDefault(); e.stopPropagation(); }
}, true);

// --- CHỐNG COPY & CHỤP MÀN HÌNH ---
// Dragging text from another window or tab into an answer box counts as pasting
// (only text dropped on a box; the drag-and-drop games inside the page are not touched)
document.addEventListener('drop', e => {
    const t = e.target;
    if (!t || !(t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    if (isTestActive() && !isTeacherMode) { e.preventDefault(); countCheat('paste'); }
}, true);
document.addEventListener('contextmenu', e => { if (isTestActive() && !isTeacherMode) { e.preventDefault(); countCheat('rightClick'); } });
document.addEventListener('keydown', e => {
    if (!isTestActive() || isTeacherMode) return;
    if ((e.ctrlKey || e.metaKey) && ['c','x','a','s','p','u'].includes(e.key.toLowerCase())) {
        e.preventDefault();
        if (!e.shiftKey && ['c', 'x'].includes(e.key.toLowerCase())) countCheat('copy');
        if (e.key.toLowerCase() === 'u') countCheat('devtools');
    }
    if (e.key === 'PrintScreen' || e.key === 'Snapshot') { e.preventDefault(); shotGuard(true, 2500); }
    // Mac: Cmd+Shift+3 / 4 / 5 (only when the browser receives the keys)
    if (e.metaKey && e.shiftKey && ['3', '4', '5', '#', '$', '%'].includes(e.key)) { e.preventDefault(); countCheat('screenshot'); shotGuard(true, 2500); }
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i','j','c'].includes(e.key.toLowerCase())) { e.preventDefault(); countCheat('devtools'); }
    else if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 's') { e.preventDefault(); countCheat('screenshot'); }
    if (e.key === 'F12') { e.preventDefault(); countCheat('devtools'); }
    // Ctrl, Alt, Windows / Cmd keys and every shortcut with them do nothing during a test
    if (e.ctrlKey || e.altKey || e.metaKey || MODIFIER_KEYS.includes(e.key)) { e.preventDefault(); e.stopPropagation(); }
});
const MODIFIER_KEYS = ['Control', 'Alt', 'AltGraph', 'Meta', 'OS', 'ContextMenu'];
document.addEventListener('keyup', e => {   // Alt released alone would open the browser menu bar
    if (!isTestActive() || isTeacherMode) return;
    if (MODIFIER_KEYS.includes(e.key)) e.preventDefault();
});
document.addEventListener('keyup', e => {
    if (!isTestActive() || isTeacherMode) return;
    if (e.key === 'PrintScreen' || e.key === 'Snapshot') {
        countCheat('screenshot');
        shotGuard(true, 2500);
        try { navigator.clipboard.writeText('').catch(() => {}); } catch (err) {}   // remove the picture from the clipboard
    }
});

// --- Che bài khi chụp màn hình / rời cửa sổ trong lúc làm bài ---
// A web page cannot switch off the computer's or phone's own screenshot function. What it can do:
// black out the test the moment a screenshot key arrives, and while the window is not in front
// (snipping tool, Win+Shift+S, switching apps, the app switcher preview) so the picture shows nothing.
let shotGuardTimer = null;
function shotGuard(on, ms) {
    let el = document.getElementById('shot-guard');
    if (on) {
        if (!isTestActive() || isTeacherMode) return;
        if (!el) {
            el = document.createElement('div'); el.id = 'shot-guard';
            el.innerHTML = '<div><i class="fa-solid fa-eye-slash" style="font-size:48px"></i><div style="margin-top:14px;font-size:24px;font-weight:800">Không được chụp màn hình khi làm bài</div></div>';
            document.body.appendChild(el);
        }
        el.style.display = 'flex';
        clearTimeout(shotGuardTimer);
        if (ms) shotGuardTimer = setTimeout(() => { if (document.hasFocus()) shotGuard(false); }, ms);
    } else if (el) {
        el.style.display = 'none';
    }
}
window.addEventListener('blur', () => shotGuard(true));
window.addEventListener('focus', () => { clearTimeout(shotGuardTimer); shotGuardTimer = setTimeout(() => shotGuard(false), 150); });
document.addEventListener('visibilitychange', () => { if (document.hidden) shotGuard(true); });
// Printing (also from the browser menu) gives an empty page during a test
window.addEventListener('beforeprint', () => { if (isTestActive() && !isTeacherMode) document.documentElement.classList.add('no-print'); });
window.addEventListener('afterprint', () => document.documentElement.classList.remove('no-print'));
(function antiScreenCapture() {
    const style = document.createElement('style');
    style.id = 'anti-copy-style';
    style.textContent = `
        .test-no-select { -webkit-user-select: none !important; user-select: none !important; -webkit-touch-callout: none !important; }
        .test-no-select input, .test-no-select textarea { -webkit-user-select: text !important; user-select: text !important; }
        #shot-guard { position: fixed; inset: 0; z-index: 2147483647; background: #000; color: #fff; display: none; align-items: center; justify-content: center; text-align: center; padding: 24px; }
        @media print { html.no-print body * { visibility: hidden !important; opacity: 0 !important; } html.no-print body { background: #fff !important; } html.no-print body::after { content: 'Không được in bài khi đang làm bài.'; display: block; position: fixed; top: 40%; left: 0; right: 0; text-align: center; font-size: 28px; color: #000; } }
    `;
    document.head.appendChild(style);

})();
function showWatermark() {}
function hideWatermark() {}
function toggleAntiCopy(on) {
    const views = ['view-quiz','view-listening','view-reading','view-fulltest'];
    views.concat(['vs-root']).forEach(id => { const el = document.getElementById(id); if (el) el.classList.toggle('test-no-select', on); });   // vs-root = Vocabulary for Reading / Listening
    if (on) showWatermark(); else hideWatermark();
}

const numberWords = {zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90,hundred:100};
const digitWords = Object.fromEntries(Object.entries(numberWords).map(([k,v])=>[String(v),k]));
function wordToDigit(s) { return s.replace(/\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred)\b/gi, m => String(numberWords[m.toLowerCase()])); }
function digitToWord(s) { return s.replace(/\b(\d+)\b/g, m => digitWords[m] || m); }
const _aM={'pre-a1-starters':'S','a1-movers':'M','a2-flyers':'F','a2-key':'K','b1-preliminary':'B','compact-a2-key':'C','compact-b1-preliminary':'P','moet-6':'V','vocabulary':'Y'};
const _aMR=Object.fromEntries(Object.entries(_aM).map(([k,v])=>[v,k]));
const _aF={'authentic-tests':'at','collins-for-movers':'cm','collins-for-flyers':'cf','collins-for-starters':'cs','i-dictionary':'id','compact-a2-key':'ck','compact-b1-preliminary':'cp','complete-a2-key':'ca','movers-1':'m1','flyers-1':'f1','lop-6':'l6','gap-filling':'gf','vocab-reading':'vr','starters':'st','movers':'mv','flyers':'fl'};
const _aFR=Object.fromEntries(Object.entries(_aF).map(([k,v])=>[v,k]));
const _aSP=[['reading-part-','r'],['listening-part-','l'],['writing-part-','w'],['speaking-part-','s'],['rw-part-','p'],['test-','t'],['unit-','u'],['de-','d']];
function _aSC(s){for(const[f,c]of _aSP){if(s.startsWith(f))return c+s.slice(f.length);}return s;}
function _aSD(s){for(const[f,c]of _aSP){if(s.length>c.length&&s.startsWith(c)&&/^\d/.test(s.slice(c.length)))return f+s.slice(c.length);}return s;}
function encodeAssign(matId,folId,subId,assign){
    const c=[_aM[matId]||matId,_aF[folId]||folId,_aSC(subId),assign].join('|');
    return btoa(c).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function decodeAssign(token){
    try{
        const p=token.replace(/-/g,'+').replace(/_/g,'/');
        const d=atob(p+'=='.slice(0,(4-p.length%4)%4));
        const s=d.split('|');
        if(s.length<4)return null;
        return{materialId:_aMR[s[0]]||s[0],folderId:_aFR[s[1]]||s[1],subfolderId:_aSD(s[2]),assign:s[3]};
    }catch(e){return null;}
}

function normalizeText(s) {
    return s.replace(/[\u2018\u2019\u201A\u0060\u00B4]/g, "'")
            .replace(/[\u201C\u201D\u201E]/g, '"')
            .replace(/[\u2013\u2014]/g, '-')
            .replace(/\s+/g, ' ')
            .toLowerCase().trim();
}
function matchAnswer(userAns, correctAns) {
    const u = normalizeText(userAns), c = normalizeText(correctAns);
    if (u === c) return true;
    const uNoPunct = u.replace(/[.,!?;:]+$/g, ''), cNoPunct = c.replace(/[.,!?;:]+$/g, '');
    if (uNoPunct === cNoPunct) return true;
    if (wordToDigit(u) === wordToDigit(c)) return true;
    if (digitToWord(u) === c || wordToDigit(u) === c) return true;
    // Leading article: "lake" = "a lake" (only for multi-word answers, so single-word grammar answers stay strict)
    const stripArt = x => x.replace(/^(a|an|the) /, '');
    if (/^(a|an|the) \S/.test(cNoPunct) && stripArt(uNoPunct) === stripArt(cNoPunct)) return true;
    // Numbers, times, prices, dates, phone numbers: compare in a canonical form
    if (/\d/.test(c) || /\d/.test(wordToDigit(c))) {
        const ampm = /\b(a\.?m\.?|p\.?m\.?)(?=\s|$)/g;
        const keepAmPm = ampm.test(c);
        const canon = x => wordToDigit(x)
            .replace(/[\u00A3$\u20AC]/g, '')
            .replace(/\b(pounds?|dollars?|euros?)\b/g, '')
            .replace(ampm, m => keepAmPm ? m.replace(/\./g, '') : '')
            .replace(/(\d)\s*:\s*(\d)/g, '$1.$2')
            .replace(/(\d)(st|nd|rd|th)\b/g, '$1')
            .replace(/(\d)[\s-]+(?=\d)/g, '$1')
            .replace(/[.,!?;:]+$/g, '')
            .replace(/\s+/g, ' ').trim();
        const cu = canon(u), cc = canon(c);
        if (cu && cu === cc) return true;
        if (cu && stripArt(cu) === stripArt(cc)) return true;
    }
    return false;
}
function matchAnswerList(userAns, answerList) {
    return answerList.some(a => matchAnswer(userAns, a));
}

function enterFullscreen() {
    const el = document.documentElement;
    if (el.requestFullscreen) el.requestFullscreen().then(lockSystemKeys).catch(() => {});
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    fullscreenActive = true;
}
// Chrome / Edge on a computer: in full screen the page can take the keys the system would use
// (Windows key, Alt+Tab, Ctrl+W, Esc, ...) so they reach the page and are ignored there.
// Not available in Safari / Firefox / phones; Ctrl+Alt+Del and Win+L can never be taken.
function lockSystemKeys() {
    if (isTeacherMode || !navigator.keyboard || !navigator.keyboard.lock) return;
    navigator.keyboard.lock().catch(() => {});
}
function unlockSystemKeys() { try { if (navigator.keyboard && navigator.keyboard.unlock) navigator.keyboard.unlock(); } catch (e) {} }

function exitFullscreen() {
    fullscreenActive = false;
    unlockSystemKeys();
    toggleAntiCopy(false);
    dismissLockscreen();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (document.webkitFullscreenElement && document.webkitExitFullscreen) document.webkitExitFullscreen();
}

document.addEventListener('fullscreenchange', function() {
    if (!document.fullscreenElement && fullscreenActive) {
        handleViolation();
    }
});
document.addEventListener('webkitfullscreenchange', function() {
    if (!document.webkitFullscreenElement && fullscreenActive) {
        handleViolation();
    }
});

// --- TÌM CÂU CHƯA LÀM ---
function findFirstUnansweredListening(data) {
    const d = data || listeningData;
    if (!d) return null;
    for (let i = 0; i < d.parts.length; i++) {
        const part = d.parts[i];
        const ans = listeningAnswers[i];
        if (part.type === 'drag-match') { if (ans.some(a => !a.name || !a.action)) return i; }
        else if (part.type === 'fill-blank') { if (ans.some(a => !a.trim())) return i; }
        else if (part.type === 'drag-match-letters') { if (ans.some(a => !a)) return i; }
        else if (part.type === 'multiple-choice-abc') { if (ans.some(a => a < 0)) return i; }
        else if (part.type === 'color-write') { if (ans.some(a => !a.item || !a.answer)) return i; }
    }
    return null;
}

function findFirstUnansweredReading(data) {
    const d = data || readingData;
    if (!d) return null;
    for (let i = 0; i < d.parts.length; i++) {
        const part = d.parts[i];
        const ans = readingAnswers[i];
        if (part.type === 'definition-match') { if (ans.some(a => !a.trim())) return i; }
        else if (part.type === 'conversation-choice' || part.type === 'grammar-cloze') { if (ans.some(a => a < 0)) return i; }
        else if (part.type === 'story-fill') { if (ans.blanks.some(a => !a.trim()) || (part.titleQuestion && ans.title < 0)) return i; }
        else if (part.type === 'story-write' || part.type === 'picture-write') { if (ans.some(a => !a.trim())) return i; }
        else if (part.type === 'fill-blank-reading') { if (ans.some(a => Array.isArray(a) ? a.some(v => !v.trim()) : !a.trim())) return i; }
        else if (part.type === 'sentence-transform' || part.type === 'error-correction' || part.type === 'word-box-fill' || part.type === 'reading-match-persons' || part.type === 'picture-story-write' || part.type === 'free-writing' || part.type === 'drag-match-letters' || part.type === 'listening-gap') { if (ans.some(a => typeof a === 'string' && !a.trim())) return i; }
        else if (part.type === 'multiple-choice-abc') { if (ans.some(a => a < 0)) return i; }
        else if (part.type === 'fill-blank') { if (ans.some(a => typeof a === 'string' && !a.trim())) return i; }
    }
    return null;
}

// --- LISTENING TEST LOGIC ---
let listeningData = null;
let listeningAnswers = {};
let activePart = 0;
let listeningSubmitted = false;
let listeningCanReview = false;
// KET Authentic Tests run (set by ket-authentic-tests.js before the student code): grade + grade-based review
let authenticGrading = false;
let selectedBank = null;
let currentStudent = null;
let studentsData = null;
let listeningStartTime = null;
let listeningAudioPlayed = {};

// Anti-spam: prevent rapid random answer clicking
let lastAnswerTime = 0;
let spamWaitUntil = 0; // timestamp when student can next answer
let spamPenaltySec = 15; // current penalty (starts 15s, max 30s)
const ANTI_SPAM_MATERIALS = ['a2-key', 'b1-preliminary', 'b2-first', 'c1-advanced'];
function checkAntiSpam() {
    if (isTeacherMode) return true;
    if (!ANTI_SPAM_MATERIALS.includes(currentMaterialId)) return true;
    const now = Date.now();
    // If currently in penalty period
    if (now < spamWaitUntil) {
        let remainSec = Math.ceil((spamWaitUntil - now) / 1000);
        Swal.fire({
            title: 'Chậm lại!',
            html: `Bạn cần suy nghĩ kĩ hơn trước khi chọn đáp án.<br><span id="spam-countdown" style="font-size:28px;color:#ef4444;font-weight:700">${remainSec}</span> <span style="font-size:20px;color:#ef4444;font-weight:600">giây</span>`,
            icon: 'warning',
            showConfirmButton: false,
            allowOutsideClick: false,
            allowEscapeKey: false,
            didOpen: () => {
                const el = document.getElementById('spam-countdown');
                const iv = setInterval(() => {
                    remainSec--;
                    if (el) el.textContent = remainSec;
                    if (remainSec <= 0) { clearInterval(iv); Swal.close(); }
                }, 1000);
            }
        });
        return false;
    }
    // Check if too fast (< 10 seconds since last answer)
    if (lastAnswerTime > 0 && (now - lastAnswerTime) < 10000) {
        spamWaitUntil = now + spamPenaltySec * 1000;
        spamPenaltySec = Math.min(30, spamPenaltySec + 5);
        lastAnswerTime = now;
        let remainSec = spamPenaltySec - 5;
        Swal.fire({
            title: 'Chậm lại!',
            html: `Bạn cần suy nghĩ kĩ hơn trước khi chọn đáp án.<br><span id="spam-countdown" style="font-size:28px;color:#ef4444;font-weight:700">${remainSec}</span> <span style="font-size:20px;color:#ef4444;font-weight:600">giây</span>`,
            icon: 'warning',
            showConfirmButton: false,
            allowOutsideClick: false,
            allowEscapeKey: false,
            didOpen: () => {
                const el = document.getElementById('spam-countdown');
                const iv = setInterval(() => {
                    remainSec--;
                    if (el) el.textContent = remainSec;
                    if (remainSec <= 0) { clearInterval(iv); Swal.close(); }
                }, 1000);
            }
        });
        return false;
    }
    lastAnswerTime = now;
    return true;
}

async function loadStudents() {
    if (studentsData) return studentsData;
    try {
        const res = await fetch('./data/students.json');
        studentsData = await res.json();
        return studentsData;
    } catch(e) { return null; }
}

function findStudent(code) {
    if (!studentsData) return null;
    for (const cls of studentsData.classes) {
        const s = cls.students.find(s => s.code === code);
        if (s) return { ...s, class: cls.name };
    }
    return null;
}

function getUrlModeParam() {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode');
    if (mode === 'exam' || mode === 'practice') return mode;
    return null;
}

async function askStudentCode(data, title, testType) {
    await loadStudents();
    const matColor = getMaterialColor();
    const { value: code } = await Swal.fire({
        html: `<div style="text-align:center;padding:8px 0">
            <div style="width:70px;height:70px;border-radius:50%;background:linear-gradient(135deg,${matColor},${matColor}cc);display:flex;align-items:center;justify-content:center;margin:0 auto 16px">
                <i class="fa-solid fa-id-card" style="font-size:28px;color:white"></i>
            </div>
            <div style="font-size:22px;font-weight:800;color:#1e293b;margin-bottom:4px">Nhập mã học sinh</div>
            <div style="font-size:20px;color:#94a3b8">Nhập mã để bắt đầu làm bài</div>
        </div>`,
        input: 'password',
        inputPlaceholder: '',
        inputAttributes: { autocomplete: 'off', style: 'text-align:center;font-size:1.5rem;font-weight:800;letter-spacing:0.15em;padding:14px;border:2px solid #e2e8f0;border-radius:14px' },
        didOpen: (popup) => {
            const inputWrap = popup.querySelector('.swal2-input-container') || popup.querySelector('.swal2-input').parentElement;
            inputWrap.style.position = 'relative';
            const eyeBtn = document.createElement('button');
            eyeBtn.type = 'button';
            eyeBtn.innerHTML = '<i class="fa-solid fa-eye" style="font-size:20px;color:#94a3b8"></i>';
            eyeBtn.style.cssText = 'position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:10px 12px;z-index:10';
            eyeBtn.addEventListener('click', function() {
                const inp = popup.querySelector('.swal2-input');
                const icon = this.querySelector('i');
                if (inp.type === 'password') { inp.type = 'text'; icon.className = 'fa-solid fa-eye-slash'; }
                else { inp.type = 'password'; icon.className = 'fa-solid fa-eye'; }
                icon.style.fontSize = '20px'; icon.style.color = '#94a3b8';
            });
            inputWrap.appendChild(eyeBtn);
            // Keep the eye inside the input box (the wrapper can be wider than the input)
            const placeEye = () => {
                const inp = popup.querySelector('.swal2-input'), wr = inputWrap.getBoundingClientRect(), ir = inp.getBoundingClientRect();
                eyeBtn.style.right = Math.max(0, wr.right - ir.right + 2) + 'px';
                eyeBtn.style.top = (ir.top - wr.top + ir.height / 2) + 'px';
            };
            placeEye(); setTimeout(placeEye, 350);
        },
        showCancelButton: true,
        cancelButtonText: 'Huỷ',
        confirmButtonText: '<i class="fa-solid fa-arrow-right" style="margin-right:6px"></i> Tiếp tục',
        confirmButtonColor: matColor,
        inputValidator: (val) => {
            if (!val) return 'Vui lòng nhập mã học sinh';
            if (isBypassCode(val)) return null;
            const student = findStudent(val.trim());
            if (!student) return 'Mã học sinh không tồn tại';
        }
    });
    if (!code) return;
    if (isBypassCode(code)) {
        isTeacherMode = true;
        sessionStorage.setItem('elm_teacher_mode', 'true');
        currentStudent = { name: 'Giáo viên', englishName: '', class: '', code: TEACHER_BYPASS_CODE };
        if (testType === 'fulltest') {
            const urlMode = getUrlModeParam();
            if (urlMode) {
                isExamMode = urlMode === 'exam';
            } else {
                const modeResult = await askExamMode();
                if (modeResult === null) return askStudentCode(data, title, testType);
                isExamMode = modeResult === 'exam';
            }
            openFullTest(data._ftLis, data._ftRead, title);
        }
        else if (testType === 'reading') { isExamMode = false; openReadingTest(data, title); }
        else if (testType === 'quiz') { isExamMode = false; openMultipleChoiceQuiz(data, title); }
        else if (testType === 'vocabseq') { isExamMode = false; window.openVocabSequence(data, title); }
        else { isExamMode = false; openListeningTest(data, title); }
        return;
    }
    isTeacherMode = false;
    sessionStorage.removeItem('elm_teacher_mode');
    const student = findStudent(code.trim());
    const engName = student.englishName ? `<div style="font-size:20px;font-weight:700;color:${matColor};margin-top:2px">${student.englishName}</div>` : '';
    const initials = (student.englishName || student.name).charAt(0).toUpperCase();
    const { isConfirmed } = await Swal.fire({
        html: `<div style="text-align:center;padding:10px 0">
            <div style="width:90px;height:90px;border-radius:50%;background:linear-gradient(135deg,${matColor},${matColor}bb);display:flex;align-items:center;justify-content:center;margin:0 auto 16px;box-shadow:0 8px 24px ${matColor}40;position:relative">
                <span style="font-size:36px;font-weight:800;color:white">${initials}</span>
                <div style="position:absolute;bottom:2px;right:2px;width:24px;height:24px;background:#22c55e;border-radius:50%;border:3px solid white;display:flex;align-items:center;justify-content:center">
                    <i class="fa-solid fa-check" style="font-size:20px;color:white"></i>
                </div>
            </div>
            <div style="font-size:24px;font-weight:800;color:#1e293b;margin-bottom:2px">${student.name}</div>
            ${engName}
            <div style="display:flex;gap:12px;justify-content:center;margin-top:14px">
                <div style="background:linear-gradient(135deg,#f1f5f9,#e2e8f0);padding:8px 18px;border-radius:12px;display:flex;align-items:center;gap:6px">
                    <i class="fa-solid fa-school" style="color:${matColor};font-size:20px"></i>
                    <span style="font-weight:700;color:#334155;font-size:20px">${student.class}</span>
                </div>
                <div style="background:linear-gradient(135deg,#f1f5f9,#e2e8f0);padding:8px 18px;border-radius:12px;display:flex;align-items:center;gap:6px">
                    <i class="fa-solid fa-hashtag" style="color:${matColor};font-size:20px"></i>
                    <span style="font-weight:700;color:#334155;font-size:20px">${student.code}</span>
                </div>
            </div>
        </div>`,
        confirmButtonText: '<i class="fa-solid fa-rocket" style="margin-right:6px"></i> Bắt đầu làm bài',
        cancelButtonText: '<i class="fa-solid fa-arrow-left" style="margin-right:4px"></i> Quay lại',
        showCancelButton: true,
        confirmButtonColor: matColor,
        width: 420
    });
    if (!isConfirmed) return askStudentCode(data, title, testType);
    currentStudent = student;
    if (testType === 'fulltest') {
        const urlMode = getUrlModeParam();
        if (urlMode) {
            isExamMode = urlMode === 'exam';
        } else {
            const modeResult = await askExamMode();
            if (modeResult === null) return askStudentCode(data, title, testType);
            isExamMode = modeResult === 'exam';
        }
        openFullTest(data._ftLis, data._ftRead, title);
    } else if (testType === 'reading') {
        isExamMode = false;
        openReadingTest(data, title);
    } else if (testType === 'quiz') {
        isExamMode = false;
        openMultipleChoiceQuiz(data, title);
    } else if (testType === 'vocabseq') {
        isExamMode = false;
        window.openVocabSequence(data, title);
    } else {
        isExamMode = false;
        openListeningTest(data, title);
    }
}

function openListeningTest(data, title) {
    toggleAntiCopy(true);
    authenticGrading = !!window.ketAuthenticPending && currentMaterialId === 'a2-key';
    listeningData = data;
    listeningAnswers = {};
    activePart = 0;
    listeningSubmitted = false;
    listeningCanReview = false;
    selectedBank = null;
    listeningAudioPlayed = {};
    lastAnswerTime = 0; spamWaitUntil = 0; spamPenaltySec = 15;

    data.parts.forEach((part, i) => {
        if (part.type === 'drag-match') {
            listeningAnswers[i] = part.answers.map(() => ({ name: '', action: '' }));
        } else if (part.type === 'fill-blank') {
            listeningAnswers[i] = part.rows.map(() => '');
        } else if (part.type === 'drag-match-letters') {
            listeningAnswers[i] = part.answers.map(() => '');
        } else if (part.type === 'multiple-choice-abc') {
            listeningAnswers[i] = part.items.map(() => -1);
        } else if (part.type === 'color-write') {
            listeningAnswers[i] = part.items.map(() => ({ item: '', answer: '' }));
        }
    });

    listeningStartTime = Date.now();

    document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
    document.getElementById('view-listening').classList.add('active');
    document.getElementById('main-nav').classList.add('hidden');
    document.getElementById('listening-title').textContent = title;

    const infoEl = document.getElementById('listening-student-info');
    if (currentStudent) {
        const eng = currentStudent.englishName ? ` (${currentStudent.englishName})` : '';
        infoEl.innerHTML = `<i class="fa-solid fa-user-check text-turtle-500"></i>
            <span class="font-semibold text-slate-700">${currentStudent.name}${eng}</span>
            <span class="text-slate-400">|</span>
            <span class="text-slate-500">${currentStudent.class}</span>`;
    } else {
        infoEl.innerHTML = '';
    }

    renderListeningTabs();
    renderListeningPart();
    enterFullscreen();
}

function renderListeningTabs() {
    const tabs = document.getElementById('listening-tabs');
    tabs.innerHTML = '';
    listeningData.parts.forEach((part, i) => {
        const btn = document.createElement('button');
        btn.className = `part-tab px-5 py-2 rounded-xl font-bold text-sm ${i === activePart ? 'active' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`;
        btn.textContent = part.title;
        btn.onclick = () => { activePart = i; selectedBank = null; renderListeningTabs(); renderListeningPart(); };
        tabs.appendChild(btn);
    });
    updateListeningNav();
}
function updateListeningNav() {
    const backBtn = document.getElementById('btn-back-listening');
    const nextBtn = document.getElementById('btn-next-listening');
    if (backBtn) backBtn.style.visibility = activePart === 0 ? 'hidden' : 'visible';
    if (nextBtn) nextBtn.style.visibility = activePart >= listeningData.parts.length - 1 ? 'hidden' : 'visible';
}
function navListeningPart(dir) {
    const newIdx = activePart + dir;
    if (newIdx >= 0 && newIdx < listeningData.parts.length) {
        activePart = newIdx; selectedBank = null; renderListeningTabs(); renderListeningPart();
    }
}

function renderListeningPart() {
    const part = listeningData.parts[activePart];
    const audio = document.getElementById('listening-audio-player');
    const audioIsPlaying = audio && !audio.paused && !audio.ended;

    if (part.audio && audio && !audioIsPlaying) {
        if (audio.getAttribute('src') !== part.audio) { audio.src = part.audio; audio.load(); }
    }

    if (listeningCanReview && hasAuthReview(part) && ['multiple-choice-abc', 'fill-blank', 'drag-match-letters'].includes(part.type)) renderAuthListeningReview(part);
    else if (part.type === 'drag-match') renderDragMatch(part);
    else if (part.type === 'fill-blank') renderFillBlank(part);
    else if (part.type === 'drag-match-letters') renderDragLetters(part);
    else if (part.type === 'multiple-choice-abc') renderMultipleChoiceABC(part);
    else if (part.type === 'color-write') renderColorWrite(part);

    if (!part.audio) {
        audio.removeAttribute('src');
        audio.style.display = 'none';
        const content = document.getElementById('listening-content');
        content.insertAdjacentHTML('afterbegin', '<p class="mb-4 rounded-xl bg-amber-50 p-3 text-amber-800">Chưa có tệp âm thanh cho bài nghe này.</p>');
        return;
    }

    if (audio) {
        if (audioIsPlaying) {
            // Don't touch audio UI while audio is playing
        } else if (part.audio && !isTeacherMode && !listeningSubmitted && !listeningCanReview) {
            setupAudioOneTime(audio, activePart, listeningAudioPlayed);
        } else {
            audio.style.display = '';
            audio.setAttribute('controls', '');
            const wrapper = audio.parentElement;
            if (wrapper) {
                const btn = wrapper.querySelector('.exam-play-btn');
                if (btn) btn.remove();
                const msg = wrapper.querySelector('.audio-played-msg');
                if (msg) msg.remove();
            }
        }
    }
}

// ===== KET Authentic Tests – answer review with a script and a Hint for every question =====
// Used only in the full review (answers shown: Grade B+ or teacher) of parts that carry per-question data:
//   listening items / rows / answers: script [{speaker,text}] (that question's part of the recording) + evidence [strings]
//   reading Parts 1–3: evidence [strings] in the text; Parts 4–5: hint (short Vietnamese explanation)
// Left = the student's work, right = that question's script (hidden until "Script"); "Hint" marks the reason.
const rvEsc = t => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function rvMark(text, evidence, q) {
    let html = rvEsc(text);
    (evidence || []).forEach(ev => {
        const e = rvEsc(ev).trim(); if (!e) return;
        const i = html.indexOf(e); if (i < 0) return;
        html = html.slice(0, i) + `<span class="rv-ev" data-q="${q}">` + e + '</span>' + html.slice(i + e.length);
    });
    return html;
}
function rvStyle() {
    if (document.getElementById('rv-style')) return;
    const st = document.createElement('style'); st.id = 'rv-style';
    st.textContent = `.rv-row{display:flex;gap:16px;align-items:flex-start;background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:14px;margin-bottom:14px;box-shadow:0 1px 3px rgba(0,0,0,.05)}
.rv-left{flex:1 1 50%;min-width:0}.rv-right{flex:1 1 50%;min-width:0}
.rv-btns{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px}
.rv-btn{padding:6px 16px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;font-weight:700;font-size:20px;cursor:pointer;color:#334155}
.rv-btn.on{background:#0f766e;border-color:#0f766e;color:#fff}.rv-btn.hint.on{background:#f59e0b;border-color:#f59e0b}
.rv-script{display:none;background:#fffbeb;border:1px solid #fde68a;border-radius:14px;padding:10px 12px;font-size:20px;line-height:1.5}
.rv-script.open{display:block}.rv-script p{margin:4px 0}.rv-sp{font-weight:800;color:#0f766e;margin-right:6px}.rv-nar{color:#64748b;font-style:italic}
.rv-hint-on .rv-ev,.rv-ev.on{font-weight:800;background:#fde047;border-radius:4px;padding:0 2px;color:#111827}
.rv-explain{display:none;margin-top:8px;padding:8px 12px;border-radius:12px;background:#fef9c3;border:1px solid #fde047;font-size:20px;color:#713f12}
.rv-explain.open{display:block}
.rv-opt{padding:6px 12px;border-radius:10px;margin:4px 0;font-size:20px;border:1px solid #e2e8f0;background:#f8fafc}
.rv-opt.ok{background:#22c55e;color:#fff;border-color:#22c55e}.rv-opt.bad{background:#f87171;color:#fff;border-color:#f87171}
.rv-q{font-weight:700;font-size:20px;color:#1e293b;margin-bottom:6px;white-space:pre-line}
.rv-text{white-space:pre-line;font-size:20px;line-height:1.6;color:#1e293b}
.rv-passage{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:16px;white-space:pre-line;font-size:20px;line-height:1.7}
.rv-gap{font-weight:800;padding:0 6px;border-radius:6px}.rv-gap.ok{background:#dcfce7;color:#15803d}.rv-gap.bad{background:#fee2e2;color:#b91c1c}
@media (max-width:768px){.rv-row{flex-direction:column}.rv-left,.rv-right{flex:1 1 auto;width:100%}}`;
    document.head.appendChild(st);
}
// buttons: Script (show / hide the script box) and Hint (mark the reason; opens the script too)
window.rvToggle = function (btn, kind) {
    const row = btn.closest('.rv-row, .rv-item'); if (!row) return;
    const on = !btn.classList.contains('on'); btn.classList.toggle('on', on);
    const box = row.querySelector('.rv-script'), ex = row.querySelector('.rv-explain');
    if (kind === 'script') { if (box) box.classList.toggle('open', on); return; }
    if (box && on) { box.classList.add('open'); const sb = row.querySelector('.rv-btn.script'); if (sb) sb.classList.add('on'); }
    if (ex) ex.classList.toggle('open', on);
    const q = row.getAttribute('data-q');
    row.classList.toggle('rv-hint-on', on);
    // reading: the reason is in the shared passage
    document.querySelectorAll(`.rv-passage .rv-ev[data-q="${q}"], .rv-texts .rv-ev[data-q="${q}"]`).forEach((el, k) => { el.classList.toggle('on', on); if (on && k === 0) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
};
function rvButtons(hasScript, hasHint) {
    return `<div class="rv-btns">${hasScript ? '<button type="button" class="rv-btn script" onclick="rvToggle(this,\'script\')"><i class="fa-solid fa-scroll mr-1"></i>Script</button>' : ''}${hasHint ? '<button type="button" class="rv-btn hint" onclick="rvToggle(this,\'hint\')"><i class="fa-solid fa-lightbulb mr-1"></i>Hint</button>' : ''}</div>`;
}
function rvScriptBox(lines, evidence, q) {
    return `<div class="rv-script">${(lines || []).map(l => /^narrator$/i.test(l.speaker || '') ? `<p class="rv-nar">${rvMark(l.text, evidence, q)}</p>` : `<p><span class="rv-sp">${rvEsc(l.speaker)}:</span>${rvMark(l.text, evidence, q)}</p>`).join('')}</div>`;
}
function hasAuthReview(part) {
    const list = part.items || part.rows || part.answers || [];
    return list.some(x => x && (x.script || x.evidence || x.hint));
}
function renderAuthListeningReview(part) {
    rvStyle();
    const content = document.getElementById('listening-content');
    const answers = listeningAnswers[activePart] || [];
    const letters = ['A', 'B', 'C', 'D'];
    let html = `<div class="writing-container mx-auto" style="${getListeningWidth()}min-width:320px;">`;
    if (part.instructions) html += `<p class="mb-3 text-slate-600" style="font-size:20px"><i class="fa-solid fa-circle-info mr-1"></i>${rvEsc(part.instructions)}</p>`;
    if (part.type === 'drag-match-letters' && part.optionLabels) html += `<div class="rv-row" style="display:block"><b style="font-size:20px">Options:</b> <span style="font-size:20px">${Object.entries(part.optionLabels).map(([k, v]) => `<b>${k}</b> ${rvEsc(v)}`).join(' · ')}</span></div>`;
    const list = part.type === 'fill-blank' ? part.rows : part.type === 'drag-match-letters' ? part.answers : part.items;
    list.forEach((it, i) => {
        const num = it.num || (part.type === 'drag-match-letters' ? 21 + i : i + 1);
        let left = '';
        if (part.type === 'multiple-choice-abc') {
            left += `<div class="rv-q">${num}. ${rvEsc(it.question)}</div>`;
            if (it.image) left += `<img src="${it.image}" alt="" style="width:100%;max-height:260px;object-fit:contain;border-radius:12px;border:1px solid #e2e8f0;margin-bottom:6px">`;
            it.options.forEach((o, j) => { const cls = j === it.answer ? 'ok' : (answers[i] === j ? 'bad' : ''); left += `<div class="rv-opt ${cls}"><b>${letters[j]}</b>. ${rvEsc(o)}${answers[i] === j ? ' <i class="fa-solid fa-user-check" title="Em chọn"></i>' : ''}</div>`; });
        } else if (part.type === 'fill-blank') {
            const all = [it.answer, ...(it.altAnswers || [])];
            const ok = matchAnswerList(answers[i] || '', all);
            left += `<div class="rv-q">${num}. ${rvEsc(it.label)} ${rvEsc(it.prefix || '')}</div>
                <div class="rv-opt ${ok ? 'ok' : 'bad'}">Em viết: <b>${rvEsc(answers[i] || '—')}</b></div>${ok ? '' : `<div class="rv-opt ok">Đáp án: <b>${rvEsc(it.answer)}</b></div>`}`;
        } else {
            const lab = k => k ? `${k}${part.optionLabels && part.optionLabels[k] ? ' – ' + rvEsc(part.optionLabels[k]) : ''}` : '—';
            const ok = answers[i] === it.answer;
            left += `<div class="rv-q">${num}. ${rvEsc(it.person)}</div><div class="rv-opt ${ok ? 'ok' : 'bad'}">Em chọn: <b>${lab(answers[i])}</b></div>${ok ? '' : `<div class="rv-opt ok">Đáp án: <b>${lab(it.answer)}</b></div>`}`;
        }
        const lines = it.script || part.script || [];
        html += `<div class="rv-row" data-q="${num}"><div class="rv-left">${left}</div><div class="rv-right">${rvButtons(lines.length > 0, (it.evidence || []).length > 0)}${rvScriptBox(lines, it.evidence, num)}</div></div>`;
    });
    content.innerHTML = html + '</div>';
}
function renderAuthReadingReview(part) {
    rvStyle();
    const content = document.getElementById('reading-content');
    const ans = readingAnswers[activeReadingPart] || [];
    const letters = ['A', 'B', 'C', 'D'];
    const optList = (it, i) => it.options.map((o, j) => `<div class="rv-opt ${j === it.answer ? 'ok' : (ans[i] === j ? 'bad' : '')}"><b>${letters[j]}</b>. ${rvEsc(o)}${ans[i] === j ? ' <i class="fa-solid fa-user-check" title="Em chọn"></i>' : ''}</div>`).join('');
    let html = `<div class="mx-auto" style="max-width:1200px">`;
    if (part.instructions) html += `<p class="mb-3 text-slate-600" style="font-size:20px"><i class="fa-solid fa-circle-info mr-1"></i>${rvEsc(part.instructions)}</p>`;
    if (part.type === 'multiple-choice-abc' && !part.passage) {
        // Part 1: each question has its own short text
        part.items.forEach((it, i) => {
            html += `<div class="rv-row rv-item" data-q="${it.num}"><div class="rv-left"><div class="rv-text"><b>${it.num}.</b> ${rvMark(it.question, it.evidence, it.num)}</div></div>
                <div class="rv-right">${rvButtons(false, (it.evidence || []).length > 0)}${optList(it, i)}</div></div>`;
        });
    } else if (part.type === 'multiple-choice-abc' || part.type === 'reading-match-persons') {
        const ev = {}; (part.items || []).forEach(it => (it.evidence || []).forEach(e => { (ev[it.num] = ev[it.num] || []).push(e); }));
        let left;
        if (part.type === 'reading-match-persons') {
            left = `<div class="rv-texts">${part.persons.map(pp => { let t = rvEsc(pp.text); part.items.forEach(it => (it.evidence || []).forEach(e => { const x = rvEsc(e).trim(); const k = t.indexOf(x); if (x && k >= 0 && (!it.evidenceIn || it.evidenceIn === pp.letter)) t = t.slice(0, k) + `<span class="rv-ev" data-q="${it.num}">` + x + '</span>' + t.slice(k + x.length); })); return `<div class="rv-passage" style="margin-bottom:10px"><b>${pp.letter}. ${rvEsc(pp.name)}</b>\n${t}</div>`; }).join('')}</div>`;
        } else {
            let t = rvEsc(part.passage);
            part.items.forEach(it => (it.evidence || []).forEach(e => { const x = rvEsc(e).trim(); const k = t.indexOf(x); if (x && k >= 0) t = t.slice(0, k) + `<span class="rv-ev" data-q="${it.num}">` + x + '</span>' + t.slice(k + x.length); }));
            left = `<div class="rv-passage">${t}</div>`;
        }
        html += `<div class="resp-row" style="display:flex;gap:16px;align-items:flex-start"><div class="resp-col" style="width:50%"><div class="sticky top-4" style="max-height:85vh;overflow:auto">${left}</div></div><div class="resp-col" style="width:50%">`;
        part.items.forEach((it, i) => {
            const body = part.type === 'reading-match-persons'
                ? `<div class="rv-opt ${String(ans[i]).toUpperCase() === it.answer ? 'ok' : 'bad'}">Em chọn: <b>${rvEsc(ans[i] || '—')}</b></div>${String(ans[i]).toUpperCase() === it.answer ? '' : `<div class="rv-opt ok">Đáp án: <b>${rvEsc(it.answer)}</b></div>`}`
                : optList(it, i);
            html += `<div class="rv-row rv-item" data-q="${it.num}" style="display:block"><div class="rv-q">${it.num}. ${rvEsc(it.question)}</div>${body}${rvButtons(false, (it.evidence || []).length > 0)}</div>`;
        });
        html += `</div></div>`;
    } else {
        // Parts 4–5: passage with the answers, then each question with its explanation
        let gi = 0;
        const passage = rvEsc(part.passage).replace(/\.{4,}([A-Za-z]+)\.{4,}/g, (m, w) => `<u><b>${w}</b></u>`).replace(/(?:\(\d+\)\s*)?\.{4,}/g, () => {
            const it = part.items[gi], i = gi++; if (!it) return '……';
            const ok = part.type === 'grammar-cloze' ? ans[i] === it.answer : matchAnswer(ans[i] || '', it.answer);
            const stud = part.type === 'grammar-cloze' ? (ans[i] != null && ans[i] !== '' ? it.options[ans[i]] : '—') : (ans[i] || '—');
            const right = part.type === 'grammar-cloze' ? it.options[it.answer] : it.answer;
            return `<b>(${it.num})</b> <span class="rv-gap ${ok ? 'ok' : 'bad'}">${rvEsc(stud)}</span>${ok ? '' : ` <span class="rv-gap ok">${rvEsc(right)}</span>`}`;
        });
        html += `<div class="rv-passage" style="margin-bottom:14px">${passage}</div>`;
        part.items.forEach((it, i) => {
            const right = part.type === 'grammar-cloze' ? it.options[it.answer] : it.answer;
            const body = part.type === 'grammar-cloze' ? optList(it, i) : `<div class="rv-opt ${matchAnswer(ans[i] || '', it.answer) ? 'ok' : 'bad'}">Em viết: <b>${rvEsc(ans[i] || '—')}</b></div>${matchAnswer(ans[i] || '', it.answer) ? '' : `<div class="rv-opt ok">Đáp án: <b>${rvEsc(right)}</b></div>`}`;
            html += `<div class="rv-row rv-item" data-q="${it.num}" style="display:block"><div class="rv-q">${it.num}.</div>${body}${rvButtons(false, !!it.hint)}${it.hint ? `<div class="rv-explain"><i class="fa-solid fa-lightbulb mr-1"></i>${rvEsc(it.hint)}</div>` : ''}</div>`;
        });
    }
    content.innerHTML = html + '</div>';
}

function selectChip(value, bankType, el) {
    if (listeningSubmitted) return;
    document.querySelectorAll('.bank-chip.selected').forEach(c => c.classList.remove('selected'));
    if (selectedBank && selectedBank.value === value && selectedBank.type === bankType) {
        selectedBank = null; return;
    }
    selectedBank = { value, type: bankType };
    el.classList.add('selected');
}

function reRenderListening() {
    if (fullTestMode) renderFullTestPart();
    else renderListeningPart();
}
function reRenderReading() {
    if (fullTestMode) renderFullTestPart();
    else renderReadingPart();
}

function clickSlot(rowIdx, colType) {
    if (listeningSubmitted) return;
    if (!checkAntiSpam()) return;
    const answers = listeningAnswers[activePart];

    if (answers[rowIdx][colType || 'value']) {
        answers[rowIdx][colType || 'value'] = '';
        selectedBank = null;
        reRenderListening();
        return;
    }

    if (!selectedBank || selectedBank.type !== colType) return;

    answers[rowIdx][colType || 'value'] = selectedBank.value;
    selectedBank = null;
    reRenderListening();
}

function clickLetterSlot(rowIdx) {
    if (listeningSubmitted) return;
    if (!checkAntiSpam()) return;
    const answers = listeningAnswers[activePart];

    if (answers[rowIdx]) {
        answers[rowIdx] = '';
        selectedBank = null;
        reRenderListening();
        return;
    }

    if (!selectedBank || selectedBank.type !== 'letter') return;
    answers[rowIdx] = selectedBank.value;
    selectedBank = null;
    reRenderListening();
}

// Audio script of a listening Part, shown only in full review. Two formats: audioScript (one text per
// question) or script [{speaker, text}] (KET Authentic Tests: the whole Part, speaker by speaker).
function renderScriptLines(lines) {
    const esc = t => String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const colors = ['#0f766e', '#7c3aed', '#c2410c', '#1d4ed8', '#be185d'];
    const who = [];
    let html = `<div class="mt-4 bg-amber-50 border border-amber-200 rounded-2xl p-4">
        <h4 class="font-bold text-amber-700 mb-3" style="font-size:22px"><i class="fa-solid fa-headphones mr-1"></i> Audio Script</h4>
        <div class="bg-white rounded-xl p-4 border border-amber-100" style="display:grid;grid-template-columns:max-content 1fr;gap:10px 14px;align-items:baseline">`;
    lines.forEach(l => {
        const sp = l.speaker || '';
        const nar = /^narrator$/i.test(sp);
        if (!nar && who.indexOf(sp) < 0) who.push(sp);
        const c = nar ? '#64748b' : colors[who.indexOf(sp) % colors.length];
        html += `<div style="font-size:20px;font-weight:800;color:${c};white-space:nowrap">${nar ? '' : esc(sp) + ':'}</div>
            <div style="font-size:20px;color:${nar ? '#64748b' : '#1e293b'};${nar ? 'font-style:italic' : ''}">${esc(l.text)}</div>`;
    });
    return html + '</div></div>';
}
function renderAudioScripts(part) {
    if (listeningCanReview && Array.isArray(part.script) && part.script.length && typeof part.script[0] === 'object') return renderScriptLines(part.script);
    if (!listeningCanReview || !part.audioScript || part.audioScript.length === 0) return '';
    let html = `<div class="mt-4 bg-amber-50 border border-amber-200 rounded-2xl p-4">
        <h4 class="font-bold text-amber-700 mb-3"><i class="fa-solid fa-headphones mr-1"></i> Audio Script</h4>
        <div class="space-y-3">`;
    part.audioScript.forEach((script, i) => {
        html += `<div class="bg-white rounded-xl p-3 border border-amber-100">
            <span class="font-bold text-turtle-600 mr-2" style="font-size:20px;">${i + 1}.</span>
            <span class="text-slate-700 whitespace-pre-line" style="font-size:20px;">${script.replace(/\n/g, '<br>')}</span>
        </div>`;
    });
    html += `</div></div>`;
    return html;
}

function getListeningWidth() { return currentMaterialId.startsWith('a2-key') ? 'width:75%;max-width:1200px;' : 'width:100%;'; }

function renderDragMatch(part) {
    const content = document.getElementById('listening-content');
    const answers = listeningAnswers[activePart];
    const usedNames = answers.map(a => a.name).filter(Boolean);
    const usedActions = answers.map(a => a.action).filter(Boolean);

    let html = `
    <div class="writing-container mx-auto" style="${getListeningWidth()}min-width:320px;">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>
        <div class="question-image-layout flex flex-col lg:flex-row gap-6">
            <div class="question-image-col lg:w-5/12 shrink-0">
                <img src="${part.image}" alt="Part 1" class="w-full rounded-2xl shadow-md border">
            </div>
            <div class="question-answer-col lg:w-7/12 flex flex-col gap-4">
                <div class="bg-white rounded-2xl shadow-sm border overflow-hidden">
                    <table class="listening-table w-full">
                        <thead><tr class="bg-turtle-50">
                            <th class="p-3 text-left text-turtle-700 font-bold w-12" style="font-size:20px;">#</th>
                            <th class="p-3 text-left text-turtle-700 font-bold" style="font-size:20px;">Name</th>
                            <th class="p-3 text-left text-turtle-700 font-bold" style="font-size:20px;">Action</th>
                        </tr></thead>
                        <tbody>
                            <tr class="bg-green-50">
                                <td class="p-3 font-bold text-green-600" style="font-size:20px;">Ex</td>
                                <td class="p-3 font-semibold text-green-700" style="font-size:20px;">${part.example.name}</td>
                                <td class="p-3 text-green-700" style="font-size:20px;">${part.example.action}</td>
                            </tr>`;

    for (let i = 0; i < answers.length; i++) {
        const nameClass = answers[i].name ? 'filled' : '';
        const actionClass = answers[i].action ? 'filled' : '';
        let nameExtra = '', actionExtra = '';
        if (listeningCanReview) {
            const validName = part.answers.some(correct => correct.name === answers[i].name);
            const correctPair = part.answers.some(correct => correct.name === answers[i].name && correct.action === answers[i].action);
            nameExtra = validName ? 'border-green-500 bg-green-50 text-green-700' : 'border-red-400 bg-red-50 text-red-700';
            actionExtra = correctPair ? 'border-green-500 bg-green-50 text-green-700' : 'border-red-400 bg-red-50 text-red-700';
        }
        html += `<tr>
            <td class="p-3 font-bold text-slate-500" style="font-size:20px;">${i + 1}</td>
            <td class="p-3"><div class="drop-slot ${nameClass} ${nameExtra} px-3 py-2 text-base" onclick="clickSlot(${i},'name')">${answers[i].name || '<span class=&quot;text-slate-400&quot;>Chọn tên</span>'}</div></td>
            <td class="p-3"><div class="drop-slot ${actionClass} ${actionExtra} px-3 py-2 text-base" onclick="clickSlot(${i},'action')">${answers[i].action || '<span class=&quot;text-slate-400&quot;>Chọn hành động</span>'}</div></td>
        </tr>`;
    }

    html += `</tbody></table></div>`;

    if (listeningCanReview) {
        html += `<div class="bg-blue-50 border border-blue-200 rounded-2xl p-4">
            <h4 class="font-bold text-blue-700 mb-2"><i class="fa-solid fa-lightbulb text-yellow-500 mr-1"></i> Đáp án đúng</h4>
            <ul class="text-blue-800 text-sm space-y-1">`;
        part.answers.forEach((a, i) => { html += `<li><b>${i+1}.</b> ${a.name} — ${a.action}</li>`; });
        html += `</ul></div>`;
    } else {
        html += `<div class="bg-turtle-50 border border-turtle-200 rounded-xl px-4 py-2 mb-3 flex items-center gap-2" style="font-size:20px;">
            <i class="fa-solid fa-hand-pointer text-turtle-500"></i>
            <span class="text-turtle-700">Bấm chọn 1 tên/hành động bên dưới, rồi bấm vào ô trống trong bảng.</span>
        </div>`;
        html += `<div class="bg-white rounded-2xl p-4 shadow-sm border">
            <h4 class="font-bold text-slate-600 mb-2"><i class="fa-solid fa-users mr-1 text-blue-500"></i> Names</h4>
            <div class="flex flex-wrap gap-2 mb-4">`;
        part.names.filter(n => n !== part.example.name).forEach(name => {
            const isUsed = usedNames.includes(name);
            const isSel = selectedBank && selectedBank.value === name && selectedBank.type === 'name';
            html += `<div class="bank-chip ${isUsed ? 'used' : ''} ${isSel ? 'selected' : ''} px-4 py-2 bg-blue-50 border border-blue-200 rounded-xl font-medium text-blue-700 text-base" onclick="selectChip('${name}','name',this)">${name}</div>`;
        });
        html += `</div><h4 class="font-bold text-slate-600 mb-2"><i class="fa-solid fa-hand-point-right mr-1 text-amber-500"></i> Actions</h4><div class="flex flex-wrap gap-2">`;
        part.actions.filter(a => a !== part.example.action).forEach(action => {
            const isUsed = usedActions.includes(action);
            const isSel = selectedBank && selectedBank.value === action && selectedBank.type === 'action';
            html += `<div class="bank-chip ${isUsed ? 'used' : ''} ${isSel ? 'selected' : ''} px-4 py-2 bg-amber-50 border border-amber-200 rounded-xl font-medium text-amber-700 text-base" onclick="selectChip('${action.replace(/'/g, "\\'")}','action',this)">${action}</div>`;
        });
        html += `</div></div>`;
    }

    html += renderAudioScripts(part);
    html += `</div></div></div>`;
    content.innerHTML = html;
}

function renderFillBlank(part) {
    const content = document.getElementById('listening-content');
    const answers = listeningAnswers[activePart];

    let formHtml = `
        <div class="bg-white rounded-2xl shadow-sm border p-6 sm:p-8">
            <h3 class="text-2xl font-bold text-slate-800 text-center mb-6 pb-4 border-b">${part.formTitle}</h3>
            <div class="space-y-5">
                <div class="flex flex-wrap items-center gap-3 bg-green-50 p-4 rounded-xl border border-green-200" style="font-size:20px;">
                    <span class="font-bold text-green-600 w-8 shrink-0">Ex</span>
                    <span class="text-slate-700 font-medium min-w-0">${part.example.label}</span>
                    <span class="text-green-700 shrink-0">${part.example.prefix}</span>
                    <span class="font-bold text-green-700 border-b-2 border-green-400 px-2">${part.example.answer}</span>
                </div>`;

    part.rows.forEach((row, i) => {
        let inputHtml;
        if (listeningCanReview) {
            const allCorrect = [row.answer, ...(row.altAnswers || [])];
            const isCorrect = matchAnswerList(answers[i], allCorrect);
            inputHtml = `<input type="text" value="${answers[i]}" readonly class="min-w-0 flex-1 px-3 py-2 border-2 rounded-xl font-bold ${isCorrect ? 'border-green-500 bg-green-50 text-green-700' : 'border-red-400 bg-red-50 text-red-700'}" style="font-size:20px;flex-basis:140px;">`;
            if (!isCorrect && row.answer) {
                const lfAllAns = allCorrect.flatMap(a => a.split('/')).map(a => a.trim()).filter(Boolean);
                inputHtml += `<span class="text-green-600 font-bold ml-2 shrink-0" style="font-size:20px;"><i class="fa-solid fa-arrow-right mr-1"></i>${lfAllAns.join(' / ')}</span>`;
            }
        } else {
            inputHtml = `<input type="text" value="${answers[i]}" ${listeningSubmitted ? 'readonly' : ''} placeholder="..." ${listeningSubmitted ? '' : `oninput="listeningAnswers[${activePart}][${i}]=this.value"`} class="min-w-0 flex-1 px-3 py-2 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-turtle-400 font-medium" style="font-size:20px;flex-basis:140px;">`;
        }

        formHtml += `
                <div class="flex flex-wrap items-center gap-3 p-4 rounded-xl border ${listeningSubmitted ? '' : 'hover:bg-slate-50'}" style="font-size:20px;">
                    <span class="font-bold text-turtle-600 w-8 shrink-0">${row.num}</span>
                    <span class="text-slate-700 font-medium min-w-0">${row.label}</span>
                    ${row.prefix ? `<span class="text-slate-500 shrink-0">${row.prefix}</span>` : ''}
                    ${inputHtml}
                </div>`;
    });

    formHtml += `</div></div>`;

    const fillBlankWidth = currentMaterialId.startsWith('a2-key') ? 'width:75%;max-width:1200px;' : 'width:66%;max-width:1100px;';
    let html = `<div class="writing-container mx-auto" style="${fillBlankWidth}min-width:320px;">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>`;
    if (part.image) {
        html += `<div class="mb-4"><img src="${part.image}" alt="" class="w-full rounded-2xl shadow-md border"></div>`;
    }
    html += formHtml;
    html += renderAudioScripts(part);
    html += `</div>`;
    content.innerHTML = html;
}

function renderDragLetters(part) {
    const content = document.getElementById('listening-content');
    const answers = listeningAnswers[activePart];
    const usedLetters = answers.filter(Boolean);

    const hasImages = part.peopleImage || part.activitiesImage;
    const hasLabels = part.optionLabels;
    const lettersRight = !hasImages && hasLabels && part.options;

    let lettersHtml = '';
    if (part.options) {
        lettersHtml = `<div class="bg-white rounded-2xl shadow-sm border p-4">
            <h4 class="font-bold text-slate-600 mb-3" style="font-size:20px;"><i class="fa-solid fa-briefcase mr-1 text-purple-500"></i> ${part.optionTitle || 'Letters'}</h4>
            <div class="${hasLabels ? 'flex flex-col gap-1' : 'flex flex-wrap gap-2'}">${part.options.map(o => {
                // Lock the example's letter only if no real answer needs it (some tests reuse it)
                const exLocked = part.example && part.example.answer && !(part.answers || []).some(a => a.answer === part.example.answer);
                const isExample = exLocked && o === part.example.answer;
                const isUsed = isExample || usedLetters.includes(o);
                const isSel = !listeningSubmitted && !listeningCanReview && selectedBank && selectedBank.value === o && selectedBank.type === 'letter';
                if (part.optionLabels) {
                    return `<div class="flex items-center gap-2 py-2 px-3 rounded-xl transition-all ${isExample ? 'opacity-40 cursor-not-allowed bg-gray-50' : isUsed && !isSel ? 'opacity-40 cursor-not-allowed bg-gray-50' : isSel ? 'bg-purple-100 border-2 border-purple-500 cursor-pointer shadow-md' : listeningSubmitted || listeningCanReview ? '' : 'hover:bg-purple-50 cursor-pointer border-2 border-transparent'}" ${!isExample && !listeningSubmitted && !listeningCanReview && !(isUsed && !isSel) ? `onclick="selectChip('${o}','letter',this)"` : ''}><span class="inline-flex items-center justify-center w-8 h-8 ${isSel ? 'bg-purple-600 text-white' : 'bg-purple-100 text-purple-700'} font-bold rounded-lg" style="font-size:20px;">${o}</span><span class="${isSel ? 'text-purple-700 font-semibold' : 'text-slate-700'}" style="font-size:20px;">${part.optionLabels[o]}</span></div>`;
                } else {
                    return `<div class="inline-flex items-center justify-center w-12 h-12 rounded-xl font-bold cursor-pointer transition-all ${isExample ? 'opacity-40 cursor-not-allowed bg-gray-100 text-gray-400' : isUsed && !isSel ? 'opacity-40 cursor-not-allowed bg-gray-100 text-gray-400' : isSel ? 'bg-purple-600 text-white shadow-md scale-110' : listeningSubmitted || listeningCanReview ? 'bg-purple-50 text-purple-700' : 'bg-purple-100 text-purple-700 hover:bg-purple-200 border-2 border-transparent hover:border-purple-400'}" style="font-size:22px;" ${!isExample && !listeningSubmitted && !listeningCanReview && !(isUsed && !isSel) ? `onclick="selectChip('${o}','letter',this)"` : ''}>${o}</div>`;
                }
            }).join('')}</div>
        </div>`;
    }

    let html = `
    <div class="writing-container mx-auto" style="${getListeningWidth()}min-width:320px;">
        <p class="text-slate-500 italic mb-4 text-sm whitespace-pre-line"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>
        <div class="resp-row">
            ${hasImages ? `<div class="resp-col shrink-0" style="width:40%">
                <div class="sticky top-4 flex flex-row gap-2">
                    ${part.peopleImage ? `<img src="${part.peopleImage}" alt="People" class="w-1/2 rounded-xl shadow-md border object-contain">` : ''}
                    ${part.activitiesImage ? `<img src="${part.activitiesImage}" alt="Activities" class="w-1/2 rounded-xl shadow-md border object-contain">` : ''}
                </div>
            </div>` : ''}
            <div class="resp-col" style="width:${hasImages ? '60%' : lettersRight ? '55%' : '100%'}">
            ${part.options && hasImages ? `<div class="mb-4">${lettersHtml}</div>` : ''}
            <div class="flex flex-col gap-4">
                <div class="bg-white rounded-2xl shadow-sm border overflow-hidden">
                    <table class="listening-table w-full">
                        <thead><tr class="bg-turtle-50">
                            <th class="p-3 text-left text-turtle-700 font-bold w-12" style="font-size:20px;">#</th>
                            <th class="p-3 text-left text-turtle-700 font-bold" style="font-size:20px;">Person</th>
                            <th class="p-3 text-center text-turtle-700 font-bold w-24" style="font-size:20px;">Answer</th>
                        </tr></thead>
                        <tbody>
                            <tr class="bg-green-50">
                                <td class="p-3 font-bold text-green-600" style="font-size:20px;">Ex</td>
                                <td class="p-3 font-semibold text-green-700" style="font-size:20px;">${part.example.person}</td>
                                <td class="p-3 text-center"><span class="inline-flex items-center justify-center w-10 h-10 bg-green-500 text-white font-bold rounded-xl text-lg">${part.example.answer}</span></td>
                            </tr>`;

    part.answers.forEach((row, i) => {
        let slotHtml;
        if (listeningCanReview) {
            const isCorrect = answers[i] === row.answer;
            if (answers[i]) {
                slotHtml = `<span class="inline-flex items-center justify-center w-10 h-10 font-bold rounded-xl text-lg ${isCorrect ? 'bg-green-500 text-white' : 'bg-red-400 text-white'}">${answers[i]}</span>`;
                if (!isCorrect) slotHtml += `<span class="text-green-600 font-bold text-sm ml-1">${row.answer}</span>`;
            } else {
                slotHtml = `<span class="text-red-400 font-bold">—</span> <span class="text-green-600 font-bold text-sm">${row.answer}</span>`;
            }
        } else {
            const filled = answers[i] ? 'filled' : '';
            slotHtml = `<div class="drop-slot ${filled} w-12 h-12 mx-auto text-lg font-bold" onclick="clickLetterSlot(${i})">${answers[i] || ''}</div>`;
        }
        html += `<tr>
            <td class="p-3 font-bold text-slate-500" style="font-size:20px;">${i + 1}</td>
            <td class="p-3 font-medium text-slate-700" style="font-size:20px;">${row.person}</td>
            <td class="p-3 text-center">${slotHtml}</td>
        </tr>`;
    });

    html += `</tbody></table></div></div></div>`;
    if (lettersRight) {
        html += `<div class="resp-col shrink-0" style="width:45%"><div class="sticky top-4">${lettersHtml}</div></div>`;
    }
    html += `</div>`;
    html += renderAudioScripts(part);
    html += `</div>`;
    content.innerHTML = html;
}

function selectABC(questionIdx, optionIdx) {
    if (listeningSubmitted) return;
    if (!checkAntiSpam()) return;
    listeningAnswers[activePart][questionIdx] = optionIdx;
    if (fullTestMode) renderFullTestPart();
    else renderMultipleChoiceABC(listeningData.parts[activePart]);
}

function renderMultipleChoiceABC(part) {
    const content = document.getElementById('listening-content');
    const answers = listeningAnswers[activePart];
    const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

    const hasPartImages = part.images && part.images.length > 0;
    const hasItemImages = part.items && part.items.some(it => it.image);
    let html = `
    <div class="writing-container mx-auto" style="${getListeningWidth()}min-width:320px;">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>`;
    if (hasPartImages) {
        html += `<div class="resp-row">
            <div class="resp-col shrink-0" style="width:40%"><div class="sticky top-4 flex ${part.images.length > 1 ? 'flex-row gap-2' : 'flex-col gap-3'}">`;
        const imgWidth = part.images.length > 1 ? 'w-1/2' : 'w-full';
        part.images.forEach(img => {
            html += `<img src="${img}" alt="Part 4" class="${imgWidth} rounded-xl shadow-md border object-contain">`;
        });
        html += `</div></div><div style="width:60%" class="resp-col flex flex-col gap-4">`;
    } else {
        html += `<div class="flex flex-col gap-4">`;
    }

    // Example
    if (part.example) {
        const exLayout = (hasItemImages || hasPartImages) ? 'flex gap-2' : 'flex flex-col gap-2';
        html += `<div class="bg-green-50 rounded-2xl p-4 border border-green-200">
            <div class="flex items-center gap-2 mb-2"><span class="bg-green-500 text-white px-3 py-1 rounded-lg font-bold text-sm">Example</span></div>
            <p class="font-bold text-slate-800 mb-3" style="font-size:20px;">${part.example.question}</p>
            <div class="${exLayout}">`;
        part.example.options.forEach((opt, j) => {
            const isAnswer = j === part.example.answer;
            const exHoriz = hasItemImages || hasPartImages;
            html += `<div class="${exHoriz ? 'flex-1' : ''} p-3 rounded-xl ${exHoriz ? 'text-center' : ''} font-medium ${isAnswer ? 'bg-green-500 text-white' : 'bg-white border border-slate-200 text-slate-400'}" style="font-size:20px;">
                <span class="font-bold">${letters[j]}</span>. ${opt}</div>`;
        });
        html += `</div></div>`;
    }

    // Questions
    part.items.forEach((item, i) => {
        html += `<div class="bg-white rounded-2xl p-4 border shadow-sm">
            <p class="font-bold text-slate-800 mb-3" style="font-size:20px;"><span class="text-turtle-600 mr-2">${item.num}.</span>${item.question}</p>`;
        if (item.image) {
            html += `<div class="mb-3"><img src="${item.image}" alt="Question ${item.num}" class="w-full rounded-xl border object-contain" style="max-height:280px;"></div>`;
        }
        const useHorizontal = item.image || hasPartImages;
        const optLayout = useHorizontal ? 'flex gap-2' : 'flex flex-col gap-2';
        html += `<div class="${optLayout}">`;
        item.options.forEach((opt, j) => {
            let btnClass = useHorizontal ? 'flex-1 p-3 rounded-xl text-center font-medium cursor-pointer transition-all ' : 'p-3 rounded-xl font-medium cursor-pointer transition-all ';
            if (listeningCanReview) {
                if (j === item.answer) btnClass += 'bg-green-500 text-white';
                else if (answers[i] === j && j !== item.answer) btnClass += 'bg-red-400 text-white';
                else btnClass += 'bg-slate-50 border border-slate-200 text-slate-400';
            } else {
                if (answers[i] === j) btnClass += 'bg-turtle-500 text-white shadow-md';
                else btnClass += 'bg-slate-50 border border-slate-200 text-slate-600 hover:border-turtle-300 hover:bg-turtle-50';
            }
            html += `<div class="${btnClass}" style="font-size:20px;" onclick="selectABC(${i},${j})"><span class="font-bold">${letters[j]}</span>. ${opt}</div>`;
        });
        html += `</div></div>`;
    });

    html += `</div>`;
    if (hasPartImages) html += `</div>`;
    html += renderAudioScripts(part);
    html += `</div>`;
    content.innerHTML = html;
}

let selectedColor = null;
let selectedItemChip = null;

function selectColor(color, el) {
    if (listeningSubmitted) return;
    document.querySelectorAll('.color-chip.selected').forEach(c => c.classList.remove('selected'));
    if (selectedColor === color) { selectedColor = null; return; }
    selectedColor = color;
    el.classList.add('selected');
}

function selectItemChip(item, el) {
    if (listeningSubmitted) return;
    document.querySelectorAll('.item-chip.selected').forEach(c => c.classList.remove('selected'));
    if (selectedItemChip === item) { selectedItemChip = null; return; }
    selectedItemChip = item;
    el.classList.add('selected');
}

function clickP5ItemSlot(idx) {
    if (listeningSubmitted) return;
    const answers = listeningAnswers[activePart];
    if (answers[idx].item) { answers[idx].item = ''; selectedItemChip = null; reRenderListening(); return; }
    if (!selectedItemChip) return;
    answers[idx].item = selectedItemChip;
    selectedItemChip = null;
    reRenderListening();
}

function clickP5ColorSlot(idx) {
    if (listeningSubmitted) return;
    if (!checkAntiSpam()) return;
    const answers = listeningAnswers[activePart];
    const item = listeningData.parts[activePart].items[idx];
    if (item.type !== 'color') return;
    if (answers[idx].answer) { answers[idx].answer = ''; selectedColor = null; reRenderListening(); return; }
    if (!selectedColor) return;
    answers[idx].answer = selectedColor;
    selectedColor = null;
    reRenderListening();
}

const colorHex = { red:'#ef4444', blue:'#3b82f6', purple:'#a855f7', green:'#22c55e', pink:'#ec4899', yellow:'#eab308', gray:'#6b7280', black:'#1e293b', orange:'#f97316', brown:'#92400e' };

function renderColorWrite(part) {
    const content = document.getElementById('listening-content');
    const answers = listeningAnswers[activePart];
    const usedItems = answers.map(a => a.item).filter(Boolean);
    const usedColors = answers.map(a => a.answer).filter(Boolean);

    let html = `
    <div class="writing-container mx-auto" style="${getListeningWidth()}min-width:320px;">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>
        <div class="resp-row">
            <div class="resp-col shrink-0" style="width:30%">
                <img src="${part.image}" alt="Part 5" class="w-full rounded-2xl shadow-md border">
            </div>
            <div style="width:40%" class="resp-col flex flex-col gap-4">
                <div class="bg-white rounded-2xl shadow-sm border overflow-hidden">
                    <table class="listening-table w-full">
                        <thead><tr class="bg-turtle-50">
                            <th class="p-2 text-left text-turtle-700 font-bold w-10" style="font-size:20px;">#</th>
                            <th class="p-2 text-left text-turtle-700 font-bold" style="font-size:20px;">Item</th>
                            <th class="p-2 text-center text-turtle-700 font-bold w-28" style="font-size:20px;">Answer</th>
                        </tr></thead>
                        <tbody>
                            <tr class="bg-green-50">
                                <td class="p-2 font-bold text-green-600" style="font-size:20px;">Ex</td>
                                <td class="p-2 text-green-700 font-medium" style="font-size:20px;">${part.example.item}</td>
                                <td class="p-2 text-center"><span class="inline-block px-3 py-1 rounded-lg text-white font-bold text-base" style="background-color:${colorHex[part.example.answer]}">${part.example.answer}</span></td>
                            </tr>`;

    part.items.forEach((item, i) => {
        // Item cell
        let itemCell;
        if (listeningCanReview) {
            const itemCorrect = answers[i].item === item.item;
            itemCell = answers[i].item
                ? `<span class="font-medium ${itemCorrect ? 'text-green-700' : 'text-red-500 line-through'}">${answers[i].item}</span>`
                : `<span class="text-red-400">—</span>`;
            if (!itemCorrect) itemCell += `<br><span class="text-green-600 font-bold text-sm">${item.item}</span>`;
        } else {
            if (answers[i].item) {
                itemCell = `<div class="drop-slot filled px-3 py-2 text-base cursor-pointer" onclick="clickP5ItemSlot(${i})">${answers[i].item}</div>`;
            } else {
                itemCell = `<div class="drop-slot px-3 py-2 text-base cursor-pointer" onclick="clickP5ItemSlot(${i})"><span class="text-slate-400">Chọn item</span></div>`;
            }
        }

        // Answer cell
        let answerCell;
        if (item.type === 'color') {
            if (listeningCanReview) {
                const isCorrect = answers[i].answer === item.answer;
                const ansHex = colorHex[answers[i].answer] || '#ccc';
                answerCell = answers[i].answer
                    ? `<span class="inline-block px-2 py-1 rounded-lg text-white font-bold text-base ${isCorrect ? '' : 'line-through opacity-60'}" style="background-color:${ansHex}">${answers[i].answer}</span>`
                    : `<span class="text-red-400 font-bold">—</span>`;
                if (!isCorrect) answerCell += ` <span class="inline-block px-2 py-1 rounded-lg text-white font-bold text-base" style="background-color:${colorHex[item.answer]}">${item.answer}</span>`;
            } else {
                if (answers[i].answer) {
                    answerCell = `<div class="drop-slot filled cursor-pointer mx-auto w-24 h-10 rounded-lg text-white font-bold text-base flex items-center justify-center" style="background-color:${colorHex[answers[i].answer]};border-color:${colorHex[answers[i].answer]}" onclick="clickP5ColorSlot(${i})">${answers[i].answer}</div>`;
                } else {
                    answerCell = `<div class="drop-slot cursor-pointer mx-auto w-24 h-10 text-base" onclick="clickP5ColorSlot(${i})"><span class="text-slate-400">Màu</span></div>`;
                }
            }
        } else {
            if (listeningCanReview) {
                const isCorrect = matchAnswer(answers[i].answer, item.answer);
                answerCell = `<input type="text" value="${answers[i].answer}" readonly class="w-full px-2 py-1 border-2 rounded-lg font-bold text-center ${isCorrect ? 'border-green-500 bg-green-50 text-green-700' : 'border-red-400 bg-red-50 text-red-700'}" style="font-size:20px;">`;
                if (!isCorrect && item.answer) answerCell += `<div class="text-green-600 font-bold mt-1" style="font-size:20px;">${item.answer}</div>`;
            } else {
                answerCell = `<input type="text" value="${answers[i].answer}" ${listeningSubmitted ? 'readonly' : ''} placeholder="Write..." ${listeningSubmitted ? '' : `oninput="listeningAnswers[${activePart}][${i}].answer=this.value"`} class="w-full px-2 py-1 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-turtle-400 font-medium text-center" style="font-size:20px;">`;
            }
        }

        html += `<tr>
            <td class="p-2 font-bold text-slate-500" style="font-size:20px;">${item.num}</td>
            <td class="p-2">${itemCell}</td>
            <td class="p-2 text-center">${answerCell}</td>
        </tr>`;
    });

    html += `</tbody></table></div>
    </div>`;

    if (!listeningSubmitted) {
        html += `<div style="width:30%" class="resp-col flex flex-col gap-3">`;
        // Item word bank
        html += `<div class="bg-white rounded-2xl p-3 shadow-sm border">
            <h4 class="font-bold text-slate-600 mb-2"><i class="fa-solid fa-list mr-1 text-indigo-500"></i> Items</h4>
            <div class="flex flex-wrap gap-2">`;
        const exampleItemUsedInAnswers = part.items.some(q => q.item === part.example.item);
        (part.itemBank || []).filter(it => it !== part.example.item || exampleItemUsedInAnswers).forEach(it => {
            const isUsed = usedItems.includes(it);
            const isSel = selectedItemChip === it;
            html += `<div class="item-chip bank-chip ${isUsed ? 'used' : ''} ${isSel ? 'selected' : ''} px-3 py-1.5 bg-indigo-50 border border-indigo-200 rounded-lg font-medium text-indigo-700 text-base" onclick="selectItemChip('${it.replace(/'/g, "\\'")}',this)">${it}</div>`;
        });
        html += `</div></div>`;

        // Color palette
        html += `<div class="bg-white rounded-2xl p-3 shadow-sm border">
            <h4 class="font-bold text-slate-600 mb-2"><i class="fa-solid fa-palette mr-1 text-pink-500"></i> Colours</h4>
            <div class="flex flex-wrap gap-2">`;
        part.colors.forEach(c => {
            const hex = colorHex[c] || '#999';
            const isSel = selectedColor === c;
            html += `<div class="color-chip ${isSel ? 'selected' : ''} px-3 py-2 rounded-lg cursor-pointer transition-all flex items-center justify-center text-base font-bold text-white shadow-sm hover:scale-105" style="background-color:${hex}" onclick="selectColor('${c}',this)">${c}</div>`;
        });
        html += `</div></div>`;
        html += `</div>`;
    }

    html += `</div>`;
    html += renderAudioScripts(part);
    html += `</div>`;
    content.innerHTML = html;
}

function submitListeningTest() {
    if (listeningSubmitted) { closeListening(); return; }

    let totalAnswered = 0;
    let totalQuestions = 0;
    listeningData.parts.forEach((part, i) => {
        totalQuestions += part.questions;
        const ans = listeningAnswers[i];
        if (part.type === 'drag-match') {
            totalAnswered += ans.filter(a => a.name && a.action).length;
        } else if (part.type === 'fill-blank') {
            totalAnswered += ans.filter(a => a.trim()).length;
        } else if (part.type === 'drag-match-letters') {
            totalAnswered += ans.filter(a => a).length;
        } else if (part.type === 'multiple-choice-abc') {
            totalAnswered += ans.filter(a => a >= 0).length;
        } else if (part.type === 'color-write') {
            totalAnswered += ans.filter(a => a.item && a.answer).length;
        }
    });

    const doSubmit = () => {
        let score = 0;
        const partScores = [];
        listeningData.parts.forEach((part, i) => {
            const ans = listeningAnswers[i];
            let partScore = 0;
            if (part.type === 'drag-match') {
                ans.forEach(answer => {
                    if (part.answers.some(correct => answer.name === correct.name && answer.action === correct.action)) partScore++;
                });
            } else if (part.type === 'fill-blank') {
                part.rows.forEach((row, j) => {
                    const rc = [row.answer, ...(row.altAnswers || [])].filter(Boolean);
                    if (rc.length && matchAnswerList(ans[j], rc)) partScore++;
                });
            } else if (part.type === 'drag-match-letters') {
                part.answers.forEach((correct, j) => {
                    if (ans[j] === correct.answer) partScore++;
                });
            } else if (part.type === 'multiple-choice-abc') {
                part.items.forEach((item, j) => {
                    if (ans[j] === item.answer) partScore++;
                });
            } else if (part.type === 'color-write') {
                part.items.forEach((item, j) => {
                    const itemCorrect = ans[j].item === item.item;
                    const ansCorrect = item.answer && matchAnswer(ans[j].answer, item.answer);
                    if (itemCorrect && ansCorrect) partScore++;
                });
            }
            score += partScore;
            partScores.push({ title: part.title, score: partScore, total: part.questions });
        });

        const elapsed = Math.floor((Date.now() - listeningStartTime) / 1000);
        const mins = Math.floor(elapsed / 60);
        const secs = elapsed % 60;
        const timeStr = `${mins} phút ${secs < 10 ? '0' : ''}${secs} giây`;
        const pct = Math.round((score / totalQuestions) * 100);

        const studentName = currentStudent ? currentStudent.name : 'Học sinh';
        const studentEng = currentStudent && currentStudent.englishName ? ` (${currentStudent.englishName})` : '';
        const studentClass = currentStudent ? currentStudent.class : '';

        let partRows = partScores.filter(p => p.total > 0).map(p => {
            const ppct = Math.round((p.score / p.total) * 100);
            const color = ppct >= 80 ? '#22c55e' : ppct >= 50 ? '#f59e0b' : '#ef4444';
            return `<tr>
                <td style="padding:8px 12px;text-align:left;font-weight:600">${p.title}</td>
                <td style="padding:8px 12px;text-align:center">${p.score} / ${p.total}</td>
                <td style="padding:8px 12px;text-align:center"><span style="background:${color};color:white;padding:2px 10px;border-radius:8px;font-weight:700;font-size:20px">${ppct}%</span></td>
            </tr>`;
        }).join('');

        const listeningShieldsCount = shieldThresholds[currentMaterialId] ? getShields(currentMaterialId, 'listening', score) : null;
        const lisGrade = authenticGrading && !fullTestMode ? ketAuthenticGrade({ lisCorrect: score, lisTotal: totalQuestions }) : null;
        const resultHtml = buildResultCard({
            ketGrade: lisGrade,
            testTitle: listeningData.title,
            skillLabel: 'Listening',
            partScores,
            totalScore: score,
            totalMax: totalQuestions,
            pct,
            shields: listeningShieldsCount,
            studentName, studentEng, studentClass, timeStr,
            reviewBtnId: 'btn-review-result',
            saveBtnId: 'btn-save-result'
        });

        listeningSubmitted = true;

        if (fullTestMode) {
            fullTestListeningScore = { score, totalQuestions, partScores, timeStr, pct };
            Swal.fire({
                title: 'Hoàn thành phần Listening!',
                html: `<p style="font-size:20px">Điểm Listening: <b>${score}/${totalQuestions}</b> (${pct}%)</p><p style="font-size:20px;color:#64748b;margin-top:8px">Bây giờ chuyển sang phần <b>Reading</b>...</p>`,
                icon: 'success',
                confirmButtonText: 'Bắt đầu Reading',
                confirmButtonColor: '#20a1a0',
                allowOutsideClick: false
            }).then(() => {
                doCloseListening();
                openReadingTest(fullTestReadingData, fullTestReadingTitle);
            });
            return;
        }

        sendResultToSlides({
            skill: 'Listening', score, total: totalQuestions,
            listeningCorrect: score, listeningTotal: totalQuestions,
            durationSeconds: elapsed, testTitle: listeningData.title, lisParts: partScores,
            grade: lisGrade ? lisGrade.label : '', scaleScore: lisGrade ? lisGrade.scale : ''
        });

        // KET Authentic Tests: Grade B+ → answers + audio script; Grade C → own answers only (review button
        // opens the test read-only, no answers shown); lower → no review. Other tests: 80% rule.
        listeningCanReview = isTeacherMode || (lisGrade ? lisGrade.review === 'full' : pct >= 80);
        let listeningReviewClicked = false;
        Swal.fire({
            title: 'Nộp bài thành công!',
            html: resultHtml,
            icon: 'success',
            showConfirmButton: false,
            showCloseButton: true,
            width: '90%',
            customClass: { popup: 'swal-result-popup' },
            didOpen: () => {
                const reviewBtn = document.getElementById('btn-review-result');
                if (!reviewBtn.disabled) {
                    reviewBtn.addEventListener('click', () => {
                        listeningReviewClicked = true;
                        Swal.close();
                        const btn = document.getElementById('btn-submit-listening');
                        btn.innerHTML = '<i class="fa-solid fa-door-open mr-2"></i> Quay lại';
                        btn.className = btn.className.replace('bg-turtle-500', 'bg-slate-600').replace('hover:bg-turtle-600', 'hover:bg-slate-700');
                        activePart = 0;
                        renderListeningTabs();
                        renderListeningPart();
                    });
                }
                document.getElementById('btn-save-result').addEventListener('click', async () => {
                    const card = document.getElementById('result-card');
                    const btns = card.querySelector('div[style*="display:flex;gap:12px;justify-content:center;margin-top"]');
                    if (btns) btns.style.display = 'none';
                    try {
                        const canvas = await html2canvas(card, { backgroundColor: '#ffffff', scale: 2 });
                        const link = document.createElement('a');
                        const safeName = (currentStudent ? currentStudent.englishName || currentStudent.name : 'result').replace(/\s+/g, '_');
                        link.download = `KetQua_${safeName}_${new Date().toISOString().slice(0,10)}.png`;
                        link.href = canvas.toDataURL('image/png');
                        link.style.display = 'none';
                        document.body.appendChild(link);
                        link.click();
                        setTimeout(() => document.body.removeChild(link), 1000);
                    } catch(e) { console.error(e); }
                    if (btns) btns.style.display = 'flex';
                });
            },
            didClose: () => {
                if (!listeningReviewClicked && !listeningCanReview) doCloseListening();
            }
        });
    };

    if (totalAnswered < totalQuestions && !isTeacherMode && !forceAutoSubmit) {
        const remaining = totalQuestions - totalAnswered;
        const unansweredIdx = findFirstUnansweredListening();
        Swal.fire({
            title: 'Chưa hoàn thành!',
            html: `<p style="font-size:20px">Bạn còn <b>${remaining} câu</b> chưa trả lời.</p><p style="font-size:20px;color:#64748b;margin-top:8px">Hãy hoàn thành tất cả câu hỏi trước khi nộp bài.</p>`,
            icon: 'warning',
            confirmButtonText: 'Đến câu chưa làm',
            confirmButtonColor: '#f59e0b',
            allowOutsideClick: false
        }).then(() => {
            if (unansweredIdx !== null) {
                activePart = unansweredIdx;
                selectedBank = null;
                renderListeningTabs();
                renderListeningPart();
            }
        });
        return;
    }

    if (forceAutoSubmit) {
        doSubmit();
    } else if (totalAnswered < totalQuestions && isTeacherMode) {
        Swal.fire({
            title: 'Khoan đã!',
            html: `<p style="font-size:20px">Bạn còn <b>${totalQuestions - totalAnswered} câu</b> chưa trả lời.<br>Nộp bài lúc này?</p>`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#20a1a0',
            cancelButtonColor: '#94a3b8',
            confirmButtonText: 'Nộp luôn',
            cancelButtonText: 'Làm tiếp'
        }).then(r => { if (r.isConfirmed) doSubmit(); });
    } else {
        Swal.fire({
            title: 'Xác nhận nộp bài',
            html: '<p style="font-size:20px">Bạn đã hoàn thành. Nộp bài nhé?</p>',
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#20a1a0',
            cancelButtonColor: '#94a3b8',
            confirmButtonText: 'Đồng ý nộp',
            cancelButtonText: 'Kiểm tra lại'
        }).then(r => { if (r.isConfirmed) doSubmit(); });
    }
}

let currentFontSize = 20;
let fontStyleEl = null;
function changeFontSize(delta) {
    currentFontSize = Math.max(16, Math.min(36, currentFontSize + delta));
    if (!fontStyleEl) {
        fontStyleEl = document.createElement('style');
        fontStyleEl.id = 'dynamic-font-size';
        document.head.appendChild(fontStyleEl);
    }
    fontStyleEl.textContent = `
        #view-listening, #view-listening *,
        #view-reading, #view-reading *,
        #view-fulltest, #view-fulltest * {
            font-size: ${currentFontSize}px !important;
        }
    `;
}

let activeHighlightColor = null;

function toggleHighlight(color) {
    if (activeHighlightColor === color) {
        activeHighlightColor = null;
    } else {
        activeHighlightColor = color;
    }
    document.querySelectorAll('.hl-btn').forEach(btn => btn.classList.remove('hl-active'));
    if (activeHighlightColor) {
        document.querySelectorAll(`[id^="hl-${activeHighlightColor}"]`).forEach(btn => btn.classList.add('hl-active'));
    }
}

function applyHighlight() {
    if (!activeHighlightColor) return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    const range = sel.getRangeAt(0);
    const container = range.commonAncestorContainer;
    const contentEl = document.getElementById('listening-content') || document.getElementById('reading-content');
    const inListening = document.getElementById('listening-content')?.contains(container);
    const inReading = document.getElementById('reading-content')?.contains(container);
    if (!inListening && !inReading) return;
    if (container.closest && (container.closest('input') || container.closest('textarea'))) return;
    const mark = document.createElement('mark');
    mark.className = `hl-${activeHighlightColor}`;
    try { range.surroundContents(mark); } catch(e) {}
    sel.removeAllRanges();
}

function removeHighlight() {
    activeHighlightColor = null;
    document.querySelectorAll('.hl-btn').forEach(btn => btn.classList.remove('hl-active'));
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    const range = sel.getRangeAt(0);
    const fragment = range.cloneContents();
    const marks = fragment.querySelectorAll('mark.hl-yellow, mark.hl-green');
    if (marks.length === 0) {
        const parent = range.startContainer.parentElement;
        if (parent && parent.tagName === 'MARK' && (parent.classList.contains('hl-yellow') || parent.classList.contains('hl-green'))) {
            parent.replaceWith(...parent.childNodes);
        }
    } else {
        const container = range.commonAncestorContainer.nodeType === 3 ? range.commonAncestorContainer.parentElement : range.commonAncestorContainer;
        container.querySelectorAll('mark.hl-yellow, mark.hl-green').forEach(m => {
            if (sel.containsNode(m, true)) m.replaceWith(...m.childNodes);
        });
    }
    sel.removeAllRanges();
}

document.addEventListener('mouseup', () => { setTimeout(applyHighlight, 10); });
document.addEventListener('touchend', () => { setTimeout(applyHighlight, 10); });

function closeListening() {
    if (!listeningSubmitted) {
        Swal.fire({
            title: 'Thoát bài tập?',
            text: 'Tiến độ sẽ không được lưu.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#94a3b8',
            confirmButtonText: 'Thoát',
            cancelButtonText: 'Ở lại'
        }).then(r => {
            if (r.isConfirmed) doCloseListening();
        });
    } else {
        doCloseListening();
    }
}

function doCloseListening() {
    exitFullscreen();
    document.getElementById('view-listening').classList.remove('active');
    document.getElementById('view-detail').classList.add('active');
    if (isLoggedIn) document.getElementById('main-nav').classList.remove('hidden');
    const btn = document.getElementById('btn-submit-listening');
    btn.innerHTML = '<i class="fa-solid fa-paper-plane mr-2"></i> Nộp bài';
    btn.className = btn.className.replace('bg-slate-600', 'bg-turtle-500').replace('hover:bg-slate-700', 'hover:bg-turtle-600');
    tabSwitchCount = 0; resetCheatCounts();
}

// ============================================================
// READING TEST
// ============================================================
let readingData = null;
let readingAnswers = {};
// Listening Dictation: tabs the student has checked ("Kiểm tra câu này"). A checked tab is locked.
let gapChecked = {};
let activeReadingPart = 0;
let readingSubmitted = false;
let readingCanReview = false;
let readingStartTime = null;

function openReadingTest(data, title) {
    toggleAntiCopy(true);
    if (!fullTestMode) authenticGrading = !!window.ketAuthenticPending && currentMaterialId === 'a2-key';
    readingData = data;
    readingSubmitted = false;
    readingCanReview = false;
    readingStartTime = Date.now();
    readingAnswers = {};
    gapChecked = {};
    readingAudioPlayed = {};
    window._writingScores = null;
    lastAnswerTime = 0; spamWaitUntil = 0; spamPenaltySec = 15;

    data.parts.forEach((part, i) => {
        if (part.type === 'definition-match') {
            readingAnswers[i] = part.items.map(() => '');
        } else if (part.type === 'conversation-choice') {
            readingAnswers[i] = part.items.map(() => -1);
        } else if (part.type === 'story-fill') {
            readingAnswers[i] = { blanks: part.items.map(() => ''), title: -1 };
        } else if (part.type === 'grammar-cloze') {
            readingAnswers[i] = part.items.map(() => -1);
        } else if (part.type === 'story-write') {
            const total = part.storySegments.reduce((s, seg) => s + (seg.questions ? seg.questions.length : 0), 0);
            readingAnswers[i] = Array(total).fill('');
        } else if (part.type === 'picture-write') {
            readingAnswers[i] = part.items.map(() => '');
        } else if (part.type === 'sentence-transform' || part.type === 'error-correction' || part.type === 'listening-gap') {
            readingAnswers[i] = part.items.map(() => '');
        } else if (part.type === 'fill-blank-reading') {
            if (part.passage || part.storyParts) {
                readingAnswers[i] = part.items.map(() => '');
            } else {
                readingAnswers[i] = part.items.map(item => {
                    if (!item.sentence) return '';
                    const blankCount = (item.sentence.replace(/\.{4,}[A-Za-z]+\.{4,}/g, '').match(/\.{4,}/g) || []).length;
                    return blankCount > 1 ? Array(blankCount).fill('') : '';
                });
            }
        } else if (part.type === 'word-box-fill') {
            readingAnswers[i] = part.items.map(() => '');
        } else if (part.type === 'reading-match-persons') {
            readingAnswers[i] = part.items.map(() => '');
        } else if (part.type === 'drag-match-letters') {
            readingAnswers[i] = part.answers.map(() => '');
        } else if (part.type === 'picture-story-write') {
            readingAnswers[i] = [''];
        } else if (part.type === 'free-writing') {
            readingAnswers[i] = part.sampleAnswers ? part.sampleAnswers.map(() => '') : (part.items ? part.items.map(() => '') : ['']);
        } else if (part.type === 'multiple-choice-abc') {
            readingAnswers[i] = part.items.map(() => -1);
        } else if (part.type === 'fill-blank') {
            readingAnswers[i] = part.rows.map(() => '');
        }
    });

    activeReadingPart = 0;

    document.getElementById('reading-title').textContent = title || data.title;
    document.getElementById('view-detail').classList.remove('active');
    document.getElementById('main-nav').classList.add('hidden');
    document.getElementById('view-reading').classList.add('active');

    const readingInfoEl = document.getElementById('reading-student-info');
    if (currentStudent) {
        const eng = currentStudent.englishName ? ` (${currentStudent.englishName})` : '';
        readingInfoEl.innerHTML = `<i class="fa-solid fa-user-check text-turtle-500"></i>
            <span class="font-semibold text-slate-700">${currentStudent.name}${eng}</span>
            <span class="text-slate-400">|</span>
            <span class="text-slate-500">${currentStudent.class}</span>`;
    } else {
        readingInfoEl.innerHTML = '';
    }

    renderReadingTabs();
    renderReadingPart();
    enterFullscreen();
}

function renderReadingTabs() {
    const tabs = document.getElementById('reading-tabs');
    tabs.innerHTML = '';
    readingData.parts.forEach((part, i) => {
        const isActive = activeReadingPart === i;
        const tab = document.createElement('button');
        tab.className = `part-tab px-4 py-2 rounded-xl font-bold ${isActive ? 'active shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`;
        const titleCounts = {};
        readingData.parts.forEach(p => { titleCounts[p.title] = (titleCounts[p.title] || 0) + 1; });
        const sameTitle = readingData.parts.filter((p, idx) => idx <= i && p.title === part.title);
        tab.textContent = titleCounts[part.title] > 1 ? `${part.title} (${sameTitle.length})` : part.title;
        if (gapChecked[i] && !readingCanReview) { tab.style.whiteSpace = 'nowrap'; tab.insertAdjacentHTML('beforeend', ' <i class="fa-solid fa-lock" style="font-size:20px;opacity:.7"></i>'); }
        tab.onclick = () => { activeReadingPart = i; renderReadingTabs(); renderReadingPart(); };
        tabs.appendChild(tab);
    });
    updateReadingNav();
}
function updateReadingNav() {
    const backBtn = document.getElementById('btn-back-reading');
    const nextBtn = document.getElementById('btn-next-reading');
    if (backBtn) backBtn.style.visibility = activeReadingPart === 0 ? 'hidden' : 'visible';
    if (nextBtn) nextBtn.style.visibility = activeReadingPart >= readingData.parts.length - 1 ? 'hidden' : 'visible';
}
function navReadingPart(dir) {
    const newIdx = activeReadingPart + dir;
    if (newIdx >= 0 && newIdx < readingData.parts.length) {
        activeReadingPart = newIdx; renderReadingTabs(); renderReadingPart();
    }
}

let readingAudioPlayed = {};

function renderReadingPart() {
    const part = readingData.parts[activeReadingPart];
    const audioBox = document.getElementById('reading-audio-box');
    const audioEl = document.getElementById('reading-audio-player');
    const hasAudio = part.audio && (part.type === 'multiple-choice-abc' || part.type === 'drag-match-letters' || part.type === 'fill-blank');

    if (hasAudio && audioBox && audioEl) {
        audioBox.style.display = '';
        const rdAudioIsPlaying = !audioEl.paused && !audioEl.ended;
        if (!rdAudioIsPlaying) {
            if (audioEl.getAttribute('src') !== part.audio) { audioEl.src = part.audio; audioEl.load(); }
            if (!isTeacherMode && !readingSubmitted && !readingCanReview) {
                setupAudioOneTime(audioEl, activeReadingPart, readingAudioPlayed);
            } else {
                audioEl.style.display = '';
                audioEl.setAttribute('controls', '');
                const wrapper = audioEl.parentElement;
                if (wrapper) {
                    const btn = wrapper.querySelector('.exam-play-btn');
                    if (btn) btn.remove();
                    const msg = wrapper.querySelector('.audio-played-msg');
                    if (msg) msg.remove();
                }
            }
        }
    } else if (audioBox) {
        audioBox.style.display = 'none';
    }

    if (readingCanReview && hasAuthReview(part) && ['multiple-choice-abc', 'reading-match-persons', 'grammar-cloze', 'fill-blank-reading'].includes(part.type) && !part.audio) renderAuthReadingReview(part);
    else if (part.type === 'definition-match') renderDefinitionMatch(part);
    else if (part.type === 'conversation-choice') renderConversationChoice(part);
    else if (part.type === 'story-fill') renderStoryFill(part);
    else if (part.type === 'grammar-cloze') renderGrammarCloze(part);
    else if (part.type === 'story-write') renderStoryWrite(part);
    else if (part.type === 'picture-write') renderPictureWrite(part);
    else if (part.type === 'sentence-transform') renderSentenceTransform(part);
    else if (part.type === 'error-correction') renderErrorCorrection(part);
    else if (part.type === 'fill-blank-reading') renderFillBlankReading(part);
    else if (part.type === 'word-box-fill') renderWordBoxFill(part);
    else if (part.type === 'reading-match-persons') renderReadingMatchPersons(part);
    else if (part.type === 'picture-story-write') renderPictureStoryWrite(part);
    else if (part.type === 'free-writing') renderFreeWriting(part);
    else if (part.type === 'multiple-choice-abc') renderWorkbookListening(part);
    else if (part.type === 'drag-match-letters') renderWorkbookDragLetters(part);
    else if (part.type === 'fill-blank') renderWorkbookFillBlank(part);
    else if (part.type === 'listening-gap') renderListeningGap(part);
}

// --- Part 1: Definition Match ---
function renderDefinitionMatch(part) {
    const content = document.getElementById('reading-content');
    const answers = readingAnswers[activeReadingPart];
    const hasImages = part.wordImages && Object.keys(part.wordImages).length > 0;

    let html = `<div class="writing-container mx-auto" style="width:100%;min-width:320px;">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>`;

    if (hasImages) {
        html += `<div class="resp-row">
            <div class="resp-col shrink-0" style="width:35%">
                <div class="bg-white rounded-2xl p-4 shadow-sm border sticky top-0">
                    <h4 class="font-bold text-slate-600 mb-3"><i class="fa-solid fa-list mr-1 text-indigo-500"></i><i class="fa-solid fa-spell-check ml-1 mr-1 text-indigo-500"></i> Words</h4>
                    <div class="flex flex-col gap-2">`;
        part.wordBank.forEach(w => {
            const isExample = w === part.example.answer;
            const imgSrc = part.wordImages[w] || '';
            html += `<div class="flex items-center gap-3 px-3 py-2 ${isExample ? 'bg-green-50 border border-green-200 text-green-700 opacity-50' : 'bg-indigo-50 border border-indigo-200 text-indigo-700'} rounded-xl font-medium" style="font-size:20px;">
                ${imgSrc ? `<img src="${imgSrc}" class="w-32 h-24 object-contain rounded">` : ''}
                <span>${w}</span>
            </div>`;
        });
        html += `</div></div></div>
            <div style="width:65%" class="resp-col flex flex-col gap-3">`;
    } else {
        const half = Math.ceil(part.wordBank.length / 2);
        html += `<div class="bg-white rounded-2xl p-4 shadow-sm border mb-4">
            <h4 class="font-bold text-slate-600 mb-3"><i class="fa-solid fa-list mr-1 text-indigo-500"></i><i class="fa-solid fa-spell-check ml-1 mr-1 text-indigo-500"></i> Words</h4>
            <div class="grid gap-2" style="grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));">`;
        part.wordBank.forEach(w => {
            const isExample = w === part.example.answer;
            html += `<div class="px-3 py-2 ${isExample ? 'bg-green-50 border border-green-200 text-green-700 opacity-50' : 'bg-indigo-50 border border-indigo-200 text-indigo-700'} rounded-xl font-medium text-center" style="font-size:20px;">
                <span>${w}</span>
            </div>`;
        });
        html += `</div></div>
        <div class="flex flex-col gap-3">`;
    }

    // Example
    html += `<div class="bg-green-50 rounded-2xl p-4 border border-green-200">
        <div class="flex items-center gap-2 mb-2"><span class="bg-green-500 text-white px-3 py-1 rounded-lg font-bold text-sm">Example</span></div>
        <p class="text-slate-700 mb-2" style="font-size:20px;">${part.example.definition}</p>
        <span class="font-bold text-green-700 border-b-2 border-green-400 px-2" style="font-size:20px;">${part.example.answer}</span>
    </div>`;

    // Questions
    part.items.forEach((item, i) => {
        let answerHtml;
        if (readingCanReview) {
            const isCorrect = matchAnswer(answers[i], item.answer);
            answerHtml = `<input type="text" value="${answers[i]}" readonly class="w-full px-3 py-2 border-2 rounded-xl font-bold ${isCorrect ? 'border-green-500 bg-green-50 text-green-700' : 'border-red-400 bg-red-50 text-red-700'}" style="font-size:20px;">`;
            if (!isCorrect && item.answer) {
                const defAllAns = [item.answer, ...(item.altAnswers || [])].flatMap(a => a.split('/')).map(a => a.trim()).filter(Boolean);
                answerHtml += `<span class="text-green-600 font-bold text-sm mt-1 block"><i class="fa-solid fa-arrow-right mr-1"></i>${defAllAns.join(' / ')}</span>`;
            }
        } else {
            answerHtml = `<input type="text" value="${answers[i]}" ${readingSubmitted ? 'readonly' : ''} placeholder="Type your answer..." ${readingSubmitted ? '' : `oninput="readingAnswers[${activeReadingPart}][${i}]=this.value"`} class="w-full px-3 py-2 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-turtle-400 font-medium" style="font-size:20px;">`;
        }
        html += `<div class="bg-white rounded-2xl p-4 border shadow-sm">
            <p class="text-slate-700 mb-2" style="font-size:20px;"><span class="font-bold text-turtle-600 mr-2">${item.num}.</span>${item.definition}</p>
            ${answerHtml}
        </div>`;
    });

    html += `</div>${hasImages ? '</div>' : ''}</div>`;
    content.innerHTML = html;
}

// --- Part 2: Conversation Choice ---
function isConvUnanswered(v) { return v === null || v === undefined || v === '' || v === -1; }

function selectConvChoice(qIdx, optIdx) {
    if (readingSubmitted) return;
    if (!checkAntiSpam()) return;
    if (readingAnswers[activeReadingPart][qIdx] === optIdx) {
        readingAnswers[activeReadingPart][qIdx] = -1;
        const part = fullTestMode ? null : readingData.parts[activeReadingPart];
        if (fullTestMode) renderFullTestPart();
        else renderConversationChoice(part);
        return;
    }
    readingAnswers[activeReadingPart][qIdx] = optIdx;
    const part = fullTestMode ? null : readingData.parts[activeReadingPart];
    if (fullTestMode) renderFullTestPart();
    else renderConversationChoice(part);
    if (!readingSubmitted && part) {
        const answers = readingAnswers[activeReadingPart];
        let nextIdx = -1;
        for (let k = qIdx + 1; k < part.items.length; k++) {
            if (isConvUnanswered(answers[k])) { nextIdx = k; break; }
        }
        if (nextIdx === -1) {
            for (let k = 0; k < qIdx; k++) {
                if (isConvUnanswered(answers[k])) { nextIdx = k; break; }
            }
        }
        if (nextIdx >= 0) {
            setTimeout(() => {
                const el = document.getElementById('conv-q-' + nextIdx);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 150);
        }
    }
}

function renderConversationChoice(part) {
    const content = document.getElementById('reading-content');
    const answers = readingAnswers[activeReadingPart];
    const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const hasSharedOptions = part.items.length > 0 && part.items.every(it => JSON.stringify(it.options) === JSON.stringify(part.items[0].options));

    let html = `<div class="writing-container mx-auto" style="width:100%;min-width:320px;">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>`;
    if (part.image) {
        html += `<div class="mb-4"><img src="${part.image}" alt="Part 2" class="w-full rounded-2xl shadow-md border"></div>`;
    }
    html += `<div class="bg-blue-50 rounded-2xl p-4 border border-blue-200 mb-4">
            <p class="text-blue-800 font-medium" style="font-size:20px;"><i class="fa-solid fa-comment-dots mr-2 text-blue-500"></i>${part.context}</p>
        </div>`;

    if (hasSharedOptions) {
        html += `<div class="resp-row">
        <div class="resp-col" style="width:60%">`;
    }

    // Example
    if (hasSharedOptions) {
        html += `<div class="bg-green-50 rounded-2xl p-4 border border-green-200 mb-3">
            <div class="flex items-center gap-2 mb-2"><span class="bg-green-500 text-white px-3 py-1 rounded-lg font-bold text-sm">Example</span></div>
            <p class="font-bold text-slate-800 mb-2" style="font-size:20px;"><span class="text-blue-600">${part.example.speaker}:</span> ${part.example.question}</p>
            <p class="font-bold text-green-700" style="font-size:20px;"><i class="fa-solid fa-check mr-1"></i>${letters[part.example.answer]}. ${part.example.options[part.example.answer]}</p>
        </div>`;
    } else {
        html += `<div class="bg-green-50 rounded-2xl p-4 border border-green-200 mb-3">
            <div class="flex items-center gap-2 mb-2"><span class="bg-green-500 text-white px-3 py-1 rounded-lg font-bold text-sm">Example</span></div>
            <p class="font-bold text-slate-800 mb-3" style="font-size:20px;"><span class="text-blue-600">${part.example.speaker}:</span> ${part.example.question}</p>
            <div class="space-y-2">`;
        part.example.options.forEach((opt, j) => {
            const isAnswer = j === part.example.answer;
            html += `<div class="p-3 rounded-xl font-medium ${isAnswer ? 'bg-green-500 text-white' : 'bg-white border border-slate-200 text-slate-400'}" style="font-size:20px;">
                <span class="font-bold">${letters[j]}.</span> ${opt}</div>`;
        });
        html += `</div></div>`;
    }

    // Questions
    part.items.forEach((item, i) => {
        const isActive = !readingSubmitted && !readingCanReview && isConvUnanswered(answers[i]);
        html += `<div id="conv-q-${i}" class="rounded-2xl p-4 border shadow-sm mb-3 ${isActive ? 'bg-yellow-50 border-yellow-300' : 'bg-white'}">
            <p class="font-bold text-slate-800 mb-2" style="font-size:20px;"><span class="text-turtle-600 mr-2">${item.num}.</span><span class="text-blue-600">${item.speaker}:</span> ${item.question}</p>`;
        if (hasSharedOptions) {
            if (readingCanReview) {
                const selected = answers[i];
                const correct = item.answer;
                const isCorrect = selected === correct;
                html += `<p class="font-bold ${isCorrect ? 'text-green-700' : 'text-red-600'}" style="font-size:20px;">${!isConvUnanswered(selected) ? letters[selected] + '. ' + item.options[selected] : '<em class="text-slate-400">No answer</em>'}</p>`;
                if (!isCorrect) html += `<p class="text-green-600 font-bold mt-1" style="font-size:20px;"><i class="fa-solid fa-arrow-right mr-1"></i>${letters[correct]}. ${item.options[correct]}</p>`;
            } else if (!isConvUnanswered(answers[i])) {
                html += `<p class="font-bold text-turtle-600 cursor-pointer hover:opacity-70" style="font-size:20px;" onclick="selectConvChoice(${i},${answers[i]})" title="Click để huỷ chọn"><i class="fa-solid fa-check mr-1"></i>${letters[answers[i]]}. ${item.options[answers[i]]} <i class="fa-solid fa-xmark ml-2 text-red-400" style="font-size:16px;"></i></p>`;
            } else {
                html += `<p class="text-slate-400 italic" style="font-size:20px;"><i class="fa-solid fa-arrow-right mr-1"></i>Choose from the options →</p>`;
            }
        } else {
            html += `<div class="space-y-2">`;
            item.options.forEach((opt, j) => {
                let btnClass = 'p-3 rounded-xl font-medium transition-all ';
                if (readingCanReview) {
                    if (j === item.answer) btnClass += 'bg-green-500 text-white';
                    else if (answers[i] === j && j !== item.answer) btnClass += 'bg-red-400 text-white';
                    else btnClass += 'bg-slate-50 border border-slate-200 text-slate-400';
                } else {
                    if (answers[i] === j) btnClass += 'bg-turtle-500 text-white shadow-md';
                    else btnClass += 'bg-slate-50 border border-slate-200 text-slate-600 hover:border-turtle-300 hover:bg-turtle-50 cursor-pointer';
                }
                html += `<div class="${btnClass}" style="font-size:20px;" onclick="selectConvChoice(${i},${j})">
                    <span class="font-bold">${letters[j]}.</span> ${opt}</div>`;
            });
            html += `</div>`;
        }
        html += `</div>`;
    });

    if (hasSharedOptions) {
        html += `</div><div class="resp-col" style="width:40%">
            <div class="sticky top-4 bg-white rounded-2xl p-4 shadow-sm border">
                <h4 class="font-bold text-slate-600 mb-3"><i class="fa-solid fa-list-ol mr-1 text-indigo-500"></i> Options</h4>
                <div class="flex flex-col gap-2">`;
        part.items[0].options.forEach((opt, j) => {
            const isUsedExample = j === part.example.answer;
            const isUsedByAnswer = Object.values(answers).some(a => a === j);
            let optClass = 'p-3 rounded-xl font-medium cursor-pointer transition-all ';
            if (readingCanReview || readingSubmitted) {
                optClass += isUsedExample ? 'bg-green-50 border border-green-200 text-green-700 opacity-50' : 'bg-slate-50 border border-slate-200 text-slate-600';
            } else {
                optClass += isUsedExample ? 'bg-green-50 border border-green-200 text-green-700 opacity-50' :
                    isUsedByAnswer ? 'bg-turtle-100 border border-turtle-300 text-turtle-700' :
                    'bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100';
            }
            const clickable = !readingSubmitted && !readingCanReview && !isUsedExample;
            html += `<div class="${optClass}" style="font-size:20px;" ${clickable ? `onclick="selectConvSharedOption(${j})"` : ''}>
                <span class="font-bold">${letters[j]}.</span> ${opt}</div>`;
        });
        html += `</div></div></div></div>`;
    }

    html += `</div>`;
    content.innerHTML = html;
}

function selectConvSharedOption(optIdx) {
    if (readingSubmitted) return;
    const answers = readingAnswers[activeReadingPart];
    let targetIdx = -1;
    for (let k = 0; k < answers.length; k++) {
        if (isConvUnanswered(answers[k])) { targetIdx = k; break; }
    }
    if (targetIdx === -1) return;
    selectConvChoice(targetIdx, optIdx);
}

// --- Part 3: Story Fill ---
function selectStoryTitle(optIdx) {
    if (readingSubmitted) return;
    readingAnswers[activeReadingPart].title = optIdx;
    if (fullTestMode) renderFullTestPart();
    else renderStoryFill(readingData.parts[activeReadingPart]);
}

function renderStoryFill(part) {
    const content = document.getElementById('reading-content');
    const answers = readingAnswers[activeReadingPart];

    const allWords = [part.example.word, ...part.wordBank];
    const half = Math.ceil(allWords.length / 2);
    let html = `<div class="writing-container mx-auto" style="width:100%;min-width:320px;">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>
        <div class="bg-white rounded-2xl p-4 shadow-sm border mb-4">
            <h4 class="font-bold text-slate-600 mb-3" style="font-size:20px;"><i class="fa-solid fa-list mr-1 text-indigo-500"></i><i class="fa-solid fa-spell-check ml-1 mr-1 text-indigo-500"></i> Word box</h4>
            <div class="sf-bank grid grid-cols-2 gap-2" style="grid-template-columns: repeat(${half}, minmax(0, 1fr));">`;
    allWords.forEach((w, idx) => {
        const imgSrc = part.wordImages && part.wordImages[w] ? part.wordImages[w] : '';
        const isExample = idx === 0;
        html += `<div class="flex items-center gap-3 px-3 py-2 ${isExample ? 'bg-green-50 border border-green-200 rounded-xl font-medium text-green-700 opacity-50' : 'bg-indigo-50 border border-indigo-200 rounded-xl font-medium text-indigo-700'}" style="font-size:20px;">
            ${imgSrc ? `<img src="${imgSrc}" class="w-32 h-24 object-contain rounded">` : ''}
            <span>${w}</span>
        </div>`;
    });
    html += `</div></div>`;
    if (part.image) {
        html += `<div class="mb-4"><img src="${part.image}" alt="" class="w-full rounded-2xl shadow-md border" style="max-height:400px; object-fit:contain;"></div>`;
    }
    html += `<div class="flex flex-col gap-4">`;

    // Story with blanks (text inputs)
    let blankIdx = 0;
    html += `<div class="bg-white rounded-2xl p-6 shadow-sm border"><div class="prose max-w-none leading-relaxed text-slate-700" style="font-size:20px;">`;
    part.storyParts.forEach(para => {
        let rendered = para;
        rendered = rendered.replace('%%example%%', `<span class="font-bold text-green-700 border-b-2 border-green-400 px-1">${part.example.word}</span>`);
        rendered = rendered.replace(/%%blank%%/g, () => {
            const i = blankIdx++;
            const item = part.items[i];
            if (!item) return '...';
            if (readingCanReview) {
                const isCorrect = matchAnswer(answers.blanks[i], item.answer);
                let h = `<span class="font-bold px-2 py-0.5 rounded ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">${answers.blanks[i] || '—'}</span>`;
                if (!isCorrect) {
                    const sfAllAns = [item.answer, ...(item.altAnswers || [])].flatMap(a => a.split('/')).map(a => a.trim()).filter(Boolean);
                    h += `<span class="text-green-600 font-bold text-sm ml-1">${sfAllAns.join(' / ')}</span>`;
                }
                return h;
            } else {
                return `<input type="text" value="${answers.blanks[i]}" ${readingSubmitted ? 'readonly' : ''} placeholder="..." ${readingSubmitted ? '' : `oninput="readingAnswers[${activeReadingPart}].blanks[${i}]=this.value"`} class="inline-block w-32 px-2 py-1 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-turtle-400 font-medium text-center" style="font-size:20px;">`;
            }
        });
        html += `<p class="mb-3">${rendered}</p>`;
    });
    html += `</div></div>`;

    // Title question (Q6)
    if (part.titleQuestion) {
        const tq = part.titleQuestion;
        html += `<div class="bg-white rounded-2xl p-4 border shadow-sm">
            <p class="font-bold text-slate-800 mb-3" style="font-size:20px;"><span class="text-turtle-600 mr-2">${tq.num}.</span>${tq.instruction}</p>
            <div class="space-y-2">`;
        tq.options.forEach((opt, j) => {
            let btnClass = 'p-3 rounded-xl font-medium transition-all ';
            if (readingCanReview) {
                if (j === tq.answer) btnClass += 'bg-green-500 text-white';
                else if (answers.title === j && j !== tq.answer) btnClass += 'bg-red-400 text-white';
                else btnClass += 'bg-slate-50 border border-slate-200 text-slate-400';
            } else {
                if (answers.title === j) btnClass += 'bg-turtle-500 text-white shadow-md';
                else btnClass += 'bg-slate-50 border border-slate-200 text-slate-600 hover:border-turtle-300 hover:bg-turtle-50 cursor-pointer';
            }
            html += `<div class="${btnClass}" style="font-size:20px;" onclick="selectStoryTitle(${j})">${opt}</div>`;
        });
        html += `</div></div>`;
    }

    html += `</div></div>`;
    content.innerHTML = html;
}

// --- Part 4: Grammar Cloze ---
function renderGrammarCloze(part) {
    const content = document.getElementById('reading-content');
    const answers = readingAnswers[activeReadingPart];

    let html = `<div class="writing-container mx-auto" style="width:100%;min-width:320px;">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>`;
    if (part.image) {
        html += `<div class="mb-4 resp-col" style="width:65%"><img src="${part.image}" alt="Part 4" class="w-full rounded-xl shadow-md border"></div>`;
    }
    html += `<div class="resp-row">`;

    // Passage LEFT (65%)
    const gcOpts = Math.max(3, ...part.items.map(it => it.options.length), part.example ? part.example.options.length : 0);
    html += `<div class="resp-col" style="width:${gcOpts > 3 ? 58 : 65}%"><div class="bg-white rounded-2xl p-6 shadow-sm border h-full"><div class="prose max-w-none leading-relaxed text-slate-700" style="font-size:20px;">`;
    if (part.passage) {
        let blankIdx = 0;
        let rendered = part.passage.replace(/(?:\(\d+\)\s*)?\.{4,}/g, () => {
            const i = blankIdx++;
            const item = part.items[i];
            if (!item) return '..........';
            if (readingCanReview) {
                const correctWord = item.options[item.answer];
                const selectedWord = answers[i] >= 0 ? item.options[answers[i]] : '—';
                const isCorrect = answers[i] === item.answer;
                let h = `<span class="font-bold px-2 py-0.5 rounded ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">(${item.num}) ${selectedWord}</span>`;
                if (!isCorrect) h += `<span class="text-green-600 font-bold text-sm ml-1">${correctWord}</span>`;
                return h;
            } else {
                const selectedWord = answers[i] >= 0 ? item.options[answers[i]] : '';
                return `<span class="text-turtle-600 font-bold">(${item.num})</span> <span id="gc-blank-${i}" class="inline-block min-w-[80px] px-2 py-0.5 border-2 ${selectedWord ? 'border-turtle-400 bg-turtle-50 text-turtle-700' : 'border-dashed border-slate-300 text-slate-400'} rounded-lg font-bold text-center cursor-default" style="font-size:20px;">${selectedWord || '...'}</span>`;
            }
        }).replace(/\n\n/g, '</p><p class="mb-3">').replace(/\n/g, '<br>');
        html += `<p class="mb-3">${rendered}</p>`;
    } else if (part.storyParts) {
        let blankIdx = 0;
        part.storyParts.forEach(para => {
            let rendered = para;
            rendered = rendered.replace('%%example%%', `<span class="font-bold text-green-700 border-b-2 border-green-400 px-1">${part.example.options[part.example.answer]}</span>`);
            rendered = rendered.replace(/\(\d+\)\s*%%blank%%/g, '%%blank%%');
            rendered = rendered.replace(/%%blank%%/g, () => {
                const i = blankIdx++;
                const item = part.items[i];
                if (!item) return '...';
                if (readingCanReview) {
                    const correctWord = item.options[item.answer];
                    const selectedWord = answers[i] >= 0 ? item.options[answers[i]] : '—';
                    const isCorrect = answers[i] === item.answer;
                    let h = `<span class="font-bold px-2 py-0.5 rounded ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">(${item.num}) ${selectedWord}</span>`;
                    if (!isCorrect) h += `<span class="text-green-600 font-bold text-sm ml-1">${correctWord}</span>`;
                    return h;
                } else {
                    const selectedWord = answers[i] >= 0 ? item.options[answers[i]] : '';
                    return `<span class="text-turtle-600 font-bold">(${item.num})</span> <span id="gc-blank-${i}" class="inline-block min-w-[80px] px-2 py-0.5 border-2 ${selectedWord ? 'border-turtle-400 bg-turtle-50 text-turtle-700' : 'border-dashed border-slate-300 text-slate-400'} rounded-lg font-bold text-center cursor-default" style="font-size:20px;">${selectedWord || '...'}</span>`;
                }
            });
            rendered = rendered.replace(/\.{4,}/g, '...');
            html += `<p class="mb-3">${rendered}</p>`;
        });
    }
    html += `</div></div></div>`;

    // Options table RIGHT (35%) — clickable MCQ
    html += `<div class="resp-col" style="width:${gcOpts > 3 ? 42 : 35}%"><div class="gc-opts bg-white rounded-2xl shadow-sm border" style="overflow-x:auto">
        <table class="w-full" style="font-size:20px;">
            <thead><tr class="bg-turtle-50">
                <th class="p-3 text-left text-turtle-700 font-bold w-12">#</th>
                ${'ABCDEF'.slice(0, gcOpts).split('').map(L => `<th class="p-3 text-center text-turtle-700 font-bold">${L}</th>`).join('')}
            </tr></thead><tbody>`;
    if (part.example) {
        html += `<tr class="bg-green-50">
                <td class="p-3 font-bold text-green-600">Ex</td>`;
        part.example.options.forEach((opt, j) => {
            const isAnswer = j === part.example.answer;
            html += `<td class="p-3 text-center font-medium ${isAnswer ? 'text-green-700 font-bold' : 'text-slate-400'}">${opt}</td>`;
        });
        html += `</tr>`;
    }
    part.items.forEach((item, i) => {
        if (readingCanReview) {
            html += `<tr class="border-t">
                <td class="p-3 font-bold text-slate-500">${item.num}</td>`;
            item.options.forEach((opt, j) => {
                const isSelected = answers[i] === j;
                const isCorrect = j === item.answer;
                let cls = 'text-slate-400';
                if (isSelected && isCorrect) cls = 'bg-green-100 text-green-700 font-bold';
                else if (isSelected && !isCorrect) cls = 'bg-red-100 text-red-700 font-bold';
                else if (isCorrect) cls = 'text-green-600 font-bold';
                html += `<td class="p-3 text-center font-medium ${cls}">${opt}</td>`;
            });
            html += `</tr>`;
        } else {
            html += `<tr class="border-t">
                <td class="p-3 font-bold text-slate-500">${item.num}</td>`;
            item.options.forEach((opt, j) => {
                const isSelected = answers[i] === j;
                html += `<td class="p-3 text-center font-medium ${isSelected ? 'bg-turtle-100 text-turtle-700 font-bold' : 'text-slate-600 hover:bg-slate-50'} ${readingSubmitted ? '' : 'cursor-pointer'}" ${readingSubmitted ? '' : `onclick="if(!checkAntiSpam())return;readingAnswers[${activeReadingPart}][${i}]=${j};reRenderReading()"`}>${opt}</td>`;
            });
            html += `</tr>`;
        }
    });
    html += `</tbody></table></div></div>`;

    html += `</div></div>`;
    content.innerHTML = html;
}

// --- Part 5: Story Write ---
function renderStoryWrite(part) {
    const content = document.getElementById('reading-content');
    const answers = readingAnswers[activeReadingPart];
    let qCounter = 0;

    let html = `<div class="w-full">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>`;

    part.storySegments.forEach((seg, sIdx) => {
        if (seg.title) {
            html += `<h3 class="text-2xl font-bold text-slate-800 mb-3">${seg.title}</h3>`;
        }

        if (seg.image) {
            html += `<div class="mb-3 resp-col" style="width:55%"><img src="${seg.image}" alt="Story illustration" class="w-full rounded-xl shadow-md border"></div>`;
        }

        html += `<div class="resp-row mb-4">`;

        // Story text LEFT
        html += `<div class="resp-col" style="width:55%"><div class="bg-slate-100 rounded-2xl p-4 h-full"><div class="prose max-w-none leading-relaxed text-slate-700 whitespace-pre-line" style="font-size:20px;">${seg.text}</div></div></div>`;

        // Questions RIGHT
        html += `<div style="width:45%" class="resp-col flex flex-col gap-2">`;

        // Examples
        if (seg.examples) {
            seg.examples.forEach(ex => {
                const rendered = ex.sentence.replace('%%answer%%', `<span class="font-bold text-green-700 border-b-2 border-green-400 px-1">${ex.answer}</span>`);
                html += `<div class="bg-green-50 rounded-xl p-3 border border-green-200">
                    <span class="bg-green-500 text-white px-2 py-0.5 rounded font-bold text-xs mr-2">Ex</span>
                    <span style="font-size:20px;">${rendered}</span>
                </div>`;
            });
        }

        // Questions
        if (seg.questions) {
            seg.questions.forEach(q => {
                const aIdx = qCounter;
                const parts = q.sentence.split('%%blank%%');
                let questionHtml;
                if (readingCanReview) {
                    const userAns = answers[aIdx] || '';
                    const ansAlts = [q.answer, ...(q.altAnswers || [])].flatMap(a => a.split('/')).map(a => a.trim()).filter(Boolean);
                    const isCorrect = matchAnswerList(userAns, ansAlts);
                    const allAccepted = [q.answer, ...(q.altAnswers || [])].flatMap(a => a.split('/')).map(a => a.trim()).filter(Boolean);
                    const blankHtml = `<span class="font-bold px-2 py-0.5 rounded ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">${userAns || '—'}</span>${!isCorrect ? ` <span class="text-green-600 font-bold text-sm">${allAccepted.join(' / ')}</span>` : ''}`;
                    questionHtml = parts[0] + blankHtml + (parts[1] || '');
                } else {
                    const blankHtml = `<input type="text" value="${answers[aIdx]}" ${readingSubmitted ? 'readonly' : ''} placeholder="..." ${readingSubmitted ? '' : `oninput="readingAnswers[${activeReadingPart}][${aIdx}]=this.value"`} class="inline-block w-40 px-2 py-1 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-turtle-400 font-medium" style="font-size:20px;">`;
                    questionHtml = parts[0] + blankHtml + (parts[1] || '');
                }
                html += `<div class="bg-white rounded-xl p-3 border shadow-sm">
                    <span class="font-bold text-turtle-600 mr-1" style="font-size:20px;">${q.num}.</span><span style="font-size:20px;">${questionHtml}</span>
                </div>`;
                qCounter++;
            });
        }

        html += `</div></div>`;
    });

    html += `</div>`;
    content.innerHTML = html;
}

// --- Part 6: Picture Write ---
function renderPictureWrite(part) {
    const content = document.getElementById('reading-content');
    const answers = readingAnswers[activeReadingPart];

    let html = `<div class="w-full">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>
        <div class="resp-row">
            <div class="resp-col shrink-0" style="width:45%">
                <img src="${part.image}" alt="Part 6" class="w-full rounded-2xl shadow-md border">
            </div>
            <div style="width:55%" class="resp-col flex flex-col gap-3">`;

    // Examples
    part.examples.forEach(ex => {
        let exHtml;
        if (ex.type === 'complete') {
            exHtml = ex.sentence.replace('%%answer%%', `<span class="font-bold text-green-700 border-b-2 border-green-400 px-1">${ex.answer}</span>`);
        } else {
            exHtml = `${ex.question} <span class="font-bold text-green-700 border-b-2 border-green-400 px-1">${ex.answer}</span>`;
        }
        html += `<div class="bg-green-50 rounded-xl p-3 border border-green-200" style="font-size:20px;">
            <span class="bg-green-500 text-white px-2 py-0.5 rounded font-bold text-xs mr-2">Example</span>
            ${exHtml}
        </div>`;
    });

    // Questions
    part.items.forEach((item, i) => {
        let questionHtml;
        if (item.type === 'complete') {
            if (readingCanReview) {
                const allAns = [item.answer, ...(item.altAnswers || [])].filter(Boolean);
                const isCorrect = matchAnswerList(answers[i], allAns);
                const allAccepted = allAns.flatMap(a => a.split('/')).map(a => a.trim()).filter(Boolean);
                const blankHtml = `<span class="font-bold px-2 py-0.5 rounded ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">${answers[i] || '—'}</span>${!isCorrect ? ` <span class="text-green-600 font-bold text-sm">${allAccepted.join(' / ')}</span>` : ''}`;
                questionHtml = item.sentence.replace('%%blank%%', blankHtml);
            } else {
                const blankHtml = `<input type="text" value="${answers[i]}" ${readingSubmitted ? 'readonly' : ''} placeholder="..." ${readingSubmitted ? '' : `oninput="readingAnswers[${activeReadingPart}][${i}]=this.value"`} class="inline-block w-40 px-2 py-1 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-turtle-400 font-medium" style="font-size:20px;">`;
                questionHtml = item.sentence.replace('%%blank%%', blankHtml);
            }
        } else if (item.type === 'answer') {
            if (readingCanReview) {
                const allAns = [item.answer, ...(item.altAnswers || [])].filter(Boolean);
                const isCorrect = matchAnswerList(answers[i], allAns);
                const allAccepted2 = allAns.flatMap(a => a.split('/')).map(a => a.trim()).filter(Boolean);
                questionHtml = `${item.question}<br><span class="font-bold px-2 py-0.5 rounded ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">${answers[i] || '—'}</span>${!isCorrect ? ` <span class="text-green-600 font-bold text-sm">${allAccepted2.join(' / ')}</span>` : ''}`;
            } else {
                questionHtml = `${item.question}<br><input type="text" value="${answers[i]}" ${readingSubmitted ? 'readonly' : ''} placeholder="..." ${readingSubmitted ? '' : `oninput="readingAnswers[${activeReadingPart}][${i}]=this.value"`} class="mt-2 w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-turtle-400 font-medium" style="font-size:20px;">`;
            }
        } else if (item.type === 'free') {
            if (item.instruction) {
                questionHtml = `<p class="text-slate-600 italic mb-2" style="font-size:20px;">${item.instruction}</p>`;
            } else {
                questionHtml = '';
            }
            if (readingSubmitted) {
                questionHtml += `<p class="text-slate-700 bg-slate-50 rounded-lg p-2" style="font-size:20px;">${answers[i] || '<span class="text-slate-400 italic">Không trả lời</span>'}</p>`;
            } else {
                questionHtml += `<textarea oninput="readingAnswers[${activeReadingPart}][${i}]=this.value" placeholder="Write a sentence..." class="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-turtle-400 font-medium resize-none" rows="2" style="font-size:20px;">${answers[i]}</textarea>`;
            }
        }

        const pointsBadge = '';
        html += `<div class="bg-white rounded-xl p-4 border shadow-sm" style="font-size:20px;">
            <span class="font-bold text-turtle-600 mr-2">${item.num}.</span>${pointsBadge}
            ${questionHtml}
        </div>`;
    });

    html += `</div></div></div>`;
    content.innerHTML = html;
}

function renderSentenceTransform(part) {
    const content = document.getElementById('reading-content');
    const answers = readingAnswers[activeReadingPart];
    const hasImage = !!part.image;
    let html = `<div class="w-full">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>`;
    if (hasImage) html += `<div class="resp-row"><div class="resp-col shrink-0" style="width:35%"><img src="${part.image}" alt="" class="rounded-2xl shadow-md border w-full sticky top-4"></div><div class="resp-col" style="width:65%">`;
    const examples = part.examples || (part.example ? [part.example] : []);
    examples.forEach(ex => {
        html += `<div class="bg-green-50 rounded-xl p-4 border border-green-200 mb-4" style="font-size:20px;">
            <span class="bg-green-500 text-white px-2 py-0.5 rounded font-bold text-xs mr-2">Example</span>
            <span class="text-slate-600">${ex.prompt}</span>
            <div class="mt-2 font-bold text-green-700 border-l-4 border-green-400 pl-3">${ex.answer}</div>
        </div>`;
    });
    part.items.forEach((item, i) => {
        let ansHtml;
        if (readingCanReview) {
            const allAnswers = [item.answer, ...(item.altAnswers || [])].filter(Boolean);
            const isCorrect = matchAnswerList(answers[i], allAnswers);
            const stAllAns = allAnswers.flatMap(a => a.split('/')).map(a => a.trim()).filter(Boolean);
            ansHtml = `<div class="mt-2 px-3 py-2 rounded-lg font-medium ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">${answers[i] || '—'}</div>${!isCorrect ? `<div class="text-green-600 font-bold text-sm mt-1">${stAllAns.join(' / ')}</div>` : ''}`;
        } else {
            ansHtml = `<input type="text" value="${answers[i]}" ${readingSubmitted ? 'readonly' : ''} ${readingSubmitted ? '' : `oninput="readingAnswers[${activeReadingPart}][${i}]=this.value"`} placeholder="Write the sentence..." class="mt-2 px-3 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-turtle-400 font-medium" style="font-size:20px;width:100%;max-width:420px;">`;
        }
        html += `<div class="bg-white rounded-xl p-4 border shadow-sm mb-3" style="font-size:20px;">
            <span class="font-bold text-turtle-600 mr-2">${item.num}.</span>
            <span class="text-slate-700">${item.prompt}</span>
            ${ansHtml}
        </div>`;
    });
    if (hasImage) html += `</div></div>`;
    html += `</div>`;
    content.innerHTML = html;
}

// --- Listening Dictation (folder id 'gap-filling'): listen to a script and fill the gaps (one tab per question) ---
const GAP_SPEEDS = [0.75, 0.85, 1, 1.1, 1.25];
function gapEsc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function getGapSpeed() { const v = parseFloat(localStorage.getItem('gap_speed')); return GAP_SPEEDS.includes(v) ? v : 1; }
function setGapSpeed(v) {
    try { localStorage.setItem('gap_speed', String(v)); } catch (e) {}
    const a = document.getElementById('gap-audio');
    if (a) { a.defaultPlaybackRate = v; a.playbackRate = v; a.preservesPitch = true; a.webkitPreservesPitch = true; }
    document.querySelectorAll('.gap-speed-btn').forEach(b => {
        const on = parseFloat(b.dataset.v) === v;
        b.style.background = on ? 'var(--theme-color, #2B7A8C)' : 'white';
        b.style.color = on ? 'white' : '#334155';
        b.style.borderColor = on ? 'var(--theme-color, #2B7A8C)' : '#cbd5e1';
    });
}
function gapReplay(sec) {
    const a = document.getElementById('gap-audio');
    if (!a) return;
    a.currentTime = Math.max(0, a.currentTime - sec);
    if (a.paused) a.play().catch(() => {});
}
function renderListeningGap(part) {
    const content = document.getElementById('reading-content');
    const answers = readingAnswers[activeReadingPart];
    const review = readingCanReview;
    const idxByNum = {};
    part.items.forEach((it, i) => { idxByNum[it.num] = i; });
    const TAGS = { A: ['#16a34a', '#dcfce7', 'Từ dẫn đến đáp án'], T: ['#dc2626', '#fee2e2', 'Bẫy / từ gây nhiễu'], S: ['#2563eb', '#dbeafe', 'Dấu hiệu sắp có đáp án'] };
    const speakerColors = ['#0f766e', '#9333ea', '#c2410c', '#1d4ed8'];
    const speakers = [...new Set(part.lines.map(l => l.speaker))];
    const checked = !review && !!gapChecked[activeReadingPart];

    const blankHtml = num => {
        const i = idxByNum[num];
        const it = part.items[i];
        const label = `<span class="font-bold text-slate-400 mr-1" style="font-size:20px">(${num})</span>`
            + (it.prefix ? `<span class="font-bold text-slate-700 mr-1" style="font-size:20px">${gapEsc(it.prefix)}</span>` : '');
        if (review) {
            const ok = matchAnswerList(answers[i], [it.answer, ...(it.altAnswers || [])]);
            const t = TAGS[it.tag] || TAGS.A;
            return `<span class="inline-flex flex-wrap items-baseline gap-1 align-baseline">${label}`
                + `<span class="px-2 rounded-lg font-semibold ${ok ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700 line-through'}" style="font-size:20px">${gapEsc(answers[i]) || '—'}</span>`
                + (ok ? '' : `<span class="px-2 rounded-lg font-bold text-green-700 bg-green-50" style="font-size:20px">${gapEsc(it.answer)}</span>`)
                + `<span title="${t[2]}" class="rounded-md font-bold px-1.5" style="font-size:20px;color:${t[0]};background:${t[1]}">${it.tag}</span></span>`;
        }
        if (checked) {
            const ok = matchAnswerList(answers[i], [it.answer, ...(it.altAnswers || [])]);
            return `<span class="inline-flex items-baseline align-baseline">${label}<input type="text" class="gap-input gap-checked" value="${gapEsc(answers[i])}" readonly tabindex="-1" aria-label="Gap ${num} ${ok ? 'đúng' : 'sai'}" style="width:170px;max-width:60vw;font-size:20px;padding:2px 10px;border:none;border-bottom:3px solid ${ok ? '#16a34a' : '#dc2626'};background:${ok ? '#dcfce7' : '#fee2e2'};color:${ok ? '#15803d' : '#b91c1c'};font-weight:700;border-radius:8px 8px 0 0;outline:none"><i class="fa-solid ${ok ? 'fa-check text-green-600' : 'fa-xmark text-red-600'} ml-1" style="font-size:20px"></i></span>`;
        }
        return `<span class="inline-flex items-baseline align-baseline">${label}<input type="text" class="gap-input" value="${gapEsc(answers[i])}" ${readingSubmitted ? 'readonly' : `oninput="readingAnswers[${activeReadingPart}][${i}]=this.value"`} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Gap ${num}" style="width:170px;max-width:60vw;font-size:20px;padding:2px 10px;border:none;border-bottom:3px solid var(--theme-color, #2B7A8C);background:#f8fafc;border-radius:8px 8px 0 0;outline:none"></span>`;
    };

    const speed = getGapSpeed();
    let html = `<div class="w-full max-w-4xl mx-auto">
        <p class="text-slate-500 italic mb-3" style="font-size:20px"><i class="fa-solid fa-info-circle mr-1"></i> ${gapEsc(part.instructions)}</p>
        <h3 class="font-bold text-slate-800 mb-4" style="font-size:24px">${gapEsc(part.heading)}</h3>
        <div class="gap-player bg-white rounded-2xl border shadow-sm p-4 mb-5">
            <audio id="gap-audio" controls preload="metadata" controlsList="nodownload noplaybackrate" src="${gapEsc(part.audio)}" style="width:100%"></audio>
            <div class="flex flex-wrap items-center gap-2 mt-3" style="font-size:20px">
                <span class="font-semibold text-slate-600 mr-1"><i class="fa-solid fa-gauge-high mr-1"></i>Tốc độ:</span>
                ${GAP_SPEEDS.map(v => `<button type="button" class="gap-speed-btn rounded-xl font-bold border-2 px-3 py-1" data-v="${v}" onclick="setGapSpeed(${v})" style="font-size:20px">${v === 1 ? '1×' : v + '×'}</button>`).join('')}
                <button type="button" onclick="gapReplay(5)" class="rounded-xl font-bold border-2 border-slate-300 px-3 py-1 ml-auto bg-white text-slate-700" style="font-size:20px" title="Nghe lại 5 giây"><i class="fa-solid fa-rotate-left mr-1"></i>5s</button>
            </div>
        </div>`;
    if (review) {
        html += `<div class="flex flex-wrap gap-3 mb-4" style="font-size:20px">${Object.entries(TAGS).map(([k, t]) => `<span class="inline-flex items-center gap-2"><span class="rounded-md font-bold px-1.5" style="color:${t[0]};background:${t[1]}">${k}</span>${t[2]}</span>`).join('')}</div>`;
    }
    html += `<div class="bg-white rounded-2xl border shadow-sm p-5 space-y-3 text-slate-700" style="font-size:20px;line-height:2.1">`;
    part.lines.forEach(ln => {
        const color = speakerColors[speakers.indexOf(ln.speaker) % speakerColors.length];
        const body = gapEsc(ln.text).replace(/\{\{(\d+)\}\}/g, (m, n) => blankHtml(Number(n)));
        html += `<div class="gap-line flex gap-3"><span class="font-bold shrink-0" style="min-width:90px;color:${color}">${ln.cont ? '' : gapEsc(ln.speaker) + ':'}</span><span class="min-w-0">${body}</span></div>`;
    });
    html += `</div>`;
    // Check this question: once per tab, then the tab is locked (right/wrong marks only, no answers)
    if (!review && !readingSubmitted) {
        if (checked) {
            const right = part.items.filter((it, i) => matchAnswerList(answers[i], [it.answer, ...(it.altAnswers || [])])).length;
            const all = right === part.items.length;
            html += `<div class="gap-check-result mt-4 rounded-2xl border-2 px-4 py-3 font-bold flex items-center gap-3" style="font-size:20px;${all ? 'background:#f0fdf4;border-color:#86efac;color:#15803d' : 'background:#fff7ed;border-color:#fdba74;color:#c2410c'}">`
                + `<i class="fa-solid ${all ? 'fa-circle-check' : 'fa-circle-info'}" style="font-size:24px"></i>`
                + `<span>Đã kiểm tra: đúng ${right}/${part.items.length} ô. Câu này đã được khoá.</span></div>`;
        } else {
            html += `<div class="mt-4 flex flex-wrap items-center gap-3">`
                + `<button type="button" id="gap-check-btn" onclick="gapCheckPart()" class="rounded-xl font-bold text-white px-5 py-3 shadow" style="font-size:20px;background:#16a34a"><i class="fa-solid fa-spell-check mr-2"></i>Kiểm tra câu này</button>`
                + `<span class="text-slate-500" style="font-size:20px">Mỗi câu chỉ kiểm tra được 1 lần, sau đó không sửa được.</span></div>`;
        }
    }
    html += `</div>`;
    content.innerHTML = html;
    const a = document.getElementById('gap-audio');
    if (a) a.addEventListener('loadedmetadata', () => setGapSpeed(getGapSpeed()));
    setGapSpeed(speed);
}

// "Kiểm tra câu này" in Listening Dictation: all gaps of the tab must be filled; checking locks the tab.
function gapCheckPart() {
    const idx = activeReadingPart;
    const part = readingData && readingData.parts[idx];
    if (!part || part.type !== 'listening-gap' || readingSubmitted || gapChecked[idx]) return;
    const answers = readingAnswers[idx] || [];
    const blanks = part.items.map((it, i) => (String(answers[i] || '').trim() ? null : it.num)).filter(n => n !== null);
    if (blanks.length) {
        Swal.fire({ icon: 'info', title: 'Chưa điền đủ', html: `<p style="font-size:20px">Em còn <b>${blanks.length}</b> ô trống: ${blanks.map(n => '(' + n + ')').join(', ')}.<br>Điền hết rồi mới kiểm tra.</p>`, confirmButtonText: 'OK' })
            .then(() => { const inp = [...document.querySelectorAll('#reading-content .gap-input')].find(e => !e.value.trim()); if (inp) inp.focus(); });
        return;
    }
    Swal.fire({
        icon: 'question', title: 'Kiểm tra câu này?',
        html: '<p style="font-size:20px">Sau khi kiểm tra, câu này sẽ bị <b>khoá</b> và không sửa được nữa.</p>',
        showCancelButton: true, confirmButtonText: 'Kiểm tra', cancelButtonText: 'Xem lại', confirmButtonColor: '#16a34a'
    }).then(r => {
        if (!r.isConfirmed || readingSubmitted) return;
        gapChecked[idx] = true;
        renderReadingTabs();
        renderReadingPart();
    });
}

function renderErrorCorrection(part) {
    const content = document.getElementById('reading-content');
    const answers = readingAnswers[activeReadingPart];
    let html = `<div class="w-full">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>`;
    if (part.example) {
        html += `<div class="bg-green-50 rounded-xl p-4 border border-green-200 mb-4" style="font-size:20px;">
            <span class="bg-green-500 text-white px-2 py-0.5 rounded font-bold text-xs mr-2">Example</span>
            <span class="text-slate-600 line-through">${part.example.sentence}</span>
            <div class="mt-2 font-bold text-green-700 border-l-4 border-green-400 pl-3">${part.example.answer}</div>
        </div>`;
    }
    part.items.forEach((item, i) => {
        let ansHtml;
        if (readingCanReview) {
            const allAnswers = [item.answer, ...(item.altAnswers || [])].filter(Boolean);
            const isCorrect = matchAnswerList(answers[i], allAnswers);
            const ecAllAns = allAnswers.flatMap(a => a.split('/')).map(a => a.trim()).filter(Boolean);
            ansHtml = `<div class="mt-2 px-3 py-2 rounded-lg font-medium ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">${answers[i] || '—'}</div>${!isCorrect ? `<div class="text-green-600 font-bold text-sm mt-1">${ecAllAns.join(' / ')}</div>` : ''}`;
        } else {
            ansHtml = `<input type="text" value="${answers[i]}" ${readingSubmitted ? 'readonly' : ''} ${readingSubmitted ? '' : `oninput="readingAnswers[${activeReadingPart}][${i}]=this.value"`} placeholder="Correct the sentence..." class="mt-2 px-3 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-turtle-400 font-medium" style="font-size:20px;width:100%;max-width:420px;">`;
        }
        html += `<div class="bg-white rounded-xl p-4 border shadow-sm mb-3" style="font-size:20px;">
            <span class="font-bold text-turtle-600 mr-2">${item.num}.</span>
            <span class="text-slate-700">${item.sentence}</span>
            ${ansHtml}
        </div>`;
    });
    html += `</div>`;
    content.innerHTML = html;
}

function renderFillBlankReading(part) {
    const content = document.getElementById('reading-content');
    const answers = readingAnswers[activeReadingPart];
    const hasStoryParts = !!part.storyParts;
    const hasPassageInline = !!part.passage;
    const hasLeft = !hasPassageInline && !hasStoryParts && (part.image || part.tableData);
    let html = `<div class="writing-container mx-auto" style="width:100%;min-width:320px;">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>`;
    if (hasStoryParts) {
        const hasImg = !!part.image;
        if (hasImg) html += `<div class="mb-4"><img src="${part.image}" alt="" class="mx-auto rounded-2xl shadow-md border" style="max-height:300px; object-fit:contain;"></div>`;
        let blankIdx = 0;
        part.storyParts.forEach(line => {
            let rendered = line.replace(/%%example%%/g, () => {
                return `<span class="font-bold text-green-700 border-b-2 border-green-400 px-1">${part.example ? part.example.answer : ''}</span>`;
            }).replace(/\((\d+)\)\s*%%blank%%/g, () => {
                const i = blankIdx;
                const itemAnswer = part.items[i] ? part.items[i].answer : '';
                blankIdx++;
                if (readingCanReview) {
                    const userVal = answers[i] || '';
                    const correctAlts = itemAnswer.split('/').map(a => a.trim()).filter(Boolean);
                    const isCorrect = matchAnswerList(userVal, correctAlts);
                    return `<span class="font-bold text-slate-500">(${i + 1})</span> <span class="font-bold px-2 py-0.5 rounded ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">${userVal || '—'}</span>${!isCorrect ? ` <span class="text-green-600 font-bold text-sm">${itemAnswer.split('/')[0]}</span>` : ''}`;
                } else {
                    return `<span class="font-bold text-slate-500">(${i + 1})</span> <input type="text" value="${answers[i] || ''}" oninput="readingAnswers[${activeReadingPart}][${i}]=this.value" placeholder="..." class="inline-block w-32 px-2 py-1 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-turtle-400 font-medium text-center" style="font-size:20px;">`;
                }
            });
            html += `<p class="mb-3" style="font-size:20px; line-height:1.8">${rendered}</p>`;
        });
    } else if (hasPassageInline) {
        let blankIdx = 0;
        let passageRendered = part.passage.replace(/___([^_]+)___/g, (m, word) => {
            return `<strong class="underline">${word}</strong>`;
        }).replace(/\.{4,}([A-Za-z]+)\.{4,}/g, (m, word) => {
            return `<span class="font-bold text-green-700 border-b-2 border-green-400 px-1">${word}</span>`;
        }).replace(/\.{4,}/g, () => {
            const i = blankIdx;
            const itemAnswers = part.items[i] ? (part.items[i].answers || [part.items[i].answer]) : [''];
            blankIdx++;
            if (readingCanReview) {
                const userVal = answers[i] || '';
                const correctVal = itemAnswers[0] || '';
                const correctAlts = correctVal.split('/').map(a => a.trim()).filter(Boolean);
                const isCorrect = matchAnswerList(userVal, correctAlts);
                return `<span class="font-bold px-2 py-0.5 rounded ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">${userVal || '—'}</span>${!isCorrect ? ` <span class="text-green-600 font-bold text-sm">${correctVal}</span>` : ''}`;
            } else {
                return `<input type="text" value="${answers[i] || ''}" oninput="readingAnswers[${activeReadingPart}][${i}]=this.value" placeholder="..." class="inline-block w-32 px-2 py-1 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-turtle-400 font-medium text-center" style="font-size:20px;">`;
            }
        }).replace(/\n\n/g, '</p><p class="mb-3">').replace(/\n/g, '<br>');
        if (part.formTitle) {
            html += `<div class="text-center mb-3"><span class="font-bold text-slate-700" style="font-size:20px">${part.formTitle}</span></div>`;
        }
        html += `<div class="mx-auto bg-white rounded-2xl p-6 shadow-sm border" style="font-size:20px; line-height:2">
            <p class="mb-3">${passageRendered}</p>
        </div>`;
    } else {
        if (hasLeft) {
            html += `<div class="resp-row"><div class="resp-col shrink-0" style="width:45%"><div class="sticky top-4 space-y-3">`;
            if (part.image) html += `<img src="${part.image}" alt="" class="w-full rounded-2xl shadow-md border">`;
            if (part.tableData) {
                html += `<div class="overflow-x-auto"><table class="w-full border-collapse bg-white rounded-xl overflow-hidden shadow-sm border"><thead><tr>`;
                part.tableData.headers.forEach(h => { html += `<th class="px-3 py-2 bg-slate-100 text-left font-bold text-sm border-b">${h}</th>`; });
                html += `</tr></thead><tbody>`;
                part.tableData.rows.forEach(row => {
                    html += `<tr>`;
                    row.forEach(cell => { html += `<td class="px-3 py-2 border-b text-sm">${cell}</td>`; });
                    html += `</tr>`;
                });
                html += `</tbody></table></div>`;
            }
            html += `</div></div><div class="resp-col" style="width:55%">`;
        }
        if (part.example) {
            html += `<div class="bg-green-50 rounded-xl p-4 border border-green-200 mb-4" style="font-size:20px;">
                <span class="bg-green-500 text-white px-2 py-0.5 rounded font-bold text-xs mr-2">Example</span>
                ${part.example.sentence}
            </div>`;
        }
        part.items.forEach((item, i) => {
            const isMultiBlank = Array.isArray(answers[i]);
            const blankCount = isMultiBlank ? answers[i].length : 1;
            const itemAnswers = item.answers || [item.answer];
            let sentenceHtml = item.sentence;
            let blankIdx = 0;
            sentenceHtml = sentenceHtml.replace(/\.{4,}([A-Za-z]+)\.{4,}/g, (m, word) => {
                return `<span class="font-bold text-green-700 border-b-2 border-green-400 px-1">${word}</span>`;
            }).replace(/\.{4,}/g, () => {
                const bi = blankIdx++;
                if (readingCanReview) {
                    const userVal = isMultiBlank ? (answers[i][bi] || '') : (answers[i] || '');
                    const correctVal = itemAnswers[bi] || '';
                    const correctAlts = correctVal.split('/').map(a => a.trim()).filter(Boolean);
                    const isCorrect = matchAnswerList(userVal, correctAlts);
                    return `<span class="font-bold px-2 py-0.5 rounded ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">${userVal || '—'}</span>${!isCorrect ? ` <span class="text-green-600 font-bold text-sm">${correctVal}</span>` : ''}`;
                } else {
                    const val = isMultiBlank ? answers[i][bi] : answers[i];
                    if (isMultiBlank) {
                        return `<input type="text" value="${val}" oninput="readingAnswers[${activeReadingPart}][${i}][${bi}]=this.value" placeholder="..." class="inline-block w-40 px-2 py-1 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-turtle-400 font-medium" style="font-size:20px;">`;
                    } else {
                        return `<input type="text" value="${val}" oninput="readingAnswers[${activeReadingPart}][${i}]=this.value" placeholder="..." class="inline-block w-40 px-2 py-1 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-turtle-400 font-medium" style="font-size:20px;">`;
                    }
                }
            });
            html += `<div class="bg-white rounded-xl p-4 border shadow-sm mb-3" style="font-size:20px;">
                <span class="font-bold text-turtle-600 mr-2">${item.num}.</span>
                ${sentenceHtml}
            </div>`;
        });
        if (hasLeft) html += `</div></div>`;
    }
    html += `</div>`;
    content.innerHTML = html;
}

function renderWordBoxFill(part) {
    const content = document.getElementById('reading-content');
    const answers = readingAnswers[activeReadingPart];
    const hasImage = !!part.image;
    let html = `<div class="w-full">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>`;
    if (hasImage) {
        html += `<div class="resp-row"><div class="resp-col shrink-0" style="width:40%"><img src="${part.image}" alt="" class="w-full rounded-2xl shadow-md border sticky top-4"></div><div class="resp-col" style="width:60%">`;
    }
    html += `<div class="flex flex-wrap gap-2 mb-4 p-3 bg-slate-50 rounded-xl border">`;
    part.wordBank.forEach(w => {
        const isUsed = part.example && part.example.answer === w;
        html += `<span class="px-3 py-1 rounded-full text-sm font-medium ${isUsed ? 'bg-slate-200 text-slate-400 line-through' : 'bg-turtle-100 text-turtle-700'}">${w}</span>`;
    });
    html += `</div>`;
    if (part.example) {
        html += `<div class="bg-green-50 rounded-xl p-4 border border-green-200 mb-4" style="font-size:20px;">
            <span class="bg-green-500 text-white px-2 py-0.5 rounded font-bold text-xs mr-2">Example</span>
            ${part.example.sentence}
        </div>`;
    }
    part.items.forEach((item, i) => {
        let sentenceHtml = item.sentence;
        if (readingCanReview) {
            const isCorrect = matchAnswer(answers[i], item.answer);
            const wbAllAns = [item.answer, ...(item.altAnswers || [])].flatMap(a => a.split('/')).map(a => a.trim()).filter(Boolean);
            sentenceHtml = sentenceHtml.replace('..........', `<span class="font-bold px-2 py-0.5 rounded ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">${answers[i] || '—'}</span>${!isCorrect ? ` <span class="text-green-600 font-bold text-sm">${wbAllAns.join(' / ')}</span>` : ''}`);
        } else {
            sentenceHtml = sentenceHtml.replace('..........', `<input type="text" value="${answers[i]}" ${readingSubmitted ? 'readonly' : ''} ${readingSubmitted ? '' : `oninput="readingAnswers[${activeReadingPart}][${i}]=this.value"`} placeholder="..." class="inline-block w-40 px-2 py-1 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-turtle-400 font-medium" style="font-size:20px;">`);
        }
        html += `<div class="bg-white rounded-xl p-4 border shadow-sm mb-3" style="font-size:20px;">
            <span class="font-bold text-turtle-600 mr-2">${item.num}.</span>
            ${sentenceHtml}
        </div>`;
    });
    if (hasImage) html += `</div></div>`;
    html += `</div>`;
    content.innerHTML = html;
}

function renderReadingMatchPersons(part) {
    const content = document.getElementById('reading-content');
    const answers = readingAnswers[activeReadingPart];
    let html = `<div class="writing-container mx-auto" style="width:100%;min-width:320px;">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>
        <div class="resp-row">
            <div class="resp-col shrink-0" style="width:55%">
                <div class="bg-white rounded-2xl p-4 shadow-sm border sticky top-0 space-y-4">`;
    part.persons.forEach(person => {
        html += `<div class="border-b pb-3 last:border-0 last:pb-0">
            <div class="flex items-center gap-3 mb-2">
                <span class="bg-turtle-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">${person.letter}</span>
                <span class="font-bold text-lg">${person.name}</span>
            </div>
            <p class="text-sm text-slate-600 leading-relaxed">${person.text}</p>
        </div>`;
    });
    html += `</div></div>
            <div style="width:45%" class="resp-col flex flex-col gap-3">`;
    part.items.forEach((item, i) => {
        if (readingCanReview) {
            const isCorrect = answers[i].toUpperCase().trim() === item.answer.toUpperCase().trim();
            html += `<div class="bg-white rounded-xl p-4 border shadow-sm" style="font-size:20px;">
                <span class="font-bold text-turtle-600 mr-2">${item.num}.</span>
                <span>${item.question}</span>
                <div class="mt-2 flex gap-2 flex-wrap">`;
            ['A', 'B', 'C'].forEach(letter => {
                const isSelected = answers[i].toUpperCase() === letter;
                const isAnswer = item.answer.toUpperCase() === letter;
                let cls = 'bg-slate-100 text-slate-500';
                if (isSelected && isCorrect) cls = 'bg-green-500 text-white';
                else if (isSelected && !isCorrect) cls = 'bg-red-500 text-white';
                else if (isAnswer) cls = 'bg-green-100 text-green-700 border-2 border-green-400';
                html += `<span class="px-4 py-2 rounded-lg font-bold ${cls}">${letter}</span>`;
            });
            html += `</div></div>`;
        } else {
            html += `<div class="bg-white rounded-xl p-4 border shadow-sm" style="font-size:20px;">
                <span class="font-bold text-turtle-600 mr-2">${item.num}.</span>
                <span>${item.question}</span>
                <div class="mt-2 flex gap-2 flex-wrap">`;
            ['A', 'B', 'C'].forEach(letter => {
                const isSelected = answers[i].toUpperCase() === letter;
                html += `<button onclick="readingAnswers[${activeReadingPart}][${i}]='${letter}';reRenderReading()" class="px-4 py-2 rounded-lg font-bold transition-all ${isSelected ? 'bg-turtle-500 text-white shadow-md' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}">${letter}</button>`;
            });
            html += `</div></div>`;
        }
    });
    html += `</div></div></div>`;
    content.innerHTML = html;
}

function renderPictureStoryWrite(part) {
    const content = document.getElementById('reading-content');
    const answers = readingAnswers[activeReadingPart];
    const wordCount = (answers[0] || '').split(/\s+/).filter(w => w).length;
    let html = `<div class="writing-container mx-auto" style="width:100%;min-width:320px;">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>
        <div class="flex flex-col gap-4"><div class="w-full">`;
    if (part.storyImage) {
        html += `<img src="${part.storyImage}" alt="Story pictures" class="w-full rounded-2xl shadow-md border">`;
    } else if (part.images) {
        html += `<div class="resp-row" style="gap:0.5rem;">`;
        part.images.forEach((img, idx) => {
            html += `<div class="resp-col" style="flex:1;"><img src="${img}" alt="Picture ${idx + 1}" class="w-full rounded-xl shadow-sm border" style="object-fit:contain;"></div>`;
        });
        html += `</div>`;
    } else if (part.prompt) {
        const promptHtml = part.prompt.replace(/\n\n/g, '</p><p class="mb-2">').replace(/\n/g, '<br>');
        html += `<div class="bg-blue-50 rounded-2xl p-5 border border-blue-200" style="font-size:20px;">
            <div class="flex items-center gap-2 mb-3"><i class="fa-solid fa-envelope text-blue-500"></i><span class="font-bold text-blue-700">Email</span></div>
            <div class="text-slate-700 leading-relaxed"><p class="mb-2">${promptHtml}</p></div>
        </div>`;
    }
    html += `</div><div class="w-full">`;
    if (readingSubmitted) {
        html += `<div class="bg-white rounded-xl p-4 border shadow-sm mb-4" style="font-size:20px;">
            <h4 class="font-bold text-turtle-600 mb-2"><i class="fa-solid fa-pen-fancy mr-1"></i> Bài viết của bạn:</h4>
            <p class="text-slate-700 whitespace-pre-wrap">${answers[0] || '<span class="text-slate-400 italic">Không trả lời</span>'}</p>
            <p class="text-sm mt-2 ${wordCount >= part.minWords ? 'text-green-600' : 'text-red-500'}">Word count: ${wordCount} / ${part.minWords}+</p>
        </div>
        <button onclick="downloadWritingDoc(readingData.parts[${activeReadingPart}], readingAnswers[${activeReadingPart}])" class="mb-4 w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-xl hover:opacity-90 transition-all shadow-md flex items-center justify-center gap-2" style="font-size:20px;">
            <i class="fa-solid fa-file-word"></i> Tải bài viết (Word)
        </button>`;
        if (part.checklist) {
            html += `<div class="bg-amber-50 rounded-xl p-4 border border-amber-200 mb-4">
                <h4 class="font-bold text-amber-700 mb-3"><i class="fa-solid fa-clipboard-check mr-1"></i> Self-check: Tự đánh giá bài viết</h4>
                <p class="text-sm text-slate-500 mb-3">Chọn mức điểm phù hợp nhất cho bài viết của bạn ở mỗi tiêu chí:</p>`;
            part.checklist.forEach((criteria, ci) => {
                const savedScore = (window._writingScores && window._writingScores[ci] !== undefined) ? window._writingScores[ci] : -1;
                html += `<div class="bg-white rounded-lg p-3 border mb-3">
                    <h5 class="font-bold text-slate-700 mb-2">${criteria.category}</h5>
                    <div class="space-y-2 text-sm">
                        <div class="flex items-start gap-2 p-2 rounded ${savedScore === 5 ? 'bg-green-50 border border-green-300' : 'hover:bg-slate-50 cursor-pointer'}" onclick="selectWritingBand(${ci}, 5, this)">
                            <span class="bg-green-500 text-white px-2 py-0.5 rounded font-bold text-xs shrink-0">Band 5</span>
                            <span class="text-slate-600">${criteria.band5}</span>
                        </div>
                        <div class="flex items-start gap-2 p-2 rounded ${savedScore === 3 ? 'bg-yellow-50 border border-yellow-300' : 'hover:bg-slate-50 cursor-pointer'}" onclick="selectWritingBand(${ci}, 3, this)">
                            <span class="bg-yellow-500 text-white px-2 py-0.5 rounded font-bold text-xs shrink-0">Band 3</span>
                            <span class="text-slate-600">${criteria.band3}</span>
                        </div>
                        <div class="flex items-start gap-2 p-2 rounded ${savedScore === 1 ? 'bg-red-50 border border-red-300' : 'hover:bg-slate-50 cursor-pointer'}" onclick="selectWritingBand(${ci}, 1, this)">
                            <span class="bg-red-500 text-white px-2 py-0.5 rounded font-bold text-xs shrink-0">Band 1</span>
                            <span class="text-slate-600">${criteria.band1}</span>
                        </div>
                    </div>
                </div>`;
            });
            html += `<div id="writing-score-display" class="text-center mt-3 ${window._writingScores ? '' : 'hidden'}">
                <div class="inline-block bg-gradient-to-r from-turtle-500 to-turtle-600 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-md">
                    <i class="fa-solid fa-star mr-2"></i> Điểm Writing: <span id="writing-total-score">${window._writingScores ? window._writingScores.reduce((s, v) => s + (v > 0 ? v : 0), 0) : 0}</span> / 15
                </div>
            </div>
            </div>`;
        }
        if (part.sampleAnswer) {
            html += `<div class="bg-blue-50 rounded-xl p-4 border border-blue-200">
                <h4 class="font-bold text-blue-700 mb-2"><i class="fa-solid fa-lightbulb mr-1"></i> Bài mẫu:</h4>
                <p class="text-slate-700" style="font-size:20px;">${part.sampleAnswer}</p>
            </div>`;
        }
    } else {
        html += `<div class="bg-white rounded-xl p-4 border shadow-sm">
            <textarea oninput="readingAnswers[${activeReadingPart}][0]=this.value;document.getElementById('wc-live').textContent=this.value.split(/\\s+/).filter(w=>w).length" placeholder="Write your story here..." class="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-turtle-400 font-medium resize-none" rows="8" style="font-size:20px;">${answers[0]}</textarea>
            <p class="text-sm mt-2 ${wordCount >= part.minWords ? 'text-green-600' : 'text-slate-400'}">Word count: <span id="wc-live">${wordCount}</span> / ${part.minWords}+</p>
        </div>`;
    }
    html += `</div></div></div>`;
    content.innerHTML = html;
}

function downloadWritingDoc(part, answers) {
    const studentName = currentStudent ? currentStudent.name : 'Unknown';
    const studentClass = currentStudent ? currentStudent.class : '';
    const engName = currentStudent && currentStudent.englishName ? ` (${currentStudent.englishName})` : '';
    const dateStr = new Date().toLocaleDateString('vi-VN');

    let questionsHtml = '';
    let studentAnswersHtml = '';

    if (part.type === 'picture-story-write') {
        questionsHtml = `<p><b>Instructions:</b> ${part.instructions}</p>`;
        if (part.storyImage) questionsHtml += `<p><i>(See attached image: ${part.storyImage})</i></p>`;
        studentAnswersHtml = `<p>${(answers[0] || '').replace(/\n/g, '<br>')}</p>`;
        const wc = (answers[0] || '').split(/\s+/).filter(w => w).length;
        studentAnswersHtml += `<p><i>Word count: ${wc}</i></p>`;
    } else if (part.type === 'free-writing') {
        questionsHtml = `<p><b>Instructions:</b> ${part.instructions}</p>`;
        const items = part.sampleAnswers || [];
        items.forEach((item, i) => {
            questionsHtml += `<p><b>${item.num}.</b> ${item.question}</p>`;
            studentAnswersHtml += `<p><b>${item.num}.</b> ${answers[i] || '<i>(No answer)</i>'}</p>`;
        });
    }

    const docContent = `
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta charset="utf-8"><style>
body { font-family: 'Times New Roman', serif; font-size: 13pt; margin: 2cm; }
h1 { font-size: 16pt; color: #333; border-bottom: 2px solid #00AFA9; padding-bottom: 8px; }
h2 { font-size: 14pt; color: #555; margin-top: 20px; }
.info { background: #f5f5f5; padding: 10px 15px; border-radius: 5px; margin-bottom: 15px; }
.info p { margin: 3px 0; }
.section { margin-top: 15px; padding: 12px 15px; border: 1px solid #ddd; border-radius: 5px; }
.answer-section { background: #f0faf9; border-color: #00AFA9; }
</style></head>
<body>
<h1>${part.title || 'Writing Exercise'}</h1>
<div class="info">
    <p><b>Student:</b> ${studentName}${engName}</p>
    <p><b>Class:</b> ${studentClass}</p>
    <p><b>Date:</b> ${dateStr}</p>
</div>
<h2>Question</h2>
<div class="section">${questionsHtml}</div>
<h2>Student's Answer</h2>
<div class="section answer-section">${studentAnswersHtml}</div>
<br><br>
<p><b>Teacher's Comments:</b></p>
<p>_______________________________________________</p>
<p>_______________________________________________</p>
<p>_______________________________________________</p>
<br>
<p><b>Score:</b> _______ / _______</p>
</body></html>`;

    const blob = new Blob([docContent], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = studentName.replace(/\s+/g, '_');
    a.href = url;
    a.download = `Writing_${safeName}_${dateStr.replace(/\//g, '-')}.doc`;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 1000);
}

function selectWritingBand(criteriaIdx, band, el) {
    if (!window._writingScores) window._writingScores = [-1, -1, -1];
    window._writingScores[criteriaIdx] = band;
    renderReadingPart();
}

function renderFreeWriting(part) {
    const content = document.getElementById('reading-content');
    const answers = readingAnswers[activeReadingPart];
    const instrHtml = part.instructions.replace(/\n\n/g, '</p><p class="mb-2">').replace(/\n/g, '<br>');
    let html = `<div class="w-full">
        <div class="bg-blue-50 rounded-2xl p-5 border border-blue-200 mb-4" style="font-size:20px;line-height:1.7"><p class="mb-2">${instrHtml}</p></div>`;
    if (part.sampleAnswers && part.sampleAnswers.length) {
        part.sampleAnswers.forEach((item, i) => {
            if (readingSubmitted) {
                html += `<div class="bg-white rounded-xl p-4 border shadow-sm mb-3" style="font-size:20px;">
                    <span class="font-bold text-turtle-600 mr-2">${item.num}.</span>
                    <span class="text-slate-700">${item.question}</span>
                    <div class="mt-2 px-3 py-2 rounded-lg bg-blue-50 text-slate-700 font-medium">${answers[i] || '<span class="text-slate-400 italic">—</span>'}</div>
                    <div class="mt-1 text-sm text-blue-600"><i class="fa-solid fa-lightbulb mr-1"></i> Sample: ${item.sample}</div>
                </div>`;
            } else {
                html += `<div class="bg-white rounded-xl p-4 border shadow-sm mb-3" style="font-size:20px;">
                    <span class="font-bold text-turtle-600 mr-2">${item.num}.</span>
                    <span class="text-slate-700">${item.question}</span>
                    <input type="text" value="${answers[i] || ''}" oninput="readingAnswers[${activeReadingPart}][${i}]=this.value" placeholder="Write your answer..." class="mt-2 px-3 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-turtle-400 font-medium" style="font-size:20px;width:100%;max-width:420px;">
                </div>`;
            }
        });
    } else if (part.items && part.items.length) {
        const minW = part.minWords || 12;
        let currentSection = '';
        part.items.forEach((item, i) => {
            const sectionLabel = item.section || item.topic || item.phase || '';
            if (sectionLabel && sectionLabel !== currentSection) {
                currentSection = sectionLabel;
                html += `<div class="bg-indigo-50 rounded-xl px-4 py-3 mb-3 border border-indigo-200" style="font-size:20px;"><i class="fa-solid fa-comments mr-2 text-indigo-500"></i><b class="text-indigo-700">${currentSection}</b></div>`;
            }
            const wc = (answers[i] || '').trim().split(/\s+/).filter(w => w).length;
            if (readingSubmitted) {
                html += `<div class="bg-white rounded-xl p-4 border shadow-sm mb-3" style="font-size:20px;">
                    <span class="font-bold text-turtle-600 mr-2">${item.num}.</span>
                    <span class="text-slate-700">${item.question}</span>
                    ${item.followUp ? '<div class="mt-1 text-slate-500" style="font-size:18px;"><i class="fa-solid fa-arrow-right mr-1"></i> Follow-up: ' + item.followUp + '</div>' : ''}
                    <div class="mt-2 px-3 py-2 rounded-lg bg-blue-50 text-slate-700 font-medium whitespace-pre-wrap">${answers[i] || '<span class="text-slate-400 italic">—</span>'}</div>
                    <div class="mt-1 text-sm text-slate-500"><i class="fa-solid fa-font mr-1"></i> ${wc} từ</div>
                </div>`;
            } else {
                html += `<div class="bg-white rounded-xl p-4 border shadow-sm mb-3" style="font-size:20px;">
                    <span class="font-bold text-turtle-600 mr-2">${item.num}.</span>
                    <span class="text-slate-700">${item.question}</span>
                    ${item.followUp ? '<div class="mt-1 text-slate-500" style="font-size:18px;"><i class="fa-solid fa-arrow-right mr-1"></i> Follow-up: ' + item.followUp + '</div>' : ''}
                    <textarea oninput="readingAnswers[${activeReadingPart}][${i}]=this.value; const wc=this.value.trim().split(/\\s+/).filter(w=>w).length; this.nextElementSibling.innerHTML='<i class=\\'fa-solid fa-font mr-1\\'></i> '+wc+'/${minW} từ'; this.nextElementSibling.className=wc>=${minW}?'mt-2 text-sm text-green-600 font-medium':'mt-2 text-sm text-orange-500 font-medium'" rows="3" placeholder="Write your answer here..." class="mt-2 w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-turtle-400 font-medium resize-y" style="font-size:20px;line-height:1.6;min-height:80px">${answers[i] || ''}</textarea>
                    <div class="mt-2 text-sm ${wc >= minW ? 'text-green-600 font-medium' : 'text-orange-500 font-medium'}"><i class="fa-solid fa-font mr-1"></i> ${wc}/${minW} từ</div>
                </div>`;
            }
        });
    } else {
        const wc = (answers[0] || '').trim().split(/\s+/).filter(w => w).length;
        const minW = part.minWords || 0;
        if (readingSubmitted) {
            html += `<div class="bg-white rounded-xl p-5 border shadow-sm mb-3" style="font-size:20px;">
                <div class="whitespace-pre-wrap text-slate-700 leading-relaxed">${answers[0] || '<span class="text-slate-400 italic">— Chưa viết —</span>'}</div>
                <div class="mt-2 text-sm text-slate-500"><i class="fa-solid fa-font mr-1"></i> ${wc} từ</div>
            </div>`;
        } else {
            html += `<div class="bg-white rounded-xl p-4 border shadow-sm mb-3">
                <textarea oninput="readingAnswers[${activeReadingPart}][0]=this.value; const wc=this.value.trim().split(/\\s+/).filter(w=>w).length; this.nextElementSibling.innerHTML='<i class=\\'fa-solid fa-font mr-1\\'></i> '+wc+'/${minW} từ'; this.nextElementSibling.className=wc>=${minW}?'mt-2 text-sm text-green-600 font-medium':'mt-2 text-sm text-orange-500 font-medium'" rows="8" placeholder="Viết bài của bạn tại đây..." class="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-turtle-400 font-medium resize-y" style="font-size:20px;line-height:1.7;min-height:200px">${answers[0] || ''}</textarea>
                <div class="mt-2 text-sm ${wc >= minW ? 'text-green-600 font-medium' : 'text-orange-500 font-medium'}"><i class="fa-solid fa-font mr-1"></i> ${wc}/${minW} từ</div>
            </div>`;
        }
    }
    if (readingSubmitted) {
        html += `<button onclick="downloadWritingDoc(readingData.parts[${activeReadingPart}], readingAnswers[${activeReadingPart}])" class="mt-4 w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-xl hover:opacity-90 transition-all shadow-md flex items-center justify-center gap-2" style="font-size:20px;">
            <i class="fa-solid fa-file-word"></i> Tải bài viết (Word)
        </button>`;
    }
    html += `</div>`;
    content.innerHTML = html;
}

function renderWorkbookListening(part) {
    const content = document.getElementById('reading-content');
    const answers = readingAnswers[activeReadingPart];
    const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const hasPassage = !!part.passage;
    const hasPerQImages = part.images && part.images.length > 0;
    const isVerticalMCQ = !part.images;
    const isNoticePartOne = !hasPassage && !part.images && !part.audio && /Part 1\b/.test(part.title);
    const isCentered = !hasPassage && !part.images && !isNoticePartOne;
    let html = `<div class="writing-container mx-auto" style="width:100%;min-width:320px;">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>`;
    if (hasPassage) {
        const passageHtml = part.passage.replace(/\n\n/g, '</p><p class="mb-3">').replace(/\n/g, '<br>');
        html += `<div class="resp-row"><div class="resp-col shrink-0" style="width:50%">
            <div class="bg-white rounded-2xl p-5 shadow-sm border sticky top-4 overflow-y-auto" style="max-height:80vh; font-size:20px; line-height:1.7">
                <p class="mb-3">${passageHtml}</p>
            </div>
        </div><div class="resp-col" style="width:50%">`;
    }
    if (part.example) {
        html += `<div class="bg-green-50 rounded-2xl p-4 border border-green-200 mb-4" style="font-size:20px;">
            <div class="flex items-center gap-2 mb-2"><span class="bg-green-500 text-white px-3 py-1 rounded-lg font-bold text-sm">Example</span></div>
            <p class="font-bold text-slate-800 mb-3">${part.example.question}</p>
            <div class="${isVerticalMCQ ? 'flex flex-col gap-2' : 'flex gap-2'}">`;
        part.example.options.forEach((opt, j) => {
            const isAnswer = j === part.example.answer;
            html += `<div class="${isVerticalMCQ ? '' : 'flex-1'} p-3 rounded-xl ${isVerticalMCQ ? 'text-left' : 'text-center'} font-medium ${isAnswer ? 'bg-green-500 text-white' : 'bg-white border border-slate-200 text-slate-400'}">
                <span class="font-bold">${letters[j]}</span>. ${opt}</div>`;
        });
        html += `</div></div>`;
    }
    part.items.forEach((item, i) => {
        const qLines = item.question.split('\n');
        const hasItemImage = !!item.image;
        const useNoticeLayout = isNoticePartOne && !hasItemImage;
        if (useNoticeLayout) {
            const qParts = item.question.split('\n');
            let mainQ = '';
            let noticeLines = qParts;
            const lastLine = qParts[qParts.length - 1].trim();
            if (qParts.length > 1 && lastLine.endsWith('?')) {
                const prevLine = qParts.length > 2 ? qParts[qParts.length - 2].trim() : '';
                if (prevLine === '' || prevLine.endsWith('.') || prevLine.endsWith('!') || prevLine.endsWith(':')) {
                    mainQ = lastLine;
                    noticeLines = qParts.slice(0, -1);
                }
            }
            const noticeText = noticeLines.join('<br>');
            let optionsHtml = '';
            item.options.forEach((opt, j) => {
                let cls = 'p-3 rounded-xl text-left font-medium cursor-pointer transition-all ';
                if (readingCanReview) {
                    if (j === item.answer) cls += 'bg-green-500 text-white';
                    else if (answers[i] === j && j !== item.answer) cls += 'bg-red-400 text-white';
                    else cls += 'bg-slate-50 border border-slate-200 text-slate-400';
                } else {
                    if (answers[i] === j) cls += 'bg-turtle-500 text-white shadow-md';
                    else cls += 'bg-slate-50 border border-slate-200 text-slate-600 hover:border-turtle-300 hover:bg-turtle-50';
                }
                optionsHtml += `<div class="${cls}" onclick="if(!readingSubmitted){if(!checkAntiSpam())return;readingAnswers[${activeReadingPart}][${i}]=${j};reRenderReading()}"><span class="font-bold">${letters[j]}</span>. ${opt}</div>`;
            });
            html += `<div class="bg-white rounded-2xl p-4 border shadow-sm mb-3" style="font-size:20px;">
                <div class="resp-row" style="gap:1rem;align-items:stretch">
                    <div class="resp-col" style="flex:1;min-width:0">
                        <div class="bg-amber-50 border border-amber-200 rounded-xl p-4 h-full flex flex-col justify-center">
                            <span class="text-turtle-600 font-bold mr-2">${item.num}.</span>
                            <p class="text-slate-700 mt-1">${noticeText}</p>
                        </div>
                    </div>
                    <div class="resp-col" style="flex:1;min-width:0">
                        ${mainQ ? `<p class="font-bold text-slate-800 mb-2">${mainQ}</p>` : ''}
                        <div class="flex flex-col gap-2">${optionsHtml}</div>
                    </div>
                </div>
            </div>`;
        } else {
            let questionHtml = '';
            if (qLines.length > 1) {
                const context = qLines.slice(0, -1).join('<br>');
                const mainQ = qLines[qLines.length - 1];
                questionHtml = `<p class="text-slate-500 italic mb-1"><span class="text-turtle-600 font-bold not-italic mr-2">${item.num}.</span>${context}</p>
                    <p class="font-bold text-slate-800 mb-3 pl-6">${mainQ}</p>`;
            } else {
                questionHtml = `<p class="font-bold text-slate-800 mb-3"><span class="text-turtle-600 mr-2">${item.num}.</span>${item.question}</p>`;
            }
            const hasPartImage = part.images && part.images[i];
            const itemFlexCls = hasItemImage || hasPartImage ? 'flex gap-2' : (isVerticalMCQ ? 'flex flex-col gap-2' : 'flex gap-2');
            html += `<div class="bg-white rounded-2xl p-4 border shadow-sm mb-3" style="font-size:20px;">
                ${questionHtml}`;
            if (hasItemImage) html += `<img src="${item.image}" alt="Question ${item.num}" class="w-full rounded-xl mb-3">`;
            if (hasPartImage) html += `<img src="${part.images[i]}" alt="Question ${item.num}" class="rounded-xl mb-3 mx-auto" style="max-width:100%;max-height:280px;object-fit:contain">`;
            html += `<div class="${itemFlexCls}">`;
            item.options.forEach((opt, j) => {
                let cls = `${isVerticalMCQ && !hasItemImage && !hasPartImage ? '' : 'flex-1'} p-3 rounded-xl ${isVerticalMCQ && !hasItemImage && !hasPartImage ? 'text-left' : 'text-center'} font-medium cursor-pointer transition-all `;
                if (readingCanReview) {
                    if (j === item.answer) cls += 'bg-green-500 text-white';
                    else if (answers[i] === j && j !== item.answer) cls += 'bg-red-400 text-white';
                    else cls += 'bg-slate-50 border border-slate-200 text-slate-400';
                } else {
                    if (answers[i] === j) cls += 'bg-turtle-500 text-white shadow-md';
                    else cls += 'bg-slate-50 border border-slate-200 text-slate-600 hover:border-turtle-300 hover:bg-turtle-50';
                }
                html += `<div class="${cls}" onclick="if(!readingSubmitted){if(!checkAntiSpam())return;readingAnswers[${activeReadingPart}][${i}]=${j};reRenderReading()}"><span class="font-bold">${letters[j]}</span>. ${opt}</div>`;
            });
            html += `</div></div>`;
        }
    });
    if (readingCanReview && part.script && part.script.length > 0) {
        html += `<div class="mt-4 bg-amber-50 border border-amber-200 rounded-2xl p-4">
            <h4 class="font-bold text-amber-700 mb-3" style="font-size:20px"><i class="fa-solid fa-scroll mr-1"></i> Audio Script</h4>
            <div class="space-y-1">`;
        part.script.forEach(line => {
            html += `<div style="font-size:20px"><span class="font-bold text-slate-800">${line.speaker}:</span> <span class="text-slate-700">${line.text}</span></div>`;
        });
        html += `</div></div>`;
    }
    if (hasPassage) html += `</div></div>`;
    html += `</div>`;
    content.innerHTML = html;
}

function clickWorkbookLetterSlot(rowIdx) {
    if (readingSubmitted) return;
    const answers = readingAnswers[activeReadingPart];
    if (answers[rowIdx]) {
        answers[rowIdx] = '';
        selectedBank = null;
        reRenderReading();
        return;
    }
    if (!selectedBank || selectedBank.type !== 'letter') return;
    answers[rowIdx] = selectedBank.value;
    selectedBank = null;
    reRenderReading();
}

function renderWorkbookDragLetters(part) {
    const content = document.getElementById('reading-content');
    const answers = readingAnswers[activeReadingPart];
    const usedLetters = answers.filter(Boolean);

    let html = `<div class="mx-auto">
        <p class="text-slate-500 italic mb-4 text-sm whitespace-pre-line"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>`;
    html += `<div class="resp-row"><div class="resp-col" style="width:60%">
            <div class="bg-white rounded-2xl shadow-sm border overflow-hidden">
                <table class="listening-table w-full">
                    <thead><tr class="bg-turtle-50">
                        <th class="p-3 text-left text-turtle-700 font-bold w-12" style="font-size:20px;">#</th>
                        <th class="p-3 text-left text-turtle-700 font-bold" style="font-size:20px;">Person</th>
                        <th class="p-3 text-center text-turtle-700 font-bold w-24" style="font-size:20px;">Answer</th>
                    </tr></thead>
                    <tbody>`;
    if (part.example) {
        html += `<tr class="bg-green-50">
            <td class="p-3 font-bold text-green-600" style="font-size:20px;">Ex</td>
            <td class="p-3 font-semibold text-green-700" style="font-size:20px;">${part.example.person}</td>
            <td class="p-3 text-center"><span class="inline-flex items-center justify-center w-10 h-10 bg-green-500 text-white font-bold rounded-xl text-lg">${part.example.answer}</span></td>
        </tr>`;
    }
    part.answers.forEach((row, i) => {
        let slotHtml;
        if (readingCanReview) {
            const isCorrect = answers[i].toUpperCase() === row.answer.toUpperCase();
            if (answers[i]) {
                slotHtml = `<span class="inline-flex items-center justify-center w-10 h-10 font-bold rounded-xl text-lg ${isCorrect ? 'bg-green-500 text-white' : 'bg-red-400 text-white'}">${answers[i]}</span>`;
                if (!isCorrect) slotHtml += `<span class="text-green-600 font-bold text-sm ml-1">${row.answer}</span>`;
            } else {
                slotHtml = `<span class="text-red-400 font-bold">—</span> <span class="text-green-600 font-bold text-sm">${row.answer}</span>`;
            }
        } else {
            const filled = answers[i] ? 'filled' : '';
            slotHtml = `<div class="drop-slot ${filled} w-12 h-12 mx-auto text-lg font-bold" onclick="clickWorkbookLetterSlot(${i})">${answers[i] || ''}</div>`;
        }
        html += `<tr>
            <td class="p-3 font-bold text-slate-500" style="font-size:20px;">${i + 1}</td>
            <td class="p-3 font-medium text-slate-700" style="font-size:20px;">${row.person}</td>
            <td class="p-3 text-center">${slotHtml}</td>
        </tr>`;
    });
    if (readingCanReview && part.script) {
        html += `<div class="mt-4 bg-amber-50 border border-amber-200 rounded-2xl p-4">
            <h4 class="font-bold text-amber-700 mb-3"><i class="fa-solid fa-headphones mr-1"></i> Audio Script</h4>
            <div class="space-y-2">`;
        part.script.forEach(line => {
            html += `<div class="bg-white rounded-xl p-3 border border-amber-100" style="font-size:20px;">
                <span class="font-bold text-turtle-600 mr-2">${line.speaker}:</span>
                <span class="text-slate-700">${line.text}</span>
            </div>`;
        });
        html += `</div></div>`;
    }
    html += `</div>
        <div class="resp-col shrink-0" style="width:40%">
        <div class="bg-white rounded-2xl p-4 shadow-sm border sticky top-4">
            <h4 class="font-bold text-slate-700 mb-3" style="font-size:20px;"><i class="fa-solid fa-list mr-1 text-purple-500"></i> Things</h4>
            <div class="space-y-2">`;
    if (part.things) {
        const exAnswer = part.example ? part.example.answer : '';
        part.things.forEach(t => {
            const isUsed = t.letter === exAnswer || usedLetters.includes(t.letter);
            const isSel = !readingSubmitted && !readingCanReview && selectedBank && selectedBank.value === t.letter && selectedBank.type === 'letter';
            const isExample = t.letter === exAnswer;
            html += `<div class="flex items-center gap-2 p-2 rounded-xl border transition-all ${isExample ? 'opacity-40 cursor-not-allowed bg-gray-50 border-gray-200' : isUsed && !isSel ? 'opacity-40 cursor-not-allowed bg-gray-50 border-gray-200' : isSel ? 'bg-purple-100 border-2 border-purple-500 cursor-pointer shadow-md' : readingSubmitted || readingCanReview ? 'bg-purple-50 border-purple-100' : 'bg-purple-50 border-purple-100 hover:bg-purple-100 hover:border-purple-300 cursor-pointer'}" ${!isExample && !readingSubmitted && !readingCanReview && !(isUsed && !isSel) ? `onclick="selectChip('${t.letter}','letter',this)"` : ''}>
                <span class="inline-flex items-center justify-center w-8 h-8 ${isSel ? 'bg-purple-600' : 'bg-purple-500'} text-white font-bold rounded-lg">${t.letter}</span>
                <span class="${isSel ? 'font-semibold text-purple-700' : 'font-medium text-slate-700'}" style="font-size:20px;">${t.name}</span>
            </div>`;
        });
    }
    html += `</div></div></div></div></div>`;
    content.innerHTML = html;
}

function renderWorkbookFillBlank(part) {
    const content = document.getElementById('reading-content');
    const answers = readingAnswers[activeReadingPart];
    let formHtml = `
        <div class="bg-white rounded-2xl shadow-sm border p-6 sm:p-8">
            <h3 class="text-2xl font-bold text-slate-800 text-center mb-6 pb-4 border-b">${part.formTitle}</h3>
            <div class="space-y-5">
                <div class="flex flex-wrap items-center gap-3 bg-green-50 p-4 rounded-xl border border-green-200" style="font-size:20px;">
                    <span class="font-bold text-green-600 w-8 shrink-0">Ex</span>
                    <span class="text-slate-700 font-medium min-w-0">${part.example.label}</span>
                    ${part.example.prefix ? `<span class="text-green-700 shrink-0">${part.example.prefix}</span>` : ''}
                    <span class="font-bold text-green-700 border-b-2 border-green-400 px-2">${part.example.answer}</span>
                </div>`;
    part.rows.forEach((row, i) => {
        let inputHtml;
        const altAnswers = row.altAnswers || [];
        const allCorrect = [row.answer, ...altAnswers].filter(Boolean);
        if (readingCanReview) {
            const isCorrect = matchAnswerList(answers[i] || '', allCorrect);
            inputHtml = `<input type="text" value="${answers[i] || ''}" readonly class="min-w-0 flex-1 px-3 py-2 border-2 rounded-xl font-bold ${isCorrect ? 'border-green-500 bg-green-50 text-green-700' : 'border-red-400 bg-red-50 text-red-700'}" style="font-size:20px;flex-basis:140px;">`;
            if (!isCorrect) {
                const rfAllAns = allCorrect.flatMap(a => a.split('/')).map(a => a.trim()).filter(Boolean);
                inputHtml += `<span class="text-green-600 font-bold text-sm ml-2 shrink-0"><i class="fa-solid fa-arrow-right mr-1"></i>${rfAllAns.join(' / ')}</span>`;
            }
        } else {
            inputHtml = `<input type="text" value="${answers[i] || ''}" ${readingSubmitted ? 'readonly' : ''} placeholder="..." ${readingSubmitted ? '' : `oninput="readingAnswers[${activeReadingPart}][${i}]=this.value"`} class="min-w-0 flex-1 px-3 py-2 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-turtle-400 font-medium" style="font-size:20px;flex-basis:140px;">`;
        }
        formHtml += `
                <div class="flex flex-wrap items-center gap-3 p-4 rounded-xl border ${readingSubmitted ? '' : 'hover:bg-slate-50'}" style="font-size:20px;">
                    <span class="font-bold text-turtle-600 w-8 shrink-0">${row.num}</span>
                    <span class="text-slate-700 font-medium min-w-0">${row.label}</span>
                    ${row.prefix ? `<span class="text-slate-500 shrink-0">${row.prefix}</span>` : ''}
                    ${inputHtml}
                </div>`;
    });
    formHtml += `</div></div>`;
    let html = `<div class="mx-auto">
        <p class="text-slate-500 italic mb-4 text-sm"><i class="fa-solid fa-info-circle mr-1"></i> ${part.instructions}</p>`;
    if (part.optionsLegend) {
        html += `<div class="resp-row" style="gap:1.5rem">
            <div class="resp-col" style="flex:1;min-width:0">`;
        html += formHtml;
        if (readingCanReview && part.script && part.script.length > 0) {
            html += `<div class="mt-4 bg-amber-50 border border-amber-200 rounded-2xl p-4">
                <h4 class="font-bold text-amber-700 mb-3" style="font-size:20px"><i class="fa-solid fa-scroll mr-1"></i> Audio Script</h4>
                <div class="space-y-1">`;
            part.script.forEach(line => {
                html += `<div style="font-size:20px"><span class="font-bold text-slate-800">${line.speaker}:</span> <span class="text-slate-700">${line.text}</span></div>`;
            });
            html += `</div></div>`;
        }
        html += `</div>
            <div class="resp-col shrink-0" style="width:220px">
                <div class="sticky top-4 bg-indigo-50 rounded-2xl p-4 border border-indigo-200">
                    <div class="flex flex-col gap-2">`;
        part.optionsLegend.forEach(opt => {
            html += `<div class="flex items-center gap-2 bg-white rounded-lg px-3 py-2 border" style="font-size:20px;">
                <span class="bg-indigo-500 text-white w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm shrink-0">${opt.letter}</span>
                <span class="text-slate-700 font-medium">${opt.text}</span>
            </div>`;
        });
        html += `</div></div></div></div>`;
    } else {
        html += formHtml;
        if (readingCanReview && part.script && part.script.length > 0) {
            html += `<div class="mt-4 bg-amber-50 border border-amber-200 rounded-2xl p-4">
                <h4 class="font-bold text-amber-700 mb-3" style="font-size:20px"><i class="fa-solid fa-scroll mr-1"></i> Audio Script</h4>
                <div class="space-y-1">`;
            part.script.forEach(line => {
                html += `<div style="font-size:20px"><span class="font-bold text-slate-800">${line.speaker}:</span> <span class="text-slate-700">${line.text}</span></div>`;
            });
            html += `</div></div>`;
        }
    }
    html += `</div>`;
    content.innerHTML = html;
}

// --- Submit & Score ---
function submitReadingTest() {
    if (readingSubmitted) { closeReading(); return; }

    const totalQ = readingData.parts.reduce((s, p) => s + p.questions, 0);
    let answeredCount = 0;
    readingData.parts.forEach((part, i) => {
        const ans = readingAnswers[i];
        if (part.type === 'definition-match') answeredCount += ans.filter(a => a.trim()).length;
        else if (part.type === 'conversation-choice') answeredCount += ans.filter(a => a >= 0).length;
        else if (part.type === 'story-fill') { answeredCount += ans.blanks.filter(a => a.trim()).length; if (ans.title >= 0) answeredCount++; }
        else if (part.type === 'grammar-cloze') answeredCount += ans.filter(a => a >= 0).length;
        else if (part.type === 'story-write') answeredCount += ans.filter(a => a.trim()).length;
        else if (part.type === 'picture-write') answeredCount += ans.filter(a => a.trim()).length;
        else if (part.type === 'fill-blank-reading') {
            ans.forEach(a => { if (Array.isArray(a)) { answeredCount += a.filter(v => v.trim()).length; } else if (a.trim()) answeredCount++; });
        }
        else if (part.type === 'sentence-transform' || part.type === 'error-correction' || part.type === 'word-box-fill' || part.type === 'reading-match-persons' || part.type === 'picture-story-write' || part.type === 'free-writing' || part.type === 'drag-match-letters' || part.type === 'listening-gap') answeredCount += ans.filter(a => typeof a === 'string' && a.trim()).length;
        else if (part.type === 'multiple-choice-abc') answeredCount += ans.filter(a => a >= 0).length;
        else if (part.type === 'fill-blank') answeredCount += ans.filter(a => typeof a === 'string' && a.trim()).length;
    });

    if (answeredCount < totalQ && !isTeacherMode) {
        const remaining = totalQ - answeredCount;
        const unansweredIdx = findFirstUnansweredReading();
        Swal.fire({
            title: 'Chưa hoàn thành!',
            html: `<p style="font-size:20px">Bạn còn <b>${remaining} câu</b> chưa trả lời.</p><p style="font-size:20px;color:#64748b;margin-top:8px">Hãy hoàn thành tất cả câu hỏi trước khi nộp bài.</p>`,
            icon: 'warning',
            confirmButtonText: 'Đến câu chưa làm',
            confirmButtonColor: '#f59e0b',
            allowOutsideClick: false
        }).then(() => {
            if (unansweredIdx !== null) {
                activeReadingPart = unansweredIdx;
                renderReadingTabs();
                renderReadingPart();
            }
        });
        return;
    }

    if (!isTeacherMode && !forceAutoSubmit) {
        const shortParts = [];
        readingData.parts.forEach((part, i) => {
            if (!part.minWords) return;
            const ans = readingAnswers[i];
            if (part.type === 'picture-story-write') {
                const text = Array.isArray(ans) ? ans.join(' ') : (ans || '');
                const wc = text.split(/\s+/).filter(w => w).length;
                if (wc < part.minWords) shortParts.push({ idx: i, title: part.title || ('Part ' + (i+1)), wc, min: part.minWords });
            } else if (part.type === 'free-writing') {
                if (Array.isArray(ans)) {
                    const items = part.sampleAnswers || part.items || [];
                    ans.forEach((a, j) => {
                        const minW = (items[j] && items[j].minWords) || part.minWords;
                        const wc = (a || '').split(/\s+/).filter(w => w).length;
                        if (wc < minW) shortParts.push({ idx: i, title: (items[j] && items[j].title) || part.title || ('Part ' + (i+1)), wc, min: minW });
                    });
                }
            }
        });
        if (shortParts.length) {
            const list = shortParts.map(p => `<b>${p.title}</b>: ${p.wc}/${p.min} từ`).join('<br>');
            Swal.fire({
                title: 'Chưa đủ số từ!',
                html: `<p style="font-size:20px">Bạn cần viết thêm:</p><p style="font-size:20px;margin-top:8px">${list}</p>`,
                icon: 'warning',
                confirmButtonText: 'Quay lại viết thêm',
                confirmButtonColor: '#f59e0b',
                allowOutsideClick: false
            }).then(() => {
                activeReadingPart = shortParts[0].idx;
                renderReadingTabs();
                renderReadingPart();
            });
            return;
        }
    }

    Swal.fire({
        title: 'Nộp bài?',
        html: `<p style="font-size:20px">Bạn đã trả lời <b>${answeredCount}/${totalQ}</b> câu hỏi.</p>`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: '<i class="fa-solid fa-paper-plane mr-2"></i> Nộp bài',
        cancelButtonText: 'Quay lại',
        confirmButtonColor: '#20a1a0'
    }).then(r => { if (r.isConfirmed) doSubmitReading(); });
}

function doSubmitReading() {
    readingSubmitted = true;
    const elapsed = Math.floor((Date.now() - readingStartTime) / 1000);
    const mins = Math.floor(elapsed / 60);
    const secs = elapsed % 60;
    const timeStr = `${mins} phút ${secs} giây`;

    let partScores = [];
    readingData.parts.forEach((part, i) => {
        const ans = readingAnswers[i];
        let correct = 0;
        if (part.type === 'definition-match') {
            part.items.forEach((item, j) => { if (matchAnswer(ans[j], item.answer)) correct++; });
        } else if (part.type === 'conversation-choice') {
            part.items.forEach((item, j) => { if (ans[j] === item.answer) correct++; });
        } else if (part.type === 'story-fill') {
            part.items.forEach((item, j) => { if (matchAnswer(ans.blanks[j], item.answer)) correct++; });
            if (part.titleQuestion && ans.title === part.titleQuestion.answer) correct++;
        } else if (part.type === 'grammar-cloze') {
            part.items.forEach((item, j) => { if (ans[j] === item.answer) correct++; });
        } else if (part.type === 'story-write') {
            let qIdx = 0;
            part.storySegments.forEach(seg => {
                if (seg.questions) seg.questions.forEach(q => {
                    const alts = [q.answer, ...(q.altAnswers || [])].flatMap(a => a.split('/')).map(a => a.trim()).filter(Boolean);
                    if (matchAnswerList(ans[qIdx], alts)) correct++;
                    qIdx++;
                });
            });
        } else if (part.type === 'picture-write') {
            part.items.forEach((item, j) => {
                if (item.type === 'free') return;
                const pts = item.points || 1;
                const allAns = [item.answer, ...(item.altAnswers || [])].filter(Boolean);
                if (matchAnswerList(ans[j], allAns)) correct += pts;
            });
        } else if (part.type === 'sentence-transform' || part.type === 'error-correction' || part.type === 'listening-gap') {
            part.items.forEach((item, j) => {
                const allAnswers = [item.answer, ...(item.altAnswers || [])].filter(Boolean);
                if (matchAnswerList(ans[j], allAnswers)) correct++;
            });
        } else if (part.type === 'fill-blank-reading') {
            part.items.forEach((item, j) => {
                const itemAnswers = item.answers || [item.answer];
                if (Array.isArray(ans[j])) {
                    ans[j].forEach((val, bi) => {
                        const cv = (itemAnswers[bi] || '');
                        const alts = cv.split('/').map(a => a.trim()).filter(Boolean);
                        if (matchAnswerList(val, alts)) correct++;
                    });
                } else {
                    const allAlts = itemAnswers.flatMap(a => a.split('/').map(x => x.trim())).filter(Boolean);
                    if (matchAnswerList(ans[j], allAlts)) correct++;
                }
            });
        } else if (part.type === 'word-box-fill') {
            part.items.forEach((item, j) => { if (matchAnswer(ans[j], item.answer)) correct++; });
        } else if (part.type === 'reading-match-persons') {
            part.items.forEach((item, j) => { if (ans[j].toUpperCase().trim() === item.answer.toUpperCase().trim()) correct++; });
        } else if (part.type === 'drag-match-letters') {
            part.answers.forEach((row, j) => { if (ans[j].toUpperCase().trim() === row.answer.toUpperCase().trim()) correct++; });
        } else if (part.type === 'picture-story-write') {
            correct = 0;
        } else if (part.type === 'free-writing') {
            correct = 0;
        } else if (part.type === 'multiple-choice-abc') {
            part.items.forEach((item, j) => { if (ans[j] === item.answer) correct++; });
        } else if (part.type === 'fill-blank') {
            part.rows.forEach((row, j) => {
                const allCorrect = [row.answer, ...(row.altAnswers || [])].filter(Boolean);
                if (matchAnswerList(ans[j] || '', allCorrect)) correct++;
            });
        }
        const nonFreeQ = part.type === 'picture-write' ? part.items.filter(it => it.type !== 'free').reduce((s, it) => s + (it.points || 1), 0) : (part.type === 'picture-story-write' || part.type === 'free-writing') ? 0 : part.type === 'fill-blank-reading' ? ((part.passage || part.storyParts) ? part.items.length : part.items.reduce((s, item) => { if (!item.sentence) return s + 1; const bc = (item.sentence.replace(/\.{4,}[A-Za-z]+\.{4,}/g, '').match(/\.{4,}/g) || []).length; return s + (bc > 1 ? bc : 1); }, 0)) : part.questions;
        partScores.push({ title: part.title, correct, total: nonFreeQ });
    });

    const totalCorrect = partScores.reduce((s, p) => s + p.correct, 0);
    const totalQuestions = partScores.reduce((s, p) => s + p.total, 0);
    const pct = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    sendWritingToSheet(readingData.title, readingData.parts, readingAnswers, timeStr);
    sendSpeakingToSheet(readingData.title, readingData.parts, readingAnswers, timeStr);

    const totalColor = pct >= 80 ? '#22c55e' : pct >= 50 ? '#eab308' : '#ef4444';
    const readingShields = getShields(currentMaterialId, 'reading', totalCorrect);

    const studentName = currentStudent ? currentStudent.name : 'Học sinh';
    const studentEng = currentStudent && currentStudent.englishName ? ` (${currentStudent.englishName})` : '';
    const studentClass = currentStudent ? currentStudent.class : '';

    if (fullTestMode && fullTestListeningScore) {
        const ls = fullTestListeningScore;
        const listeningShieldsCount = shieldThresholds[currentMaterialId] ? getShields(currentMaterialId, 'listening', ls.score) : null;
        const readingShieldsCount = shieldThresholds[currentMaterialId] ? readingShields : null;
        const grandTotal = ls.score + totalCorrect;
        const grandMax = ls.totalQuestions + totalQuestions;
        const grandPct = Math.round((grandTotal / grandMax) * 100);

        sendResultToSlides({
            skill: 'Full Test', score: grandTotal, total: grandMax,
            listeningCorrect: ls.score, listeningTotal: ls.totalQuestions,
            readingCorrect: totalCorrect, readingTotal: totalQuestions,
            durationSeconds: Math.floor((Date.now() - listeningStartTime) / 1000),
            testTitle: readingData.title.replace(/ - .*/, ''),
            lisParts: ls.partScores, readParts: partScores
        });

        const allParts = [
            ...ls.partScores.map(p => ({ title: `<i class="fa-solid fa-headphones" style="margin-right:4px;color:#0891b2"></i>${p.title}`, correct: p.score, total: p.total })),
            ...partScores.map(p => ({ title: `<i class="fa-solid fa-book-open" style="margin-right:4px;color:#7c3aed"></i>${p.title}`, correct: p.correct, total: p.total }))
        ];

        const ftHasWriting = readingData.parts.some(p => p.type === 'picture-story-write' || p.type === 'free-writing');
        const resultHtml = buildResultCard({
            testTitle: readingData.title.replace(/ - .*/, ''),
            skillLabel: 'Full Test',
            partScores: allParts,
            totalScore: grandTotal,
            totalMax: grandMax,
            pct: grandPct,
            shields: null,
            studentName, studentEng, studentClass, timeStr,
            reviewBtnId: 'btn-review-reading',
            saveBtnId: 'btn-save-reading',
            writingBtnId: ftHasWriting ? 'btn-writing-reading' : null
        }).replace('</table>', `</table>
            ${listeningShieldsCount !== null ? `<div style="display:flex;gap:8px;justify-content:center;margin:8px 0 4px">
                <div style="flex:1;text-align:center;padding:10px;background:linear-gradient(135deg,#ecfeff,#cffafe);border-radius:12px;border:1px solid #a5f3fc">
                    <div style="font-size:20px;font-weight:700;color:#0891b2;margin-bottom:4px"><i class="fa-solid fa-headphones" style="margin-right:3px"></i>Listening: ${ls.score}/${ls.totalQuestions}</div>
                    <div>${renderShieldIcons(listeningShieldsCount)}</div>
                    <div style="font-size:20px;font-weight:800;color:#b45309;margin-top:2px">${listeningShieldsCount}/5</div>
                </div>
                <div style="flex:1;text-align:center;padding:10px;background:linear-gradient(135deg,#faf5ff,#f3e8ff);border-radius:12px;border:1px solid #d8b4fe">
                    <div style="font-size:20px;font-weight:700;color:#7c3aed;margin-bottom:4px"><i class="fa-solid fa-book-open" style="margin-right:3px"></i>Reading: ${totalCorrect}/${totalQuestions}</div>
                    <div>${renderShieldIcons(readingShieldsCount)}</div>
                    <div style="font-size:20px;font-weight:800;color:#b45309;margin-top:2px">${readingShieldsCount}/5</div>
                </div>
            </div>` : ''}`);

        readingCanReview = isTeacherMode || grandPct >= 80;
        let fullTestReviewClicked = false;
        Swal.fire({
            title: 'Hoàn thành Full Test!',
            html: resultHtml,
            icon: 'success',
            showConfirmButton: false,
            showCloseButton: true,
            width: '90%',
            customClass: { popup: 'swal-result-popup' },
            didOpen: () => {
                const reviewBtn = document.getElementById('btn-review-reading');
                if (!reviewBtn.disabled) {
                    reviewBtn.addEventListener('click', () => {
                        fullTestReviewClicked = true;
                        Swal.close();
                        renderReadingTabs();
                        renderReadingPart();
                    });
                }
                document.getElementById('btn-save-reading').addEventListener('click', async () => {
                    const card = document.getElementById('result-card');
                    const btns = card.querySelector('div[style*="display:flex;gap:12px;justify-content:center;margin-top"]');
                    if (btns) btns.style.display = 'none';
                    try {
                        const canvas = await html2canvas(card, { backgroundColor: '#ffffff', scale: 2 });
                        const link = document.createElement('a');
                        const safeName = (currentStudent ? currentStudent.englishName || currentStudent.name : 'result').replace(/\s+/g, '_');
                        link.download = `KetQua_FullTest_${safeName}_${new Date().toISOString().slice(0,10)}.png`;
                        link.href = canvas.toDataURL('image/png');
                        link.style.display = 'none';
                        document.body.appendChild(link);
                        link.click();
                        setTimeout(() => document.body.removeChild(link), 1000);
                    } catch(e) { console.error(e); }
                    if (btns) btns.style.display = 'flex';
                });
                const writingBtn = document.getElementById('btn-writing-reading');
                if (writingBtn) {
                    writingBtn.addEventListener('click', () => {
                        readingData.parts.forEach((p, idx) => {
                            if (p.type === 'picture-story-write' || p.type === 'free-writing') {
                                downloadWritingDoc(p, readingAnswers[idx]);
                            }
                        });
                    });
                }
            },
            didClose: () => {
                if (!fullTestReviewClicked && !readingCanReview) doCloseReading();
            }
        });

        fullTestMode = false;
        fullTestListeningScore = null;
        fullTestReadingData = null;
    } else {
        const quizOnly = isMultipleChoiceOnlyTest(readingData);
        lastReadingPartScores = partScores.map(ps => ({ title: ps.title, correct: ps.correct, total: ps.total }));
        sendResultToSlides({
            skill: quizOnly ? 'Quiz' : (readingData.skillLabel || 'Reading'), score: totalCorrect, total: totalQuestions,
            readingCorrect: quizOnly ? null : totalCorrect,
            readingTotal: quizOnly ? null : totalQuestions,
            durationSeconds: elapsed, testTitle: readingData.title,
            grade: authenticGrading && !quizOnly && totalQuestions > 0 ? ketAuthenticGrade({ readCorrect: totalCorrect, readTotal: totalQuestions }).label : '',
            scaleScore: authenticGrading && !quizOnly && totalQuestions > 0 ? ketAuthenticGrade({ readCorrect: totalCorrect, readTotal: totalQuestions }).scale : ''
        });

        const readingShieldsCount = shieldThresholds[currentMaterialId] ? readingShields : null;
        const hasWritingParts = readingData.parts.some(p => p.type === 'picture-story-write' || p.type === 'free-writing');
        const readGrade = authenticGrading && !quizOnly && totalQuestions > 0 ? ketAuthenticGrade({ readCorrect: totalCorrect, readTotal: totalQuestions }) : null;
        const resultHtml = buildResultCard({
            ketGrade: readGrade,
            testTitle: readingData.title,
            skillLabel: readingData.skillLabel || 'Reading',
            partScores,
            totalScore: totalCorrect,
            totalMax: totalQuestions,
            pct,
            shields: readingShieldsCount,
            studentName, studentEng, studentClass, timeStr,
            reviewBtnId: 'btn-review-reading',
            saveBtnId: 'btn-save-reading',
            writingBtnId: hasWritingParts ? 'btn-writing-reading' : null
        });

        readingCanReview = isTeacherMode || (readGrade ? readGrade.review === 'full' : pct >= 80);
        let readingReviewClicked = false;
        Swal.fire({
            title: 'Nộp bài thành công!',
            html: resultHtml,
            icon: 'success',
            showConfirmButton: false,
            showCloseButton: true,
            width: '90%',
            customClass: { popup: 'swal-result-popup' },
            didOpen: () => {
                const reviewBtn = document.getElementById('btn-review-reading');
                if (!reviewBtn.disabled) {
                    reviewBtn.addEventListener('click', () => {
                        readingReviewClicked = true;
                        Swal.close();
                        renderReadingTabs();
                        renderReadingPart();
                    });
                }
                document.getElementById('btn-save-reading').addEventListener('click', async () => {
                    const card = document.getElementById('result-card');
                    const btns = card.querySelector('div[style*="display:flex;gap:12px;justify-content:center;margin-top"]');
                    if (btns) btns.style.display = 'none';
                    try {
                        const canvas = await html2canvas(card, { backgroundColor: '#ffffff', scale: 2 });
                        const link = document.createElement('a');
                        const safeName = (currentStudent ? currentStudent.englishName || currentStudent.name : 'result').replace(/\s+/g, '_');
                        link.download = `KetQua_Reading_${safeName}_${new Date().toISOString().slice(0,10)}.png`;
                        link.href = canvas.toDataURL('image/png');
                        link.style.display = 'none';
                        document.body.appendChild(link);
                        link.click();
                        setTimeout(() => document.body.removeChild(link), 1000);
                    } catch(e) { console.error(e); }
                    if (btns) btns.style.display = 'flex';
                });
                const writingBtn = document.getElementById('btn-writing-reading');
                if (writingBtn) {
                    writingBtn.addEventListener('click', () => {
                        readingData.parts.forEach((p, idx) => {
                            if (p.type === 'picture-story-write' || p.type === 'free-writing') {
                                downloadWritingDoc(p, readingAnswers[idx]);
                            }
                        });
                    });
                }
            },
            didClose: () => {
                if (!readingReviewClicked && !readingCanReview) doCloseReading();
            }
        });
    }

    const btn = document.getElementById('btn-submit-reading');
    btn.innerHTML = '<i class="fa-solid fa-door-open mr-2"></i> Quay lại';
    btn.className = btn.className.replace('bg-turtle-500', 'bg-slate-600').replace('hover:bg-turtle-600', 'hover:bg-slate-700');
}

function closeReading() {
    if (!readingSubmitted) {
        Swal.fire({
            title: 'Thoát bài làm?',
            text: 'Bài làm của bạn sẽ không được lưu.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Thoát',
            cancelButtonText: 'Ở lại',
            confirmButtonColor: '#ef4444'
        }).then(r => {
            if (r.isConfirmed) doCloseReading();
        });
    } else {
        doCloseReading();
    }
}

function doCloseReading() {
    exitFullscreen();
    const rdAudio = document.getElementById('reading-audio-player');
    if (rdAudio) { rdAudio.pause(); rdAudio.removeAttribute('src'); rdAudio.load(); }
    const rdAudioBox = document.getElementById('reading-audio-box');
    if (rdAudioBox) rdAudioBox.style.display = 'none';
    document.getElementById('view-reading').classList.remove('active');
    document.getElementById('view-detail').classList.add('active');
    if (isLoggedIn) document.getElementById('main-nav').classList.remove('hidden');
    const btn = document.getElementById('btn-submit-reading');
    btn.innerHTML = '<i class="fa-solid fa-paper-plane mr-2"></i> Nộp bài';
    btn.className = btn.className.replace('bg-slate-600', 'bg-turtle-500').replace('hover:bg-slate-700', 'hover:bg-turtle-600');
    tabSwitchCount = 0; resetCheatCounts();
}

// ============================================================
// FULL TEST MODE
// ============================================================
let ftListeningData = null;
let ftReadingData = null;
let ftActiveSkill = 'listening'; // 'listening' or 'reading'
let ftActivePartIdx = 0;
let ftSubmitted = false;
let ftCanReview = false;
let ftStartTime = null;

// Exam mode (Phòng thi ảo)
let isExamMode = false;
let examTimerId = null;
let examTimeLeft = 0; // seconds remaining
let examAudioPlayed = {}; // { partIdx: true } — tracks which parts' audio have been played
const EXAM_TIMES = {
    'a2-key': { reading: 60 * 60, listening: 35 * 60 },
    'a1-movers': { listening: 30 * 60, reading: 40 * 60 },
    'a2-flyers': { listening: 30 * 60, reading: 40 * 60 }
};
const EXAM_BREAK_SECONDS = 3 * 60;
const EXAM_MIN_MINUTES = 10;

async function askExamMode() {
    const matColor = getMaterialColor();
    const { value, isDismissed } = await Swal.fire({
        html: `<div style="text-align:center;padding:10px 0">
            <div style="font-size:24px;font-weight:800;color:#1e293b;margin-bottom:6px">Chọn chế độ làm bài</div>
            <div style="font-size:20px;color:#64748b;margin-bottom:20px">Chọn cách bạn muốn làm bài</div>
            <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap">
                <label style="flex:1;min-width:200px;max-width:280px;cursor:pointer;">
                    <input type="radio" name="exam-mode" value="practice" checked style="display:none">
                    <div class="exam-mode-card" id="mode-card-practice" style="border:3px solid ${matColor};border-radius:20px;padding:20px;text-align:center;background:linear-gradient(135deg,${matColor}08,${matColor}15);transition:all 0.2s">
                        <div style="width:60px;height:60px;border-radius:50%;background:linear-gradient(135deg,#22c55e,#16a34a);display:flex;align-items:center;justify-content:center;margin:0 auto 12px">
                            <i class="fa-solid fa-pencil" style="font-size:24px;color:white"></i>
                        </div>
                        <div style="font-size:22px;font-weight:800;color:#1e293b;margin-bottom:4px">Luyện tập</div>
                        <div style="font-size:20px;color:#64748b">Không giới hạn thời gian, nghe lại thoải mái</div>
                    </div>
                </label>
                <label style="flex:1;min-width:200px;max-width:280px;cursor:pointer;">
                    <input type="radio" name="exam-mode" value="exam" style="display:none">
                    <div class="exam-mode-card" id="mode-card-exam" style="border:3px solid #e2e8f0;border-radius:20px;padding:20px;text-align:center;transition:all 0.2s">
                        <div style="width:60px;height:60px;border-radius:50%;background:linear-gradient(135deg,#ef4444,#dc2626);display:flex;align-items:center;justify-content:center;margin:0 auto 12px">
                            <i class="fa-solid fa-graduation-cap" style="font-size:24px;color:white"></i>
                        </div>
                        <div style="font-size:22px;font-weight:800;color:#1e293b;margin-bottom:4px">Phòng thi ảo</div>
                        <div style="font-size:20px;color:#64748b">Có giới hạn thời gian, nghe 1 lần, giống thi thật</div>
                    </div>
                </label>
            </div>
        </div>`,
        confirmButtonText: '<i class="fa-solid fa-arrow-right" style="margin-right:6px"></i> Tiếp tục',
        cancelButtonText: '<i class="fa-solid fa-arrow-left" style="margin-right:4px"></i> Quay lại',
        showCancelButton: true,
        confirmButtonColor: matColor,
        width: 620,
        didOpen: () => {
            const radios = document.querySelectorAll('input[name="exam-mode"]');
            const cardP = document.getElementById('mode-card-practice');
            const cardE = document.getElementById('mode-card-exam');
            const mc = getMaterialColor();
            function updateCards() {
                const val = document.querySelector('input[name="exam-mode"]:checked').value;
                if (val === 'practice') {
                    cardP.style.borderColor = mc; cardP.style.background = `linear-gradient(135deg,${mc}08,${mc}15)`;
                    cardE.style.borderColor = '#e2e8f0'; cardE.style.background = 'white';
                } else {
                    cardE.style.borderColor = mc; cardE.style.background = `linear-gradient(135deg,${mc}08,${mc}15)`;
                    cardP.style.borderColor = '#e2e8f0'; cardP.style.background = 'white';
                }
            }
            radios.forEach(r => r.addEventListener('change', updateCards));
            [cardP, cardE].forEach(c => c.addEventListener('click', () => {
                const radio = c.closest('label').querySelector('input');
                radio.checked = true;
                radio.dispatchEvent(new Event('change'));
            }));
        },
        preConfirm: () => document.querySelector('input[name="exam-mode"]:checked').value
    });
    if (isDismissed) return null;
    return value;
}

function formatExamTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function startExamTimer(seconds, onExpire) {
    stopExamTimer();
    examTimeLeft = seconds;
    const display = document.getElementById('exam-timer-display');
    const text = document.getElementById('exam-timer-text');
    if (display) display.style.display = 'flex';
    if (text) text.textContent = formatExamTime(examTimeLeft);
    examTimerId = setInterval(() => {
        examTimeLeft--;
        if (text) text.textContent = formatExamTime(examTimeLeft);
        if (display) {
            if (examTimeLeft <= 300) {
                display.style.background = 'linear-gradient(135deg,#fee2e2,#fecaca)';
                display.style.color = '#dc2626';
                display.style.borderColor = '#fca5a5';
                if (examTimeLeft <= 60) display.style.animation = 'pulse 1s infinite';
            } else {
                display.style.background = 'linear-gradient(135deg,#dbeafe,#bfdbfe)';
                display.style.color = '#2563eb';
                display.style.borderColor = '#93c5fd';
                display.style.animation = 'none';
            }
        }
        if (examTimeLeft <= 0) {
            stopExamTimer();
            if (onExpire) onExpire();
        }
    }, 1000);
}

function stopExamTimer() {
    if (examTimerId) { clearInterval(examTimerId); examTimerId = null; }
}

function hideExamTimer() {
    stopExamTimer();
    const display = document.getElementById('exam-timer-display');
    if (display) { display.style.display = 'none'; display.style.animation = 'none'; }
}

async function showExamBreak(onContinue) {
    stopExamTimer();
    let breakTimeLeft = EXAM_BREAK_SECONDS;
    const { isConfirmed } = await Swal.fire({
        html: `<div style="text-align:center;padding:20px 0">
            <div style="width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#2563eb);display:flex;align-items:center;justify-content:center;margin:0 auto 16px">
                <i class="fa-solid fa-mug-hot" style="font-size:36px;color:white"></i>
            </div>
            <div style="font-size:24px;font-weight:800;color:#1e293b;margin-bottom:6px">Hoàn thành phần Listening!</div>
            <div style="font-size:20px;color:#64748b;margin-bottom:16px">Nghỉ giải lao trước khi làm phần Reading & Writing</div>
            <div style="font-size:48px;font-weight:800;color:#2563eb;margin-bottom:8px" id="break-timer-text">${formatExamTime(breakTimeLeft)}</div>
            <div style="font-size:20px;color:#94a3b8">Thời gian nghỉ còn lại</div>
        </div>`,
        confirmButtonText: '<i class="fa-solid fa-forward" style="margin-right:6px"></i> Bỏ qua — Làm tiếp ngay',
        confirmButtonColor: '#2563eb',
        showConfirmButton: true,
        allowOutsideClick: false,
        allowEscapeKey: false,
        width: 480,
        didOpen: () => {
            const breakText = document.getElementById('break-timer-text');
            const breakTimer = setInterval(() => {
                breakTimeLeft--;
                if (breakText) breakText.textContent = formatExamTime(breakTimeLeft);
                if (breakTimeLeft <= 0) {
                    clearInterval(breakTimer);
                    Swal.close();
                }
            }, 1000);
            Swal.getPopup()._breakTimer = breakTimer;
        },
        willClose: () => {
            const popup = Swal.getPopup();
            if (popup && popup._breakTimer) clearInterval(popup._breakTimer);
        }
    });
    if (onContinue) onContinue();
}

function setupAudioOneTime(audioEl, partIdx, tracker) {
    if (!audioEl) return;
    const wrapper = audioEl.parentElement;
    const existingBtn = wrapper.querySelector('.exam-play-btn');
    const existingMsg = wrapper.querySelector('.audio-played-msg');
    const isCurrentlyPlaying = !audioEl.paused && !audioEl.ended;

    if (isCurrentlyPlaying && existingBtn) return;

    audioEl.removeAttribute('controls');
    audioEl.style.display = 'none';
    if (existingBtn) existingBtn.remove();
    if (existingMsg) existingMsg.remove();

    if (tracker[partIdx] && !isCurrentlyPlaying) {
        const msg = document.createElement('div');
        msg.className = 'audio-played-msg';
        msg.style.cssText = 'display:flex;align-items:center;gap:10px;padding:8px 16px;background:#f1f5f9;border-radius:12px;color:#94a3b8;font-size:20px;font-weight:600';
        msg.innerHTML = '<i class="fa-solid fa-volume-xmark"></i> Đã nghe — không thể nghe lại';
        wrapper.appendChild(msg);
        return;
    }

    if (tracker[partIdx] && isCurrentlyPlaying) {
        const playBtn = document.createElement('button');
        playBtn.className = 'exam-play-btn';
        playBtn.disabled = true;
        playBtn.style.cssText = 'display:flex;align-items:center;gap:10px;padding:12px 24px;background:linear-gradient(135deg,#3b82f6,#2563eb);color:white;border:none;border-radius:14px;font-weight:700;font-size:20px;cursor:default;box-shadow:0 4px 12px rgba(59,130,246,0.3)';
        playBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i> Đang phát...';
        audioEl.addEventListener('ended', () => {
            playBtn.style.background = '#94a3b8';
            playBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i> Đã nghe — không thể nghe lại';
            playBtn.style.boxShadow = 'none';
        }, { once: true });
        wrapper.appendChild(playBtn);
        return;
    }

    const playBtn = document.createElement('button');
    playBtn.className = 'exam-play-btn';
    playBtn.style.cssText = 'display:flex;align-items:center;gap:10px;padding:12px 24px;background:linear-gradient(135deg,#22c55e,#16a34a);color:white;border:none;border-radius:14px;font-weight:700;font-size:20px;cursor:pointer;box-shadow:0 4px 12px rgba(34,197,94,0.3);transition:all 0.2s';
    playBtn.innerHTML = '<i class="fa-solid fa-play"></i> Bấm để nghe (1 lần duy nhất)';

    playBtn.addEventListener('click', () => {
        if (tracker[partIdx]) return;
        tracker[partIdx] = true;
        playBtn.disabled = true;
        playBtn.style.background = 'linear-gradient(135deg,#3b82f6,#2563eb)';
        playBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i> Đang phát...';
        playBtn.style.cursor = 'default';
        audioEl.play();
        audioEl.addEventListener('ended', () => {
            playBtn.style.background = '#94a3b8';
            playBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i> Đã nghe — không thể nghe lại';
            playBtn.style.boxShadow = 'none';
        }, { once: true });
    });

    wrapper.appendChild(playBtn);
}

function setupExamAudioRestriction(audioEl, partIdx) {
    if (!isExamMode || !audioEl) return;
    setupAudioOneTime(audioEl, partIdx, examAudioPlayed);
}

function openFullTest(lisData, readData, title) {
    toggleAntiCopy(true);
    authenticGrading = !!window.ketAuthenticPending && currentMaterialId === 'a2-key';
    ftListeningData = lisData;
    ftReadingData = readData;
    ftActiveSkill = 'listening';
    ftActivePartIdx = 0;
    ftSubmitted = false;
    ftCanReview = false;
    listeningAudioPlayed = {};
    lastAnswerTime = 0; spamWaitUntil = 0; spamPenaltySec = 15;
    ftStartTime = Date.now();
    selectedBank = null;

    listeningData = lisData;
    listeningAnswers = {};
    listeningSubmitted = false;
    listeningCanReview = false;
    activePart = 0;
    lisData.parts.forEach((part, i) => {
        if (part.type === 'drag-match') listeningAnswers[i] = part.answers.map(() => ({ name: '', action: '' }));
        else if (part.type === 'fill-blank') listeningAnswers[i] = part.rows.map(() => '');
        else if (part.type === 'drag-match-letters') listeningAnswers[i] = part.answers.map(() => '');
        else if (part.type === 'multiple-choice-abc') listeningAnswers[i] = part.items.map(() => -1);
        else if (part.type === 'color-write') listeningAnswers[i] = part.items.map(() => ({ item: '', answer: '' }));
    });

    readingData = readData;
    readingAnswers = {};
    readingSubmitted = false;
    readingCanReview = false;
    activeReadingPart = 0;
    readData.parts.forEach((part, i) => {
        if (part.type === 'definition-match') readingAnswers[i] = part.items.map(() => '');
        else if (part.type === 'conversation-choice') readingAnswers[i] = part.items.map(() => -1);
        else if (part.type === 'story-fill') readingAnswers[i] = { blanks: part.items.map(() => ''), title: -1 };
        else if (part.type === 'grammar-cloze') readingAnswers[i] = part.items.map(() => -1);
        else if (part.type === 'story-write') {
            const total = part.storySegments.reduce((s, seg) => s + (seg.questions ? seg.questions.length : 0), 0);
            readingAnswers[i] = Array(total).fill('');
        } else if (part.type === 'picture-write') readingAnswers[i] = part.items.map(() => '');
        else if (part.type === 'sentence-transform' || part.type === 'error-correction' || part.type === 'listening-gap') readingAnswers[i] = part.items.map(() => '');
        else if (part.type === 'fill-blank-reading') {
            if (part.passage || part.storyParts) readingAnswers[i] = part.items.map(() => '');
            else readingAnswers[i] = part.items.map(item => { if (!item.sentence) return ''; const bc = (item.sentence.replace(/\.{4,}[A-Za-z]+\.{4,}/g, '').match(/\.{4,}/g) || []).length; return bc > 1 ? Array(bc).fill('') : ''; });
        } else if (part.type === 'word-box-fill') readingAnswers[i] = part.items.map(() => '');
        else if (part.type === 'reading-match-persons') readingAnswers[i] = part.items.map(() => '');
        else if (part.type === 'drag-match-letters') readingAnswers[i] = part.answers.map(() => '');
        else if (part.type === 'picture-story-write') readingAnswers[i] = [''];
        else if (part.type === 'free-writing') readingAnswers[i] = part.sampleAnswers ? part.sampleAnswers.map(() => '') : (part.items ? part.items.map(() => '') : ['']);
        else if (part.type === 'multiple-choice-abc') readingAnswers[i] = part.items.map(() => -1);
        else if (part.type === 'fill-blank') readingAnswers[i] = part.rows.map(() => '');
    });

    document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
    document.getElementById('view-fulltest').classList.add('active');
    document.getElementById('main-nav').classList.add('hidden');
    document.getElementById('fulltest-title').textContent = title;

    const infoEl = document.getElementById('fulltest-student-info');
    if (currentStudent) {
        const eng = currentStudent.englishName ? ` (${currentStudent.englishName})` : '';
        infoEl.innerHTML = `<i class="fa-solid fa-user-check text-turtle-500"></i>
            <span class="font-semibold text-slate-700">${currentStudent.name}${eng}</span>
            <span class="text-slate-400">|</span>
            <span class="text-slate-500">${currentStudent.class}</span>`;
    } else {
        infoEl.innerHTML = '';
    }

    examAudioPlayed = {};
    if (isExamMode) {
        const examTimes = EXAM_TIMES[currentMaterialId] || { listening: 35 * 60, reading: 60 * 60 };
        startExamTimer(examTimes.listening, () => {
            if (ftActiveSkill === 'listening' && !ftSubmitted) {
                Swal.fire({
                    title: 'Hết giờ Listening!',
                    text: 'Thời gian phần Listening đã hết. Chuyển sang phần Reading & Writing.',
                    icon: 'warning',
                    confirmButtonText: 'Tiếp tục',
                    allowOutsideClick: false,
                    allowEscapeKey: false
                }).then(() => {
                    examTransitionToReading();
                });
            }
        });
    } else {
        hideExamTimer();
    }

    renderFullTestSkillTabs();
    renderFullTestPartTabs();
    renderFullTestPart();
    enterFullscreen();
}

async function examTransitionToReading() {
    if (isExamMode) {
        await showExamBreak(() => {});
    }
    ftActiveSkill = 'reading';
    ftActivePartIdx = 0;
    activeReadingPart = 0;
    selectedBank = null;
    renderFullTestSkillTabs();
    renderFullTestPartTabs();
    renderFullTestPart();
    if (isExamMode) {
        const examTimes = EXAM_TIMES[currentMaterialId] || { listening: 35 * 60, reading: 60 * 60 };
        startExamTimer(examTimes.reading, () => {
            if (!ftSubmitted) {
                forceAutoSubmit = true;
                doSubmitFullTest();
                forceAutoSubmit = false;
            }
        });
    }
}

function renderFullTestSkillTabs() {
    const container = document.getElementById('fulltest-skill-tabs');
    const lisActive = ftActiveSkill === 'listening';
    const readActive = ftActiveSkill === 'reading';
    if (isExamMode) {
        const lisDone = ftActiveSkill === 'reading';
        container.innerHTML = `
            <button class="px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all ${lisActive ? 'bg-cyan-500 text-white shadow-md' : lisDone ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-600'}" style="font-size:20px;cursor:default;" ${lisDone ? '' : ''}>
                <i class="fa-solid fa-headphones"></i> Listening ${lisDone ? '<i class="fa-solid fa-check ml-1"></i>' : ''}
            </button>
            <button class="px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all ${readActive ? 'bg-purple-500 text-white shadow-md' : 'bg-slate-100 text-slate-400'}" style="font-size:20px;cursor:default;">
                <i class="fa-solid fa-book-open"></i> Reading<span class="ft-rw-long">&nbsp;&amp; Writing</span> ${!readActive ? '<i class="fa-solid fa-lock ml-1" style="font-size:14px"></i>' : ''}
            </button>`;
    } else {
        container.innerHTML = `
            <button onclick="switchFullTestSkill('listening')" class="px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all ${lisActive ? 'bg-cyan-500 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}" style="font-size:20px">
                <i class="fa-solid fa-headphones"></i> Listening
            </button>
            <button onclick="switchFullTestSkill('reading')" class="px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all ${readActive ? 'bg-purple-500 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}" style="font-size:20px">
                <i class="fa-solid fa-book-open"></i> Reading<span class="ft-rw-long">&nbsp;&amp; Writing</span>
            </button>`;
    }
}

function switchFullTestSkill(skill) {
    ftActiveSkill = skill;
    ftActivePartIdx = 0;
    selectedBank = null;
    if (skill === 'listening') { activePart = 0; }
    else { activeReadingPart = 0; }
    renderFullTestSkillTabs();
    renderFullTestPartTabs();
    renderFullTestPart();
}

function confirmExamPartSwitch(callback) {
    if (!isExamMode || ftActiveSkill !== 'listening') { callback(); return; }
    const ftAudioPlayer = document.getElementById('fulltest-audio-player');
    if (ftAudioPlayer && !ftAudioPlayer.paused && !ftAudioPlayer.ended) {
        Swal.fire({
            title: 'Chuyển sang phần khác?',
            html: '<p style="font-size:20px">File nghe đang phát. Nếu chuyển sang phần khác, bạn sẽ <b>không được nghe lại</b> phần này.</p>',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Chuyển phần',
            cancelButtonText: 'Ở lại',
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#64748b'
        }).then(result => {
            if (result.isConfirmed) {
                ftAudioPlayer.pause();
                examAudioPlayed[ftActivePartIdx] = true;
                callback();
            }
        });
    } else {
        callback();
    }
}

function renderFullTestPartTabs() {
    const container = document.getElementById('fulltest-part-tabs');
    container.innerHTML = '';
    const parts = ftActiveSkill === 'listening' ? ftListeningData.parts : ftReadingData.parts;
    parts.forEach((part, i) => {
        const isActive = ftActivePartIdx === i;
        const btn = document.createElement('button');
        btn.className = `part-tab px-4 py-2 rounded-xl font-bold ${isActive ? 'active shadow-md' : 'bg-white text-slate-600 hover:bg-slate-100'}`;
        btn.textContent = part.title;
        btn.onclick = () => {
            if (i === ftActivePartIdx) return;
            confirmExamPartSwitch(() => {
                ftActivePartIdx = i; selectedBank = null; syncPartIdx(); renderFullTestPartTabs(); renderFullTestPart();
            });
        };
        container.appendChild(btn);
    });
    updateFullTestNav();
}

function syncPartIdx() {
    if (ftActiveSkill === 'listening') activePart = ftActivePartIdx;
    else activeReadingPart = ftActivePartIdx;
}

function updateFullTestNav() {
    const parts = ftActiveSkill === 'listening' ? ftListeningData.parts : ftReadingData.parts;
    const backBtn = document.getElementById('btn-back-fulltest');
    const nextBtn = document.getElementById('btn-next-fulltest');
    if (backBtn) backBtn.style.visibility = (ftActiveSkill === 'listening' && ftActivePartIdx === 0) ? 'hidden' : 'visible';
    if (nextBtn) nextBtn.style.visibility = (ftActiveSkill === 'reading' && ftActivePartIdx >= parts.length - 1) ? 'hidden' : 'visible';
}

function navFullTestPart(dir) {
    const parts = ftActiveSkill === 'listening' ? ftListeningData.parts : ftReadingData.parts;
    const newIdx = ftActivePartIdx + dir;
    if (newIdx >= 0 && newIdx < parts.length) {
        confirmExamPartSwitch(() => {
            ftActivePartIdx = newIdx;
            selectedBank = null;
            syncPartIdx();
            renderFullTestPartTabs();
            renderFullTestPart();
        });
    } else if (dir === 1 && ftActiveSkill === 'listening') {
        if (isExamMode) {
            confirmExamPartSwitch(() => examTransitionToReading());
        } else {
            switchFullTestSkill('reading');
        }
    } else if (dir === -1 && ftActiveSkill === 'reading') {
        if (isExamMode) return;
        ftActiveSkill = 'listening';
        ftActivePartIdx = ftListeningData.parts.length - 1;
        activePart = ftActivePartIdx;
        selectedBank = null;
        renderFullTestSkillTabs();
        renderFullTestPartTabs();
        renderFullTestPart();
    }
}

function renderFullTestPart() {
    const audioBox = document.getElementById('fulltest-audio-box');
    const ftAudioPlayer = document.getElementById('fulltest-audio-player');
    if (ftActiveSkill === 'listening') {
        const part = ftListeningData.parts[ftActivePartIdx];
        audioBox.style.display = part.audio ? 'flex' : 'none';
        const ftAudioIsPlaying = ftAudioPlayer && !ftAudioPlayer.paused && !ftAudioPlayer.ended;
        if (part.audio && !isExamMode && !ftAudioIsPlaying && ftAudioPlayer.getAttribute('src') !== part.audio) { ftAudioPlayer.src = part.audio; ftAudioPlayer.load(); }

        const origContent = document.getElementById('listening-content');
        const ftContent = document.getElementById('fulltest-content');
        const origAudio = document.getElementById('listening-audio-player');
        origContent.id = '_tmp_lis';
        ftContent.id = 'listening-content';
        origAudio.id = '_tmp_lis_audio';
        ftAudioPlayer.id = 'listening-audio-player';

        activePart = ftActivePartIdx;
        renderListeningPart();

        ftAudioPlayer.id = 'fulltest-audio-player';
        origAudio.id = 'listening-audio-player';
        ftContent.id = 'fulltest-content';
        origContent.id = 'listening-content';

        if (part.audio && !isTeacherMode && (ftAudioPlayer.paused || ftAudioPlayer.ended)) {
            const tracker = isExamMode ? examAudioPlayed : listeningAudioPlayed;
            setupAudioOneTime(ftAudioPlayer, ftActivePartIdx, tracker);
        }
    } else {
        audioBox.style.display = 'none';
        const origContent = document.getElementById('reading-content');
        const ftContent = document.getElementById('fulltest-content');
        origContent.id = '_tmp_read';
        ftContent.id = 'reading-content';

        activeReadingPart = ftActivePartIdx;
        renderReadingPart();

        ftContent.id = 'fulltest-content';
        origContent.id = 'reading-content';
    }
}

function submitFullTest() {
    if (ftSubmitted) { closeFullTest(); return; }

    if (isExamMode && !isTeacherMode && ftStartTime) {
        const elapsedMin = (Date.now() - ftStartTime) / 60000;
        if (elapsedMin < EXAM_MIN_MINUTES) {
            const remaining = Math.ceil(EXAM_MIN_MINUTES - elapsedMin);
            Swal.fire({
                title: 'Chưa thể nộp bài!',
                html: `<p style="font-size:20px">Trong phòng thi ảo, bạn không được nộp bài trước <b>${EXAM_MIN_MINUTES} phút</b>.</p><p style="font-size:20px;color:#64748b;margin-top:8px">Vui lòng chờ thêm <b>${remaining} phút</b> nữa.</p>`,
                icon: 'warning',
                confirmButtonText: 'Đã hiểu',
                confirmButtonColor: '#f59e0b'
            });
            return;
        }
    }

    let totalAnswered = 0;
    let totalQ = 0;

    ftListeningData.parts.forEach((part, i) => {
        totalQ += part.questions;
        const ans = listeningAnswers[i];
        if (part.type === 'drag-match') totalAnswered += ans.filter(a => a.name && a.action).length;
        else if (part.type === 'fill-blank') totalAnswered += ans.filter(a => a.trim()).length;
        else if (part.type === 'drag-match-letters') totalAnswered += ans.filter(a => a).length;
        else if (part.type === 'multiple-choice-abc') totalAnswered += ans.filter(a => a >= 0).length;
        else if (part.type === 'color-write') totalAnswered += ans.filter(a => a.item && a.answer).length;
    });

    ftReadingData.parts.forEach((part, i) => {
        totalQ += part.questions;
        const ans = readingAnswers[i];
        if (part.type === 'definition-match') totalAnswered += ans.filter(a => a.trim()).length;
        else if (part.type === 'conversation-choice') totalAnswered += ans.filter(a => a >= 0).length;
        else if (part.type === 'story-fill') { totalAnswered += ans.blanks.filter(a => a.trim()).length; if (ans.title >= 0) totalAnswered++; }
        else if (part.type === 'grammar-cloze') totalAnswered += ans.filter(a => a >= 0).length;
        else if (part.type === 'story-write') totalAnswered += ans.filter(a => a.trim()).length;
        else if (part.type === 'picture-write') totalAnswered += ans.filter(a => a.trim()).length;
        else if (part.type === 'fill-blank-reading') { ans.forEach(a => { if (Array.isArray(a)) totalAnswered += a.filter(v => v.trim()).length; else if (a.trim()) totalAnswered++; }); }
        else if (part.type === 'sentence-transform' || part.type === 'error-correction' || part.type === 'word-box-fill' || part.type === 'reading-match-persons' || part.type === 'picture-story-write' || part.type === 'free-writing' || part.type === 'drag-match-letters' || part.type === 'listening-gap') totalAnswered += ans.filter(a => typeof a === 'string' && a.trim()).length;
        else if (part.type === 'multiple-choice-abc') totalAnswered += ans.filter(a => a >= 0).length;
        else if (part.type === 'fill-blank') totalAnswered += ans.filter(a => typeof a === 'string' && a.trim()).length;
    });

    if (totalAnswered < totalQ && !isTeacherMode) {
        const remaining = totalQ - totalAnswered;
        const unansweredLis = findFirstUnansweredListening(ftListeningData);
        const unansweredRead = unansweredLis === null ? findFirstUnansweredReading(ftReadingData) : null;
        Swal.fire({
            title: 'Chưa hoàn thành!',
            html: `<p style="font-size:20px">Bạn còn <b>${remaining} câu</b> chưa trả lời.</p><p style="font-size:20px;color:#64748b;margin-top:8px">Hãy hoàn thành tất cả câu hỏi trước khi nộp bài.</p>`,
            icon: 'warning',
            confirmButtonText: 'Đến câu chưa làm',
            confirmButtonColor: '#f59e0b',
            allowOutsideClick: false
        }).then(() => {
            if (unansweredLis !== null) {
                ftActiveSkill = 'listening';
                ftActivePartIdx = unansweredLis;
                syncPartIdx();
                renderFullTestSkillTabs();
                renderFullTestPartTabs();
                renderFullTestPart();
            } else if (unansweredRead !== null) {
                ftActiveSkill = 'reading';
                ftActivePartIdx = unansweredRead;
                syncPartIdx();
                renderFullTestSkillTabs();
                renderFullTestPartTabs();
                renderFullTestPart();
            }
        });
        return;
    }

    if (!isTeacherMode && !forceAutoSubmit && ftReadingData) {
        const shortParts = [];
        ftReadingData.parts.forEach((part, i) => {
            if (!part.minWords) return;
            const ans = readingAnswers[i];
            if (part.type === 'picture-story-write') {
                const text = Array.isArray(ans) ? ans.join(' ') : (ans || '');
                const wc = text.split(/\s+/).filter(w => w).length;
                if (wc < part.minWords) shortParts.push({ idx: i, title: part.title || ('Part ' + (i+1)), wc, min: part.minWords });
            } else if (part.type === 'free-writing') {
                if (Array.isArray(ans)) {
                    const items = part.sampleAnswers || part.items || [];
                    ans.forEach((a, j) => {
                        const minW = (items[j] && items[j].minWords) || part.minWords;
                        const wc = (a || '').split(/\s+/).filter(w => w).length;
                        if (wc < minW) shortParts.push({ idx: i, title: (items[j] && items[j].title) || part.title || ('Part ' + (i+1)), wc, min: minW });
                    });
                }
            }
        });
        if (shortParts.length) {
            const list = shortParts.map(p => `<b>${p.title}</b>: ${p.wc}/${p.min} từ`).join('<br>');
            Swal.fire({
                title: 'Chưa đủ số từ!',
                html: `<p style="font-size:20px">Bạn cần viết thêm:</p><p style="font-size:20px;margin-top:8px">${list}</p>`,
                icon: 'warning',
                confirmButtonText: 'Quay lại viết thêm',
                confirmButtonColor: '#f59e0b',
                allowOutsideClick: false
            }).then(() => {
                ftActiveSkill = 'reading';
                ftActivePartIdx = shortParts[0].idx;
                syncPartIdx();
                renderFullTestSkillTabs();
                renderFullTestPartTabs();
                renderFullTestPart();
            });
            return;
        }
    }

    Swal.fire({
        title: 'Nộp bài Full Test?',
        html: `<p style="font-size:20px">Bạn đã trả lời <b>${totalAnswered}/${totalQ}</b> câu hỏi.</p>`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: '<i class="fa-solid fa-paper-plane mr-2"></i> Nộp bài',
        cancelButtonText: 'Quay lại',
        confirmButtonColor: '#20a1a0'
    }).then(r => { if (r.isConfirmed) doSubmitFullTest(); });
}

const KET_READING_SCALE = [
    { raw: 30, scale: 150, grade: 'Grade A', level: 'B1' },
    { raw: 29, scale: 145, grade: 'Grade A', level: 'B1' },
    { raw: 28, scale: 140, grade: 'Grade A', level: 'B1' },
    { raw: 27, scale: 138, grade: 'Grade B', level: 'A2' },
    { raw: 26, scale: 135, grade: 'Grade B', level: 'A2' },
    { raw: 25, scale: 133, grade: 'Grade B', level: 'A2' },
    { raw: 24, scale: 130, grade: 'Grade C', level: 'A2' },
    { raw: 23, scale: 128, grade: 'Grade C', level: 'A2' },
    { raw: 22, scale: 125, grade: 'Grade C', level: 'A2' },
    { raw: 21, scale: 123, grade: 'Grade C', level: 'A2' },
    { raw: 20, scale: 120, grade: 'Grade C', level: 'A2' },
    { raw: 19, scale: 117, grade: null, level: 'A1' },
    { raw: 18, scale: 114, grade: null, level: 'A1' },
    { raw: 17, scale: 111, grade: null, level: 'A1' },
    { raw: 16, scale: 109, grade: null, level: 'A1' },
    { raw: 15, scale: 106, grade: null, level: 'A1' },
    { raw: 14, scale: 103, grade: null, level: 'A1' },
    { raw: 13, scale: 100, grade: null, level: 'A1' }
];

const KET_LISTENING_SCALE = [
    { raw: 25, scale: 150, grade: 'Grade A', level: 'B1' },
    { raw: 24, scale: 145, grade: 'Grade A', level: 'B1' },
    { raw: 23, scale: 140, grade: 'Grade A', level: 'B1' },
    { raw: 22, scale: 137, grade: 'Grade B', level: 'A2' },
    { raw: 21, scale: 133, grade: 'Grade B', level: 'A2' },
    { raw: 20, scale: 129, grade: 'Grade C', level: 'A2' },
    { raw: 19, scale: 126, grade: 'Grade C', level: 'A2' },
    { raw: 18, scale: 123, grade: 'Grade C', level: 'A2' },
    { raw: 17, scale: 120, grade: 'Grade C', level: 'A2' },
    { raw: 16, scale: 117, grade: null, level: 'A1' },
    { raw: 15, scale: 113, grade: null, level: 'A1' },
    { raw: 14, scale: 110, grade: null, level: 'A1' },
    { raw: 13, scale: 107, grade: null, level: 'A1' },
    { raw: 12, scale: 103, grade: null, level: 'A1' },
    { raw: 11, scale: 100, grade: null, level: 'A1' }
];

// Cambridge A2 Key scale score from the raw score — formulas of the teacher's Excel
// "A2_Key_Reading_Listening_Quy_doi.xlsx" (Reading /30, Listening /25). Below 7 (Reading) / 6 (Listening): "Dưới 82".
function ketScaleScore(skill, raw) {
    if (skill === 'reading') {
        if (raw < 7) return null;
        return Math.round(raw >= 28 ? 140 + (raw - 28) * 5 : raw >= 20 ? 120 + (raw - 20) * 20 / 8 : raw >= 13 ? 100 + (raw - 13) * 20 / 7 : 82 + (raw - 7) * 3);
    }
    if (raw < 6) return null;
    return Math.round(raw >= 23 ? 140 + (raw - 23) * 5 : raw >= 17 ? 120 + (raw - 17) * 20 / 6 : raw >= 11 ? 100 + (raw - 11) * 20 / 6 : 82 + (raw - 6) * 18 / 5);
}
// Grade from a scale score: A 140+ (B1), B 133–139, C 120–132 (A2), Level A1 100–119, below 100 no level
function ketGradeOf(scale) {
    if (scale != null && scale >= 140) return { grade: 'Grade A', letter: 'A', level: 'B1', label: 'Grade A (Level B1)', color: '#15803d', bgColor: '#f0fdf4', borderColor: '#bbf7d0', icon: 'fa-trophy' };
    if (scale != null && scale >= 133) return { grade: 'Grade B', letter: 'B', level: 'A2', label: 'Grade B (Level A2)', color: '#2563eb', bgColor: '#eff6ff', borderColor: '#bfdbfe', icon: 'fa-medal' };
    if (scale != null && scale >= 120) return { grade: 'Grade C', letter: 'C', level: 'A2', label: 'Grade C (Level A2)', color: '#7c3aed', bgColor: '#faf5ff', borderColor: '#ddd6fe', icon: 'fa-award' };
    if (scale != null && scale >= 100) return { grade: null, letter: 'A1', level: 'A1', label: 'Level A1', color: '#d97706', bgColor: '#fffbeb', borderColor: '#fde68a', icon: 'fa-certificate' };
    return { grade: null, letter: '—', level: null, label: 'Chưa đạt A1', color: '#ef4444', bgColor: '#fef2f2', borderColor: '#fecaca', icon: 'fa-circle-xmark' };
}
function getKetCefrResult(rawScore, scaleTable) {
    const skill = scaleTable === KET_READING_SCALE ? 'reading' : 'listening';
    const scale = ketScaleScore(skill, rawScore);
    return { scale: scale == null ? 'Dưới 82' : scale, scaleNum: scale, ...ketGradeOf(scale) };
}
// KET Authentic Tests: grade of this attempt. A selection with fewer Parts than the full paper is
// scaled to the full paper (Reading /30, Listening /25) before the Excel conversion.
function ketAuthenticGrade({ lisCorrect = 0, lisTotal = 0, readCorrect = 0, readTotal = 0 }) {
    const rawOf = (c, t, full) => t <= 0 ? null : (t === full ? c : Math.round(c / t * full));
    const lisRaw = rawOf(lisCorrect, lisTotal, 25), readRaw = rawOf(readCorrect, readTotal, 30);
    const lisScale = lisRaw == null ? undefined : ketScaleScore('listening', lisRaw);
    const readScale = readRaw == null ? undefined : ketScaleScore('reading', readRaw);
    const used = [lisScale, readScale].filter(v => v !== undefined).map(v => v == null ? 81 : v);
    const overall = used.length ? Math.round(used.reduce((a, b) => a + b, 0) / used.length) : null;
    const g = ketGradeOf(overall);
    // Grade B or higher: answers + audio script; Grade C: own answers only; lower: no review
    const review = g.letter === 'A' || g.letter === 'B' ? 'full' : g.letter === 'C' ? 'own' : 'none';
    const partial = (lisTotal > 0 && lisTotal !== 25) || (readTotal > 0 && readTotal !== 30);
    return { ...g, scale: overall == null || overall < 82 ? 'Dưới 82' : overall, lisRaw, readRaw, lisScale, readScale, review, partial };
}
// Big grade banner for the result popup
function buildKetGradeBanner(g) {
    const sub = [g.readRaw != null ? `Reading ${g.readRaw}/30` : '', g.lisRaw != null ? `Listening ${g.lisRaw}/25` : ''].filter(Boolean).join(' · ');
    return `<div class="ket-grade-banner" style="margin:6px auto 10px;max-width:640px;padding:12px 18px;background:${g.bgColor};border:3px solid ${g.borderColor};border-radius:20px;text-align:center">
        <div style="display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap">
            <div style="font-size:64px;line-height:1;font-weight:900;color:${g.color}"><i class="fa-solid ${g.icon}" style="font-size:40px;margin-right:10px"></i>${g.grade ? g.grade.toUpperCase() : g.label.toUpperCase()}</div>
            <div style="text-align:left">
                <div style="font-size:22px;font-weight:800;color:${g.color}">${g.grade ? 'Level ' + g.level : 'Chưa đạt Grade C'}</div>
                <div style="font-size:20px;color:#475569">Cambridge Scale: <b style="color:${g.color}">${g.scale}</b></div>
            </div>
        </div>
        ${sub ? `<div style="font-size:20px;color:#64748b;margin-top:6px">${sub}${g.partial ? ' (quy đổi theo tỉ lệ bài đầy đủ)' : ''}</div>` : ''}
    </div>`;
}
// Message + button label for the review rule of KET Authentic Tests
function ketReviewNote(review) {
    if (isTeacherMode) return '';
    if (review === 'none') return `<div style="text-align:center;margin-top:10px;padding:10px 16px;background:#fef2f2;border:1px solid #fecaca;border-radius:12px;color:#dc2626;font-size:20px;font-weight:600"><i class="fa-solid fa-lock" style="margin-right:6px"></i>Cần đạt Grade C trở lên để xem lại bài làm</div>`;
    if (review === 'own') return `<div style="text-align:center;margin-top:10px;padding:10px 16px;background:#faf5ff;border:1px solid #ddd6fe;border-radius:12px;color:#6d28d9;font-size:20px;font-weight:600"><i class="fa-solid fa-eye" style="margin-right:6px"></i>Grade C: chỉ xem lại bài làm của em. Đạt Grade B trở lên để xem đáp án và audio script.</div>`;
    return '';
}

function buildCefrBadge(cefrResult, compact) {
    if (!cefrResult) return '';
    const { scale, label, color, bgColor, borderColor, icon } = cefrResult;
    if (compact) {
        return `<div style="margin-top:8px;padding:8px 12px;background:${bgColor};border:2px solid ${borderColor};border-radius:12px;text-align:center">
            <div style="font-size:20px;color:#64748b;font-weight:600">Cambridge Scale: <span style="font-weight:800;color:${color};font-size:22px">${scale}</span></div>
            <div style="display:inline-flex;align-items:center;gap:6px;background:${color};color:white;padding:4px 12px;border-radius:16px;font-weight:700;font-size:20px;margin-top:4px">
                <i class="fa-solid ${icon}"></i> ${label}
            </div>
        </div>`;
    }
    return `<div style="margin-top:10px;padding:14px 18px;background:${bgColor};border:2px solid ${borderColor};border-radius:16px;text-align:center">
        <div style="font-size:20px;color:#64748b;font-weight:600;margin-bottom:6px">Cambridge English Scale</div>
        <div style="font-size:36px;font-weight:800;color:${color};margin-bottom:4px">${scale}</div>
        <div style="display:inline-flex;align-items:center;gap:8px;background:${color};color:white;padding:6px 16px;border-radius:20px;font-weight:700;font-size:20px">
            <i class="fa-solid ${icon}"></i> ${label}
        </div>
    </div>`;
}

function getKetOverallCefr(lisScale, readScale) {
    const avg = Math.round((lisScale + readScale) / 2);
    if (avg >= 140) return { scale: avg, label: 'Grade A (Level B1)', color: '#15803d', bgColor: '#f0fdf4', borderColor: '#bbf7d0', icon: 'fa-trophy' };
    if (avg >= 133) return { scale: avg, label: 'Grade B (Level A2)', color: '#2563eb', bgColor: '#eff6ff', borderColor: '#bfdbfe', icon: 'fa-medal' };
    if (avg >= 120) return { scale: avg, label: 'Grade C (Level A2)', color: '#7c3aed', bgColor: '#faf5ff', borderColor: '#ddd6fe', icon: 'fa-award' };
    if (avg >= 100) return { scale: avg, label: 'Level A1', color: '#d97706', bgColor: '#fffbeb', borderColor: '#fde68a', icon: 'fa-certificate' };
    return { scale: avg, label: 'Không đạt', color: '#ef4444', bgColor: '#fef2f2', borderColor: '#fecaca', icon: 'fa-circle-xmark' };
}

function doSubmitFullTest() {
    ftSubmitted = true;
    listeningSubmitted = true;
    readingSubmitted = true;
    const elapsed = Math.floor((Date.now() - ftStartTime) / 1000);
    const mins = Math.floor(elapsed / 60);
    const secs = elapsed % 60;
    const timeStr = `${mins} phút ${secs < 10 ? '0' : ''}${secs} giây`;

    // Score listening
    let lisScore = 0;
    const lisPartScores = [];
    ftListeningData.parts.forEach((part, i) => {
        const ans = listeningAnswers[i];
        let ps = 0;
        if (part.type === 'drag-match') ans.forEach(answer => { if (part.answers.some(correct => answer.name === correct.name && answer.action === correct.action)) ps++; });
        else if (part.type === 'fill-blank') part.rows.forEach((r, j) => { const rc = [r.answer, ...(r.altAnswers || [])].filter(Boolean); if (rc.length && matchAnswerList(ans[j], rc)) ps++; });
        else if (part.type === 'drag-match-letters') part.answers.forEach((c, j) => { if (ans[j] === c.answer) ps++; });
        else if (part.type === 'multiple-choice-abc') part.items.forEach((it, j) => { if (ans[j] === it.answer) ps++; });
        else if (part.type === 'color-write') part.items.forEach((it, j) => { if (ans[j].item === it.item && it.answer && matchAnswer(ans[j].answer, it.answer)) ps++; });
        lisScore += ps;
        lisPartScores.push({ title: part.title, score: ps, total: part.questions });
    });

    // Score reading
    let readPartScores = [];
    ftReadingData.parts.forEach((part, i) => {
        const ans = readingAnswers[i];
        let correct = 0;
        if (part.type === 'definition-match') part.items.forEach((it, j) => { if (matchAnswer(ans[j], it.answer)) correct++; });
        else if (part.type === 'conversation-choice') part.items.forEach((it, j) => { if (ans[j] === it.answer) correct++; });
        else if (part.type === 'story-fill') {
            part.items.forEach((it, j) => { if (matchAnswer(ans.blanks[j], it.answer)) correct++; });
            if (part.titleQuestion && ans.title === part.titleQuestion.answer) correct++;
        } else if (part.type === 'grammar-cloze') part.items.forEach((it, j) => { if (ans[j] === it.answer) correct++; });
        else if (part.type === 'story-write') {
            let qi = 0;
            part.storySegments.forEach(seg => { if (seg.questions) seg.questions.forEach(q => { const alts = [q.answer, ...(q.altAnswers || [])].flatMap(a => a.split('/')).map(a => a.trim()).filter(Boolean); if (matchAnswerList(ans[qi], alts)) correct++; qi++; }); });
        } else if (part.type === 'picture-write') {
            part.items.forEach((it, j) => { if (it.type === 'free') return; const pts = it.points || 1; const allAns = [it.answer, ...(it.altAnswers || [])].filter(Boolean); if (matchAnswerList(ans[j], allAns)) correct += pts; });
        } else if (part.type === 'sentence-transform' || part.type === 'error-correction' || part.type === 'listening-gap') {
            part.items.forEach((it, j) => { const all = [it.answer, ...(it.altAnswers || [])].filter(Boolean); if (matchAnswerList(ans[j], all)) correct++; });
        } else if (part.type === 'fill-blank-reading') {
            part.items.forEach((it, j) => {
                const ia = it.answers || [it.answer];
                if (Array.isArray(ans[j])) ans[j].forEach((v, bi) => { const cv = (ia[bi] || ''); const alts = cv.split('/').map(a => a.trim()).filter(Boolean); if (matchAnswerList(v, alts)) correct++; });
                else { const allAlts = ia.flatMap(a => a.split('/').map(x => x.trim())).filter(Boolean); if (matchAnswerList(ans[j], allAlts)) correct++; }
            });
        } else if (part.type === 'word-box-fill') part.items.forEach((it, j) => { if (matchAnswer(ans[j], it.answer)) correct++; });
        else if (part.type === 'reading-match-persons') part.items.forEach((it, j) => { if (ans[j].toUpperCase().trim() === it.answer.toUpperCase().trim()) correct++; });
        else if (part.type === 'drag-match-letters') part.answers.forEach((r, j) => { if (ans[j].toUpperCase().trim() === r.answer.toUpperCase().trim()) correct++; });
        else if (part.type === 'multiple-choice-abc') part.items.forEach((it, j) => { if (ans[j] === it.answer) correct++; });
        else if (part.type === 'fill-blank') part.rows.forEach((r, j) => { const ac = [r.answer, ...(r.altAnswers || [])].filter(Boolean); if (matchAnswerList(ans[j] || '', ac)) correct++; });
        const nonFreeQ = part.type === 'picture-write' ? part.items.filter(it => it.type !== 'free').reduce((s, it) => s + (it.points || 1), 0) : (part.type === 'picture-story-write' || part.type === 'free-writing') ? 0 : part.type === 'fill-blank-reading' ? ((part.passage || part.storyParts) ? part.items.length : part.items.reduce((s, item) => { if (!item.sentence) return s + 1; const bc = (item.sentence.replace(/\.{4,}[A-Za-z]+\.{4,}/g, '').match(/\.{4,}/g) || []).length; return s + (bc > 1 ? bc : 1); }, 0)) : part.questions;
        readPartScores.push({ title: part.title, correct, total: nonFreeQ });
    });

    const readScore = readPartScores.reduce((s, p) => s + p.correct, 0);
    const readMax = readPartScores.reduce((s, p) => s + p.total, 0);
    const lisMax = ftListeningData.parts.reduce((s, p) => s + p.questions, 0);
    const grandTotal = lisScore + readScore;
    const grandMax = lisMax + readMax;
    const grandPct = Math.round((grandTotal / grandMax) * 100);

    const ftGradeForSheet = authenticGrading ? ketAuthenticGrade({ lisCorrect: lisScore, lisTotal: lisMax, readCorrect: readScore, readTotal: readMax }) : null;
    sendResultToSlides({
        skill: 'Full Test', score: grandTotal, total: grandMax,
        listeningCorrect: lisScore, listeningTotal: lisMax,
        readingCorrect: readScore, readingTotal: readMax,
        durationSeconds: elapsed, testTitle: ftReadingData.title.replace(/ - .*/, ''),
        lisParts: lisPartScores, readParts: readPartScores,
        grade: ftGradeForSheet ? ftGradeForSheet.label : '', scaleScore: ftGradeForSheet ? ftGradeForSheet.scale : '',
        lisGrade: ftGradeForSheet && lisMax > 0 ? ketAuthenticGrade({ lisCorrect: lisScore, lisTotal: lisMax }) : null,
        readGrade: ftGradeForSheet && readMax > 0 ? ketAuthenticGrade({ readCorrect: readScore, readTotal: readMax }) : null
    });
    if (ftReadingData.parts.some(p => p.type === 'picture-story-write' || p.type === 'free-writing')) {
        sendWritingToSheet(ftReadingData.title.replace(/ - .*/, ''), ftReadingData.parts, readingAnswers, timeStr);
        sendSpeakingToSheet(ftReadingData.title.replace(/ - .*/, ''), ftReadingData.parts, readingAnswers, timeStr);
    }

    const listeningShieldsCount = shieldThresholds[currentMaterialId] ? getShields(currentMaterialId, 'listening', lisScore) : null;
    const readingShieldsCount = shieldThresholds[currentMaterialId] ? getShields(currentMaterialId, 'reading', readScore) : null;

    const studentName = currentStudent ? currentStudent.name : 'Học sinh';
    const studentEng = currentStudent && currentStudent.englishName ? ` (${currentStudent.englishName})` : '';
    const studentClass = currentStudent ? currentStudent.class : '';

    const matName = getMaterialDisplayName();
    const matColor = getMaterialColor();
    const totalColor = grandPct >= 80 ? '#22c55e' : grandPct >= 50 ? '#eab308' : '#ef4444';
    const emoji = grandPct >= 80 ? '🎉' : grandPct >= 50 ? '👍' : '💪';
    const ringPct = Math.min(grandPct, 100);
    const circumference = 2 * Math.PI * 54;
    const offset = circumference - (ringPct / 100) * circumference;

    const isKet = currentMaterialId === 'a2-key';
    // KET Authentic Tests: grade from the Excel conversion (a partial selection is scaled to the full paper)
    const ftGrade = authenticGrading ? ketAuthenticGrade({ lisCorrect: lisScore, lisTotal: lisMax, readCorrect: readScore, readTotal: readMax }) : null;
    const ketLisCefr = isKet ? getKetCefrResult(ftGrade && ftGrade.lisRaw != null ? ftGrade.lisRaw : lisScore, KET_LISTENING_SCALE) : null;
    const ketReadCefr = isKet ? getKetCefrResult(ftGrade && ftGrade.readRaw != null ? ftGrade.readRaw : readScore, KET_READING_SCALE) : null;
    const ketOverallCefr = isKet ? getKetOverallCefr(ketLisCefr.scaleNum == null ? 81 : ketLisCefr.scaleNum, ketReadCefr.scaleNum == null ? 81 : ketReadCefr.scaleNum) : null;
    const cefrBadgeHtml = isKet && !ftGrade ? buildCefrBadge(ketOverallCefr) : '';
    const ftLocked = ftGrade ? (!isTeacherMode && ftGrade.review === 'none') : (!isTeacherMode && grandPct < 80);
    const lisCefrHtml = isKet ? buildCefrBadge(ketLisCefr, true) : '';
    const readCefrHtml = isKet ? buildCefrBadge(ketReadCefr, true) : '';

    const lisPct = lisMax > 0 ? Math.round((lisScore / lisMax) * 100) : 0;
    const readPct = readMax > 0 ? Math.round((readScore / readMax) * 100) : 0;

    const buildPartRows = (scores, type) => scores.filter(ps => ps.total > 0).map(ps => {
        const sc = type === 'lis' ? ps.score : ps.correct;
        const pp = Math.round((sc / ps.total) * 100);
        const c = pp >= 80 ? '#22c55e' : pp >= 50 ? '#f59e0b' : '#ef4444';
        return `<tr style="border-bottom:1px solid #f1f5f9">
            <td style="padding:10px 14px;font-weight:600;color:#334155;font-size:20px">${ps.title}</td>
            <td style="padding:10px 14px;text-align:center;font-weight:700;color:#1e293b;font-size:20px">${sc}/${ps.total}</td>
            <td style="padding:10px 14px;text-align:center"><span style="background:${c};color:white;padding:3px 12px;border-radius:20px;font-weight:700;font-size:20px">${pp}%</span></td>
        </tr>`;
    }).join('');

    const lisColor = lisPct >= 80 ? '#22c55e' : lisPct >= 50 ? '#f59e0b' : '#ef4444';
    const readColor = readPct >= 80 ? '#22c55e' : readPct >= 50 ? '#f59e0b' : '#ef4444';

    const resultHtml = `
    <div id="result-card" style="font-family:Inter,sans-serif;text-align:left;max-width:1080px;margin:0 auto;display:flex;flex-direction:column;padding:10px">
        <div style="background:linear-gradient(135deg, ${matColor}, ${matColor}dd);border-radius:20px;padding:20px 24px;text-align:center;color:white;position:relative;overflow:hidden">
            <div style="position:absolute;top:-30px;right:-30px;width:150px;height:150px;background:rgba(255,255,255,0.1);border-radius:50%"></div>
            <div style="font-size:20px;text-transform:uppercase;letter-spacing:3px;opacity:0.9;margin-bottom:4px;font-weight:700">${matName}</div>
            <div style="font-size:24px;font-weight:800;margin-bottom:4px">${ftReadingData.title.replace(/ - .*/, '')}</div>
            <div style="font-size:20px;opacity:0.85;font-weight:500"><i class="fa-solid fa-clipboard-list" style="margin-right:6px"></i>Full Test</div>
        </div>
        <div style="text-align:center;margin:10px 0 8px">
            <div style="font-size:22px;font-weight:800;color:#1e293b">${studentName}${studentEng}</div>
            <div style="font-size:20px;color:#64748b;margin-top:2px">
                ${studentClass ? `<i class="fa-solid fa-school" style="margin-right:4px"></i>${studentClass} &nbsp;|&nbsp;` : ''}
                <i class="fa-solid fa-clock" style="margin-right:4px"></i>${timeStr}
            </div>
        </div>
        ${ftGrade ? buildKetGradeBanner(ftGrade) : ''}
        <div class="rc-body" style="display:flex;gap:16px;align-items:flex-start;margin:8px 0">
            <div class="rc-ring-col" style="flex:0 0 auto;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 8px">
                <svg width="140" height="140" viewBox="0 0 130 130" style="display:inline-block">
                    <circle cx="65" cy="65" r="54" fill="none" stroke="#e2e8f0" stroke-width="10"/>
                    <circle cx="65" cy="65" r="54" fill="none" stroke="${totalColor}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}" transform="rotate(-90 65 65)"/>
                    <text x="65" y="58" text-anchor="middle" style="font-size:32px;font-weight:800;fill:${totalColor}">${grandPct}%</text>
                    <text x="65" y="78" text-anchor="middle" style="font-size:20px;font-weight:600;fill:#64748b">${grandTotal}/${grandMax}</text>
                </svg>
                <div style="font-size:28px;margin-top:2px">${emoji}</div>
                ${cefrBadgeHtml}
            </div>
            <div class="rc-table-col rc-ft-tables" style="flex:1;display:flex;gap:10px;min-width:0">
                <div style="flex:1;min-width:0">
                    <div style="text-align:center;padding:10px;background:linear-gradient(135deg,#ecfeff,#cffafe);border-radius:14px 14px 0 0;border:1px solid #a5f3fc;border-bottom:none">
                        <div style="font-size:20px;font-weight:800;color:#0891b2"><i class="fa-solid fa-headphones" style="margin-right:4px"></i>Listening</div>
                        <div style="font-size:20px;font-weight:800;color:#1e293b;margin-top:2px">${lisScore}/${lisMax} <span style="background:${lisColor};color:white;padding:2px 10px;border-radius:12px;font-size:20px;margin-left:4px">${lisPct}%</span></div>
                        ${listeningShieldsCount !== null ? `<div style="margin-top:4px">${renderShieldIcons(listeningShieldsCount)} <span style="font-size:20px;font-weight:800;color:#b45309;margin-left:4px">${listeningShieldsCount}/5</span></div>` : ''}
                    </div>
                    <table style="width:100%;border-collapse:collapse;border:1px solid #a5f3fc;border-top:none;border-radius:0 0 14px 14px;overflow:hidden">
                        <tbody>${buildPartRows(lisPartScores, 'lis')}</tbody>
                    </table>
                    ${lisCefrHtml}
                </div>
                <div style="flex:1;min-width:0">
                    <div style="text-align:center;padding:10px;background:linear-gradient(135deg,#faf5ff,#f3e8ff);border-radius:14px 14px 0 0;border:1px solid #d8b4fe;border-bottom:none">
                        <div style="font-size:20px;font-weight:800;color:#7c3aed"><i class="fa-solid fa-book-open" style="margin-right:4px"></i>Reading</div>
                        <div style="font-size:20px;font-weight:800;color:#1e293b;margin-top:2px">${readScore}/${readMax} <span style="background:${readColor};color:white;padding:2px 10px;border-radius:12px;font-size:20px;margin-left:4px">${readPct}%</span></div>
                        ${readingShieldsCount !== null ? `<div style="margin-top:4px">${renderShieldIcons(readingShieldsCount)} <span style="font-size:20px;font-weight:800;color:#b45309;margin-left:4px">${readingShieldsCount}/5</span></div>` : ''}
                    </div>
                    <table style="width:100%;border-collapse:collapse;border:1px solid #d8b4fe;border-top:none;border-radius:0 0 14px 14px;overflow:hidden">
                        <tbody>${buildPartRows(readPartScores, 'read')}</tbody>
                    </table>
                    ${readCefrHtml}
                </div>
            </div>
        </div>
        ${ftGrade ? ketReviewNote(ftGrade.review) : ''}
        ${(!ftGrade && !isTeacherMode && grandPct < 80) ? `<div style="text-align:center;margin-top:8px;padding:10px 16px;background:#fef2f2;border:1px solid #fecaca;border-radius:12px;color:#dc2626;font-size:20px;font-weight:600"><i class="fa-solid fa-lock" style="margin-right:6px"></i>Đạt từ 80% trở lên để xem đáp án</div>` : ''}
        <div class="rc-buttons" style="display:flex;gap:12px;justify-content:center;margin-top:12px;flex-wrap:wrap">
            <button id="btn-review-fulltest" ${ftLocked ? 'disabled' : ''} style="padding:12px 24px;background:${ftLocked ? '#94a3b8' : `linear-gradient(135deg,${matColor},${matColor}cc)`};color:white;border:none;border-radius:14px;font-weight:700;cursor:${ftLocked ? 'not-allowed' : 'pointer'};font-size:20px;box-shadow:0 4px 12px ${ftLocked ? 'rgba(0,0,0,0.1)' : `${matColor}40`};opacity:${ftLocked ? '0.6' : '1'}"><i class="fa-solid fa-${ftLocked ? 'lock' : 'eye'}" style="margin-right:8px"></i>${ftGrade && ftGrade.review === 'full' ? 'Xem lại bài làm & đáp án' : 'Xem lại bài làm'}</button>
            <button id="btn-save-fulltest" style="padding:12px 24px;background:linear-gradient(135deg,#6366f1,#818cf8);color:white;border:none;border-radius:14px;font-weight:700;cursor:pointer;font-size:20px;box-shadow:0 4px 12px rgba(99,102,241,0.3)"><i class="fa-solid fa-download" style="margin-right:8px"></i>Lưu kết quả</button>
            ${ftReadingData.parts.some(p => p.type === 'picture-story-write' || p.type === 'free-writing') ? `<button id="btn-writing-fulltest" style="padding:12px 24px;background:linear-gradient(135deg,#f59e0b,#f97316);color:white;border:none;border-radius:14px;font-weight:700;cursor:pointer;font-size:20px;box-shadow:0 4px 12px rgba(245,158,11,0.3)"><i class="fa-solid fa-file-word" style="margin-right:8px"></i>Tải bài viết</button>` : ''}
        </div>
    </div>`;

    ftCanReview = isTeacherMode || (ftGrade ? ftGrade.review === 'full' : grandPct >= 80);
    listeningCanReview = ftCanReview;
    readingCanReview = ftCanReview;
    let reviewClicked = false;
    Swal.fire({
        title: 'Hoàn thành Full Test!',
        html: resultHtml,
        icon: 'success',
        showConfirmButton: false,
        showCloseButton: true,
        width: '90%',
        customClass: { popup: 'swal-result-popup' },
        didOpen: () => {
            const reviewBtn = document.getElementById('btn-review-fulltest');
            if (!reviewBtn.disabled) {
                reviewBtn.addEventListener('click', () => {
                    reviewClicked = true;
                    Swal.close();
                    renderFullTestSkillTabs();
                    renderFullTestPartTabs();
                    renderFullTestPart();
                });
            }
            document.getElementById('btn-save-fulltest').addEventListener('click', async () => {
                const card = document.getElementById('result-card');
                const btns = card.querySelector('div[style*="display:flex;gap:12px;justify-content:center;margin-top"]');
                if (btns) btns.style.display = 'none';
                try {
                    const canvas = await html2canvas(card, { backgroundColor: '#ffffff', scale: 2 });
                    const link = document.createElement('a');
                    const safeName = (currentStudent ? currentStudent.englishName || currentStudent.name : 'result').replace(/\s+/g, '_');
                    link.download = `KetQua_FullTest_${safeName}_${new Date().toISOString().slice(0,10)}.png`;
                    link.href = canvas.toDataURL('image/png');
                    link.style.display = 'none';
                    document.body.appendChild(link);
                    link.click();
                    setTimeout(() => document.body.removeChild(link), 1000);
                } catch(e) { console.error(e); }
                if (btns) btns.style.display = 'flex';
            });
            const writingBtn = document.getElementById('btn-writing-fulltest');
            if (writingBtn) {
                writingBtn.addEventListener('click', () => {
                    ftReadingData.parts.forEach((p, idx) => {
                        if (p.type === 'picture-story-write' || p.type === 'free-writing') {
                            downloadWritingDoc(p, readingAnswers[idx]);
                        }
                    });
                });
            }
        },
        didClose: () => {
            if (!reviewClicked && !ftCanReview) doCloseFullTest();
        }
    });
}

function closeFullTest() {
    if (!ftSubmitted && isExamMode && !isTeacherMode) {
        Swal.fire({
            title: 'Không thể thoát!',
            html: '<p style="font-size:20px">Trong phòng thi ảo, bạn không được thoát khỏi bài thi.</p><p style="font-size:20px;color:#64748b;margin-top:8px">Hãy hoàn thành bài thi và nộp bài.</p>',
            icon: 'error',
            confirmButtonText: 'Đã hiểu',
            confirmButtonColor: '#ef4444'
        });
        return;
    }
    if (!ftSubmitted) {
        Swal.fire({
            title: 'Thoát bài thi?',
            text: 'Tiến độ sẽ không được lưu.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#94a3b8',
            confirmButtonText: 'Thoát',
            cancelButtonText: 'Ở lại'
        }).then(r => { if (r.isConfirmed) doCloseFullTest(); });
    } else {
        doCloseFullTest();
    }
}

function doCloseFullTest() {
    exitFullscreen();
    document.getElementById('view-fulltest').classList.remove('active');
    document.getElementById('view-detail').classList.add('active');
    if (isLoggedIn) document.getElementById('main-nav').classList.remove('hidden');
    const btn = document.getElementById('btn-submit-fulltest');
    btn.innerHTML = '<i class="fa-solid fa-paper-plane mr-2"></i> Nộp bài';
    btn.className = btn.className.replace('bg-slate-600', 'bg-turtle-500').replace('hover:bg-slate-700', 'hover:bg-turtle-600');
    fullTestMode = false;
    tabSwitchCount = 0; resetCheatCounts();
    hideExamTimer();
    isExamMode = false;
    examAudioPlayed = {};
}

window.addEventListener('beforeunload', function(e) {
    if (isExamMode && !ftSubmitted && !isTeacherMode) {
        e.preventDefault();
        e.returnValue = '';
    }
});

// Lắng nghe sự kiện đổi URL (hash) để thay đổi view tương ứng
window.addEventListener('hashchange', handleRouting);

// Chạy hàm kiểm tra router lần đầu tiên khi vừa tải trang xong
window.addEventListener('DOMContentLoaded', handleRouting);

