
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicMessage = document.getElementById("musicMessage");

let musicStarted = false;

async function startMusic() {
  if (musicStarted) return;

  try {
    await music.play();
    musicStarted = true;
    musicButton.textContent = "Ⅱ";
    musicMessage.textContent = "الأغنية شغالة 🤎";
  } catch (error) {
    musicMessage.textContent =
      "اضغط على أي مكان في الموقع لتشغيل الأغنية 🤎";
  }
}

// محاولة التشغيل بمجرد فتح الموقع
window.addEventListener("load", startMusic);

// لو المتصفح منع التشغيل، أول تفاعل من الزائر يحاول تشغيلها
document.addEventListener("click", startMusic, { once: true });
document.addEventListener("touchstart", startMusic, { once: true });

musicButton.addEventListener("click", async (event) => {
  event.stopPropagation();

  if (music.paused) {
    try {
      await music.play();
      musicButton.textContent = "Ⅱ";
      musicMessage.textContent = "الأغنية شغالة 🤎";
    } catch (error) {
      musicMessage.textContent = "تعذر تشغيل الأغنية. جرّب مرة تانية.";
    }
  } else {
    music.pause();
    musicButton.textContent = "▶";
    musicMessage.textContent = "الأغنية متوقفة مؤقتًا.";
  }
});

music.addEventListener("ended", () => {
  musicButton.textContent = "▶";
});

// تأثير الكتابة عند ظهور كل قسم
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    const section = entry.target;
    section.classList.add("visible");

    const texts = section.querySelectorAll(".typing");

    texts.forEach((element, index) => {
      if (element.dataset.started) return;

      element.dataset.started = "true";
      const fullText = element.dataset.text || "";
      element.textContent = "";

      setTimeout(() => {
        let position = 0;

        const speed = 45;

        function typeNext() {
          if (position < fullText.length) {
            element.textContent += fullText.charAt(position);
            position++;
            setTimeout(typeNext, speed);
          } else {
            element.classList.add("done");
          }
        }

        typeNext();
      }, index * 250);
    });

    observer.unobserve(section);
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((section) => {
  observer.observe(section);
});
