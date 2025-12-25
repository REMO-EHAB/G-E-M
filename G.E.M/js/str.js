// ---------------------------
//        BUTTON ACTIONS
// ---------------------------

// زر الرجوع للصفحة الرئيسية
document.getElementById("back-home-button").addEventListener("click", function () {
    window.location.href = "../index.html"; // غيره لرابط صفحتك الرئيسية
});

// اختيار شخصية الطفل
document.getElementById("choose-child").addEventListener("click", function () {
    alert("🚀 ستبدأ الآن رحلة الطفل داخل المتحف!");
    window.location.href = "child.html";
});

// اختيار شخصية السائح
document.getElementById("choose-tourist").addEventListener("click", function () {
    alert("🌍 ستبدأ الآن تجربة السائح داخل المتحف!");
    window.location.href = "tourist.html";
});

// اختيار شخصية عالم الآثار
document.getElementById("choose-archaeologist").addEventListener("click", function () {
    alert("🔍 ستبدأ الآن رحلة عالم الآثار!");
    window.location.href = "archaeologist.html";
});


// ---------------------------
//    3D Hover Effect on Cards
// ---------------------------

const cards = document.querySelectorAll(".role-card");

cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
        let rect = card.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;

        let rotateY = ((x / rect.width) - 0.5) * 10;
        let rotateX = ((y / rect.height) - 0.5) * -10;

        card.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateY(0) rotateX(0)";
    });
});
