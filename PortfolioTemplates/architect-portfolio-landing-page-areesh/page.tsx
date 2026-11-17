"use client";

import Section01_HeaderHero from "@/components/templates/architect-portfolio-landing-page-areesh/Section01_HeaderHero";
import Section02_About from "@/components/templates/architect-portfolio-landing-page-areesh/Section02_About";
import Section03_Works from "@/components/templates/architect-portfolio-landing-page-areesh/Section03_Works";
import Section04_Services from "@/components/templates/architect-portfolio-landing-page-areesh/Section04_Services";
import Section05_Services from "@/components/templates/architect-portfolio-landing-page-areesh/Section05_Services";
import Section06_Works from "@/components/templates/architect-portfolio-landing-page-areesh/Section06_Works";
import Section07_Testimonials from "@/components/templates/architect-portfolio-landing-page-areesh/Section07_Testimonials";
import Section08_Content from "@/components/templates/architect-portfolio-landing-page-areesh/Section08_Content";
import Section09_FAQ from "@/components/templates/architect-portfolio-landing-page-areesh/Section09_FAQ";
import Section10_Works from "@/components/templates/architect-portfolio-landing-page-areesh/Section10_Works";
import Section11_Footer from "@/components/templates/architect-portfolio-landing-page-areesh/Section11_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Works />
      <Section04_Services />
      <Section05_Services />
      <Section06_Works />
      <Section07_Testimonials />
      <Section08_Content />
      <Section09_FAQ />
      <Section10_Works />
      <Section11_Footer />
    </main>
  );
}
