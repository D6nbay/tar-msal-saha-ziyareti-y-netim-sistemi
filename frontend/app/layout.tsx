import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "@/components/Nav";
import StoreProvider from "@/store/StoreProvider";

export const metadata: Metadata = {
  title: "Saha Ziyaret Yönetimi",
  description: "Tarımsal saha ziyaretlerini ve çiftçileri yönetin",
};

/* Bütün sayfaları saran ortak düzen: store, üst menü ve içerik alanı. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <StoreProvider>
          <Navbar />
          <div className="mx-auto max-w-6xl p-4">{children}</div>
        </StoreProvider>
      </body>
    </html>
  );
}