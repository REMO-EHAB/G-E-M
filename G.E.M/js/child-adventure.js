document.addEventListener('DOMContentLoaded', () => {

    // ================= 1. بيانات المحتوى التعليمي المُركزة على GEM =================
    // (المعلومات التي ستظهر في النافذة المنبثقة عند النقر على بطاقات الاكتشاف)

    const discoveryData = {
        ramses: {
            title: "تمثال رمسيس: بطل القاعة الكبرى 🏛️",
            content: `
                <p>تمثال رمسيس الثاني العملاق هو أول شيء تراه عندما تدخل المتحف المصري الكبير. يبلغ وزنه **83 طناً**!</p>
                <p><strong>حقيقة مدهشة:</strong> هذا التمثال يبلغ عمره أكثر من **3200 عام**. تم نقله من الميدان في القاهرة إلى المتحف في عملية ضخمة ومثيرة! </p>
                <p>قف بجانب التمثال وحاول أن تخمن: كم طفل يجب أن يقف فوق بعضه ليصل إلى رأسه؟</p>
            `
        },
        tut: {
            title: "كنوز الملك الذهبي: عرض حصري! 🌟",
            content: `
                <p>المتحف المصري الكبير هو المكان الوحيد في العالم الذي يعرض **كل مقتنيات الملك توت عنخ آمون مجتمعة** لأول مرة منذ اكتشافها. إنها حوالي 5000 قطعة!</p>
                <p><strong>ماذا سترى؟</strong> التوابيت الذهبية، والعجلات الحربية التي كان يقودها، وحتى حذاءه المذهب! كل قطعة تحكي قصة.</p>
                <p>ابحث عن **قاعة توت عنخ آمون** المخصصة بالكامل لمقتنياته. </p>
            `
        },
        pyramids: {
            title: "الدرج العظيم: بوابتك للأهرامات 👣",
            content: `
                <p>هل تعلم أن المتحف المصري الكبير مصمم ليكون بوابتك لرؤية الأهرامات؟</p>
                <p><strong>الدرج العظيم (Grand Staircase):</strong> هذا الدرج الضخم ليس مجرد سلم، بل هو قاعة عرض! تمتلئ جدرانه بتمائيل ملكية ضخمة تروي قصة التاريخ وصولًا للأهرامات التي تراها من نافذته.</p>
                <p>ركز على التماثيل الموجودة على الدرج، كل تمثال يمثل ملكًا مهمًا في تاريخ مصر القديمة. </p>
            `
        },
        fashion: {
            title: "قاعة التماثيل الملكية: قصص النحت 🗿",
            content: `
                <p>في المتحف، سترى تماثيل نحتها الفنانون القدامى بعناية فائقة. بعضها مصنوع من حجر الجرانيت الصلب، وبعضها من الحجر الجيري الناعم.</p>
                <p><strong>لاحظ التفاصيل:</strong> لاحظ تماثيل الملك خفرع والملك منكاورع. كيف يبدون أقوياء وواقفين بثبات؟ هذه التماثيل تُظهر ملابسهم، وشكلهم، وحتى تسريحات شعرهم القديمة.</p>
                <p>كل تمثال في هذه القاعة يمثل تحفة فنية تستحق الاكتشاف.</p>
            `
        }
    };

    // ================= 2. وظائف النافذة المنبثقة (Modal Logic) =================

    const modal = document.getElementById('info-modal');
    // ملاحظة: النافذة المنبثقة هنا تستخدم الـ ID 'info-modal' كما هو في الـ HTML لصفحة Adventure
    const closeBtn = document.querySelector('.close-btn');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const discoveryButtons = document.querySelectorAll('.discovery-btn');

    // وظيفة إظهار الـ Modal
    const showModal = (data) => {
        modalTitle.innerHTML = data.title;
        modalBody.innerHTML = data.content;
        modal.classList.remove('hidden');
    };

    // وظيفة إغلاق الـ Modal
    const hideModal = () => {
        modal.classList.add('hidden');
        modalTitle.innerHTML = '';
        modalBody.innerHTML = '';
    };

    // ربط أزرار الاكتشاف بفتح الـ Modal
    discoveryButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const targetKey = e.currentTarget.getAttribute('data-info-target');
            if (discoveryData[targetKey]) {
                console.log(`--- فتح معلومات عن: ${targetKey} ---`);
                showModal(discoveryData[targetKey]);
            }
        });
    });

    // إغلاق الـ Modal عند الضغط على X
    if (closeBtn) {
        closeBtn.addEventListener('click', hideModal);
    }

    // إغلاق الـ Modal عند الضغط خارجها
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            hideModal();
        }
    });

    // ================= 3. وظيفة زر العودة (Header Button) =================

    const backButton = document.getElementById('back-to-child-btn');
    if (backButton) {
        backButton.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('--- تنقل: العودة لصفحة الطفل الرئيسية ---');
            // التوجيه إلى صفحة الطفل الرئيسية
            window.location.href = 'child.html';
        });
    }

});