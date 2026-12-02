import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutEcosystemSection } from "@/components/home/AboutEcosystemSection";
import { ThemesSection } from "@/components/home/ThemesSection";
import { AudienceSpeakersProgrammeSection } from "@/components/home/AudienceSpeakersProgrammeSection";
import { ExhibitionAndPartnersSection } from "@/components/home/ExhibitionAndPartnersSection";
import { VenueFaqContactSection } from "@/components/home/VenueFaqContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutEcosystemSection />
      <ThemesSection />
      <AudienceSpeakersProgrammeSection />
      <ExhibitionAndPartnersSection />
      <VenueFaqContactSection />
    </>
  );
}
