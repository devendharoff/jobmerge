"use client";

import Section01_HeaderHero from "@/components/templates/videography-portfolio-landing-page-brooks/Section01_HeaderHero";
import Section02_Marquee from "@/components/templates/videography-portfolio-landing-page-brooks/Section02_Marquee";
import Section03_About from "@/components/templates/videography-portfolio-landing-page-brooks/Section03_About";
import Section04_About from "@/components/templates/videography-portfolio-landing-page-brooks/Section04_About";
import Section05_Services from "@/components/templates/videography-portfolio-landing-page-brooks/Section05_Services";
import Section06_Services from "@/components/templates/videography-portfolio-landing-page-brooks/Section06_Services";
import Section07_Works from "@/components/templates/videography-portfolio-landing-page-brooks/Section07_Works";
import Section08_Testimonials from "@/components/templates/videography-portfolio-landing-page-brooks/Section08_Testimonials";
import Section09_FAQ from "@/components/templates/videography-portfolio-landing-page-brooks/Section09_FAQ";
import Section10_Footer from "@/components/templates/videography-portfolio-landing-page-brooks/Section10_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_Marquee />
      <Section03_About />
      <Section04_About />
      <Section05_Services />
      <Section06_Services />
      <Section07_Works />
      <Section08_Testimonials />
      <Section09_FAQ />
      <Section10_Footer />
    </main>
  );
}
