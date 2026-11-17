"use client";

import Navbar from "@/components/landing/navbar";
import Hero from "@/components/landing/hero";
import Stats from "@/components/landing/stats";
import Features from "@/components/landing/features";
import AnimatedBento from "@/components/landing/animated-bento";
import ComponentsBento from "@/components/landing/component-bento";
import TemplateBento from "@/components/landing/template-bento";
import Testimonial from "@/components/landing/testimonial";
import Footer from "@/components/landing/footer";

export default function Landing01Demo() {
  return (
    <main className="dark min-h-screen overflow-x-hidden bg-[#0A0406] text-white selection:bg-[#8A1F38]/30 selection:text-white">
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <AnimatedBento />
      <ComponentsBento />
      <TemplateBento />
      <Testimonial />
      <Footer />
    </main>
  );
}

export { Landing01Demo as CTSGradientLanding };

