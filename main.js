
onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const titles = ('FELIZ SAN VALENTIN CARIÑO ❤️ ').split('')
    const titleElement = document.getElementById('title');
    let index = 0;

    function appendTitle() {
      if (index < titles.length) {
        titleElement.innerHTML += titles[index];
        index++;
        setTimeout(appendTitle, 300); // 1000ms delay
      }
    }

    appendTitle();

    clearTimeout(c);
  }, 1000);
};

// 🎵 Reproducir música después de la primera interacción del usuario
document.addEventListener("click", function () {
  const music = document.getElementById("bg-music");
  if (music && music.paused) {
    music.play().catch(err => console.log("Error reproduciendo música:", err));
  }
}, { once: true });