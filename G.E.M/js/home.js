const startImage = document.getElementById('start-image');
const egyptianSound = document.getElementById('egyptian-sound');
const ramessesContainer = document.getElementById('ramesses-container');
const welcomeText = document.getElementById('welcome-text');

startImage.addEventListener('click', () => {
    // تشغيل الصوت
    egyptianSound.play();

    // فتح البوابة تدريجيًا (يمين ويسار)
    startImage.classList.add('open-left');
    setTimeout(() => { startImage.classList.add('open-right'); }, 50);

    // بعد انتهاء حركة الفتح (مثلاً 2.5 ثانية)
    setTimeout(() => {
        // إخفاء الصورة تدريجيًا
        startImage.style.transition = 'opacity 1s ease';
        startImage.style.opacity = '0';
        setTimeout(() => { startImage.style.display = 'none'; }, 1000);

        // إظهار تمثال رمسيس والنص تدريجيًا
        ramessesContainer.style.opacity = '1';
        welcomeText.style.opacity = '1';
    }, 2500);
});

// زر الدخول للصفحة التالية
document.getElementById('enter-museum').addEventListener('click', () => {
    window.location.href = 'html/str.html';
});
document.addEventListener('DOMContentLoaded', () => {
    const bookingBtn = document.getElementById('booking-trigger');
    const modal = document.getElementById('booking-modal');
    const closeBtn = document.getElementById('close-booking');

    // فتح المودال عند الضغط على "حجز التذاكر"
    if (bookingBtn) {
        bookingBtn.onclick = () => {
            modal.classList.add('active');
        };
    }

    // إغلاق المودال
    if (closeBtn) {
        closeBtn.onclick = () => {
            modal.classList.remove('active');
        };
    }

    // إغلاق المودال عند الضغط في الخارج
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.classList.remove('active');
        }
    };
});