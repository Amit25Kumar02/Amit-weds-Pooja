import { DiyaLoader } from "@/components/DiyaLoader";
import { EnvelopeIntro } from "@/components/EnvelopeIntro";
import { FallingPetals } from "@/components/FallingPetals";
import { FloatingControls } from "@/components/FloatingControls";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ShagunSection } from "@/components/sections/ShagunSection";
import { ParivarSection } from "@/components/sections/ParivarSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { LogisticsSection } from "@/components/sections/LogisticsSection";
import { VenueTravelSection } from "@/components/sections/VenueTravelSection";
import { ConfirmSection } from "@/components/sections/ConfirmSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function HomePage() {
  return (
    <>
      <ScrollProgressBar />
      <DiyaLoader />
      <EnvelopeIntro />
      <FloatingControls />
      <FallingPetals />

      <main className="min-h-screen w-full overflow-x-hidden pt-11 md:pt-0">
        <HeroSection />
        <ShagunSection />
        <ParivarSection />
        <EventsSection />
        <LogisticsSection />
        <VenueTravelSection />
        <ConfirmSection />
      </main>

      <FooterSection />
    </>
  );
}
