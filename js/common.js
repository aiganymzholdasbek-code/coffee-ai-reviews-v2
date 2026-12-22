(() => {
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach((link) => {
    const target = link.getAttribute("href")?.replace("./", "");
    if (target === current) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
})();
document.addEventListener("DOMContentLoaded", () => {
  const audio = new Audio("audio/ambient.mp3");
  audio.loop = true;
  audio.volume = 0.25;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "music-toggle";
  btn.textContent = "Music: Off";

  btn.addEventListener("click", async () => {
    try {
      if (audio.paused) {
        await audio.play();
        btn.textContent = "Music: On";
      } else {
        audio.pause();
        btn.textContent = "Music: Off";
      }
    } catch (err) {
      console.error("Audio playback failed:", err);
    }
  });

  document.body.appendChild(btn);
});
