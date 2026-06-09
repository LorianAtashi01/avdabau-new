// File: src/components/Features.tsx
import Image from "next/image";

export default function Features() {
  const features = [
    {
      title: "Zuverlässig",
      description:
        "Unser Team steht für absolute Termintreue und konsequente Einhaltung vereinbarter Qualitätsstandards. Mit langjähriger Erfahrung garantieren wir zuverlässige Projektabwicklung - vom ersten Spatenstich bis zur finalen Abnahme.",
      icon: "/checkIcon.svg",
      color: "bg-[#2a3b8f]",
    },
    {
      title: "Genau",
      description:
        "Ausführung aller Arbeiten durch modernste Vermessungstechnik und hochqualifizierte Fachkräfte. Unsere Detailgenauigkeit bei Ausführungsplanung und Umsetzung sorgt für dauerhaft einwandfreie Ergebnisse ohne nachträgliche Korrekturen.",
      icon: "/checkIcon.svg",
      color: "bg-[#f7931e]",
    },
    {
      title: "Nachhaltig",
      description:
        "Umweltbewusstes Baudienstleitungen stehen bei uns im Fokus: Von ressourcenschonenden Baumethoden über regionale Materialien bis zu energieeffizienten Lösungen. Wir setzen auf langlebige Qualität und ökologisch vertretbare Bauweisen für die Generationen von morgen.",
      icon: "/checkIcon.svg",
      color: "bg-[#2a3b8f]",
    },
  ];

  return (
    <section className="py-16">
      <div className="w-full">
        <div className="flex flex-col sm:flex-row">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`${feature.color} text-white p-12 flex-1`}
            >
              <div className="flex items-center mb-6">
                <div className="mr-5">
                  <Image
                    src={feature.icon}
                    alt={feature.title}
                    width={32}
                    height={32}
                    className="w-8 h-8"
                  />
                </div>
                <h3 className="text-2xl font-bold">{feature.title}</h3>
              </div>
              <p className="text-lg">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
