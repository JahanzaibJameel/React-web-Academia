import React from "react";
import Navbar from "./Component/Navbar";
import Hero from "./Component/Hero";
import About from "./Component/About";
import Mission from "./Component/Mission";
import Team from "./Component/Team";
import CtaSection from "./Component/CtaSection";
import Footer from "./Component/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Mission />
      <Team />
      <CtaSection />
      <Footer />
    </>
  );
}
