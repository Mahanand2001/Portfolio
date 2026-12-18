"use client";

import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/ui/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { EducationCertsSection } from "@/components/sections/EducationCertsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import type { ExperienceViewProps } from "@/components/experience-switcher/types";

export function FuturisticExperience({
  content,
  config,
  onOpenSwitcher,
}: ExperienceViewProps) {
  const heroData = {
    ...content.hero,
    headline: config.customHeroHeadline || content.hero.headline,
  };

  return (
    <>
      <CustomCursor />
      <Navbar onOpenSwitcher={onOpenSwitcher} />
      <main className="relative flex flex-col overflow-x-hidden">
        <HeroSection data={heroData} />
        <AboutSection data={content.about} />
        <ExperienceSection data={content.experience} />
        <SkillsSection data={content.skills} />
        <ProjectsSection data={content.projects} />
        <EducationCertsSection
          education={content.education}
          certifications={content.certifications}
        />
        <ContactSection
          data={content.contact}
          resumePath={content.hero.resumePath}
        />
      </main>
    </>
  );
}
