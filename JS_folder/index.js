/* ================= Settings ================= */
// Hadith source (Forty Hadith of an-Nawawi, Arabic). To use Sahih Muslim instead, change "ara-nawawi" to "ara-muslim" (much bigger file).
const HADITH_URL = "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-nawawi.json";
// Aladhan calculation method: 5 = Egyptian General Authority of Survey
const PRAYER_METHOD = 5;
// Used when the visitor denies / doesn't support location
const DEFAULT_CITY = { city: "Cairo", country: "Egypt" };

/* ================= Explore button ================= */
const exploreBtn = document.querySelector('.title .btn'),
      hadithSection = document.querySelector('.hadith');
exploreBtn.addEventListener('click', () => {
    hadithSection.scrollIntoView({ behavior: "smooth" });
});

/* ================= Header + scroll button ================= */
const fixedNav = document.querySelector('.header');
const scrollBtn = document.querySelector('.scrollBtn');
window.addEventListener("scroll", () => {
    window.scrollY > 100 ? fixedNav.classList.add('active') : fixedNav.classList.remove('active');
    window.scrollY > 250 ? scrollBtn.classList.add('active') : scrollBtn.classList.remove('active');
});
scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ================= Nav links + mobile menu ================= */
const navLinks = document.querySelectorAll('.header ul li');
const sideMenu = document.querySelector('.header ul');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        const current = document.querySelector('.header ul li.active');
        if (current) current.classList.remove('active');
        link.classList.add('active');
        const section = document.querySelector(`section.${link.dataset.filter}`);
        if (section) section.scrollIntoView({ behavior: "smooth" });
        sideMenu.classList.remove('active'); // close the menu on mobile
    });
});
document.querySelector('.bars').addEventListener('click', () => {
    sideMenu.classList.toggle('active');
});

/* ================= Hadith ================= */
const hadithContainer = document.querySelector('.hadithContainer'),
      nextHadith = document.querySelector('.hadith .next'),
      prevHadith = document.querySelector('.hadith .prev'),
      hadithNumber = document.querySelector('.hadith .number');
let hadiths = [];
let hadithIndex = 0;

function showHadith() {
    if (!hadiths.length) return;
    hadithContainer.textContent = hadiths[hadithIndex].text;
    hadithNumber.textContent = `${hadithIndex + 1} / ${hadiths.length}`;
}
nextHadith.addEventListener('click', () => {
    if (!hadiths.length) return;
    hadithIndex = (hadithIndex + 1) % hadiths.length;
    showHadith();
});
prevHadith.addEventListener('click', () => {
    if (!hadiths.length) return;
    hadithIndex = (hadithIndex - 1 + hadiths.length) % hadiths.length;
    showHadith();
});

async function loadHadiths() {
    try {
        const res = await fetch(HADITH_URL);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        hadiths = (data.hadiths || []).filter(h => h.text && h.text.trim());
        if (!hadiths.length) throw new Error("No hadiths in response");
        showHadith();
    } catch (err) {
        console.error('Hadith error:', err);
        hadithContainer.textContent = "تعذر تحميل الأحاديث حاليًا، حاول مرة أخرى لاحقًا.";
    }
}
loadHadiths();

/* ================= Quran: surahs list + popup ================= */
const surahsContainer = document.querySelector(".surahasContainer");
const popup = document.querySelector('.surah-popup');
const ayatContainer = document.querySelector('.ayat');

document.querySelector('.close-popup').addEventListener('click', () => {
    popup.classList.remove('active');
});

async function getSurahs() {
    try {
        const res = await fetch("https://api.alquran.cloud/v1/meta");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const surahs = data.data.surahs.references;
        surahsContainer.innerHTML = surahs.map(s => `
            <div class="surah" data-number="${s.number}">
                <p>${s.name}</p>
                <p>${s.englishName}</p>
            </div>`).join("");
    } catch (err) {
        console.error('Surahs error:', err);
        surahsContainer.innerHTML = "<p>تعذر تحميل السور حاليًا.</p>";
    }
}
getSurahs();

/* ================= Quran: search ================= */
let allSurahs = [];
const searchInput = document.getElementById('surahSearch');

function renderSurahs(surahs) {
    if (!surahs.length) {
        surahsContainer.innerHTML = "<p style='grid-column: 1/-1; text-align: center; color: #7f8c8d;'>لا توجد نتائج مطابقة للبحث</p>";
        return;
    }
    surahsContainer.innerHTML = surahs.map(s => `
        <div class="surah" data-number="${s.number}">
            <p>${s.name}</p>
            <p>${s.englishName}</p>
        </div>`).join("");
}

async function getSurahs() {
    try {
        const res = await fetch("https://api.alquran.cloud/v1/meta");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        allSurahs = data.data.surahs.references;
        renderSurahs(allSurahs);
    } catch (err) {
        console.error('Surahs error:', err);
        surahsContainer.innerHTML = "<p>تعذر تحميل السور حاليًا.</p>";
    }
}
getSurahs();

searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();
    const filtered = allSurahs.filter(s => 
        s.name.toLowerCase().includes(query) || 
        s.englishName.toLowerCase().includes(query) ||
        String(s.number).includes(query)
    );
    renderSurahs(filtered);
});


// one listener for all surahs (event delegation)
surahsContainer.addEventListener('click', async (e) => {
    const card = e.target.closest('.surah');
    if (!card || !card.dataset.number) return;
    popup.classList.add('active');
    ayatContainer.innerHTML = "<p>جاري التحميل...</p>";
    try {
        const res = await fetch(`https://api.alquran.cloud/v1/surah/${card.dataset.number}/ar.alafasy`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        ayatContainer.innerHTML = data.data.ayahs
            .map(aya => `<p>${aya.text} ﴿${aya.numberInSurah}﴾</p>`)
            .join("");
    } catch (err) {
        console.error('Surah error:', err);
        ayatContainer.innerHTML = "<p>تعذر تحميل السورة، حاول مرة أخرى.</p>";
    }
});

/* ================= Prayer times ================= */
const cards = document.querySelector('.cards');
const PRAYERS = {
    Fajr: "الفجر",
    Sunrise: "الشروق",
    Dhuhr: "الظهر",
    Asr: "العصر",
    Maghrib: "المغرب",
    Isha: "العشاء",
};

function formatTime(value) {
    // API may return "04:35" or "04:35 (EET)" -> keep only HH:MM
    const m = String(value).match(/(\d{1,2}):(\d{2})/);
    if (!m) return value;
    const d = new Date(2000, 0, 1, +m[1], +m[2]);
    return d.toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit', hour12: true });
}

function renderPrayerTimes(timings) {
    cards.innerHTML = Object.entries(PRAYERS).map(([key, label]) => `
        <div class="card">
            <div class="circle">
                <svg><circle cx="100" cy="100" r="100"></circle></svg>
                <div class="praytime">${formatTime(timings[key])}</div>
            </div>
            <p>${label}</p>
        </div>`).join("");
}

async function fetchPrayerTimes(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    renderPrayerTimes(json.data.timings);
}

function loadByCity({ city, country }) {
    return fetchPrayerTimes(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=${PRAYER_METHOD}`);
}
function loadByCoords(lat, lon) {
    return fetchPrayerTimes(`https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lon}&method=${PRAYER_METHOD}`);
}

function initPrayerTimes() {
    const fallback = () => loadByCity(DEFAULT_CITY).catch(err => {
        console.error('Prayer times error:', err);
        cards.innerHTML = "<p>تعذر تحميل مواقيت الصلاة حاليًا.</p>";
    });
    if (!('geolocation' in navigator)) return fallback();
    navigator.geolocation.getCurrentPosition(
        pos => loadByCoords(pos.coords.latitude, pos.coords.longitude).catch(fallback),
        fallback,
        { timeout: 8000 }
    );
}
initPrayerTimes();
