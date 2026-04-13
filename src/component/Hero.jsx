import React from "react";
import "./Hero.css";
import heroRight from "../assets/hero-right.png";
import heroLeft from "../assets/hero-left.png";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <div className="my-5">
              <h1 className="fs-1 fw-bolder">
                Hello, I’m <br></br> Brooklyn Gilbert
              </h1>
              <p className="mt-4 mb-5 fs-5 lh-lg">
                I'm a Freelance UI/UX Designer and Developer based in London,{" "}
                <br></br> England. I strives to build immersive and beautiful
                web applications <br></br> through carefully crafted code and
                user-centric design.
              </p>
              <a href="#"className="py-3 px-4 fw-medium text-light"id="hero-btn">Say Hello!</a>
              
              <div className="hero-work text-center">
                <ul className="d-flex p-0">
                  <li className="py-3 px-5">
                    <p className="fs-3 fw-bold">15 Y.</p>
                    <p className="text-secondary">Experience</p>
                  </li>
                  <li className="mx-1 py-3 px-5">
                    <p className="fs-3 fw-bold">250+</p>
                    <p className="text-secondary">Projects Completed</p>
                  </li>
                  <li className="py-3 px-5">
                    <p className="fs-3 fw-bold">58</p>
                    <p className="text-secondary">Happy Clients</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="my-5 text-center">
              <img
                src={heroRight}
                alt=""
                className="text-center"
                id="hero-right"
                style={{ width: "80%" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;