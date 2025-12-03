import React from "react";
import { FaFacebook, FaTwitter, FaGithub, FaLinkedin } from "react-icons/fa";
import jasonImg from "../assets/jasonImg.png";
import emilyImg from "../assets/emilyImg.png";
import jasonImg2 from "../assets/jasonImg2.png";

export default function Team() {
  return (
    <section className="team-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Meet Our Team Of Expertise</h2>
          <p className="text-muted w-50 text-center m-auto">
            At Krafters School, we take pride in our team of expert instructors
            who possess extensive industry experience and deep knowledge in
            their respective fields.
          </p>
        </div>

        <div className="row align-items-center mb-5">
          <div className="col-md-4 text-center">
            <img
              src={jasonImg}
              alt="Jason"
              className="img-fluid rounded shadow"
            />
          </div>
          <div className="col-md-8 bg-light p-4 rounded">
            <h5 className="fw-bold">Jason Anderson</h5>
            <p className="text-dark mb-1">React Instructor</p>
            <p>
              Jason Anderson, a highly accomplished professional in the field of
              software development. With a master's degree in Computer Science
              from XYZ University, he brings a wealth of expertise and industry
              experience to our Academy. Professor Anderson's practical
              knowledge, successful projects, and insightful research
              contributions make him an invaluable asset in guiding aspiring IT
              professionals towards success.
            </p>
            <p className="fw-bold mb-1">Industry Experience</p>
            <p>
              With his background as a senior software engineer at a leading
              tech company, Professor Anderson brings a wealth of practical
              industry experience to the classroom.
            </p>
            <div className="d-flex gap-3">
              <a href="#">
                <FaFacebook />
              </a>
              <a href="#">
                <FaTwitter />
              </a>
              <a href="#">
                <FaGithub />
              </a>
              <a href="#">
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        <div className="row align-items-center flex-md-row-reverse mb-5">
          <div className="col-md-4 text-center">
            <img
              src={emilyImg}
              alt="Emily"
              className="img-fluid rounded shadow"
            />
          </div>
          <div className="col-md-8 bg-light p-4 rounded">
            <h5 className="fw-bold">Emily Watson</h5>
            <p className="text-dark mb-1">UI/UX Instructor</p>
            <p>
              Emily Watson, a highly accomplished professional in the field of
              UI/UX design. With a master's degree in Computer Science from XYZ
              University, she brings creativity, practical design skills, and
              user-centered approaches to our Academy. Her innovative methods
              and successful design projects make her a valuable mentor for
              aspiring designers.
            </p>
            <p className="fw-bold mb-1">Industry Experience</p>
            <p>
              With her background as a senior UI/UX designer at a leading
              company, Emily brings real-world knowledge and practical design
              expertise to the classroom.
            </p>
            {/* Social Icons */}
            <div className="d-flex gap-3">
              <a href="#">
                <FaFacebook />
              </a>
              <a href="#">
                <FaTwitter />
              </a>
              <a href="#">
                <FaGithub />
              </a>
              <a href="#">
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        <div className="row align-items-center mb-5">
          <div className="col-md-4 text-center">
            <img
              src={jasonImg2}
              alt="Jason"
              className="img-fluid rounded shadow"
            />
          </div>
          <div className="col-md-8 bg-light p-4 rounded">
            <h5 className="fw-bold">Erica Ha</h5>
            <p className="text-dark mb-1">Salesforce Instructor</p>
            <p>
              Jason Anderson, a highly accomplished professional in the field of
              software development. With a master's degree in Computer Science
              from XYZ University, he brings a wealth of expertise and industry
              experience to our Academy. Professor Anderson's practical
              knowledge, successful projects, and insightful research
              contributions make him an invaluable asset in guiding aspiring IT
              professionals towards success.
            </p>
            <p className="fw-bold mb-1">Industry Experience</p>
            <p>
              With his background as a senior software engineer at a leading
              tech company, Professor Anderson brings a wealth of practical
              industry experience to the classroom.
            </p>
            <div className="d-flex gap-3">
              <a href="#">
                <FaFacebook />
              </a>
              <a href="#">
                <FaTwitter />
              </a>
              <a href="#">
                <FaGithub />
              </a>
              <a href="#">
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
