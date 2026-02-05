let cart = []

function addToCart(item, price) {
  const existingItem = cart.find(i => i.name === item)
  if (existingItem) {
    existingItem.quantity++
  } else {
    cart.push({ name: item, price: price, quantity: 1 })
  }

  document.getElementById("cartCount").innerText =
    cart.reduce((sum, i) => sum + i.quantity, 0)

  updateCartModal()
}

function updateCartModal() {
  const cartItemsDiv = document.getElementById("cartItems")
  let total = 0

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>No items in cart.</p>"
  } else {
    let html = `<table class="table table-striped">
    <thead>
      <tr>
        <th>Item</th>
        <th>Qty</th>
        <th>Price</th>
        <th>Action</th>
      </tr>
    </thead><tbody>`

    cart.forEach((i, index) => {
      total += i.price * i.quantity
      html += `
      <tr>
        <td>${i.name}</td>
        <td>${i.quantity}</td>
        <td>${i.price * i.quantity}</td>
        <td>
          <button class="btn btn-sm btn-primary" onclick="incrementItem(${index})">+</button>
          <button class="btn btn-sm btn-warning" onclick="decrementItem(${index})">-</button>
          <button class="btn btn-sm btn-danger" onclick="removeFromCart(${index})">Remove</button>
        </td>
      </tr>`
    })

    html += "</tbody></table>"
    cartItemsDiv.innerHTML = html
  }

  document.getElementById("cartTotal").innerText = total
}

function incrementItem(index) {
  cart[index].quantity++
  updateCartModal()
  document.getElementById("cartCount").innerText =
    cart.reduce((sum, i) => sum + i.quantity, 0)
}

function decrementItem(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity--
  } else {
    cart.splice(index, 1)
  }
  updateCartModal()
  document.getElementById("cartCount").innerText =
    cart.reduce((sum, i) => sum + i.quantity, 0)
}

function removeFromCart(index) {
  cart.splice(index, 1)
  updateCartModal()
  document.getElementById("cartCount").innerText =
    cart.reduce((sum, i) => sum + i.quantity, 0)
}

function placeOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty!")
  } else {
    document.getElementById("orderConfirmation").innerHTML =
      "<p class='order-confirm'>✅ Order placed successfully!</p>"
    cart = []
    document.getElementById("cartCount").innerText = 0
    updateCartModal()
  }
}

document.getElementById("cartBtn").addEventListener("click", () => {
  new bootstrap.Modal(document.getElementById("cartModal")).show()
})
