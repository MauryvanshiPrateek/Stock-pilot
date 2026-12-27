import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "StockPilot | Inventory workspace", description: "A clear workspace for inventory and retail operations." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
