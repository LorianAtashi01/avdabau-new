// File: src/components/Services.tsx
import Image from "next/image";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      title: "Fernwärme-Hausanschlüsse",
      description:
        "Graben, Leitungsverlegung und Anschlussarbeiten im Erdreich für Nah- und Fernwärmenetze.",
      image: "/graphics/heating-pipes-icon.svg",
    },
    {
      title: "Tiefbau & Erdarbeiten",
      description:
        "Baugrubenaushub, Kanalgraben, Geländemodellierung und vorbereitende Erdarbeiten auf der Baustelle.",
      image: "/graphics/excavation-icon.svg",
    },
    {
      title: "Kellerabdichtung",
      description:
        "Kellerfreilegung, Bauwerksabdichtung und Drainage im Außenbereich für dauerhaften Feuchtigkeitsschutz.",
      image: "/graphics/minimal-foundation-icon.svg",
    },
    {
      title: "Entwässerung & Drainage",
      description:
        "Verlegung von Drainage- und Entwässerungsleitungen im Tiefbau nach anerkannten Regeln der Technik.",
      image: "/graphics/drainage-icon.svg",
    },
    {
      title: "Baggerarbeiten",
      description:
        "Baggerarbeiten und Erdbewegungen für Grabarbeiten, Materialumschlag und Geländevorbereitung.",
      image: "/graphics/excavator-icon.svg",
    },
    {
      title: "Transport",
      description:
        "Abtransport von Bauschutt, Erdaushub und Baumaterial – auch bei beengten Platzverhältnissen.",
      image: "/graphics/transport-icon.svg",
    },
  ];

  return (
    <section id="leistungen" className="py-16 bg-gray-50">
      <div className="container-custom">
        <h2 className="section-title">DIE PERFEKTEN LEISTUNGEN</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white shadow-md flex flex-col">
              <div className="p-6 flex justify-center">
                <div className="w-20 h-20 relative">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </div>
              </div>
              <div className="p-6 flex-grow text-center">
                <h3 className="text-xl font-bold mb-2 text-center">
                  {service.title}
                </h3>
                <p className="mb-4">{service.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center flex-wrap gap-4">
          <Link href="#kontakt" className="btn-primary">
            DIENSTLEISTUNG ANFRAGEN
          </Link>
        </div>
      </div>
    </section>
  );
}
