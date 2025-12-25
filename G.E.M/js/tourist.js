document.addEventListener('DOMContentLoaded', () => {
    // العناصر
    const modal = document.getElementById('info-modal');
    const mTitle = document.getElementById('modal-title');
    const mBody = document.getElementById('modal-body');
    const closeBtn = document.querySelector('.close-btn');

    // دالة محاكية لعرض المحتوى داخل المودال
    const showGameArea = (title, html) => {
        mTitle.innerHTML = title;
        mBody.innerHTML = html;
        modal.classList.remove('hidden');
    };

    // 1. وظيفة الحجز الرسمي
    const startOfficialBooking = () => {
        const bookingUrl = "https://www.visit-gem.com/ar/AdmissionTkt";
        const bookingNoticeHTML = `
            <div style="text-align: center; padding: 20px; color: #f5d98b;">
                <i class="fas fa-external-link-alt" style="font-size: 45px; margin-bottom: 20px; display:block;"></i>
                <h3 style="margin-bottom: 15px;">الانتقال إلى بوابة الحجز</h3>
                <p style="margin-bottom: 25px; line-height: 1.6;">لضمان حجز آمن ورسمي، سيتم فتح موقع المتحف المصري الكبير في نافذة جديدة.</p>
                <a href="${bookingUrl}" target="_blank" class="nav-btn active" 
                   style="display: inline-block; text-decoration: none; padding: 12px 30px; font-weight: bold; width:auto;">
                   ذهاب إلى صفحة الحجز الآن
                </a>
            </div>
        `;
        showGameArea("بوابة حجز التذاكر الرسمية 🎫", bookingNoticeHTML);
    };

    // ربط زر الحجز (موجود في الهيدر)
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-game-target="official-booking"]');
        if (btn) {
            e.preventDefault();
            startOfficialBooking();
        }

        // إغلاق المودال
        if (e.target === modal || e.target === closeBtn) {
            modal.classList.add('hidden');
        }
    });

    // 2. أزرار التنقل (الجولة، الخريطة، التاريخ)
    const fastTourBtn = document.getElementById('fast-tour-btn');
    const mapBtn = document.getElementById('map-btn');
    const historyBtn = document.getElementById('history-btn');

    if (fastTourBtn) fastTourBtn.onclick = () => window.location.href = 'quick-tour.html';
    if (mapBtn) mapBtn.onclick = () => window.location.href = 'map.html';
    if (historyBtn) historyBtn.onclick = () => window.location.href = 'history-explorer.html';

    // 3. تأثيرات الكروت
    document.querySelectorAll('.tourist-card').forEach(card => {
        card.onmouseenter = () => {
            card.style.transform = "translateY(-8px)";
            card.style.boxShadow = "0 0 18px #f5d98b";
        };
        card.onmouseleave = () => {
            card.style.transform = "translateY(0)";
            card.style.boxShadow = "0 0 12px rgba(0,0,0,0.5)";
        };
    });
});