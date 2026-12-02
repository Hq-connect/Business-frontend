import ParticleBackground from "../components/landing/ParticleBackground";
import HeroSection from "../components/landing/HeroSection";
import ConsolidationStrip from "../components/landing/ConsolidationStrip";
import FeatureMarqueeSection from "../components/landing/FeatureMarqueeSection";
import ServiceSection from "../components/landing/ServiceSection";
import FeatureGrid from "../components/landing/FeatureGrid";
import CTASection from "../components/landing/CTASection";
import SERVICES from "../data/services";

/* Show the top 4 most compelling services on the landing page */
const FEATURED_SERVICES = SERVICES.filter((s) =>
  ["communication", "docs", "tasks", "ai"].includes(s.id)
);

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-950 overflow-x-hidden">
      {/* ── Section 1: Hero + Interactive Live Workspace Stage ── */}
      <div className="relative overflow-hidden bg-white">
        <ParticleBackground />
        <div className="relative z-10">
          <HeroSection />
        </div>
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-b from-transparent to-white pointer-events-none z-10" />
      </div>

      {/* ── Section 2: Tool Consolidation ("Tab Problem") Stage ── */}
      <ConsolidationStrip />

      {/* ── Section 3: "Everything your team needs" Live-Demo Marquee ── */}
      <FeatureMarqueeSection />

      {/* ── Remaining sections (to be overhauled one section at a time) ── */}
      <FeatureGrid />

      {FEATURED_SERVICES.map((service, i) => (
        <ServiceSection
          key={service.id}
          service={service}
          index={i}
        />
      ))}

      <CTASection />
    </div>
  );
}
