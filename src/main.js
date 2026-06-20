import './style.css'

/* =========================
   PRODUITS (TES 16 BONBONS)
========================= */

const products = [
  { id: 1, name: "Dragibus", price: 2, image: "/images/haribo-120g-dragibus.jpg", stock: 10 },
  { id: 2, name: "Tagada", price: 2, image: "/images/haribo-120g-tagada.jpg", stock: 10 },
  { id: 3, name: "World Mix", price: 2, image: "/images/haribo-120g-world-mix.jpg", stock: 10 },
  { id: 4, name: "Happy Life", price: 2, image: "/images/haribo-120g-happy-life.jpg", stock: 10 },
  { id: 5, name: "Tagada Pik", price: 2, image: "/images/haribo-100g-tagada-qui-pik.jpg", stock: 10 },
  { id: 6, name: "Goldbear", price: 2, image: "/images/haribo-120g-goldbear.jpg", stock: 10 },
  { id: 7, name: "Car en Sac", price: 2, image: "/images/haribo-120g-car-en-sac.jpg", stock: 10 },
  { id: 8, name: "Croco", price: 2, image: "/images/haribo-120g-croco.jpg", stock: 10 },
  { id: 9, name: "Polka", price: 2, image: "/images/haribo-120g-polka.jpg", stock: 10 },
  { id: 10, name: "Miami", price: 2, image: "/images/haribo-120g-miami.jpg", stock: 10 },
  { id: 11, name: "Schtroumpfs", price: 2, image: "/images/haribo-120g-schtroumpfs.jpg", stock: 10 },
  { id: 12, name: "Croco Pik", price: 2, image: "/images/haribo-120g-croco-pik.jpg", stock: 10 },
  { id: 13, name: "Mini Dragibus", price: 2, image: "/images/haribo-120g-mini-dragibus.jpg", stock: 10 },
  { id: 14, name: "Star Mint", price: 2, image: "/images/haribo-100g-star-mint-sav-menthe.jpg", stock: 10 },
  { id: 15, name: "Pixel Pik", price: 2, image: "/images/haribo-100g-pixel-pik.jpg", stock: 10 },
  { id: 16, name: "Delir Pik", price: 2, image: "/images/haribo-120g-delir-pik.jpg", stock: 10 }
]

/* =========================
   STATE
========================= */

let currentUser = null
let cart = []
let stock = {}

products.forEach(p => stock[p.id] = p.stock)

/* =========================
   PAGE
========================= */

document.querySelector('#app').innerHTML = `
<header>
  <h1>🍬 Gourmandiz PRO</h1>
</header>

<input id="search" placeholder="🔍 Rechercher...">

<div id="products"></div>

<h2>🛒 Panier</h2>
<div id="cart"></div>

<button id="checkout">💳 Commander</button>

<h2>📦 Commandes</h2>
<div id="orders"></div>
`

/* =========================
   AFFICHAGE PRODUITS
========================= */

const productsDiv = document.getElementById("products")

function renderProducts(list = products) {
  productsDiv.innerHTML = ""

  list.forEach(p => {
    productsDiv.innerHTML += `
      <div class="card">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>${p.price} €</p>
        <p>Stock: ${stock[p.id]}</p>

        <div class="center">
          <button onclick="addToCart(${p.id})">
            🛒 Ajouter
          </button>
        </div>
      </div>
    `
  })
}

renderProducts()

/* =========================
   PANIER
========================= */

window.addToCart = function(id) {
  const product = products.find(p => p.id === id)

  if (stock[id] <= 0) return alert("Rupture de stock")

  cart.push(product)
  stock[id]--

  renderCart()
  renderProducts()
}

function renderCart() {
  document.getElementById("cart").innerHTML =
    cart.length
      ? cart.map(p => `<p>🍬 ${p.name}</p>`).join("")
      : "Panier vide"
}

renderCart()

/* =========================
   COMMANDE (BASE POUR STRIPE)
========================= */

document.getElementById("checkout").addEventListener("click", () => {
  if (cart.length === 0) return alert("Panier vide")

  const order = {
    id: "CMD-" + Date.now(),
    items: [...cart],
    total: cart.length * 2,
    status: "📦 en préparation"
  }

  alert("Commande créée: " + order.id)

  console.log("👉 PRÊT POUR FIREBASE / STRIPE", order)

  cart = []
  renderCart()
})
const stripeLink = "https://buy.stripe.com/test_00w5kDeEO10H8zN0hXcbC00"

document.querySelector('#app').innerHTML += `
<div class="payment-section">
  <h2>💳 Paiement</h2>
  <button id="payBtn">Payer ma commande</button>
</div>
`

document.getElementById('payBtn').addEventListener('click', () => {
  window.open(stripeLink, '_blank')
})