(() => {
  const listEl = document.getElementById("reviews-list");
  const filterEl = document.getElementById("category-filter");
  const avgEl = document.getElementById("avg-rating");
  const countEl = document.getElementById("reviews-count");

  if (!listEl) return;

  let reviews = [];

  function render() {
    const selected = filterEl ? filterEl.value : "All";
    const items = selected === "All"
      ? reviews
      : reviews.filter((r) => r.category === selected);

    if (countEl) countEl.textContent = String(items.length);
    if (avgEl) {
      const avg = items.length
        ? (items.reduce((acc, r) => acc + Number(r.rating || 0), 0) / items.length).toFixed(1)
        : "0.0";
      avgEl.textContent = avg;
    }

    listEl.innerHTML = items.map((r) => `
      <article class="review-card">
        <div class="review-meta">
          <strong>${r.customer}</strong> · <span>${r.category}</span> · <span>${r.sentiment}</span> · ★ ${r.rating}
        </div>
        <p>${r.comment}</p>
      </article>
    `).join("") || "<p>No reviews found.</p>";
  }

  fetch("./data/reviews.json")
    .then((res) => {
      if (!res.ok) throw new Error("Failed to load reviews.json");
      return res.json();
    })
    .then((data) => {
      reviews = Array.isArray(data) ? data : [];
      render();
    })
    .catch((err) => {
      listEl.innerHTML = `<p>Error loading reviews: ${err.message}</p>`;
    });

  filterEl?.addEventListener("change", render);
})();
