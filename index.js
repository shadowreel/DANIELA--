const title = document.querySelector('.title')
const text = 'NO ESTOY ATU LADO PERO...'.split('')
for (let index = 0; index < text.length; index++) {
  if (text[index] !== ' ') {
    title.innerHTML += `<span>${text[index]}<span/>`
  } else {
    title.innerHTML += `<span style='margin-right: 20px;'><span/>`
  }
}

const textElements = document.querySelectorAll('.title span');
textElements.forEach((element) => {
  const randomDelay = Math.random() * 3; // Menghasilkan delay acak antara 0 hingga 3 detik
  element.style.animationDelay = `${randomDelay}s`;
});

// 🎵 Reproducir música después de la primera interacción del usuario
document.addEventListener("click", function () {
  const music = document.getElementById("bg-music");
  if (music && music.paused) {
    music.play().catch(err => console.log("Error reproduciendo música:", err));
  }
}, { once: true });