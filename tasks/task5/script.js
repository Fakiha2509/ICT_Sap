const loginForm = document.getElementById("loginForm");
const displaySection = document.getElementById("displaySection");
const displayTitle = document.getElementById("displayTitle");
const itemsContainer = document.getElementById("itemsContainer");
const cartSection = document.getElementById("cartSection");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const orderMessage = document.getElementById("orderMessage");
const placeOrderBtn = document.getElementById("placeOrderBtn");

const reviewSection = document.getElementById("reviewSection");
const reviewForm = document.getElementById("reviewForm");
const reviewList = document.getElementById("reviewList");
const reviewText = document.getElementById("reviewText");
const rating = document.getElementById("rating");

let cart = [];
let reviews = [];

const sellerItems = [
  { name: "Pizza", price: 10, img: "https://www.foodandwine.com/thmb/iJw7N_NfcPpd-EB8rpYbzrkSFIM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/tomato-mozzarella-pizza-FT-RECIPE0725-e7244e979c504188a049623668c15b2e.jpg" },
  { name: "Burger", price: 6, img: "https://b.zmtcdn.com/data/pictures/chains/8/18138658/7c8d1e6d9612e5bee0d54a39188e95a4.jpg" },
  { name: "Pasta", price: 8, img: "https://s.lightorangebean.com/media/20240914160809/Spicy-Penne-Pasta_-done.png" },
  { name: "Sandwich", price: 5, img: "https://s.lightorangebean.com/media/20240914160809/Spicy-Penne-Pasta_-done.png" },
  { name: "Salad", price: 7, img: "https://ichef.bbci.co.uk/food/ic/food_16x9_1600/recipes/cobb_salad_62368_16x9.jpg" },
  { name: "Ice Cream", price: 4, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7hZs63JXUk2Ob1_5cvrQc3cvME50g4Lc9XQ&s" }
];

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const role = document.getElementById("role").value;

  itemsContainer.innerHTML = "";
  displaySection.style.display = "block";
  cartSection.style.display = "none";
  reviewSection.style.display = "none";
  cart = [];
  cartList.innerHTML = "";
  cartTotal.textContent = "$0";
  orderMessage.style.display = "none";

  if (role === "seller") {
    displayTitle.textContent = "Your Items to Sell";
    sellerItems.forEach(item => {
      itemsContainer.innerHTML += `
        <div class="col-md-4 mb-4">
          <div class="card food-card p-3">
            <img src="${item.img}" class="food-img mb-2">
            <h5>${item.name}</h5>
            <p class="text-muted">$${item.price}</p>
          </div>
        </div>`;
    });
  }

  if (role === "customer") {
    displayTitle.textContent = "Available Items to Buy";
    sellerItems.forEach((item, index) => {
      itemsContainer.innerHTML += `
        <div class="col-md-4 mb-4">
          <div class="card food-card p-3">
            <img src="${item.img}" class="food-img mb-2">
            <h5>${item.name}</h5>
            <p class="text-muted">$${item.price}</p>
            <button class="btn btn-sm btn-primary" onclick="addToCart(${index})">Add to Cart</button>
          </div>
        </div>`;
    });
    cartSection.style.display = "block";
  }
});

function addToCart(index) {
  cart.push(sellerItems[index]);
  renderCart();
}

function renderCart() {
  cartList.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price;
    cartList.innerHTML += `<li class="list-group-item">${item.name} <span>$${item.price}</span></li>`;
  });
  cartTotal.textContent = "$" + total;
}

placeOrderBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    orderMessage.textContent = "Your cart is empty!";
    orderMessage.style.display = "block";
    orderMessage.style.color = "red";
    return;
  }

  orderMessage.textContent = "Order placed! Your food will arrive soon.";
  orderMessage.style.display = "block";
  orderMessage.style.color = "green";

  cart = [];
  cartList.innerHTML = "";
  cartTotal.textContent = "$0";
  reviewSection.style.display = "block";
});

reviewForm.addEventListener("submit", function (e) {
  e.preventDefault();
  reviews.push({ text: reviewText.value, stars: rating.value });
  renderReviews();
  reviewForm.reset();
});

function renderReviews() {
  reviewList.innerHTML = "";
  reviews.forEach(r => {
    reviewList.innerHTML += `<li class="list-group-item">${r.stars} - ${r.text}</li>`;
  });
}
