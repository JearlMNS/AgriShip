// ---------- DATA ----------
// Simple illustrated placeholder (emoji on a colored tile) used for sample products
function tileImage(emoji, bg) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">' +
    '<rect width="400" height="300" fill="' + bg + '"/>' +
    '<text x="200" y="185" font-size="130" text-anchor="middle">' + emoji + '</text></svg>';
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const FALLBACK_IMAGE = tileImage("🥬", "#DCE8D6");

const sampleProducts = [
  { id: 1, name: "Fresh Tomatoes", price: 80, unit: "kg", stock: 25,
    description: "Picked this morning, no pesticide.", location: "Cagayan de Oro",
    image: "image/tomatoe.jpg", sellerName: "Mang Tonyo" },
  { id: 2, name: "Sweet Corn", price: 15, unit: "piece", stock: 120,
    description: "Young and sweet, great for boiling or grilling.", location: "Bukidnon",
    image: tileImage("🌽", "#FCEBB8"), sellerName: "Aling Rosa" },
  { id: 3, name: "Lakatan Bananas", price: 60, unit: "kg", stock: 40,
    description: "Ripe and fragrant, grown on a small family farm.", location: "Opol, Misamis Oriental",
    image: tileImage("🍌", "#FBE7A1"), sellerName: "Mang Tonyo" },
  { id: 4, name: "Eggplant", price: 50, unit: "kg", stock: 18,
    description: "Glossy and tender, perfect for tortang talong.", location: "Cagayan de Oro",
    image: tileImage("🍆", "#E4D6EE"), sellerName: "Kuya Jun" },
  { id: 5, name: "Pineapples", price: 45, unit: "piece", stock: 30,
    description: "Del Monte-area pineapples, sweet with low acidity.", location: "Manolo Fortich",
    image: tileImage("🍍", "#F8E3B0"), sellerName: "Aling Rosa" },
  { id: 6, name: "Kangkong", price: 20, unit: "bundle", stock: 60,
    description: "Fresh river-cut greens, tied in generous bundles.", location: "Iligan City",
    image: tileImage("🥬", "#D5E8CF"), sellerName: "Kuya Jun" },
  { id: 7, name: "Calamansi", price: 70, unit: "kg", stock: 12,
    description: "Juicy and sour, ideal for juice and marinades.", location: "Gingoog City",
    image: tileImage("🍋", "#F3EFB2"), sellerName: "Ate Liza" },
  { id: 8, name: "Red Onions", price: 120, unit: "sack", stock: 0,
    description: "Dry and firm, sold by the sack.", location: "Claveria",
    image: tileImage("🧅", "#F3D4D4"), sellerName: "Ate Liza" },
];

const sampleMessage = {
  id: 1,
  productId: 1,
  chatId: "1-Maria",
  sender: "Maria",
  text: "Is the price negotiable?",
  time: "2026-12-08 10:30",
};

let products = sampleProducts;
let messages = [sampleMessage];

// Returns true if saved, false if the browser storage is full or blocked.
function saveData() {
  try {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("messages", JSON.stringify(messages));
    return true;
  } catch (e) {
    return false;
  }
}

function loadData() {
  try {
    const savedProducts = localStorage.getItem("products");
    const savedMessages = localStorage.getItem("messages");
    if (savedProducts) products = JSON.parse(savedProducts);
    if (savedMessages) messages = JSON.parse(savedMessages);
  } catch (e) {
    // corrupted data: fall back to the sample data
  }
}

loadData();

// ---------- DISPLAY NAME (US0) ----------
function getUserName() {
  return localStorage.getItem("userName");
}

function showNameState() {
  if (!document.getElementById("nameSection")) return;
  const name = getUserName();
  document.getElementById("nameSection").hidden = name !== null;
  document.getElementById("welcomeText").textContent = name ? "Hi, " + name : "";
}

document.getElementById("nameForm")?.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("nameInput").value.trim();
  if (name === "") {
    document.getElementById("nameError").textContent = "Please enter your name.";
    return;
  }
  localStorage.setItem("userName", name);
  document.getElementById("nameError").textContent = "";
  showNameState();
  renderProducts();
});

showNameState();

// ---------- PRODUCT PAGE (US1) ----------
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const emptyMessage = document.getElementById("emptyMessage");
  if (!grid) return;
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
    img.onerror = function () { img.onerror = null; img.src = FALLBACK_IMAGE; };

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

// ---------- POPUP (US2, US5) ----------
let lastFocused = null;

function openModal(productId) {
  const product = products.find(function (p) { return p.id === productId; });
  if (!product) return;
  lastFocused = document.activeElement;

  const modalImg = document.getElementById("modalImage");
  modalImg.onerror = function () { modalImg.onerror = null; modalImg.src = FALLBACK_IMAGE; };
  modalImg.src = product.image;
  document.getElementById("modalImage").alt = product.name;
  document.getElementById("modalName").textContent = product.name;
  document.getElementById("modalPrice").textContent =
    "₱" + product.price + " per " + product.unit;
  document.getElementById("modalStock").textContent =
    product.stock > 0 ? "Stock: " + product.stock : "Sold out";
  document.getElementById("modalDescription").textContent = product.description;
  document.getElementById("modalLocation").textContent = "Location: " + product.location;
  document.getElementById("modalSeller").textContent = "Seller: " + product.sellerName;

  const isOwner = getUserName() !== null && product.sellerName === getUserName();

  const chatButton = document.getElementById("chatButton");
  chatButton.disabled = product.stock === 0;
  chatButton.textContent = product.stock === 0 ? "Sold out" : "Chat with seller";
  chatButton.dataset.id = product.id;
  chatButton.hidden = isOwner; // AC3.4

  const deleteButton = document.getElementById("modalDelete");
  deleteButton.dataset.id = product.id;
  deleteButton.hidden = !isOwner; // AC5.1

  document.getElementById("productModal").hidden = false;
  document.getElementById("closeModal").focus();
}

function closeModal() {
  const modal = document.getElementById("productModal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if (lastFocused) lastFocused.focus();
}

document.getElementById("productGrid")?.addEventListener("click", function (event) {
  const card = event.target.closest(".product-card");
  if (!card) return;
  openModal(Number(card.dataset.id));
});

document.getElementById("productGrid")?.addEventListener("keydown", function (event) {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".product-card");
  if (!card) return;
  event.preventDefault();
  openModal(Number(card.dataset.id));
});

document.getElementById("closeModal")?.addEventListener("click", closeModal);
document.getElementById("productModal")?.addEventListener("click", function (event) {
  if (event.target === event.currentTarget) closeModal();
});

document.getElementById("chatButton")?.addEventListener("click", function (event) {
  if (event.currentTarget.disabled) return;
  if (getUserName() === null) {
    closeModal();
    document.getElementById("nameInput")?.focus();
    return;
  }
  window.location.href = "chat.html?product=" + event.currentTarget.dataset.id;
});

document.getElementById("modalDelete")?.addEventListener("click", function (event) {
  const id = Number(event.currentTarget.dataset.id);
  if (!confirm("Delete this listing?")) return; // AC5.3: cancel keeps it
  products = products.filter(function (p) { return p.id !== id; });
  messages = messages.filter(function (m) { return m.productId !== id; });
  saveData();
  closeModal();
  renderProducts();
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closeModal();
});

// ---------- SELL FORM (US4) ----------
function validateSellForm() {
  const name = document.getElementById("productName").value.trim();
  const price = Number(document.getElementById("productPrice").value);
  const stock = Number(document.getElementById("productStock").value);
  const description = document.getElementById("productDescription").value.trim();
  const location = document.getElementById("productLocation").value.trim();
  const file = document.getElementById("productImage").files[0];

  if (getUserName() === null) return "Please set your display name on the Products page first.";
  if (name === "") return "Please enter a product name.";
  if (!(price > 0)) return "Price must be more than 0.";
  if (!Number.isInteger(stock) || stock < 1) return "Stock must be a whole number of 1 or more.";
  if (description === "") return "Please enter a description.";
  if (location === "") return "Please enter a location.";
  if (!file) return "Please attach a photo.";
  if (file.size > 500 * 1024) return "Photo must be under 500 KB.";
  return "";
}

function readImage(file) {
  return new Promise(function (resolve, reject) {
    const reader = new FileReader();
    reader.onload = function () { resolve(reader.result); };
    reader.onerror = function () { reject(reader.error); };
    reader.readAsDataURL(file);
  });
}

document.getElementById("sellForm")?.addEventListener("submit", async function (event) {
  event.preventDefault();
  const error = document.getElementById("formError");
  const message = validateSellForm();
  error.textContent = message;
  if (message !== "") return;

  let image;
  try {
    image = await readImage(document.getElementById("productImage").files[0]);
  } catch (e) {
    error.textContent = "Could not read the photo. Please try another one.";
    return;
  }

  const newProduct = {
    id: Date.now(),
    name: document.getElementById("productName").value.trim(),
    price: Number(document.getElementById("productPrice").value),
    unit: document.getElementById("productUnit").value,
    stock: Number(document.getElementById("productStock").value),
    description: document.getElementById("productDescription").value.trim(),
    location: document.getElementById("productLocation").value.trim(),
    image: image,
    sellerName: getUserName(),
  };
  products.push(newProduct);

  if (!saveData()) {
    products.pop();
    error.textContent = "Could not save: browser storage is full. Try a smaller photo.";
    return;
  }
  window.location.href = "index.html";
});

// ---------- PROFILE (US5, US6, US7) ----------
function getChatIds(productId) {
  const ids = [];
  messages.forEach(function (m) {
    if (m.productId === productId && !ids.includes(m.chatId)) {
      ids.push(m.chatId);
    }
  });
  return ids;
}

function renderProfile(keepNote) {
  const box = document.getElementById("myListings");
  if (!box) return;
  const me = getUserName();
  const note = document.getElementById("profileNote");
  box.innerHTML = "";

  if (me === null) {
    note.textContent = "Please set your display name on the Products page first.";
    return;
  }
  const mine = products.filter(function (p) { return p.sellerName === me; });
  if (!keepNote) note.textContent = mine.length === 0 ? "You have not posted anything yet." : "";

  mine.forEach(function (p) {
    const chats = getChatIds(p.id);
    const item = document.createElement("article");
    item.className = "my-listing";
    item.dataset.id = p.id;

    const title = document.createElement("h3");
    title.textContent = p.name;
    const info = document.createElement("p");
    info.textContent =
      (p.stock > 0 ? "Stock: " + p.stock : "Sold out (Stock: 0)") +
      " | Chats: " + chats.length;

    const stockLabel = document.createElement("label");
    stockLabel.textContent = "New stock for " + p.name + " ";
    const stockInput = document.createElement("input");
    stockInput.type = "number";
    stockInput.className = "stock-input";
    stockInput.min = "0";
    stockInput.step = "1";
    stockLabel.appendChild(stockInput);

    const stockBtn = document.createElement("button");
    stockBtn.className = "stock-btn";
    stockBtn.textContent = "Update stock";
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete listing";

    item.append(title, info, stockLabel, stockBtn, deleteBtn);

    chats.forEach(function (id) {
      const link = document.createElement("a");
      link.href = "chat.html?product=" + p.id + "&chat=" + encodeURIComponent(id);
      link.textContent = "Open chat with " + id.split("-").slice(1).join("-");
      item.appendChild(link);
    });
    box.appendChild(item);
  });
}

renderProfile();

document.getElementById("myListings")?.addEventListener("click", function (event) {
  const item = event.target.closest(".my-listing");
  if (!item) return;
  const id = Number(item.dataset.id);
  const note = document.getElementById("profileNote");

  if (event.target.classList.contains("delete-btn")) {
    if (!confirm("Delete this listing?")) return;
    products = products.filter(function (p) { return p.id !== id; });
    messages = messages.filter(function (m) { return m.productId !== id; });
    saveData();
    renderProfile();
  }

  if (event.target.classList.contains("stock-btn")) {
    const value = item.querySelector(".stock-input").value;
    const newStock = Number(value);
    if (value === "" || !Number.isInteger(newStock) || newStock < 0) {
      note.textContent = "Stock must be a whole number, 0 or more.";
      return;
    }
    products.find(function (p) { return p.id === id; }).stock = newStock;
    saveData();
    note.textContent = "";
    renderProfile();
  }
});

// ---------- CHAT (US3) ----------
const chatParams = new URLSearchParams(window.location.search);
const chatProductId = Number(chatParams.get("product"));
const chatProduct = products.find(function (p) { return p.id === chatProductId; });
const chatId = chatParams.get("chat") || chatProductId + "-" + getUserName();

function renderChat() {
  const list = document.getElementById("chatMessages");
  if (!list) return;
  const note = document.getElementById("chatNote");
  document.getElementById("chatTitle").textContent =
    chatProduct ? "Chat about: " + chatProduct.name : "Product not found";
  note.textContent = "";
  if (getUserName() === null) {
    note.textContent = "Please set your display name on the Products page first.";
  } else if (chatProduct && chatProduct.sellerName === getUserName() && !chatParams.get("chat")) {
    note.textContent = "This is your own listing. Open buyer chats from your profile.";
  }

  list.innerHTML = "";
  messages.filter(function (m) { return m.chatId === chatId; }).forEach(function (m) {
    const item = document.createElement("li");
    item.className = m.sender === getUserName() ? "msg mine" : "msg";
    item.textContent = m.sender + ": " + m.text;
    list.appendChild(item);
  });
  list.scrollTop = list.scrollHeight;
}

document.getElementById("chatForm")?.addEventListener("submit", function (event) {
  event.preventDefault();
  const input = document.getElementById("chatInput");
  const text = input.value.trim();
  if (text === "" || !chatProduct || getUserName() === null) return; // AC3.3
  if (document.getElementById("chatNote").textContent !== "") return;
  messages.push({
    id: Date.now(), productId: chatProductId, chatId: chatId,
    sender: getUserName(), text: text, time: new Date().toLocaleString(),
  });
  saveData();
  input.value = "";
  renderChat();
});

renderChat();// ---------- DATA ----------
// Simple illustrated placeholder (emoji on a colored tile) used for sample products
function tileImage(emoji, bg) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">' +
    '<rect width="400" height="300" fill="' + bg + '"/>' +
    '<text x="200" y="185" font-size="130" text-anchor="middle">' + emoji + '</text></svg>';
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const FALLBACK_IMAGE = tileImage("🥬", "#DCE8D6");

const sampleProducts = [
  { id: 1, name: "Fresh Tomatoes", price: 80, unit: "kg", stock: 25,
    description: "Picked this morning, no pesticide.", location: "Cagayan de Oro",
    image: "image/tomatoe.jpg", sellerName: "Mang Tonyo" },
  { id: 2, name: "Sweet Corn", price: 15, unit: "piece", stock: 120,
    description: "Young and sweet, great for boiling or grilling.", location: "Bukidnon",
    image: tileImage("🌽", "#FCEBB8"), sellerName: "Aling Rosa" },
  { id: 3, name: "Lakatan Bananas", price: 60, unit: "kg", stock: 40,
    description: "Ripe and fragrant, grown on a small family farm.", location: "Opol, Misamis Oriental",
    image: tileImage("🍌", "#FBE7A1"), sellerName: "Mang Tonyo" },
  { id: 4, name: "Eggplant", price: 50, unit: "kg", stock: 18,
    description: "Glossy and tender, perfect for tortang talong.", location: "Cagayan de Oro",
    image: tileImage("🍆", "#E4D6EE"), sellerName: "Kuya Jun" },
  { id: 5, name: "Pineapples", price: 45, unit: "piece", stock: 30,
    description: "Del Monte-area pineapples, sweet with low acidity.", location: "Manolo Fortich",
    image: tileImage("🍍", "#F8E3B0"), sellerName: "Aling Rosa" },
  { id: 6, name: "Kangkong", price: 20, unit: "bundle", stock: 60,
    description: "Fresh river-cut greens, tied in generous bundles.", location: "Iligan City",
    image: tileImage("🥬", "#D5E8CF"), sellerName: "Kuya Jun" },
  { id: 7, name: "Calamansi", price: 70, unit: "kg", stock: 12,
    description: "Juicy and sour, ideal for juice and marinades.", location: "Gingoog City",
    image: tileImage("🍋", "#F3EFB2"), sellerName: "Ate Liza" },
  { id: 8, name: "Red Onions", price: 120, unit: "sack", stock: 0,
    description: "Dry and firm, sold by the sack.", location: "Claveria",
    image: tileImage("🧅", "#F3D4D4"), sellerName: "Ate Liza" },
];

const sampleMessage = {
  id: 1,
  productId: 1,
  chatId: "1-Maria",
  sender: "Maria",
  text: "Is the price negotiable?",
  time: "2026-12-08 10:30",
};

let products = sampleProducts;
let messages = [sampleMessage];

// Returns true if saved, false if the browser storage is full or blocked.
function saveData() {
  try {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("messages", JSON.stringify(messages));
    return true;
  } catch (e) {
    return false;
  }
}

function loadData() {
  try {
    const savedProducts = localStorage.getItem("products");
    const savedMessages = localStorage.getItem("messages");
    if (savedProducts) products = JSON.parse(savedProducts);
    if (savedMessages) messages = JSON.parse(savedMessages);
  } catch (e) {
    // corrupted data: fall back to the sample data
  }
}

loadData();

// ---------- DISPLAY NAME (US0) ----------
function getUserName() {
  return localStorage.getItem("userName");
}

function showNameState() {
  if (!document.getElementById("nameSection")) return;
  const name = getUserName();
  document.getElementById("nameSection").hidden = name !== null;
  document.getElementById("welcomeText").textContent = name ? "Hi, " + name : "";
}

document.getElementById("nameForm")?.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("nameInput").value.trim();
  if (name === "") {
    document.getElementById("nameError").textContent = "Please enter your name.";
    return;
  }
  localStorage.setItem("userName", name);
  document.getElementById("nameError").textContent = "";
  showNameState();
  renderProducts();
});

showNameState();

// ---------- PRODUCT PAGE (US1) ----------
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const emptyMessage = document.getElementById("emptyMessage");
  if (!grid) return;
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
    img.onerror = function () { img.onerror = null; img.src = FALLBACK_IMAGE; };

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

// ---------- POPUP (US2, US5) ----------
let lastFocused = null;

function openModal(productId) {
  const product = products.find(function (p) { return p.id === productId; });
  if (!product) return;
  lastFocused = document.activeElement;

  const modalImg = document.getElementById("modalImage");
  modalImg.onerror = function () { modalImg.onerror = null; modalImg.src = FALLBACK_IMAGE; };
  modalImg.src = product.image;
  document.getElementById("modalImage").alt = product.name;
  document.getElementById("modalName").textContent = product.name;
  document.getElementById("modalPrice").textContent =
    "₱" + product.price + " per " + product.unit;
  document.getElementById("modalStock").textContent =
    product.stock > 0 ? "Stock: " + product.stock : "Sold out";
  document.getElementById("modalDescription").textContent = product.description;
  document.getElementById("modalLocation").textContent = "Location: " + product.location;
  document.getElementById("modalSeller").textContent = "Seller: " + product.sellerName;

  const isOwner = getUserName() !== null && product.sellerName === getUserName();

  const chatButton = document.getElementById("chatButton");
  chatButton.disabled = product.stock === 0;
  chatButton.textContent = product.stock === 0 ? "Sold out" : "Chat with seller";
  chatButton.dataset.id = product.id;
  chatButton.hidden = isOwner; // AC3.4

  const deleteButton = document.getElementById("modalDelete");
  deleteButton.dataset.id = product.id;
  deleteButton.hidden = !isOwner; // AC5.1

  document.getElementById("productModal").hidden = false;
  document.getElementById("closeModal").focus();
}

function closeModal() {
  const modal = document.getElementById("productModal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if (lastFocused) lastFocused.focus();
}

document.getElementById("productGrid")?.addEventListener("click", function (event) {
  const card = event.target.closest(".product-card");
  if (!card) return;
  openModal(Number(card.dataset.id));
});

document.getElementById("productGrid")?.addEventListener("keydown", function (event) {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".product-card");
  if (!card) return;
  event.preventDefault();
  openModal(Number(card.dataset.id));
});

document.getElementById("closeModal")?.addEventListener("click", closeModal);
document.getElementById("productModal")?.addEventListener("click", function (event) {
  if (event.target === event.currentTarget) closeModal();
});

document.getElementById("chatButton")?.addEventListener("click", function (event) {
  if (event.currentTarget.disabled) return;
  if (getUserName() === null) {
    closeModal();
    document.getElementById("nameInput")?.focus();
    return;
  }
  window.location.href = "chat.html?product=" + event.currentTarget.dataset.id;
});

document.getElementById("modalDelete")?.addEventListener("click", function (event) {
  const id = Number(event.currentTarget.dataset.id);
  if (!confirm("Delete this listing?")) return; // AC5.3: cancel keeps it
  products = products.filter(function (p) { return p.id !== id; });
  messages = messages.filter(function (m) { return m.productId !== id; });
  saveData();
  closeModal();
  renderProducts();
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closeModal();
});

// ---------- SELL FORM (US4) ----------
function validateSellForm() {
  const name = document.getElementById("productName").value.trim();
  const price = Number(document.getElementById("productPrice").value);
  const stock = Number(document.getElementById("productStock").value);
  const description = document.getElementById("productDescription").value.trim();
  const location = document.getElementById("productLocation").value.trim();
  const file = document.getElementById("productImage").files[0];

  if (getUserName() === null) return "Please set your display name on the Products page first.";
  if (name === "") return "Please enter a product name.";
  if (!(price > 0)) return "Price must be more than 0.";
  if (!Number.isInteger(stock) || stock < 1) return "Stock must be a whole number of 1 or more.";
  if (description === "") return "Please enter a description.";
  if (location === "") return "Please enter a location.";
  if (!file) return "Please attach a photo.";
  if (file.size > 500 * 1024) return "Photo must be under 500 KB.";
  return "";
}

function readImage(file) {
  return new Promise(function (resolve, reject) {
    const reader = new FileReader();
    reader.onload = function () { resolve(reader.result); };
    reader.onerror = function () { reject(reader.error); };
    reader.readAsDataURL(file);
  });
}

document.getElementById("sellForm")?.addEventListener("submit", async function (event) {
  event.preventDefault();
  const error = document.getElementById("formError");
  const message = validateSellForm();
  error.textContent = message;
  if (message !== "") return;

  let image;
  try {
    image = await readImage(document.getElementById("productImage").files[0]);
  } catch (e) {
    error.textContent = "Could not read the photo. Please try another one.";
    return;
  }

  const newProduct = {
    id: Date.now(),
    name: document.getElementById("productName").value.trim(),
    price: Number(document.getElementById("productPrice").value),
    unit: document.getElementById("productUnit").value,
    stock: Number(document.getElementById("productStock").value),
    description: document.getElementById("productDescription").value.trim(),
    location: document.getElementById("productLocation").value.trim(),
    image: image,
    sellerName: getUserName(),
  };
  products.push(newProduct);

  if (!saveData()) {
    products.pop();
    error.textContent = "Could not save: browser storage is full. Try a smaller photo.";
    return;
  }
  window.location.href = "index.html";
});

// ---------- PROFILE (US5, US6, US7) ----------
function getChatIds(productId) {
  const ids = [];
  messages.forEach(function (m) {
    if (m.productId === productId && !ids.includes(m.chatId)) {
      ids.push(m.chatId);
    }
  });
  return ids;
}

function renderProfile(keepNote) {
  const box = document.getElementById("myListings");
  if (!box) return;
  const me = getUserName();
  const note = document.getElementById("profileNote");
  box.innerHTML = "";

  if (me === null) {
    note.textContent = "Please set your display name on the Products page first.";
    return;
  }
  const mine = products.filter(function (p) { return p.sellerName === me; });
  if (!keepNote) note.textContent = mine.length === 0 ? "You have not posted anything yet." : "";

  mine.forEach(function (p) {
    const chats = getChatIds(p.id);
    const item = document.createElement("article");
    item.className = "my-listing";
    item.dataset.id = p.id;

    const title = document.createElement("h3");
    title.textContent = p.name;
    const info = document.createElement("p");
    info.textContent =
      (p.stock > 0 ? "Stock: " + p.stock : "Sold out (Stock: 0)") +
      " | Chats: " + chats.length;

    const stockLabel = document.createElement("label");
    stockLabel.textContent = "New stock for " + p.name + " ";
    const stockInput = document.createElement("input");
    stockInput.type = "number";
    stockInput.className = "stock-input";
    stockInput.min = "0";
    stockInput.step = "1";
    stockLabel.appendChild(stockInput);

    const stockBtn = document.createElement("button");
    stockBtn.className = "stock-btn";
    stockBtn.textContent = "Update stock";
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete listing";

    item.append(title, info, stockLabel, stockBtn, deleteBtn);

    chats.forEach(function (id) {
      const link = document.createElement("a");
      link.href = "chat.html?product=" + p.id + "&chat=" + encodeURIComponent(id);
      link.textContent = "Open chat with " + id.split("-").slice(1).join("-");
      item.appendChild(link);
    });
    box.appendChild(item);
  });
}

renderProfile();

document.getElementById("myListings")?.addEventListener("click", function (event) {
  const item = event.target.closest(".my-listing");
  if (!item) return;
  const id = Number(item.dataset.id);
  const note = document.getElementById("profileNote");

  if (event.target.classList.contains("delete-btn")) {
    if (!confirm("Delete this listing?")) return;
    products = products.filter(function (p) { return p.id !== id; });
    messages = messages.filter(function (m) { return m.productId !== id; });
    saveData();
    renderProfile();
  }

  if (event.target.classList.contains("stock-btn")) {
    const value = item.querySelector(".stock-input").value;
    const newStock = Number(value);
    if (value === "" || !Number.isInteger(newStock) || newStock < 0) {
      note.textContent = "Stock must be a whole number, 0 or more.";
      return;
    }
    products.find(function (p) { return p.id === id; }).stock = newStock;
    saveData();
    note.textContent = "";
    renderProfile();
  }
});

// ---------- CHAT (US3) ----------
const chatParams = new URLSearchParams(window.location.search);
const chatProductId = Number(chatParams.get("product"));
const chatProduct = products.find(function (p) { return p.id === chatProductId; });
const chatId = chatParams.get("chat") || chatProductId + "-" + getUserName();

function renderChat() {
  const list = document.getElementById("chatMessages");
  if (!list) return;
  const note = document.getElementById("chatNote");
  document.getElementById("chatTitle").textContent =
    chatProduct ? "Chat about: " + chatProduct.name : "Product not found";
  note.textContent = "";
  if (getUserName() === null) {
    note.textContent = "Please set your display name on the Products page first.";
  } else if (chatProduct && chatProduct.sellerName === getUserName() && !chatParams.get("chat")) {
    note.textContent = "This is your own listing. Open buyer chats from your profile.";
  }

  list.innerHTML = "";
  messages.filter(function (m) { return m.chatId === chatId; }).forEach(function (m) {
    const item = document.createElement("li");
    item.className = m.sender === getUserName() ? "msg mine" : "msg";
    item.textContent = m.sender + ": " + m.text;
    list.appendChild(item);
  });
  list.scrollTop = list.scrollHeight;
}

document.getElementById("chatForm")?.addEventListener("submit", function (event) {
  event.preventDefault();
  const input = document.getElementById("chatInput");
  const text = input.value.trim();
  if (text === "" || !chatProduct || getUserName() === null) return; // AC3.3
  if (document.getElementById("chatNote").textContent !== "") return;
  messages.push({
    id: Date.now(), productId: chatProductId, chatId: chatId,
    sender: getUserName(), text: text, time: new Date().toLocaleString(),
  });
  saveData();
  input.value = "";
  renderChat();
});

renderChat();
