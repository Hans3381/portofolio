import { HeroScrollParallax } from "@/components/hero/HeroScrollParallax";
import { AboutSection } from "@/components/home/AboutSection";
import { ProjectDashboard } from "@/components/projects/ProjectDashboard";

export default function HomePage() {
  return (
    <div className="relative">
      <HeroScrollParallax />

      {/* Page 2 & 3 rising smoothly over the shrinking Page 1 hero (landonorris.com style) */}
      <div className="relative z-20 -mt-[18vh] overflow-clip rounded-t-[32px] border-t border-white/12 bg-[#030304]/95 shadow-[0_-24px_80px_rgba(0,0,0,0.9)] backdrop-blur-sm">
        {/* Section 2: Selected Works (Three.js fog-eye leaning right + React Bits SoftAurora curved leaning left) */}
        <ProjectDashboard />

        {/* Section 3: About Me */}
        <AboutSection />
      </div>
    </div>
  );
}
