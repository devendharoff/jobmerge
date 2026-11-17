"use client";

import Section01_HeaderHero from "@/components/templates/lawyer-portfolio-landing-page-alex/Section01_HeaderHero";
import Section02_About from "@/components/templates/lawyer-portfolio-landing-page-alex/Section02_About";
import Section03_Services from "@/components/templates/lawyer-portfolio-landing-page-alex/Section03_Services";
import Section04_Contact from "@/components/templates/lawyer-portfolio-landing-page-alex/Section04_Contact";
import Section05_Content from "@/components/templates/lawyer-portfolio-landing-page-alex/Section05_Content";
import Section06_Testimonials from "@/components/templates/lawyer-portfolio-landing-page-alex/Section06_Testimonials";
import Section07_Testimonials from "@/components/templates/lawyer-portfolio-landing-page-alex/Section07_Testimonials";
import Section08_Content from "@/components/templates/lawyer-portfolio-landing-page-alex/Section08_Content";
import Section09_Services from "@/components/templates/lawyer-portfolio-landing-page-alex/Section09_Services";
import Section10_Footer from "@/components/templates/lawyer-portfolio-landing-page-alex/Section10_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Services />
      <Section04_Contact />
      <Section05_Content />
      <Section06_Testimonials />
      <Section07_Testimonials />
      <Section08_Content />
      <Section09_Services />
      <Section10_Footer />
    </main>
  );
}
