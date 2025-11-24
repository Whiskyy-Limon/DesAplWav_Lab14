"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/projects", label: "Proyectos" },
  { href: "/about", label: "Sobre mí" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-gray-800">
      <nav className="max-w-4xl mx-auto flex items-center justify-between py-4 px-4">
        <Link href="/" className="font-semibold">
          Sergio.dev
        </Link>
        <div className="flex gap-4 text-sm">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? "underline" : "hover:underline"}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
