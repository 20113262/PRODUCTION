document.addEventListener("DOMContentLoaded", () => {
  let hbItems = getMediaCollection();

  const templateSource = document.querySelector("#media-card-template").innerHTML;
  Handlebars.registerHelper("uppercase", (str) => (typeof str === "string" ? str.toUpperCase() : ""));
  Handlebars.registerHelper("stars", (rating) => {
    const safeRating = Math.max(0, Math.min(5, Number(rating) || 0));
    return "★".repeat(safeRating) + "☆".repeat(5 - safeRating);
  });

  const compiledTemplate = Handlebars.compile(templateSource);
  const outputContainer = document.querySelector("#handlebars-output");
  const statsBar = document.querySelector("#hb-stats");
  const searchInput = document.querySelector("#hb-search-input");
  const categoryFilter = document.querySelector("#hb-category-filter");
  const resetBtn = document.querySelector("#hb-reset-btn");

  const getFilteredItems = () => {
    const q = searchInput.value.trim().toLowerCase();
    const cat = categoryFilter.value;

    return hbItems.filter((item) => {
      const textMatch =
        item.title.toLowerCase().includes(q) ||
        item.creator.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      const catMatch = cat === "ALL" || item.category === cat;
      return textMatch && catMatch;
    });
  };

  const renderHandlebarsView = () => {
    const visible = getFilteredItems();
    outputContainer.innerHTML = compiledTemplate({ items: visible });

    statsBar.innerHTML = `
      <span>Handlebars View: Showing <strong>${visible.length}</strong> of <strong>${hbItems.length}</strong> items</span>
      <span>Engine: <strong>Handlebars.js</strong></span>
    `;

    outputContainer.querySelectorAll(".hb-delete-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = Number(e.currentTarget.getAttribute("data-id"));
        hbItems = hbItems.filter((entry) => entry.id !== id);
        saveMediaCollection(hbItems);
        renderHandlebarsView();
        showToastNotification("Deleted item via Handlebars view.", 2200);
      });
    });
  };

  searchInput.addEventListener("input", renderHandlebarsView);
  categoryFilter.addEventListener("change", renderHandlebarsView);
  resetBtn.addEventListener("click", () => {
    hbItems = [...DEFAULT_MEDIA_ITEMS];
    saveMediaCollection(hbItems);
    searchInput.value = "";
    categoryFilter.value = "ALL";
    renderHandlebarsView();
    showToastNotification("Collection reset to default items.", 2200);
  });

  renderHandlebarsView();
});