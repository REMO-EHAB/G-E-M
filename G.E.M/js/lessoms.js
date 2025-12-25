document.addEventListener('DOMContentLoaded', () => {

    // ================= 1. بيانات الحقائق التعليمية المُركزة على GEM =================
    // (المعلومات التي ستظهر في النافذة المنبثقة عند النقر على بطاقات الحقائق)

    const lessonData = {
        sphinx: {
            title: "أبو الهول: حارسة المتحف الكبير 🦁",
            content: `
                <p>بالرغم من أن تمثال أبو الهول الكبير يقع في منطقة الأهرامات، إلا أن المتحف المصري الكبير يضم قاعة مخصصة لتاريخ وتفاصيل أبو الهول.</p>
                <p><strong>حقيقة مثيرة:</strong> هناك تمثال صغير لأبو الهول مصنوع من الكوارتزيت يُعرض داخل المتحف، ويُظهر دقة النحت المصري القديم في تفاصيل وجهه الهادئ. ابحث عنه لتراه عن قرب!</p>
                <p>المتحف يعرض أيضًا تمثالًا ضخمًا لأبو الهول المصنوع من الحجر الجيري، وهو دليل على شهرة هذا المخلوق الأسطوري.</p>
            `
        },
        mummies: {
            title: "سر التحنيط: كيف سافروا عبر الزمن؟ ⏳",
            content: `
                <p>المتحف المصري الكبير يخصص معرضًا فريدًا لعملية التحنيط. هنا سترى كيف كان المصريون يحافظون على أجساد ملوكهم وملكاتهم.</p>
                <p><strong>شيء جديد ستعرفه:</strong> في صالات المتحف، يمكنك أن ترى الأدوات التي استخدمها الأطباء والكهنة في عملية التحنيط، وبعض التوابيت التي كانت تحمل المومياوات.</p>
                <p>التوابيت نفسها تُعد تحفًا فنية، مزينة بالنقوش والرسومات الملونة لحماية المتوفى.</p>
            `
        },
        hieroglyphs: {
            title: "لغة الصور: إقرأ المتحف! 📖",
            content: `
                <p>في كل مكان في المتحف، سترى نقوشًا هيروغليفية على التماثيل والجدران والبرديات. هذه النقوش هي قصصهم ورسائلهم إلينا.</p>
                <p><strong>تعلم قراءة اسمك:</strong> هل تعلم أن هناك جزءًا في المتحف يعلمك كيف تكتب اسمك باللغة الهيروغليفية؟ ابحث عن العلامات التي تشبه الحروف الهجائية.</p>
                <p>المتحف يضم مجموعة رائعة من البرديات القديمة المكتوبة بالهيروغليفية، وهي تحمل قصصًا عن الحياة اليومية والاحتفالات.</p>
            `
        },
        nile: {
            title: "المعرض الخاص بالسفن النيلية 🚢",
            content: `
                <p>المتحف المصري الكبير يسلط الضوء على أهمية نهر النيل في بناء الحضارة المصرية، من خلال معروضات السفن ونماذج للقوارب.</p>
                <p><strong>سفن خوفو:</strong> المتحف يعرض واحدة من أقدم وأكبر السفن في التاريخ وهي "سفينة خوفو" المُكتشفة بالقرب من الأهرامات. هذه السفينة تُظهر مهارة المصريين في بناء المراكب الكبيرة.</p>
                <p>تخيل نفسك قائد سفينة تسير عبر النيل محملة بالكنوز والتماثيل لنقلها إلى المعابد!</p>
            `
        }
    };

    // ================= 2. وظائف النافذة المنبثقة (Modal Logic) =================

    const modal = document.getElementById('lesson-modal');
    // ملاحظة: النافذة المنبثقة هنا تستخدم الـ ID 'lesson-modal' كما هو في الـ HTML لصفحة Lessons
    const closeBtn = document.querySelector('.close-btn');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const readButtons = document.querySelectorAll('.read-btn'); // الأزرار داخل البطاقات

    // وظيفة إظهار الـ Modal وملئها بالبيانات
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

    // ربط أزرار "اقرأ الحقيقة" بفتح الـ Modal
    readButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // الوصول إلى العنصر الأب (lesson-card) للحصول على مفتاح الدرس
            const lessonCard = e.currentTarget.closest('.lesson-card');
            if (lessonCard) {
                const targetKey = lessonCard.getAttribute('data-lesson');
                if (lessonData[targetKey]) {
                    console.log(`--- فتح حقيقة عن: ${targetKey} ---`);
                    showModal(lessonData[targetKey]);
                }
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