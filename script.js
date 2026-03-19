// 🔊 Music
const audio = document.getElementById("music");
const musicBtn = document.getElementById("music-btn");

// Music Button Click
musicBtn.addEventListener("click", function() {
  if (audio.paused) {
    audio.play().then(() => {
      musicBtn.innerText = "Stop Music 🔇"; // Button text changes
    }).catch(() => {
      alert("Click again to play music 🔊");
    });
  } else {
    audio.pause();
    musicBtn.innerText = "Start Music 🔊"; // Back to start
  }
});

// 🎉 Show Eid Animations
function showImages() {
  // Show Images
  document.getElementById("images").classList.remove("hidden");

  // 🎉 Confetti
  for (let i = 0; i < 50; i++) {
    let confetti = document.createElement("div");
    confetti.classList.add("confetti");
    document.body.appendChild(confetti);

    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.top = "-10px";

    setTimeout(() => confetti.remove(), 3000);
  }

  // 💥 Fireworks
  for (let i = 0; i < 20; i++) {
    let fire = document.createElement("div");
    fire.classList.add("firework");
    document.body.appendChild(fire);

    fire.style.left = Math.random() * window.innerWidth + "px";
    fire.style.top = Math.random() * window.innerHeight + "px";

    setTimeout(() => fire.remove(), 1000);
  }
}