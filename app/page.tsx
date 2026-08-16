"use client";
import { useState } from "react";
import IntroLoader from "@/components/IntroLoader";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Showcase from "@/components/Showcase";
import Lifecycle from "@/components/Lifecycle";
import Support365 from "@/components/Support365";
import AISection from "@/components/AISection";
import FeaturedWork from "@/components/FeaturedWork";
import Why from "@/components/Why";
import Technology from "@/components/Technology";
import Process from "@/components/Process";
import About from "@/components/About";
import Testimonial from "@/components/Testimonial";
import QuoteForm from "@/components/QuoteForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <IntroLoader onDone={() => setReady(true)} />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <Services />
        <Showcase />
        <Lifecycle />
        <Support365 />
        <AISection />
        <FeaturedWork />
        <Why />
        <Technology />
        <Process />
        <About />
        <Testimonial />
        <QuoteForm />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
