"use client";

import Section01_HeaderHero from "@/components/templates/video-editor-portfolio-website-kinetix/Section01_HeaderHero";
import Section02_About from "@/components/templates/video-editor-portfolio-website-kinetix/Section02_About";
import Section03_Works from "@/components/templates/video-editor-portfolio-website-kinetix/Section03_Works";
import Section04_Services from "@/components/templates/video-editor-portfolio-website-kinetix/Section04_Services";
import Section05_Testimonials from "@/components/templates/video-editor-portfolio-website-kinetix/Section05_Testimonials";
import Section06_Marquee from "@/components/templates/video-editor-portfolio-website-kinetix/Section06_Marquee";
import Section07_Testimonials from "@/components/templates/video-editor-portfolio-website-kinetix/Section07_Testimonials";
import Section08_Testimonials from "@/components/templates/video-editor-portfolio-website-kinetix/Section08_Testimonials";
import Section09_FAQ from "@/components/templates/video-editor-portfolio-website-kinetix/Section09_FAQ";
import Section10_Contact from "@/components/templates/video-editor-portfolio-website-kinetix/Section10_Contact";
import Section11_Footer from "@/components/templates/video-editor-portfolio-website-kinetix/Section11_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Works />
      <Section04_Services />
      <Section05_Testimonials />
      <Section06_Marquee />
      <Section07_Testimonials />
      <Section08_Testimonials />
      <Section09_FAQ />
      <Section10_Contact />
      <Section11_Footer />
    </main>
  );
}
