import "./globals.css";
import { Cormorant_Garamond, Manrope } from "next/font/google";
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--serif" });
const sans = Manrope({ subsets: ["latin"], variable: "--sans" });
export const metadata = { title: "Shree Hari Shankar Jewellers", description: "Fine jewellery — gold, diamond and wedding collections." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={`${serif.variable} ${sans.variable}`}>{children}</body></html>;
}
