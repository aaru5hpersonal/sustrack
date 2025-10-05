"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/calculator", label: "Calculator" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/about", label: "About" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-4 text-sm">
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={
              "rounded-md px-3 py-1.5 hover:bg-black/[.04] dark:hover:bg-white/[.06] " +
              (isActive ? "bg-black/[.06] dark:bg-white/[.10] font-medium" : "")
            }
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
