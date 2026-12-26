"use client";
import { useEffect, useMemo, useRef, useState } from "react";

/* ================= i18n: English / বাংলা / العربية ================= */
const I18N = {
  en: { dashboard:"Dashboard", pos:"POS Counter", sales:"Sales", purchase:"Purchase", inventory:"Inventory", accounting:"Accounting", hr:"HR & Payroll", crm:"CRM", manufacturing:"Manufacturing", reports:"Reports", settings:"Settings", ai:"AI Assistant", logout:"Logout", search:"Search…", add:"Add New", save:"Save", cancel:"Cancel", edit:"Edit", del:"Delete", actions:"Actions", totalSales:"Total Sales", totalPurchases:"Total Purchases", revenue:"Revenue", expenses:"Expenses", netProfit:"Net Profit", customers:"Customers", suppliers:"Suppliers", stockValue:"Stock Value", pendingPay:"Pending Payments", cashBank:"Cash & Bank", lowStock:"Low Stock Alerts", recentSales:"Recent Sales", salesVsPurchase:"Sales vs Purchases (7 days)", online:"Online — synced", offline:"Offline — will sync", saving:"Saving…", saved:"Saved", login:"Log In", email:"Email", password:"Password", welcome:"Welcome to NEXORA ERP", loginSub:"Enterprise ERP for retail, supermarket, wholesale, manufacturing & more.", demo:"Demo login", products:"Products", print:"Print / PDF", exportCsv:"Export CSV", backup:"Backup JSON", restore:"Restore", reset:"Reset Demo Data", language:"Language", dark:"Dark Mode", currency:"Currency", company:"Company", branches:"Branches", users:"Users & Roles", permissions:"Role Permissions", audit:"Audit Log", notifications:"Notifications", grandTotal:"Grand Total", paid:"Paid", due:"Due", discount:"Discount", vat:"VAT", checkout:"Complete Sale", cart:"Cart", clear:"Clear", customer:"Customer", walkin:"Walk-in Customer", paymentMethod:"Payment Method", received:"Received", change:"Change", forecast:"AI Forecast & Insights", noData:"No records yet. Click Add New.", confirmDel:"Delete this record?", overview:"Business Overview", quick:"Quick Actions", topProducts:"Top Products", expiry:"Expiring Soon" },
  bn: { dashboard:"ড্যাশবোর্ড", pos:"POS কাউন্টার", sales:"বিক্রি", purchase:"কেনা", inventory:"ইনভেন্টরি", accounting:"হিসাব", hr:"HR ও বেতন", crm:"CRM", manufacturing:"ম্যানুফ্যাকচারিং", reports:"রিপোর্ট", settings:"সেটিংস", ai:"AI সহায়ক", logout:"লগআউট", search:"খুঁজুন…", add:"নতুন যোগ", save:"সেভ", cancel:"বাতিল", edit:"বদলান", del:"মুছুন", actions:"কাজ", totalSales:"মোট বিক্রি", totalPurchases:"মোট কেনা", revenue:"আয়", expenses:"খরচ", netProfit:"নিট লাভ", customers:"কাস্টমার", suppliers:"সাপ্লায়ার", stockValue:"স্টকের মূল্য", pendingPay:"বাকি পেমেন্ট", cashBank:"ক্যাশ ও ব্যাংক", lowStock:"কম স্টক সতর্কতা", recentSales:"সাম্প্রতিক বিক্রি", salesVsPurchase:"বিক্রি বনাম কেনা (৭ দিন)", online:"অনলাইন — সিঙ্ক হয়েছে", offline:"অফলাইন — পরে সিঙ্ক হবে", saving:"সেভ হচ্ছে…", saved:"সেভ হয়েছে", login:"লগইন", email:"ইমেইল", password:"পাসওয়ার্ড", welcome:"NEXORA ERP-তে স্বাগতম", loginSub:"খুচরা, সুপারমার্কেট, পাইকারি, ম্যানুফ্যাকচারিংসহ সব ব্যবসার ERP।", demo:"ডেমো লগইন", products:"পণ্য", print:"প্রিন্ট / PDF", exportCsv:"CSV এক্সপোর্ট", backup:"ব্যাকআপ JSON", restore:"ফিরিয়ে আনুন", reset:"ডেমো ডাটা রিসেট", language:"ভাষা", dark:"ডার্ক মোড", currency:"মুদ্রা", company:"কোম্পানি", branches:"শাখা", users:"ব্যবহারকারী ও ভূমিকা", permissions:"ভূমিকার পারমিশন", audit:"অডিট লগ", notifications:"নোটিফিকেশন", grandTotal:"সর্বমোট", paid:"পরিশোধিত", due:"বাকি", discount:"ছাড়", vat:"ভ্যাট", checkout:"বিক্রি সম্পন্ন", cart:"কার্ট", clear:"খালি করুন", customer:"কাস্টমার", walkin:"সাধারণ ক্রেতা", paymentMethod:"পেমেন্টের ধরন", received:"পেয়েছি", change:"ফেরত", forecast:"AI পূর্বাভাস ও পরামর্শ", noData:"কোনো রেকর্ড নেই। নতুন যোগ চাপুন।", confirmDel:"এই রেকর্ড মুছবেন?", overview:"ব্যবসার সারসংক্ষেপ", quick:"দ্রুত কাজ", topProducts:"সেরা পণ্য", expiry:"মেয়াদ শেষের পথে" },
  ar: { dashboard:"لوحة التحكم", pos:"نقطة البيع", sales:"المبيعات", purchase:"المشتريات", inventory:"المخزون", accounting:"المحاسبة", hr:"الموارد البشرية", crm:"إدارة العملاء", manufacturing:"التصنيع", reports:"التقارير", settings:"الإعدادات", ai:"مساعد ذكي", logout:"تسجيل الخروج", search:"بحث…", add:"إضافة جديد", save:"حفظ", cancel:"إلغاء", edit:"تعديل", del:"حذف", actions:"إجراءات", totalSales:"إجمالي المبيعات", totalPurchases:"إجمالي المشتريات", revenue:"الإيرادات", expenses:"المصروفات", netProfit:"صافي الربح", customers:"العملاء", suppliers:"الموردون", stockValue:"قيمة المخزون", pendingPay:"مدفوعات معلقة", cashBank:"النقد والبنك", lowStock:"تنبيه انخفاض المخزون", recentSales:"أحدث المبيعات", salesVsPurchase:"المبيعات مقابل المشتريات (٧ أيام)", online:"متصل — تمت المزامنة", offline:"غير متصل — ستتم المزامنة", saving:"جارٍ الحفظ…", saved:"تم الحفظ", login:"تسجيل الدخول", email:"البريد الإلكتروني", password:"كلمة المرور", welcome:"مرحبًا بك في NEXORA ERP", loginSub:"نظام ERP للتجزئة والسوبرماركت والجملة والتصنيع.", demo:"دخول تجريبي", products:"المنتجات", print:"طباعة / PDF", exportCsv:"تصدير CSV", backup:"نسخة احتياطية", restore:"استعادة", reset:"إعادة البيانات التجريبية", language:"اللغة", dark:"الوضع الداكن", currency:"العملة", company:"الشركة", branches:"الفروع", users:"المستخدمون والأدوار", permissions:"صلاحيات الأدوار", audit:"سجل التدقيق", notifications:"الإشعارات", grandTotal:"المجموع", paid:"المدفوع", due:"المتبقي", discount:"الخصم", vat:"ضريبة القيمة المضافة", checkout:"إتمام البيع", cart:"السلة", clear:"مسح", customer:"العميل", walkin:"عميل عابر", paymentMethod:"طريقة الدفع", received:"المستلم", change:"الباقي", forecast:"توقعات ذكية", noData:"لا توجد سجلات.", confirmDel:"حذف هذا السجل؟", overview:"نظرة عامة", quick:"إجراءات سريعة", topProducts:"أفضل المنتجات", expiry:"قرب الانتهاء" },
};
const NAV = [
  ["MAIN", [["dashboard","▦"],["pos","🧾"],["ai","🤖"]]],
  ["BUSINESS", [["sales","📈"],["purchase","🛒"],["inventory","📦"],["manufacturing","🏭"]]],
  ["MANAGE", [["accounting","🧮"],["hr","👥"],["crm","🎯"],["reports","📊"],["settings","⚙️"]]],
];
const uid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const today = () => new Date().toISOString().slice(0, 10);
const num = (v) => Number(v) || 0;
const money = (v, cur) => (cur || "") + " " + num(v).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function download(name, text, type) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type || "text/plain" })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
function toCsv(rows) { return rows.map((r) => r.map((c) => '"' + String(c ?? "").replace(/"/g, '""') + '"').join(",")).join("\n"); }
function chipClass(s) { s = String(s || ""); if (/paid|active|completed|approved|confirmed|refunded/i.test(s)) return "chip"; if (/unpaid|overdue|rejected|inactive/i.test(s)) return "chip red"; if (/partial|pending|sent|ordered|progress|planned/i.test(s)) return "chip amber"; return "chip blue"; }

/* ============ Generic entity schemas (real CRUD for every module) ============ */
const F = (n, l, t, o) => [n, l, t || "text", o];
const ENT = {
  products: { label: "Products", cols: ["name","sku","barcode","category","warehouse","stock","cost","price","expiry","status"], fields: [F("name","Product Name"),F("sku","SKU"),F("barcode","Barcode / QR"),F("category","Category","select",["Grocery","Electronics","Furniture","Stationery","Pharmacy","Vegetables","Raw Material","Finished Goods","Other"]),F("unit","Unit","select",["pcs","kg","g","L","box","pack","m"]),F("cost","Cost Price","number"),F("price","Selling Price","number"),F("stock","Stock Qty","number"),F("reorder","Reorder Level","number"),F("warehouse","Warehouse"),F("batch","Batch No"),F("expiry","Expiry Date","date"),F("serial","Serial No"),F("vat","VAT %","number"),F("status","Status","select",["Active","Inactive"])] },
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
  }, [lang, S?.company?.theme]);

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
  const views = { dashboard: <Dashboard {...ctx} />, pos: <POS {...ctx} />, ai: <AIView {...ctx} />, sales: <DocsView {...ctx} kind="sales" />, purchase: <DocsView {...ctx} kind="purchase" />, inventory: <Inventory {...ctx} />, accounting: <Accounting {...ctx} />, hr: <HR {...ctx} />, crm: <CRM {...ctx} />, manufacturing: <Manufacturing {...ctx} />, reports: <Reports {...ctx} />, settings: <Settings {...ctx} /> };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo"><div className="logoMark">N</div><div><b>NEXORA</b><span>ENTERPRISE ERP</span></div></div>
        {NAV.map(([group, items]) => (
          <div key={group}><div className="navGroup">{group}</div>
            {items.filter(([k]) => k === "ai" ? can("dashboard") : can(k)).map(([k, ic]) => (
              <button key={k} className={"navItem" + (view === k ? " on" : "")} onClick={() => setView(k)}><span className="ic">{ic}</span>{t(k)}</button>
            ))}
          </div>
        ))}
        <div style={{ marginTop: 22, padding: "12px 10px", borderTop: "1px solid rgba(255,255,255,.12)", fontSize: 12.5 }}>
          <b style={{ color: "#fff" }}>{user.name}</b><br /><span style={{ color: "#9fd8c2" }}>{user.role}</span><br />
          <span style={{ color: online ? "#2ee6a8" : "#ffb3b3" }}>● {online ? t("online") : t("offline")}{sync === "saving" ? " · " + t("saving") : ""}</span>
        </div>
      </aside>
      <main className="main">
        <div className="topbar noPrint">
          <div><h1>{t(view)}</h1><div className="sub">{S.company.legalName} · {S.company.country} · {cur}</div></div>
          <div className="spacer" />
          <select value={lang} onChange={(e) => setLang(e.target.value)} style={{ width: "auto" }} aria-label="Language">
            <option value="en">English</option><option value="bn">বাংলা</option><option value="ar">العربية</option>
          </select>
          <button className="btn ghost sm" onClick={() => mutate((s) => { s.company.theme = s.company.theme === "dark" ? "light" : "dark"; })}>🌙 {t("dark")}</button>
          <button className="btn ghost sm" onClick={async () => { await fetch("/api/login", { method: "DELETE" }); setUser(null); setS(null); }}>{t("logout")}</button>
        </div>
        {can(view === "ai" ? "dashboard" : view) ? views[view] : <div className="card">⛔ No permission for this module. Ask Super Admin to enable it in Settings → Role Permissions.</div>}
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
function Crud({ S, mutate, t, entKey, title, onAdd, extraCols }) {
  const cfg = ENT[entKey];
  const rows = S[entKey] || [];
  const [q, setQ] = useState("");
  const [edit, setEdit] = useState(null); // record or {} for new
  const filtered = rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q.toLowerCase()));
  function save(rec) {
    mutate((s) => {
      const arr = s[entKey] || (s[entKey] = []);
      cfg.fields.forEach(([n, , ty]) => { if (ty === "number") rec[n] = num(rec[n]); });
      if (rec.id) { const i = arr.findIndex((x) => x.id === rec.id); if (i >= 0) arr[i] = rec; }
      else { rec.id = uid(entKey.slice(0, 2)); arr.unshift(rec); if (onAdd) onAdd(s, rec); }
    }, (rec.id ? "Updated " : "Added ") + cfg.label + ": " + (rec.name || rec.number || rec.employee || rec.product || ""));
    setEdit(null);
  }
  return (
    <div className="card">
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
              <button className="btn danger sm" onClick={() => { if (confirm(t("confirmDel"))) mutate((s) => { s[entKey] = s[entKey].filter((x) => x.id !== r.id); }, "Deleted " + cfg.label); }}>{t("del")}</button></td></tr>
        ))}{!filtered.length && <tr><td colSpan={cfg.cols.length + 2} style={{ color: "var(--muted)" }}>{t("noData")}</td></tr>}</tbody></table></div>
      {edit && (
        <div className="modalBack" onClick={() => setEdit(null)}><div className="modal" onClick={(e) => e.stopPropagation()}>
          <h3 style={{ marginTop: 0 }}>{edit.id ? t("edit") : t("add")} — {cfg.label}</h3>
          <div className="formGrid">{cfg.fields.map(([n, l, ty, opts]) => (
            <div key={n} className={ty === "textarea" ? "full" : ""}><label>{l}</label>
              {ty === "select" ? <select value={edit[n] ?? ""} onChange={(e) => setEdit({ ...edit, [n]: e.target.value })}><option value="">—</option>{opts.map((o) => <option key={o}>{o}</option>)}</select>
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
    <div className="kpis">{kpis.map(([a, b, s]) => <div className="kpi" key={a}><div className="t">{a}</div><div className="v">{b}</div><div className="s">{s}</div></div>)}</div>
    <div className="card" style={{ marginBottom: 16 }}><b>{t("quick")}</b>
      <div style={{ display: "flex", gap: 9, flexWrap: "wrap", marginTop: 11 }}>
        {[["pos","🧾 POS"],["sales","📈 " + t("sales")],["purchase","🛒 " + t("purchase")],["inventory","📦 " + t("inventory")],["reports","📊 " + t("reports")],["ai","🤖 " + t("ai")]].map(([k, l]) => <button key={k} className="btn ghost sm" onClick={() => setView(k)}>{l}</button>)}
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
    mutate((s) => {
      const no = (s.company.invoicePrefix || "INV-") + (s.counters.invoice++);
      const doc = { id: uid("doc"), type: "Sales Invoice", number: no, partyId: customerId, party: cust ? cust.name : "Walk-in Customer", date: today(), dueDate: today(), lines: cart, subtotal: +sub.toFixed(2), vat: +vat.toFixed(2), discount: num(discount), total: +total.toFixed(2), paid: +total.toFixed(2), status: "Paid", branch: "Head Office", currency: cur, notes: "POS · " + method };
      s.sales.unshift(doc);
      cart.forEach((l) => { const p = s.products.find((x) => x.id === l.productId); if (p) p.stock = num(p.stock) - l.qty; });
      s.payments.unshift({ id: uid("pay"), type: "Payment In", party: doc.party, date: today(), amount: doc.total, method, reference: no, account: method === "Cash" ? "Cash" : "Main Bank" });
      const acc = s.accounts.find((a) => a.name === (method === "Cash" ? "Cash" : "Main Bank")); if (acc) acc.balance = num(acc.balance) + doc.total;
      s.journal.unshift({ id: uid("j"), date: today(), reference: no, debitAccount: method === "Cash" ? "Cash" : "Main Bank", creditAccount: "Sales Revenue", amount: doc.total, memo: "POS sale" });
    }, "POS sale " + m(total));
    setCart([]); setDiscount(0); setReceived(""); showToast("✅ " + t("checkout") + " · " + m(total));
  }
  return (<div className="posGrid">
    <div className="card">
      <div className="toolbar"><input placeholder="🔍 Search / scan barcode + Enter" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={scan} style={{ flex: 1 }} /></div>
      <Tabs tabs={cats.map((c) => [c, c])} active={cat} setActive={setCat} />
      <div className="prodGrid">{products.map((p) => (
        <button key={p.id} className="prod" onClick={() => add(p)}><b>{p.name}</b><span className="p">{m(p.price)}</span><br />
          <span style={{ fontSize: 11.5, color: num(p.stock) <= num(p.reorder) ? "var(--red)" : "var(--muted)" }}>Stock: {p.stock} {p.unit} · {p.sku}</span></button>
      ))}</div>
    </div>
    <div className="card"><b style={{ fontSize: 17 }}>🧾 {t("cart")} ({cart.reduce((a, l) => a + l.qty, 0)})</b>
      <div style={{ margin: "13px 0" }}><label>{t("customer")}</label>
        <select value={customerId} onChange={(e) => setCustomerId(e.target.value)}><option value="">{t("walkin")}</option>{(S.customers || []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
      {cart.map((l) => (
        <div key={l.productId} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
          <div style={{ flex: 1 }}><b style={{ fontSize: 13.5 }}>{l.name}</b><br /><span style={{ fontSize: 12, color: "var(--muted)" }}>{m(l.price)}</span></div>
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
      </div>
      <label style={{ marginTop: 10 }}>{t("paymentMethod")}</label>
      <select value={method} onChange={(e) => setMethod(e.target.value)}>{["Cash","Card","Bank Transfer","Online","Cheque"].map((x) => <option key={x}>{x}</option>)}</select>
      <label style={{ marginTop: 10 }}>{t("received")}</label>
      <input type="number" value={received} onChange={(e) => setReceived(e.target.value)} placeholder={total.toFixed(2)} />
      {received !== "" && <p style={{ fontWeight: 800, color: "var(--green)" }}>{t("change")}: {m(Math.max(0, num(received) - total))}</p>}
      <button className="btn" style={{ width: "100%", padding: 15, fontSize: 16, marginTop: 14 }} disabled={!cart.length} onClick={checkout}>✅ {t("checkout")} · {m(total)}</button>
      {!!cart.length && <button className="btn ghost" style={{ width: "100%", marginTop: 8 }} onClick={() => setCart([])}>{t("clear")}</button>}
    </div>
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
const DOC_TYPES = { sales: ["Sales Invoice", "Sales Order", "Quotation", "Sales Return"], purchase: ["Purchase Invoice", "Purchase Order", "Purchase Return"] };
function DocsView({ S, mutate, t, m, cur, kind, showToast }) {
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
    mutate((s) => {
      const copy = JSON.parse(JSON.stringify(d)); copy.id = uid("doc"); copy.type = toType;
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
    {tab === partyEnt ? <Crud S={S} mutate={mutate} t={t} entKey={partyEnt} extraCols={(r) => r.phone ? <a className="btn ghost sm" style={{ textDecoration: "none" }} target="_blank" rel="noreferrer" href={"https://wa.me/" + String(r.phone).replace(/[^0-9]/g, "")}>WhatsApp</a> : null} /> : (
    <div className="card">
      <div className="toolbar"><b style={{ fontSize: 16 }}>{tab}</b><span className="chip grey">{docs.length}</span><div className="spacer" />
        <input placeholder={t("search")} value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="btn ghost sm" onClick={() => download(kind + ".csv", toCsv([["Number","Party","Date","Subtotal","VAT","Discount","Total","Paid","Due","Status"], ...docs.map((d) => [d.number, d.party, d.date, d.subtotal, d.vat, d.discount, d.total, d.paid, num(d.total) - num(d.paid), d.status])]), "text/csv")}>{t("exportCsv")}</button>
        <button className="btn sm" onClick={newDoc}>+ {t("add")}</button></div>
      <div className="tblwrap"><table><thead><tr><th>Number</th><th>Party</th><th>Date</th><th>Total</th><th>{t("paid")}</th><th>{t("due")}</th><th>Status</th><th>{t("actions")}</th></tr></thead>
        <tbody>{docs.map((d) => <tr key={d.id}><td><b>{d.number}</b></td><td>{d.party}</td><td>{d.date}</td><td>{m(d.total)}</td><td>{m(d.paid)}</td><td>{m(Math.max(0, num(d.total) - num(d.paid)))}</td>
          <td><span className={chipClass(d.status)}>{d.status}</span></td>
          <td style={{ whiteSpace: "nowrap" }}>
            <button className="btn ghost sm" onClick={() => setViewDoc(d)}>View</button>{" "}
            {(d.type === "Sales Order" || d.type === "Quotation") && <><button className="btn sm" onClick={() => convert(d, "Sales Invoice")}>→ Invoice</button>{" "}</>}
            {d.type === "Purchase Order" && <><button className="btn sm" onClick={() => convert(d, "Purchase Invoice")}>→ Invoice</button>{" "}</>}
            <button className="btn ghost sm" onClick={() => setEdit(JSON.parse(JSON.stringify(d)))}>{t("edit")}</button>{" "}
            <button className="btn danger sm" onClick={() => { if (confirm(t("confirmDel"))) mutate((s) => { s[kind] = s[kind].filter((x) => x.id !== d.id); }, "Deleted " + d.number); }}>{t("del")}</button>
          </td></tr>)}
          {!docs.length && <tr><td colSpan={8} style={{ color: "var(--muted)" }}>{t("noData")}</td></tr>}</tbody></table></div>
    </div>)}
    {edit && <DocModal S={S} t={t} m={m} doc={edit} setDoc={setEdit} parties={parties} totals={totals} onSave={save} kind={kind} />}
    {viewDoc && <InvoiceView S={S} t={t} m={m} doc={viewDoc} close={() => setViewDoc(null)} />}
  </div>);
}
function DocModal({ S, t, m, doc, setDoc, parties, totals, onSave, kind }) {
  const tt = totals(doc);
  const setLine = (i, patch) => setDoc({ ...doc, lines: doc.lines.map((l, j) => j === i ? { ...l, ...patch } : l) });
  return (<div className="modalBack" onClick={() => setDoc(null)}><div className="modal" style={{ width: "min(820px,100%)" }} onClick={(e) => e.stopPropagation()}>
    <h3 style={{ marginTop: 0 }}>{doc.id ? t("edit") : t("add")} — {doc.type}</h3>
    <div className="formGrid">
      <div><label>{kind === "sales" ? t("customer") : "Supplier"}</label>
        <select value={doc.partyId} onChange={(e) => { const p = parties.find((x) => x.id === e.target.value); setDoc({ ...doc, partyId: e.target.value, party: p ? p.name : "" }); }}>
          <option value="">—</option>{parties.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
      <div><label>Branch</label><select value={doc.branch} onChange={(e) => setDoc({ ...doc, branch: e.target.value })}>{(S.branches || []).map((b) => <option key={b.id}>{b.name}</option>)}</select></div>
      <div><label>Date</label><input type="date" value={doc.date} onChange={(e) => setDoc({ ...doc, date: e.target.value })} /></div>
      <div><label>Due Date</label><input type="date" value={doc.dueDate} onChange={(e) => setDoc({ ...doc, dueDate: e.target.value })} /></div>
      <div><label>Status</label><select value={doc.status} onChange={(e) => setDoc({ ...doc, status: e.target.value })}>{["Paid","Partial","Unpaid","Confirmed","Sent","Ordered","Refunded","Draft","Cancelled"].map((x) => <option key={x}>{x}</option>)}</select></div>
      <div><label>{t("paid")} Amount</label><input type="number" value={doc.paid} onChange={(e) => setDoc({ ...doc, paid: e.target.value })} /></div>
    </div>
    <h4>Items</h4>
    {doc.lines.map((l, i) => (
      <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr .7fr .9fr .7fr auto", gap: 8, marginBottom: 8 }}>
        <select value={l.productId} onChange={(e) => { const p = (S.products || []).find((x) => x.id === e.target.value); if (p) setLine(i, { productId: p.id, name: p.name, price: kind === "purchase" ? num(p.cost) : num(p.price), cost: num(p.cost), vat: num(p.vat) }); }}>
          {(S.products || []).map((p) => <option key={p.id} value={p.id}>{p.name} (stock {p.stock})</option>)}</select>
        <input type="number" value={l.qty} onChange={(e) => setLine(i, { qty: e.target.value })} aria-label="Qty" />
        <input type="number" value={l.price} onChange={(e) => setLine(i, { price: e.target.value })} aria-label="Price" />
        <input type="number" value={l.vat} onChange={(e) => setLine(i, { vat: e.target.value })} aria-label="VAT %" />
        <button className="btn danger sm" onClick={() => setDoc({ ...doc, lines: doc.lines.filter((_, j) => j !== i) })}>✕</button>
      </div>))}
    <button className="btn ghost sm" onClick={() => { const p = S.products?.[0]; setDoc({ ...doc, lines: [...doc.lines, { productId: p?.id || "", name: p?.name || "", qty: 1, price: num(p?.price), cost: num(p?.cost), vat: num(p?.vat) }] }); }}>+ Add Item</button>
    <div className="formGrid" style={{ marginTop: 14 }}>
      <div><label>{t("discount")}</label><input type="number" value={doc.discount} onChange={(e) => setDoc({ ...doc, discount: e.target.value })} /></div>
      <div><label>Notes</label><input value={doc.notes || ""} onChange={(e) => setDoc({ ...doc, notes: e.target.value })} /></div>
    </div>
    <div style={{ textAlign: "end", fontSize: 15, lineHeight: 1.8, marginTop: 10 }}>
      Subtotal {m(tt.subtotal)} · {t("vat")} {m(tt.vat)} · <b>{t("grandTotal")} {m(tt.total)}</b> · {t("due")} {m(Math.max(0, tt.total - num(doc.paid)))}
    </div>
    <div style={{ display: "flex", gap: 9, marginTop: 14, justifyContent: "flex-end" }}>
      <button className="btn ghost" onClick={() => setDoc(null)}>{t("cancel")}</button>
      <button className="btn" onClick={() => onSave(doc)}>{t("save")}</button>
    </div>
  </div></div>);
}
function InvoiceView({ S, t, m, doc, close }) {
  const co = S.company;
  const wa = "https://wa.me/?text=" + encodeURIComponent(co.legalName + " " + doc.type + " " + doc.number + " — Total " + m(doc.total) + ", Paid " + m(doc.paid) + ", Due " + m(Math.max(0, num(doc.total) - num(doc.paid))));
  return (<div className="modalBack" onClick={close}><div className="modal" style={{ width: "min(760px,100%)", background: "#fff", color: "#12211b" }} onClick={(e) => e.stopPropagation()}>
    <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "3px solid #0a7a55", paddingBottom: 12 }}>
      <div><div style={{ fontSize: 24, fontWeight: 900, color: "#06231a" }}>NEXORA <span style={{ color: "#0a7a55" }}>ERP</span></div>
        <b>{co.legalName}</b><br /><span style={{ fontSize: 12.5, color: "#63756c" }}>{co.address}<br />TRN: {co.trn} · {co.phone} · {co.email}</span></div>
      <div style={{ textAlign: "end" }}><div style={{ fontSize: 20, fontWeight: 850 }}>{doc.type === "Sales Invoice" ? "TAX INVOICE" : doc.type.toUpperCase()}</div>
        <span style={{ fontSize: 13 }}>{doc.number}<br />Date: {doc.date}<br />Due: {doc.dueDate}</span><br /><span className={chipClass(doc.status)}>{doc.status}</span></div>
    </div>
    <p><b>Bill To:</b> {doc.party}</p>
    <table><thead><tr><th>#</th><th>Item</th><th>Qty</th><th>Price</th><th>VAT %</th><th>Amount</th></tr></thead>
      <tbody>{(doc.lines || []).map((l, i) => <tr key={i}><td>{i + 1}</td><td>{l.name}</td><td>{l.qty}</td><td>{m(l.price)}</td><td>{l.vat}%</td><td>{m(num(l.qty) * num(l.price))}</td></tr>)}</tbody></table>
    <div style={{ textAlign: "end", lineHeight: 1.9, marginTop: 12 }}>
      Subtotal: {m(doc.subtotal)}<br />{t("vat")}: {m(doc.vat)}<br />{t("discount")}: {m(doc.discount)}<br />
      <b style={{ fontSize: 18 }}>{t("grandTotal")}: {m(doc.total)}</b><br />{t("paid")}: {m(doc.paid)} · <b>{t("due")}: {m(Math.max(0, num(doc.total) - num(doc.paid)))}</b>
      {num(doc.paid) >= num(doc.total) && <div style={{ color: "#0a7a55", fontWeight: 900, fontSize: 20, border: "3px solid #0a7a55", display: "inline-block", padding: "2px 16px", borderRadius: 8, transform: "rotate(-4deg)", marginTop: 6 }}>PAID</div>}
    </div>
    <p style={{ fontSize: 12, color: "#63756c" }}>{co.terms}</p>
    <div className="noPrint" style={{ display: "flex", gap: 9, justifyContent: "flex-end", marginTop: 14, flexWrap: "wrap" }}>
      <a className="btn ghost" style={{ textDecoration: "none" }} href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
      <button className="btn ghost" onClick={() => window.print()}>{t("print")}</button>
      <button className="btn" onClick={close}>Close</button>
    </div>
  </div></div>);
}

/* ================= Module wrappers ================= */
function Inventory({ S, mutate, t, m }) {
  const [tab, setTab] = useState("products");
  const low = (S.products || []).filter((p) => num(p.stock) <= num(p.reorder));
  return (<div>
    <Tabs tabs={[["products", t("products")], ["warehouses", "Warehouses"], ["transfers", "Stock Transfer"], ["stockMoves", "Stock In / Out"], ["alerts", "⚠️ Low Stock (" + low.length + ")"]]} active={tab} setActive={setTab} />
    {tab === "alerts" ? <div className="card"><b>Low Stock Alerts</b>
      <div className="tblwrap"><table><thead><tr><th>Product</th><th>Warehouse</th><th>Stock</th><th>Reorder</th><th>Expiry</th></tr></thead>
      <tbody>{low.map((p) => <tr key={p.id}><td>{p.name}</td><td>{p.warehouse}</td><td><span className="chip red">{p.stock} {p.unit}</span></td><td>{p.reorder}</td><td>{p.expiry}</td></tr>)}
      {!low.length && <tr><td colSpan={5}>All healthy ✅</td></tr>}</tbody></table></div>
      <p style={{ color: "var(--muted)", fontSize: 13 }}>Stock value at cost: <b>{m(calc(S).stockValue)}</b> · Barcode/QR, batch, serial & expiry are on each product.</p></div>
      : <Crud S={S} mutate={mutate} t={t} entKey={tab} />}
  </div>);
}
function Accounting({ S, mutate, t, m }) {
  const [tab, setTab] = useState("accounts");
  const c = calc(S);
  return (<div>
    <div className="kpis">
      <div className="kpi"><div className="t">Receivable</div><div className="v">{m(c.receivable)}</div></div>
      <div className="kpi"><div className="t">Payable</div><div className="v">{m(c.payable)}</div></div>
      <div className="kpi"><div className="t">Cash & Bank</div><div className="v">{m(c.cashBank)}</div></div>
      <div className="kpi"><div className="t">VAT Payable (Out − In)</div><div className="v">{m(c.vatOut - c.vatIn)}</div></div>
    </div>
    <Tabs tabs={[["accounts","Chart of Accounts"],["journal","General Ledger / Journal"],["payments","Payments"],["expenses",t("expenses")],["income","Other Income"]]} active={tab} setActive={setTab} />
    <Crud S={S} mutate={mutate} t={t} entKey={tab} />
  </div>);
}
function HR({ S, mutate, t, m, showToast }) {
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
    <Crud S={S} mutate={mutate} t={t} entKey={tab} />
  </div>);
}
function CRM({ S, mutate, t }) {
  const [tab, setTab] = useState("leads");
  return (<div>
    <Tabs tabs={[["leads","Leads"],["followups","Follow-ups"],["campaigns","Campaigns"],["customers",t("customers")]]} active={tab} setActive={setTab} />
    <Crud S={S} mutate={mutate} t={t} entKey={tab} />
  </div>);
}
function Manufacturing({ S, mutate, t, showToast }) {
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
  const Row = ({ l, v, b }) => <div style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid var(--line)", fontWeight: b ? 850 : 400 }}><span>{l}</span><span>{m(v)}</span></div>;
  return (<div>
    <div className="toolbar noPrint"><Tabs tabs={[["daily","Daily"],["weekly","Weekly"],["monthly","Monthly"],["all","All Time"]]} active={period} setActive={setPeriod} />
      <div className="spacer" /><button className="btn ghost sm" onClick={() => window.print()}>{t("print")}</button></div>
    <div className="grid3">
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
    </div>
  </div>);
}

/* ================= Settings ================= */
function Settings({ S, mutate, t, user, showToast, dbInfo }) {
  const [tab, setTab] = useState("company");
  const co = S.company;
  const [form, setForm] = useState({ ...co });
  const fileRef = useRef(null);
  function saveCompany() { mutate((s) => { s.company = { ...s.company, ...form }; }, "Company settings updated"); showToast("✅ " + t("saved")); }
  const MODULE_LIST = ["dashboard","pos","sales","purchase","inventory","accounting","hr","crm","manufacturing","reports","settings"];
  return (<div>
    <Tabs tabs={[["company", t("company")], ["users", t("users")], ["permissions", t("permissions")], ["branches", t("branches") + " / Companies"], ["backup", "Backup & Data"], ["audit", t("audit")]]} active={tab} setActive={setTab} />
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
    {tab === "users" && <Crud S={S} mutate={mutate} t={t} entKey="users" />}
    {tab === "permissions" && <div className="card"><b>{t("permissions")}</b>
      <p style={{ color: "var(--muted)", fontSize: 13 }}>Tick which modules each role can open. Super Admin always has full access.</p>
      <div className="tblwrap"><table><thead><tr><th>Role</th>{MODULE_LIST.map((m) => <th key={m}>{t(m)}</th>)}</tr></thead>
        <tbody>{Object.keys(S.permissions || {}).map((role) => <tr key={role}><td><b>{role}</b></td>
          {MODULE_LIST.map((m) => <td key={m}><input type="checkbox" style={{ width: "auto" }} disabled={role === "Super Admin"} checked={!!S.permissions[role][m]}
            onChange={(e) => mutate((s) => { s.permissions[role][m] = e.target.checked; }, "Permission " + role + " / " + m)} /></td>)}
        </tr>)}</tbody></table></div></div>}
    {tab === "branches" && <div style={{ display: "grid", gap: 16 }}><Crud S={S} mutate={mutate} t={t} entKey="branches" /><Crud S={S} mutate={mutate} t={t} entKey="companies" /></div>}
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
