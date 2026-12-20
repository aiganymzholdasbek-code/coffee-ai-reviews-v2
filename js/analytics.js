(() => {
  const listEl = document.getElementById("reviews-list");
  const filterEl = document.getElementById("category-filter");
  const avgEl = document.getElementById("avg-rating");
  const countEl = document.getElementById("reviews-count");
  const paginationEl = document.getElementById("pagination");

  if (!listEl) return;

  const PAGE_SIZE = 12;
  let reviews = [];
  let currentPage = 1;

  const initials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("") || "CP";

  const sentimentClass = (sentiment = "") => {
    const s = sentiment.toLowerCase();
    if (s.includes("pos")) return "positive";
    if (s.includes("neg")) return "negative";
    return "";
  };

  function renderPagination(totalItems) {
    if (!paginationEl) return;
    const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));

    if (totalItems <= PAGE_SIZE) {
      paginationEl.innerHTML = "";
      return;
    }

    const buttons = [
      `<button class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""}>Prev</button>`
    ];

    for (let p = 1; p <= totalPages; p += 1) {
      buttons.push(
        `<button class="page-btn ${p === currentPage ? "active" : ""}" data-page="${p}">${p}</button>`
      );
    }

    buttons.push(
      `<button class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? "disabled" : ""}>Next</button>`,
      `<span class="page-info">Page ${currentPage} of ${totalPages}</span>`
    );

    paginationEl.innerHTML = buttons.join("");
  }

  function render() {
    const selected = filterEl ? filterEl.value : "All";
    const items =
      selected === "All"
        ? reviews
        : reviews.filter((r) => r.category === selected);

    if (countEl) countEl.textContent = String(items.length);
    if (avgEl) {
      const avg = items.length
        ? (
            items.reduce((acc, r) => acc + Number(r.rating || 0), 0) /
            items.length
          ).toFixed(1)
        : "0.0";
      avgEl.textContent = avg;
    }

    const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = 1;

    const start = (currentPage - 1) * PAGE_SIZE;
    const pageItems = items.slice(start, start + PAGE_SIZE);

    listEl.innerHTML =
      pageItems
        .map((r) => {
          const rating = Number(r.rating || 0);
          const stars = "★".repeat(Math.max(0, Math.min(5, Math.round(rating))));
          return `
            <article class="review-card">
              <div class="review-top">
                <div class="reviewer">
                  <div class="avatar">${initials(r.customer)}</div>
                  <div>
                    <strong>${r.customer || "Guest"}</strong>
                    <div class="review-meta">${r.category || "General"}</div>
                  </div>
                </div>
                <span class="badge ${sentimentClass(r.sentiment)}">${r.sentiment || "Neutral"}</span>
              </div>
              <p class="review-comment">${r.comment || ""}</p>
              <div class="review-rating">${stars} ${rating.toFixed(1)}</div>
            </article>
          `;
        })
        .join("") || `<div class="card"><p>No reviews found for this category.</p></div>`;

    renderPagination(items.length);
  }

  fetch("./data/reviews.json")
    .then((res) => {
      if (!res.ok) throw new Error("Failed to load reviews.json");
      return res.json();
    })
    .then((data) => {
      reviews = Array.isArray(data) ? data : [];
      currentPage = 1;
      render();
    })
    .catch((err) => {
      listEl.innerHTML = `<div class="card"><p>Error loading reviews: ${err.message}</p></div>`;
    });

  filterEl?.addEventListener("change", () => {
    currentPage = 1;
    render();
  });

  paginationEl?.addEventListener("click", (e) => {
    const btn = e.target.closest(".page-btn");
    if (!btn || btn.disabled) return;
    currentPage = Number(btn.dataset.page);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
