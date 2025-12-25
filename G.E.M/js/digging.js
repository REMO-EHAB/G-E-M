document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('sand-canvas');
    const ctx = canvas.getContext('2d');
    const fill = document.getElementById('fill');
    const progressText = document.getElementById('progress-text');
    const successScreen = document.getElementById('success-screen');

    // ضبط الحجم
    function resizeCanvas() {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;

        // إعادة رسم الرمل عند تغيير الحجم
        ctx.fillStyle = '#c2a67d';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = 'destination-out';
    }

    resizeCanvas();

    let isDrawing = false;

    function handleStart() { isDrawing = true; }
    function handleEnd() { isDrawing = false; checkProgress(); }

    function handleMove(e) {
        if (!isDrawing) return;
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX || e.touches[0].clientX) - rect.left;
        const y = (e.clientY || e.touches[0].clientY) - rect.top;

        ctx.beginPath();
        ctx.arc(x, y, 30, 0, Math.PI * 2); // حجم الفرشاة
        ctx.fill();
    }

    function checkProgress() {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let cleared = 0;
        // فحص عينة من البكسلات لتقليل الحمل على الجهاز
        for (let i = 3; i < imageData.length; i += 40) {
            if (imageData[i] === 0) cleared++;
        }

        let totalSampled = imageData.length / 40;
        let percent = Math.round((cleared / totalSampled) * 100);

        fill.style.width = percent + '%';
        progressText.innerText = percent + '%';

        if (percent > 80) {
            setTimeout(() => successScreen.classList.remove('hidden'), 500);
        }
    }

    // إضافة المستمعات (ماوس + لمس للموبايل)
    canvas.addEventListener('mousedown', handleStart);
    canvas.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleEnd);

    canvas.addEventListener('touchstart', handleStart);
    canvas.addEventListener('touchmove', handleMove);
    canvas.addEventListener('touchend', handleEnd);
});