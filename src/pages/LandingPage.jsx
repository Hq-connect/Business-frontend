import ParticleBackground from "../components/landing/ParticleBackground";
import HeroSection from "../components/landing/HeroSection";
import ConsolidationStrip from "../components/landing/ConsolidationStrip";
import FeatureMarqueeSection from "../components/landing/FeatureMarqueeSection";
import WorkflowSpotlight from "../components/landing/WorkflowSpotlight";
import FeatureGrid from "../components/landing/FeatureGrid";
import CTASection from "../components/landing/CTASection";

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

      {/* ── Section 4: Interactive Cross-Module Workflow Spotlight ── */}
      <WorkflowSpotlight />

      {/* ── Section 5 & 6: Capability Grid & Conversion Stage ── */}
      <FeatureGrid />
      <CTASection />
    </div>
  );
}
