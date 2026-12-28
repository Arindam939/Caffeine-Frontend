const card = (p) => `
  <a class="item" href="product.html?id=${p.id}">
    <img src="${p.image}" alt="${p.title}">
    <span>₹ ${p.price}</span>
    <span>${p.title}</span>
    <span>${p.desc}</span>
  </a>`;

// which category goes into which row
const rows = {
  item_container1: "hot",
  item_container2: "cold",
  item_container3: "latte",
  item_container4: "cappuccino",
  item_container5: "cookie",
  item_container6: "food",
};

async function init() {
  const response = await fetch("data_2.json");
  if (!response.ok) throw new Error("Could not load data_2.json");
  const products = await response.json();

  for (const [id, category] of Object.entries(rows)) {
    document.getElementById(id).innerHTML = products
      .filter((p) => p.categories.includes(category))
      .map(card)
      .join("");
  }
  setupSearch(products);
}

function setupSearch(products) {
  const input = document.querySelector(".search_bar input");
  const results = document.getElementById("search_results");
  const sections = [...document.querySelector("main").children].filter((el) => el !== results);

  input.addEventListener("input", () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    const searching = words.length > 0;
    sections.forEach((el) => (el.style.display = searching ? "none" : ""));
    results.style.display = searching ? "flex" : "none";
    if (!searching) return;

    const matches = products.filter((p) => {
      const text = [p.title, p.desc, ...p.categories, ...p.keywords].join(" ").toLowerCase();
      return words.every((word) => text.includes(word));
    });
    results.innerHTML = matches.length
      ? matches.map(card).join("")
      : "<p>No products found. Try another name, like latte or cookie.</p>";
    window.scrollTo(0, 0);
  });
}

init().catch(console.error);

document.querySelectorAll('.bottom').forEach(section => {
    const container = section.querySelector('.item_container');
    const btnLeft   = section.querySelector('.slide_left');
    const btnRight  = section.querySelector('.slide_right');

    // scroll by ~80% of the visible width
    const getStep = () => container.clientWidth * 0.4;

    btnLeft.addEventListener('click', () => {
        container.scrollBy({ left: -getStep(), behavior: 'smooth' });
    });

    btnRight.addEventListener('click', () => {
        container.scrollBy({ left: getStep(), behavior: 'smooth' });
    });
});