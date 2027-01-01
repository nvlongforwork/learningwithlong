// Authentic Tests uses the existing KET exam renderer and result reporting.
(() => {
    const material = materialsData.find(item => item.id === 'a2-key');
    const folder = {
        id: 'authentic-tests', name: 'AUTHENTIC TESTS',
        subfolders: [
            ...['reading', 'listening'].flatMap(skill =>
                [1, 2, 3, 4, 5].map(number => ({
                    id: `${skill}-part-${number}`,
                    name: `${skill === 'reading' ? 'Reading' : 'Listening'} Part ${number}`,
                    skill, number
                }))
            ),
            { id: 'writing-part-6', name: 'Writing Part 6', skill: 'writing', number: 6 },
            { id: 'writing-part-7', name: 'Writing Part 7', skill: 'writing', number: 7 },
            { id: 'speaking-part-1', name: 'Speaking Part 1', skill: 'speaking', number: 1 },
            { id: 'speaking-part-2', name: 'Speaking Part 2', skill: 'speaking', number: 2 }
        ]
    };
    if (!material || material.folders.some(item => item.id === folder.id)) return;
    material.folders.push(folder);

    const base = '#/material/a2-key/authentic-tests';
    const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
    let catalogPromise;

    // A manifest entry names a test. Its JSON files follow the normal KET format.
    async function loadCatalog() {
        if (!catalogPromise) catalogPromise = (async () => {
            const response = await fetch('./data/a2-key_authentic-tests_manifest.json', { cache: 'no-store' });
            if (!response.ok) throw new Error('Không tải được danh sách đề Authentic Tests.');
            const manifest = await response.json();
            if (!Array.isArray(manifest.tests)) throw new Error('Danh sách đề Authentic Tests không hợp lệ.');
            const ids = new Set();
            const tests = manifest.tests.filter(test => {
                if (!test || !/^[a-z0-9-]+$/.test(test.id) ||
                    typeof test.name !== 'string' || !test.name.trim() || ids.has(test.id)) return false;
                ids.add(test.id);
                return true;
            });
            const loaded = await Promise.all(tests.map(async test => {
                const skills = await Promise.all(['reading', 'listening'].map(async skill => {
                    const path = `./data/a2-key_authentic-tests_${test.id}_${skill}.json`;
                    try {
                        const response = await fetch(path);
                        if (!response.ok) return null;
                        const data = await response.json();
                        return data && Array.isArray(data.parts) && data.type === `${skill}-test` ? data : null;
                    } catch (_) { return null; }
                }));
                return { id: test.id, name: test.name.trim(), reading: skills[0], listening: skills[1] };
            }));
            const entries = [];
            loaded.forEach(test => {
                ['reading', 'listening'].forEach(skill => {
                    const data = test[skill];
                    if (!data) return;
                    [1, 2, 3, 4, 5].forEach(number => {
                        const part = data.parts.find(item => item.title === `Part ${number}`);
                        if (part) entries.push({ id: `${test.id}:${skill}:${number}`, test, skill, number, part });
                    });
                });
                if (test.reading) {
                    [6, 7].forEach(number => {
                        const part = test.reading.parts.find(item => item.title === `Part ${number}`);
                        if (part) entries.push({ id: `${test.id}:writing:${number}`, test, skill: 'writing', number, part });
                    });
                    [1, 2].forEach(number => {
                        const part = test.reading.parts.find(item => item.title === `Speaking Part ${number}`);
                        if (part) entries.push({ id: `${test.id}:speaking:${number}`, test, skill: 'speaking', number, part });
                    });
                }
            });
            return entries;
        })().catch(error => { catalogPromise = null; throw error; });
        return catalogPromise;
    }

    function setupPage(title, subtitle, back) {
        const view = document.getElementById('view-detail');
        view.style.setProperty('--theme-color', material.color);
        view.style.setProperty('--theme-bg-color', material.color + '25');
        document.getElementById('detail-title').textContent = title;
        document.getElementById('detail-subtitle').textContent = subtitle;
        const backButton = document.getElementById('back-btn');
        backButton.onclick = () => { window.location.hash = back; };
        backButton.innerHTML = '<i class="fa-solid fa-arrow-left"></i> Quay lại';
        backButton.style.display = isLoggedIn ? 'flex' : 'none';
        document.getElementById('teacher-tools').classList.toggle('hidden', !isLoggedIn);
        return document.getElementById('dynamic-content-container');
    }

    function emptyState() {
        return '<div class="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center text-slate-600 text-xl">Chưa có đề Authentic Tests. Các Part sẽ xuất hiện sau khi tải đề lên.</div>';
    }

    function itemLabel(entry) {
        const skillName = entry.skill === 'reading' ? 'Reading' : entry.skill === 'writing' ? 'Writing' : entry.skill === 'speaking' ? 'Speaking' : 'Listening';
        return `${entry.test.name} · ${skillName} Part ${entry.number}`;
    }

    function assignmentUrl(ids, customName) {
        let url = `${window.location.origin}${window.location.pathname}${base}?selection=${encodeURIComponent(ids.join(','))}`;
        if (customName) url += `&name=${encodeURIComponent(customName)}`;
        return window.signShareLink ? window.signShareLink(url) : url;   // hidden code: only this exact link opens for students
    }

    function startSelected(entries, customName) {
        // app.js: this run gets the Cambridge grade (Excel conversion) and the grade-based review
        window.ketAuthenticPending = true;
        const reading = entries.filter(item => item.skill === 'reading' || item.skill === 'writing' || item.skill === 'speaking').map(item =>
            ({ ...item.part, title: itemLabel(item) }));
        const listening = entries.filter(item => item.skill === 'listening').map(item =>
            ({ ...item.part, title: itemLabel(item) }));
        currentMaterialId = 'a2-key';
        currentQuizTheme = material.color;
        currentPartFilter = null;
        const title = customName || `AUTHENTIC TESTS · ${entries.map(item =>
            `${item.test.name} ${item.skill === 'reading' ? 'R' : item.skill === 'writing' ? 'W' : item.skill === 'speaking' ? 'S' : 'L'}${item.number}`).join(' + ')}`;
        if (reading.length && listening.length) {
            fullTestMode = true;
            askStudentCode({
                _ftLis: { type: 'listening-test', title, parts: listening },
                _ftRead: { type: 'reading-test', title, parts: reading }
            }, title, 'fulltest');
        } else {
            fullTestMode = false;
            const skill = reading.length ? 'reading' : 'listening';
            askStudentCode({ type: `${skill}-test`, title, parts: reading.length ? reading : listening }, title, skill);
        }
    }

    async function renderAuthentic(pathString) {
        const [path, query] = pathString.split('?');
        const section = path.split('/')[2];
        const params = new URLSearchParams(query || '');
        const container = setupPage(section === 'create' ? 'Tạo bài tập Authentic Tests' :
            folder.subfolders.find(item => item.id === section)?.name || folder.name,
            section === 'create' ? 'Chọn Part từ các Test' : 'Chọn Part hoặc tạo bài để giao',
            section ? base : '#/material/a2-key');

        if (params.has('selection')) {
            container.innerHTML = '<div class="p-8 text-center">Đang tải bài tập...</div>';
            try {
                const entries = await loadCatalog();
                if (window.location.hash !== `#/material/${pathString}`) return;
                const ids = params.get('selection').split(',');
                const unique = new Set(ids);
                const chosen = ids.map(id => entries.find(entry => entry.id === id));
                if (!ids.length || unique.size !== ids.length || chosen.some(item => !item)) {
                    container.innerHTML = '<div class="p-8 text-center text-amber-700">Link bài tập không hợp lệ hoặc đề đã được thay đổi.</div>';
                    return;
                }
                startSelected(chosen, params.get('name') || '');
            } catch (error) { container.textContent = error.message; }
            return;
        }

        if (!section) {
            container.innerHTML = `${isLoggedIn ? `<a href="${base}/create" class="inline-flex items-center gap-2 mb-6 px-6 py-3 rounded-xl text-white font-bold shadow" style="background:var(--theme-color)"><i class="fa-solid fa-list-check"></i>Tạo bài tập để giao</a>` : ''}
                <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">${folder.subfolders.map(item => `
                <a href="${base}/${item.id}" class="aspect-square rounded-3xl p-5 border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center hover-bounce" style="background:var(--theme-bg-color);color:var(--theme-color)">
                    <i class="fa-solid ${item.skill === 'reading' ? 'fa-book-open' : item.skill === 'writing' ? 'fa-pen-to-square' : item.skill === 'speaking' ? 'fa-microphone' : 'fa-headphones'} text-4xl mb-3"></i>
                    <span class="font-bold text-lg">${item.name}</span>
                </a>`).join('')}</div>`;
            return;
        }

        if (section === 'create' && !isLoggedIn) {
            window.location.hash = '#/';
            return;
        }
        const partFolder = folder.subfolders.find(item => item.id === section);
        if (section !== 'create' && !partFolder) {
            container.textContent = 'Không tìm thấy thư mục này.';
            return;
        }
        container.innerHTML = '<div class="p-8 text-center">Đang tải danh sách đề...</div>';
        try {
            const entries = await loadCatalog();
            if (window.location.hash.split('?')[0] !== `${base}${section ? '/' + section : ''}`) return;
            if (!entries.length) { container.innerHTML = emptyState(); return; }
            if (partFolder) {
                const matches = entries.filter(item => item.skill === partFolder.skill && item.number === partFolder.number);
                container.innerHTML = matches.length ? `<div class="grid sm:grid-cols-2 md:grid-cols-3 gap-4">${matches.map(item => `
                    <a href="${base}?selection=${encodeURIComponent(item.id)}" class="rounded-2xl border bg-white p-6 shadow-sm hover-bounce font-bold text-lg" style="color:var(--theme-color)">${escapeHtml(item.test.name)}<p class="text-slate-500 text-sm mt-2">${escapeHtml(partFolder.name)}</p></a>`).join('')}</div>` : emptyState();
                return;
            }
            container.innerHTML = `<p class="text-slate-600 mb-4">Chọn các Part từ một hoặc nhiều Test. Mỗi Part giữ nguyên toàn bộ câu hỏi và bài đọc của nó.</p>
                <div class="space-y-5">${[...new Set(entries.map(item => item.test.id))].map(id => {
                    const testEntries = entries.filter(item => item.test.id === id);
                    return `<div class="rounded-2xl border bg-white p-5 shadow-sm"><div class="flex items-center justify-between mb-4"><h3 class="font-bold text-xl">${escapeHtml(testEntries[0].test.name)}</h3><button class="authentic-select-test px-4 py-2 rounded-lg font-semibold border-2" style="border-color:${material.color}; color:${material.color}" data-test-id="${escapeHtml(id)}">Chọn tất cả</button></div>
                        <div class="grid sm:grid-cols-2 md:grid-cols-5 gap-3">${testEntries.map(item => `
                        <label class="flex items-center gap-2 rounded-xl border p-3 cursor-pointer hover:bg-slate-50"><input type="checkbox" class="authentic-part-choice w-5 h-5" value="${escapeHtml(item.id)}" data-test-id="${escapeHtml(item.test.id)}"><span>${item.skill === 'speaking' ? 'Speaking' : (item.skill === 'reading' ? 'Reading' : item.skill === 'writing' ? 'Writing' : 'Listening') + ' Part ' + item.number}</span></label>`).join('')}</div></div>`;
                }).join('')}</div>
`;
            const bar = document.createElement('div');
            bar.id = 'authentic-action-bar';
            bar.className = 'fixed right-6 top-1/2 -translate-y-1/2 p-4 bg-white border rounded-2xl shadow-lg flex flex-col items-center gap-4 z-50';
            const isMobile = window.innerWidth < 768;
            bar.style.cssText = isMobile
                ? 'position:fixed; bottom:0; left:0; right:0; z-index:9999; padding:16px; background:#fff; border-top:1px solid #e2e8f0; box-shadow:0 -4px 12px rgba(0,0,0,0.1); display:flex; flex-direction:row; align-items:center; gap:12px; flex-wrap:wrap;'
                : 'min-width:180px; position:fixed; right:24px; top:50%; transform:translateY(-50%); z-index:9999; padding:16px; background:#fff; border:1px solid #e2e8f0; border-radius:16px; box-shadow:0 4px 12px rgba(0,0,0,0.1); display:flex; flex-direction:column; align-items:center; gap:16px;';
            const themeColor = material.color;
            bar.innerHTML = `<span id="authentic-selected-count" class="font-semibold text-center">Đã chọn: 0 Part</span>
                <input id="authentic-test-name" type="text" placeholder="Đặt tên bài (tuỳ chọn)" class="w-full px-4 py-2.5 border-2 border-slate-200 rounded-xl text-center font-medium focus:outline-none focus:border-slate-400" style="font-size:20px;">
                <button id="authentic-create-link" disabled class="w-full px-5 py-3 rounded-xl text-white font-bold disabled:opacity-40" style="background:${themeColor}">Tạo link giao bài</button>
                <button id="authentic-practice" disabled class="w-full px-5 py-3 rounded-xl bg-green-600 text-white font-bold disabled:opacity-40">Làm thử</button>`;
            document.body.appendChild(bar);
            const removeBar = () => { const el = document.getElementById('authentic-action-bar'); if (el) el.remove(); };
            window.addEventListener('hashchange', removeBar, { once: true });
            const selected = () => [...container.querySelectorAll('.authentic-part-choice:checked')].map(input => input.value);
            const updateTestBtn = (testId) => {
                const boxes = [...container.querySelectorAll(`.authentic-part-choice[data-test-id="${testId}"]`)];
                const btn = container.querySelector(`.authentic-select-test[data-test-id="${testId}"]`);
                if (btn) btn.textContent = (boxes.length > 0 && boxes.every(cb => cb.checked)) ? 'Bỏ chọn' : 'Chọn tất cả';
            };
            const update = () => {
                const count = selected().length;
                document.getElementById('authentic-selected-count').textContent = `Đã chọn: ${count} Part`;
                document.getElementById('authentic-create-link').disabled = !count;
                document.getElementById('authentic-practice').disabled = !count;
            };
            container.querySelectorAll('.authentic-part-choice').forEach(input => input.addEventListener('change', () => { updateTestBtn(input.dataset.testId); update(); }));
            container.querySelectorAll('.authentic-select-test').forEach(btn => {
                btn.onclick = () => {
                    const testId = btn.dataset.testId;
                    const boxes = [...container.querySelectorAll(`.authentic-part-choice[data-test-id="${testId}"]`)];
                    const allChecked = boxes.every(cb => cb.checked);
                    boxes.forEach(cb => cb.checked = !allChecked);
                    updateTestBtn(testId);
                    update();
                };
            });
            const getCustomName = () => (document.getElementById('authentic-test-name')?.value || '').trim();
            document.getElementById('authentic-practice').onclick = () => { window.location.href = assignmentUrl(selected(), getCustomName()); };
            document.getElementById('authentic-create-link').onclick = () => {
                const ids = selected();
                if (!ids.length) return;
                const name = getCustomName();
                const link = assignmentUrl(ids, name);
                navigator.clipboard?.writeText(link).catch(() => {});
                Swal.fire({ title: 'Link giao bài', html: `${name ? `<p class="font-bold text-lg mb-1">${escapeHtml(name)}</p>` : ''}<p class="mb-3">${ids.length} Part đã chọn</p><input id="authentic-assignment-url" class="swal2-input" style="width:90%;margin:0" readonly value="${escapeHtml(link)}">`,
                    confirmButtonText: 'Đóng', didOpen: () => document.getElementById('authentic-assignment-url').select() });
            };
        } catch (error) { container.textContent = error.message; }
    }

    const originalRenderDetail = renderDetail;
    renderDetail = function (pathString) {
        if (pathString.split('?')[0].startsWith('a2-key/authentic-tests')) {
            renderAuthentic(pathString);
            return;
        }
        return originalRenderDetail(pathString);
    };
})();
