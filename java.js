
  
const searchEl = document.getElementById("search");
const sortEl = document.getElementById("sort");
const container = document.getElementById("cards");
const noResults = document.getElementById("no-results");

const cards = Array.from(container.querySelectorAll(".card"));
const originalOrder = [...cards];

function update() {
  const text = searchEl ? searchEl.value.toLowerCase().trim() : "";
  const sort = sortEl.value;

  let visibleCount = 0;
  cards.forEach(card => {
    const matches = card.dataset.name.toLowerCase().includes(text);
    card.classList.toggle("hidden", !matches);
    if (matches) visibleCount++;
  });

  if (noResults) {
    noResults.classList.toggle("hidden", visibleCount !== 0);
  }

  const sorted = [...originalOrder];
  if (sort === "price-asc") sorted.sort((a, b) => a.dataset.price - b.dataset.price);
  if (sort === "price-desc") sorted.sort((a, b) => b.dataset.price - a.dataset.price);
  if (sort === "name-asc") sorted.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));
  if (sort === "name-desc") sorted.sort((a, b) => b.dataset.name.localeCompare(a.dataset.name));

  sorted.forEach(card => container.appendChild(card));
}

if (searchEl) searchEl.addEventListener("input", update);
if (sortEl) sortEl.addEventListener("change", update);