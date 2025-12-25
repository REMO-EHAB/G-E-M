// ==========================================================
// 1) DOM ELEMENTS
// ==========================================================
const artifactButtons = document.querySelectorAll('[id^="artifact-btn-"]');
const modals = document.querySelectorAll('.modal-artifact');
const closeButtons = document.querySelectorAll('.modal-close-artifact');

// ==========================================================
// 2) OPEN MODAL EVENT
// ==========================================================
artifactButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        // افتح الـ Modal الخاص بالزر الحالي
        modals[index].style.display = 'flex';
    });
});

// ==========================================================
// 3) CLOSE MODAL EVENT
// ==========================================================
closeButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        modals[index].style.display = 'none';
    });
});

// ==========================================================
// 4) CLOSE MODAL IF CLICK OUTSIDE CONTENT
// ==========================================================
modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// ==========================================================
// 5) BACK BUTTON NAVIGATION
// ==========================================================
const backMapButton = document.getElementById('back-map-button');
if (backMapButton) {
    backMapButton.addEventListener('click', () => {
        window.location.href = 'page3.html'; // ارجع لصفحة خريطة المتحف
    });
}
