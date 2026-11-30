
/* =========================================
   EPOXY SPELL KENYA
   FLOORING QUOTATION CALCULATOR
   ONLINE INVOICE + WHATSAPP + PRINT/SAVE
========================================= */

const WHATSAPP_NUMBER = "254734055529";

const INVOICE_API_URL =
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
const invoiceItems = document.getElementById("invoiceItems");

let savedInvoiceUrl = "";
let savedInvoiceId = "";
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
   UPDATE CALCULATOR ON INPUT
========================================= */

areaInput.addEventListener("input", calculateQuotation);
primerInput.addEventListener("change", calculateQuotation);
flakesInput.addEventListener("change", calculateQuotation);


/* =========================================
   READ CATEGORY FROM GALLERY LINK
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
   CREATE INVOICE REFERENCE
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

  invoiceItems.appendChild(row);
}


/* =========================================
   CREATE WORKER INVOICE PAYLOAD
========================================= */

function buildWorkerInvoice(data) {
  const {
    customerName,
    customerPhone,
    siteLocation,
    category,
    calculation,
    reference,
    date
  } = data;

  const items = [
    {
      description: "Epoxy Resin – 20 L Bucket",
      quantity: calculation.sets,
      unitPrice: PRICES.resin
    },
    {
      description: "Epoxy Hardener – 5 L Jerrican",
      quantity: calculation.sets,
      unitPrice: PRICES.hardener
    },
    {
      description: "Epoxy Flooring Installation Labour",
      quantity: calculation.sets,
      unitPrice: PRICES.labour
    }
  ];

  if (calculation.primerSelected) {
    items.push({
      description: "Epoxy Primer – 5 kg Container",
      quantity: calculation.primerQuantity,
      unitPrice: PRICES.primer
    });
  }

  if (calculation.flakesSelected) {
    items.push({
      description: "Terrazzo Flakes – 2 kg Pack",
      quantity: calculation.flakesQuantity,
      unitPrice: PRICES.flakes
    });
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );

  return {
    invoiceNumber: reference,
    date: date,
    status: "PENDING",

    business: {
      name: "Epoxy Spell Kenya",
      phone: "0734 055 529",
      email: "",
      address: "Kenya"
    },

    customer: {
      name: customerName,
      phone: customerPhone,
      email: "",
      address: siteLocation
    },

    items: items.map(item => ({
      description: item.description,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      amount: item.quantity * item.unitPrice
    })),

    subtotal: subtotal,
    discount: 0,
    total: calculation.total,

    notes:
      "Flooring quotation: " +
      getCategoryName(category) +
      ". Floor area: " +
      calculation.area +
      " m². Coverage supplied: " +
      calculation.coverage +
      " m². This quotation is pending confirmation."
  };
}


/* =========================================
   ADD VIEW ONLINE BUTTON
========================================= */

function addViewOnlineButton() {
  const existingButton = document.getElementById("viewOnlineQuotation");

  if (existingButton) return existingButton;

  const shareButton = document.getElementById("shareQuotation");
  const printButton = document.getElementById("printQuotation");

  const button = document.createElement("a");

  button.id = "viewOnlineQuotation";
  button.textContent = "VIEW INVOICE ONLINE";
  button.href = "#";
  button.className = "primary";
  button.style.display = "inline-block";
  button.style.padding = "12px 16px";
  button.style.borderRadius = "7px";
  button.style.fontWeight = "bold";
  button.style.textDecoration = "none";
  button.style.textAlign = "center";
  button.style.marginRight = "8px";
  button.style.marginBottom = "8px";

  button.addEventListener("click", function(event) {
    event.preventDefault();

    if (!savedInvoiceUrl) {
      alert("Please wait until the invoice has been saved online.");
      return;
    }

    window.open(savedInvoiceUrl, "_blank", "noopener");
  });

  if (shareButton && shareButton.parentElement) {
    shareButton.parentElement.insertBefore(button, shareButton);
  } else if (printButton && printButton.parentElement) {
    printButton.parentElement.insertBefore(button, printButton);
  } else {
    invoice.appendChild(button);
  }

  return button;
}


/* =========================================
   SAVE INVOICE TO ONLINE WORKER
========================================= */

async function saveInvoiceOnline(payload) {
  const statusElement = document.getElementById("quotationStatus");

  statusElement.textContent =
    "Saving your quotation online. Please wait...";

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
    throw new Error("The invoice server returned an invalid response.");
  }

  if (!response.ok || !result.success) {
    throw new Error(
      result.error || "The quotation could not be saved online."
    );
  }

  if (!result.invoiceUrl) {
    throw new Error(
      "The invoice was saved, but the server did not return an invoice link."
    );
  }

  savedInvoiceUrl = result.invoiceUrl;
  savedInvoiceId = result.id || "";

  addViewOnlineButton();

  statusElement.textContent =
    "Quotation saved online. You can now view it, share it through WhatsApp, or print/save it.";

  return result;
}


/* =========================================
   GENERATE PROFORMA INVOICE
========================================= */

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const customerName =
    document.getElementById("customerName").value.trim();

  const customerPhone =
    document.getElementById("customerPhone").value.trim();

  const siteLocation =
    document.getElementById("siteLocation").value.trim();

  const category = categorySelect.value;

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

  const reference = createInvoiceReference();

  const invoiceDate = new Date().toLocaleDateString("en-KE", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

  /* Reset saved link for the new quotation */
  savedInvoiceUrl = "";
  savedInvoiceId = "";

  currentInvoiceData = {
    customerName,
    customerPhone,
    siteLocation,
    category,
    calculation,
    reference,
    date: invoiceDate
  };

  document.getElementById("invoiceReference").textContent =
    reference;

  document.getElementById("invoiceDate").textContent =
    invoiceDate;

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

  addViewOnlineButton();

  const shareButton = document.getElementById("shareQuotation");
  const printButton = document.getElementById("printQuotation");

  if (shareButton) {
    shareButton.disabled = true;
    shareButton.style.opacity = "0.6";
  }

  if (printButton) {
    printButton.disabled = false;
  }

  invoice.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  const payload = buildWorkerInvoice(currentInvoiceData);

  try {
    await saveInvoiceOnline(payload);

    if (shareButton) {
      shareButton.disabled = false;
      shareButton.style.opacity = "1";
    }
  } catch (error) {
    document.getElementById("quotationStatus").textContent =
      "The quotation preview is ready, but it could not be saved online. " +
      error.message;

    alert(
      "The quotation preview has been generated, but online saving failed.\n\n" +
      error.message
    );
  }
});


/* =========================================
   PRINT OR SAVE AS PDF
========================================= */

document.getElementById("printQuotation").addEventListener("click", function() {
  if (invoice.hidden) {
    alert("Generate the proforma invoice first.");
    return;
  }

  window.print();
});


/* =========================================
   SHARE SAVED INVOICE THROUGH WHATSAPP
========================================= */

document.getElementById("shareQuotation").addEventListener("click", function() {
  if (invoice.hidden) {
    alert("Generate the proforma invoice first.");
    return;
  }

  if (!savedInvoiceUrl) {
    alert("Please wait until the quotation has been saved online.");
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
    "Reference: " + reference,
    "Client: " + customer,
    "Estimated Total: " + total,
    "",
    "View your invoice online:",
    savedInvoiceUrl,
    "",
    "Status: PAYMENT PENDING",
    "Please contact us to confirm the quotation.",
    "",
    "Epoxy Spell Kenya",
    "0734 055 529"
  ].join("\n");

  const whatsappURL =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.open(whatsappURL, "_blank", "noopener");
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
