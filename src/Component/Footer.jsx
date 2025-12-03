import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold " style={{ color: "#6CA6CD" }}>
              Academia
            </h5>
            <p style={{ fontSize: "14px" }} className="w-75">
              Welcome to academia, a dynamic technology solutions provider with
              a mission to empower businesses and individuals with cutting-edge
              technology solutions.
            </p>
          </div>

          <div className="col-md-2 mb-4 ">
            <h6 className="fw-bold">Quick Links</h6>
            <ul className="list-unstyled">
              <li>
                <a href="#home" className="text-light text-decoration-none">
                  Home
                </a>
              </li>
              <li>
                <a href="#courses" className="text-light text-decoration-none">
                  Courses
                </a>
              </li>
              <li>
                <a href="#about" className="text-light text-decoration-none">
                  About us
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-light text-decoration-none">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#faqs" className="text-light text-decoration-none">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-4 mb-4">
            <h6 className="fw-bold">Contact</h6>
            <p style={{ margin: "0px" }}>📍 Tripureshwor</p>
            <p style={{ margin: "0px" }}>📧 academia@gmail.com</p>
            <p style={{ margin: "0px" }}>
              📞 01-11345677 / 9841525263 <br /> / 984374444
            </p>
          </div>

          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">Join us on</h6>
            <div className="d-flex gap-3">
              <a href="#" className="text-light fs-5">
                <FaFacebookF />
              </a>
              <a href="#" className="text-light fs-5">
                <FaInstagram />
              </a>
              <a href="#" className="text-light fs-5">
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>

        <hr className="border-light" />
        <div className="text-left pb-3">
          <small>© 2077 Untitled UI. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
