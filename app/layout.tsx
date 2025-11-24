// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://tuportafolio.com"), // cambia luego
  title: {
    default: "Sergio Reyes Guerra — Full Stack Developer",
    template: "%s | Portafolio de Sergio Reyes Guerra",
  },
  description:
    "Portafolio de Sergio Reyes Guerra, desarrollador full stack apasionado por crear soluciones web modernas y eficientes.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-black text-white">
        <Header />
        <div className="min-h-[calc(100vh-120px)]">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
