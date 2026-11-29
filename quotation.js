
/* =========================================
   EPOXY SPELL KENYA
   FLOORING QUOTATION CALCULATOR
========================================= */

const WHATSAPP_NUMBER = "254734055529";

const PRICES = {
  resin: 4500,
  hardener: 1200,
  labour: 1000,
  primer: 2000,
  flakes: 1500
};

const COVERAGE_PER_SET = 10;

const form = document.getElementById("quotationForm");

const areaInput = document.getElementById("floorArea");
const primerInput = document.getElementById("includePrimer");
const flakesInput = document.getElementById("includeFlakes");

const money = amount =>
  "KSh " + Number(amount).toLocaleString("en-KE");

const getSets = area => {
  if (!Number.isFinite(area) || area <= 0) return 0;
  return Math.ceil(area / COVERAGE_PER_SET);
};

const getCategoryName = value => {
  const categories = {
    residential: "Residential Epoxy Flooring",
    commercial: "Commercial Epoxy Flooring",
    industrial: "Industrial Epoxy Flooring",
    metallic: "Metallic & Decorative Epoxy"
  };

  return categories[value] || "Residential Epoxy Flooring";
};

function calculateQuotation() {
  const area = Number(areaInput.value) || 0;
  const sets = getSets(area);

  const primerSelected = primerInput.checked;
  const flakesSelected = flakesInput.checked;

  const coverage = sets * COVERAGE_PER_SET;

  const primerQuantity = primerSelected ? sets : 0;
  const flakesQuantity = flakesSelected ? sets : 0;

  const total =
    sets * (
      PRICES.resin +
      PRICES.hardener +
      PRICES.labour +
      (primerSelected ? PRICES.primer : 0) +
      (flakesSelected ? PRICES.flakes : 0)
    );

  document.getElementById("summaryArea").textContent =
    area > 0 ? area + " m²" : "0 m²";

  document.getElementById("summarySets").textContent = sets;

  document.getElementById("summaryCoverage").textContent =
    coverage + " m²";

  document.getElementById("summaryResin").textContent = sets;

  document.getElementById("summaryHardener").textContent = sets;

  document.getElementById("summaryLabour").textContent = sets;

  document.getElementById("summaryPrimer").textContent =
    primerQuantity;

  document.getElementById("summaryFlakes").textContent =
    flakesQuantity;

  document.getElementById("summaryTotal").textContent =
    money(total);

  return {
    area,
    sets,
    coverage,
    primerSelected,
    flakesSelected,
    primerQuantity,
    flakesQuantity,
    total
  };
}


/* UPDATE CALCULATOR WHEN CUSTOMER CHANGES INPUTS */

areaInput.addEventListener("input", calculateQuotation);
primerInput.addEventListener("change", calculateQuotation);
flakesInput.addEventListener("change", calculateQuotation);


/* READ CATEGORY FROM GALLERY LINK */

const urlParams = new URLSearchParams(window.location.search);
const requestedCategory = urlParams.get("category");

const categorySelect = document.getElementById("floorCategory");

if (
  requestedCategory &&
  ["residential", "commercial", "industrial", "metallic"].includes(requestedCategory)
) {
  categorySelect.value = requestedCategory;
}


/* CREATE INVOICE REFERENCE */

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

  return "ESK-" + date + "-" + time;
}


/* ADD INVOICE TABLE ROW */

function addInvoiceRow(description, quantity, unitPrice) {
  const amount = quantity * unitPrice;

  const row = document.createElement("tr");

  const descriptionCell = document.createElement("td");
  descriptionCell.textContent = description;

  const quantityCell = document.createElement("td");
  quantityCell.textContent = quantity;

  const priceCell = document.createElement("td");
  priceCell.textContent = money(unitPrice);

  const amountCell = document.createElement("td");
  amountCell.textContent = money(amount);

  row.append(
    descriptionCell,
    quantityCell,
    priceCell,
    amountCell
  );

  document.getElementById("invoiceItems").appendChild(row);
}


/* GENERATE PROFORMA INVOICE PREVIEW */

form.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const customerName =
    document.getElementById("customerName").value.trim();

  const customerPhone =
    document.getElementById("customerPhone").value.trim();

  const siteLocation =
    document.getElementById("siteLocation").value.trim();

  const category =
    categorySelect.value;

  const calculation = calculateQuotation();

  if (!calculation.area || calculation.area <= 0) {
    alert("Please enter a valid floor area.");
    return;
  }

  const {
    area,
    sets,
    coverage,
    primerSelected,
    flakesSelected,
    primerQuantity,
    flakesQuantity,
    total
  } = calculation;

  const invoice = document.getElementById("quotationInvoice");

  document.getElementById("invoiceReference").textContent =
    createInvoiceReference();

  document.getElementById("invoiceDate").textContent =
    new Date().toLocaleDateString("en-KE", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });

  document.getElementById("invoiceCustomer").textContent =
    customerName;

  document.getElementById("invoicePhone").textContent =
    customerPhone;

  document.getElementById("invoiceLocation").textContent =
    siteLocation;

  document.getElementById("invoiceCategory").textContent =
    getCategoryName(category);

  document.getElementById("invoiceArea").textContent =
    area + " m²";

  document.getElementById("invoiceCoverage").textContent =
    coverage + " m²";

  const invoiceItems = document.getElementById("invoiceItems");
  invoiceItems.replaceChildren();

  addInvoiceRow(
    "Epoxy Resin – 20 L Bucket",
    sets,
    PRICES.resin
  );

  addInvoiceRow(
    "Epoxy Hardener – 5 L Jerrican",
    sets,
    PRICES.hardener
  );

  addInvoiceRow(
    "Epoxy Flooring Installation Labour",
    sets,
    PRICES.labour
  );

  if (primerSelected) {
    addInvoiceRow(
      "Epoxy Primer – 5 kg Container",
      primerQuantity,
      PRICES.primer
    );
  }

  if (flakesSelected) {
    addInvoiceRow(
      "Terrazzo Flakes – 2 kg Pack",
      flakesQuantity,
      PRICES.flakes
    );
  }

  document.getElementById("invoiceTotal").textContent =
    money(total);

  invoice.hidden = false;

  document.getElementById("quotationStatus").textContent =
    "This is a browser-generated proforma invoice preview. It has not yet been saved to permanent online storage.";

  invoice.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});


/* PRINT OR SAVE AS PDF */

document.getElementById("printQuotation").addEventListener("click", function() {
  window.print();
});


/* SHARE INVOICE SUMMARY THROUGH WHATSAPP */

document.getElementById("shareQuotation").addEventListener("click", function() {
  const invoice = document.getElementById("quotationInvoice");

  if (invoice.hidden) {
    alert("Generate the proforma invoice first.");
    return;
  }

  const reference =
    document.getElementById("invoiceReference").textContent;

  const customer =
    document.getElementById("invoiceCustomer").textContent;

  const phone =
    document.getElementById("invoicePhone").textContent;

  const location =
    document.getElementById("invoiceLocation").textContent;

  const category =
    document.getElementById("invoiceCategory").textContent;

  const area =
    document.getElementById("invoiceArea").textContent;

  const coverage =
    document.getElementById("invoiceCoverage").textContent;

  const total =
    document.getElementById("invoiceTotal").textContent;

  const message = [
    "EPOXY SPELL KENYA",
    "FLOORING PROFORMA INVOICE",
    "",
    "Reference: " + reference,
    "Client: " + customer,
    "Contact: " + phone,
    "Site Location: " + location,
    "Category: " + category,
    "Floor Area: " + area,
    "Coverage Supplied: " + coverage,
    "Estimated Total: " + total,
    "",
    "This is a preliminary proforma invoice preview.",
    "Please contact us to confirm the quotation.",
    "",
    "Epoxy Spell Kenya",
    "0734055529"
  ].join("\n");

  const whatsappURL =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.open(whatsappURL, "_blank", "noopener");
});


/* FOOTER YEAR */

const yearElement = document.getElementById("currentYear");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* INITIAL CALCULATION */

calculateQuotation();
