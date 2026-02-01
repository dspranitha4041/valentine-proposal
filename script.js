document.addEventListener("DOMContentLoaded", () => {

  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const question = document.getElementById("question");
  const yesPage = document.getElementById("yes");
  const music = document.getElementById("bgMusic");

  let emojiInterval = null;
  let crySpeed = 300; // starts slow, increases each NO

  /* ---------- SLIDESHOW (0.5 SECOND) ---------- */
  const images = [];
  for (let i = 0; i <= 20; i++) {
    images.push(`images/photo${i}.jpeg`);
  }

  let imgIndex = 0;
  setInterval(() => {
    const img = document.getElementById("slideshow");
    if (img) {
      img.src = images[imgIndex];
      imgIndex = (imgIndex + 1) % images.length;
    }
  }, 500);

  /* ---------- EMOJI SPAWNER (FULL BACKGROUND) ---------- */
  function spawnEmoji(type) {
    const loveEmojis = ["💖","💕","💘","💗","❤️‍🔥","🦋","🤗","💞","💓"];
    const cryEmojis  = ["😭","😭","😭","💔","🥺","😢","😿"];

    const emoji = document.createElement("div");
    emoji.className = "love-emoji";
    emoji.innerText =
      type === "love"
        ? loveEmojis[Math.floor(Math.random() * loveEmojis.length)]
        : cryEmojis[Math.floor(Math.random() * cryEmojis.length)];

    const container = document.querySelector(".container");
    const rect = container.getBoundingClientRect();

    let x, y;
    do {
      x = Math.random() * window.innerWidth;
      y = Math.random() * window.innerHeight;
    } while (
      x > rect.left &&
      x < rect.right &&
      y > rect.top &&
      y < rect.bottom
    );

    emoji.style.left = `${x}px`;
    emoji.style.top = `${y}px`;
    emoji.style.fontSize = Math.random() * 20 + 26 + "px";
    emoji.style.opacity = "1";
    emoji.style.transition = "transform 3s ease-out, opacity 3s";

    document.body.appendChild(emoji);

    setTimeout(() => {
      emoji.style.transform =
        `translateY(160px) rotate(${Math.random() * 360}deg)`;
      emoji.style.opacity = "0";
    }, 50);

    setTimeout(() => emoji.remove(), 3000);
  }

  function startEmojis(type, speed) {
    clearInterval(emojiInterval);
    emojiInterval = setInterval(() => spawnEmoji(type), speed);
  }

  /* ---------- YES BUTTON ---------- */
  yesBtn.onclick = () => {
    question.classList.add("hidden");
    yesPage.classList.remove("hidden");

    music.volume = 0.7;
    music.play().catch(() => {});

    startEmojis("love", 20); // 💖 happy emojis
  };

  /* ---------- NO BUTTON (INFINITE LOOP) ---------- */
  noBtn.onclick = () => {

    // Change text every time
    document.querySelector("#question h1").innerText =
      "Please Say Yes 🥺💔";
    document.querySelector("#question p").innerText =
      "My heart cries every time you say no 😭";

    // Increase crying emoji density
    crySpeed = Math.max(60, crySpeed - 40); // faster & faster
    startEmojis("cry", crySpeed);
  };

});
