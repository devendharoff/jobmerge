"use client";

import Section01_HeaderHero from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section01_HeaderHero";
import Section02_About from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section02_About";
import Section03_Services from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section03_Services";
import Section04_Testimonials from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section04_Testimonials";
import Section05_Content from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section05_Content";
import Section06_Testimonials from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section06_Testimonials";
import Section07_Works from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section07_Works";
import Section08_Testimonials from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section08_Testimonials";
import Section09_Works from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section09_Works";
import Section10_Footer from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section10_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Services />
      <Section04_Testimonials />
      <Section05_Content />
      <Section06_Testimonials />
      <Section07_Works />
      <Section08_Testimonials />
      <Section09_Works />
      <Section10_Footer />
    </main>
  );
}
