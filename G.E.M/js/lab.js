document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('info-modal');
    const contentArea = document.getElementById('modal-content-area');
    const laser = document.getElementById('laser-line');
    const artifact = document.getElementById('main-artifact');
    const statusText = document.getElementById('lab-status');

    const tutResults = {
        "scanner": {
            title: "🔵 فحص الكتلة الذهبية",
            html: "<p>النتيجة: ذهب خالص عيار 22.</p><p>الوزن: 10.23 كجم.</p>"
        },
        "xray": {
            title: "🔴 نتائج الأشعة السينية",
            html: "<p>⚠️ كشف تقني: وجه القناع ملحوم ببراعة في غطاء الرأس، مما يوحي بدقة صناعة الأسرة 18.</p>"
        },
        "stones": {
            title: "🟢 تقرير الأحجار الكريمة",
            html: "<p>الأحجار المكتشفة: لازورد، فيروز، وعقيق أحمر.</p>"
        }
    };

    document.querySelectorAll('.tech-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tech = btn.getAttribute('data-tech');
            const data = tutResults[tech];

            // تأثير الفحص البصري
            statusText.innerText = "جاري التحليل...";
            laser.style.display = "block";
            artifact.style.filter = "grayscale(0) brightness(1.2)";

            setTimeout(() => {
                contentArea.innerHTML = `
                    <h2 style="color:var(--gold); margin-bottom:15px;">${data.title}</h2>
                    <div style="text-align:right;">${data.html}</div>
                    <button class="artifact-btn" id="close-modal-inner" style="margin-top:20px;">تأكيد القراءة</button>
                `;
                modal.classList.remove('hidden');
                laser.style.display = "none";
                statusText.innerText = "اكتمل الفحص ✅";
            }, 1500);
        });
    });

    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('close-btn') || e.target.id === 'close-modal-inner' || e.target === modal) {
            modal.classList.add('hidden');
        }
    });
});