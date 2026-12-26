"use client";
import { useEffect, useMemo, useRef, useState } from "react";

/* ================= i18n: English / বাংলা / العربية ================= */
const I18N = {
  en: { dashboard:"Dashboard", pos:"POS Counter", sales:"Sales", purchase:"Purchase", inventory:"Inventory", accounting:"Accounting", hr:"HR & Payroll", crm:"CRM", manufacturing:"Manufacturing", reports:"Reports", settings:"Settings", ai:"AI Assistant", logout:"Logout", search:"Search…", add:"Add New", save:"Save", cancel:"Cancel", edit:"Edit", del:"Delete", actions:"Actions", totalSales:"Total Sales", totalPurchases:"Total Purchases", revenue:"Revenue", expenses:"Expenses", netProfit:"Net Profit", customers:"Customers", suppliers:"Suppliers", stockValue:"Stock Value", pendingPay:"Pending Payments", cashBank:"Cash & Bank", lowStock:"Low Stock Alerts", recentSales:"Recent Sales", salesVsPurchase:"Sales vs Purchases (7 days)", online:"Online — synced", offline:"Offline — will sync", saving:"Saving…", saved:"Saved", login:"Log In", email:"Email", password:"Password", welcome:"Welcome to NEXORA ERP", loginSub:"Enterprise ERP for retail, supermarket, wholesale, manufacturing & more.", demo:"Demo login", products:"Products", print:"Print / PDF", exportCsv:"Export CSV", backup:"Backup JSON", restore:"Restore", reset:"Reset Demo Data", language:"Language", dark:"Dark Mode", currency:"Currency", company:"Company", branches:"Branches", users:"Users & Roles", permissions:"Role Permissions", audit:"Audit Log", notifications:"Notifications", grandTotal:"Grand Total", paid:"Paid", due:"Due", discount:"Discount", vat:"VAT", checkout:"Complete Sale", cart:"Cart", clear:"Clear", customer:"Customer", walkin:"Walk-in Customer", paymentMethod:"Payment Method", received:"Received", change:"Change", forecast:"AI Forecast & Insights", noData:"No records yet. Click Add New.", confirmDel:"Delete this record?", overview:"Business Overview", quick:"Quick Actions", topProducts:"Top Products", expiry:"Expiring Soon", recycle:"Recycle Bin", profit:"Profit", debitCredit:"Debit / Credit", themeColor:"Theme Colour (any colour)", background:"Background Design", duplicate:"Duplicate Bill Warning", newItem:"Add My Own Item", newCustomer:"Add New Customer", newSupplier:"Add New Supplier", restore:"Restore", deleteForever:"Delete Forever", emptyTrash:"Empty Recycle Bin", stock:"Stock", customerDetails:"Customer Details", supplierDetails:"Supplier Details", printA4:"Print A4 Bill", pipeline:"Sales Pipeline", appearance:"Appearance & Colour" },
  bn: { dashboard:"ড্যাশবোর্ড", pos:"POS কাউন্টার", sales:"বিক্রি", purchase:"কেনা", inventory:"ইনভেন্টরি", accounting:"হিসাব", hr:"HR ও বেতন", crm:"CRM", manufacturing:"ম্যানুফ্যাকচারিং", reports:"রিপোর্ট", settings:"সেটিংস", ai:"AI সহায়ক", logout:"লগআউট", search:"খুঁজুন…", add:"নতুন যোগ", save:"সেভ", cancel:"বাতিল", edit:"বদলান", del:"মুছুন", actions:"কাজ", totalSales:"মোট বিক্রি", totalPurchases:"মোট কেনা", revenue:"আয়", expenses:"খরচ", netProfit:"নিট লাভ", customers:"কাস্টমার", suppliers:"সাপ্লায়ার", stockValue:"স্টকের মূল্য", pendingPay:"বাকি পেমেন্ট", cashBank:"ক্যাশ ও ব্যাংক", lowStock:"কম স্টক সতর্কতা", recentSales:"সাম্প্রতিক বিক্রি", salesVsPurchase:"বিক্রি বনাম কেনা (৭ দিন)", online:"অনলাইন — সিঙ্ক হয়েছে", offline:"অফলাইন — পরে সিঙ্ক হবে", saving:"সেভ হচ্ছে…", saved:"সেভ হয়েছে", login:"লগইন", email:"ইমেইল", password:"পাসওয়ার্ড", welcome:"NEXORA ERP-তে স্বাগতম", loginSub:"খুচরা, সুপারমার্কেট, পাইকারি, ম্যানুফ্যাকচারিংসহ সব ব্যবসার ERP।", demo:"ডেমো লগইন", products:"পণ্য", print:"প্রিন্ট / PDF", exportCsv:"CSV এক্সপোর্ট", backup:"ব্যাকআপ JSON", restore:"ফিরিয়ে আনুন", reset:"ডেমো ডাটা রিসেট", language:"ভাষা", dark:"ডার্ক মোড", currency:"মুদ্রা", company:"কোম্পানি", branches:"শাখা", users:"ব্যবহারকারী ও ভূমিকা", permissions:"ভূমিকার পারমিশন", audit:"অডিট লগ", notifications:"নোটিফিকেশন", grandTotal:"সর্বমোট", paid:"পরিশোধিত", due:"বাকি", discount:"ছাড়", vat:"ভ্যাট", checkout:"বিক্রি সম্পন্ন", cart:"কার্ট", clear:"খালি করুন", customer:"কাস্টমার", walkin:"সাধারণ ক্রেতা", paymentMethod:"পেমেন্টের ধরন", received:"পেয়েছি", change:"ফেরত", forecast:"AI পূর্বাভাস ও পরামর্শ", noData:"কোনো রেকর্ড নেই। নতুন যোগ চাপুন।", confirmDel:"এই রেকর্ড মুছবেন?", overview:"ব্যবসার সারসংক্ষেপ", quick:"দ্রুত কাজ", topProducts:"সেরা পণ্য", expiry:"মেয়াদ শেষের পথে", recycle:"ডিলিট করা জিনিস (রিসাইকেল বিন)", profit:"প্রফিট (লাভ)", debitCredit:"ডেবিট / ক্রেডিট", themeColor:"থিমের কালার (যেকোনো কালার)", background:"ব্যাকগ্রাউন্ড ডিজাইন", duplicate:"এক বিল দুইবার — সতর্কতা", newItem:"নিজের মতো আইটেম যোগ", newCustomer:"নতুন কাস্টমার যোগ", newSupplier:"নিজের মতো সাপ্লায়ার যোগ", restore:"ফিরিয়ে আনুন", deleteForever:"চিরতরে মুছুন", emptyTrash:"সব চিরতরে মুছুন", stock:"স্টক", customerDetails:"কাস্টমারের পুরা ডিটেইলস", supplierDetails:"সাপ্লায়ারের পুরা ডিটেইলস", printA4:"A4 বিল প্রিন্ট", pipeline:"সেলস পাইপলাইন", appearance:"ডিজাইন ও কালার" },
  ar: { dashboard:"لوحة التحكم", pos:"نقطة البيع", sales:"المبيعات", purchase:"المشتريات", inventory:"المخزون", accounting:"المحاسبة", hr:"الموارد البشرية", crm:"إدارة العملاء", manufacturing:"التصنيع", reports:"التقارير", settings:"الإعدادات", ai:"مساعد ذكي", logout:"تسجيل الخروج", search:"بحث…", add:"إضافة جديد", save:"حفظ", cancel:"إلغاء", edit:"تعديل", del:"حذف", actions:"إجراءات", totalSales:"إجمالي المبيعات", totalPurchases:"إجمالي المشتريات", revenue:"الإيرادات", expenses:"المصروفات", netProfit:"صافي الربح", customers:"العملاء", suppliers:"الموردون", stockValue:"قيمة المخزون", pendingPay:"مدفوعات معلقة", cashBank:"النقد والبنك", lowStock:"تنبيه انخفاض المخزون", recentSales:"أحدث المبيعات", salesVsPurchase:"المبيعات مقابل المشتريات (٧ أيام)", online:"متصل — تمت المزامنة", offline:"غير متصل — ستتم المزامنة", saving:"جارٍ الحفظ…", saved:"تم الحفظ", login:"تسجيل الدخول", email:"البريد الإلكتروني", password:"كلمة المرور", welcome:"مرحبًا بك في NEXORA ERP", loginSub:"نظام ERP للتجزئة والسوبرماركت والجملة والتصنيع.", demo:"دخول تجريبي", products:"المنتجات", print:"طباعة / PDF", exportCsv:"تصدير CSV", backup:"نسخة احتياطية", restore:"استعادة", reset:"إعادة البيانات التجريبية", language:"اللغة", dark:"الوضع الداكن", currency:"العملة", company:"الشركة", branches:"الفروع", users:"المستخدمون والأدوار", permissions:"صلاحيات الأدوار", audit:"سجل التدقيق", notifications:"الإشعارات", grandTotal:"المجموع", paid:"المدفوع", due:"المتبقي", discount:"الخصم", vat:"ضريبة القيمة المضافة", checkout:"إتمام البيع", cart:"السلة", clear:"مسح", customer:"العميل", walkin:"عميل عابر", paymentMethod:"طريقة الدفع", received:"المستلم", change:"الباقي", forecast:"توقعات ذكية", noData:"لا توجد سجلات.", confirmDel:"حذف هذا السجل؟", overview:"نظرة عامة", quick:"إجراءات سريعة", topProducts:"أفضل المنتجات", expiry:"قرب الانتهاء", recycle:"سلة المحذوفات", profit:"الربح", debitCredit:"مدين / دائن", themeColor:"لون السمة (أي لون)", background:"تصميم الخلفية", duplicate:"تحذير فاتورة مكررة", newItem:"إضافة منتج خاص", newCustomer:"عميل جديد", newSupplier:"مورد جديد", restore:"استعادة", deleteForever:"حذف نهائي", emptyTrash:"إفراغ السلة", stock:"المخزون", customerDetails:"بيانات العميل الكاملة", supplierDetails:"بيانات المورد الكاملة", printA4:"طباعة فاتورة A4", pipeline:"خط المبيعات", appearance:"المظهر واللون" },
};
const NAV = [
  ["MAIN", [["dashboard","▦"],["pos","🧾"],["ai","🤖"]]],
  ["BUSINESS", [["sales","📈"],["purchase","🛒"],["inventory","📦"],["manufacturing","🏭"]]],
  ["MANAGE", [["accounting","🧮"],["hr","👥"],["crm","🎯"],["reports","📊"],["trash","🗑️"],["settings","⚙️"]]],
];
const uid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const today = () => new Date().toISOString().slice(0, 10);
const num = (v) => Number(v) || 0;
const money = (v, cur) => (cur || "") + " " + num(v).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function download(name, text, type) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type || "text/plain" })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
function toCsv(rows) { return rows.map((r) => r.map((c) => '"' + String(c ?? "").replace(/"/g, '""') + '"').join(",")).join("\n"); }
function chipClass(s) { s = String(s || ""); if (/paid|active|completed|approved|confirmed|refunded/i.test(s)) return "chip"; if (/unpaid|overdue|rejected|inactive/i.test(s)) return "chip red"; if (/partial|pending|sent|ordered|progress|planned/i.test(s)) return "chip amber"; return "chip blue"; }
/* any-colour theme: derive light/dark shades from one chosen colour */
function shade(hex, amt) { const h = String(hex || "#0a7a55").replace("#", ""); if (h.length !== 6) return hex; const n = parseInt(h, 16); const f = (v) => Math.max(0, Math.min(255, Math.round(amt > 0 ? v + (255 - v) * amt : v * (1 + amt)))); return "#" + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map((v) => v.toString(16).padStart(2, "0")).join(""); }
function applyTheme(company) { const accent = company?.accentColor || "#0a7a55"; const r = document.documentElement.style;
  r.setProperty("--accent", accent); r.setProperty("--green", accent); r.setProperty("--accent2", shade(accent, 0.18)); r.setProperty("--green2", shade(accent, 0.18));
  r.setProperty("--accentSoft", shade(accent, 0.55)); r.setProperty("--mint", shade(accent, 0.55)); r.setProperty("--accentDark", shade(accent, -0.72)); r.setProperty("--dark", shade(accent, -0.72));
  document.body.classList.remove("bg-mesh", "bg-plain", "bg-dots", "bg-glass"); document.body.classList.add("bg-" + (company?.bgStyle || "mesh")); }
/* duplicate-bill signature: same party + date + total + same items/qty/price */
function docSig(d, total) { const lines = (d.lines || []).map((l) => [String(l.name || "").trim().toLowerCase(), num(l.qty), num(l.price)].join(":")).sort().join("|");
  return [d.type || "", String(d.party || "").trim().toLowerCase(), d.date || "", num(total ?? d.total).toFixed(2), lines].join("~"); }
function findDuplicate(docs, cand, total) { const sig = docSig(cand, total); return (docs || []).find((d) => d.id !== cand.id && docSig(d) === sig); }
function stockSign(type) { return type === "Sales Invoice" ? -1 : type === "Sales Return" ? 1 : type === "Purchase Invoice" ? 1 : type === "Purchase Return" ? -1 : 0; }
function partySnapshot(p) { return p ? { name: p.name || "", group: p.group || "", phone: p.phone || "", email: p.email || "", address: p.address || "", trn: p.trn || "", balance: num(p.balance) } : null; }
function trashPush(s, entKey, label, record, userName) { s.trash = s.trash || []; s.trash.unshift({ id: uid("tr"), entKey, label, record: JSON.parse(JSON.stringify(record)), deletedAt: new Date().toISOString(), deletedBy: userName || "User" }); }

/* ============ Generic entity schemas (real CRUD for every module) ============ */
const F = (n, l, t, o) => [n, l, t || "text", o];
const ENT = {
  products: { label: "Products", cols: ["name","sku","barcode","category","warehouse","stock","cost","price","expiry","status"], fields: [F("name","Product Name"),F("sku","SKU"),F("barcode","Barcode / QR"),F("category","Category (type your own)","datalist",["Grocery","Electronics","Furniture","Stationery","Pharmacy","Vegetables","Raw Material","Finished Goods","Other"]),F("unit","Unit (type your own)","datalist",["pcs","kg","g","L","box","pack","m"]),F("brand","Brand"),F("cost","Cost Price","number"),F("price","Selling Price","number"),F("stock","Stock Qty","number"),F("reorder","Reorder Level","number"),F("warehouse","Warehouse"),F("batch","Batch No"),F("expiry","Expiry Date","date"),F("serial","Serial No"),F("vat","VAT %","number"),F("notes","Notes / Your Own Details","textarea"),F("status","Status","select",["Active","Inactive"])] },
  customers: { label: "Customers", cols: ["name","group","phone","email","address","balance","status"], fields: [F("name","Name"),F("group","Customer Group","select",["Retail","Wholesale","Restaurant","Corporate","VIP"]),F("phone","Phone / WhatsApp","tel"),F("email","Email","email"),F("address","Address"),F("trn","TRN / Tax No"),F("balance","Opening Due","number"),F("status","Status","select",["Active","Inactive"])] },
  suppliers: { label: "Suppliers", cols: ["name","phone","email","address","balance","status"], fields: [F("name","Name"),F("phone","Phone","tel"),F("email","Email","email"),F("address","Address"),F("trn","TRN / Tax No"),F("balance","Opening Payable","number"),F("status","Status","select",["Active","Inactive"])] },
  warehouses: { label: "Warehouses", cols: ["name","location","status"], fields: [F("name","Warehouse Name"),F("location","Location"),F("status","Status","select",["Active","Inactive"])] },
  transfers: { label: "Stock Transfers", cols: ["date","product","qty","from","to","status"], fields: [F("date","Date","date"),F("product","Product"),F("qty","Qty","number"),F("from","From Warehouse"),F("to","To Warehouse"),F("status","Status","select",["Completed","In Transit","Pending"])] },
  stockMoves: { label: "Stock In / Out", cols: ["date","product","type","qty","warehouse","reference"], fields: [F("date","Date","date"),F("product","Product"),F("type","Type","select",["Stock In","Stock Out","Adjustment"]),F("qty","Qty","number"),F("warehouse","Warehouse"),F("reference","Reference")] },
  accounts: { label: "Chart of Accounts", cols: ["code","name","type","balance"], fields: [F("code","Account Code"),F("name","Account Name"),F("type","Type","select",["Asset","Liability","Equity","Income","Expense"]),F("balance","Balance","number")] },
  journal: { label: "Journal Entries", cols: ["date","reference","debitAccount","creditAccount","amount","memo"], fields: [F("date","Date","date"),F("reference","Reference"),F("debitAccount","Debit Account"),F("creditAccount","Credit Account"),F("amount","Amount","number"),F("memo","Memo")] },
  expenses: { label: "Expenses", cols: ["date","category","amount","method","notes"], fields: [F("date","Date","date"),F("category","Category","select",["Rent","Utilities","Salaries","Marketing","Transport","Maintenance","Other"]),F("amount","Amount","number"),F("method","Method","select",["Cash","Bank Transfer","Card","Cheque"]),F("notes","Notes")] },
  income: { label: "Other Income", cols: ["date","category","amount","method","notes"], fields: [F("date","Date","date"),F("category","Category"),F("amount","Amount","number"),F("method","Method","select",["Cash","Bank Transfer","Card","Cheque"]),F("notes","Notes")] },
  payments: { label: "Payments", cols: ["date","type","party","amount","method","reference","account"], fields: [F("date","Date","date"),F("type","Type","select",["Payment In","Payment Out"]),F("party","Party"),F("amount","Amount","number"),F("method","Method","select",["Cash","Bank Transfer","Card","Cheque","Online"]),F("reference","Reference"),F("account","Account","select",["Cash","Main Bank"])] },
  employees: { label: "Employees", cols: ["name","position","department","salary","phone","joinDate","status"], fields: [F("name","Name"),F("position","Position"),F("department","Department"),F("salary","Monthly Salary","number"),F("phone","Phone","tel"),F("email","Email","email"),F("joinDate","Join Date","date"),F("status","Status","select",["Active","On Leave","Inactive"])] },
  departments: { label: "Departments", cols: ["name","manager","status"], fields: [F("name","Department"),F("manager","Manager"),F("status","Status","select",["Active","Inactive"])] },
  attendance: { label: "Attendance", cols: ["date","employee","checkIn","checkOut","status"], fields: [F("date","Date","date"),F("employee","Employee"),F("checkIn","Check In","time"),F("checkOut","Check Out","time"),F("status","Status","select",["Present","Absent","Late","Half Day"])] },
  leaves: { label: "Leave Management", cols: ["employee","type","from","to","days","status"], fields: [F("employee","Employee"),F("type","Leave Type","select",["Annual Leave","Sick Leave","Casual Leave","Unpaid"]),F("from","From","date"),F("to","To","date"),F("days","Days","number"),F("status","Status","select",["Pending","Approved","Rejected"])] },
  payroll: { label: "Payroll", cols: ["month","employee","basic","allowance","deduction","net","status"], fields: [F("month","Month (YYYY-MM)"),F("employee","Employee"),F("basic","Basic Salary","number"),F("allowance","Allowance","number"),F("deduction","Deduction","number"),F("net","Net Pay","number"),F("status","Status","select",["Draft","Paid"])] },
  leads: { label: "Leads", cols: ["name","stage","value","source","phone","nextFollowUp","status"], fields: [F("name","Lead / Company"),F("stage","Stage","select",["New","Qualified","Proposal","Negotiation","Won","Lost"]),F("value","Deal Value","number"),F("source","Source","select",["Website","WhatsApp","Referral","Facebook","Exhibition","Walk-in"]),F("phone","Phone","tel"),F("nextFollowUp","Next Follow-up","date"),F("status","Status","select",["Open","Closed"])] },
  campaigns: { label: "Marketing Campaigns", cols: ["name","channel","budget","reach","status"], fields: [F("name","Campaign"),F("channel","Channel","select",["WhatsApp","Facebook","Instagram","Email","SMS","Google"]),F("budget","Budget","number"),F("reach","Reach","number"),F("status","Status","select",["Planned","Active","Completed"])] },
  followups: { label: "Customer Follow-ups", cols: ["date","customer","type","notes","status"], fields: [F("date","Date","date"),F("customer","Customer"),F("type","Type","select",["Call","WhatsApp","Email","Visit"]),F("notes","Notes"),F("status","Status","select",["Pending","Done"])] },
  boms: { label: "Bill of Materials (BOM)", cols: ["product","components","outputQty","costPerUnit","status"], fields: [F("product","Finished Product"),F("components","Components (raw material × qty)","textarea"),F("outputQty","Output Qty","number"),F("costPerUnit","Cost / Unit","number"),F("status","Status","select",["Active","Inactive"])] },
  production: { label: "Production Orders", cols: ["number","product","qty","date","cost","status"], fields: [F("number","Order No"),F("product","Product"),F("qty","Qty","number"),F("date","Date","date"),F("cost","Production Cost","number"),F("status","Status","select",["Planned","In Progress","Completed","Cancelled"])] },
  companies: { label: "Companies (Multi-Company)", cols: ["name","country","currency","status"], fields: [F("name","Company Name"),F("country","Country"),F("currency","Currency","select",["AED","BDT","USD","SAR","EUR","GBP","INR"]),F("status","Status","select",["Active","Inactive"])] },
  branches: { label: "Branches (Multi-Branch)", cols: ["name","city","manager","status"], fields: [F("name","Branch Name"),F("city","City"),F("manager","Manager"),F("status","Status","select",["Active","Inactive"])] },
  debitCredits: { label: "Debit / Credit Entries", cols: ["date","party","account","type","amount","method","memo"], fields: [F("date","Date","date"),F("party","Customer / Supplier / Party"),F("account","Account","datalist",["Cash","Main Bank","Accounts Receivable","Accounts Payable","Sales Revenue","Purchase"]),F("type","Debit or Credit","select",["Debit","Credit"]),F("amount","Amount","number"),F("method","Method","select",["Cash","Bank Transfer","Card","Cheque","Credit (Due)"]),F("memo","Memo / Details","textarea")] },
  users: { label: "Users", cols: ["name","email","role","branch","status"], fields: [F("name","Name"),F("email","Email","email"),F("password","Password"),F("role","Role","select",["Super Admin","Business Owner","Branch Manager","Accountant","Sales Manager","Sales Employee","Purchase Manager","Warehouse Manager","HR Manager"]),F("branch","Branch"),F("status","Status","select",["Active","Inactive"])] },
};

export default function Home() {
  const [user, setUser] = useState(null);
  const [S, setS] = useState(null);
  const [view, setView] = useState("dashboard");
  const [lang, setLang] = useState("en");
  const [sync, setSync] = useState("saved");
  const [online, setOnline] = useState(true);
  const [toast, setToast] = useState("");
  const [dbInfo, setDbInfo] = useState(null);
  const saveTimer = useRef(null);
  const pendingRef = useRef(false);
  const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
  const cur = S?.company?.currency || "AED";
  const m = (v) => money(v, cur);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3200); };

  async function loadData() {
    try {
      const r = await fetch("/api/data");
      if (r.ok) { const data = await r.json(); setS(data); try { localStorage.setItem("nexora-cache", JSON.stringify(data)); } catch {} return true; }
    } catch {}
    try { const c = localStorage.getItem("nexora-cache"); if (c) { setS(JSON.parse(c)); return true; } } catch {}
    return false;
  }
  useEffect(() => {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
    setOnline(navigator.onLine);
    const on = () => { setOnline(true); if (pendingRef.current) flushSave(); };
    const off = () => setOnline(false);
    window.addEventListener("online", on); window.addEventListener("offline", off);
    fetch("/api/login").then((r) => r.json()).then(async (j) => { if (j.ok) { setUser(j.user); setDbInfo(j.db); await loadData(); } }).catch(() => {});
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
    // eslint-disable-next-line
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("dark", S?.company?.theme === "dark");
    if (S?.company) applyTheme(S.company);
  }, [lang, S?.company?.theme, S?.company?.accentColor, S?.company?.bgStyle]);

  const stateRef = useRef(null); stateRef.current = S;
  async function flushSave() {
    const data = stateRef.current; if (!data) return;
    setSync("saving");
    try {
      const r = await fetch("/api/data", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (r.ok) { pendingRef.current = false; setSync("saved"); try { localStorage.setItem("nexora-cache", JSON.stringify(data)); } catch {} }
      else { pendingRef.current = true; setSync("offline"); }
    } catch { pendingRef.current = true; setSync("offline"); }
  }
  // mutate: clone state, apply change, audit, cache locally, sync to server (offline queue)
  function mutate(fn, actionLabel) {
    setS((prev) => {
      if (!prev) return prev;
      const next = JSON.parse(JSON.stringify(prev));
      fn(next);
      if (actionLabel) { next.audit = [{ id: uid("au"), date: new Date().toISOString(), user: user?.name || "User", action: actionLabel }, ...(next.audit || [])].slice(0, 300); }
      stateRef.current = next;
      try { localStorage.setItem("nexora-cache", JSON.stringify(next)); } catch {}
      pendingRef.current = true;
      clearTimeout(saveTimer.current); saveTimer.current = setTimeout(flushSave, 600);
      return next;
    });
  }
  const can = (mod) => { if (!user || !S) return false; if (user.role === "Super Admin") return true; return !!(S.permissions?.[user.role]?.[mod]); };

  if (!user) return <Login t={t} lang={lang} setLang={setLang} onLogin={async (u) => { setUser(u); await loadData(); }} />;
  if (!S) return <div style={{ padding: 40, textAlign: "center" }}><h2>NEXORA ERP</h2><p>Loading workspace…</p></div>;

  const ctx = { S, mutate, t, lang, setLang, user, can, m, cur, showToast, setView, dbInfo };
  const views = { dashboard: <Dashboard {...ctx} />, pos: <POS {...ctx} />, ai: <AIView {...ctx} />, sales: <DocsView {...ctx} kind="sales" />, purchase: <DocsView {...ctx} kind="purchase" />, inventory: <Inventory {...ctx} />, accounting: <Accounting {...ctx} />, hr: <HR {...ctx} />, crm: <CRM {...ctx} />, manufacturing: <Manufacturing {...ctx} />, reports: <Reports {...ctx} />, trash: <RecycleBin {...ctx} />, settings: <Settings {...ctx} /> };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo"><div className="logoMark">N</div><div><b>NEXORA</b><span>ENTERPRISE ERP</span></div></div>
        {NAV.map(([group, items]) => (
          <div key={group}><div className="navGroup">{group}</div>
            {items.filter(([k]) => k === "ai" ? can("dashboard") : k === "trash" ? can("settings") : can(k)).map(([k, ic]) => (
              <button key={k} className={"navItem" + (view === k ? " on" : "")} onClick={() => setView(k)}><span className="ic">{ic}</span>{t(k)}{k === "trash" && (S.trash || []).length ? " (" + S.trash.length + ")" : ""}</button>
            ))}
          </div>
        ))}
        <div style={{ marginTop: 22, padding: "12px 10px", borderTop: "1px solid rgba(255,255,255,.12)", fontSize: 12.5 }}>
          <b style={{ color: "#fff" }}>{user.name}</b><br /><span style={{ color: "#9fd8c2" }}>{user.role}</span><br />
          <span style={{ color: online ? "#2ee6a8" : "#ffb3b3" }}>● {online ? t("online") : t("offline")}{sync === "saving" ? " · " + t("saving") : ""}</span><br /><span style={{ color: "#7fb49e" }}>v1.1 · A4 Bill · Pipeline · Recycle Bin</span>
        </div>
      </aside>
      <main className="main">
        <div className="topbar noPrint">
          <div><h1>{t(view)}</h1><div className="sub">{S.company.legalName} · {S.company.country} · {cur}</div></div>
          <div className="spacer" />
          <select value={lang} onChange={(e) => setLang(e.target.value)} style={{ width: "auto" }} aria-label="Language">
            <option value="en">English</option><option value="bn">বাংলা</option><option value="ar">العربية</option>
          </select>
          <label style={{ display: "flex", alignItems: "center", gap: 6, margin: 0 }} title={t("themeColor")}>🎨
            <input type="color" value={S.company.accentColor || "#0a7a55"} aria-label={t("themeColor")}
              onInput={(e) => applyTheme({ ...S.company, accentColor: e.target.value })}
              onBlur={(e) => mutate((s) => { s.company.accentColor = e.target.value; }, "Theme colour changed")} /></label>
          <button className="btn ghost sm" onClick={() => mutate((s) => { s.company.theme = s.company.theme === "dark" ? "light" : "dark"; })}>🌙 {t("dark")}</button>
          <button className="btn ghost sm" onClick={async () => { await fetch("/api/login", { method: "DELETE" }); setUser(null); setS(null); }}>{t("logout")}</button>
        </div>
        {can(view === "ai" ? "dashboard" : view === "trash" ? "settings" : view) ? views[view] : <div className="card">⛔ No permission for this module. Ask Super Admin to enable it in Settings → Role Permissions.</div>}
      </main>
      <nav className="bottomNav">
        {[["dashboard","▦"],["pos","🧾"],["sales","📈"],["inventory","📦"],["reports","📊"]].filter(([k]) => can(k)).map(([k, ic]) => (
          <button key={k} className={view === k ? "on" : ""} onClick={() => setView(k)}><span className="ic">{ic}</span>{t(k)}</button>
        ))}
      </nav>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

function Login({ t, lang, setLang, onLogin }) {
  const [email, setEmail] = useState("admin@nexora.erp");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr("");
    try {
      const r = await fetch("/api/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      const j = await r.json();
      if (j.ok) onLogin(j.user); else setErr(j.error || "Login failed");
    } catch { setErr("Network error"); }
    setBusy(false);
  }
  return (
    <div className="loginWrap"><div className="loginCard">
      <div className="logo" style={{ border: 0, padding: 0, marginBottom: 8 }}><div className="logoMark">N</div><div><b style={{ color: "#06231a" }}>NEXORA</b><span style={{ color: "#0a7a55" }}>ENTERPRISE ERP</span></div>
        <div className="spacer" />
        <select value={lang} onChange={(e) => setLang(e.target.value)} style={{ width: "auto" }}><option value="en">English</option><option value="bn">বাংলা</option><option value="ar">العربية</option></select>
      </div>
      <h2 style={{ margin: "10px 0 4px" }}>{t("welcome")}</h2>
      <p style={{ color: "#63756c", marginTop: 0, fontSize: 13.5 }}>{t("loginSub")}</p>
      <form onSubmit={submit}>
        <label>{t("email")}</label><input value={email} onChange={(e) => setEmail(e.target.value)} required />
        <div style={{ height: 12 }} />
        <label>{t("password")}</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {err && <p style={{ color: "#d64545", fontWeight: 700 }}>{err}</p>}
        <button className="btn" style={{ width: "100%", marginTop: 16, padding: 13 }} disabled={busy}>{busy ? "…" : t("login")}</button>
      </form>
      <p style={{ fontSize: 12.5, color: "#63756c", background: "#f2f6f4", borderRadius: 10, padding: 10 }}>
        {t("demo")}: <b>admin@nexora.erp / Admin@123</b><br />owner@nexora.erp / Owner@123 · accounts@nexora.erp / Accounts@123 · sales@nexora.erp / Sales@123 · hr@nexora.erp / Hr@12345
      </p>
    </div></div>
  );
}

/* ================= Shared: tabs + generic CRUD table ================= */
function Tabs({ tabs, active, setActive }) {
  return <div className="tabs">{tabs.map(([k, l]) => <button key={k} className={"tab" + (active === k ? " on" : "")} onClick={() => setActive(k)}>{l}</button>)}</div>;
}
function Crud({ S, mutate, t, entKey, title, onAdd, extraCols, user, showToast }) {
  const cfg = ENT[entKey];
  const rows = S[entKey] || [];
  const [q, setQ] = useState("");
  const [edit, setEdit] = useState(null); // record or {} for new
  const filtered = rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q.toLowerCase()));
  function save(rec) {
    if (entKey === "products" && (rec.barcode || rec.sku)) {
      const dup = rows.find((r) => r.id !== rec.id && ((rec.barcode && r.barcode === rec.barcode) || (rec.sku && String(r.sku).toLowerCase() === String(rec.sku).toLowerCase())));
      if (dup && !confirm("⚠️ Duplicate item warning / একই আইটেম আগেই আছে:\n" + dup.name + " (" + (dup.sku || dup.barcode) + ")\n\nSave anyway? / তবুও সেভ করবেন?")) return;
    }
    mutate((s) => {
      const arr = s[entKey] || (s[entKey] = []);
      cfg.fields.forEach(([n, , ty]) => { if (ty === "number") rec[n] = num(rec[n]); });
      if (rec.id) { const i = arr.findIndex((x) => x.id === rec.id); if (i >= 0) arr[i] = rec; }
      else { rec.id = uid(entKey.slice(0, 2)); arr.unshift(rec); if (onAdd) onAdd(s, rec); }
    }, (rec.id ? "Updated " : "Added ") + cfg.label + ": " + (rec.name || rec.number || rec.employee || rec.product || ""));
    setEdit(null);
  }
  return (
    <div className="card anim">
      <div className="toolbar"><b style={{ fontSize: 16 }}>{title || cfg.label}</b><span className="chip grey">{rows.length}</span><div className="spacer" />
        <input placeholder={t("search")} value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="btn ghost sm" onClick={() => download(entKey + ".csv", toCsv([cfg.cols, ...filtered.map((r) => cfg.cols.map((c) => r[c]))]), "text/csv")}>{t("exportCsv")}</button>
        <button className="btn sm" onClick={() => setEdit(Object.fromEntries(cfg.fields.map(([n, , ty]) => [n, ty === "date" ? today() : ty === "number" ? 0 : ""])))}>+ {t("add")}</button>
      </div>
      <div className="tblwrap"><table><thead><tr>{cfg.cols.map((c) => <th key={c}>{(cfg.fields.find((f) => f[0] === c) || [c, c])[1]}</th>)}{extraCols && <th></th>}<th>{t("actions")}</th></tr></thead>
        <tbody>{filtered.map((r) => (
          <tr key={r.id}>{cfg.cols.map((c) => <td key={c}>{c === "status" || c === "stage" || c === "type" ? <span className={chipClass(r[c])}>{r[c]}</span> : (typeof r[c] === "number" ? r[c].toLocaleString() : r[c])}</td>)}
            {extraCols && <td>{extraCols(r)}</td>}
            <td style={{ whiteSpace: "nowrap" }}><button className="btn ghost sm" onClick={() => setEdit({ ...r })}>{t("edit")}</button>{" "}
              <button className="btn danger sm" onClick={() => { if (confirm(t("confirmDel") + "\n🗑️ " + t("recycle") + " — " + t("restore"))) mutate((s) => { trashPush(s, entKey, cfg.label, r, user?.name); s[entKey] = (s[entKey] || []).filter((x) => x.id !== r.id); }, "Moved to recycle bin: " + cfg.label); }}>{t("del")}</button></td></tr>
        ))}{!filtered.length && <tr><td colSpan={cfg.cols.length + 2} style={{ color: "var(--muted)" }}>{t("noData")}</td></tr>}</tbody></table></div>
      {edit && (
        <div className="modalBack" onClick={() => setEdit(null)}><div className="modal" onClick={(e) => e.stopPropagation()}>
          <h3 style={{ marginTop: 0 }}>{edit.id ? t("edit") : t("add")} — {cfg.label}</h3>
          <div className="formGrid">{cfg.fields.map(([n, l, ty, opts]) => (
            <div key={n} className={ty === "textarea" ? "full" : ""}><label>{l}</label>
              {ty === "datalist" ? <><input list={"dl-" + entKey + "-" + n} value={edit[n] ?? ""} onChange={(e) => setEdit({ ...edit, [n]: e.target.value })} placeholder="Type your own / নিজের মতো লিখুন" /><datalist id={"dl-" + entKey + "-" + n}>{opts.map((o) => <option key={o} value={o} />)}</datalist></>
                : ty === "select" ? <select value={edit[n] ?? ""} onChange={(e) => setEdit({ ...edit, [n]: e.target.value })}><option value="">—</option>{opts.map((o) => <option key={o}>{o}</option>)}</select>
                : ty === "textarea" ? <textarea rows={3} value={edit[n] ?? ""} onChange={(e) => setEdit({ ...edit, [n]: e.target.value })} />
                : <input type={ty} value={edit[n] ?? ""} onChange={(e) => setEdit({ ...edit, [n]: e.target.value })} />}
            </div>))}
          </div>
          <div style={{ display: "flex", gap: 9, marginTop: 18, justifyContent: "flex-end" }}>
            <button className="btn ghost" onClick={() => setEdit(null)}>{t("cancel")}</button>
            <button className="btn" onClick={() => save({ ...edit })}>{t("save")}</button>
          </div>
        </div></div>
      )}
    </div>
  );
}

/* ================= Calculations ================= */
function calc(S) {
  const inv = (S.sales || []).filter((d) => d.type === "Sales Invoice");
  const pinv = (S.purchases || []).filter((d) => d.type === "Purchase Invoice");
  const salesTotal = inv.reduce((a, d) => a + num(d.total), 0);
  const purchaseTotal = pinv.reduce((a, d) => a + num(d.total), 0);
  const cogs = inv.reduce((a, d) => a + (d.lines || []).reduce((x, l) => x + num(l.qty) * num(l.cost), 0), 0);
  const expenses = (S.expenses || []).reduce((a, e) => a + num(e.amount), 0);
  const otherIncome = (S.income || []).reduce((a, e) => a + num(e.amount), 0);
  const payroll = (S.payroll || []).filter((p) => p.status === "Paid").reduce((a, p) => a + num(p.net), 0);
  const receivable = inv.reduce((a, d) => a + Math.max(0, num(d.total) - num(d.paid)), 0);
  const payable = pinv.reduce((a, d) => a + Math.max(0, num(d.total) - num(d.paid)), 0);
  const stockValue = (S.products || []).reduce((a, p) => a + num(p.stock) * num(p.cost), 0);
  const cashBank = (S.accounts || []).filter((a) => /cash|bank/i.test(a.name)).reduce((a, x) => a + num(x.balance), 0);
  const vatOut = inv.reduce((a, d) => a + num(d.vat), 0), vatIn = pinv.reduce((a, d) => a + num(d.vat), 0);
  return { inv, pinv, salesTotal, purchaseTotal, cogs, expenses, otherIncome, payroll, receivable, payable, stockValue, cashBank, vatOut, vatIn, netProfit: salesTotal - cogs - expenses - payroll + otherIncome, grossProfit: salesTotal - cogs };
}


/* Animated count-up number (dashboard animation) */
function CountUp({ value, format }) {
  const [v, setV] = useState(0);
  useEffect(() => { let raf; const start = performance.now(); const from = 0, to = num(value);
    const tick = (now) => { const k = Math.min(1, (now - start) / 900); setV(from + (to - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf); }, [value]);
  return <>{format ? format(v) : Math.round(v).toLocaleString()}</>;
}
/* Kerfa-style animated pipeline board: dark glass columns, sliding pill tabs, staggered cards */
function Pipeline({ S, t, m, setView }) {
  const [mode, setMode] = useState("sales");
  const sales = S.sales || [], purchases = S.purchases || [], leads = S.leads || [];
  const cols = mode === "sales" ? [
      ["Quotation", sales.filter((d) => d.type === "Quotation")],
      ["Sales Order", sales.filter((d) => d.type === "Sales Order")],
      ["Invoice · Due", sales.filter((d) => d.type === "Sales Invoice" && num(d.paid) < num(d.total))],
      ["Paid · Won", sales.filter((d) => d.type === "Sales Invoice" && num(d.paid) >= num(d.total))],
    ] : mode === "purchase" ? [
      ["Purchase Order", purchases.filter((d) => d.type === "Purchase Order")],
      ["Invoice · Due", purchases.filter((d) => d.type === "Purchase Invoice" && num(d.paid) < num(d.total))],
      ["Paid", purchases.filter((d) => d.type === "Purchase Invoice" && num(d.paid) >= num(d.total))],
      ["Returns", purchases.filter((d) => d.type === "Purchase Return")],
    ] : [
      ["New Lead", leads.filter((l) => l.stage === "New")],
      ["Qualified", leads.filter((l) => l.stage === "Qualified")],
      ["Proposal / Negotiation", leads.filter((l) => ["Proposal", "Negotiation"].includes(l.stage))],
      ["Won", leads.filter((l) => l.stage === "Won")],
    ];
  const totalOf = (rows) => rows.reduce((a, d) => a + num(d.total ?? d.value), 0);
  const grand = cols.reduce((a, [, rows]) => a + totalOf(rows), 0);
  return (<div className="pipeline anim" style={{ marginBottom: 16 }}>
    <div className="pipeHead">
      <div><h2>{mode === "leads" ? "CRM Pipeline" : t("pipeline")}</h2>
        <div style={{ fontSize: 12.5, color: "#b9d4c7" }}>{cols.reduce((a, [, r]) => a + r.length, 0)} open · weighted <b style={{ color: "#ffd9a8" }}><CountUp value={grand} format={(v) => m(v)} /></b></div></div>
      <div className="spacer" />
      <div className="pipePills">{[["sales", t("sales")], ["purchase", t("purchase")], ["leads", "CRM"]].map(([k, l]) =>
        <button key={k} className={mode === k ? "on" : ""} onClick={() => setMode(k)}>{l}</button>)}</div>
      <button className="btn sm" onClick={() => setView(mode === "leads" ? "crm" : mode)}>+ {t("add")}</button>
    </div>
    <div className="pipeCols">{cols.map(([label, rows], ci) => (
      <div className="pipeCol" key={label + mode}>
        <h4><span>{label}</span><span>{rows.length}</span></h4>
        <div className="pipeTotal"><CountUp value={totalOf(rows)} format={(v) => m(v)} /></div>
        {rows.slice(0, 4).map((d, i) => (
          <div className="pipeCard" key={d.id} style={{ animationDelay: (ci * 0.09 + i * 0.08) + "s" }}>
            <span className="avatarDot">{String(d.party || d.name || "?").slice(0, 1)}</span><b>{d.party || d.name}</b>
            <div className="sub">{d.number || d.stage || ""} · {d.date || d.nextFollowUp || ""} · {d.status || ""}</div>
            <div className="amt">{m(d.total ?? d.value)}{d.total !== undefined && num(d.paid) < num(d.total) ? " · due " + m(num(d.total) - num(d.paid)) : ""}</div>
          </div>))}
        {!rows.length && <div style={{ color: "#8fb3a2", fontSize: 12.5, padding: "8px 2px" }}>—</div>}
      </div>))}
    </div>
  </div>);
}
function Dashboard({ S, t, m, setView }) {
  const c = calc(S);
  const low = (S.products || []).filter((p) => num(p.stock) <= num(p.reorder));
  const expiring = (S.products || []).filter((p) => p.expiry && (new Date(p.expiry) - Date.now()) / 864e5 < 45).sort((a, b) => a.expiry < b.expiry ? -1 : 1);
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); const ds = d.toISOString().slice(0, 10);
    return { label: ds.slice(5), sales: c.inv.filter((x) => x.date === ds).reduce((a, x) => a + num(x.total), 0), purchase: c.pinv.filter((x) => x.date === ds).reduce((a, x) => a + num(x.total), 0) }; });
  const maxBar = Math.max(1, ...days.flatMap((d) => [d.sales, d.purchase]));
  const topMap = {}; c.inv.forEach((d) => (d.lines || []).forEach((l) => { topMap[l.name] = (topMap[l.name] || 0) + num(l.qty) * num(l.price); }));
  const top = Object.entries(topMap).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const kpis = [
    [t("totalSales"), m(c.salesTotal), c.inv.length + " invoices"], [t("totalPurchases"), m(c.purchaseTotal), c.pinv.length + " invoices"],
    [t("revenue"), m(c.salesTotal + c.otherIncome), "incl. other income"], [t("expenses"), m(c.expenses + c.payroll), "incl. paid payroll"],
    [t("netProfit"), m(c.netProfit), "gross " + m(c.grossProfit)], [t("customers"), (S.customers || []).length, t("suppliers") + ": " + (S.suppliers || []).length],
    [t("stockValue"), m(c.stockValue), (S.products || []).length + " products"], [t("pendingPay"), m(c.receivable), "payable " + m(c.payable)],
    [t("cashBank"), m(c.cashBank), "cash + bank accounts"],
  ];
  return (<div>
    <Pipeline S={S} t={t} m={m} setView={setView} />
    <div className="kpis">{kpis.map(([a, b, s], i) => <div className="kpi anim" style={{ animationDelay: (i * 0.05) + "s" }} key={a}><div className="t">{a}</div><div className="v">{b}</div><div className="s">{s}</div></div>)}</div>
    <div className="card anim anim2" style={{ marginBottom: 16 }}><b>{t("quick")}</b>
      <div style={{ display: "flex", gap: 9, flexWrap: "wrap", marginTop: 11 }}>
        {[["pos","🧾 POS"],["sales","📈 " + t("sales")],["purchase","🛒 " + t("purchase")],["inventory","📦 " + t("inventory")],["reports","📊 " + t("reports")],["ai","🤖 " + t("ai")],["trash","🗑️ " + t("recycle")]].map(([k, l]) => <button key={k} className="btn ghost sm" onClick={() => setView(k)}>{l}</button>)}
      </div></div>
    <div className="grid2">
      <div className="card"><b>{t("salesVsPurchase")}</b>
        <div className="barRow">{days.map((d) => <div className="barCol" key={d.label}><div className="barPair">
          <div className="bar" style={{ height: Math.max(3, d.sales / maxBar * 115) }} title={"Sales " + m(d.sales)} />
          <div className="bar alt" style={{ height: Math.max(3, d.purchase / maxBar * 115) }} title={"Purchase " + m(d.purchase)} /></div>
          <div className="barLab">{d.label}</div></div>)}</div>
        <div style={{ fontSize: 12, color: "var(--muted)" }}>■ Sales&nbsp;&nbsp;■ Purchases</div>
        <h4>{t("recentSales")}</h4>
        <div className="tblwrap"><table><thead><tr><th>Invoice</th><th>{t("customer")}</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
          <tbody>{c.inv.slice(0, 6).map((d) => <tr key={d.id}><td>{d.number}</td><td>{d.party}</td><td>{d.date}</td><td>{m(d.total)}</td><td><span className={chipClass(d.status)}>{d.status}</span></td></tr>)}</tbody></table></div>
      </div>
      <div style={{ display: "grid", gap: 16 }}>
        <div className="card"><b>⚠️ {t("lowStock")} ({low.length})</b>
          {low.length ? low.map((p) => <div key={p.id} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid var(--line)" }}><span>{p.name}</span><span className="chip red">{p.stock} {p.unit}</span></div>) : <p style={{ color: "var(--muted)" }}>All stock levels healthy ✅</p>}
          {!!expiring.length && <><h4>⏳ {t("expiry")}</h4>{expiring.slice(0, 4).map((p) => <div key={p.id} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0" }}><span>{p.name}</span><span className="chip amber">{p.expiry}</span></div>)}</>}
        </div>
        <div className="card"><b>🏆 {t("topProducts")}</b>
          {top.map(([n, v]) => <div key={n} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid var(--line)" }}><span>{n}</span><b>{m(v)}</b></div>)}
          {!top.length && <p style={{ color: "var(--muted)" }}>{t("noData")}</p>}
        </div>
        <div className="card"><b>🔔 {t("notifications")}</b>
          {(S.notifications || []).slice(0, 4).map((n) => <p key={n.id} style={{ fontSize: 13.5 }}><b>{n.title}</b> — {n.message}</p>)}
        </div>
      </div>
    </div>
  </div>);
}

function POS({ S, mutate, t, m, cur, showToast }) {
  const [cart, setCart] = useState([]);
  const [q, setQ] = useState(""); const [cat, setCat] = useState("All");
  const [customerId, setCustomerId] = useState(""); const [discount, setDiscount] = useState(0);
  const [method, setMethod] = useState("Cash"); const [received, setReceived] = useState("");
  const [custom, setCustom] = useState(null); const [newCust, setNewCust] = useState(null); const [lastDoc, setLastDoc] = useState(null);
  const cats = ["All", ...new Set((S.products || []).map((p) => p.category))];
  const products = (S.products || []).filter((p) => p.status !== "Inactive" && (cat === "All" || p.category === cat) && (p.name + p.sku + p.barcode).toLowerCase().includes(q.toLowerCase()));
  const sub = cart.reduce((a, l) => a + l.qty * l.price, 0);
  const vat = cart.reduce((a, l) => a + l.qty * l.price * num(l.vat) / 100, 0);
  const total = sub + vat - num(discount);
  function add(p) { setCart((c) => { const f = c.find((l) => l.productId === p.id); if (f) return c.map((l) => l.productId === p.id ? { ...l, qty: l.qty + 1 } : l); return [...c, { productId: p.id, name: p.name, qty: 1, price: num(p.price), cost: num(p.cost), vat: num(p.vat) }]; }); }
  function scan(e) { if (e.key !== "Enter") return; const p = (S.products || []).find((x) => x.barcode === q.trim() || x.sku.toLowerCase() === q.trim().toLowerCase()); if (p) { add(p); setQ(""); showToast("✓ " + p.name); } }
  function checkout() {
    if (!cart.length) return;
    const cust = (S.customers || []).find((c) => c.id === customerId);
    const dup = findDuplicate(S.sales, { type: "Sales Invoice", party: cust ? cust.name : "Walk-in Customer", date: today(), lines: cart }, total);
    if (dup && !confirm("⚠️ " + t("duplicate") + "\nএকই বিল আগেই হয়েছে: " + dup.number + " · " + dup.party + " · " + dup.date + " · " + m(dup.total) + "\n\nতবুও আবার বিল করবেন? / Create again anyway?")) return;
    mutate((s) => {
      const no = (s.company.invoicePrefix || "INV-") + (s.counters.invoice++);
      const doc = { id: uid("doc"), type: "Sales Invoice", number: no, partyId: customerId, party: cust ? cust.name : "Walk-in Customer", partyDetails: partySnapshot(cust), date: today(), dueDate: today(), lines: cart, subtotal: +sub.toFixed(2), vat: +vat.toFixed(2), discount: num(discount), total: +total.toFixed(2), paid: +total.toFixed(2), status: "Paid", branch: "Head Office", currency: cur, notes: "POS · " + method };
      s.sales.unshift(doc);
      cart.forEach((l) => { const p = s.products.find((x) => x.id === l.productId); if (p) p.stock = num(p.stock) - l.qty; });
      s.payments.unshift({ id: uid("pay"), type: "Payment In", party: doc.party, date: today(), amount: doc.total, method, reference: no, account: method === "Cash" ? "Cash" : "Main Bank" });
      const acc = s.accounts.find((a) => a.name === (method === "Cash" ? "Cash" : "Main Bank")); if (acc) acc.balance = num(acc.balance) + doc.total;
      s.journal.unshift({ id: uid("j"), date: today(), reference: no, debitAccount: method === "Cash" ? "Cash" : "Main Bank", creditAccount: "Sales Revenue", amount: doc.total, memo: "POS sale" });
    }, "POS sale " + m(total));
    setLastDoc({ type: "Sales Invoice", number: (S.company.invoicePrefix || "INV-") + S.counters.invoice, party: cust ? cust.name : "Walk-in Customer", partyDetails: partySnapshot(cust), date: today(), dueDate: today(), lines: cart, subtotal: +sub.toFixed(2), vat: +vat.toFixed(2), discount: num(discount), total: +total.toFixed(2), paid: +total.toFixed(2), status: "Paid", branch: "Head Office", notes: "POS · " + method });
    setCart([]); setDiscount(0); setReceived(""); showToast("✅ " + t("checkout") + " · " + m(total));
  }
  return (<div className="posGrid">
    <div className="card">
      <div className="toolbar"><input placeholder="🔍 Search / scan barcode + Enter" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={scan} style={{ flex: 1 }} /></div>
      <div className="toolbar">
        <button className="btn ghost sm" onClick={() => setCustom({ name: "", price: "", cost: "", qty: 1, stock: 0, unit: "pcs", category: "Other", saveToStock: true })}>✏️ {t("newItem")}</button>
        <button className="btn ghost sm" onClick={() => setNewCust({ name: "", phone: "", email: "", address: "", trn: "", group: "Retail" })}>👤 {t("newCustomer")}</button>
        {lastDoc && <button className="btn sm" onClick={() => setLastDoc({ ...lastDoc, _open: true })}>🖨️ {t("printA4")} · {lastDoc.number}</button>}
      </div>
      <Tabs tabs={cats.map((c) => [c, c])} active={cat} setActive={setCat} />
      <div className="prodGrid">{products.map((p) => (
        <button key={p.id} className="prod" onClick={() => add(p)}><b>{p.name}</b><span className="p">{m(p.price)}</span><br />
          <span style={{ fontSize: 11.5, color: num(p.stock) <= num(p.reorder) ? "var(--red)" : "var(--muted)" }}>Stock: {p.stock} {p.unit} · {p.sku}</span></button>
      ))}</div>
    </div>
    <div className="card"><b style={{ fontSize: 17 }}>🧾 {t("cart")} ({cart.reduce((a, l) => a + l.qty, 0)})</b>
      <div style={{ margin: "13px 0" }}><label>{t("customer")}</label>
        <select value={customerId} onChange={(e) => setCustomerId(e.target.value)}><option value="">{t("walkin")}</option>{(S.customers || []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        {(() => { const c = (S.customers || []).find((x) => x.id === customerId); return c ? <div className="detailBox" style={{ marginTop: 9 }}><b>{t("customerDetails")}</b><br />{c.name} · {c.group || ""}<br />📞 {c.phone || "—"} · ✉️ {c.email || "—"}<br />📍 {c.address || "—"} · TRN: {c.trn || "—"}<br />{t("due")}: <b>{m(c.balance)}</b></div> : null; })()}
      </div>
      {cart.map((l) => (
        <div key={l.productId} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
          <div style={{ flex: 1 }}><b style={{ fontSize: 13.5 }}>{l.name}</b><br /><span style={{ fontSize: 12, color: "var(--muted)" }}>{m(l.price)} · {t("stock")}: {(() => { const pr = (S.products || []).find((x) => x.id === l.productId); return pr ? pr.stock + " " + (pr.unit || "") : "—"; })()}</span></div>
          <button className="btn ghost sm" onClick={() => setCart(cart.map((x) => x.productId === l.productId ? { ...x, qty: Math.max(0, x.qty - 1) } : x).filter((x) => x.qty > 0))}>−</button>
          <b>{l.qty}</b>
          <button className="btn ghost sm" onClick={() => setCart(cart.map((x) => x.productId === l.productId ? { ...x, qty: x.qty + 1 } : x))}>+</button>
          <b style={{ minWidth: 74, textAlign: "end" }}>{m(l.qty * l.price)}</b>
        </div>))}
      {!cart.length && <p style={{ color: "var(--muted)" }}>Tap a product or scan a barcode to start.</p>}
      <div style={{ fontSize: 14, lineHeight: 1.9, marginTop: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}><span>Subtotal</span><span>{m(sub)}</span></div>
        <div style={{ display: "flex", justifyContent: "space-between" }}><span>{t("vat")}</span><span>{m(vat)}</span></div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span>{t("discount")}</span><input type="number" value={discount} onChange={(e) => setDiscount(e.target.value)} style={{ width: 110 }} /></div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 19, fontWeight: 850, borderTop: "2px solid var(--line)", paddingTop: 7 }}><span>{t("grandTotal")}</span><span>{m(total)}</span></div>
        <div style={{ display: "flex", justifyContent: "space-between", color: "var(--green)", fontWeight: 750 }}><span>💰 {t("profit")}</span><span>{m(cart.reduce((a, l) => a + l.qty * (l.price - num(l.cost)), 0) - num(discount))}</span></div>
      </div>
      <label style={{ marginTop: 10 }}>{t("paymentMethod")}</label>
      <select value={method} onChange={(e) => setMethod(e.target.value)}>{["Cash","Card","Bank Transfer","Online","Cheque"].map((x) => <option key={x}>{x}</option>)}</select>
      <label style={{ marginTop: 10 }}>{t("received")}</label>
      <input type="number" value={received} onChange={(e) => setReceived(e.target.value)} placeholder={total.toFixed(2)} />
      {received !== "" && <p style={{ fontWeight: 800, color: "var(--green)" }}>{t("change")}: {m(Math.max(0, num(received) - total))}</p>}
      <button className="btn" style={{ width: "100%", padding: 15, fontSize: 16, marginTop: 14 }} disabled={!cart.length} onClick={checkout}>✅ {t("checkout")} · {m(total)}</button>
      {!!cart.length && <button className="btn ghost" style={{ width: "100%", marginTop: 8 }} onClick={() => setCart([])}>{t("clear")}</button>}
    </div>
    {custom && <div className="modalBack" onClick={() => setCustom(null)}><div className="modal" onClick={(e) => e.stopPropagation()}>
      <h3 style={{ marginTop: 0 }}>✏️ {t("newItem")}</h3>
      <div className="formGrid">
        <div className="full"><label>Item Name / আইটেমের নাম</label><input value={custom.name} onChange={(e) => setCustom({ ...custom, name: e.target.value })} placeholder="নিজের মতো নাম লিখুন" /></div>
        <div><label>Selling Price</label><input type="number" value={custom.price} onChange={(e) => setCustom({ ...custom, price: e.target.value })} /></div>
        <div><label>Cost Price ({t("profit")})</label><input type="number" value={custom.cost} onChange={(e) => setCustom({ ...custom, cost: e.target.value })} /></div>
        <div><label>Qty</label><input type="number" value={custom.qty} onChange={(e) => setCustom({ ...custom, qty: e.target.value })} /></div>
        <div><label>{t("stock")}</label><input type="number" value={custom.stock} onChange={(e) => setCustom({ ...custom, stock: e.target.value })} /></div>
        <div><label>Unit</label><input value={custom.unit} onChange={(e) => setCustom({ ...custom, unit: e.target.value })} /></div>
        <div><label>Category</label><input value={custom.category} onChange={(e) => setCustom({ ...custom, category: e.target.value })} /></div>
      </div>
      <label style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 12 }}><input type="checkbox" style={{ width: "auto" }} checked={custom.saveToStock} onChange={(e) => setCustom({ ...custom, saveToStock: e.target.checked })} /> Save item to stock / স্টকে সেভ করুন</label>
      <div style={{ display: "flex", gap: 9, marginTop: 16, justifyContent: "flex-end" }}>
        <button className="btn ghost" onClick={() => setCustom(null)}>{t("cancel")}</button>
        <button className="btn" disabled={!custom.name.trim()} onClick={() => {
          const pid = uid("p");
          if (custom.saveToStock) mutate((s) => { s.products.unshift({ id: pid, name: custom.name.trim(), sku: "NX-" + Date.now().toString().slice(-6), barcode: "", category: custom.category || "Other", unit: custom.unit || "pcs", brand: "", cost: num(custom.cost), price: num(custom.price), stock: num(custom.stock), reorder: 0, warehouse: "Main Warehouse", batch: "", expiry: "", serial: "", vat: num(S.company.vatRate), notes: "", status: "Active" }); }, "Added own item: " + custom.name);
          setCart([...cart, { productId: custom.saveToStock ? pid : uid("custom"), name: custom.name.trim(), qty: Math.max(1, num(custom.qty)), price: num(custom.price), cost: num(custom.cost), vat: num(S.company.vatRate), unit: custom.unit }]);
          setCustom(null); showToast("✅ " + custom.name);
        }}>{t("add")}</button>
      </div></div></div>}
    {newCust && <PartyModal t={t} title={t("newCustomer")} form={newCust} setForm={setNewCust} onSave={(f) => {
      const id = uid("c"); mutate((s) => { s.customers.unshift({ id, ...f, balance: 0, status: "Active" }); }, "Added customer: " + f.name);
      setCustomerId(id); setNewCust(null); showToast("✅ " + f.name); }} />}
    {lastDoc?._open && <InvoiceView S={S} t={t} m={m} doc={lastDoc} close={() => setLastDoc({ ...lastDoc, _open: false })} />}
  </div>);
}

function AIView({ S, t, m }) {
  const c = calc(S);
  const last30 = c.inv.filter((d) => (Date.now() - new Date(d.date)) / 864e5 <= 30);
  const dailyAvg = last30.reduce((a, d) => a + num(d.total), 0) / 30;
  const soldQty = {}; last30.forEach((d) => (d.lines || []).forEach((l) => { soldQty[l.productId] = (soldQty[l.productId] || 0) + num(l.qty); }));
  const predictions = (S.products || []).map((p) => { const perDay = (soldQty[p.id] || 0) / 30; const daysLeft = perDay > 0 ? Math.floor(num(p.stock) / perDay) : null; return { p, perDay, daysLeft }; })
    .filter((x) => x.daysLeft !== null).sort((a, b) => a.daysLeft - b.daysLeft).slice(0, 8);
  const [q, setQ] = useState(""); const [answer, setAnswer] = useState("");
  function ask() {
    const s = q.toLowerCase(); let a;
    if (/profit|লাভ|ربح/.test(s)) a = "Net profit is " + m(c.netProfit) + " (sales " + m(c.salesTotal) + " − COGS " + m(c.cogs) + " − expenses " + m(c.expenses) + ").";
    else if (/stock|inventory|স্টক|مخزون/.test(s)) { const low = (S.products || []).filter((p) => num(p.stock) <= num(p.reorder)); a = "Stock value " + m(c.stockValue) + ". " + low.length + " item(s) at/below reorder level: " + low.map((p) => p.name).join(", ") + "."; }
    else if (/due|receivable|বাকি|مستحق/.test(s)) a = "Customers owe " + m(c.receivable) + "; you owe suppliers " + m(c.payable) + ".";
    else if (/forecast|sales|বিক্রি|مبيعات/.test(s)) a = "Average daily sales (30d) " + m(dailyAvg) + ". Next 30 days forecast ≈ " + m(dailyAvg * 30) + ".";
    else a = "Sales " + m(c.salesTotal) + ", purchases " + m(c.purchaseTotal) + ", net profit " + m(c.netProfit) + ", cash & bank " + m(c.cashBank) + ". Ask me about profit, stock, dues or forecast.";
    setAnswer(a);
  }
  return (<div className="grid2">
    <div className="card"><b style={{ fontSize: 17 }}>🤖 {t("forecast")}</b>
      <p style={{ color: "var(--muted)", fontSize: 13 }}>Rule-based business intelligence from your real data (not an external AI model).</p>
      <div className="kpis">
        <div className="kpi"><div className="t">Daily Sales Avg (30d)</div><div className="v">{m(dailyAvg)}</div></div>
        <div className="kpi"><div className="t">Next 30 Days Forecast</div><div className="v">{m(dailyAvg * 30)}</div></div>
        <div className="kpi"><div className="t">Profit Margin</div><div className="v">{c.salesTotal ? (c.netProfit / c.salesTotal * 100).toFixed(1) : 0}%</div></div>
      </div>
      <h4>📦 AI Stock Prediction — days until stock-out</h4>
      <div className="tblwrap"><table><thead><tr><th>Product</th><th>Stock</th><th>Sold/Day</th><th>Days Left</th><th>Advice</th></tr></thead>
        <tbody>{predictions.map(({ p, perDay, daysLeft }) => <tr key={p.id}><td>{p.name}</td><td>{p.stock}</td><td>{perDay.toFixed(2)}</td><td><span className={daysLeft < 14 ? "chip red" : daysLeft < 30 ? "chip amber" : "chip"}>{daysLeft}</span></td><td>{daysLeft < 14 ? "Reorder now" : daysLeft < 30 ? "Plan reorder" : "Healthy"}</td></tr>)}
        {!predictions.length && <tr><td colSpan={5}>Not enough sales history yet.</td></tr>}</tbody></table></div>
    </div>
    <div className="card"><b>💬 Ask NEXORA Assistant</b>
      <div style={{ display: "flex", gap: 8, marginTop: 13 }}><input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && ask()} placeholder="e.g. What is my profit?" /><button className="btn" onClick={ask}>Ask</button></div>
      <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginTop: 11 }}>
        {["What is my profit?", "Stock status?", "Customer dues?", "Sales forecast?"].map((x) => <button key={x} className="btn ghost sm" onClick={() => { setQ(x); }}>{x}</button>)}
      </div>
      {answer && <div style={{ background: "rgba(14,163,113,.09)", borderRadius: 12, padding: 14, marginTop: 14, lineHeight: 1.6 }}>{answer}</div>}
      <h4>🔔 Automated Notifications</h4>
      {(S.notifications || []).map((n) => <p key={n.id} style={{ fontSize: 13.5 }}>• <b>{n.title}</b> — {n.message}</p>)}
      <p style={{ fontSize: 12.5, color: "var(--muted)" }}>WhatsApp / Email sending needs your WhatsApp Business or SMTP account connected — invoice WhatsApp share is available from Sales.</p>
    </div>
  </div>);
}

/* ================= Sales / Purchase documents ================= */

/* Quick add customer / supplier with full details (own way) */
function PartyModal({ t, title, form, setForm, onSave }) {
  return (<div className="modalBack" onClick={() => setForm(null)}><div className="modal" onClick={(e) => e.stopPropagation()}>
    <h3 style={{ marginTop: 0 }}>👤 {title}</h3>
    <div className="formGrid">
      <div className="full"><label>Name / নাম *</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
      {form.group !== undefined && <div><label>Group</label><input value={form.group} onChange={(e) => setForm({ ...form, group: e.target.value })} placeholder="Retail / Wholesale / নিজের মতো" /></div>}
      <div><label>Phone / WhatsApp</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
      <div><label>Email</label><input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
      <div><label>TRN / Tax No</label><input value={form.trn} onChange={(e) => setForm({ ...form, trn: e.target.value })} /></div>
      <div className="full"><label>Address / ঠিকানা</label><input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
    </div>
    <div style={{ display: "flex", gap: 9, marginTop: 16, justifyContent: "flex-end" }}>
      <button className="btn ghost" onClick={() => setForm(null)}>{t("cancel")}</button>
      <button className="btn" disabled={!String(form.name || "").trim()} onClick={() => onSave({ ...form, name: form.name.trim() })}>{t("save")}</button>
    </div></div></div>);
}
const DOC_TYPES = { sales: ["Sales Invoice", "Sales Order", "Quotation", "Sales Return"], purchase: ["Purchase Invoice", "Purchase Order", "Purchase Return"] };
function DocsView({ S, mutate, t, m, cur, kind, showToast, user }) {
  const [tab, setTab] = useState(DOC_TYPES[kind][0]);
  const [q, setQ] = useState("");
  const [edit, setEdit] = useState(null);
  const [viewDoc, setViewDoc] = useState(null);
  const docs = (S[kind] || []).filter((d) => d.type === tab && JSON.stringify(d).toLowerCase().includes(q.toLowerCase()));
  const parties = kind === "sales" ? S.customers || [] : S.suppliers || [];
  function newDoc() { setEdit({ type: tab, partyId: parties[0]?.id || "", party: parties[0]?.name || "", date: today(), dueDate: today(), lines: [{ productId: S.products?.[0]?.id || "", name: S.products?.[0]?.name || "", qty: 1, price: num(S.products?.[0]?.price), cost: num(S.products?.[0]?.cost), vat: num(S.products?.[0]?.vat) }], discount: 0, paid: 0, status: tab.includes("Invoice") ? "Unpaid" : tab === "Quotation" ? "Sent" : "Confirmed", branch: "Head Office", notes: "" }); }
  function totals(d) { const sub = d.lines.reduce((a, l) => a + num(l.qty) * num(l.price), 0); const vat = d.lines.reduce((a, l) => a + num(l.qty) * num(l.price) * num(l.vat) / 100, 0); return { subtotal: +sub.toFixed(2), vat: +vat.toFixed(2), total: +(sub + vat - num(d.discount)).toFixed(2) }; }
  function save(d) {
    const tt = totals(d);
    const dup = findDuplicate(S[kind], d, tt.total);
    if (dup && !confirm("⚠️ " + t("duplicate") + "\nএকই বিল আগেই আছে: " + dup.number + " · " + dup.party + " · " + dup.date + " · " + m(dup.total) + "\n\nতবুও সেভ করবেন? / Save anyway?")) return;
    const partyRec = parties.find((x) => x.id === d.partyId);
    d = { ...d, partyDetails: partySnapshot(partyRec) || d.partyDetails || null };
    mutate((s) => {
      const arr = s[kind];
      if (d.id) { const i = arr.findIndex((x) => x.id === d.id); if (i >= 0) arr[i] = { ...d, ...tt }; }
      else {
        const prefix = { "Sales Invoice": s.company.invoicePrefix || "INV-", "Sales Order": "SO-", "Quotation": "QT-", "Sales Return": "SR-", "Purchase Invoice": "PIN-", "Purchase Order": "PO-", "Purchase Return": "PR-" }[d.type] || "DOC-";
        const no = prefix + (kind === "sales" ? s.counters.invoice++ : s.counters.purchase++);
        arr.unshift({ ...d, ...tt, id: uid("doc"), number: no, currency: cur });
        // stock effect for invoices & returns
        const sign = d.type === "Sales Invoice" ? -1 : d.type === "Sales Return" ? 1 : d.type === "Purchase Invoice" ? 1 : d.type === "Purchase Return" ? -1 : 0;
        if (sign) d.lines.forEach((l) => { const p = s.products.find((x) => x.id === l.productId); if (p) p.stock = num(p.stock) + sign * num(l.qty); });
        if (num(d.paid) > 0) s.payments.unshift({ id: uid("pay"), type: kind === "sales" ? "Payment In" : "Payment Out", party: d.party, date: d.date, amount: num(d.paid), method: "Bank Transfer", reference: no, account: "Main Bank" });
      }
    }, "Saved " + d.type);
    setEdit(null); showToast("✅ Saved");
  }
  function convert(d, toType) {
    const already = (S[kind] || []).find((x) => x.convertedFrom === d.id && x.type === toType);
    if (already && !confirm("⚠️ " + t("duplicate") + "\nএই বিল থেকে আগেই ইনভয়েস হয়েছে: " + already.number + "\n\nতবুও আবার করবেন? / Convert again anyway?")) return;
    mutate((s) => {
      const copy = JSON.parse(JSON.stringify(d)); copy.id = uid("doc"); copy.type = toType; copy.convertedFrom = d.id;
      copy.number = (toType === "Sales Invoice" ? (s.company.invoicePrefix || "INV-") : "PIN-") + (kind === "sales" ? s.counters.invoice++ : s.counters.purchase++);
      copy.status = num(copy.paid) >= num(copy.total) ? "Paid" : num(copy.paid) > 0 ? "Partial" : "Unpaid"; copy.date = today();
      s[kind].unshift(copy);
      const sign = toType === "Sales Invoice" ? -1 : 1;
      copy.lines.forEach((l) => { const p = s.products.find((x) => x.id === l.productId); if (p) p.stock = num(p.stock) + sign * num(l.qty); });
    }, "Converted " + d.number + " → " + toType);
    showToast("✅ Converted to " + toType);
  }
  const partyEnt = kind === "sales" ? "customers" : "suppliers";
  return (<div>
    <Tabs tabs={[...DOC_TYPES[kind].map((x) => [x, x]), [partyEnt, kind === "sales" ? t("customers") : t("suppliers")]]} active={tab} setActive={setTab} />
    {tab === partyEnt ? <Crud S={S} mutate={mutate} t={t} user={user} entKey={partyEnt} extraCols={(r) => r.phone ? <a className="btn ghost sm" style={{ textDecoration: "none" }} target="_blank" rel="noreferrer" href={"https://wa.me/" + String(r.phone).replace(/[^0-9]/g, "")}>WhatsApp</a> : null} /> : (
    <div className="card">
      <div className="toolbar"><b style={{ fontSize: 16 }}>{tab}</b><span className="chip grey">{docs.length}</span><div className="spacer" />
        <input placeholder={t("search")} value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="btn ghost sm" onClick={() => download(kind + ".csv", toCsv([["Number","Party","Date","Subtotal","VAT","Discount","Total","Paid","Due","Status"], ...docs.map((d) => [d.number, d.party, d.date, d.subtotal, d.vat, d.discount, d.total, d.paid, num(d.total) - num(d.paid), d.status])]), "text/csv")}>{t("exportCsv")}</button>
        <button className="btn sm" onClick={newDoc}>+ {t("add")}</button></div>
      <div className="tblwrap"><table><thead><tr><th>Number</th><th>{kind === "sales" ? t("customerDetails") : t("supplierDetails")}</th><th>Date</th><th>Items · Qty · Price</th><th>{t("stock")}</th><th>Total</th><th>{t("paid")}</th><th>{t("due")}</th>{kind === "sales" && <th>{t("profit")}</th>}<th>Status</th><th>{t("actions")}</th></tr></thead>
        <tbody>{docs.map((d) => { const pd = d.partyDetails || parties.find((x) => x.id === d.partyId) || {}; const isDup = !!findDuplicate(S[kind], d);
          return (<tr key={d.id}><td><b>{d.number}</b>{isDup && <><br /><span className="chip amber">⚠️ Duplicate</span></>}</td>
          <td><b>{d.party}</b>{pd.phone ? <><br /><span style={{ color: "var(--muted)", fontSize: 12 }}>📞 {pd.phone}{pd.address ? " · 📍 " + pd.address : ""}{pd.trn ? " · TRN " + pd.trn : ""}</span></> : null}</td><td>{d.date}</td>
          <td>{(d.lines || []).map((l, i) => <div key={i} style={{ fontSize: 12.5 }}>{l.name} × {l.qty} @ {m(l.price)} = <b>{m(num(l.qty) * num(l.price))}</b></div>)}</td>
          <td>{(d.lines || []).map((l, i) => { const pr = (S.products || []).find((x) => x.id === l.productId); return <div key={i} style={{ fontSize: 12.5 }}>{pr ? pr.stock + " " + (pr.unit || "") : "—"}</div>; })}</td>
          <td>{m(d.total)}</td><td>{m(d.paid)}</td><td>{m(Math.max(0, num(d.total) - num(d.paid)))}</td>
          {kind === "sales" && <td style={{ color: "var(--green)", fontWeight: 750 }}>{m((d.lines || []).reduce((a, l) => a + num(l.qty) * (num(l.price) - num(l.cost)), 0) - num(d.discount))}</td>}
          <td><span className={chipClass(d.status)}>{d.status}</span></td>
          <td style={{ whiteSpace: "nowrap" }}>
            <button className="btn ghost sm" onClick={() => setViewDoc(d)}>View</button>{" "}
            {(d.type === "Sales Order" || d.type === "Quotation") && <><button className="btn sm" onClick={() => convert(d, "Sales Invoice")}>→ Invoice</button>{" "}</>}
            {d.type === "Purchase Order" && <><button className="btn sm" onClick={() => convert(d, "Purchase Invoice")}>→ Invoice</button>{" "}</>}
            <button className="btn ghost sm" onClick={() => setEdit(JSON.parse(JSON.stringify(d)))}>{t("edit")}</button>{" "}
            <button className="btn danger sm" onClick={() => { if (confirm(t("confirmDel") + "\n🗑️ " + t("recycle") + " — " + t("restore"))) mutate((s) => { trashPush(s, kind, d.type + " " + d.number, d, user?.name); const sign = stockSign(d.type); if (sign) (d.lines || []).forEach((l) => { const pr = s.products.find((x) => x.id === l.productId); if (pr) pr.stock = num(pr.stock) - sign * num(l.qty); }); s[kind] = s[kind].filter((x) => x.id !== d.id); }, "Moved to recycle bin: " + d.number); }}>{t("del")}</button>
          </td></tr>); })}
          {!docs.length && <tr><td colSpan={11} style={{ color: "var(--muted)" }}>{t("noData")}</td></tr>}</tbody></table></div>
    </div>)}
    {edit && <DocModal S={S} mutate={mutate} showToast={showToast} t={t} m={m} doc={edit} setDoc={setEdit} parties={parties} totals={totals} onSave={save} kind={kind} />}
    {viewDoc && <InvoiceView S={S} t={t} m={m} doc={viewDoc} close={() => setViewDoc(null)} />}
  </div>);
}
function DocModal({ S, mutate, showToast, t, m, doc, setDoc, parties, totals, onSave, kind }) {
  const tt = totals(doc);
  const [newParty, setNewParty] = useState(null);
  const [newItem, setNewItem] = useState(null);
  const setLine = (i, patch) => setDoc({ ...doc, lines: doc.lines.map((l, j) => j === i ? { ...l, ...patch } : l) });
  const partyRec = parties.find((x) => x.id === doc.partyId);
  const dup = findDuplicate(S[kind], doc, tt.total);
  const profit = doc.lines.reduce((a, l) => a + num(l.qty) * (num(l.price) - num(l.cost)), 0) - num(doc.discount);
  return (<div className="modalBack" onClick={() => setDoc(null)}><div className="modal" style={{ width: "min(880px,100%)" }} onClick={(e) => e.stopPropagation()}>
    <h3 style={{ marginTop: 0 }}>{doc.id ? t("edit") : t("add")} — {doc.type}</h3>
    {dup && <div className="warnBox" style={{ marginBottom: 13 }}>⚠️ <b>{t("duplicate")}:</b> একই বিল আগেই আছে — {dup.number} · {dup.party} · {dup.date} · {m(dup.total)}। সেভের সময় আবার জিজ্ঞেস করা হবে।</div>}
    <div className="formGrid">
      <div><label>{kind === "sales" ? t("customer") : "Supplier"}</label>
        <div style={{ display: "flex", gap: 7 }}>
          <select value={doc.partyId} onChange={(e) => { const p = parties.find((x) => x.id === e.target.value); setDoc({ ...doc, partyId: e.target.value, party: p ? p.name : "" }); }}>
            <option value="">—</option>{parties.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
          <button className="btn ghost sm" style={{ whiteSpace: "nowrap" }} onClick={() => setNewParty(kind === "sales" ? { name: "", phone: "", email: "", address: "", trn: "", group: "Retail" } : { name: "", phone: "", email: "", address: "", trn: "" })}>
            + {kind === "sales" ? t("newCustomer") : t("newSupplier")}</button>
        </div></div>
      <div><label>Branch</label><select value={doc.branch} onChange={(e) => setDoc({ ...doc, branch: e.target.value })}>{(S.branches || []).map((b) => <option key={b.id}>{b.name}</option>)}</select></div>
      <div><label>Date / তারিখ</label><input type="date" value={doc.date} onChange={(e) => setDoc({ ...doc, date: e.target.value })} /></div>
      <div><label>Due Date</label><input type="date" value={doc.dueDate} onChange={(e) => setDoc({ ...doc, dueDate: e.target.value })} /></div>
      <div><label>Status</label><select value={doc.status} onChange={(e) => setDoc({ ...doc, status: e.target.value })}>{["Paid","Partial","Unpaid","Confirmed","Sent","Ordered","Refunded","Draft","Cancelled"].map((x) => <option key={x}>{x}</option>)}</select></div>
      <div><label>{t("paid")} Amount</label><input type="number" value={doc.paid} onChange={(e) => setDoc({ ...doc, paid: e.target.value })} /></div>
    </div>
    {partyRec && <div className="detailBox" style={{ marginTop: 13 }}><b>{kind === "sales" ? t("customerDetails") : t("supplierDetails")}</b><br />
      {partyRec.name}{partyRec.group ? " · " + partyRec.group : ""} · 📞 {partyRec.phone || "—"} · ✉️ {partyRec.email || "—"}<br />
      📍 {partyRec.address || "—"} · TRN: {partyRec.trn || "—"} · {kind === "sales" ? t("due") : "Payable"}: <b>{m(partyRec.balance)}</b></div>}
    <h4>Items — নাম · পরিমাণ · দাম · মোট · {t("stock")}</h4>
    <div style={{ display: "grid", gridTemplateColumns: "2fr .65fr .85fr .6fr .8fr .9fr auto", gap: 8, fontSize: 11.5, fontWeight: 750, color: "var(--muted)", marginBottom: 5 }}>
      <span>Item Name</span><span>Qty</span><span>Price</span><span>VAT %</span><span>{t("stock")}</span><span>Total</span><span></span></div>
    {doc.lines.map((l, i) => { const pr = (S.products || []).find((x) => x.id === l.productId); return (
      <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr .65fr .85fr .6fr .8fr .9fr auto", gap: 8, marginBottom: 8, alignItems: "center" }}>
        <div style={{ display: "grid", gap: 5 }}>
          <select value={l.productId || ""} onChange={(e) => {
            if (e.target.value === "__custom") { setLine(i, { productId: "", name: l.name || "" }); return; }
            const p = (S.products || []).find((x) => x.id === e.target.value);
            if (p) setLine(i, { productId: p.id, name: p.name, price: kind === "purchase" ? num(p.cost) : num(p.price), cost: num(p.cost), vat: num(p.vat), unit: p.unit });
          }}>
            <option value="__custom">✏️ Custom item (নিজের মতো নাম)</option>
            {(S.products || []).map((p) => <option key={p.id} value={p.id}>{p.name} (stock {p.stock} {p.unit || ""})</option>)}</select>
          <input value={l.name || ""} onChange={(e) => setLine(i, { name: e.target.value })} placeholder="Item name / আইটেমের নাম" />
        </div>
        <input type="number" value={l.qty} onChange={(e) => setLine(i, { qty: e.target.value })} aria-label="Qty" />
        <input type="number" value={l.price} onChange={(e) => setLine(i, { price: e.target.value })} aria-label="Price" />
        <input type="number" value={l.vat} onChange={(e) => setLine(i, { vat: e.target.value })} aria-label="VAT %" />
        <span className={pr && num(pr.stock) < num(l.qty) ? "chip red" : "chip grey"}>{pr ? pr.stock + " " + (pr.unit || "") : "—"}</span>
        <b>{m(num(l.qty) * num(l.price))}</b>
        <button className="btn danger sm" onClick={() => setDoc({ ...doc, lines: doc.lines.filter((_, j) => j !== i) })}>✕</button>
      </div>); })}
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <button className="btn ghost sm" onClick={() => { const p = S.products?.[0]; setDoc({ ...doc, lines: [...doc.lines, { productId: p?.id || "", name: p?.name || "", qty: 1, price: kind === "purchase" ? num(p?.cost) : num(p?.price), cost: num(p?.cost), vat: num(p?.vat), unit: p?.unit }] }); }}>+ Add Item</button>
      <button className="btn ghost sm" onClick={() => setDoc({ ...doc, lines: [...doc.lines, { productId: "", name: "", qty: 1, price: 0, cost: 0, vat: num(S.company.vatRate), unit: "pcs" }] })}>✏️ Custom Item Line</button>
      <button className="btn ghost sm" onClick={() => setNewItem({ name: "", price: "", cost: "", stock: 0, unit: "pcs", category: "Other" })}>📦 {t("newItem")} (স্টকে সেভ)</button>
    </div>
    <div className="formGrid" style={{ marginTop: 14 }}>
      <div><label>{t("discount")}</label><input type="number" value={doc.discount} onChange={(e) => setDoc({ ...doc, discount: e.target.value })} /></div>
      <div><label>Notes</label><input value={doc.notes || ""} onChange={(e) => setDoc({ ...doc, notes: e.target.value })} /></div>
    </div>
    <div style={{ textAlign: "end", fontSize: 15, lineHeight: 1.8, marginTop: 10 }}>
      Subtotal {m(tt.subtotal)} · {t("vat")} {m(tt.vat)} · <b>{t("grandTotal")} {m(tt.total)}</b> · {t("due")} {m(Math.max(0, tt.total - num(doc.paid)))}
      {kind === "sales" && <><br /><span style={{ color: "var(--green)", fontWeight: 800 }}>💰 {t("profit")}: {m(profit)}</span></>}
    </div>
    <div style={{ display: "flex", gap: 9, marginTop: 14, justifyContent: "flex-end" }}>
      <button className="btn ghost" onClick={() => setDoc(null)}>{t("cancel")}</button>
      <button className="btn" onClick={() => onSave(doc)}>{t("save")}</button>
    </div>
    {newParty && <PartyModal t={t} title={kind === "sales" ? t("newCustomer") : t("newSupplier")} form={newParty} setForm={setNewParty} onSave={(f) => {
      const id = uid(kind === "sales" ? "c" : "s");
      mutate((s) => { const key = kind === "sales" ? "customers" : "suppliers"; s[key] = s[key] || []; s[key].unshift({ id, ...f, balance: 0, status: "Active" }); },
        "Added " + (kind === "sales" ? "customer" : "supplier") + ": " + f.name);
      setDoc({ ...doc, partyId: id, party: f.name, partyDetails: partySnapshot(f) }); setNewParty(null); showToast("✅ " + f.name); }} />}
    {newItem && <div className="modalBack" onClick={() => setNewItem(null)}><div className="modal" onClick={(e) => e.stopPropagation()}>
      <h3 style={{ marginTop: 0 }}>📦 {t("newItem")}</h3>
      <div className="formGrid">
        <div className="full"><label>Item Name / আইটেমের নাম *</label><input value={newItem.name} onChange={(e) => setNewItem({ ...newItem, name: e.target.value })} /></div>
        <div><label>Selling Price</label><input type="number" value={newItem.price} onChange={(e) => setNewItem({ ...newItem, price: e.target.value })} /></div>
        <div><label>Cost Price</label><input type="number" value={newItem.cost} onChange={(e) => setNewItem({ ...newItem, cost: e.target.value })} /></div>
        <div><label>{t("stock")} Qty</label><input type="number" value={newItem.stock} onChange={(e) => setNewItem({ ...newItem, stock: e.target.value })} /></div>
        <div><label>Unit</label><input value={newItem.unit} onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })} /></div>
        <div><label>Category</label><input value={newItem.category} onChange={(e) => setNewItem({ ...newItem, category: e.target.value })} /></div>
      </div>
      <div style={{ display: "flex", gap: 9, marginTop: 16, justifyContent: "flex-end" }}>
        <button className="btn ghost" onClick={() => setNewItem(null)}>{t("cancel")}</button>
        <button className="btn" disabled={!newItem.name.trim()} onClick={() => {
          const pid = uid("p");
          mutate((s) => { s.products.unshift({ id: pid, name: newItem.name.trim(), sku: "NX-" + Date.now().toString().slice(-6), barcode: "", category: newItem.category || "Other", unit: newItem.unit || "pcs", brand: "", cost: num(newItem.cost), price: num(newItem.price), stock: num(newItem.stock), reorder: 0, warehouse: "Main Warehouse", batch: "", expiry: "", serial: "", vat: num(S.company.vatRate), notes: "", status: "Active" }); }, "Added own item: " + newItem.name);
          setDoc({ ...doc, lines: [...doc.lines, { productId: pid, name: newItem.name.trim(), qty: 1, price: kind === "purchase" ? num(newItem.cost) : num(newItem.price), cost: num(newItem.cost), vat: num(S.company.vatRate), unit: newItem.unit }] });
          setNewItem(null); showToast("✅ " + newItem.name);
        }}>{t("save")}</button>
      </div></div></div>}
  </div></div>);
}
function InvoiceView({ S, t, m, doc, close }) {
  const co = S.company;
  const pd = doc.partyDetails || (S.customers || []).find((x) => x.id === doc.partyId) || (S.suppliers || []).find((x) => x.id === doc.partyId) || {};
  const wa = "https://wa.me/?text=" + encodeURIComponent(co.legalName + " " + doc.type + " " + doc.number + " — Total " + m(doc.total) + ", Paid " + m(doc.paid) + ", Due " + m(Math.max(0, num(doc.total) - num(doc.paid))));
  useEffect(() => { document.body.classList.add("printingInvoice"); return () => document.body.classList.remove("printingInvoice"); }, []);
  const accent = co.accentColor || "#0a7a55";
  return (<div className="modalBack" onClick={close}><div style={{ width: "min(860px,100%)", maxHeight: "94vh", overflowY: "auto" }} onClick={(e) => e.stopPropagation()}>
    <div className="noPrint" style={{ display: "flex", gap: 9, justifyContent: "flex-end", marginBottom: 10, flexWrap: "wrap", alignItems: "center" }}>
      <span className="chip grey">A4 · 210 × 297 mm</span><div className="spacer" />
      <a className="btn ghost sm" style={{ textDecoration: "none" }} href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
      <button className="btn sm" onClick={() => window.print()}>🖨️ {t("printA4")} / PDF</button>
      <button className="btn ghost sm" onClick={close}>Close</button>
    </div>
    <div className="a4Wrap"><div className="a4Sheet">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, borderBottom: "3px solid " + accent, paddingBottom: 14 }}>
        <div><div style={{ fontSize: 26, fontWeight: 900, color: shade(accent, -0.6) }}>NEXORA <span style={{ color: accent }}>ERP</span></div>
          <b>{co.legalName}</b><br /><span style={{ fontSize: 12.5, color: "#52665c", lineHeight: 1.6 }}>{co.address}<br />TRN: {co.trn}<br />{co.phone} · {co.email}</span></div>
        <div style={{ textAlign: "end" }}><div style={{ fontSize: 21, fontWeight: 880 }}>{doc.type === "Sales Invoice" ? "TAX INVOICE" : doc.type.toUpperCase()}</div>
          <span style={{ fontSize: 13, lineHeight: 1.7 }}>{doc.number}<br />Date: {doc.date}<br />Due: {doc.dueDate || "—"}<br />Branch: {doc.branch || "Head Office"}</span><br />
          <span className={chipClass(doc.status)}>{doc.status}</span></div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, margin: "16px 0", flexWrap: "wrap" }}>
        <div style={{ fontSize: 13, lineHeight: 1.7 }}><b style={{ color: accent }}>{doc.type.startsWith("Purchase") ? "Supplier / Bill From:" : "Bill To / কাস্টমার:"}</b><br />
          <b style={{ fontSize: 15 }}>{doc.party}</b>{pd.group ? " · " + pd.group : ""}<br />
          {pd.phone ? <>📞 {pd.phone}<br /></> : null}{pd.email ? <>✉️ {pd.email}<br /></> : null}
          {pd.address ? <>📍 {pd.address}<br /></> : null}{pd.trn ? <>TRN: {pd.trn}<br /></> : null}
          {pd.balance ? <>{t("due")} (previous): <b>{m(pd.balance)}</b></> : null}</div>
        <div style={{ textAlign: "end", fontSize: 13, lineHeight: 1.7 }}><b style={{ color: accent }}>Payment</b><br />
          Total: <b>{m(doc.total)}</b><br />{t("paid")}: {m(doc.paid)}<br />{t("due")}: <b>{m(Math.max(0, num(doc.total) - num(doc.paid)))}</b></div>
      </div>
      <table><thead><tr><th>#</th><th>Item Name</th><th>Qty</th><th>Unit</th><th>Price</th><th>VAT %</th><th>{t("stock")}</th><th style={{ textAlign: "end" }}>Amount</th></tr></thead>
        <tbody>{(doc.lines || []).map((l, i) => { const pr = (S.products || []).find((x) => x.id === l.productId); return (
          <tr key={i}><td>{i + 1}</td><td><b>{l.name}</b></td><td>{l.qty}</td><td>{l.unit || pr?.unit || "pcs"}</td><td>{m(l.price)}</td><td>{l.vat}%</td>
            <td>{pr ? pr.stock : "—"}</td><td style={{ textAlign: "end" }}><b>{m(num(l.qty) * num(l.price))}</b></td></tr>); })}
          <tr><td colSpan={2}><b>Total Qty</b></td><td><b>{(doc.lines || []).reduce((a, l) => a + num(l.qty), 0)}</b></td><td colSpan={5}></td></tr>
        </tbody></table>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, marginTop: 16, flexWrap: "wrap" }}>
        <div style={{ fontSize: 12, color: "#52665c", maxWidth: 320, lineHeight: 1.65 }}>{doc.notes ? <><b>Notes:</b> {doc.notes}<br /></> : null}{co.terms}<br /><br />
          <div style={{ borderTop: "1px solid #9db4aa", width: 190, paddingTop: 5, marginTop: 34 }}>Authorized Signature</div></div>
        <div style={{ textAlign: "end", lineHeight: 1.95, fontSize: 13.5, minWidth: 230 }}>
          Subtotal: {m(doc.subtotal)}<br />{t("vat")}: {m(doc.vat)}<br />{t("discount")}: {m(doc.discount)}<br />
          <span style={{ fontSize: 19, fontWeight: 900, borderTop: "2px solid " + accent, display: "inline-block", paddingTop: 5 }}>{t("grandTotal")}: {m(doc.total)}</span><br />
          {t("paid")}: {m(doc.paid)} · <b>{t("due")}: {m(Math.max(0, num(doc.total) - num(doc.paid)))}</b><br />
          {num(doc.paid) >= num(doc.total) && num(doc.total) > 0 && <span style={{ color: accent, fontWeight: 900, fontSize: 21, border: "3px solid " + accent, display: "inline-block", padding: "2px 18px", borderRadius: 8, transform: "rotate(-4deg)", marginTop: 8 }}>PAID</span>}
        </div>
      </div>
      <div style={{ position: "absolute", bottom: "10mm", insetInline: "13mm", borderTop: "1px solid #dde7e1", paddingTop: 7, fontSize: 11, color: "#7b8d84", display: "flex", justifyContent: "space-between" }}>
        <span>{co.legalName} · {doc.number}</span><span>Generated by NEXORA ERP · A4</span></div>
    </div></div>
  </div></div>);
}


/* Recycle Bin: deleted records stay visible, restorable, or deletable forever */
function RecycleBin({ S, mutate, t, m, showToast }) {
  const trash = S.trash || [];
  const [q, setQ] = useState("");
  const rows = trash.filter((x) => JSON.stringify(x).toLowerCase().includes(q.toLowerCase()));
  const titleOf = (x) => x.record?.number || x.record?.name || x.record?.employee || x.record?.product || x.record?.party || x.label;
  function restore(x) {
    mutate((s) => {
      s.trash = (s.trash || []).filter((y) => y.id !== x.id);
      s[x.entKey] = s[x.entKey] || [];
      if (!s[x.entKey].some((r) => r.id === x.record.id)) s[x.entKey].unshift(x.record);
      if (x.entKey === "sales" || x.entKey === "purchases") { const sign = stockSign(x.record.type);
        if (sign) (x.record.lines || []).forEach((l) => { const pr = s.products.find((y) => y.id === l.productId); if (pr) pr.stock = num(pr.stock) + sign * num(l.qty); }); }
    }, "Restored from recycle bin: " + titleOf(x));
    showToast("✅ " + t("restore") + ": " + titleOf(x));
  }
  return (<div className="card anim">
    <div className="toolbar"><b style={{ fontSize: 17 }}>🗑️ {t("recycle")}</b><span className="chip grey">{trash.length}</span><div className="spacer" />
      <input placeholder={t("search")} value={q} onChange={(e) => setQ(e.target.value)} />
      {!!trash.length && <button className="btn danger sm" onClick={() => { if (confirm(t("emptyTrash") + "?")) mutate((s) => { s.trash = []; }, "Recycle bin emptied"); }}>{t("emptyTrash")}</button>}
    </div>
    <p style={{ color: "var(--muted)", fontSize: 13 }}>ডিলিট করা সবকিছু এখানে দেখা যাবে। {t("restore")} চাপলে আগের জায়গায় ফিরে যাবে (বিল হলে স্টকও ঠিক হবে)।</p>
    <div className="tblwrap"><table><thead><tr><th>Deleted Item</th><th>Module</th><th>Details</th><th>Deleted By</th><th>Deleted At</th><th>{t("actions")}</th></tr></thead>
      <tbody>{rows.map((x) => <tr key={x.id}>
        <td><b>{titleOf(x)}</b></td><td><span className="chip blue">{x.label}</span></td>
        <td style={{ fontSize: 12.5 }}>{x.record?.party || x.record?.phone || x.record?.category || ""}{x.record?.total !== undefined ? " · " + m(x.record.total) : ""}{x.record?.date ? " · " + x.record.date : ""}</td>
        <td>{x.deletedBy}</td><td>{String(x.deletedAt || "").replace("T", " ").slice(0, 19)}</td>
        <td style={{ whiteSpace: "nowrap" }}>
          <button className="btn sm" onClick={() => restore(x)}>↩️ {t("restore")}</button>{" "}
          <button className="btn danger sm" onClick={() => { if (confirm(t("deleteForever") + ": " + titleOf(x) + "?")) mutate((s) => { s.trash = (s.trash || []).filter((y) => y.id !== x.id); }, "Deleted forever: " + titleOf(x)); }}>{t("deleteForever")}</button>
        </td></tr>)}
        {!rows.length && <tr><td colSpan={6} style={{ color: "var(--muted)" }}>🗑️ {t("noData")}</td></tr>}
      </tbody></table></div>
  </div>);
}

/* ================= Module wrappers ================= */
function Inventory({ S, mutate, t, m, user, showToast }) {
  const [tab, setTab] = useState("products");
  const low = (S.products || []).filter((p) => num(p.stock) <= num(p.reorder));
  return (<div>
    <Tabs tabs={[["products", t("products")], ["warehouses", "Warehouses"], ["transfers", "Stock Transfer"], ["stockMoves", "Stock In / Out"], ["alerts", "⚠️ Low Stock (" + low.length + ")"]]} active={tab} setActive={setTab} />
    {tab === "alerts" ? <div className="card"><b>Low Stock Alerts</b>
      <div className="tblwrap"><table><thead><tr><th>Product</th><th>Warehouse</th><th>Stock</th><th>Reorder</th><th>Expiry</th></tr></thead>
      <tbody>{low.map((p) => <tr key={p.id}><td>{p.name}</td><td>{p.warehouse}</td><td><span className="chip red">{p.stock} {p.unit}</span></td><td>{p.reorder}</td><td>{p.expiry}</td></tr>)}
      {!low.length && <tr><td colSpan={5}>All healthy ✅</td></tr>}</tbody></table></div>
      <p style={{ color: "var(--muted)", fontSize: 13 }}>Stock value at cost: <b>{m(calc(S).stockValue)}</b> · Barcode/QR, batch, serial & expiry are on each product.</p></div>
      : <Crud S={S} mutate={mutate} t={t} user={user} showToast={showToast} entKey={tab}
          extraCols={tab === "products" ? (r) => <span className="chip" title={t("profit")}>💰 {m(num(r.price) - num(r.cost))} ({num(r.price) ? ((num(r.price) - num(r.cost)) / num(r.price) * 100).toFixed(0) : 0}%)</span> : undefined} />}
  </div>);
}
function Accounting({ S, mutate, t, m, user, showToast }) {
  const [tab, setTab] = useState("accounts");
  const c = calc(S);
  const entries = S.debitCredits || [];
  const totalDebit = entries.filter((e) => e.type === "Debit").reduce((a, e) => a + num(e.amount), 0);
  const totalCredit = entries.filter((e) => e.type === "Credit").reduce((a, e) => a + num(e.amount), 0);
  // party ledger: customer Debit = they owe (due), Credit = they paid; supplier Credit = we owe, Debit = we paid
  const partyRows = [
    ...(S.customers || []).map((cu) => { const bills = c.inv.filter((d) => d.partyId === cu.id || d.party === cu.name);
      const debit = bills.reduce((a, d) => a + num(d.total), 0) + num(cu.balance), credit = bills.reduce((a, d) => a + num(d.paid), 0);
      return { name: cu.name, kind: t("customers"), debit, credit, balance: debit - credit }; }),
    ...(S.suppliers || []).map((su) => { const bills = c.pinv.filter((d) => d.partyId === su.id || d.party === su.name);
      const credit = bills.reduce((a, d) => a + num(d.total), 0) + num(su.balance), debit = bills.reduce((a, d) => a + num(d.paid), 0);
      return { name: su.name, kind: t("suppliers"), debit, credit, balance: credit - debit }; }),
  ].filter((r) => r.debit || r.credit);
  const journalDebit = (S.journal || []).reduce((a, j) => a + num(j.amount), 0);
  return (<div>
    <div className="kpis">
      <div className="kpi anim"><div className="t">Receivable (Debit)</div><div className="v">{m(c.receivable)}</div></div>
      <div className="kpi anim anim1"><div className="t">Payable (Credit)</div><div className="v">{m(c.payable)}</div></div>
      <div className="kpi anim anim2"><div className="t">{t("cashBank")}</div><div className="v">{m(c.cashBank)}</div></div>
      <div className="kpi anim anim3"><div className="t">VAT Payable (Out − In)</div><div className="v">{m(c.vatOut - c.vatIn)}</div></div>
      <div className="kpi anim anim4"><div className="t">💰 {t("profit")}</div><div className="v">{m(c.netProfit)}</div><div className="s">gross {m(c.grossProfit)}</div></div>
    </div>
    <Tabs tabs={[["accounts","Chart of Accounts"],["journal","General Ledger / Journal"],["debitCredits","⚖️ " + t("debitCredit")],["payments","Payments"],["expenses",t("expenses")],["income","Other Income"]]} active={tab} setActive={setTab} />
    {tab === "debitCredits" && <div style={{ display: "grid", gap: 16 }}>
      <div className="kpis" style={{ marginBottom: 0 }}>
        <div className="kpi"><div className="t">Total Debit / মোট ডেবিট</div><div className="v">{m(totalDebit)}</div></div>
        <div className="kpi"><div className="t">Total Credit / মোট ক্রেডিট</div><div className="v">{m(totalCredit)}</div></div>
        <div className="kpi"><div className="t">Balance (Debit − Credit)</div><div className="v">{m(totalDebit - totalCredit)}</div></div>
        <div className="kpi"><div className="t">Journal Debit = Credit</div><div className="v">{m(journalDebit)}</div><div className="s">{(S.journal || []).length} entries · balanced ✓</div></div>
      </div>
      <Crud S={S} mutate={mutate} t={t} user={user} showToast={showToast} entKey="debitCredits" title={"⚖️ " + t("debitCredit")}
        onAdd={(st, rec) => { st.journal = st.journal || []; st.journal.unshift({ id: uid("j"), date: rec.date || today(), reference: "DC-" + Date.now().toString().slice(-6),
          debitAccount: rec.type === "Debit" ? (rec.party || rec.account) : (rec.account || "Cash"),
          creditAccount: rec.type === "Debit" ? (rec.account || "Cash") : (rec.party || rec.account),
          amount: num(rec.amount), memo: (rec.type + " · " + (rec.memo || "")) }); }} />
      <div className="card anim"><b>👥 Party Ledger — {t("debitCredit")}</b>
        <p style={{ color: "var(--muted)", fontSize: 13 }}>কাস্টমার: Debit = বাকি পাবো, Credit = টাকা পেয়েছি। সাপ্লায়ার: Credit = বাকি দেবো, Debit = টাকা দিয়েছি।</p>
        <div className="tblwrap"><table><thead><tr><th>Party</th><th>Type</th><th>Debit</th><th>Credit</th><th>Balance Due</th></tr></thead>
          <tbody>{partyRows.map((r, i) => <tr key={i}><td><b>{r.name}</b></td><td><span className="chip blue">{r.kind}</span></td>
            <td>{m(r.debit)}</td><td>{m(r.credit)}</td><td><b style={{ color: r.balance > 0 ? "var(--red)" : "var(--green)" }}>{m(r.balance)}</b></td></tr>)}
            {!partyRows.length && <tr><td colSpan={5}>{t("noData")}</td></tr>}</tbody></table></div>
      </div>
      <div className="card anim"><b>📒 Trial Balance (Accounts)</b>
        <div className="tblwrap"><table><thead><tr><th>Code</th><th>Account</th><th>Type</th><th>Debit</th><th>Credit</th></tr></thead>
          <tbody>{(S.accounts || []).map((a) => { const isDebit = ["Asset", "Expense"].includes(a.type); return (
            <tr key={a.id}><td>{a.code}</td><td>{a.name}</td><td>{a.type}</td><td>{isDebit ? m(a.balance) : "—"}</td><td>{!isDebit ? m(a.balance) : "—"}</td></tr>); })}
            <tr><td colSpan={3}><b>Total</b></td>
              <td><b>{m((S.accounts || []).filter((a) => ["Asset", "Expense"].includes(a.type)).reduce((x, a) => x + num(a.balance), 0))}</b></td>
              <td><b>{m((S.accounts || []).filter((a) => !["Asset", "Expense"].includes(a.type)).reduce((x, a) => x + num(a.balance), 0))}</b></td></tr>
          </tbody></table></div>
      </div>
    </div>}
    {tab !== "debitCredits" && <Crud S={S} mutate={mutate} t={t} user={user} showToast={showToast} entKey={tab} />}
  </div>);
}
function HR({ S, mutate, t, m, showToast, user }) {
  const [tab, setTab] = useState("employees");
  function runPayroll() {
    const month = today().slice(0, 7);
    mutate((s) => {
      (s.employees || []).filter((e) => e.status === "Active").forEach((e) => {
        if (!(s.payroll || []).some((p) => p.month === month && p.employee === e.name))
          s.payroll.unshift({ id: uid("pay"), month, employee: e.name, basic: num(e.salary), allowance: 0, deduction: 0, net: num(e.salary), status: "Draft" });
      });
    }, "Payroll generated " + month);
    setTab("payroll"); showToast("✅ Payroll generated for " + month);
  }
  return (<div>
    <div className="toolbar"><button className="btn sm" onClick={runPayroll}>▶ Run Monthly Payroll</button>
      <span style={{ color: "var(--muted)", fontSize: 13 }}>Employees: {(S.employees || []).length} · Monthly salary cost: {m((S.employees || []).reduce((a, e) => a + num(e.salary), 0))}</span></div>
    <Tabs tabs={[["employees","Employees"],["attendance","Attendance"],["leaves","Leave"],["payroll","Payroll"],["departments","Departments"]]} active={tab} setActive={setTab} />
    <Crud S={S} mutate={mutate} t={t} user={user} showToast={showToast} entKey={tab} />
  </div>);
}
function CRM({ S, mutate, t, user }) {
  const [tab, setTab] = useState("leads");
  return (<div>
    <Tabs tabs={[["leads","Leads"],["followups","Follow-ups"],["campaigns","Campaigns"],["customers",t("customers")]]} active={tab} setActive={setTab} />
    <Crud S={S} mutate={mutate} t={t} user={user} showToast={showToast} entKey={tab} />
  </div>);
}
function Manufacturing({ S, mutate, t, showToast, user }) {
  const [tab, setTab] = useState("production");
  return (<div>
    <Tabs tabs={[["production","Production Orders"],["boms","Bill of Materials"],["products","Raw Materials / Finished Goods"]]} active={tab} setActive={setTab} />
    <Crud S={S} mutate={mutate} t={t} entKey={tab} onAdd={tab === "production" ? (s, rec) => {
      if (rec.status === "Completed") { const p = s.products.find((x) => x.name === rec.product); if (p) p.stock = num(p.stock) + num(rec.qty); }
    } : undefined} />
    <p style={{ color: "var(--muted)", fontSize: 13 }}>Completing a production order adds finished goods to stock. Raw material consumption follows the BOM components text — deduct raw materials via Inventory → Stock Out, or ask for auto-consumption in the next update.</p>
  </div>);
}

/* ================= Reports ================= */
function Reports({ S, t, m }) {
  const c = calc(S);
  const [period, setPeriod] = useState("all");
  const inPeriod = (date) => { if (period === "all") return true; const days = period === "daily" ? 1 : period === "weekly" ? 7 : 30; return (Date.now() - new Date(date)) / 864e5 < days; };
  const inv = c.inv.filter((d) => inPeriod(d.date)), pinv = c.pinv.filter((d) => inPeriod(d.date));
  const exp = (S.expenses || []).filter((e) => inPeriod(e.date));
  const sales = inv.reduce((a, d) => a + num(d.total), 0), purchases = pinv.reduce((a, d) => a + num(d.total), 0);
  const cogs = inv.reduce((a, d) => a + (d.lines || []).reduce((x, l) => x + num(l.qty) * num(l.cost), 0), 0);
  const expenses = exp.reduce((a, e) => a + num(e.amount), 0);
  const assets = (S.accounts || []).filter((a) => a.type === "Asset").reduce((a, x) => a + num(x.balance), 0) + c.stockValue + c.receivable;
  const liabilities = (S.accounts || []).filter((a) => a.type === "Liability").reduce((a, x) => a + num(x.balance), 0) + c.payable + Math.max(0, c.vatOut - c.vatIn);
  const equity = (S.accounts || []).filter((a) => a.type === "Equity").reduce((a, x) => a + num(x.balance), 0);
  const cashIn = (S.payments || []).filter((p) => p.type === "Payment In").reduce((a, p) => a + num(p.amount), 0);
  const cashOut = (S.payments || []).filter((p) => p.type === "Payment Out").reduce((a, p) => a + num(p.amount), 0) + c.expenses;
  const [customEnt, setCustomEnt] = useState("products");
  const [repTab, setRepTab] = useState("overview");
  // profit by product & by invoice (period filtered)
  const prodProfit = {}; inv.forEach((d) => (d.lines || []).forEach((l) => { const k = l.name; prodProfit[k] = prodProfit[k] || { name: k, qty: 0, revenue: 0, cost: 0 };
    prodProfit[k].qty += num(l.qty); prodProfit[k].revenue += num(l.qty) * num(l.price); prodProfit[k].cost += num(l.qty) * num(l.cost); }));
  const prodRows = Object.values(prodProfit).map((r) => ({ ...r, profit: r.revenue - r.cost, margin: r.revenue ? (r.revenue - r.cost) / r.revenue * 100 : 0 })).sort((a, b) => b.profit - a.profit);
  const invProfit = inv.map((d) => ({ d, profit: (d.lines || []).reduce((a, l) => a + num(l.qty) * (num(l.price) - num(l.cost)), 0) - num(d.discount) })).sort((a, b) => b.profit - a.profit);
  const grossP = sales - cogs, netP = grossP - expenses + c.otherIncome;
  const Row = ({ l, v, b }) => <div style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid var(--line)", fontWeight: b ? 850 : 400 }}><span>{l}</span><span>{m(v)}</span></div>;
  return (<div>
    <div className="toolbar noPrint"><Tabs tabs={[["daily","Daily"],["weekly","Weekly"],["monthly","Monthly"],["all","All Time"]]} active={period} setActive={setPeriod} />
      <div className="spacer" /><button className="btn ghost sm" onClick={() => window.print()}>{t("print")}</button></div>
    <Tabs tabs={[["overview","📊 Overview"],["profit","💰 " + t("profit")]]} active={repTab} setActive={setRepTab} />
    {repTab === "profit" && <div style={{ display: "grid", gap: 16 }}>
      <div className="kpis" style={{ marginBottom: 0 }}>
        <div className="kpi anim"><div className="t">Gross Profit / মোট লাভ</div><div className="v">{m(grossP)}</div><div className="s">margin {sales ? (grossP / sales * 100).toFixed(1) : 0}%</div></div>
        <div className="kpi anim anim1"><div className="t">Net Profit / নিট লাভ</div><div className="v">{m(netP)}</div><div className="s">margin {sales ? (netP / sales * 100).toFixed(1) : 0}%</div></div>
        <div className="kpi anim anim2"><div className="t">Sales Revenue</div><div className="v">{m(sales)}</div></div>
        <div className="kpi anim anim3"><div className="t">Cost of Goods Sold</div><div className="v">{m(cogs)}</div></div>
        <div className="kpi anim anim4"><div className="t">Expenses</div><div className="v">{m(expenses)}</div></div>
      </div>
      <div className="grid2">
        <div className="card anim"><div className="toolbar"><b>📦 Profit by Item / আইটেমভিত্তিক লাভ</b><div className="spacer" />
          <button className="btn ghost sm" onClick={() => download("nexora-profit-by-item.csv", toCsv([["Item","Qty Sold","Revenue","Cost","Profit","Margin %"], ...prodRows.map((r) => [r.name, r.qty, r.revenue.toFixed(2), r.cost.toFixed(2), r.profit.toFixed(2), r.margin.toFixed(1)])]), "text/csv")}>{t("exportCsv")}</button></div>
          <div className="tblwrap"><table><thead><tr><th>Item</th><th>Qty</th><th>Revenue</th><th>Cost</th><th>{t("profit")}</th><th>Margin</th></tr></thead>
            <tbody>{prodRows.map((r) => <tr key={r.name}><td><b>{r.name}</b></td><td>{r.qty}</td><td>{m(r.revenue)}</td><td>{m(r.cost)}</td>
              <td><b style={{ color: r.profit >= 0 ? "var(--green)" : "var(--red)" }}>{m(r.profit)}</b></td><td><span className={r.margin >= 20 ? "chip" : r.margin >= 0 ? "chip amber" : "chip red"}>{r.margin.toFixed(1)}%</span></td></tr>)}
              {!prodRows.length && <tr><td colSpan={6}>{t("noData")}</td></tr>}</tbody></table></div></div>
        <div className="card anim anim1"><b>🧾 Profit by Bill / বিলভিত্তিক লাভ</b>
          <div className="tblwrap"><table><thead><tr><th>Bill</th><th>{t("customer")}</th><th>Date</th><th>Total</th><th>{t("profit")}</th></tr></thead>
            <tbody>{invProfit.slice(0, 15).map(({ d, profit }) => <tr key={d.id}><td><b>{d.number}</b></td><td>{d.party}</td><td>{d.date}</td><td>{m(d.total)}</td>
              <td><b style={{ color: profit >= 0 ? "var(--green)" : "var(--red)" }}>{m(profit)}</b></td></tr>)}
              {!invProfit.length && <tr><td colSpan={5}>{t("noData")}</td></tr>}</tbody></table></div></div>
      </div>
    </div>}
    {repTab === "overview" && <div className="grid3">
      <div className="card"><b>📈 Sales / Purchase / Tax Report</b>
        <Row l={"Sales (" + inv.length + " invoices)"} v={sales} /><Row l={"Purchases (" + pinv.length + ")"} v={purchases} />
        <Row l="VAT Collected (Output)" v={c.vatOut} /><Row l="VAT Paid (Input)" v={c.vatIn} /><Row l="Net VAT Payable" v={c.vatOut - c.vatIn} b />
        <Row l="Receivable (customer dues)" v={c.receivable} /><Row l="Payable (supplier dues)" v={c.payable} /></div>
      <div className="card"><b>🧮 Profit & Loss</b>
        <Row l="Sales Revenue" v={sales} /><Row l="Cost of Goods Sold" v={-cogs} /><Row l="Gross Profit" v={sales - cogs} b />
        <Row l="Operating Expenses" v={-expenses} /><Row l="Other Income" v={c.otherIncome} /><Row l="Net Profit" v={sales - cogs - expenses + c.otherIncome} b /></div>
      <div className="card"><b>🏦 Balance Sheet & Cash Flow</b>
        <Row l="Assets (cash, bank, stock, receivable)" v={assets} /><Row l="Liabilities (payable, VAT)" v={liabilities} />
        <Row l="Equity" v={equity} /><Row l="Retained (Assets − Liabilities − Equity)" v={assets - liabilities - equity} b />
        <Row l="Cash In" v={cashIn} /><Row l="Cash Out" v={-cashOut} /><Row l="Net Cash Flow" v={cashIn - cashOut} b /></div>
      <div className="card"><b>📦 Inventory Report</b>
        <Row l="Stock Value at Cost" v={c.stockValue} /><Row l="Products" v={(S.products || []).length} />
        {(S.products || []).slice().sort((a, b) => num(a.stock) - num(b.stock)).slice(0, 6).map((p) => <div key={p.id} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid var(--line)" }}><span>{p.name}</span><span className={num(p.stock) <= num(p.reorder) ? "chip red" : "chip"}>{p.stock} {p.unit}</span></div>)}
      </div>
      <div className="card"><b>👥 Employee Report</b>
        <Row l="Total Employees" v={(S.employees || []).length} /><Row l="Monthly Salary Cost" v={(S.employees || []).reduce((a, e) => a + num(e.salary), 0)} />
        <Row l="Payroll Paid (total)" v={c.payroll} /><Row l="Pending Leaves" v={(S.leaves || []).filter((l) => l.status === "Pending").length} /></div>
      <div className="card noPrint"><b>🛠️ Custom Report / Excel Export</b>
        <label style={{ marginTop: 12 }}>Choose data</label>
        <select value={customEnt} onChange={(e) => setCustomEnt(e.target.value)}>{Object.keys(ENT).map((k) => <option key={k} value={k}>{ENT[k].label}</option>)}<option value="sales">Sales Documents</option><option value="purchases">Purchase Documents</option></select>
        <button className="btn" style={{ marginTop: 14, width: "100%" }} onClick={() => {
          const rows = S[customEnt] || []; const cols = ENT[customEnt] ? ENT[customEnt].cols : ["number","party","date","total","paid","status"];
          download("nexora-" + customEnt + ".csv", toCsv([cols, ...rows.map((r) => cols.map((x) => r[x]))]), "text/csv");
        }}>⬇ {t("exportCsv")} (Excel)</button>
        <p style={{ fontSize: 12.5, color: "var(--muted)" }}>CSV opens in Excel / Google Sheets. Use Print / PDF for PDF reports & invoices.</p>
      </div>
    </div>}
  </div>);
}

/* ================= Settings ================= */
function Settings({ S, mutate, t, m, user, showToast, dbInfo }) {
  const [tab, setTab] = useState("company");
  const co = S.company;
  const [form, setForm] = useState({ ...co });
  const fileRef = useRef(null);
  function saveCompany() { mutate((s) => { s.company = { ...s.company, ...form }; }, "Company settings updated"); showToast("✅ " + t("saved")); }
  const MODULE_LIST = ["dashboard","pos","sales","purchase","inventory","accounting","hr","crm","manufacturing","reports","settings"];
  return (<div>
    <Tabs tabs={[["company", t("company")], ["appearance", "🎨 " + t("appearance")], ["users", t("users")], ["permissions", t("permissions")], ["branches", t("branches") + " / Companies"], ["trash", "🗑️ " + t("recycle") + ((S.trash || []).length ? " (" + S.trash.length + ")" : "")], ["backup", "Backup & Data"], ["audit", t("audit")]]} active={tab} setActive={setTab} />
    {tab === "appearance" && <div className="card anim"><b style={{ fontSize: 16 }}>🎨 {t("appearance")}</b>
      <h4>{t("themeColor")}</h4>
      <div className="colorSwatches">
        {["#0a7a55","#2470c9","#7c3aed","#db2777","#ea580c","#dc2626","#0891b2","#65a30d","#b45309","#111827","#0f766e","#9333ea"].map((c) => (
          <button key={c} className={"swatch" + ((S.company.accentColor || "#0a7a55") === c ? " on" : "")} style={{ background: c }} aria-label={c}
            onClick={() => mutate((st) => { st.company.accentColor = c; }, "Theme colour " + c)} />))}
        <label style={{ display: "flex", alignItems: "center", gap: 8, margin: 0 }}>নিজের কালার:
          <input type="color" value={S.company.accentColor || "#0a7a55"}
            onInput={(e) => applyTheme({ ...S.company, accentColor: e.target.value })}
            onBlur={(e) => mutate((st) => { st.company.accentColor = e.target.value; }, "Theme colour changed")} /></label>
        <span className="chip grey">{S.company.accentColor || "#0a7a55"}</span>
      </div>
      <h4>{t("background")}</h4>
      <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
        {[["mesh","🌈 Gradient Mesh (সুন্দর)"],["dots","✨ Dot Pattern"],["glass","💎 Dark Glass"],["plain","⬜ Plain"]].map(([k, l]) => (
          <button key={k} className={"btn sm" + ((S.company.bgStyle || "mesh") === k ? "" : " ghost")}
            onClick={() => mutate((st) => { st.company.bgStyle = k; }, "Background " + k)}>{l}</button>))}
      </div>
      <h4>{t("dark")}</h4>
      <div style={{ display: "flex", gap: 9 }}>
        {[["light","☀️ Light"],["dark","🌙 Dark"]].map(([k, l]) => (
          <button key={k} className={"btn sm" + ((S.company.theme || "light") === k ? "" : " ghost")}
            onClick={() => mutate((st) => { st.company.theme = k; }, "Theme " + k)}>{l}</button>))}
      </div>
      <div className="pipeline" style={{ marginTop: 18 }}><div className="pipeHead"><h2>Preview · {S.company.legalName}</h2><div className="spacer" />
        <div className="pipePills"><button className="on">{t("sales")}</button><button>{t("purchase")}</button><button>CRM</button></div></div>
        <p style={{ color: "#b9d4c7", fontSize: 13 }}>কালার বদলালে পুরো অ্যাপ — মেনু, বাটন, ড্যাশবোর্ড, বিল — সব জায়গায় বদলে যাবে।</p></div>
    </div>}
    {tab === "trash" && <RecycleBin S={S} mutate={mutate} t={t} m={m} showToast={showToast} />}
    {tab === "company" && <div className="card"><b style={{ fontSize: 16 }}>{t("company")} Settings</b>
      <div className="formGrid" style={{ marginTop: 14 }}>
        {[["name","App / Brand Name"],["legalName","Legal Company Name"],["trn","TRN / Tax Number"],["email","Email"],["phone","Phone"],["address","Address"],["country","Country"],["invoicePrefix","Invoice Prefix"],["terms","Invoice Terms"]].map(([n, l]) => (
          <div key={n}><label>{l}</label><input value={form[n] || ""} onChange={(e) => setForm({ ...form, [n]: e.target.value })} /></div>))}
        <div><label>{t("currency")} (multi-currency)</label><select value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}>{["AED","BDT","USD","SAR","QAR","KWD","EUR","GBP","INR","PKR"].map((x) => <option key={x}>{x}</option>)}</select></div>
        <div><label>Business Type (configurable modules)</label><select value={form.businessType} onChange={(e) => setForm({ ...form, businessType: e.target.value })}>{["Supermarket / Retail","Wholesale","Manufacturing","Pharmacy","Restaurant","Distributor","E-commerce","Service Company"].map((x) => <option key={x}>{x}</option>)}</select></div>
        <div><label>Default VAT %</label><input type="number" value={form.vatRate} onChange={(e) => setForm({ ...form, vatRate: e.target.value })} /></div>
        <div><label>{t("dark")}</label><select value={form.theme} onChange={(e) => setForm({ ...form, theme: e.target.value })}><option value="light">Light</option><option value="dark">Dark</option></select></div>
      </div>
      <button className="btn" style={{ marginTop: 16 }} onClick={saveCompany}>{t("save")}</button>
      <p style={{ fontSize: 12.5, color: "var(--muted)" }}>Database: {dbInfo ? (dbInfo.permanent ? "✅ Permanent PostgreSQL (Neon)" : "⚠️ Temporary SQLite — set DATABASE_URL on the server for permanent cloud data") : "—"} · Logged in as {user.name} ({user.role})</p>
    </div>}
    {tab === "users" && <Crud S={S} mutate={mutate} t={t} user={user} entKey="users" />}
    {tab === "permissions" && <div className="card"><b>{t("permissions")}</b>
      <p style={{ color: "var(--muted)", fontSize: 13 }}>Tick which modules each role can open. Super Admin always has full access.</p>
      <div className="tblwrap"><table><thead><tr><th>Role</th>{MODULE_LIST.map((m) => <th key={m}>{t(m)}</th>)}</tr></thead>
        <tbody>{Object.keys(S.permissions || {}).map((role) => <tr key={role}><td><b>{role}</b></td>
          {MODULE_LIST.map((m) => <td key={m}><input type="checkbox" style={{ width: "auto" }} disabled={role === "Super Admin"} checked={!!S.permissions[role][m]}
            onChange={(e) => mutate((s) => { s.permissions[role][m] = e.target.checked; }, "Permission " + role + " / " + m)} /></td>)}
        </tr>)}</tbody></table></div></div>}
    {tab === "branches" && <div style={{ display: "grid", gap: 16 }}><Crud S={S} mutate={mutate} t={t} user={user} entKey="branches" /><Crud S={S} mutate={mutate} t={t} user={user} entKey="companies" /></div>}
    {tab === "backup" && <div className="card"><b>Backup & Data</b>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
        <button className="btn" onClick={() => download("nexora-backup-" + today() + ".json", JSON.stringify(S, null, 2), "application/json")}>⬇ {t("backup")}</button>
        <button className="btn ghost" onClick={() => fileRef.current.click()}>⬆ {t("restore")}</button>
        <input ref={fileRef} type="file" accept=".json" style={{ display: "none" }} onChange={(e) => {
          const f = e.target.files[0]; if (!f) return;
          f.text().then((txt) => { try { const data = JSON.parse(txt); if (!Array.isArray(data.products)) throw 0; mutate((s) => { Object.keys(s).forEach((k) => delete s[k]); Object.assign(s, data); }, "Backup restored"); showToast("✅ Restored"); } catch { showToast("❌ Invalid backup file"); } });
        }} />
        <button className="btn danger" onClick={async () => {
          if (!confirm("Reset ALL data to demo? This cannot be undone.")) return;
          const r = await fetch("/api/data", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ __reset: true }) });
          if (r.ok) { showToast("✅ Demo data restored — reloading"); setTimeout(() => location.reload(), 800); } else showToast("❌ Only Super Admin / Business Owner can reset");
        }}>{t("reset")}</button>
      </div>
      <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>
        Offline mode: the app caches your workspace on this device and queues changes; when internet returns it syncs automatically to the cloud database.<br />
        Security: secure login cookie, role permissions, audit trail below. Change demo passwords in Users, and set ADMIN_PASSWORD + AUTH_SECRET on the server before real use. Two-factor authentication & per-record encryption need an auth provider / KMS in the production SaaS stage.
      </p></div>}
    {tab === "audit" && <div className="card"><b>{t("audit")}</b>
      <div className="tblwrap"><table><thead><tr><th>Time</th><th>User</th><th>Action</th></tr></thead>
        <tbody>{(S.audit || []).slice(0, 60).map((a) => <tr key={a.id}><td>{String(a.date).replace("T", " ").slice(0, 19)}</td><td>{a.user}</td><td>{a.action}</td></tr>)}</tbody></table></div></div>}
  </div>);
}
