// components/HeroSection.tsx

interface HeroSectionProps {
  title: string;
  subtitle: string;
  backgroundImage?: string;
}

export default function HeroSection({
  title,
  subtitle,
  backgroundImage,
}: HeroSectionProps) {
  return (
    <div
      className="relative bg-[#2a3b8f] h-80 flex items-center justify-center text-white"
      style={{}}
    >
      {/*<div className="absolute inset-0 bg-black bg-opacity-50"></div>*/}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl font-bold mb-2">{title}</h1>
        <p className="text-xl max-w-2xl mx-auto">{subtitle}</p>
      </div>
    </div>
  );
}
