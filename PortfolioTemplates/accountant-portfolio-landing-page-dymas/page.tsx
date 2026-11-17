"use client";

import Section01_HeaderHero from "@/components/templates/accountant-portfolio-landing-page-dymas/Section01_HeaderHero";
import Section02_Testimonials from "@/components/templates/accountant-portfolio-landing-page-dymas/Section02_Testimonials";
import Section03_Works from "@/components/templates/accountant-portfolio-landing-page-dymas/Section03_Works";
import Section04_Pricing from "@/components/templates/accountant-portfolio-landing-page-dymas/Section04_Pricing";
import Section05_Services from "@/components/templates/accountant-portfolio-landing-page-dymas/Section05_Services";
import Section06_Content from "@/components/templates/accountant-portfolio-landing-page-dymas/Section06_Content";
import Section07_Testimonials from "@/components/templates/accountant-portfolio-landing-page-dymas/Section07_Testimonials";
import Section08_Works from "@/components/templates/accountant-portfolio-landing-page-dymas/Section08_Works";
import Section09_Pricing from "@/components/templates/accountant-portfolio-landing-page-dymas/Section09_Pricing";
import Section10_Footer from "@/components/templates/accountant-portfolio-landing-page-dymas/Section10_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_Testimonials />
      <Section03_Works />
      <Section04_Pricing />
      <Section05_Services />
      <Section06_Content />
      <Section07_Testimonials />
      <Section08_Works />
      <Section09_Pricing />
      <Section10_Footer />
    </main>
  );
}
