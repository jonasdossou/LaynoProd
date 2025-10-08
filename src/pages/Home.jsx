
// src/pages/Home.jsx
import { MajorEventsSection } from '../components/MajorEventsSection';
import React from "react";
import {HeroSection} from "../components/HeroSection.jsx";
import {AboutSection} from "../components/AboutSection.jsx";
import {EventsSection} from "../components/EventsSection.jsx";
import {SponsorsSection} from "../components/SponsorsSection.jsx";
import {ContactSection} from "../components/ContactSection.jsx";

function Home() {
  return (
    <>
      <section id="accueil">
        <HeroSection />
      </section>
      <section id="parcours">
        <AboutSection />
      </section>
      <section id="evenements">
        <EventsSection />
      </section>
      <section id="grands-evenements">
        <MajorEventsSection />
      </section>
      <section id="sponsors">
        <SponsorsSection />
      </section>
      <section id="contact">
        <ContactSection />
      </section>
    </>
  );
}

export default Home;