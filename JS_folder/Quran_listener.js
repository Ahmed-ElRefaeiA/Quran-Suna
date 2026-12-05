const audio = document.querySelector(".quranplayer"),
      surahsContainer = document.querySelector(".surahs"),
      nextBtn = document.querySelector(".next"),
      prevBtn = document.querySelector(".perv"),
      playBtn = document.querySelector(".play"),
      ayahBox = document.querySelector(".ayah");

let ayahsAudio = [];
let ayahsText = [];
let ayahIndex = 0;

function setPlayIcon(isPlaying) {
    playBtn.innerHTML = isPlaying
        ? `<i class="fa-solid fa-pause"></i>`
        : `<i class="fa-solid fa-play"></i>`;
}

function changeAyah(index) {
    if (!ayahsAudio.length) return;
    ayahIndex = index;
    audio.src = ayahsAudio[index];
    ayahBox.textContent = ayahsText[index];
    audio.play().catch(() => {}); // browsers may block autoplay until the user clicks
}

/* ---- listeners are added ONCE (before, they were added on every surah click,
        so ayahs started skipping after clicking a few surahs) ---- */
audio.addEventListener("play", () => setPlayIcon(true));
audio.addEventListener("pause", () => setPlayIcon(false));
audio.addEventListener("ended", () => {
    if (ayahIndex < ayahsAudio.length - 1) {
        changeAyah(ayahIndex + 1);
    } else {
        ayahIndex = 0;
        ayahBox.textContent = "انتهت السورة، اختر سورة أخرى للاستماع";
        if (window.Swal) {
            Swal.fire({
                position: "center",
                icon: "success",
                title: "انتهت السورة",
                showConfirmButton: false,
                timer: 1500,
            });
        }
    }
});
nextBtn.addEventListener("click", () => {
    if (!ayahsAudio.length) return;
    changeAyah((ayahIndex + 1) % ayahsAudio.length);
});
prevBtn.addEventListener("click", () => {
    if (!ayahsAudio.length) return;
    changeAyah((ayahIndex - 1 + ayahsAudio.length) % ayahsAudio.length);
});
playBtn.addEventListener("click", () => {
    if (!ayahsAudio.length) return;
    audio.paused ? audio.play() : audio.pause();
});

/* ---- load surahs list ---- */
async function getSurahs() {
    try {
        const res = await fetch("https://api.alquran.cloud/v1/surah");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const { data } = await res.json();
        surahsContainer.innerHTML = data.map(s => `
            <div data-number="${s.number}">
                <p>${s.name}</p>
                <p>${s.englishName}</p>
            </div>`).join("");
    } catch (err) {
        console.error("Surahs error:", err);
        surahsContainer.innerHTML = "<p>تعذر تحميل السور حاليًا.</p>";
    }
}
getSurahs();

/* ---- click a surah (event delegation) ---- */
surahsContainer.addEventListener("click", async (e) => {
    const item = e.target.closest("div[data-number]");
    if (!item) return;
    ayahBox.textContent = "جاري التحميل...";
    try {
        const res = await fetch(`https://api.alquran.cloud/v1/surah/${item.dataset.number}/ar.alafasy`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const { data } = await res.json();
        ayahsAudio = data.ayahs.map(a => a.audio);
        ayahsText = data.ayahs.map(a => a.text);
        changeAyah(0);
    } catch (err) {
        console.error("Surah error:", err);
        ayahBox.textContent = "تعذر تحميل السورة، حاول مرة أخرى.";
    }
});
