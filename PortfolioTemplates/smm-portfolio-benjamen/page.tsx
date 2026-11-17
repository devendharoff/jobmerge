"use client";

import Section01_HeaderHero from "@/components/templates/smm-portfolio-benjamen/Section01_HeaderHero";
import Section02_About from "@/components/templates/smm-portfolio-benjamen/Section02_About";
import Section03_Pricing from "@/components/templates/smm-portfolio-benjamen/Section03_Pricing";
import Section04_Works from "@/components/templates/smm-portfolio-benjamen/Section04_Works";
import Section05_Works from "@/components/templates/smm-portfolio-benjamen/Section05_Works";
import Section06_Marquee from "@/components/templates/smm-portfolio-benjamen/Section06_Marquee";
import Section07_Testimonials from "@/components/templates/smm-portfolio-benjamen/Section07_Testimonials";
import Section08_Content from "@/components/templates/smm-portfolio-benjamen/Section08_Content";
import Section09_About from "@/components/templates/smm-portfolio-benjamen/Section09_About";
import Section10_Works from "@/components/templates/smm-portfolio-benjamen/Section10_Works";
import Section11_Footer from "@/components/templates/smm-portfolio-benjamen/Section11_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Pricing />
      <Section04_Works />
      <Section05_Works />
      <Section06_Marquee />
      <Section07_Testimonials />
      <Section08_Content />
      <Section09_About />
      <Section10_Works />
      <Section11_Footer />
    </main>
  );
}
