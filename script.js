const modal = document.querySelector("#giftModal");
const modalContent = document.querySelector("#modalContent");
const giftCards = document.querySelectorAll(".gift-card");
const snowLayer = document.querySelector(".snow");
let currentSong = null;
let currentSongButton = null;

// Genera copos reales para que la nieve se aprecie en toda la pantalla.
function createSnow() {
  if (!snowLayer) return;
  const amount = window.innerWidth <= 650 ? 42 : 76;
  snowLayer.innerHTML = "";
  for (let i = 0; i < amount; i++) {
    const flake = document.createElement("span");
    const large = Math.random() > 0.78;
    flake.className = `snowflake${large ? " large" : ""}`;
    flake.style.setProperty("--left", `${Math.random() * 100}%`);
    flake.style.setProperty(
      "--size",
      `${large ? 5 + Math.random() * 4 : 2 + Math.random() * 3}px`,
    );
    flake.style.setProperty("--opacity", `${0.55 + Math.random() * 0.4}`);
    flake.style.setProperty("--duration", `${7 + Math.random() * 11}s`);
    flake.style.setProperty("--delay", `${-Math.random() * 18}s`);
    flake.style.setProperty("--drift", `${-45 + Math.random() * 90}px`);
    snowLayer.appendChild(flake);
  }
}
createSnow();
let snowResizeTimer;
window.addEventListener("resize", () => {
  window.clearTimeout(snowResizeTimer);
  snowResizeTimer = window.setTimeout(createSnow, 180);
});

const surprises = {
  letter: `
    <h2 class="modal-title" id="modalTitle">♡ Unas pequeñas palabras para ti ♡</h2>
    <div class="letter-paper">
      <p>Mi hermosa señorita:</p>
      <p>Primero quiero desearte una Feliz Navidad Mi Gran y Unico Amor.</p>
      <p>Estoy muy feliz por verte el dia de hoy, se que esta no sera nuestra primera navidad juntos.</p>
      <p>Pero si sera la primera que recordare siempre y lo guardare en mi<br><strong>♡ Corazón y Alma ♡</strong></p>
    </div>`,

  photos: `
  <h2 class="modal-title" id="modalTitle">Nuestros recuerdos ▣</h2>
  <p class="modal-copy">
    Cada fotografía guarda un pedacito de nuestra historia. ❤️
  </p>

  <div class="photo-grid">
    <div class="placeholder-photo">
      <img src="/assets/foto_6.jpeg" alt="Nuestro recuerdo 1">
    </div>
    <div class="placeholder-photo">
      <img src="/assets/foto_7.jpeg" alt="Nuestro recuerdo 2">
    </div>
    <div class="placeholder-photo">
      <img src="/assets/foto_4.jpeg" alt="Nuestro recuerdo 3">
    </div>
    <div class="placeholder-photo">
      <img src="/assets/foto_5.jpeg" alt="Nuestro recuerdo 4">
    </div>
  </div>
`,

  flowers: `
  <div class="flower-experience">
    <h2 class="modal-title">Un ramo para ti 🌷</h2>

    <div class="flower-image-container">
      <img
        src="/assets/flowers.png"
        alt="Un hermoso ramo de flores"
        class="flower-image"
      >
    </div>
  </div>
`,

  video: `
  <h2 class="modal-title" id="modalTitle">Un momento especial de Nuestro Comienzo</h2>
  <p class="modal-copy">
    Un recuerdo muy hermoso ❤️
  </p>

  <div class="video-container">
    <video
      class="video-frame"
      controls
      playsinline
      preload="metadata"
      poster="/assets/video-poster.jpg"
    >
      <source src="/assets/us.mp4" type="video/mp4">
      Tu navegador no puede reproducir este video.
    </video>
  </div>
`,

  songs: `
    <h2 class="modal-title" id="modalTitle">Nuestras canciones ♫</h2>
    <p class="modal-copy">Hay canciones que nos recuerdan momentos vividos.</p>
    <div class="songs-list">
      <button class="song-option" data-song="0" type="button">
        <span class="song-cover">♫</span><span class="song-info"><strong>Nuestra Canción</strong><small>Stephen Sanchez - Be More</small></span><span class="song-play">▶</span>
      </button>
      <button class="song-option" data-song="1" type="button">
        <span class="song-cover">♡</span><span class="song-info"><strong>Nuestra Primera Canción</strong><small>Artic Monkeys - I Wanna Be Yours</small></span><span class="song-play">▶</span>
      </button>
      <button class="song-option" data-song="2" type="button">
        <span class="song-cover">♪</span><span class="song-info"><strong>Una canción Especial</strong><small>54 Ultra - "Heaven Knows"</small></span><span class="song-play">▶</span>
      </button>
    </div>
    <p class="song-status" aria-live="polite">Selecciona una canción para reproducirla.</p>`,
  wish: `
    <h2 class="modal-title" id="modalTitle">Un deseo para nosotros ★</h2>
    <div class="flower-bouquet">❤️</div>
    <p class="modal-copy">Deseo pasar el día, la tarde y la noche de cada día de nuestras vidas.</p>
    <p class="modal-copy"><strong>♡ Algún día pasaremos la Navidad Juntos en donde solamente nos preocupemos por que cenar ♡</strong></p>`,
};

const songFiles = [
  "assets/music/cancion-1.mp3",
  "assets/music/cancion-2.mp3",
  "assets/music/cancion-3.mp3",
];

function openGift(type) {
  modalContent.innerHTML = surprises[type] || "";
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function stopCurrentSong() {
  if (currentSong) {
    currentSong.pause();
    currentSong.currentTime = 0;
    currentSong = null;
  }
  if (currentSongButton) {
    currentSongButton.classList.remove("is-playing");
    const icon = currentSongButton.querySelector(".song-play");
    if (icon) icon.textContent = "▶";
    currentSongButton = null;
  }
}

function playSong(index, button) {
  const status = modalContent.querySelector(".song-status");
  if (currentSongButton === button && currentSong) {
    if (currentSong.paused) {
      currentSong
        .play()
        .then(() => {
          button.classList.add("is-playing");
          button.querySelector(".song-play").textContent = "| |";
          if (status)
            status.textContent = `Reproduciendo: ${button.querySelector(".song-info strong").textContent}`;
        })
        .catch(() => {
          if (status) status.textContent = "No se pudo reanudar la canción.";
        });
    } else {
      currentSong.pause();
      button.classList.remove("is-playing");
      button.querySelector(".song-play").textContent = "▶";
      if (status) status.textContent = "Canción en pausa.";
    }
    return;
  }

  stopCurrentSong();
  const audio = new Audio(songFiles[index]);
  currentSong = audio;
  currentSongButton = button;
  button.classList.add("is-playing");
  button.querySelector(".song-play").textContent = "| |";
  if (status)
    status.textContent = `Reproduciendo: ${button.querySelector(".song-info strong").textContent}`;

  audio.addEventListener("ended", () => {
    if (currentSong === audio) stopCurrentSong();
    if (status)
      status.textContent = "La canción terminó. Puedes elegir otra. ♡";
  });
  audio.addEventListener("error", () => {
    if (status)
      status.textContent =
        "No se encontró el MP3. Revisa el nombre del archivo en assets/music/.";
    stopCurrentSong();
  });
  audio.play().catch(() => {
    if (status)
      status.textContent =
        "No se pudo reproducir. Comprueba que el archivo MP3 exista.";
    stopCurrentSong();
  });
}

function closeGift() {
  stopCurrentSong();
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

giftCards.forEach((card) => {
  card.addEventListener("click", () => openGift(card.dataset.gift));
});

modal.addEventListener("click", (event) => {
  if (event.target.matches("[data-close]")) closeGift();
  const songButton = event.target.closest("[data-song]");
  if (songButton) playSong(Number(songButton.dataset.song), songButton);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open"))
    closeGift();
});
