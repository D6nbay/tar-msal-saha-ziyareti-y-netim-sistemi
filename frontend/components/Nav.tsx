"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/farmers", label: "Çiftçiler" },
  { href: "/visits", label: "Ziyaretler" },
];

// bulunulan sayfanın bağlantısı görünür. */
export default function Navbar() {
  const pathname = usePathname();
  // şu anki sayfanın adresi

  return (
    <nav className="bg-green-800 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 p-4">
        <span className="font-bold">Saha Ziyaret Yönetimi</span>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={pathname === link.href ? "font-semibold underline" : "hover:underline"}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}