// NEXORA ERP demo seed. Every record is editable/deletable in the app;
// use Settings → Reset demo data, or replace with real data module by module.
const d = (off) => { const t = new Date(); t.setDate(t.getDate() - off); return t.toISOString().slice(0, 10); };
let n = 0; const id = (p) => p + (++n);

export const ROLES = ["Super Admin", "Business Owner", "Branch Manager", "Accountant", "Sales Manager", "Sales Employee", "Purchase Manager", "Warehouse Manager", "HR Manager"];
export const MODULES = ["dashboard", "pos", "sales", "purchase", "inventory", "accounting", "hr", "crm", "manufacturing", "reports", "settings"];

export function defaultPermissions() {
  const all = Object.fromEntries(MODULES.map((m) => [m, true]));
  const pick = (...ms) => Object.fromEntries(MODULES.map((m) => [m, ms.includes(m)]));
  return {
    "Super Admin": { ...all }, "Business Owner": { ...all },
    "Branch Manager": pick("dashboard", "pos", "sales", "purchase", "inventory", "crm", "reports"),
    "Accountant": pick("dashboard", "sales", "purchase", "accounting", "reports"),
    "Sales Manager": pick("dashboard", "pos", "sales", "inventory", "crm", "reports"),
    "Sales Employee": pick("dashboard", "pos", "sales", "crm"),
    "Purchase Manager": pick("dashboard", "purchase", "inventory", "reports"),
    "Warehouse Manager": pick("dashboard", "inventory", "manufacturing", "reports"),
    "HR Manager": pick("dashboard", "hr", "reports"),
  };
}

export function seedState() {
  n = 0;
  const products = [
    ["Basmati Rice 5kg", "Grocery", "pcs", 32, 45, 140, 20], ["Sunflower Oil 1.5L", "Grocery", "pcs", 11, 16.5, 96, 24],
    ["Organic Honey 500g", "Grocery", "pcs", 18, 29, 42, 12], ["Wireless Mouse", "Electronics", "pcs", 28, 49, 67, 15],
    ["USB-C Charger 65W", "Electronics", "pcs", 35, 59, 8, 15], ["Office Chair", "Furniture", "pcs", 180, 299, 14, 5],
    ["A4 Paper (Box)", "Stationery", "box", 42, 65, 55, 10], ["Hand Sanitizer 250ml", "Pharmacy", "pcs", 4, 9, 210, 50],
    ["Paracetamol 500mg", "Pharmacy", "box", 6, 12, 130, 40], ["Tomato", "Vegetables", "kg", 2.2, 4.5, 85, 30],
    ["Raw Flour (Bulk)", "Raw Material", "kg", 1.1, 1.8, 900, 200], ["Packaging Box Large", "Raw Material", "pcs", 0.8, 1.5, 640, 200],
    ["Fresh Bread Loaf", "Finished Goods", "pcs", 1.6, 3.5, 120, 40],
  ].map((p, i) => ({ id: id("p"), name: p[0], sku: "NX-" + (1001 + i), barcode: "6291041" + String(50000 + i * 137), category: p[1], unit: p[2], cost: p[3], price: p[4], stock: p[5], reorder: p[6], warehouse: i % 3 === 2 ? "Warehouse B" : "Main Warehouse", batch: "B" + (2601 + i), expiry: d(-90 - i * 17), serial: "", vat: 5, status: "Active" }));
  const customers = [
    ["Al Noor Trading LLC", "Wholesale", "+971 50 123 4567", "Dubai"], ["Sara Ahmed", "Retail", "+971 55 987 6543", "Sharjah"],
    ["City Mart Supermarket", "Wholesale", "+971 4 555 0102", "Dubai"], ["Green Valley Restaurant", "Restaurant", "+971 56 222 3344", "Ajman"],
    ["Mohammed Rahman", "Retail", "+880 1712 345678", "Dhaka"],
  ].map((c, i) => ({ id: id("c"), name: c[0], group: c[1], phone: c[2], email: "customer" + (i + 1) + "@example.com", address: c[3], trn: "1002" + (345678901 + i), balance: [1240, 0, 3860, 720, 0][i], status: "Active" }));
  const suppliers = [
    ["Emirates Food Distributors", "+971 4 880 1122", "Dubai"], ["TechSource Gulf", "+971 4 330 7788", "Jebel Ali"],
    ["Dhaka Agro Exports", "+880 2 9612345", "Dhaka"], ["MedSupply International", "+971 6 543 2109", "Sharjah"],
  ].map((s, i) => ({ id: id("s"), name: s[0], phone: s[1], email: "supplier" + (i + 1) + "@example.com", address: s[2], trn: "1003" + (456789012 + i), balance: [5420, 2180, 0, 940][i], status: "Active" }));

  const line = (pi, qty) => { const p = products[pi]; return { productId: p.id, name: p.name, qty, price: p.price, cost: p.cost, vat: p.vat, unit: p.unit }; };
  const docTotal = (lines, discount = 0) => { const sub = lines.reduce((a, l) => a + l.qty * l.price, 0); const vat = lines.reduce((a, l) => a + l.qty * l.price * (l.vat || 0) / 100, 0); return { subtotal: +sub.toFixed(2), vat: +vat.toFixed(2), discount, total: +(sub + vat - discount).toFixed(2) }; };
  const mkDoc = (type, party, off, lines, paidRatio, status) => { const t = docTotal(lines); return { id: id("doc"), type, number: type.replace(/[^A-Z]/gi, "").slice(0, 3).toUpperCase() + "-" + (1000 + n), partyId: party.id, party: party.name, partyDetails: { name: party.name, group: party.group || "", phone: party.phone || "", email: party.email || "", address: party.address || "", trn: party.trn || "", balance: party.balance || 0 }, date: d(off), dueDate: d(off - 14), lines, ...t, paid: +(t.total * paidRatio).toFixed(2), status, branch: "Head Office", currency: "AED", notes: "" }; };

  const sales = [
    mkDoc("Sales Invoice", customers[0], 0, [line(0, 20), line(1, 12)], 1, "Paid"),
    mkDoc("Sales Invoice", customers[2], 1, [line(3, 6), line(4, 4)], 0.5, "Partial"),
    mkDoc("Sales Invoice", customers[1], 2, [line(2, 3), line(7, 5)], 1, "Paid"),
    mkDoc("Sales Invoice", customers[3], 4, [line(9, 40), line(12, 60)], 0, "Unpaid"),
    mkDoc("Sales Invoice", customers[0], 6, [line(6, 10)], 1, "Paid"),
    mkDoc("Sales Order", customers[2], 0, [line(0, 30)], 0.3, "Confirmed"),
    mkDoc("Quotation", customers[3], 1, [line(5, 8)], 0, "Sent"),
    mkDoc("Sales Return", customers[1], 3, [line(7, 1)], 1, "Refunded"),
  ];
  const purchases = [
    mkDoc("Purchase Invoice", suppliers[0], 1, [{ ...line(0, 100), price: 32 }, { ...line(1, 60), price: 11 }], 0.6, "Partial"),
    mkDoc("Purchase Invoice", suppliers[1], 3, [{ ...line(3, 40), price: 28 }, { ...line(4, 30), price: 35 }], 1, "Paid"),
    mkDoc("Purchase Invoice", suppliers[3], 5, [{ ...line(8, 80), price: 6 }], 0, "Unpaid"),
    mkDoc("Purchase Order", suppliers[2], 0, [{ ...line(10, 500), price: 1.1 }], 0, "Ordered"),
    mkDoc("Purchase Return", suppliers[0], 7, [{ ...line(1, 4), price: 11 }], 1, "Refunded"),
  ];

  return {
    version: 1,
    company: { name: "NEXORA ERP", legalName: "Nexora Trading LLC", trn: "100234567890003", email: "info@nexora.example", phone: "+971 4 000 0000", address: "Business Bay, Dubai, UAE", currency: "AED", country: "United Arab Emirates", vatRate: 5, businessType: "Supermarket / Retail", language: "en", theme: "light", accentColor: "#0a7a55", bgStyle: "mesh", invoicePrefix: "INV-", terms: "Payment due within 14 days." },
    companies: [{ id: id("co"), name: "Nexora Trading LLC", country: "UAE", currency: "AED", status: "Active" }, { id: id("co"), name: "Nexora Bangladesh Ltd", country: "Bangladesh", currency: "BDT", status: "Active" }],
    branches: [{ id: id("br"), name: "Head Office", city: "Dubai", manager: "Admin", status: "Active" }, { id: id("br"), name: "Sharjah Branch", city: "Sharjah", manager: "Branch Manager", status: "Active" }, { id: id("br"), name: "Dhaka Branch", city: "Dhaka", manager: "—", status: "Active" }],
    warehouses: [{ id: id("w"), name: "Main Warehouse", location: "Al Quoz, Dubai", status: "Active" }, { id: id("w"), name: "Warehouse B", location: "Industrial Area, Sharjah", status: "Active" }],
    users: [
      { id: id("u"), name: "Super Admin", email: "admin@nexora.erp", password: "Admin@123", role: "Super Admin", branch: "Head Office", status: "Active" },
      { id: id("u"), name: "Business Owner", email: "owner@nexora.erp", password: "Owner@123", role: "Business Owner", branch: "Head Office", status: "Active" },
      { id: id("u"), name: "Accountant", email: "accounts@nexora.erp", password: "Accounts@123", role: "Accountant", branch: "Head Office", status: "Active" },
      { id: id("u"), name: "Sales Employee", email: "sales@nexora.erp", password: "Sales@123", role: "Sales Employee", branch: "Sharjah Branch", status: "Active" },
      { id: id("u"), name: "HR Manager", email: "hr@nexora.erp", password: "Hr@12345", role: "HR Manager", branch: "Head Office", status: "Active" },
    ],
    permissions: defaultPermissions(),
    products, customers, suppliers, sales, purchases,
    payments: [
      { id: id("pay"), type: "Payment In", party: customers[0].name, date: d(0), amount: sales[0].total, method: "Bank Transfer", reference: sales[0].number, account: "Main Bank" },
      { id: id("pay"), type: "Payment Out", party: suppliers[1].name, date: d(3), amount: purchases[1].total, method: "Bank Transfer", reference: purchases[1].number, account: "Main Bank" },
      { id: id("pay"), type: "Payment In", party: customers[1].name, date: d(2), amount: sales[2].total, method: "Cash", reference: sales[2].number, account: "Cash" },
    ],
    accounts: [
      { id: id("a"), code: "1000", name: "Cash", type: "Asset", balance: 8450 }, { id: id("a"), code: "1010", name: "Main Bank", type: "Asset", balance: 96400 },
      { id: id("a"), code: "1100", name: "Accounts Receivable", type: "Asset", balance: 5820 }, { id: id("a"), code: "2000", name: "Accounts Payable", type: "Liability", balance: 8540 },
      { id: id("a"), code: "3000", name: "Owner Equity", type: "Equity", balance: 150000 }, { id: id("a"), code: "4000", name: "Sales Revenue", type: "Income", balance: 28400 },
      { id: id("a"), code: "5000", name: "Cost of Goods Sold", type: "Expense", balance: 16900 }, { id: id("a"), code: "5100", name: "Rent Expense", type: "Expense", balance: 6000 },
      { id: id("a"), code: "5200", name: "Salaries Expense", type: "Expense", balance: 12400 },
    ],
    journal: [
      { id: id("j"), date: d(0), reference: sales[0].number, debitAccount: "Main Bank", creditAccount: "Sales Revenue", amount: sales[0].total, memo: "Sales invoice received" },
      { id: id("j"), date: d(1), reference: "RENT-01", debitAccount: "Rent Expense", creditAccount: "Main Bank", amount: 6000, memo: "Monthly rent" },
    ],
    expenses: [
      { id: id("e"), date: d(1), category: "Rent", amount: 6000, method: "Bank Transfer", notes: "Head office rent" },
      { id: id("e"), date: d(2), category: "Utilities", amount: 845, method: "Bank Transfer", notes: "Electricity & water" },
      { id: id("e"), date: d(3), category: "Marketing", amount: 1200, method: "Card", notes: "Social media campaign" },
      { id: id("e"), date: d(5), category: "Transport", amount: 460, method: "Cash", notes: "Delivery fuel" },
    ],
    income: [{ id: id("i"), date: d(4), category: "Service Income", amount: 1500, method: "Bank Transfer", notes: "Installation service" }],
    employees: [
      ["Ayesha Khan", "Sales Manager", "Sales", 6500], ["Rahim Uddin", "Accountant", "Finance", 5500],
      ["Fatima Noor", "HR Manager", "Human Resources", 6000], ["John Mathew", "Warehouse Manager", "Operations", 5200],
      ["Priya Sharma", "Sales Employee", "Sales", 3800],
    ].map((e, i) => ({ id: id("emp"), name: e[0], position: e[1], department: e[2], salary: e[3], phone: "+971 5" + i + " 100 200" + i, email: "employee" + (i + 1) + "@nexora.example", joinDate: d(300 - i * 40), status: "Active" })),
    departments: ["Sales", "Finance", "Human Resources", "Operations", "Purchase"].map((name) => ({ id: id("dep"), name, manager: "—", status: "Active" })),
    attendance: [], leaves: [{ id: id("lv"), employee: "Priya Sharma", type: "Annual Leave", from: d(-5), to: d(-7), days: 3, status: "Approved" }],
    payroll: [],
    leads: [
      ["Ocean View Hotel", "New", 45000, "Website"], ["Fresh Farms Co-op", "Qualified", 28000, "Referral"],
      ["Al Safa Clinic", "Proposal", 19500, "WhatsApp"], ["Metro Pharmacy Group", "Negotiation", 62000, "Exhibition"],
    ].map((l) => ({ id: id("lead"), name: l[0], stage: l[1], value: l[2], source: l[3], phone: "+971 50 000 0000", nextFollowUp: d(-2), status: "Open" })),
    campaigns: [{ id: id("cam"), name: "Ramadan Offer Campaign", channel: "WhatsApp", budget: 2000, reach: 5400, status: "Active" }, { id: id("cam"), name: "New Branch Launch", channel: "Facebook", budget: 3500, reach: 12800, status: "Planned" }],
    followups: [{ id: id("f"), customer: "City Mart Supermarket", date: d(-1), type: "Call", notes: "Collect pending payment", status: "Pending" }],
    boms: [{ id: id("bom"), product: "Fresh Bread Loaf", components: "Raw Flour (Bulk) × 0.4kg, Packaging Box Large × 1", outputQty: 1, costPerUnit: 1.24, status: "Active" }],
    production: [{ id: id("pr"), number: "PRO-1001", product: "Fresh Bread Loaf", qty: 200, date: d(1), status: "Completed", cost: 248 }, { id: id("pr"), number: "PRO-1002", product: "Fresh Bread Loaf", qty: 300, date: d(0), status: "In Progress", cost: 372 }],
    transfers: [{ id: id("tr"), date: d(2), product: "Basmati Rice 5kg", qty: 30, from: "Main Warehouse", to: "Warehouse B", status: "Completed" }],
    stockMoves: [{ id: id("sm"), date: d(1), product: "Basmati Rice 5kg", type: "Stock In", qty: 100, warehouse: "Main Warehouse", reference: purchases[0].number }],
    debitCredits: [
      { id: id("dc"), date: d(0), party: customers[2].name, account: "Accounts Receivable", type: "Debit", amount: 3860, method: "Credit (Due)", memo: "Customer due balance" },
      { id: id("dc"), date: d(1), party: suppliers[0].name, account: "Accounts Payable", type: "Credit", amount: 5420, method: "Credit (Due)", memo: "Supplier payable balance" },
      { id: id("dc"), date: d(2), party: customers[0].name, account: "Main Bank", type: "Credit", amount: 1240, method: "Bank Transfer", memo: "Payment received" },
    ],
    trash: [],
    notifications: [{ id: id("nt"), date: d(0), title: "Low stock alert", message: "USB-C Charger 65W is below reorder level.", read: false }],
    audit: [{ id: id("au"), date: new Date().toISOString(), user: "System", action: "Demo workspace created" }],
    counters: { invoice: 1006, purchase: 1004, production: 1003 },
  };
}
