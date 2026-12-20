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
