// File: src/components/Footer.tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#2a3b8f] text-white py-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">AVDA BAU</h3>
            <p className="mb-4">
              Ihr Partner für Tiefbau und Erdarbeiten in Ulm und Umgebung. Mit
              fundierter Baupraxis und moderner Technik setzen wir Ihre Projekte
              zuverlässig um.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Unternehmen</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/#unternehmen" className="hover:text-[#f7931e]">
                  Über Uns
                </Link>
              </li>
              <li>
                <Link href="/#leistungen" className="hover:text-[#f7931e]">
                  Leistungen
                </Link>
              </li>
              <li>
                <Link href="/#referenzen" className="hover:text-[#f7931e]">
                  Referenzen
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Information</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/imprint" className="hover:text-[#f7931e]">
                  Impressum
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#f7931e]">
                  Datenschutz
                </Link>
              </li>
              <li>
                <Link href="#kontakt" className="hover:text-[#f7931e]">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white border-opacity-20 mt-8 pt-8 text-center">
          <p>Copyright AVDA BAU 2025</p>
        </div>
        <div className="mt-8 pt-8 text-center">
          <a href="https//www.devsgalaxy.com">
            Made by DEVSGALAXY UG (haftungsbeschränkt)
          </a>
        </div>
      </div>
    </footer>
  );
}
