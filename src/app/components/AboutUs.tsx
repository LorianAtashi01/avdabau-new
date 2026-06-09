// File: src/components/AboutUs.tsx
import Image from "next/image";
import Link from "next/link";

export default function AboutUs() {
  return (
    <section id="unternehmen" className="py-16">
      <div className="container-custom">
        <h2 className="section-title">WER WIR SIND</h2>

        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="w-full md:w-1/2">
            <p className="text-lg mb-6">
              AVDA BAU – Ihr Partner für Tiefbau und Erdarbeiten in Ulm und
              Umgebung. Mit fundierter Baupraxis und moderner Technik setzen wir
              Ihre Projekte zuverlässig um. Unser Schwerpunkt liegt im Tiefbau –
              darunter Hausanschlüsse für Fernwärme, Kellerabdichtungen im
              Außenbereich sowie Entwässerung und Drainage. Was uns auszeichnet:
              nachhaltige Lösungen, termingerechte Ausführung und offene,
              transparente Kommunikation – für private wie gewerbliche Auftraggeber.
            </p>
            <Link href="#kontakt" className="btn-primary inline-block">
              MEHR ERFAHREN
            </Link>
          </div>

          <div className="w-full md:w-1/2 h-[30%] relative">
            <Image
              src="/AboutUs.png"
              alt="Unser Team"
              width={600}
              height={200}
              className="w-full !h-[20%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
