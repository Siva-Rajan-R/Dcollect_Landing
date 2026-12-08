import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ConsolidationStrip } from "@/components/ConsolidationStrip";
import { ModuleExplorer } from "@/components/ModuleExplorer";
import { ArchitectureSection } from "@/components/ArchitectureSection";
import { UseCasesSection } from "@/components/UseCasesSection";
import { EarlyAccessSection } from "@/components/EarlyAccessSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";

const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "https://dcollect.debuggerstechnologies.com"
).replace(/\/+$/, "");

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white pb-[calc(4rem+env(safe-area-inset-bottom))] text-slate-900 md:pb-0">
      <Navbar appUrl={APP_URL} />
      <main className="flex-1">
        <HeroSection appUrl={APP_URL} />
        <ConsolidationStrip />
        <ModuleExplorer />
        <ArchitectureSection />
        <UseCasesSection />
        <EarlyAccessSection appUrl={APP_URL} />
        <FaqSection />
      </main>
      <Footer appUrl={APP_URL} />
    </div>
  );
}
