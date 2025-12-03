import React from "react";

const CtaSection = () => {
  return (
    <div className="bg-light border-top border-bottom border-white py-5">
      <div className="container d-flex flex-column flex-md-row align-items-center justify-content-between">
        <p className="mb-3 mb-md-0 fs-5 w-75 fw-semibold text-center text-md-start">
          Your future in IT begins here. Explore our courses. The possibilities
          are endless, and your success story awaits.
        </p>

        <a
          href="#courses"
          className="btn btn-primary d-flex align-items-center"
          style={{ backgroundColor: "#6CA6CD" }}
        >
          Browse Our Courses <span className="ms-2">→</span>
        </a>
      </div>
    </div>
  );
};

export default CtaSection;
