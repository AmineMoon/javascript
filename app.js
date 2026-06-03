const API_URL = "http://127.0.0.1:8000/api/products";

let allProducts = [];

const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");
const productsDiv = document.getElementById("products");
const resetBtn = document.getElementById("reset");

// Fetch products
async function fetchProducts() {
  const res = await fetch(API_URL);
  const data = await res.json();
  allProducts = data;

  populateCategories(data);
  displayProducts(data);
}

// Fill category dropdown
function populateCategories(products) {
  const categories = [...new Set(products.map(p => p.category))];

  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categorySelect.appendChild(option);
  });
}

// Display products
function displayProducts(products) {
  productsDiv.innerHTML = "";

  if (products.length === 0) {
    productsDiv.innerHTML = "<p>No products found</p>";
    return;
  }

  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>Price: $${p.price}</p>
      <p>Category: ${p.category}</p>
    `;

    productsDiv.appendChild(div);
  });
}

// Apply filters
function applyFilters() {
  let filtered = allProducts;

  const search = searchInput.value.toLowerCase();
  const category = categorySelect.value;
  const minPrice = parseFloat(minPriceInput.value);
  const maxPrice = parseFloat(maxPriceInput.value);

  if (search) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(search)
    );
  }

  if (category) {
    filtered = filtered.filter(p => p.category === category);
  }

  if (!isNaN(minPrice)) {
    filtered = filtered.filter(p => p.price >= minPrice);
  }

  if (!isNaN(maxPrice)) {
    filtered = filtered.filter(p => p.price <= maxPrice);
  }

  displayProducts(filtered);
}

// Event listeners
searchInput.addEventListener("input", applyFilters);
categorySelect.addEventListener("change", applyFilters);
minPriceInput.addEventListener("input", applyFilters);
maxPriceInput.addEventListener("input", applyFilters);

 
resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  categorySelect.value = "";
  minPriceInput.value = "";
  maxPriceInput.value = "";

  displayProducts(allProducts);
});

 
fetchProducts();