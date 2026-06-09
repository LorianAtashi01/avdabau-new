"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  // Dynamische Link-Generierung
  const getHref = (section: string) =>
    isHomePage ? `#${section}` : `/#${section}`;

  return (
    <header className="bg-white shadow-sm sticky top-0 w-full z-[999999]">
      <div className="container-custom flex justify-between items-center py-4">
        <div className="flex items-center">
          <Link href="/" className="text-2xl font-bold text-[#2a3b8f]">
            <Image
              src="/logoinvoice.png"
              alt="AVDA BAU Logo"
              height={140}
              width={100}
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6">
          <Link href="/" className="font-medium hover:text-[#f7931e]">
            HOME
          </Link>
          <Link
            href={getHref("leistungen")}
            className="font-medium hover:text-[#f7931e]"
          >
            LEISTUNGEN
          </Link>
          <Link href="/projects" className="font-medium hover:text-[#f7931e]">
            REFERENZEN
          </Link>
          <Link
            href={getHref("unternehmen")}
            className="font-medium hover:text-[#f7931e]"
          >
            ÜBER UNS
          </Link>
          <Link href="#kontakt" className="font-medium hover:text-[#f7931e]">
            KONTAKT
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={
                mobileMenuOpen
                  ? "M6 18L18 6M6 6l12 12"
                  : "M4 6h16M4 12h16M4 18h16"
              }
            />
          </svg>
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="md:hidden bg-white p-4 border-t">
          <div className="flex flex-col space-y-3">
            <Link
              href="/"
              className="font-medium hover:text-[#f7931e]"
              onClick={() => setMobileMenuOpen(false)}
            >
              HOME
            </Link>
            <Link
              href={getHref("leistungen")}
              className="font-medium hover:text-[#f7931e]"
              onClick={() => setMobileMenuOpen(false)}
            >
              LEISTUNGEN
            </Link>
            <Link
              href="/projects"
              className="font-medium hover:text-[#f7931e]"
              onClick={() => setMobileMenuOpen(false)}
            >
              REFERENZEN
            </Link>
            <Link
              href={getHref("unternehmen")}
              className="font-medium hover:text-[#f7931e]"
              onClick={() => setMobileMenuOpen(false)}
            >
              ÜBER UNS
            </Link>
            <Link
              href="#kontakt"
              className="font-medium hover:text-[#f7931e]"
              onClick={() => setMobileMenuOpen(false)}
            >
              KONTAKT
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
