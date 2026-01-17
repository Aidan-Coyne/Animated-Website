import { HeroSequence } from "@/components/HeroSequence";
import { AboutSection } from "@/components/AboutSection";
import { Testimonials } from "@/components/Testimonials";
import { FooterCTA } from "@/components/FooterCTA";

export default function Home() {
  return (
    <main className="bg-[#050505] selection:bg-stone-500/30">
      {/* Scroll-linked Hero Sequence */}
      <HeroSequence frameCount={191} />

      {/* Scrollytelling Content Overlay */}
      <AboutSection />

      {/* Middle Sections */}
      <Testimonials />

      {/* Final Conversion Section */}
      <FooterCTA />

      {/* Simple Footer */}
      <footer className="border-t border-white/5 py-12 text-center">
        <p className="text-sm text-stone-700">
          © 2026 LUX COFFEE CO. BOLD ENERGY. ZERO REGRETS.
        </p>
      </footer>
    </main>
  );
}
