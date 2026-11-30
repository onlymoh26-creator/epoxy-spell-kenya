
/* =========================================
   EPOXY SPELL KENYA
   FLOORING QUOTATION CALCULATOR
   ONLINE INVOICE + WHATSAPP SHARING
========================================= */

const WHATSAPP_NUMBER = "254734055529";

const INVOICE_API =
  "https://epoxy-spell-invoice-api.onlymoh26.workers.dev/api/invoices";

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

const invoice = document.getElementById("quotationInvoice");

const actionSection = document.getElementById("quotationActions");
const saveStatus = document.getElementById("quotationSaveStatus");

const viewOnlineButton =
  document.getElementById("viewOnlineQuotation");

const shareButton =
  document.getElementById("shareQuotation");

const printButton =
  document.getElementById("printQuotation");

let savedInvoiceUrl = "";
let invoiceSaving = false;

let currentInvoiceData = null;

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

/* =========================================
   CALCULATE QUOTATION
========================================= */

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

/* =========================================
   LIVE CALCULATOR
========================================= */

areaInput.addEventListener("input", calculateQuotation);
primerInput.addEventListener("change", calculateQuotation);
flakesInput.addEventListener("change", calculateQuotation);

/* =========================================
   CATEGORY FROM GALLERY LINK
========================================= */

const urlParams = new URLSearchParams(window.location.search);
const requestedCategory = urlParams.get("category");

const categorySelect = document.getElementById("floorCategory");

if (
  requestedCategory &&
  ["residential", "commercial", "industrial", "metallic"].includes(
    requestedCategory
  )
) {
  categorySelect.value = requestedCategory;
}

/* =========================================
   INVOICE REFERENCE
========================================= */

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

/* =========================================
   ADD INVOICE TABLE ROW
========================================= */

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

/* =========================================
   ACTION BUTTON STATE
========================================= */

function setActionButtonsEnabled(enabled) {
  viewOnlineButton.disabled = !enabled;
  shareButton.disabled = !enabled;
  printButton.disabled = !enabled;
}

function showSaveStatus(message, isError = false) {
  saveStatus.textContent = message;
  saveStatus.style.color = isError ? "#c62828" : "";
}

/* =========================================
   PREPARE INVOICE DATA FOR WORKER
========================================= */

function prepareInvoiceData(calculation) {
  const customerName =
    document.getElementById("customerName").value.trim();

  const customerPhone =
    document.getElementById("customerPhone").value.trim();

  const siteLocation =
    document.getElementById("siteLocation").value.trim();

  const category = categorySelect.value;

  const reference =
    document.getElementById("invoiceReference").textContent;

  const items = [
    {
      description: "Epoxy Resin – 20 L Bucket",
      quantity: calculation.sets,
      unitPrice: PRICES.resin,
      amount: calculation.sets * PRICES.resin
    },
    {
      description: "Epoxy Hardener – 5 L Jerrican",
      quantity: calculation.sets,
      unitPrice: PRICES.hardener,
      amount: calculation.sets * PRICES.hardener
    },
    {
      description: "Epoxy Flooring Installation Labour",
      quantity: calculation.sets,
      unitPrice: PRICES.labour,
      amount: calculation.sets * PRICES.labour
    }
  ];

  if (calculation.primerSelected) {
    items.push({
      description: "Epoxy Primer – 5 kg Container",
      quantity: calculation.primerQuantity,
      unitPrice: PRICES.primer,
      amount: calculation.primerQuantity * PRICES.primer
    });
  }

  if (calculation.flakesSelected) {
    items.push({
      description: "Terrazzo Flakes – 2 kg Pack",
      quantity: calculation.flakesQuantity,
      unitPrice: PRICES.flakes,
      amount: calculation.flakesQuantity * PRICES.flakes
    });
  }

  return {
    invoiceNumber: reference,
    date: new Date().toISOString(),
    status: "PENDING",

    business: {
      name: "Epoxy Spell Kenya",
      phone: "0734055529",
      email: "",
      address: "Kenya & East Africa"
    },

    customer: {
      name: customerName,
      phone: customerPhone,
      email: "",
      address: siteLocation
    },

    items,

    subtotal: calculation.total,
    discount: 0,
    total: calculation.total,

    notes:
      "Flooring category: " +
      getCategoryName(category) +
      ". Floor area: " +
      calculation.area +
      " m². Coverage supplied: " +
      calculation.coverage +
      " m². Payment details must be confirmed with our authorised agent through official WhatsApp."
  };
}

/* =========================================
   SAVE INVOICE ONLINE
========================================= */

async function saveInvoiceOnline(invoiceData) {
  invoiceSaving = true;

  savedInvoiceUrl = "";
  setActionButtonsEnabled(false);

  showSaveStatus("Saving invoice online... Please wait.");

  try {
    const response = await fetch(INVOICE_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(invoiceData)
    });

    let result;

    try {
      result = await response.json();
    } catch {
      throw new Error("The invoice server returned an invalid response.");
    }

    if (!response.ok || !result.success || !result.invoiceUrl) {
      throw new Error(
        result.error ||
        result.message ||
        "The invoice could not be saved online."
      );
    }

    savedInvoiceUrl = result.invoiceUrl;

    setActionButtonsEnabled(true);

    showSaveStatus(
      "Invoice saved online. You can now view, share or print it."
    );

    document.getElementById("quotationStatus").textContent =
      "Invoice saved online. Reference: " +
      invoiceData.invoiceNumber +
      ". Payment status: PENDING.";

  } catch (error) {
    console.error("Invoice saving error:", error);

    showSaveStatus(
      "Invoice preview created, but online saving failed. " +
      "Please check your internet connection and generate the invoice again.",
      true
    );

    document.getElementById("quotationStatus").textContent =
      "This invoice is currently only a browser preview. It has not been saved online.";

  } finally {
    invoiceSaving = false;
  }
}

/* =========================================
   GENERATE PROFORMA INVOICE
========================================= */

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  if (!form.reportValidity()) return;

  if (invoiceSaving) {
    showSaveStatus("Your invoice is still being saved. Please wait.");
    return;
  }

  const calculation = calculateQuotation();

  if (!calculation.area || calculation.area <= 0) {
    alert("Please enter a valid floor area.");
    return;
  }

  const customerName =
    document.getElementById("customerName").value.trim();

  const customerPhone =
    document.getElementById("customerPhone").value.trim();

  const siteLocation =
    document.getElementById("siteLocation").value.trim();

  const category = categorySelect.value;

  /* Generate invoice reference and visible invoice */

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
    calculation.area + " m²";

  document.getElementById("invoiceCoverage").textContent =
    calculation.coverage + " m²";

  const invoiceItems = document.getElementById("invoiceItems");
  invoiceItems.replaceChildren();

  addInvoiceRow(
    "Epoxy Resin – 20 L Bucket",
    calculation.sets,
    PRICES.resin
  );

  addInvoiceRow(
    "Epoxy Hardener – 5 L Jerrican",
    calculation.sets,
    PRICES.hardener
  );

  addInvoiceRow(
    "Epoxy Flooring Installation Labour",
    calculation.sets,
    PRICES.labour
  );

  if (calculation.primerSelected) {
    addInvoiceRow(
      "Epoxy Primer – 5 kg Container",
      calculation.primerQuantity,
      PRICES.primer
    );
  }

  if (calculation.flakesSelected) {
    addInvoiceRow(
      "Terrazzo Flakes – 2 kg Pack",
      calculation.flakesQuantity,
      PRICES.flakes
    );
  }

  document.getElementById("invoiceTotal").textContent =
    money(calculation.total);

  invoice.hidden = false;

  actionSection.hidden = false;

  setActionButtonsEnabled(false);

  showSaveStatus("Saving invoice online...");

  document.getElementById("quotationStatus").textContent =
    "Saving this proforma invoice to online storage.";

  currentInvoiceData = prepareInvoiceData(calculation);

  invoice.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  await saveInvoiceOnline(currentInvoiceData);
});

/* =========================================
   VIEW ONLINE INVOICE
========================================= */

viewOnlineButton.addEventListener("click", function() {
  if (!savedInvoiceUrl) {
    showSaveStatus("The invoice has not been saved online yet.", true);
    return;
  }

  window.open(savedInvoiceUrl, "_blank", "noopener");
});

/* =========================================
   SHARE SAVED INVOICE LINK VIA WHATSAPP
========================================= */

shareButton.addEventListener("click", function() {
  if (!savedInvoiceUrl) {
    showSaveStatus("The invoice has not been saved online yet.", true);
    return;
  }

  const reference =
    document.getElementById("invoiceReference").textContent;

  const customer =
    document.getElementById("invoiceCustomer").textContent;

  const total =
    document.getElementById("invoiceTotal").textContent;

  const message = [
    "EPOXY SPELL KENYA",
    "FLOORING PROFORMA INVOICE",
    "",
    "Invoice Reference: " + reference,
    "Client: " + customer,
    "Estimated Total: " + total,
    "Payment Status: PENDING",
    "",
    "View the online invoice:",
    savedInvoiceUrl,
    "",
    "Please confirm payment details with our authorised agent."
  ].join("\n");

  const whatsappURL =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.open(whatsappURL, "_blank", "noopener");
});

/* =========================================
   PRINT / SAVE AS PDF
========================================= */

printButton.addEventListener("click", function() {
  if (invoice.hidden) {
    alert("Generate the proforma invoice first.");
    return;
  }

  window.print();
});

/* =========================================
   FOOTER YEAR
========================================= */

const yearElement = document.getElementById("currentYear");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* =========================================
   INITIAL CALCULATION
========================================= */

calculateQuotation();
