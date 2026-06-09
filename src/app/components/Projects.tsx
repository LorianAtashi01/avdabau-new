// File: src/components/Projects.tsx
"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Projects() {
  const projects = [
    {
      id: "wasserleitungssanierung-dornstadt",
      title:
        "Wasserleitungssanierung mit Pflasterwiederherstellung in Dornstadt",
      description:
        "Tiefbauarbeiten zur Erneuerung einer Wasserleitung unter gepflasterter Fläche in Dornstadt – inklusive Graben, Neuverlegung im Erdreich und Wiederherstellung der Oberfläche.",
      image: "/dornstadt/dornstadt1.jpg",
      link: "#",
    },
    {
      id: "abdichtung-entwaesserung-ulm",
      title: "Abdichtung & Entwässerung in Ulm-Söflingen",
      description:
        "Kellerfreilegung, Bauwerksabdichtung und Drainage im Außenbereich in Ulm-Söflingen – Schutz vor Feuchtigkeit und langfristige Gebäudesicherung.",
      image: "/keller/PHOTO-2024-10-12-22-26-42.jpg",
      link: "#",
    },
    {
      id: "fernwaerme-hausanschluesse-erbach",
      title: "Fernwärme-Hausanschlüsse in Erbach",
      description:
        "Tiefbauarbeiten für Fernwärme-Hausanschlüsse in Erbach im Auftrag der Gälle Wärmenetze GmbH – Graben, Leitungsverlegung und verkehrssichere Wiederherstellung.",
      image: "/fernwaerme/PHOTO-2024-11-16-14-34-33.jpg",
      link: "#",
    },
    {
      id: "aussenanlagen-erbach",
      title: "Außenanlagen in Erbach (1.200 m²)",
      description:
        "Erdarbeiten und Gestaltung einer 1.200 m² großen Außenfläche in Erbach: Geländemodellierung, Wege, Terrassenunterbau und Pflasterflächen im Tiefbau.",
      image: "/garten/IMG_5100.JPG",
      link: "#",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const totalSlides = Math.ceil(projects.length);

  useEffect(() => {
    /*const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === totalSlides - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);*/
  }, [totalSlides]);

  return (
    <section id="referenzen" className="py-16">
      <div className="container-custom">
        <h2 className="section-title">UNSERE PROJEKTE</h2>

        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {projects.map((project, index) => (
              <div
                key={index}
                className="min-w-full bg-[#2a3b8f] flex flex-col md:flex-row"
              >
                <div className="w-full md:w-1/2 relative h-64 md:h-auto">
                  <Image
                    src={project.image}
                    alt={project.title}
                    layout="fill"
                    objectFit="cover"
                  />
                </div>
                <div className="w-full md:w-1/2 p-8 text-white flex flex-col justify-center">
                  <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                  <p className="mb-6">{project.description}</p>
                  <Link
                    href={`/projects/${project.id}`}
                    className="text-[#f7931e] hover:underline inline-block"
                  >
                    Zum Projekt
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Navigation */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index === currentIndex
                    ? "bg-[#f7931e]"
                    : "bg-white bg-opacity-50"
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
