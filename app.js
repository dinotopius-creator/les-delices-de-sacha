// Les délices de Sacha — logique de la boutique (JavaScript simple, sans dépendance)

const PRODUCTS = [
  { id: "cookie", name: "Cookie trois chocolats", desc: "Pépites noir, lait et blanc, cœur encore fondant.", price: 3.5, cat: "cookies", sym: "s-cookie", bg: "#FFE7C7", tag: "Cookie" },
  { id: "brookie", name: "Brookie fondant", desc: "Un brownie intense recouvert de pâte à cookie dorée.", price: 4.5, cat: "cookies", sym: "s-brookie", bg: "#FFD3DB", tag: "Brookie" },
  { id: "boite", name: "Boîte de 6 cookies", desc: "Pour partager, ou pas. Un mélange de nos parfums du jour.", price: 18, cat: "cookies", sym: "s-cookie", bg: "#FFF0C2", tag: "Boîte" },
  { id: "roule", name: "Roulé à la cannelle", desc: "Pâte briochée, cannelle et glaçage sucré à la vanille.", price: 4.2, cat: "viennoiseries", sym: "s-roll", bg: "#FFE1C8", tag: "Viennoiserie" },
  { id: "donut", name: "Donut glaçage rose", desc: "Moelleux, glacé à la framboise, parsemé de billes de sucre.", price: 3.2, cat: "viennoiseries", sym: "s-donut", bg: "#EBDDF7", tag: "Viennoiserie" },
  { id: "cupcake", name: "Cupcake vanille-fraise", desc: "Crème légère à la vanille sur un cœur de confiture de fraise.", price: 4, cat: "gateaux", sym: "s-cupcake", bg: "#FFE0E6", tag: "Gâteau" },
  { id: "eclair", name: "Éclair au chocolat", desc: "Pâte à choux, crème au chocolat noir, glaçage brillant.", price: 4.5, cat: "gateaux", sym: "s-eclair", bg: "#DDF0CC", tag: "Gâteau" },
  { id: "tarte", name: "Tarte citron meringuée", desc: "Sablé croquant, crème de citron acidulée, meringue dorée.", price: 5.5, cat: "gateaux", sym: "s-tarte", bg: "#FFF0C2", tag: "Gâteau" },
  { id: "macarons", name: "Macarons framboise (x6)", desc: "Coques craquantes et ganache à la framboise.", price: 9, cat: "douceurs", sym: "s-macaron", bg: "#FFD3DB", tag: "Douceur" }
];

const CATEGORIES = [
  { id: "all", label: "Tout voir" },
  { id: "cookies", label: "Cookies & brookies" },
  { id: "viennoiseries", label: "Viennoiseries" },
  { id: "gateaux", label: "Gâteaux" },
  { id: "douceurs", label: "Douceurs" }
];

const SLOTS = [
  { id: "s1", label: "Aujourd'hui, 17h – 19h" },
  { id: "s2", label: "Demain, 8h – 10h" },
  { id: "s3", label: "Samedi, 10h – 12h" }
];

const STORAGE_KEY = "les-delices-de-sacha:cart";
let savedCart = {};
try {
  savedCart = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
} catch (_) {
  savedCart = {};
}
const state = { cat: "all", cart: savedCart, slot: "s1", added: null };
let addedTimer = null;

const $ = (id) => document.getElementById(id);
const fmt = (n) => n.toFixed(2).replace(".", ",") + " €";
const byId = (id) => PRODUCTS.find((p) => p.id === id);

function totals() {
  let total = 0, count = 0;
  PRODUCTS.forEach((p) => {
    const q = state.cart[p.id] || 0;
    total += q * p.price;
    count += q;
  });
  return { total, count };
}

/* ---------- Rendu ---------- */
function renderCats() {
  $("cats").innerHTML = CATEGORIES.map((c) =>
    `<button class="btn pill${state.cat === c.id ? " active" : ""}" data-cat="${c.id}">${c.label}</button>`
  ).join("");
}

function renderProducts() {
  const list = state.cat === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === state.cat);
  $("products").innerHTML = list.map((p) => `
    <article class="card product-card">
      <div class="product-tile" style="background:${p.bg}">
        <span class="product-tag">${p.tag}</span>
        <svg class="pic" width="170" height="170" viewBox="0 0 100 100" aria-hidden="true" style="filter:drop-shadow(0 16px 12px rgba(43,18,24,.28))"><use href="#${p.sym}"/></svg>
      </div>
      <div class="product-body">
        <h3 class="disp">${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-foot">
          <span class="disp price">${fmt(p.price)}</span>
          <button class="btn add-btn${state.added === p.id ? " added" : ""}" data-add="${p.id}" aria-label="Ajouter ${p.name} au panier">${state.added === p.id ? "Ajouté" : "Ajouter"}</button>
        </div>
      </div>
    </article>`).join("");
}

function renderCart() {
  const { total, count } = totals();
  $("cart-count").textContent = count;
  $("cart-total").textContent = fmt(total);
  $("recap-count").textContent = count + " article(s)";
  $("recap-total").textContent = fmt(total);
  $("go-form").hidden = count === 0;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));

  const lines = PRODUCTS.filter((p) => state.cart[p.id] > 0);
  if (lines.length === 0) {
    $("cart-lines").innerHTML = `
      <div class="cart-empty">
        <svg width="110" height="110" viewBox="0 0 100 100" aria-hidden="true"><use href="#s-cookie"/></svg>
        <p>Ton panier est vide. Un cookie, peut-être ?</p>
        <a class="btn" href="#boutique" data-close>Voir la boutique</a>
      </div>`;
    return;
  }
  $("cart-lines").innerHTML = lines.map((p) => `
    <div class="line">
      <div class="line-pic" style="background:${p.bg}"><svg width="48" height="48" viewBox="0 0 100 100" aria-hidden="true"><use href="#${p.sym}"/></svg></div>
      <div class="line-info">
        <div class="line-name">${p.name}</div>
        <div class="line-sum">${fmt(p.price * state.cart[p.id])}</div>
      </div>
      <div class="qty">
        <button class="btn round" data-dec="${p.id}" aria-label="Retirer un ${p.name}">−</button>
        <span>${state.cart[p.id]}</span>
        <button class="btn round plus" data-add="${p.id}" aria-label="Ajouter un ${p.name}">+</button>
      </div>
    </div>`).join("");
}

function renderSlots() {
  $("slots").innerHTML = SLOTS.map((s) =>
    `<button class="btn slot${state.slot === s.id ? " active" : ""}" data-slot="${s.id}">${s.label}</button>`
  ).join("");
}

/* ---------- Actions ---------- */
function addToCart(id) {
  state.cart[id] = (state.cart[id] || 0) + 1;
  state.added = id;
  clearTimeout(addedTimer);
  addedTimer = setTimeout(() => { state.added = null; renderProducts(); }, 900);
  renderProducts();
  renderCart();
}

function removeFromCart(id) {
  state.cart[id] = (state.cart[id] || 0) - 1;
  if (state.cart[id] <= 0) delete state.cart[id];
  renderCart();
}

function showStep(step) {
  ["cart", "form", "done"].forEach((s) => { $("view-" + s).hidden = s !== step; });
}

function openCart() {
  showStep("cart");
  renderCart();
  $("cart").hidden = false;
  $("cart-close").focus();
}

function closeCart() {
  $("cart").hidden = true;
  $("open-cart").focus();
}

/* ---------- Événements ---------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("button, a");
  if (!t) return;
  if (t.dataset.cat) { state.cat = t.dataset.cat; renderCats(); renderProducts(); }
  else if (t.dataset.add) addToCart(t.dataset.add);
  else if (t.dataset.dec) removeFromCart(t.dataset.dec);
  else if (t.dataset.slot) { state.slot = t.dataset.slot; renderSlots(); }
  else if (t.hasAttribute("data-close")) closeCart();
});

$("open-cart").addEventListener("click", openCart);
$("cart-close").addEventListener("click", closeCart);
$("cart-backdrop").addEventListener("click", closeCart);
$("go-form").addEventListener("click", () => { renderSlots(); showStep("form"); $("prenom").focus(); });
$("back-cart").addEventListener("click", () => showStep("cart"));
$("confirm").addEventListener("click", () => {
  const name = $("prenom").value.trim();
  const slot = SLOTS.find((s) => s.id === state.slot);
  if (!name) {
    $("prenom").focus();
    $("prenom").setCustomValidity("Indique ton prénom pour confirmer la commande.");
    $("prenom").reportValidity();
    return;
  }
  $("prenom").setCustomValidity("");
  $("thanks").textContent = name ? "Merci " + name + " !" : "Merci !";
  $("done-text").textContent = "Ta commande de " + fmt(totals().total) + " est enregistrée. Retrait : " + slot.label + ".";
  showStep("done");
});
$("finish").addEventListener("click", () => {
  state.cart = {};
  $("prenom").value = "";
  renderCart();
  closeCart();
});
$("prenom").addEventListener("input", () => $("prenom").setCustomValidity(""));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("cart").hidden) closeCart(); });

/* ---------- Animation d'accueil ---------- */
function bindIntro() {
  const intro = $("intro");
  $("skip-intro").addEventListener("click", () => { intro.style.display = "none"; });
}
bindIntro();
$("replay-intro").addEventListener("click", () => {
  const old = $("intro");
  const fresh = old.cloneNode(true); // un nouveau noeud relance toutes les animations CSS
  fresh.style.display = "";
  old.replaceWith(fresh);
  bindIntro();
});

/* ---------- Démarrage ---------- */
renderCats();
renderProducts();
renderCart();
