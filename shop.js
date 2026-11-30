"use strict";

/*
  EPOXY SPELL KENYA SHOP
  Product photos are stored in the images/ folder.
  All products in this catalogue have a selling price in KSh.
  Prices not specifically supplied by the owner are provisional estimates.
*/

const WHATSAPP_NUMBER = "254734055529";
const CART_KEY = "epoxySpellCartV1";

const CATEGORIES = [
  { id: "resin", name: "Epoxy Resin & Hardener", description: "Resins, hardeners and self-levelling systems.", image: "images/shop-category-resin.jpg" },
  { id: "primers", name: "Primers & Base Coats", description: "Epoxy primers, bonding primers and moisture barriers.", image: "images/shop-category-primers.jpg" },
  { id: "pigments", name: "Pigments & Decorative Materials", description: "Metallic pigments, colour pastes, glitter and terrazzo flakes.", image: "images/shop-category-pigments.jpg" },
  { id: "aggregates", name: "Aggregates & Fillers", description: "Quartz sand, silica sand, anti-slip aggregates and epoxy fillers.", image: "images/shop-category-aggregates.jpg" },
  { id: "topcoats", name: "Topcoats & Protective Coatings", description: "Clear coats, sealers, polyurethane and specialised coatings.", image: "images/shop-category-topcoats.jpg" },
  { id: "tools", name: "Epoxy Application Tools", description: "Rollers, squeegees, trowels, mixing tools and buckets.", image: "images/shop-category-tools.jpg" }
];

/*
  OWNER-CONFIRMED PRICES:
  Epoxy Resin 20 L = KSh 4,500; 10 L = KSh 2,250; 5 L = KSh 1,100
  Epoxy Hardener 5 L = KSh 1,200
  Epoxy Primer, Bonding Primer, Moisture Barrier and Base Coat 5 L = KSh 2,000 each
  Clear Epoxy Topcoat 5 L = KSh 2,500
  Epoxy Sealer 5 L = KSh 1,500
  Polyurethane Topcoat 5 L = KSh 1,750
  Protective Clear Coat 5 L = KSh 2,500

  The remaining prices are provisional catalogue estimates. Check supplier
  costs and product specifications before accepting customer orders.
*/
const PRODUCTS = [
  { id: "epoxy-resin-20l", categoryId: "resin", category: "EPOXY RESIN", name: "Epoxy Resin", pack: "20 L bucket", description: "Epoxy resin supplied in a 20-litre bucket.", price: 4500, image: "images/product-epoxy-resin-20l.jpg" },
  { id: "epoxy-resin-10l", categoryId: "resin", category: "EPOXY RESIN", name: "Epoxy Resin", pack: "10 L bucket", description: "Epoxy resin supplied in a 10-litre bucket.", price: 2250, image: "images/product-epoxy-resin-10l.jpg" },
  { id: "epoxy-resin-5l", categoryId: "resin", category: "EPOXY RESIN", name: "Epoxy Resin", pack: "5 L bucket", description: "Epoxy resin supplied in a 5-litre bucket.", price: 1100, image: "images/product-epoxy-resin-5l.jpg" },
  { id: "epoxy-hardener-5l", categoryId: "resin", category: "EPOXY HARDENER", name: "Epoxy Hardener", pack: "5 L jerrican", description: "Hardener component for compatible epoxy systems.", price: 1200, image: "images/product-epoxy-hardener-5l.jpg" },
  { id: "self-levelling-epoxy", categoryId: "resin", category: "EPOXY SYSTEM", name: "Self-Levelling Epoxy System", pack: "Pack size to be confirmed", description: "Self-levelling epoxy flooring system. Confirm pack contents and suitability before ordering.", price: 23400, image: "images/product-self-levelling-epoxy.jpg" },

  { id: "epoxy-primer-5l", categoryId: "primers", category: "PRIMER", name: "Epoxy Primer", pack: "5 L pack", description: "Primer for preparing suitable flooring substrates.", price: 2000, image: "images/product-epoxy-primer-5l.jpg" },
  { id: "bonding-primer-5l", categoryId: "primers", category: "PRIMER", name: "Bonding Primer", pack: "5 L pack", description: "Bonding primer for compatible coating applications.", price: 2000, image: "images/product-bonding-primer-5l.jpg" },
  { id: "moisture-barrier-5l", categoryId: "primers", category: "MOISTURE BARRIER", name: "Moisture Barrier", pack: "5 L pack", description: "Moisture-control coating. Confirm substrate suitability with our team.", price: 2000, image: "images/product-moisture-barrier-5l.jpg" },
  { id: "epoxy-base-coat-5l", categoryId: "primers", category: "BASE COAT", name: "Epoxy Base Coat", pack: "5 L pack", description: "Base coat for compatible epoxy flooring systems.", price: 2000, image: "images/product-epoxy-base-coat-5l.jpg" },

  { id: "metallic-pigment-1kg", categoryId: "pigments", category: "PIGMENT", name: "Metallic Epoxy Pigment", pack: "1 kg pack", description: "Metallic colour pigment for decorative epoxy finishes.", price: 1350, image: "images/product-metallic-pigment-1kg.jpg" },
  { id: "epoxy-colour-paste-500g", categoryId: "pigments", category: "COLOUR PASTE", name: "Epoxy Colour Paste", pack: "500 g pack", description: "Colour paste for compatible epoxy applications.", price: 720, image: "images/product-epoxy-colour-paste-500g.jpg" },
  { id: "epoxy-glitter-500g", categoryId: "pigments", category: "DECORATIVE MATERIAL", name: "Epoxy Glitter", pack: "500 g pack", description: "Decorative glitter for suitable resin finishes.", price: 900, image: "images/product-epoxy-glitter-500g.jpg" },
  { id: "terrazzo-flakes-2kg", categoryId: "pigments", category: "TERRAZZO FLAKES", name: "Terrazzo Flakes", pack: "2 kg pack", description: "Decorative flakes for epoxy flake flooring systems.", price: 1800, image: "images/product-terrazzo-flakes-2kg.jpg" },

  { id: "quartz-sand-25kg", categoryId: "aggregates", category: "AGGREGATE", name: "Quartz Sand", pack: "25 kg bag", description: "Quartz aggregate for compatible resin flooring systems.", price: 2250, image: "images/product-quartz-sand-25kg.jpg" },
  { id: "silica-sand-25kg", categoryId: "aggregates", category: "AGGREGATE", name: "Silica Sand", pack: "25 kg bag", description: "Silica sand for suitable epoxy flooring applications.", price: 1350, image: "images/product-silica-sand-25kg.jpg" },
  { id: "anti-slip-aggregate-5kg", categoryId: "aggregates", category: "ANTI-SLIP AGGREGATE", name: "Anti-Slip Aggregate", pack: "5 kg pack", description: "Aggregate used to create textured, slip-resistant surfaces.", price: 1350, image: "images/product-anti-slip-aggregate-5kg.jpg" },
  { id: "epoxy-filler-5kg", categoryId: "aggregates", category: "EPOXY FILLER", name: "Epoxy Filler", pack: "5 kg pack", description: "Filler for compatible epoxy repair and preparation work.", price: 2250, image: "images/product-epoxy-filler-5kg.jpg" },

  { id: "clear-epoxy-topcoat-5l", categoryId: "topcoats", category: "CLEAR TOPCOAT", name: "Clear Epoxy Topcoat", pack: "5 L pack", description: "Clear protective finish for compatible epoxy systems.", price: 2500, image: "images/product-clear-epoxy-topcoat-5l.jpg" },
  { id: "epoxy-sealer-5l", categoryId: "topcoats", category: "SEALER", name: "Epoxy Sealer", pack: "5 L pack", description: "Sealer for suitable flooring and coating systems.", price: 1500, image: "images/product-epoxy-sealer-5l.jpg" },
  { id: "polyurethane-topcoat-5l", categoryId: "topcoats", category: "POLYURETHANE", name: "Polyurethane Topcoat", pack: "5 L pack", description: "Protective polyurethane coating. Confirm compatibility before use.", price: 1750, image: "images/product-polyurethane-topcoat-5l.jpg" },
  { id: "protective-clear-coat-5l", categoryId: "topcoats", category: "PROTECTIVE COATING", name: "Protective Clear Coat", pack: "5 L pack", description: "Clear protective coating for compatible surfaces.", price: 2500, image: "images/product-protective-clear-coat-5l.jpg" },

  { id: "epoxy-roller-9in", categoryId: "tools", category: "APPLICATION TOOL", name: "Epoxy Roller", pack: "9 inch roller", description: "Roller for suitable epoxy application work.", price: 2300, image: "images/product-epoxy-roller-9in.jpg" },
  { id: "notched-squeegee", categoryId: "tools", category: "APPLICATION TOOL", name: "Notched Squeegee", pack: "Single tool", description: "Squeegee for spreading suitable self-levelling materials.", price: 2500, image: "images/product-notched-squeegee.jpg" },
  { id: "steel-trowel", categoryId: "tools", category: "APPLICATION TOOL", name: "Steel Finishing Trowel", pack: "Single tool", description: "Trowel for spreading and finishing suitable materials.", price: 1350, image: "images/product-steel-finishing-trowel.jpg" },
  { id: "mixing-paddle", categoryId: "tools", category: "MIXING TOOL", name: "Epoxy Mixing Paddle", pack: "Single tool", description: "Mixing paddle for compatible drill mixers.", price: 1350, image: "images/product-epoxy-mixing-paddle.jpg" },
  { id: "measuring-bucket-20l", categoryId: "tools", category: "MIXING ACCESSORY", name: "Measuring / Mixing Bucket", pack: "20 L bucket", description: "Bucket for measuring and mixing materials.", price: 450, image: "images/product-mixing-bucket-20l.jpg" }
];

const money = amount => new Intl.NumberFormat("en-KE", {
  style: "currency",
  currency: "KES",
  maximumFractionDigits: 0
}).format(Number(amount) || 0);

const params = new URLSearchParams(window.location.search);
const requestedShopCategory = params.get("shopCategory");
const selectedShopCategory = CATEGORIES.some(category => category.id === requestedShopCategory)
  ? requestedShopCategory
  : null;

function readCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(item => item && typeof item.id === "string" && Number.isInteger(Number(item.quantity)) && Number(item.quantity) > 0)
      .map(item => ({ id: item.id, quantity: Math.min(99, Number(item.quantity)) }))
      .filter(item => PRODUCTS.some(product => product.id === item.id && Number.isFinite(product.price)));
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
}

function productById(id) {
  return PRODUCTS.find(product => product.id === id);
}

function cartTotal(cart = readCart()) {
  return cart.reduce((sum, item) => {
    const product = productById(item.id);
    return sum + (product && Number.isFinite(product.price) ? product.price * item.quantity : 0);
  }, 0);
}

function addToCart(productId) {
  const product = productById(productId);
  if (!product || !Number.isFinite(product.price)) return;

  const cart = readCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) existing.quantity = Math.min(99, existing.quantity + 1);
  else cart.push({ id: productId, quantity: 1 });

  saveCart(cart);
  const status = document.getElementById("shopStatus");
  if (status) status.textContent = `${product.name} (${product.pack}) added to your cart.`;
}

function makeImage(src, alt, className) {
  const image = document.createElement("img");
  image.src = src;
  image.alt = alt;
  image.loading = "lazy";
  if (className) image.className = className;
  image.addEventListener("error", () => {
    image.classList.add("image-not-uploaded");
    image.removeAttribute("src");
    image.alt = `${alt} photograph to be uploaded`;
  }, { once: true });
  return image;
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  if (!grid) return;
  grid.replaceChildren();

  CATEGORIES.forEach(category => {
    const card = document.createElement("a");
    card.className = "product-card shop-category-card";
    card.href = `shop.html?shopCategory=${encodeURIComponent(category.id)}`;

    const image = makeImage(category.image, category.name, "shop-card-image");
    const content = document.createElement("div");
    content.className = "product-card-content";

    const eyebrow = document.createElement("p");
    eyebrow.className = "product-category";
    eyebrow.textContent = "SHOP CATEGORY";

    const title = document.createElement("h3");
    title.textContent = category.name;

    const description = document.createElement("p");
    description.textContent = category.description;

    const link = document.createElement("span");
    link.className = "shop-category-link";
    link.textContent = "VIEW PRODUCTS →";

    content.append(eyebrow, title, description, link);
    card.append(image, content);
    grid.appendChild(card);
  });
}

function renderProducts() {
  const categoryGrid = document.getElementById("categoryGrid");
  const productGrid = document.getElementById("productGrid");
  const heading = document.getElementById("categoryHeading");
  const title = document.getElementById("selectedCategoryTitle");
  const description = document.getElementById("selectedCategoryDescription");
  const status = document.getElementById("shopStatus");
  const pending = document.getElementById("cataloguePending");

  if (!categoryGrid || !productGrid) return;

  if (!selectedShopCategory) {
    if (heading) heading.hidden = true;
    productGrid.hidden = true;
    categoryGrid.hidden = false;
    if (pending) pending.hidden = true;
    renderCategories();
    if (status) status.textContent = "Choose one of the six categories to browse its products.";
    return;
  }

  const category = CATEGORIES.find(item => item.id === selectedShopCategory);
  const visibleProducts = PRODUCTS.filter(product => product.categoryId === selectedShopCategory);

  categoryGrid.hidden = true;
  productGrid.hidden = false;
  if (heading) heading.hidden = false;
  if (title) title.textContent = category.name;
  if (description) description.textContent = category.description;
  if (status) status.textContent = `${visibleProducts.length} catalogue items in ${category.name}.`;
  if (pending) pending.hidden = true;

  productGrid.replaceChildren();

  visibleProducts.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card shop-product-card";

    const image = makeImage(product.image, `${product.name} ${product.pack}`, "shop-card-image");
    const content = document.createElement("div");
    content.className = "product-card-content";

    const categoryLabel = document.createElement("p");
    categoryLabel.className = "product-category";
    categoryLabel.textContent = product.category || category.name;

    const productName = document.createElement("h3");
    productName.textContent = product.name;

    const pack = document.createElement("p");
    pack.className = "shop-product-pack";
    pack.textContent = product.pack;

    const details = document.createElement("p");
    details.textContent = product.description;

    const price = document.createElement("strong");
    price.className = "product-price";
    price.textContent = Number.isFinite(product.price) ? money(product.price) : "Price on enquiry";

    const button = document.createElement("button");
    button.type = "button";
    if (Number.isFinite(product.price)) {
      button.className = "btn btn-gold";
      button.textContent = "ADD TO CART";
      button.addEventListener("click", () => addToCart(product.id));
    } else {
      button.className = "btn btn-outline-dark";
      button.textContent = "ENQUIRE ON WHATSAPP";
      button.addEventListener("click", () => {
        const message = `Hello Epoxy Spell Kenya, please confirm the price and availability of ${product.name} (${product.pack}).`;
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
      });
    }

    content.append(categoryLabel, productName, pack, details, price, button);
    card.append(image, content);
    productGrid.appendChild(card);
  });
}

function changeQuantity(id, delta) {
  const cart = readCart();
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.quantity = Math.min(99, item.quantity + delta);
  saveCart(cart.filter(entry => entry.quantity > 0));
}

function renderCart() {
  const cart = readCart();
  const container = document.getElementById("cartItems");
  const subtotal = document.getElementById("cartSubtotal");
  const checkout = document.getElementById("checkoutButton");
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cartTotal(cart);

  ["cartCount", "navCartCount"].forEach(id => {
    const element = document.getElementById(id);
    if (element) element.textContent = count;
  });

  if (subtotal) subtotal.textContent = money(total);
  if (checkout) checkout.disabled = !cart.length || total <= 0;
  if (!container) return;

  container.replaceChildren();
  if (!cart.length) {
    const empty = document.createElement("p");
    empty.className = "empty-cart";
    empty.textContent = "Your cart is currently empty.";
    container.appendChild(empty);
    return;
  }

  cart.forEach(item => {
    const product = productById(item.id);
    if (!product) return;

    const row = document.createElement("div");
    row.className = "cart-row shop-cart-row";

    // Cart uses the same product image as the Shop listing.
    const image = makeImage(product.image, `${product.name} ${product.pack}`, "shop-cart-product-image");

    const info = document.createElement("div");
    info.className = "shop-cart-product-info";

    const name = document.createElement("strong");
    name.textContent = product.name;

    const pack = document.createElement("small");
    pack.textContent = product.pack;

    const unit = document.createElement("small");
    unit.textContent = `${money(product.price)} each`;

    info.append(name, pack, unit);

    const controls = document.createElement("div");
    controls.className = "quantity-control";

    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", `Reduce ${product.name} quantity`);
    minus.addEventListener("click", () => changeQuantity(item.id, -1));

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", `Increase ${product.name} quantity`);
    plus.addEventListener("click", () => changeQuantity(item.id, 1));

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-item";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => saveCart(readCart().filter(entry => entry.id !== item.id)));

    controls.append(minus, quantity, plus, remove);

    const lineTotal = document.createElement("strong");
    lineTotal.className = "shop-cart-line-total";
    lineTotal.textContent = money(product.price * item.quantity);

    row.append(image, info, controls, lineTotal);
    container.appendChild(row);
  });
}

document.getElementById("clearCart")?.addEventListener("click", () => saveCart([]));

document.getElementById("checkoutButton")?.addEventListener("click", () => {
  if (readCart().length && cartTotal() > 0) window.location.href = "checkout.html";
});

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[character]));
}

function generateInvoice(event) {
  event.preventDefault();
  const formElement = document.getElementById("checkoutForm");
  if (!formElement || !formElement.reportValidity()) return;

  const cart = readCart();
  const items = cart.map(item => {
    const product = productById(item.id);
    if (!product || !Number.isFinite(product.price)) return null;
    return {
      name: product.name, pack: product.pack, quantity: item.quantity,
      price: product.price, total: product.price * item.quantity
    };
  }).filter(Boolean);

  const total = items.reduce((sum, item) => sum + item.total, 0);
  const panel = document.getElementById("invoicePanel");

  if (!items.length || total <= 0 || !panel) {
    if (panel) panel.innerHTML = `<div class="invoice-empty"><h2>Your cart is empty</h2><p>Add priced products to your cart before generating an invoice.</p><a class="text-link" href="shop.html">RETURN TO SHOP →</a></div>`;
    return;
  }

  const data = new FormData(formElement);
  const customer = {
    name: String(data.get("name") || "").trim(),
    phone: String(data.get("phone") || "").trim(),
    email: String(data.get("email") || "").trim(),
    location: String(data.get("location") || "").trim(),
    address: String(data.get("address") || "").trim()
  };

  const now = new Date();
  const datePart = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("");
  const invoiceNumber = `ESK-${datePart}-${String(Math.floor(1000 + Math.random() * 9000))}`;
  const invoiceDate = now.toLocaleDateString("en-KE", { day: "2-digit", month: "long", year: "numeric" });

  const rows = items.map(item => `
    <tr>
      <td><strong>${escapeHTML(item.name)}</strong><small class="invoice-pack">${escapeHTML(item.pack)}</small></td>
      <td>${item.quantity}</td>
      <td>${money(item.price)}</td>
      <td>${money(item.total)}</td>
    </tr>
  `).join("");

  panel.innerHTML = `
    <article class="invoice-document shop-invoice-document">
      <header class="shop-invoice-header">
        <div class="shop-invoice-brand">
          <img src="images/epoxy-logo.png" alt="Epoxy Spell Kenya logo" class="shop-invoice-logo" onerror="this.style.display='none'">
          <div>
            <p class="eyebrow dark-eyebrow">EPOXY SPELL KENYA</p>
            <h2>PROFORMA INVOICE</h2>
            <p class="shop-invoice-contact">Kenya &amp; East Africa<br>WhatsApp: 0734 055 529</p>
          </div>
        </div>
        <div class="shop-invoice-number">
          <small>INVOICE NUMBER</small><strong>${escapeHTML(invoiceNumber)}</strong>
          <small>DATE</small><strong>${escapeHTML(invoiceDate)}</strong>
        </div>
      </header>
      <div class="shop-invoice-rule"></div>
      <section class="shop-invoice-customer">
        <h3>CUSTOMER DETAILS</h3>
        <p><strong>${escapeHTML(customer.name)}</strong><br>${escapeHTML(customer.phone)}${customer.email ? `<br>${escapeHTML(customer.email)}` : ""}<br>${escapeHTML(customer.location)}${customer.address ? `<br>${escapeHTML(customer.address)}` : ""}</p>
      </section>
      <div class="invoice-table-wrap shop-invoice-table-wrap">
        <table class="invoice-table shop-invoice-table">
          <thead><tr><th>PRODUCT DESCRIPTION</th><th>QTY</th><th>UNIT PRICE</th><th>AMOUNT</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <div class="shop-invoice-total-row">
        <div class="shop-invoice-total-label">GRAND TOTAL</div>
        <div class="shop-invoice-total-value"><strong>${money(total)}</strong><span class="payment-pending-stamp">PAYMENT PENDING</span></div>
      </div>
      <div class="shop-invoice-terms">
        <h3>TERMS &amp; CONDITIONS</h3>
        <p>This is a proforma invoice and not a payment receipt. Product availability, delivery charges and final delivery arrangements are subject to confirmation by Epoxy Spell Kenya.</p>
        <p>Do not send payment to unverified personal numbers. Confirm payment instructions with an authorised representative through the official business WhatsApp number: <strong>0734 055 529</strong>.</p>
      </div>
      <p class="shop-invoice-thanks">Thank you for choosing Epoxy Spell Kenya.</p>
      <div class="shop-invoice-actions no-print">
        <button type="button" class="btn btn-gold" id="sendOrderWhatsApp">SHARE INVOICE VIA WHATSAPP</button>
        <button type="button" class="btn btn-outline-dark" id="printInvoice">PRINT / SAVE PDF</button>
      </div>
    </article>
  `;

  const whatsappLines = [
    "Hello Epoxy Spell Kenya, please assist with this order.",
    `Proforma Invoice: ${invoiceNumber}`, `Date: ${invoiceDate}`,
    `Customer: ${customer.name}`, `Phone: ${customer.phone}`,
    `Email: ${customer.email || "Not provided"}`,
    `Delivery location: ${customer.location}`,
    `Address / instructions: ${customer.address || "Not provided"}`,
    "", "ORDER ITEMS:",
    ...items.map(item => `${item.name} (${item.pack}) | Qty: ${item.quantity} | Unit: ${money(item.price)} | Amount: ${money(item.total)}`),
    "", `GRAND TOTAL: ${money(total)}`, "PAYMENT STATUS: PAYMENT PENDING", "",
    "Please confirm product availability and delivery arrangements."
  ].join("\n");

  document.getElementById("sendOrderWhatsApp")?.addEventListener("click", () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappLines)}`, "_blank", "noopener,noreferrer");
  });

  document.getElementById("printInvoice")?.addEventListener("click", () => {
    document.body.classList.add("shop-checkout-print");
    window.print();
  });

  panel.scrollIntoView({ behavior: "smooth", block: "start" });
}

const checkoutForm = document.getElementById("checkoutForm");
if (checkoutForm) {
  const cart = readCart();
  if (!cart.length || cartTotal(cart) <= 0) {
    checkoutForm.innerHTML = `
      <div class="checkout-warning">
        <strong>Your cart is empty.</strong>
        <p>Please return to the Shop and add products with confirmed prices before checkout.</p>
        <a class="btn btn-gold" href="shop.html">RETURN TO SHOP</a>
      </div>
    `;
  } else {
    checkoutForm.addEventListener("submit", generateInvoice);
  }
}

/* INITIAL PAGE RENDER */
renderProducts();
renderCart();
