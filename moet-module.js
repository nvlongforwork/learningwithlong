// MOET is kept separate so future tests can be added without changing the main app.
(() => {
    const MOET_RESULTS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbzPr1ns_cvwMVNDuFI7UYRIXyt31BXdOe8w9A2ibFsH1fNcVojbQcDetl7BrJ8WCjdXtQ/exec';
    const moet = {
        id: 'moet', name: 'MOET',
        description: 'Đề ôn tập tiếng Anh theo khối lớp 6–9.',
        color: '#2563EB',
        folders: [
            {
                id: 'lop-6', name: 'Lớp 6',
                subfolders: [
                    { id: 'de-1', name: 'Đề 1' },
                    { id: 'de-2', name: 'Đề 2' },
                    { id: 'de-3', name: 'Đề 3' },
                    { id: 'de-4', name: 'Đề 4' },
                    { id: 'de-5', name: 'Đề 5' }
                ]
            },
            { id: 'lop-7', name: 'Lớp 7', subfolders: [] },
            { id: 'lop-8', name: 'Lớp 8', subfolders: [] },
            { id: 'lop-9', name: 'Lớp 9', subfolders: [] }
        ]
    };
    materialsData.push(moet);

    const renderOriginalDetail = renderDetail;
    renderDetail = function (pathString) {
        renderOriginalDetail(pathString);
        const [materialId, gradeId] = pathString.split('?')[0].split('/');
        const grade = moet.folders.find(folder => folder.id === gradeId);
        if (materialId === 'moet' && grade && grade.subfolders.length === 0) {
            document.getElementById('detail-subtitle').innerText = 'Danh sách bộ đề';
            document.getElementById('dynamic-content-container').innerHTML =
                '<div class="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center text-slate-600" style="font-size:20px">Bộ đề sẽ được cập nhật sau.</div>';
        }
    };

    const sendOriginalResult = sendResultToSlides;
    sendResultToSlides = function (result) {
        if (currentMaterialId !== 'moet') return sendOriginalResult(result);
        if (!currentStudent || isTeacherMode || (result.eventType && result.eventType !== 'result')) return;

        const [, gradeId, testId] = window.location.hash.replace(/^#\/material\//, '').split(/[/?]/);
        const grade = moet.folders.find(folder => folder.id === gradeId);
        const test = grade && grade.subfolders.find(folder => folder.id === testId);
        const testTitle = [grade && grade.name, test && test.name].filter(Boolean).join(' - ') || result.testTitle;

        fetch(MOET_RESULTS_WEB_APP_URL, {
            method: 'POST',
            mode: 'no-cors',
            keepalive: true,
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
                name: currentStudent.name,
                className: currentStudent.class,
                examName: 'MOET',
                skill: result.skill,
                score: result.score,
                total: result.total,
                durationSeconds: result.durationSeconds,
                testTitle,
                parts: typeof partScoresForSheet === 'function' ? partScoresForSheet() : [],
                eventType: 'result',
                violationCount: tabSwitchCount >= MAX_TAB_SWITCHES ? tabSwitchCount : 0,
                autoSubmitted: forceAutoSubmit,
                cheat: typeof cheatReport === 'function' ? cheatReport() : null
            })
        }).catch(error => console.error('Không gửi được kết quả MOET:', error));
    };

    // Prevent a repeated click from writing the same final result twice.
    const originalCalculateScore = calculateScore;
    calculateScore = function () {
        if (currentMaterialId === 'moet' && quizSubmitted) return;
        return originalCalculateScore();
    };
    const originalSubmitReading = doSubmitReading;
    doSubmitReading = function () {
        if (currentMaterialId === 'moet' && readingSubmitted) return;
        return originalSubmitReading();
    };
    const originalSubmitFullTest = doSubmitFullTest;
    doSubmitFullTest = function () {
        if (currentMaterialId === 'moet' && ftSubmitted) return;
        return originalSubmitFullTest();
    };
})();
