"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Audience from "@/components/Audience";
import Benefits from "@/components/Benefits";
import Steps from "@/components/Steps";
import Method from "@/components/Method";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Plans from "@/components/Plans";
import FAQ from "@/components/FAQ";
import CTAFinal from "@/components/CTAFinal";
import Footer from "@/components/Footer";
import SectionDivider from "@/components/SectionDivider";
import SmoothScroll from "@/components/SmoothScroll";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <main>
        <Hero />
        <SectionDivider />
        <Audience />
        <SectionDivider />
        <Benefits />
        <SectionDivider />
        <Steps />
        <SectionDivider />
        <Method />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Testimonials />
        <SectionDivider />
        <Plans />
        <SectionDivider />
        <FAQ />
        <SectionDivider />
        <CTAFinal />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
