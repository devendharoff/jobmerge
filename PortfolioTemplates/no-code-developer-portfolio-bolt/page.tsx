"use client";

import Section01_HeaderHero from "@/components/templates/no-code-developer-portfolio-bolt/Section01_HeaderHero";
import Section02_About from "@/components/templates/no-code-developer-portfolio-bolt/Section02_About";
import Section03_Services from "@/components/templates/no-code-developer-portfolio-bolt/Section03_Services";
import Section04_About from "@/components/templates/no-code-developer-portfolio-bolt/Section04_About";
import Section05_Works from "@/components/templates/no-code-developer-portfolio-bolt/Section05_Works";
import Section06_Works from "@/components/templates/no-code-developer-portfolio-bolt/Section06_Works";
import Section07_Testimonials from "@/components/templates/no-code-developer-portfolio-bolt/Section07_Testimonials";
import Section08_Works from "@/components/templates/no-code-developer-portfolio-bolt/Section08_Works";
import Section09_Works from "@/components/templates/no-code-developer-portfolio-bolt/Section09_Works";
import Section10_FAQ from "@/components/templates/no-code-developer-portfolio-bolt/Section10_FAQ";
import Section11_Footer from "@/components/templates/no-code-developer-portfolio-bolt/Section11_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Services />
      <Section04_About />
      <Section05_Works />
      <Section06_Works />
      <Section07_Testimonials />
      <Section08_Works />
      <Section09_Works />
      <Section10_FAQ />
      <Section11_Footer />
    </main>
  );
}
