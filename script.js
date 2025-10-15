document.addEventListener("DOMContentLoaded", () => {
  const showMoreBtn = document.getElementById("showMoreBtn");
  const hiddenProducts = document.querySelectorAll(".product.hidden");

  if (showMoreBtn) {
    showMoreBtn.addEventListener("click", () => {
      hiddenProducts.forEach(product => {
        product.classList.toggle("hidden");
      });

      if (showMoreBtn.textContent === "Show more") {
        showMoreBtn.textContent = "Show less";
      } else {
        showMoreBtn.textContent = "Show more";
      }
    });
  }

  const catalogGrid = document.querySelector(".catalog-grid");
  if (catalogGrid) {
    catalogGrid.addEventListener("click", (event) => {
      if (event.target.classList.contains("buy-btn")) {
        const product = event.target.closest(".product");
        const productName = product.querySelector("h3").textContent;
        alert(`${productName} added to cart!`);
      }
    });
  }
});