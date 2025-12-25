// بيانات القاعات
const hallData = {
    'obelisk': {
        title: "ساحة المسلة المعلقة",
        desc: "أول مسلة معلقة في العالم! تم تصميمها بحيث تسمح للزائر بالوقوف تحتها ورؤية 'خرطوش' الملك رمسيس الثاني المحفور في قاعدتها.",
        highlights: ["نقوش القاعدة", "هندسة التعليق", "مسلة رمسيس الثاني"]
    },
    'atrium': {
        title: "البهو العظيم (Atrium)",
        desc: "نقطة اللقاء المركزية، حيث يستقبلك تمثال رمسيس الثاني العملاق (الذي يزن 83 طناً).",
        highlights: ["تمثال رمسيس الثاني", "عمود مرنبتاح", "تماثيل سنوسرت"]
    },
    'staircase': {
        title: "الدرج العظيم (Grand Staircase)",
        desc: "ممشى مهيب يرتفع فوقه 60 تمثالاً ملكياً ضخماً، مصنفين حسب الهيئة الملكية.",
        highlights: ["تماثيل سيتي الأول", "الملوك والآلهة", "رحلة الخلود"]
    },
    'tut': {
        title: "كنوز الملك توت عنخ آمون",
        desc: "جناح يمتد على مساحة 7500 متر مربع، يعرض مقتنيات المقبرة بالكامل لأول مرة.",
        highlights: ["القناع الذهبي", "التوابيت الملكية", "العجلات الحربية"]
    },
    'main_halls': {
        title: "قاعات العرض الرئيسية",
        desc: "مجموعة من 12 قاعة منظمة وفق تسلسل زمني من عصر الأهرامات إلى العصر الروماني.",
        highlights: ["عصور الأسرات", "تطور الفن", "الحياة اليومية"]
    },
    'boats': {
        title: "متحف مراكب خوفو",
        desc: "مبنى مجهز لحماية مركب الشمس التي يبلغ عمرها 4500 عام.",
        highlights: ["مركب خوفو الأولى", "أدوات الملاحة", "تقنيات الترميم"]
    },
    'kids': {
        title: "متحف الطفل والتعليم",
        desc: "مساحة مخصصة للجيل القادم تستخدم التكنولوجيا الحديثة لتبسيط التاريخ.",
        highlights: ["محاكاة التنقيب", "الواقع الافتراضي", "ورش العمل"]
    }
};

// وظيفة فتح نافذة القاعة
function openHall(id) {
    const modal = document.getElementById('unified-modal');
    const loader = document.getElementById('modal-loader');
    const hall = hallData[id];

    if (hall) {
        loader.innerHTML = `
            <h2 style="color: #f5d98b; margin-bottom: 20px; font-size: 2rem;">${hall.title}</h2>
            <p style="color: #fff; line-height: 1.8; font-size: 1.1rem; margin-bottom: 25px;">${hall.desc}</p>
            <div style="background: rgba(245, 217, 139, 0.1); padding: 15px; border-radius: 10px;">
                <h4 style="color: #f5d98b; margin-bottom: 10px;">أبرز المعروضات:</h4>
                <ul style="list-style: none; padding: 0; color: #ddd; display: flex; gap: 10px; flex-wrap: wrap; justify-content: center;">
                    ${hall.highlights.map(h => `<li style="background: rgba(255,255,255,0.1); padding: 5px 15px; border-radius: 20px;">${h}</li>`).join('')}
                </ul>
            </div>
        `;
        modal.classList.add('active');
    }
}

// وظيفة فتح نافذة حجز التذاكر
function openBookingModal() {
    const modal = document.getElementById('unified-modal');
    const loader = document.getElementById('modal-loader');
    const bookingUrl = "https://www.visit-gem.com/ar/AdmissionTkt";

    loader.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <h2 style="color: #f5d98b; margin-bottom: 20px;">🎟️ بوابة حجز التذاكر</h2>
            <i class="fas fa-ticket-alt" style="font-size: 50px; color: #f5d98b; margin-bottom: 20px;"></i>
            <p style="color: #fff; font-size: 18px; margin-bottom: 25px; line-height: 1.6;">
                سيتم توجيهك الآن إلى الموقع الرسمي للمتحف المصري الكبير لإتمام عملية الحجز بأمان.
            </p>
            <a href="${bookingUrl}" target="_blank" 
               style="display: inline-block; background: #f5d98b; color: #000; padding: 15px 40px; border-radius: 50px; text-decoration: none; font-weight: bold; font-size: 1.1rem;">
               اذهب للحجز الآن
            </a>
        </div>
    `;
    modal.classList.add('active');
}

// وظيفة إغلاق المودال
function closeHall() {
    document.getElementById('unified-modal').classList.remove('active');
}

// تشغيل الأحداث عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    // ربط زر الحجز
    const bookingBtn = document.querySelector('[data-game-target="official-booking"]');
    if (bookingBtn) {
        bookingBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openBookingModal();
        });
    }

    // إغلاق المودال عند الضغط خارج المحتوى
    window.onclick = function (event) {
        const modal = document.getElementById('unified-modal');
        if (event.target == modal) closeHall();
    };
});