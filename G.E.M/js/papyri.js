document.addEventListener('DOMContentLoaded', () => {
    const draggables = document.querySelectorAll('.drag-item');
    const dropZones = document.querySelectorAll('.drop-zone');
    const successScreen = document.getElementById('papyri-success'); // الربط مع شاشة النجاح

    let solvedCount = 0; // العداد

    draggables.forEach(item => {
        item.addEventListener('dragstart', (e) => {
            item.classList.add('dragging');
            e.dataTransfer.setData('text', item.getAttribute('data-match'));
        });

        item.addEventListener('dragend', () => {
            item.classList.remove('dragging');
        });
    });

    dropZones.forEach(zone => {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            zone.style.background = "rgba(245, 217, 139, 0.3)";
        });

        zone.addEventListener('dragleave', () => {
            zone.style.background = "rgba(0,0,0,0.05)";
        });

        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            const draggedData = e.dataTransfer.getData('text');
            const zoneData = zone.getAttribute('data-symbol');

            if (draggedData === zoneData) {
                // لو السحب صح
                zone.style.background = "#d4edda";
                zone.style.borderColor = "#28a745";
                zone.innerHTML = `<span style="font-size: 35px;">✅</span><div class="label" style="color: #155724;">تمت المطابقة</div>`;

                // إخفاء الكلمة اللي اتسحبت
                const originalItem = document.querySelector(`.drag-item[data-match="${draggedData}"]`);
                if (originalItem) originalItem.style.visibility = "hidden";

                solvedCount++; // زود العداد

                // التأكد من الفوز
                if (solvedCount === 3) {
                    setTimeout(() => {
                        successScreen.classList.remove('hidden'); // إظهار الشاشة
                    }, 500);
                }
            } else {
                // لو غلط
                zone.style.background = "#f8d7da";
                setTimeout(() => {
                    zone.style.background = "rgba(0,0,0,0.05)";
                }, 500);
            }
        });
    });
});