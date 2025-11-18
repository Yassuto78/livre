// -------------------------
// PAGES DU LIVRE
// -------------------------
const bookPages = [
    "Poemes/P1.png",
    "Poemes/P2.png",
    "Poemes/P3.png",
    "Poemes/P4.png",
    "Poemes/P5.png",
    "Poemes/P6.png",
    "Poemes/P7.jpg",
    "Poemes/P8.png",
    "Poemes/P9.png",
    "Poemes/P10.png"
];

// Titres pour le sommaire (tu peux les changer selon tes vrais titres)
const pageTitles = [
    "Poème 1",
    "Poème 2",
    "Poème 3",
    "Poème 4",
    "Poème 5",
    "Poème 6",
    "Poème 7",
    "Poème 8",
    "Poème 9",
    "Poème 10"
];

let currentIndex = 0;
let currentName = "Lina";
let effectsInitialized = false;

// -------------------------
// CINÉMATIQUE
// -------------------------
const cinematicMessages = [
    "Chaque histoire commence avec un prénom… ici c'etait le tien.",
    "Lina est ce que je peux te couper les cheveux ?",
    "Avant d’ouvrir ce livre… laisse-moi te dire merci.",
    "Pour toi. Parce que tu mérites plus qu’un simple poème…"
];

let cinematicIndex = 0;

// -------------------------
// INITIALISATION
// -------------------------
function initBook() {
    currentIndex = 0;
    renderBook();
    buildToc();
    initZoom();
    initHaloFollow();

    if (!effectsInitialized) {
        initSparkles();
        initPetals();
        initQuotes();
        effectsInitialized = true;
    }

    // 🔥 LANCE LA CINÉMATIQUE
    startCinematic();
}

// -------------------------
// CINÉMATIQUE + PLUME
// -------------------------
function startCinematic() {
    const overlay = document.getElementById("cinematic-overlay");
    const textEl = document.getElementById("cinematic-text");
    const plumeBox = document.getElementById("plume-container");

    overlay.classList.remove("hidden");
    plumeBox.classList.add("hidden");
    cinematicIndex = 0;

    showCinematicMessage();
}

function showCinematicMessage() {
    const textEl = document.getElementById("cinematic-text");

    // fin → plume
    if (cinematicIndex >= cinematicMessages.length) {
        textEl.classList.remove("show");
        setTimeout(() => {
            textEl.textContent = "";
            startPlumeAnimation();
        }, 600);
        return;
    }

    textEl.classList.remove("show");

    setTimeout(() => {
        textEl.textContent = cinematicMessages[cinematicIndex];
        cinematicIndex++;
        textEl.classList.add("show");

        setTimeout(showCinematicMessage, 3000);
    }, 500);
}

function startPlumeAnimation() {
    const textEl = document.getElementById("cinematic-text");
    const plumeBox = document.getElementById("plume-container");
    const nameSpan = document.getElementById("plume-name");

    plumeBox.classList.remove("hidden");
    nameSpan.textContent = "";

    const nameToWrite = currentName || "Lina";
    let idx = 0;

    const interval = setInterval(() => {
        nameSpan.textContent = nameToWrite.slice(0, idx + 1);
        idx++;

        if (idx >= nameToWrite.length) {
            clearInterval(interval);

            // attendre puis enlever overlay
            setTimeout(() => {
                const overlay = document.getElementById("cinematic-overlay");
                overlay.classList.add("hidden");
            }, 1300);
        }
    }, 180);
}

// -------------------------
// INTRO & NOM
// -------------------------
function setNameFromInput() {
    const input = document.getElementById("nameInput");
    let val = (input.value || "").trim();
    if (val === "") val = "Lina";
    currentName = val;

    const headerName = document.getElementById("nameHeader");
    const introName = document.getElementById("nameIntro");

    headerName.textContent = currentName;
    introName.textContent = currentName;
}

function startBook() {
    document.getElementById("intro-screen").classList.add("hidden");
    document.getElementById("book-wrapper").classList.remove("hidden");
    document.getElementById("controls").classList.remove("hidden");
}

// -------------------------
// RENDU DU LIVRE
// -------------------------
function renderBook() {
    const leftImg = document.getElementById("page-left");
    const rightImg = document.getElementById("page-right");

    leftImg.style.opacity = 0;
    rightImg.style.opacity = 0;

    setTimeout(() => {
        leftImg.src = bookPages[currentIndex] || "";

        if (currentIndex + 1 < bookPages.length) {
            rightImg.style.visibility = "visible";
            rightImg.src = bookPages[currentIndex + 1];
        } else {
            rightImg.style.visibility = "hidden";
            rightImg.src = "";
        }

        leftImg.style.opacity = 1;
        rightImg.style.opacity = 1;

    }, 220);

    moveBookmark();
}

// Son de page
function playSound() {
    const audio = document.getElementById("pageSound");
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {});
}

// mouvement ruban
function moveBookmark() {
    const bookmark = document.getElementById("bookmark");
    if (!bookmark) return;
    bookmark.classList.add("move");
    setTimeout(() => bookmark.classList.remove("move"), 350);
}

// -------------------------
// NAVIGATION
// -------------------------
function nextPages() {
    if (currentIndex + 2 < bookPages.length) {
        currentIndex += 2;
        pageTurnAnimation("right");
        playSound();
        renderBook();
    } else {
        showEndScreen();
    }
}

function prevPages() {
    if (currentIndex - 2 >= 0) {
        currentIndex -= 2;
        pageTurnAnimation("left");
        playSound();
        renderBook();
    }
}

function pageTurnAnimation(direction) {
    const book = document.getElementById("book");
    const cls = direction === "right" ? "turn-right" : "turn-left";

    book.classList.add(cls);
    setTimeout(() => book.classList.remove(cls), 500);
}

// Aller à une page précise
function goToPage(index) {
    if (index < 0 || index >= bookPages.length) return;

    currentIndex = index - (index % 2);
    playSound();
    renderBook();
    closeToc();
}

// -------------------------
// FULLSCREEN & MODE NUIT
// -------------------------
function toggleFullscreen() {
    const elem = document.getElementById("book-wrapper");
    if (!document.fullscreenElement) elem.requestFullscreen();
    else document.exitFullscreen();
}

function toggleNight() {
    document.body.classList.toggle("night");
}

// -------------------------
// FERMER LE LIVRE -> ACCUEIL
// -------------------------
function goHome() {
    const book = document.getElementById("book");
    book.classList.add("closing");

    setTimeout(() => {
        window.location.href = "index.html";
    }, 700);
}

// -------------------------
// SOMMAIRE
// -------------------------
function buildToc() {
    const list = document.getElementById("toc-list");
    list.innerHTML = "";

    pageTitles.forEach((title, i) => {
        const li = document.createElement("li");
        li.textContent = `${title} (page ${i + 1})`;
        li.onclick = () => goToPage(i);
        list.appendChild(li);
    });
}

function openToc() {
    document.getElementById("toc-overlay").classList.remove("hidden");
}

function closeToc() {
    document.getElementById("toc-overlay").classList.add("hidden");
}

// -------------------------
// ÉCRAN DE FIN
// -------------------------
function showEndScreen() {
    document.getElementById("end-screen").classList.remove("hidden");
}

// -------------------------
// LOUPE (ZOOM SUR PAGE)
// -------------------------
function initZoom() {
    const left = document.getElementById("page-left-wrapper");
    const right = document.getElementById("page-right-wrapper");

    function toggleZoom(el) {
        const zoomed = el.classList.contains("zoomed");

        if (zoomed) {
            el.classList.remove("zoomed");
            document.body.classList.remove("zoom-active");
        } else {
            el.classList.add("zoomed");
            document.body.classList.add("zoom-active");
        }
    }

    left.addEventListener("click", () => toggleZoom(left));
    right.addEventListener("click", () => toggleZoom(right));
}

// -------------------------
// HALO DORÉ
// -------------------------
function initHaloFollow() {
    const wrapper = document.getElementById("book-wrapper");

    wrapper.addEventListener("mousemove", (e) => {
        const rect = wrapper.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        document.querySelectorAll(".page").forEach(page => {
            page.style.setProperty("--mx", `${x}%`);
            page.style.setProperty("--my", `${y}%`);
        });
    });
}

// -------------------------
// PAILLETTES
// -------------------------
function initSparkles() {
    const container = document.getElementById("sparkles-container");

    function createSparkle() {
        const s = document.createElement("span");
        s.className = "sparkle";
        s.style.left = Math.random() * 100 + "vw";
        s.style.top = 50 + Math.random() * 40 + "vh";
        s.style.animationDuration = (3 + Math.random() * 2) + "s";

        container.appendChild(s);
        setTimeout(() => container.removeChild(s), 4000);
    }

    for (let i = 0; i < 15; i++) {
        setTimeout(createSparkle, i * 200);
    }

    setInterval(createSparkle, 600);
}

// -------------------------
// PÉTALES
// -------------------------
function initPetals() {
    const container = document.getElementById("petals-container");

    function createPetal() {
        const p = document.createElement("div");
        p.className = "petal";
        p.style.left = Math.random() * 100 + "vw";
        p.style.animationDuration = (6 + Math.random() * 4) + "s";

        container.appendChild(p);
        setTimeout(() => container.removeChild(p), 10000);
    }

    for (let i = 0; i < 10; i++) {
        setTimeout(createPetal, i * 400);
    }

    setInterval(createPetal, 1400);
}

// -------------------------
// CITATIONS
// -------------------------
const quotes = [
    "Je t’aime plus que ces pages ne peuvent le dire.",
    "Chaque mot ici a ton prénom en silence.",
    "Tu es ma plus belle phrase.",
    "Mon cœur te lit même quand tu fermes le livre.",
    "Si tu savais comme je pense à toi.",
    "Ce livre existe parce que toi, tu existes.",
    "Une page pour toi, mille pensées pour nous.",
    "Tu es le poème que je n’ose pas finir."
];

function initQuotes() {
    const container = document.getElementById("quotes-container");

    function spawnQuote() {
        const q = document.createElement("div");
        q.className = "quote";

        q.textContent =
            quotes[Math.floor(Math.random() * quotes.length)]
            .replace("toi", currentName);

        q.style.left = (20 + Math.random() * 60) + "vw";
        q.style.top = (20 + Math.random() * 50) + "vh";

        container.appendChild(q);

        setTimeout(() => {
            if (container.contains(q)) container.removeChild(q);
        }, 9000);
    }

    // intensif
    for (let i = 0; i < 3; i++) {
        setTimeout(spawnQuote, i * 1500);
    }

    setInterval(() => {
        const n = 1 + Math.floor(Math.random() * 2);
        for (let i = 0; i < n; i++) {
            setTimeout(spawnQuote, i * 1000);
        }
    }, 9000);
}