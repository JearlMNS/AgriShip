// One example product (a "sample" so we can test)
const sampleProduct = {
  id: 1,
  name: "Fresh Tomatoes",
  price: 80,
  unit: "kg",
  stock: 25,
  description: "Picked this morning, no pesticide.",
  location: "Cagayan de Oro",
  image: "images/tomatoes.jpg",
  sellerName: "Mang Tonyo"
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
  time: "2026-12-08 10:30"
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
console.log(products) 