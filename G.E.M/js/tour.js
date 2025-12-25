document.addEventListener('DOMContentLoaded', () => {

    // ================= 1. بيانات القطع الأثرية الخاصة بـ GEM =================

    const artifactData = {
        "ramses": {
            title: "تمثال رمسيس الثاني العظيم 🗿",
            content: `
                <p><strong>الموقع:</strong> البهو العظيم (Grand Atrium).</p>
                <p><strong>الشرح:</strong> هذا التمثال يبلغ عمره حوالي 3200 عام. تم نقله من مكانه القديم في ميدان رمسيس إلى المتحف ليقف كحارس على مدخل القاعات. </p>
                <p style="margin-top: 10px;"><strong>لماذا هو مهم؟</strong> هو القطعة المركزية التي تحدد عظمة المتحف وتاريخ مصر القديمة.</p>
            `
        },
        "tut-full-collection": {
            title: "المجموعة الكاملة للملك الذهبي ✨",
            content: `
                <p><strong>الموقع:</strong> قاعة توت عنخ آمون.</p>
                <p><strong>الشرح:</strong> لأول مرة، سيتم عرض أكثر من 5000 قطعة أثرية من مقبرة الملك توت عنخ آمون معًا، بما في ذلك الأقنعة، التوابيت، والمجوهرات والأسلحة. تم نقل هذه القطع بعناية فائقة لعرضها هنا. </p>
                <p style="margin-top: 10px;"><strong>ماذا يميز هذا العرض؟</strong> كل الكنوز ستكون في مكان واحد، مما يعطي صورة كاملة لحياة ومقبرة الملك.</p>
            `
        },
        "solar-boat": {
            title: "سفينة خوفو (المراكب الشمسية) ⛵",
            content: `
                <p><strong>الموقع:</strong> مبنى المراكب الشمسية (بجوار المتحف).</p>
                <p><strong>الشرح:</strong> سفينة خشبية حقيقية كانت مخصصة لرحلة الملك خوفو الأبدية في السماء. تم تجميع أجزائها بعناية فائقة. يبلغ طولها حوالي 43 مترًا، وهي دليل على براعة بناء السفن المصرية.</p>
                <p style="margin-top: 10px;"><strong>مثير للاهتمام:</strong> لا يوجد فيها أي مسامير معدنية، بل تم ربط ألواحها بالحبال!</p>
            `
        },
        "grand-staircase": {
            title: "الدرج العظيم (Grand Staircase) 🏛️",
            content: `
                <p><strong>الموقع:</strong> قلب المتحف، يقود إلى القاعات الرئيسية.</p>
                <p><strong>الشرح:</strong> الدرج ليس مجرد طريق، بل هو معرض بحد ذاته. يعرض 72 قطعة أثرية ضخمة (تسمى القطع الثقيلة) بالترتيب الزمني، تبدأ من الأقدم في الأسفل وتنتهي بعصر الرومان في الأعلى. وهو مصمم ليقدم إطلالة مباشرة على أهرامات الجيزة. </p>
                <p style="margin-top: 10px;"><strong>الخلاصة:</strong> إنه رحلة تاريخية بصرية صاعدة نحو الأهرامات.</p>
            `
        }
    };

    // ================= 2. عناصر النافذة المنبثقة (Modal Setup) =================

    const modal = document.getElementById('info-modal');
    const closeBtn = document.querySelector('.close-btn');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const infoButtons = document.querySelectorAll('.artifact-info-btn');

    // ================= 3. وظائف التحكم في الـ Modal =================

    const hideModal = () => {
        modal.classList.add('hidden');
        modalTitle.innerHTML = '';
        modalBody.innerHTML = '';
    };

    const showModal = (key) => {
        const data = artifactData[key];
        if (data) {
            modalTitle.innerHTML = data.title;
            modalBody.innerHTML = data.content;
            modal.classList.remove('hidden');
        }
    };

    // ================= 4. ربط مستمعي الأحداث =================

    // أ. ربط أزرار القطع الأثرية لفتح الـ Modal
    infoButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const targetKey = e.currentTarget.getAttribute('data-info');
            if (artifactData[targetKey]) {
                showModal(targetKey);
            }
        });
    });

    // ب. ربط زر الإغلاق (X) بوظيفة الإخفاء
    if (closeBtn) {
        closeBtn.addEventListener('click', hideModal);
    }

    // ج. إغلاق الـ Modal عند الضغط خارجها
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            hideModal();
        }
    });

});