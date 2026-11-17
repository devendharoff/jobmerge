"use client";

import HeaderHero from "@/components/templates/photography-portfolio-landing-page-capture/HeaderHero";
import AboutLogos from "@/components/templates/photography-portfolio-landing-page-capture/AboutLogos";
import SelectedWorks from "@/components/templates/photography-portfolio-landing-page-capture/SelectedWorks";
import Services from "@/components/templates/photography-portfolio-landing-page-capture/Services";
import WhyPolaroid from "@/components/templates/photography-portfolio-landing-page-capture/WhyPolaroid";
import FAQ from "@/components/templates/photography-portfolio-landing-page-capture/FAQ";
import Testimonials from "@/components/templates/photography-portfolio-landing-page-capture/Testimonials";
import InteractiveGrid from "@/components/templates/photography-portfolio-landing-page-capture/InteractiveGrid";
import ContactBooking from "@/components/templates/photography-portfolio-landing-page-capture/ContactBooking";
import MarqueeStatement from "@/components/templates/photography-portfolio-landing-page-capture/MarqueeStatement";
import Footer from "@/components/templates/photography-portfolio-landing-page-capture/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeaderHero />
      <AboutLogos />
      <SelectedWorks />
      <Services />
      <WhyPolaroid />
      <FAQ />
      <Testimonials />
      <InteractiveGrid />
      <ContactBooking />
      <MarqueeStatement />
      <Footer />
    </main>
  );
}
