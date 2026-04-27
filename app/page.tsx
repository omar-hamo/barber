"use client";

import { useLenis } from "@/components/LenisProvider";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import Location from "@/components/Location";
import BookingSection from "@/components/BookingSection";
import FinalContentSection from "@/components/FinalContentSection";
import RevealFooter from "@/components/RevealFooter";

export default function Home() {
  const lenisRef = useLenis();

  const scrollToBooking = () => {
    lenisRef?.current?.scrollTo("#booking", { duration: 1.8, offset: -20 });
  };

  return (
    <>
      {/*
       * Main: overflow-x-clip (NOT overflow-hidden) so horizontal animations
       * are clipped without creating a scroll container — which would break
       * position:sticky inside FinalContentSection.
       *
       * FinalContentSection is 200vh: its sticky inner panel pins for the first
       * 100vh, then the section scrolls away for the next 100vh revealing the
       * RevealFooter below. body bg = footer bg (#050403) so the reveal is seamless.
       */}
      <main
        className="relative z-10 flex w-full min-w-0 max-w-none flex-col gap-0 bg-obsidian"
        style={{ overflowX: "clip" }}
      >
        <Hero onBookClick={scrollToBooking} />
        <About />
        <Services onBookClick={scrollToBooking} />
        <Team />
        <Testimonials />
        <Gallery />
        <Location />
        <BookingSection />
        <FinalContentSection onBookClick={scrollToBooking} />
        <RevealFooter onBookClick={scrollToBooking} />
      </main>
    </>
  );
}
