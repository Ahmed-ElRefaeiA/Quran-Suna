
# 🕌 Quran & Suna: الإسلام والسنة
 
A responsive Arabic (RTL) website that brings together Hadith, Islamic lectures, the Holy Quran with audio recitation, and prayer times in one place. It is built with vanilla HTML, CSS and JavaScript and powered by public APIs.
 
**[🚀 Live Demo](https://ahmed-elrefaeia.github.io/Quran-Suna/)**
 
<img width="1364" height="678" alt="Quran & Suna screenshot" src="https://github.com/user-attachments/assets/45c235fd-6e16-43d2-bc1f-9805b8f1d5cc" />
 
---
 
## ✨ Features
 
- **📖 Hadith:** browse Hadith one by one with next/previous buttons and a counter. The text is fetched live from a Hadith API (Sahih Muslim).
- **🎓 Lectures:** cards for well-known scholars with direct links to their YouTube channels and audio lectures, plus embedded videos.
- **📿 Quran:** the full list of 114 surahs. Click any surah to read its verses in a full-screen reader.
- **🎧 Quran audio player:** a separate player page that plays a surah verse by verse, showing the current verse text, with play/pause and next/previous controls.
- **🕐 Prayer times:** daily prayer times based on the visitor's location (with a fallback city if location is denied), shown in Arabic.
- **📱 Fully responsive:** works on phones, tablets and desktops, with a collapsible mobile menu.
- **♿ Accessibility touches:** keyboard-friendly buttons, image alt text, and reduced-motion support.
 
## 🛠️ Built With
 
- HTML5, CSS3, JavaScript (vanilla, no framework)
- [Font Awesome](https://fontawesome.com/) for icons
- [Cairo](https://fonts.google.com/specimen/Cairo) font for Arabic text
- [SweetAlert2](https://sweetalert2.github.io/) for alerts in the audio player
 
### APIs used
 
| Purpose | API |
| --- | --- |
| Surah list and verses | [Al Quran Cloud](https://alquran.cloud/api) |
| Quran audio player | [Quran API (gading.dev)](https://api.quran.gading.dev/) |
| Hadith | Hadith API (`api.hadith.sutanlanb.id`) |
| Prayer times | [Aladhan API](https://aladhan.com/prayer-times-api) |
 
## 📁 Project Structure
 
```
Quran-Suna/
├── index.html          # Main page
├── index.css           # Main styles
├── Quran.html          # Quran audio player page
├── Css_folder/
│   ├── QuranDesign.css # Player styles
│   └── normalize.css
├── JS_folder/
│   ├── index.js        # Hadith, surahs, prayer times, navigation
│   └── Quran_listener.js # Audio player logic
└── photo/              # Images
```
 
## 🚀 Getting Started
 
No build step or dependencies are needed.
 
```bash
# 1. Clone the repository
git clone https://github.com/Ahmed-ElRefaeiA/Quran-Suna.git
 
# 2. Go into the project folder
cd Quran-Suna
 
# 3. Open index.html in your browser
```
 
For the best experience, run it with a local server (for example the **Live Server** extension in VS Code), since some browsers restrict location access on `file://` pages.
 
> 📍 **Prayer times:** allow location access when the browser asks. If you decline, the site shows times for a default city.

## 🤝 Contributing
 
Suggestions and improvements are welcome. Feel free to open an issue or submit a pull request.
 
## 👤 Author
 
**Ahmed ElRefaei**
 
- GitHub: [@Ahmed-ElRefaeiA](https://github.com/Ahmed-ElRefaeiA)
 
---
 
⭐ If you like this project, consider giving it a star!
 




## 📸 Screenshot
*(<img width="1364" height="678" alt="image" src="https://github.com/user-attachments/assets/45c235fd-6e16-43d2-bc1f-9805b8f1d5cc" />
)*
