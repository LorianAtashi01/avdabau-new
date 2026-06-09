// File: src/components/Hero.tsx
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative">
      <div className="relative h-[500px] md:h-[700px]">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/excavator-action.jpg"
            alt="Gartenbau Bild"
            fill
            className="object-cover brightness-50"
            priority
          />
        </div>

        {/* Content */}
        <div className="container-custom relative h-full flex flex-col justify-center">
          <div className="max-w-3xl text-white z-10">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">AVDA</h1>
            <p className="text-xl md:text-2xl">Qualität baut Vertrauen</p>
            <p className="text-xl md:text-2xl mb-8">
              rund um Ihr Haus, Hof und Garten
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="#kontakt" className="btn-primary">
                KONTAKT FINDEN
              </Link>
              <Link
                href="#leistungen"
                className="bg-white !text-white font-medium py-2 px-6 rounded hover:bg-gray-100 transition-colors"
              >
                MEHR ERFAHREN
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Blue Bar */}
      <div className="bg-[#2a3b8f] py-6 text-center text-white">
        <div className="container-custom flex flex-col items-center gap-4">
          <h2 className="text-2xl font-medium">
            MIT QUALITÄT UND VERTRAUEN ZU IHREM PROJEKT
          </h2>
          <Link
            href="#kontakt"
            className="inline-block ml-6 btn-primary w-[50%]"
          >
            UNVERBINDLICH ANFRAGEN
          </Link>
        </div>
      </div>
    </section>
  );
}
