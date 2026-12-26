"use client";

import { useRef } from "react";
import { useSiteAnimations } from "@/hooks/useSiteAnimations";
import BrandVideo from "./BrandVideo";
import ContactCta from "./ContactCta";
import Cursor from "./Cursor";
import Expertise from "./Expertise";
import Footer from "./Footer";
import Hero from "./Hero";
import Loader from "./Loader";
import Navbar from "./Navbar";
import Partners from "./Partners";
import Projects from "./Projects";
import Tagline from "./Tagline";

export default function AnimatedSite() {
  const containerRef = useRef(null);
  useSiteAnimations(containerRef);

  return (
    <div ref={containerRef}>
      <Cursor />
      <Loader />
      <Navbar />
      <Hero />
      <BrandVideo />
      <Tagline />
      <Projects />
      <Expertise />
      <Partners />
      <ContactCta />
      <Footer />
    </div>
  );
}
