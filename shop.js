
"use strict";

/*
  PRODUCT CATALOGUE

  Add confirmed products here after the business supplies:
  - Product names
  - Pack sizes
  - Selling prices
  - Product image filenames
  - Flooring category, where applicable

  Flooring category values:
  residential
  commercial
  industrial
  metallic

  Example:

  {
    id: "resin-kit-1",
    name: "Product name",
    category: "Epoxy Resin",
    flooringCategory: "residential",
    description: "Pack size and details",
    price: 4500,
    image: "images/product.jpg"
  }
*/

const PRODUCTS = [];

const CART_KEY = "epoxySpellCartV1";

const FLOORING_CATEGORIES = {
  residential: "Residential Epoxy Flooring",
  commercial: "Commercial Epoxy Flooring",
  industrial: "Industrial Epoxy Flooring",
  metallic: "Metallic & Decorative Epoxy"
};

/* READ SELECTED CATEGORY FROM GALLERY LINK */

const requestedCategory = new URLSearchParams(
  window.location.search
).get("category");

const selectedCategory = FLOORING_CATEGORIES[requestedCategory]
  ? requestedCategory
  : null;

const money = amount => {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0
  }).format(amount);
};

/* CATEGORY FILTER */

function getVisibleProducts() {
  if (!selectedCategory) return PRODUCTS;

  return PRODUCTS.filter(product =>
    product.flooringCategory === selectedCategory
  );
}

/* READ SAVED CART */

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  } catch {
    return [];
  }
}

/* SAVE CART */

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
}

/* FIND PRODUCT */

function productById(id) {
  return PRODUCTS.find(product => product.id === id);
}

/* CALCULATE CART TOTAL */

function cartTotal(cart = readCart()) {
  return cart.reduce((sum, item) => {
    const product = productById(item.id);

    return sum + (
      product
        ? product.price * item.quantity
        : 0
    );
  }, 0);
}

/* DISPLAY PRODUCTS */

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const pending = document.getElementById("cataloguePending");
  const status = document.getElementById("shopStatus");

  if (!grid) return;

  grid.replaceChildren();

  if (selectedCategory && status) {
    status.textContent =
      `Selected category: ${FLOORING_CATEGORIES[selectedCategory]}`;
  }

  if (!PRODUCTS.length) {
    if (pending) pending.hidden = false;

    if (status) {
      status.textContent = selectedCategory
        ? `${FLOORING_CATEGORIES[selectedCategory]} selected. The catalogue is waiting for confirmed product details and selling prices.`
        : "The catalogue is waiting for confirmed product details and selling prices.";
    }

    return;
  }

  const visibleProducts = getVisibleProducts();

  if (pending) pending.hidden = visibleProducts.length === 0;

  if (!visibleProducts.length) {
    if (pending) {
      pending.textContent = selectedCategory
        ? `No products have been assigned to ${FLOORING_CATEGORIES[selectedCategory]} yet. Please check another category or contact our team.`
        : "No products are currently available.";
    }

    if (status) {
      status.textContent =
        `${FLOORING_CATEGORIES[selectedCategory] || "Shop"} selected`;
    }

    return;
  }

  if (pending) pending.hidden = true;

  if (status) {
    status.textContent = selectedCategory
      ? `${visibleProducts.length} products in ${FLOORING_CATEGORIES[selectedCategory]}`
      : `${visibleProducts.length} products available`;
  }

  visibleProducts.forEach(product => {
    const card = document.createElement("article");

    card.className = "product-card";

    const image = document.createElement("img");

    image.src = product.image || "images/epoxy-logo.png";
    image.alt = product.name;

    image.onerror = () => {
      image.src = "images/epoxy-logo.png";
    };

    const details = document.createElement("div");

    details.className = "product-card-content";

    const category = document.createElement("p");

    category.className = "product-category";
    category.textContent = product.category || "EPOXY SUPPLIES";

    const title = document.createElement("h3");

    title.textContent = product.name;

    const description = document.createElement("p");

    description.textContent = product.description || "";

    const price = document.createElement("strong");

    price.className = "product-price";
    price.textContent = money(product.price);

    const add = document.createElement("button");

    add.className = "btn btn-gold";
    add.type = "button";
    add.textContent = "ADD TO CART";

    add.addEventListener("click", () => {
      const cart = readCart();

      const existing = cart.find(
        item => item.id === product.id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({
          id: product.id,
          quantity: 1
        });
      }

      saveCart(cart);
    });

    details.append(
      category,
      title,
      description,
      price,
      add
    );

    card.append(image, details);

    grid.appendChild(card);
  });
}

/* DISPLAY SHOPPING CART */

function renderCart() {
  const cart = readCart();

  const container = document.getElementById("cartItems");

  const total = cartTotal(cart);

  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  ["cartCount", "navCartCount"].forEach(id => {
    const element = document.getElementById(id);

    if (element) {
      element.textContent = count;
    }
  });

  const subtotal = document.getElementById("cartSubtotal");

  if (subtotal) {
    subtotal.textContent = money(total);
  }

  const checkout = document.getElementById("checkoutButton");

  if (checkout) {
    checkout.disabled = !cart.length || !total;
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

    row.className = "cart-row";

    const info = document.createElement("div");

    const name = document.createElement("strong");

    name.textContent = product.name;

    const unit = document.createElement("small");

    unit.textContent = `${money(product.price)} each`;

    info.append(name, unit);

    const quantity = document.createElement("div");

    quantity.className = "quantity-control";

    const minus = document.createElement("button");

    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute(
      "aria-label",
      `Reduce ${product.name} quantity`
    );

    const qty = document.createElement("span");

    qty.textContent = item.quantity;

    const plus = document.createElement("button");

    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute(
      "aria-label",
      `Increase ${product.name} quantity`
    );

    const remove = document.createElement("button");

    remove.type = "button";
    remove.className = "remove-item";
    remove.textContent = "Remove";

    minus.addEventListener("click", () => {
      changeQuantity(item.id, -1);
    });

    plus.addEventListener("click", () => {
      changeQuantity(item.id, 1);
    });

    remove.addEventListener("click", () => {
      saveCart(
        readCart().filter(x => x.id !== item.id)
      );
    });

    quantity.append(
      minus,
      qty,
      plus,
      remove
    );

    const line = document.createElement("strong");

    line.textContent = money(
      product.price * item.quantity
    );

    row.append(info, quantity, line);

    container.appendChild(row);
  });
}

/* CHANGE PRODUCT QUANTITY */

function changeQuantity(id, delta) {
  const cart = readCart();

  const item = cart.find(x => x.id === id);

  if (!item) return;

  item.quantity += delta;

  saveCart(
    cart.filter(x => x.quantity > 0)
  );
}

/* CLEAR CART */

document.getElementById("clearCart")?.addEventListener(
  "click",
  () => saveCart([])
);

/* PROCEED TO CHECKOUT */

document.getElementById("checkoutButton")?.addEventListener(
  "click",
  () => {
    if (readCart().length) {
      window.location.href = "checkout.html";
    }
  }
);

/* CHECKOUT AND INVOICE GENERATION */

const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {
  const cart = readCart();

  if (!cart.length || !cartTotal()) {

    checkoutForm.innerHTML = `
      <p class="checkout-warning">
        Your cart is empty. Please select products before
        proceeding to checkout.
      </p>

      <a class="btn btn-gold" href="shop.html">
        RETURN TO SHOP
      </a>
    `;

  } else {

    checkoutForm.addEventListener("submit", event => {
      event.preventDefault();

      if (!checkoutForm.reportValidity()) return;

      const form = new FormData(checkoutForm);

      const customer = {
        name: String(form.get("name")).trim(),
        phone: String(form.get("phone")).trim(),
        email: String(form.get("email")).trim(),
        location: String(form.get("location")).trim(),
        address: String(form.get("address")).trim()
      };

      const currentCart = readCart();

      const invoiceNumber =
        `ESK-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${Math.floor(1000 + Math.random() * 9000)}`;

      const items = currentCart.map(item => {
        const product = productById(item.id);

        return product
          ? {
              name: product.name,
              quantity: item.quantity,
              price: product.price,
              total: product.price * item.quantity
            }
          : null;
      }).filter(Boolean);

      const total = items.reduce(
        (sum, item) => sum + item.total,
        0
      );

      if (!items.length || !total) return;

      const panel = document.getElementById("invoicePanel");

      if (!panel) return;

      panel.innerHTML = `
        <div class="invoice-document">

          <div class="invoice-top">

            <div>
              <p class="eyebrow dark-eyebrow">
                EPOXY SPELL KENYA
              </p>

              <h2>PROFORMA INVOICE</h2>
            </div>

            <span class="invoice-mark">ESK</span>

          </div>

          <div class="invoice-meta">

            <div>
              <small>INVOICE NUMBER</small>
              <strong>${escapeHTML(invoiceNumber)}</strong>
            </div>

            <div>
              <small>DATE</small>
              <strong>${new Date().toLocaleDateString("en-KE")}</strong>
            </div>

          </div>

          <h3>Customer Details</h3>

          <p>
            <strong>${escapeHTML(customer.name)}</strong><br>
            ${escapeHTML(customer.phone)}
            ${customer.email
              ? `<br>${escapeHTML(customer.email)}`
              : ""
            }
            <br>
            ${escapeHTML(customer.location)}
            ${customer.address
              ? `<br>${escapeHTML(customer.address)}`
              : ""
            }
          </p>

          <div class="invoice-table-wrap">

            <table class="invoice-table">

              <thead>
                <tr>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Unit Price</th>
                  <th>Total</th>
                </tr>
              </thead>

              <tbody>
                ${items.map(item => `
                  <tr>
                    <td>${escapeHTML(item.name)}</td>
                    <td>${item.quantity}</td>
                    <td>${money(item.price)}</td>
                    <td>${money(item.total)}</td>
                  </tr>
                `).join("")}
              </tbody>

            </table>

          </div>

          <div class="invoice-grand-total">
            <span>INVOICE TOTAL</span>
            <strong>${money(total)}</strong>
          </div>

          <p class="invoice-note">
            This is a proforma invoice generated from your cart.
            Delivery charges, if applicable, will be confirmed
            by our team.
          </p>

          <button
            type="button"
            class="btn btn-gold"
            id="sendOrderWhatsApp"
          >
            SEND ORDER VIA WHATSAPP
          </button>

          <button
            type="button"
            class="btn btn-outline-dark print-invoice"
            id="printInvoice"
          >
            PRINT / SAVE INVOICE
          </button>

        </div>
      `;

      /* WHATSAPP ORDER MESSAGE */

      const message = [
        "Hello Epoxy Spell Kenya, I would like to place this order.",
        `Invoice: ${invoiceNumber}`,
        `Name: ${customer.name}`,
        `Phone: ${customer.phone}`,
        `Email: ${customer.email || "Not provided"}`,
        `Delivery location: ${customer.location}`,
        `Address/instructions: ${customer.address || "Not provided"}`,
        "",
        "ORDER ITEMS:",
        ...items.map(item =>
          `${item.name} | Qty: ${item.quantity} | Unit: KSh ${item.price} | Total: KSh ${item.total}`
        ),
        "",
        `TOTAL: KSh ${total}`,
        "",
        "Please confirm availability and delivery arrangements."
      ].join("\n");

      document.getElementById("sendOrderWhatsApp")
        .addEventListener("click", () => {

          window.open(
            `https://wa.me/254734055529?text=${encodeURIComponent(message)}`,
            "_blank",
            "noopener,noreferrer"
          );

        });

      /* PRINT OR SAVE INVOICE */

      document.getElementById("printInvoice")
        .addEventListener("click", () => {
          window.print();
        });

      panel.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    });

  }
}

/* PROTECT INVOICE TEXT */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

/* INITIAL DISPLAY */

renderProducts();
renderCart();
