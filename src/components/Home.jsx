import React from "react";
import { HeroSection } from "./components/HeroSection.jsx";
import { AboutSection } from "./components/AboutSection.jsx";
import { EventsSection } from "./components/EventsSection.jsx";
import { MajorEventsSection } from "./components/MajorEventsSection.jsx";
import { SponsorsSection } from "./components/SponsorsSection.jsx";
import { ContactSection } from "./components/ContactSection.jsx";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <EventsSection />
      <MajorEventsSection />
      <SponsorsSection />
      <ContactSection />
    </>
  );
}
