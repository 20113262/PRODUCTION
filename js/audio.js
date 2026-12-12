document.addEventListener("DOMContentLoaded", () => {
  const players = document.querySelectorAll(".portfolio-audio");

  players.forEach((player) => {
    const card = player.closest(".audio-card");
    const title = player.getAttribute("data-track-title") || "Audio Track";

    player.addEventListener("play", () => {
      players.forEach((other) => {
        if (other !== player && !other.paused) {
          other.pause();
        }
      });
      document.querySelectorAll(".audio-card").forEach((c) => c.classList.remove("playing"));
      if (card) card.classList.add("playing");

      if (typeof showToastNotification === "function") {
        showToastNotification(`Now Playing: ${title}`, 3200);
      }
    });

    player.addEventListener("pause", () => {
      if (card) card.classList.remove("playing");
    });

    player.addEventListener("ended", () => {
      if (card) card.classList.remove("playing");
    });
  });

  const toggleBtn = document.querySelector("#toggle-notes-btn");
  const notesContainer = document.querySelector("#mashup-notes-container");

  if (toggleBtn && notesContainer) {
    toggleBtn.addEventListener("click", () => {
      const isCollapsed = notesContainer.classList.toggle("collapsed");
      toggleBtn.textContent = isCollapsed
        ? "[+] Expand Technical Write-Up (Parts 1–6)"
        : "[-] Collapse Technical Write-Up (Parts 1–6)";
    });
  }
});
