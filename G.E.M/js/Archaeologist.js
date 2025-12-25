document.addEventListener('DOMContentLoaded', () => {

    // ================= ELEMENTS =================
    const modal = document.getElementById('info-modal');
    const mTitle = document.getElementById('modal-title');
    const mBody = document.getElementById('modal-body');

    // ================= 1. وظيفة الحجز الرسمي المحدثة =================
    // ملاحظة: استبدلنا الـ iframe برابط مباشر داخل المودال لتجنب الـ Refused Connect
    const startOfficialBooking = () => {
        const bookingUrl = "https://www.visit-gem.com/ar/AdmissionTkt";
        const bookingHTML = `
            <div style="text-align: center; padding: 30px; color: #f5d98b;">
                <i class="fas fa-external-link-alt" style="font-size: 50px; margin-bottom: 20px;"></i>
                <h3 style="margin-bottom: 15px;">الانتقال لبوابة الحجز الرسمية</h3>
                <p style="margin-bottom: 25px; line-height: 1.6;">لضمان حجز آمن ورسمي، سيتم توجيهك الآن إلى موقع المتحف المصري الكبير في نافذة جديدة.</p>
                <a href="${bookingUrl}" target="_blank" class="child-btn" 
                   style="display: inline-block; text-decoration: none; background: #f5d98b; color: #000; padding: 15px 35px; border-radius: 8px; font-weight: bold; font-size: 18px;">
                   اذهب للحجز الآن
                </a>
                <p style="margin-top: 20px; font-size: 12px; opacity: 0.7;">* يمكنك العودة لمواصلة مغامرتك بعد الانتهاء.</p>
            </div>
        `;

        mTitle.innerHTML = "بوابة حجز التذاكر 🎫";
        mBody.innerHTML = bookingHTML;
        modal.classList.remove('hidden');
    };

    // ================= 2. وظيفة التحكم في المربع الحواري =================
    const toggleModal = (data = null) => {
        if (data) {
            mTitle.innerHTML = data.title;
            mBody.innerHTML = data.content;
            modal.classList.remove('hidden');
        } else {
            modal.classList.add('hidden');
            mBody.innerHTML = ""; // تنظيف المحتوى عند الإغلاق
        }
    };

    // ================= 3. نظام إدارة الضغطات الذكي =================
    document.addEventListener('click', (e) => {

        // أ- فحص زر الحجز الرسمي (سواء في الهيدر أو البطاقات)
        const bookingBtn = e.target.closest('[data-game-target="official-booking"]');
        if (bookingBtn) {
            e.preventDefault();
            startOfficialBooking();
            return;
        }

        // ب- أزرار التنقل لصفحات (التنقيب، البرديات، الخريطة، المختبر)
        const btn = e.target.closest('.artifact-btn');
        if (btn) {
            const card = btn.closest('.artifact-card');
            const title = card.querySelector('h3, h2').textContent.trim();

            if (title.includes('التنقيب')) {
                window.location.href = 'digging.html';
            }
            else if (title.includes('البرديات')) {
                window.location.href = 'papyri.html';
            }
            else if (title.includes('خريطة')) {
                window.location.href = 'map.html';
            }
            else if (title.includes('مختبر')) {
                window.location.href = 'lab.html';
            }
            return;
        }

        // ج- إغلاق المربع الحواري (X أو الضغط خارج الصندوق)
        if (e.target.classList.contains('close-btn') || e.target === modal) {
            toggleModal();
        }
    });

    // ================= 4. تأثيرات أيقونات الأدوات =================
    document.querySelectorAll('.tool-icon-item').forEach(icon => {
        icon.style.transition = "transform 0.3s ease"; // ضمان النعومة
        icon.addEventListener('mouseenter', () => {
            icon.style.transform = 'translateY(-5px) scale(1.1)';
        });
        icon.addEventListener('mouseleave', () => {
            icon.style.transform = 'translateY(0) scale(1)';
        });
    });

    console.log("🚀 نظام عالم الآثار جاهز وتم تحديث روابط الحجز!");
});