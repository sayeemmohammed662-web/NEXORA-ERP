import "./globals.css";
export const metadata = { title: "NEXORA ERP", description: "World-class enterprise ERP — sales, POS, inventory, accounting, HR, CRM, manufacturing and reports." };
export const viewport = { width: "device-width", initialScale: 1 };
export default function RootLayout({ children }) {
  return (<html lang="en"><head><link rel="manifest" href="/manifest.json" /><link rel="icon" href="/icon.svg" /></head><body>{children}</body></html>);
}
