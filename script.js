
document.addEventListener("DOMContentLoaded", () => {

  // الساعة والتاريخ
  const clock = document.getElementById("clock");
  const gregorianDate = document.getElementById("gregorianDate");
  const hijriDate = document.getElementById("hijriDate");

  function updateDateTime() {
    const now = new Date();

    if (clock) {
      clock.textContent = new Intl.DateTimeFormat("ar-YE", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      }).format(now);
    }

    if (gregorianDate) {
      gregorianDate.textContent = new Intl.DateTimeFormat("ar-YE", {
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(now);
    }

    if (hijriDate) {
      try {
        hijriDate.textContent = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {
          day: "numeric",
          month: "long",
          year: "numeric"
        }).format(now);
      } catch (error) {
        hijriDate.textContent = "تعذر عرض التاريخ الهجري";
      }
    }
  }

  updateDateTime();
  setInterval(updateDateTime, 1000);


  // الأذكار
  const dhikrText = document.getElementById("dhikrText");
  const nextDhikr = document.getElementById("nextDhikr");

  const adhkar = [
    "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ.",
    "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ.",
    "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ.",
    "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.",
    "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ.",
    "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.",
    "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.",
    "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ نَبِيًّا."
  ];

  let currentDhikr = 0;

  if (nextDhikr && dhikrText) {
    nextDhikr.addEventListener("click", () => {
      currentDhikr = (currentDhikr + 1) % adhkar.length;

      dhikrText.style.opacity = "0";

      setTimeout(() => {
        dhikrText.textContent = adhkar[currentDhikr];
        dhikrText.style.opacity = "1";
      }, 180);
    });
  }


  // الوضع الليلي
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("athar-theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }

  function updateThemeButton() {
    if (!themeToggle) return;

    const darkMode = document.body.classList.contains("dark-mode");
    themeToggle.textContent = darkMode ? "☀" : "☾";
    themeToggle.setAttribute(
      "aria-label",
      darkMode ? "تفعيل الوضع النهاري" : "تفعيل الوضع الليلي"
    );
  }

  updateThemeButton();

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");

      const darkMode = document.body.classList.contains("dark-mode");

      localStorage.setItem(
        "athar-theme",
        darkMode ? "dark" : "light"
      );

      updateThemeButton();
    });
  }


  // قائمة الهاتف
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "إغلاق القائمة" : "فتح القائمة"
      );
    });

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "فتح القائمة");
      });
    });
  }

});
