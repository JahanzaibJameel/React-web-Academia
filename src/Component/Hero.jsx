import React from "react";
import heroImg from "../assets/image62.png";
export default function Hero() {
  return (
    <header className="hero" style={{ backgroundImage: `url(${heroImg})` }}>
      <div className="overlay"></div>
      <div className="container h-100">
        <div className="row h-100 align-items-center">
          <div className="col-md-7">
            <div className="hero-content">
              <h5 className="hello">Hello !</h5>
              <h1 className="display">
                We Are <span className="academy">Academia</span>
              </h1>
              <p className="subtitle">Where IT Dreams Becomes Reality</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}