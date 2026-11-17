"use client";

import Section01_HeaderHero from "@/components/templates/uiux-designer-portfolio-mathew/Section01_HeaderHero";
import Section02_About from "@/components/templates/uiux-designer-portfolio-mathew/Section02_About";
import Section03_Content from "@/components/templates/uiux-designer-portfolio-mathew/Section03_Content";
import Section04_Services from "@/components/templates/uiux-designer-portfolio-mathew/Section04_Services";
import Section05_Works from "@/components/templates/uiux-designer-portfolio-mathew/Section05_Works";
import Section06_Marquee from "@/components/templates/uiux-designer-portfolio-mathew/Section06_Marquee";
import Section07_Testimonials from "@/components/templates/uiux-designer-portfolio-mathew/Section07_Testimonials";
import Section08_Works from "@/components/templates/uiux-designer-portfolio-mathew/Section08_Works";
import Section09_Works from "@/components/templates/uiux-designer-portfolio-mathew/Section09_Works";
import Section10_Footer from "@/components/templates/uiux-designer-portfolio-mathew/Section10_Footer";
import Section11_Footer from "@/components/templates/uiux-designer-portfolio-mathew/Section11_Footer";
import Section12_Footer from "@/components/templates/uiux-designer-portfolio-mathew/Section12_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Content />
      <Section04_Services />
      <Section05_Works />
      <Section06_Marquee />
      <Section07_Testimonials />
      <Section08_Works />
      <Section09_Works />
      <Section10_Footer />
      <Section11_Footer />
      <Section12_Footer />
    </main>
  );
}
