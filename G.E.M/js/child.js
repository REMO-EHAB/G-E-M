document.addEventListener('DOMContentLoaded', () => {
    // 1. تعريف العناصر الأساسية
    const modal = document.getElementById('info-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');

    // 2. بيانات متحف الطفل
    const childMuseumData = {
        title: "مرحباً بك في متحف الطفل! 🧒🎨",
        content: `
            <div style="text-align: center; color: #fff;">
                <img src="../img/kidmus.webp" style="width: 100%; border-radius: 15px; margin-bottom: 20px; border: 2px solid #f5d98b;">
                <p style="font-size: 18px; line-height: 1.8; margin-bottom: 15px;">
                    هل تعلم أن هناك مكاناً سحرياً داخل المتحف المصري الكبير صُمم خصيصاً لك؟ 
                </p>
                <ul style="text-align: right; list-style: none; padding: 0;">
                    <li style="margin-bottom: 10px;">🌟 <b>جرب بنفسك:</b> استخدم التكنولوجيا الحديثة لتجربة التنقيب عن الآثار.</li>
                    <li style="margin-bottom: 10px;">🎨 <b>العب وتعلم:</b> ورش عمل لصناعة الفخار والكتابة الهيروغليفية.</li>
                    <li style="margin-bottom: 10px;">👓 <b>نظارات الواقع الافتراضي:</b> سافر عبر الزمن وشاهد الملك توت وهو طفل مثلك!</li>
                </ul>
                <div style="margin-top: 20px; padding: 10px; background: rgba(245, 217, 139, 0.1); border-radius: 10px;">
                    <p style="color: #f5d98b; font-weight: bold;">مكان القاعة: الدور الأرضي بجوار البهو العظيم</p>
                </div>
            </div>
        `
    };

    // 3. دالة الحجز الرسمي
    const startOfficialBooking = () => {
        const bookingUrl = "https://www.visit-gem.com/ar/AdmissionTkt";
        modalTitle.innerHTML = "🎟️ بوابة الحجز الرسمية";
        modalBody.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <i class="fas fa-external-link-alt" style="font-size: 50px; color: #f5d98b; margin-bottom: 20px;"></i>
                <p style="font-size: 18px; margin-bottom: 25px; line-height: 1.6; color: #fff;">
                    لضمان حجز آمن، سيتم توجيهك الآن إلى بوابة الحجز الرسمية الخاصة بالمتحف المصري الكبير.
                </p>
                <a href="${bookingUrl}" target="_blank" class="child-btn" 
                   style="display: inline-block; text-decoration: none; padding: 15px 40px; font-size: 20px; background: #f5d98b; color: #000; border-radius: 50px; font-weight: bold;">
                    اذهب للحجز الآن
                </a>
            </div>
        `;
        modal.classList.remove('hidden');
    };

    // 4. مستمع الأحداث الموحد لكل الضغطات في الصفحة
    document.addEventListener('click', (e) => {

        // أ- زرار حجز التذاكر
        if (e.target.closest('[data-game-target="official-booking"]')) {
            e.preventDefault();
            startOfficialBooking();
        }

        // ب- زرار "اكتشف القاعة" (متحف الطفل)
        const openModalBtn = e.target.closest('.open-modal-btn');
        if (openModalBtn) {
            const target = openModalBtn.getAttribute('data-modal-target');
            if (target === 'child-museum') {
                modalTitle.innerHTML = childMuseumData.title;
                modalBody.innerHTML = childMuseumData.content;
                modal.classList.remove('hidden');
            }
        }

        // ج- إغلاق المودال
        if (e.target.classList.contains('close-btn') || e.target === modal) {
            modal.classList.add('hidden');
        }

        // د- أزرار التنقل بين الصفحات
        const linkBtn = e.target.closest('.card-link-btn');
        if (linkBtn) {
            const cardLinks = {
                'adventure-link': 'child-adventure.html',
                'lessons-link': 'child-lessons.html',
                'activities-link': 'child-activities.html'
            };
            const target = linkBtn.getAttribute('data-link-target');
            if (cardLinks[target]) window.location.href = cardLinks[target];
        }
    });
});