import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import ParticleBackground from "../components/landing/ParticleBackground";
import HeroSection from "../components/landing/HeroSection";

const ConsolidationStrip = lazy(() =>
  import("../components/landing/ConsolidationStrip")
);
const FeatureMarqueeSection = lazy(() =>
  import("../components/landing/FeatureMarqueeSection")
);
const WorkflowSpotlight = lazy(() =>
  import("../components/landing/WorkflowSpotlight")
);
const FeatureGrid = lazy(() => import("../components/landing/FeatureGrid"));
const CTASection = lazy(() => import("../components/landing/CTASection"));

function DeferredSection({ id, minHeight, fallbackBg = "bg-white", children }) {
  const hostRef = useRef(null);
  const { hash } = useLocation();
  const matchesHash = Boolean(id && hash === `#${id}`);
  const [visible, setVisible] = useState(matchesHash);
  const shouldMount = visible || matchesHash;

  useEffect(() => {
    if (shouldMount) return undefined;

    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "900px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldMount]);

  if (shouldMount) {
    return (
      <Suspense fallback={<div style={{ minHeight }} className={fallbackBg} />}>
        {children}
      </Suspense>
    );
  }

  return (
    <div
      ref={hostRef}
      id={id}
      style={{ minHeight }}
      className={fallbackBg}
    />
  );
}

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
      <DeferredSection minHeight={640} fallbackBg="bg-[#FAFAFA]">
        <ConsolidationStrip />
      </DeferredSection>

      {/* ── Section 3: "Everything your team needs" Live-Demo Marquee ── */}
      <DeferredSection id="features" minHeight={720} fallbackBg="bg-white">
        <FeatureMarqueeSection />
      </DeferredSection>

      {/* ── Section 4: Interactive Cross-Module Workflow Spotlight ── */}
      <DeferredSection id="spotlight" minHeight={760} fallbackBg="bg-[#FAFAFA]">
        <WorkflowSpotlight />
      </DeferredSection>

      {/* ── Section 5 & 6: Capability Grid & Conversion Stage ── */}
      <DeferredSection id="capabilities" minHeight={520} fallbackBg="bg-white">
        <FeatureGrid />
      </DeferredSection>
      <DeferredSection minHeight={360} fallbackBg="bg-white">
        <CTASection />
      </DeferredSection>
    </div>
  );
}
