import Navbar from "@/components/Navbar";
import CursorGlow from "@/components/CursorGlow";

import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <>
      {/* Background Glow */}
      <CursorGlow />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main
        className="
          relative
          z-10
          min-h-screen
          bg-black
          text-white
        "
      >
        <Hero />

        <About />

        <Skills />

        <Projects />
      </main>
    </>
  );
}