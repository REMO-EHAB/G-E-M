document.addEventListener('DOMContentLoaded', () => {

    // ================= 1. العناصر الأساسية (DOM) =================
    const gameContainer = document.getElementById('game-container');
    const gameTitle = document.getElementById('game-title');
    const gameContent = document.getElementById('game-content');
    const stopGameBtn = document.getElementById('stop-game-btn');
    const activitiesGrid = document.querySelector('.activities-grid');
    const startGameButtons = document.querySelectorAll('.start-game-btn');

    // ألوان الحالة
    const SUCCESS_COLOR = '#2ECC71';
    const ERROR_COLOR = '#E74C3C';
    const GOLD_COLOR = '#f5d98b';

    // خريطة الهيروغليفية
    const hieroglyphMap = {
        'أ': '𓄿', 'ب': '𓃹', 'ت': '𓏏', 'ث': '𓆇', 'ج': '𓆓', 'ح': '𓎛', 'خ': '𓎘',
        'د': '𓂝', 'ذ': '𓆑', 'ر': '𓂋', 'ز': '𓋴', 'س': '𓋴', 'ش': '𓈙', 'ص': '𓊃',
        'ض': '𓋸', 'ط': '𓏲', 'ظ': '𓊏', 'ع': '𓂝', 'غ': '𓎼', 'ف': '𓆑', 'ق': '𓎺',
        'ك': '𓎡', 'ل': '𓄡', 'م': '𓅓', 'ن': '𓈖', 'ه': '𓉔', 'و': '𓅱', 'ي': '𓇋', ' ': '  '
    };

    // ================= 2. وظائف التحكم العامة =================
    const showGameArea = (title, contentHTML) => {
        activitiesGrid.classList.add('hidden');
        gameTitle.textContent = title;
        gameContent.innerHTML = contentHTML;
        gameContainer.classList.remove('hidden');
        stopGameBtn.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const hideGameArea = () => {
        gameContainer.classList.add('hidden');
        activitiesGrid.classList.remove('hidden');
        gameContent.innerHTML = '';
        stopGameBtn.style.display = 'none';
    };

    stopGameBtn.onclick = hideGameArea;

    // ================= 3. منطق لعبة الذاكرة (Memory Game) =================
    let flippedCards = [];
    let lockBoard = false;

    const startGameMemory = () => {
        const assets = ['🏺', '👑', '🗿', '📜', '🏺', '👑', '🗿', '📜'];
        assets.sort(() => Math.random() - 0.5);

        let cardsHTML = `<div class="memory-grid" style="display:grid; grid-template-columns:repeat(4, 1fr); gap:15px; max-width:400px; margin:auto;">`;
        assets.forEach(asset => {
            cardsHTML += `<div class="memory-card" data-asset="${asset}" 
                style="height:80px; background:${GOLD_COLOR}; color:#000; display:flex; align-items:center; justify-content:center; font-size:30px; cursor:pointer; border-radius:8px; font-weight:bold;">?</div>`;
        });
        cardsHTML += `</div>`;

        showGameArea("لعبة الذاكرة الفرعونية 🧠", cardsHTML);

        document.querySelectorAll('.memory-card').forEach(card => {
            card.onclick = (e) => {
                const el = e.currentTarget;
                if (lockBoard || el.classList.contains('matched') || flippedCards.includes(el)) return;

                el.textContent = el.dataset.asset;
                el.style.background = "#fff";
                flippedCards.push(el);

                if (flippedCards.length === 2) {
                    lockBoard = true;
                    const isMatch = flippedCards[0].dataset.asset === flippedCards[1].dataset.asset;

                    setTimeout(() => {
                        if (isMatch) {
                            flippedCards.forEach(c => {
                                c.classList.add('matched');
                                c.style.visibility = "hidden";
                            });
                        } else {
                            flippedCards.forEach(c => {
                                c.textContent = "?";
                                c.style.background = GOLD_COLOR;
                            });
                        }
                        flippedCards = [];
                        lockBoard = false;
                        if (document.querySelectorAll('.memory-card:not(.matched)').length === 0) {
                            gameContent.innerHTML = `<h2 style="color:${SUCCESS_COLOR}">أحسنت! لقد وجدت كل الأزواج! 🎉</h2>`;
                        }
                    }, 800);
                }
            };
        });
    };

    // ================= 4. منطق المسابقة (Quiz Game) =================
    const startGameQuiz = () => {
        const questions = [
            { q: "من بنى الهرم الأكبر؟", a: ["خوفو", "خفرع", "منقرع"], correct: "خوفو" },
            { q: "ما هي لغة المصريين القدماء؟", a: ["العربية", "الهيروغليفية", "الإنجليزية"], correct: "الهيروغليفية" }
        ];
        let index = 0;
        let score = 0;

        const renderQ = () => {
            if (index >= questions.length) {
                showGameArea("النتيجة", `<h2>حصلت على ${score} من ${questions.length}</h2>`);
                return;
            }
            const current = questions[index];
            let html = `<p style="font-size:20px; margin-bottom:20px;">${current.q}</p>`;
            current.a.forEach(opt => {
                html += `<button class="child-btn quiz-opt" style="display:block; width:100%; margin:10px 0; background:#333; color:${GOLD_COLOR}; border:1px solid ${GOLD_COLOR};">${opt}</button>`;
            });
            gameContent.innerHTML = html;

            document.querySelectorAll('.quiz-opt').forEach(btn => {
                btn.onclick = () => {
                    if (btn.textContent === current.correct) {
                        score++;
                        btn.style.background = SUCCESS_COLOR;
                    } else {
                        btn.style.background = ERROR_COLOR;
                    }
                    setTimeout(() => { index++; renderQ(); }, 1000);
                };
            });
        };
        showGameArea("مسابقة المعلومات 🧐", "");
        renderQ();
    };

    // ================= 5. منطق مترجم الهيروغليفية =================
    const startHieroglyphs = () => {
        const html = `
            <div class="hiero-ui">
                <input type="text" id="h-in" placeholder="اكتب اسمك هنا..." 
                    style="width:90%; padding:15px; font-size:20px; text-align:center; border-radius:10px; border:2px solid ${GOLD_COLOR}; background:#000; color:#fff;">
                <div id="h-out" style="font-size:60px; margin-top:30px; min-height:100px; color:${GOLD_COLOR}; word-wrap:break-word;"></div>
            </div>`;
        showGameArea("مترجم الهيروغليفية 📜", html);

        const input = document.getElementById('h-in');
        const output = document.getElementById('h-out');

        input.oninput = () => {
            let res = '';
            for (let char of input.value) {
                res += hieroglyphMap[char.toLowerCase()] || '';
            }
            output.textContent = res;
        };
    };

    // ================= 6. لعبة التصنيف (Sort Game) =================
    const startGameSort = () => {
        const items = [
            { n: 'خنجر 🗡️', c: 'w' }, { n: 'قلادة 💍', c: 'j' }, { n: 'سيف ⚔️', c: 'w' }
        ];
        let currentItem = 0;

        const renderSort = () => {
            if (currentItem >= items.length) {
                gameContent.innerHTML = `<h2>رائع! تم تصنيف كل الكنوز! 📦</h2>`;
                return;
            }
            gameContent.innerHTML = `
                <div style="font-size:40px; margin-bottom:30px; background:#fff; color:#000; padding:20px; border-radius:15px; display:inline-block;">${items[currentItem].n}</div>
                <div style="display:flex; gap:20px; justify-content:center;">
                    <button class="child-btn s-btn" data-c="w">🛡️ أسلحة</button>
                    <button class="child-btn s-btn" data-c="j">💍 مجوهرات</button>
                </div>`;

            document.querySelectorAll('.s-btn').forEach(b => {
                b.onclick = () => {
                    if (b.dataset.c === items[currentItem].c) {
                        currentItem++;
                        renderSort();
                    } else {
                        b.style.background = ERROR_COLOR;
                        setTimeout(() => b.style.background = "", 500);
                    }
                };
            });
        };
        showGameArea("تصنيف الكنوز 📦", "");
        renderSort();
    };

    // ================= 7. تشغيل الأزرار =================
    startGameButtons.forEach(btn => {
        btn.onclick = () => {
            const type = btn.getAttribute('data-game-target');
            if (type === 'memory') startGameMemory();
            if (type === 'quiz') startGameQuiz();
            if (type === 'hieroglyphs') startHieroglyphs();
            if (type === 'sort') startGameSort();
        };
    });
});