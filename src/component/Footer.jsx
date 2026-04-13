import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <section className="footer">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <div className="footer-left">
              <h2 className="fs-1 fw-bold">Work Process</h2>
              <div>
                <p className="my-4 text-secondary">
                  Driven by design and powered by code, I create digital
                  <br></br> interfaces that feel intuitive and perform
                  seamlessly.<br></br> Every layout, animation, and component is
                  crafted with<br></br> intention — merging usability with
                  visual clarity,
                </p>
                <p className="text-secondary">
                  I blend clean design with efficient code to build<br></br>{" "}
                  engaging, user-friendly web experiences that stand out.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="footer-right">
              <div className="row">
                <div className="col-md-6">
                  <div className="footer-card my-3 py-4 px-4 rounded-3">
                    <div className="icon p-3 fs-3 rounded-2">
                      <i class="fa-solid fa-clipboard-list"></i>
                    </div>
                    <p className="py-4 m-0 fs-4 fw-medium">1. Research</p>
                    <p className="text-secondary">
                      Design meets function in every pixel, blending clarity
                      with intuitive motion.
                    </p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="footer-card my-5 py-4 px-4 rounded-3">
                    <div className="icon p-3 fs-3 rounded-2">
                      <i class="fa-solid fa-chart-line"></i>
                    </div>
                    <p className="py-4 m-0 fs-4 fw-medium">2. Analyze</p>
                    <p className="text-secondary">
                      Crafting clean, thoughtful interfaces where form flows seamlessly into function and clarity.
                    </p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="footer-card py-4 px-4 rounded-3">
                    <div className="icon p-3 fs-3 rounded-2">
                      <i class="fa-solid fa-pen"></i>
                    </div>
                    <p className="py-4 m-0 fs-4 fw-medium">3. Design</p>
                    <p className="text-secondary">
                      I design seamless digital experiences with precision, purpose, and a touch of elegance.
                    </p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="footer-card my-3 py-4 px-4 rounded-3">
                    <div className="icon p-3 fs-3 rounded-2">
                      <i class="fa-solid fa-rocket"></i>
                    </div>
                    <p className="py-4 m-0 fs-4 fw-medium">4. Launch</p>
                    <p className="text-secondary">
                     I craft digital products where thoughtful design meets performance-driven, responsive development.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;