// One example product (a "sample" so we can test)
const sampleProduct = {
  id: 1,
  name: "Fresh Tomatoes",
  price: 80,
  unit: "kg",
  stock: 25,
  description: "Picked this morning, no pesticide.",
  location: "Cagayan de Oro",
  image: "image/tomatoe.jpg",
  sellerName: "Mang Tonyo",
};

// All products live in an array (a list)
let products = [sampleProduct];
// One example chat message
const sampleMessage = {
  id: 1,
  productId: 1,
  chatId: "1-Maria",
  sender: "Maria",
  text: "Is the price negotiable?",
  time: "2026-12-08 10:30",
};

let messages = [sampleMessage];

// Save both lists in the browser
function saveData() {
  localStorage.setItem("products", JSON.stringify(products));
  localStorage.setItem("messages", JSON.stringify(messages));
}

// Load them back when the page opens
function loadData() {
  const savedProducts = localStorage.getItem("products");
  const savedMessages = localStorage.getItem("messages");
  if (savedProducts) products = JSON.parse(savedProducts);
  if (savedMessages) messages = JSON.parse(savedMessages);
}

loadData();
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const emptyMessage = document.getElementById("emptyMessage");
  grid.innerHTML = "";
  emptyMessage.hidden = products.length > 0;

  products.forEach(function (product) {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.id = product.id;
        card.tabIndex = 0;
    card.setAttribute("role", "button");

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = "₱" + product.price + " per " + product.unit;

    const description = document.createElement("p");
    description.className = "card-description";
    description.textContent = product.description;

        const stock = document.createElement("p");
    stock.textContent = product.stock > 0 ? "Stock: " + product.stock : "Sold out";

    card.append(img, name, price, description, stock);

    if (product.stock === 0) {
      card.classList.add("sold-out");

      const badge = document.createElement("span");
      badge.className = "sold-out-badge";
      badge.textContent = "SOLD OUT";
      badge.setAttribute("aria-hidden", "true");
      card.appendChild(badge);
    }

    grid.appendChild(card);
  });
}

renderProducts();

function openModal(productId) {
  const product = products.find(function (p) {
    return p.id === productId;
  });
  if (!product) return;

  document.getElementById("modalImage").src = product.image;
  document.getElementById("modalImage").alt = product.name;
  document.getElementById("modalName").textContent = product.name;
  document.getElementById("modalPrice").textContent =
    "₱" + product.price + " per " + product.unit;
  document.getElementById("modalStock").textContent =
    product.stock > 0 ? "Stock: " + product.stock : "Sold out";
  document.getElementById("modalDescription").textContent = product.description;
  document.getElementById("modalLocation").textContent = "Location: " + product.location;
  document.getElementById("modalSeller").textContent = "Seller: " + product.sellerName;

  const chatButton = document.getElementById("chatButton");
  chatButton.disabled = product.stock === 0;
  chatButton.textContent = product.stock === 0 ? "Sold out" : "Chat with seller";

  document.getElementById("productModal").hidden = false;
    document.getElementById("closeModal").focus();
}

document.getElementById("productGrid").addEventListener("click", function (event) {
  const card = event.target.closest(".product-card");
  if (!card) return;
  openModal(Number(card.dataset.id));
});

function closeModal() {
  document.getElementById("productModal").hidden = true;
}

document.getElementById("closeModal").addEventListener("click", closeModal);

document.getElementById("productModal").addEventListener("click", function (event) {
  if (event.target === event.currentTarget) closeModal();
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closeModal();
});

document.getElementById("productGrid").addEventListener("keydown", function (event) {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".product-card");
  if (!card) return;
  event.preventDefault();
  openModal(Number(card.dataset.id));
});