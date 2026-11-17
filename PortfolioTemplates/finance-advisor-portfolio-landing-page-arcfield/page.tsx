"use client";

import Section01_HeaderHero from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section01_HeaderHero";
import Section02_About from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section02_About";
import Section03_Services from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section03_Services";
import Section04_Works from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section04_Works";
import Section05_Marquee from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section05_Marquee";
import Section06_Testimonials from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section06_Testimonials";
import Section07_Testimonials from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section07_Testimonials";
import Section08_Works from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section08_Works";
import Section09_FAQ from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section09_FAQ";
import Section10_Footer from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section10_Footer";
import Section11_Footer from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section11_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Services />
      <Section04_Works />
      <Section05_Marquee />
      <Section06_Testimonials />
      <Section07_Testimonials />
      <Section08_Works />
      <Section09_FAQ />
      <Section10_Footer />
      <Section11_Footer />
    </main>
  );
}
