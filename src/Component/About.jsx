import React from "react";
import aboutImg from "../assets/image 63.png";

export default function About() {
  return (
    <section className="about-section py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <div className="p-4 rounded" style={{ backgroundColor: "#EFF4F8" }}>
              <h2 className="fw-bold mb-4">
                About <br /> Academia
              </h2>
              <p>
                Krafters School is a leading institute that offers a
                comprehensive range of IT-related courses, equipping students
                with the knowledge and skills necessary to excel in the
                ever-evolving digital landscape. With our exceptional expertise
                and unwavering commitment to excellence, we have become a
                trusted destination for aspiring IT professionals.
              </p>
              <p>
                Krafters School offers a diverse range of IT courses designed to
                meet the demands of today's digital world. Our curriculum is
                carefully crafted to provide students with the latest
                industry-relevant skills. Our hands-on approach, combined with
                practical projects and case studies,
              </p>
            </div>
          </div>

          <div className="col-md-6 mt-4 mt-md-0">
            <img
              src={aboutImg}
              alt="About Academia"
              className="img-fluid rounded shadow"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
