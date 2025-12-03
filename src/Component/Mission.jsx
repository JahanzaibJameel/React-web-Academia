    import React from "react";
import missionImg from "../assets/Rectangle1395.png";

export default function Mission() {
  return (
    <section
      className="mission-section text-center text-white d-flex align-items-center"
      style={{ backgroundImage: `url(${missionImg})` }}
    >
      <div className="overlay"></div>
      <div className="container position-relative">
        <h2 className="fw-bold mb-3  ">Our Mission</h2>
        <p className="lead mx-auto" style={{ maxWidth: "800px" }}>
          Our mission is to empower individuals with the knowledge, skills, and
          confidence to thrive in the ever-evolving world of technology. We are
          dedicated to providing high-quality IT education that combines
          cutting-edge curriculum, industry expertise, and hands-on experience.
        </p>
      </div>
    </section>
  );
}
