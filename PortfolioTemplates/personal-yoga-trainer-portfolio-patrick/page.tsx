"use client";

import Section01_HeaderHero from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section01_HeaderHero";
import Section02_About from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section02_About";
import Section03_Content from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section03_Content";
import Section04_Works from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section04_Works";
import Section05_Testimonials from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section05_Testimonials";
import Section06_Works from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section06_Works";
import Section07_Services from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section07_Services";
import Section08_About from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section08_About";
import Section09_Content from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section09_Content";
import Section10_FAQ from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section10_FAQ";
import Section11_Footer from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section11_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Content />
      <Section04_Works />
      <Section05_Testimonials />
      <Section06_Works />
      <Section07_Services />
      <Section08_About />
      <Section09_Content />
      <Section10_FAQ />
      <Section11_Footer />
    </main>
  );
}
