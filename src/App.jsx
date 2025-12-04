import React from "react";
import Hero from "./components/Hero";
import Manifesto from "./components/Manifesto";
import Offerings from "./components/Offerings";
import ToggleSection from "./components/ToggleSection";
import FooterSocials from "./components/FooterSocials";
import CustomCursor from "./components/CustomCursor";

export default function App() {
  return (
    <div className="bg-[#0b0b0b] text-white min-h-screen overflow-x-hidden">
      <CustomCursor />

      <Hero />
      <Manifesto />
      <Offerings />
      <ToggleSection />

      <FooterSocials />
    </div>
  );
}
