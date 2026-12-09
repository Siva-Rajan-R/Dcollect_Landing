import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ConsolidationStrip } from "@/components/ConsolidationStrip";
import { ModuleExplorer } from "@/components/ModuleExplorer";
import { ArchitectureSection } from "@/components/ArchitectureSection";
import { UseCasesSection } from "@/components/UseCasesSection";
import { EarlyAccessSection } from "@/components/EarlyAccessSection";
import { FaqSection } from "@/components/FaqSection";
import { appUrl } from "./app-url";

export default function LandingPage() {
  return (
    <div className="flex flex-1 flex-col bg-white text-slate-900">
      <Navbar appUrl={appUrl} />
      <main className="flex-1">
        <HeroSection appUrl={appUrl} />
        <ConsolidationStrip />
        <ModuleExplorer />
        <ArchitectureSection />
        <UseCasesSection />
        <EarlyAccessSection appUrl={appUrl} />
        <FaqSection />
      </main>
    </div>
  );
}
