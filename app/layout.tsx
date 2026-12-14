import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://virat-portfolio.vercel.app"),
  title: "Virat Vallabhaneni — Software Developer",
  description:
    "Computer Science undergraduate portfolio of Venkata Virat Vallabhaneni, focused on full-stack development, AI and software engineering.",
  openGraph: {
    title: "Virat Vallabhaneni — Software Developer",
    description: "Full-stack development, AI and practical software engineering projects.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
