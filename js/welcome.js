document.addEventListener("DOMContentLoaded", () => {
  const greetingBanner = document.querySelector("#dynamic-greeting");
  const spotlightContainer = document.querySelector("#spotlight-box");
  const randomBtn = document.querySelector("#random-spotlight-btn");
  const statsSummary = document.querySelector("#home-stats");
  const rolloverCaption = document.querySelector("#rollover-caption");

  const currentHour = new Date().getHours();
  let timeGreeting = "Good evening";
  if (currentHour < 12) {
    timeGreeting = "Good morning";
  } else if (currentHour < 18) {
    timeGreeting = "Good afternoon";
  }
  greetingBanner.textContent = `${timeGreeting}, visitor! System online at ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.`;

  setTimeout(() => {
    showToastNotification("System ready — Interactive mode active.");
  }, 600);

  const collection = getMediaCollection();
  const calcAverageRating = (arr) => {
    if (arr.length === 0) return 0;
    let total = 0;
    for (let i = 0; i < arr.length; i++) {
      total += arr[i].rating;
    }
    return Math.round((total / arr.length) * 10) / 10;
  };

  statsSummary.textContent = `Database Status: ${collection.length} stored entries | Average Rating: ${calcAverageRating(collection)} / 5.0`;

  document.querySelectorAll(".rollover-img").forEach((img) => {
    const originalSrc = img.getAttribute("src");
    const altSrc = img.getAttribute("data-rollover-src");
    const rolloverNote = img.getAttribute("data-rollover-note") || "Preview active";
    if (!altSrc) return;

    img.addEventListener("mouseover", () => {
      img.setAttribute("src", altSrc);
      if (rolloverCaption) rolloverCaption.textContent = `Rollover Preview: ${rolloverNote}`;
    });

    img.addEventListener("mouseout", () => {
      img.setAttribute("src", originalSrc);
      if (rolloverCaption) rolloverCaption.textContent = "Hover over photos to trigger image rollover";
    });
  });

  let lgSpotlightInstance = null;

  const initSpotlightLightGallery = () => {
    const galleryEl = document.querySelector("#spotlight-gallery");
    if (!galleryEl || typeof lightGallery === "undefined") return;
    if (lgSpotlightInstance && typeof lgSpotlightInstance.destroy === "function") {
      lgSpotlightInstance.destroy();
    }
    lgSpotlightInstance = lightGallery(galleryEl, {
      selector: ".lg-trigger",
      speed: 400
    });
  };

  const renderRandomSpotlight = () => {
    const items = getMediaCollection();
    if (items.length === 0) {
      spotlightContainer.innerHTML = "<p>No entries available in the database.</p>";
      return;
    }
    const pick = items[Math.floor(Math.random() * items.length)];
    const upperCategory = pick.category.toUpperCase();
    const formattedTags = pick.tags.map((t) => `#${t.trim().replace(/\s+/g, "_").toUpperCase()}`).join(" ");
    const shortDesc = pick.description.length > 140
      ? `${pick.description.slice(0, 140).trim()}...`
      : pick.description;

    spotlightContainer.innerHTML = "";
    const htmlSnippet = `
      <div id="spotlight-gallery" style="width: 100%; display: flex;">
        <div class="item-card highlighted" style="flex: 1 1 100%;">
          <div class="card-top">
            <a href="${pick.image}" class="lg-trigger" data-sub-html="<h4>${pick.title}</h4><p>${pick.description}</p>">
              <img src="${pick.image}" alt="${pick.title}" class="card-thumb">
            </a>
            <div class="card-info">
              <h3>${pick.title}</h3>
              <div class="card-meta">
                <span class="badge">${upperCategory}</span>
                <span>By ${pick.creator} (${pick.year})</span>
                <span>Rating: ${"★".repeat(pick.rating)}${"☆".repeat(5 - pick.rating)}</span>
              </div>
              <p style="margin: 0.3rem 0;">${shortDesc}</p>
              <div class="tags-list">
                <span class="tag-pill">${formattedTags}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    spotlightContainer.insertAdjacentHTML("beforeend", htmlSnippet);
    initSpotlightLightGallery();
  };

  renderRandomSpotlight();
  randomBtn.addEventListener("click", () => {
    renderRandomSpotlight();
    showToastNotification("Rolled a new random entry!", 2000);
  });
});