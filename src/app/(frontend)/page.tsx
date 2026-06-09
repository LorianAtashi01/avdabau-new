// File: src/app/page.tsx

import About from "../components/modern/About";
import Contact from "../components/modern/Contact";
import Footer from "../components/modern/Footer";
import Header from "../components/modern/Header";
import Hero from "../components/modern/Hero";
import Projects from "../components/modern/Projects";
import Services from "../components/modern/Services";
import { projects } from "@/data/content";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <Hero />
      <Services />
      <About />
      <Projects projects={projects} />
      <Contact />
      <Footer />
    </main>
  );
}
