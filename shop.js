"use strict";

/*
  EPOXY SPELL KENYA SHOP
  Product photos are stored in the images/ folder.
  All products in this catalogue have a selling price in KSh.
  Prices not specifically supplied by the owner are provisional estimates.

  ONLINE INVOICE INTEGRATION:
  Invoices are saved to the Cloudflare Worker and R2 bucket.
*/

const WHATSAPP_NUMBER = "254734055529";
const CART_KEY = "epoxySpellCartV1";

const INVOICE_API_URL =
  "https://epoxy-spell-invoice-api.onlymoh26.workers.dev/api/invoices";

const CATEGORIES = [
  { id: "resin", name: "Epoxy Resin & Hardener", description: "Resins, hardeners and self-levelling systems.", image: "images/shop-category-resin.jpg" },
  { id: "primers", name: "Primers & Base Coats", description: "Epoxy primers, bonding primers and moisture barriers.", image: "images/shop-category-primers.jpg" },
  { id: "pigments", name: "Pigments & Decorative Materials", description: "Metallic pigments, colour pastes, glitter and terrazzo flakes.", image: "images/shop-category-pigments.jpg" },
  { id: "aggregates", name: "Aggregates & Fillers", description: "Quartz sand, silica sand, anti-slip aggregates and epoxy fillers.", image: "images/shop-category-aggregates.jpg" },
  { id: "topcoats", name: "Topcoats & Protective Coatings", description: "Clear coats, sealers, polyurethane and specialised coatings.", image: "images/shop-category-topcoats.jpg" },
  { id: "tools", name: "Epoxy Application Tools", description: "Rollers, squeegees, trowels, mixing tools and buckets.", image: "images/shop-category-tools.jpg" }
];

const PRODUCTS = [
  { id: "epoxy-resin-20l", categoryId: "resin", category: "EPOXY RESIN", name: "Epoxy Resin", pack: "20 L bucket", description: "Epoxy resin supplied in a 20-litre bucket.", price: 4500, image: "images/product-epoxy-resin-20l.jpg" },
  { id: "epoxy-resin-10l", categoryId: "resin", category: "EPOXY RESIN", name: "Epoxy Resin", pack: "10 L bucket", description: "Epoxy resin supplied in a 10-litre bucket.", price: 2250, image: "images/product-epoxy-resin-10l.jpg" },
  { id: "epoxy-resin-5l", categoryId: "resin", category: "EPOXY RESIN", name: "Epoxy Resin", pack: "5 L bucket", description: "Epoxy resin supplied in a 5-litre bucket.", price: 1100, image: "images/product-epoxy-resin-5l.jpg" },
  { id: "epoxy-hardener-5l", categoryId: "resin", category: "EPOXY HARDENER", name: "Epoxy Hardener", pack: "5 L jerrican", description: "Hardener component for compatible epoxy systems.", price: 1200, image: "images/product-epoxy-hardener-5l.jpg" },
  { id: "self-levelling-epoxy", categoryId: "resin", category: "EPOXY SYSTEM", name: "Self-Levelling Epoxy System", pack: "Pack size to be confirmed", description: "Self-levelling epoxy flooring system. Confirm pack contents and suitability before ordering.", price: 2500, image: "images/product-self-levelling-epoxy.jpg" },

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

const money = amount =>
  "KSh " + Number(amount || 0).toLocaleString("en-KE", {
    maximumFractionDigits: 0
  });

const params = new URLSearchParams(window.location.search);
const requestedShopCategory = params.get("shopCategory");

const selectedShopCategory = CATEGORIES.some(
  category => category.id === requestedShopCategory
) ? requestedShopCategory : null;

function readCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_KEY) || "[]");

    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter(item =>
        item &&
        typeof item.id === "string" &&
        Number.isInteger(Number(item.quantity)) &&
        Number(item.quantity) > 0
      )
      .map(item => ({
        id: item.id,
        quantity: Math.min(99, Number(item.quantity))
      }))
      .filter(item =>
        PRODUCTS.some(
          product => product.id === item.id && Number.isFinite(product.price)
        )
      );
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

    return sum + (
      product && Number.isFinite(product.price)
        ? product.price * item.quantity
        : 0
    );
  }, 0);
}

function addToCart(productId) {
  const product = productById(productId);

  if (!product || !Number.isFinite(product.price)) return;

  const cart = readCart();
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity = Math.min(99, existing.quantity + 1);
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart(cart);

  const status = document.getElementById("shopStatus");

  if (status) {
    status.textContent =
      `${product.name} (${product.pack}) added to your cart.`;
  }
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
    card.href =
      `shop.html?shopCategory=${encodeURIComponent(category.id)}`;

    const image = makeImage(
      category.image,
      category.name,
      "shop-card-image"
    );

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

    if (status) {
      status.textContent =
        "Choose one of the six categories to browse its products.";
    }

    return;
  }

  const category = CATEGORIES.find(
    item => item.id === selectedShopCategory
  );

  const visibleProducts = PRODUCTS.filter(
    product => product.categoryId === selectedShopCategory
  );

  categoryGrid.hidden = true;
  productGrid.hidden = false;

  if (heading) heading.hidden = false;
  if (title) title.textContent = category.name;
  if (description) description.textContent = category.description;

  if (status) {
    status.textContent =
      `${visibleProducts.length} catalogue items in ${category.name}.`;
  }

  if (pending) pending.hidden = true;

  productGrid.replaceChildren();

  visibleProducts.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card shop-product-card";

    const image = makeImage(
      product.image,
      `${product.name} ${product.pack}`,
      "shop-card-image"
    );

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
    price.textContent = Number.isFinite(product.price)
      ? money(product.price)
      : "Price on enquiry";

    const button = document.createElement("button");
    button.type = "button";

    if (Number.isFinite(product.price)) {
      button.className = "btn btn-gold";
      button.textContent = "ADD TO CART";

      button.addEventListener("click", () => {
        addToCart(product.id);
      });
    } else {
      button.className = "btn btn-outline-dark";
      button.textContent = "ENQUIRE ON WHATSAPP";

      button.addEventListener("click", () => {
        const message =
          `Hello Epoxy Spell Kenya, please confirm the price and availability of ${product.name} (${product.pack}).`;

        window.open(
          `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
          "_blank",
          "noopener,noreferrer"
        );
      });
    }

    content.append(
      categoryLabel,
      productName,
      pack,
      details,
      price,
      button
    );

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

  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const total = cartTotal(cart);

  ["cartCount", "navCartCount"].forEach(id => {
    const element = document.getElementById(id);

    if (element) element.textContent = count;
  });

  if (subtotal) subtotal.textContent = money(total);

  if (checkout) {
    checkout.disabled = !cart.length || total <= 0;
  }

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

    const image = makeImage(
      product.image,
      `${product.name} ${product.pack}`,
      "shop-cart-product-image"
    );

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
    minus.setAttribute(
      "aria-label",
      `Reduce ${product.name} quantity`
    );

    minus.addEventListener("click", () => {
      changeQuantity(item.id, -1);
    });

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute(
      "aria-label",
      `Increase ${product.name} quantity`
    );

    plus.addEventListener("click", () => {
      changeQuantity(item.id, 1);
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-item";
    remove.textContent = "Remove";

    remove.addEventListener("click", () => {
      saveCart(
        readCart().filter(entry => entry.id !== item.id)
      );
    });

    controls.append(minus, quantity, plus, remove);

    const lineTotal = document.createElement("strong");
    lineTotal.className = "shop-cart-line-total";
    lineTotal.textContent = money(
      product.price * item.quantity
    );

    row.append(image, info, controls, lineTotal);
    container.appendChild(row);
  });
}

document.getElementById("clearCart")?.addEventListener(
  "click",
  () => saveCart([])
);

document.getElementById("checkoutButton")?.addEventListener(
  "click",
  () => {
    if (readCart().length && cartTotal() > 0) {
      window.location.href = "checkout.html";
    }
  }
);

function createInvoiceReference() {
  const now = new Date();

  const date =
    now.getFullYear() +
    String(now.getMonth() + 1).padStart(2, "0") +
    String(now.getDate()).padStart(2, "0");

  const time =
    String(now.getHours()).padStart(2, "0") +
    String(now.getMinutes()).padStart(2, "0") +
    String(now.getSeconds()).padStart(2, "0");

  return `ESK-${date}-${time}`;
}

function addShopInvoiceRow(
  tbody,
  description,
  quantity,
  unitPrice
) {
  const row = document.createElement("tr");

  const descriptionCell = document.createElement("td");
  descriptionCell.textContent = description;

  const quantityCell = document.createElement("td");
  quantityCell.textContent = quantity;

  const priceCell = document.createElement("td");
  priceCell.textContent = money(unitPrice);

  const amountCell = document.createElement("td");
  amountCell.textContent = money(quantity * unitPrice);

  row.append(
    descriptionCell,
    quantityCell,
    priceCell,
    amountCell
  );

  tbody.appendChild(row);
}

function setInvoiceStatus(message, isError = false) {
  const status = document.getElementById("shopInvoiceStatus");

  if (!status) return;

  status.hidden = false;
  status.textContent = message;
  status.style.color = isError ? "#b91c1c" : "#166534";
}

function createInvoicePayload({
  reference,
  invoiceDate,
  customer,
  items,
  total
}) {
  return {
    invoiceNumber: reference,
    date: new Date().toISOString().slice(0, 10),
    status: "PAYMENT PENDING",

    business: {
      name: "Epoxy Spell Kenya",
      phone: "0734 055 529",
      email: "",
      address: "Kenya & East Africa"
    },

    customer: {
      name: customer.name,
      phone: customer.phone,
      email: customer.email,

      // The Worker stores the customer's address field.
      // Include both delivery location and instructions.
      address: [
        customer.location,
        customer.address
      ].filter(Boolean).join(" — ")
    },

    items: items.map(item => ({
      description: `${item.name} – ${item.pack}`,
      quantity: item.quantity,
      unitPrice: item.price,
      amount: item.quantity * item.price
    })),

    subtotal: total,
    discount: 0,
    total,

    notes:
      "This is a proforma invoice, not a payment receipt. " +
      "Please confirm product availability, delivery arrangements " +
      "and official payment details with Epoxy Spell Kenya."
  };
}

async function saveInvoiceOnline(payload) {
  const response = await fetch(INVOICE_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error(
      "The invoice server returned an unreadable response."
    );
  }

  if (!response.ok || !result || result.success !== true) {
    throw new Error(
      result && result.error
        ? result.error
        : "The invoice could not be saved online."
    );
  }

  if (!result.invoiceUrl) {
    throw new Error(
      "The server saved a response but did not return an invoice link."
    );
  }

  return result.invoiceUrl;
}

function generateInvoice(event) {
  event.preventDefault();

  const formElement = document.getElementById("checkoutForm");

  if (!formElement || !formElement.reportValidity()) return;

  const cart = readCart();

  const items = cart.map(item => {
    const product = productById(item.id);

    if (!product || !Number.isFinite(product.price)) {
      return null;
    }

    return {
      name: product.name,
      pack: product.pack,
      quantity: item.quantity,
      price: product.price
    };
  }).filter(Boolean);

  const total = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  const panel = document.getElementById("invoicePanel");

  if (!items.length || total <= 0 || !panel) {
    if (panel) {
      panel.innerHTML =
        '<div class="invoice-empty">' +
        '<h2>Your cart is empty</h2>' +
        '<p>Add priced products to your cart before generating an invoice.</p>' +
        '<a class="text-link" href="shop.html">RETURN TO SHOP →</a>' +
        '</div>';
    }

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

  const reference = createInvoiceReference();

  const invoiceDate = new Date().toLocaleDateString(
    "en-KE",
    {
      day: "2-digit",
      month: "long",
      year: "numeric"
    }
  );

  panel.replaceChildren();

  const invoice = document.createElement("section");

  invoice.className =
    "quotation-invoice invoice-document";

  invoice.id = "shopProformaInvoice";

  invoice.innerHTML = `
    <div class="invoice-top">
      <table class="invoice-business-table">
        <tbody>
          <tr>
            <td class="invoice-logo-cell">
              <img
                src="images/epoxy-logo.png"
                alt="Epoxy Spell Kenya Logo"
                class="invoice-logo"
                width="100"
                height="75"
              >
            </td>
            <td class="invoice-details-cell">
              <div class="invoice-business-details">
                <h2>EPOXY SPELL KENYA</h2>
                <p>WhatsApp: 0734055529</p>
                <p>Kenya &amp; East Africa</p>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <h2 class="invoice-title">PROFORMA INVOICE</h2>
    </div>

    <div class="invoice-meta">
      <div>
        <small>INVOICE REFERENCE</small>
        <strong id="shopInvoiceReference"></strong>
      </div>
      <div>
        <small>DATE</small>
        <strong id="shopInvoiceDate"></strong>
      </div>
    </div>

    <div class="invoice-client-details">
      <h3>CLIENT DETAILS</h3>
      <p><strong>Client:</strong> <span id="shopInvoiceCustomer"></span></p>
      <p><strong>Contact:</strong> <span id="shopInvoicePhone"></span></p>
      <p><strong>Email:</strong> <span id="shopInvoiceEmail"></span></p>
      <p><strong>Delivery Location:</strong> <span id="shopInvoiceLocation"></span></p>
      <p><strong>Delivery Address / Instructions:</strong> <span id="shopInvoiceAddress"></span></p>
    </div>

    <div class="invoice-table-wrap">
      <table class="invoice-table">
        <thead>
          <tr>
            <th>DESCRIPTION</th>
            <th>QUANTITY</th>
            <th>UNIT PRICE</th>
            <th>AMOUNT</th>
          </tr>
        </thead>
        <tbody id="shopInvoiceItems"></tbody>
      </table>
    </div>

    <div class="invoice-grand-total">
      <span>GRAND TOTAL</span>
      <div class="invoice-total-right">
        <strong id="invoiceTotal">KSh 0</strong>
        <div class="payment-pending-stamp">
          PAYMENT PENDING
        </div>
      </div>
    </div>

    <div class="invoice-terms">
      <h3>TERMS &amp; CONDITIONS</h3>
      <p>
        This is a proforma invoice and not a payment receipt.
        Product availability, delivery charges and final delivery
        arrangements are subject to confirmation by Epoxy Spell Kenya.
        Clients are advised to confirm all payment details directly
        with our authorised agent through our official WhatsApp
        contact before making any payment.
      </p>
    </div>

    <p>
      <strong>Official WhatsApp:</strong>
      <a href="https://wa.me/254734055529">
        0734055529
      </a>
    </p>

    <div class="invoice-actions">
      <button
        type="button"
        class="btn btn-gold"
        id="printInvoice"
      >
        PRINT / SAVE PDF
      </button>

      <button
        type="button"
        class="btn btn-outline-dark"
        id="sendOrderWhatsApp"
        disabled
      >
        SHARE VIA WHATSAPP
      </button>

      <a
        class="btn btn-gold"
        id="onlineInvoiceButton"
        href="#"
        target="_blank"
        rel="noopener"
        hidden
      >
        OPEN ONLINE INVOICE
      </a>
    </div>

    <p class="invoice-status" id="shopInvoiceStatus" hidden></p>
  `;

  panel.appendChild(invoice);

  document.getElementById(
    "shopInvoiceReference"
  ).textContent = reference;

  document.getElementById(
    "shopInvoiceDate"
  ).textContent = invoiceDate;

  document.getElementById(
    "shopInvoiceCustomer"
  ).textContent = customer.name;

  document.getElementById(
    "shopInvoicePhone"
  ).textContent = customer.phone;

  document.getElementById(
    "shopInvoiceEmail"
  ).textContent = customer.email || "Not provided";

  document.getElementById(
    "shopInvoiceLocation"
  ).textContent = customer.location;

  document.getElementById(
    "shopInvoiceAddress"
  ).textContent = customer.address || "Not provided";

  const invoiceItems =
    document.getElementById("shopInvoiceItems");

  items.forEach(item => {
    addShopInvoiceRow(
      invoiceItems,
      `${item.name} – ${item.pack}`,
      item.quantity,
      item.price
    );
  });

  document.getElementById(
    "invoiceTotal"
  ).textContent = money(total);

  const printButton =
    document.getElementById("printInvoice");

  const whatsappButton =
    document.getElementById("sendOrderWhatsApp");

  const onlineButton =
    document.getElementById("onlineInvoiceButton");

  printButton.addEventListener("click", () => {
    window.print();
  });

  const payload = createInvoicePayload({
    reference,
    invoiceDate,
    customer,
    items,
    total
  });

  setInvoiceStatus(
    "Saving your invoice securely online. Please wait..."
  );

  // Prevent duplicate invoice submissions while saving.
  const submitButton = formElement.querySelector(
    'button[type="submit"], input[type="submit"]'
  );

  if (submitButton) submitButton.disabled = true;

  saveInvoiceOnline(payload)
    .then(invoiceUrl => {
      onlineButton.href = invoiceUrl;
      onlineButton.hidden = false;

      whatsappButton.disabled = false;

      setInvoiceStatus(
        "Invoice saved online successfully. You can now open it, share it on WhatsApp, or print/save it as PDF."
      );

      const whatsappMessage = [
        "Hello, please find your Epoxy Spell Kenya proforma invoice.",
        "",
        `Invoice Reference: ${reference}`,
        `Grand Total: ${money(total)}`,
        "Payment Status: PAYMENT PENDING",
        "",
        "View your invoice online:",
        invoiceUrl,
        "",
        "Please confirm product availability and official payment details with Epoxy Spell Kenya before making payment."
      ].join("\n");

      whatsappButton.addEventListener("click", () => {
        const whatsappUrl =
          `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(
          whatsappUrl,
          "_blank",
          "noopener,noreferrer"
        );
      });

      // Keep the cart until the customer has a saved invoice.
      // Do not automatically clear the cart.
    })
    .catch(error => {
      console.error("Online invoice save failed:", error);

      setInvoiceStatus(
        "The invoice preview is ready, but it could not be saved online. Please check your internet connection and try again. Do not share this preview as a permanent online invoice.",
        true
      );

      // No online invoice link is displayed unless the Worker
      // confirms that it has saved the invoice.
      onlineButton.hidden = true;
      whatsappButton.disabled = true;
    })
    .finally(() => {
      if (submitButton) submitButton.disabled = false;
    });

  invoice.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

const checkoutForm =
  document.getElementById("checkoutForm");

if (checkoutForm) {
  const cart = readCart();

  if (!cart.length || cartTotal(cart) <= 0) {
    checkoutForm.innerHTML = `
      <div class="checkout-warning">
        <strong>Your cart is empty.</strong>
        <p>
          Please return to the Shop and add products with
          confirmed prices before checkout.
        </p>
        <a class="btn btn-gold" href="shop.html">
          RETURN TO SHOP
        </a>
      </div>
    `;
  } else {
    checkoutForm.addEventListener(
      "submit",
      generateInvoice
    );
  }
}

const yearElement =
  document.getElementById("currentYear");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

renderProducts();
renderCart();
