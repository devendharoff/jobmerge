"use client";

import Section01_HeaderHero from "@/components/templates/copywriter-portfolio-landing-page-rodney/Section01_HeaderHero";
import Section02_Works from "@/components/templates/copywriter-portfolio-landing-page-rodney/Section02_Works";
import Section03_Testimonials from "@/components/templates/copywriter-portfolio-landing-page-rodney/Section03_Testimonials";
import Section04_Services from "@/components/templates/copywriter-portfolio-landing-page-rodney/Section04_Services";
import Section05_Testimonials from "@/components/templates/copywriter-portfolio-landing-page-rodney/Section05_Testimonials";
import Section06_Works from "@/components/templates/copywriter-portfolio-landing-page-rodney/Section06_Works";
import Section07_About from "@/components/templates/copywriter-portfolio-landing-page-rodney/Section07_About";
import Section08_Footer from "@/components/templates/copywriter-portfolio-landing-page-rodney/Section08_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_Works />
      <Section03_Testimonials />
      <Section04_Services />
      <Section05_Testimonials />
      <Section06_Works />
      <Section07_About />
      <Section08_Footer />
    </main>
  );
}
