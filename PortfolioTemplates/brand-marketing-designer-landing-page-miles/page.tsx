"use client";

import Section01_HeaderHero from "@/components/templates/brand-marketing-designer-landing-page-miles/Section01_HeaderHero";
import Section02_About from "@/components/templates/brand-marketing-designer-landing-page-miles/Section02_About";
import Section03_Services from "@/components/templates/brand-marketing-designer-landing-page-miles/Section03_Services";
import Section04_Works from "@/components/templates/brand-marketing-designer-landing-page-miles/Section04_Works";
import Section05_Works from "@/components/templates/brand-marketing-designer-landing-page-miles/Section05_Works";
import Section06_Works from "@/components/templates/brand-marketing-designer-landing-page-miles/Section06_Works";
import Section07_Testimonials from "@/components/templates/brand-marketing-designer-landing-page-miles/Section07_Testimonials";
import Section08_Works from "@/components/templates/brand-marketing-designer-landing-page-miles/Section08_Works";
import Section09_Footer from "@/components/templates/brand-marketing-designer-landing-page-miles/Section09_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Services />
      <Section04_Works />
      <Section05_Works />
      <Section06_Works />
      <Section07_Testimonials />
      <Section08_Works />
      <Section09_Footer />
    </main>
  );
}
