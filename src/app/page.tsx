import React from 'react';
import CustomCursor from '@/components/editorial/CustomCursor';
import FloatingNav from '@/components/editorial/FloatingNav';
import HeroSection from '@/components/editorial/HeroSection';
import ManifestoSection from '@/components/editorial/ManifestoSection';
import WorkedWithSection from '@/components/editorial/WorkedWithSection';
import AboutSection from '@/components/editorial/AboutSection';
import AcademicSection from '@/components/editorial/AcademicSection';
import ExperienceSection from '@/components/editorial/ExperienceSection';
import LeadershipSection from '@/components/editorial/LeadershipSection';
import VenturesSection from '@/components/editorial/VenturesSection';
import ProjectsSection from '@/components/editorial/ProjectsSection';
import CreativeGallerySection from '@/components/editorial/CreativeGallerySection';
import AchievementsSection from '@/components/editorial/AchievementsSection';
import SkillsSection from '@/components/editorial/SkillsSection';
import BlogNewsletterSection from '@/components/editorial/BlogNewsletterSection';
import ContactSection from '@/components/editorial/ContactSection';
import FinalFrame from '@/components/editorial/FinalFrame';
import BackToTop from '@/components/editorial/BackToTop';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#05070b] text-[#f5f7fa] relative">
      {/* Subtle Film Grain Overlay */}
      <div className="film-grain" aria-hidden="true" />

      {/* Desktop Custom Cursor */}
      <CustomCursor />

      {/* Minimal Floating Navigation */}
      <FloatingNav />

      {/* Narrative Exhibition Flow */}
      <main>
        <HeroSection />
        <ManifestoSection />
        <WorkedWithSection />
        <AboutSection />
        <AcademicSection />
        <ExperienceSection />
        <LeadershipSection />
        <VenturesSection />
        <ProjectsSection />
        <CreativeGallerySection />
        <AchievementsSection />
        <SkillsSection />
        <BlogNewsletterSection />
        <ContactSection />
      </main>

      {/* Closing Film Frame */}
      <FinalFrame />

      {/* Floating Back to Top */}
      <BackToTop />
    </div>
  );
}
