import React from "react";
import './Header.css'
import navLogo from "../assets/nav-logo.png";


const Header = () => {
  return (
    <header class="navbar navbar-expand-lg">
      <div class="container">
        <a href="#" class="navbar-brand d-flex align-items-center">
          <img src={navLogo} alt="Navbar Logo" style={{"width": '55px'}} />
          <p className="fw-bold mx-3" style={{"fontSize": '32px', 'marginTop': '12px'}}>Brookly</p>
        </a>

        <div class="navbar-collapse collapse justify-content-end">
          <ul class="navbar-nav">
            <li class="nav-item mx-3 py-1 px-2" id="nav-first-btn">
              <a href="#"class="nav-link fw-medium mx-1 text-light">{" "}Home{" "}</a>
            </li>
            <li class="nav-item py-1 px-2 mx-3 nav-btn">
              <a href="#" class="nav-link text-dark fw-medium ">{" "}About{" "}</a>
            </li>
            <li class="nav-item py-1 px-2 mx-3 nav-btn">
              <a href="#" class="nav-link text-dark fw-medium ">{" "}Process{" "}</a>
            </li>
            <li class="nav-item py-1 px-2 mx-3 nav-btn">
              <a href="#" class="nav-link text-dark fw-medium ">{" "}Portfolio{" "}</a>
            </li>
            <li class="nav-item py-1 px-2 mx-3 nav-btn">
              <a href="#" class="nav-link text-dark fw-medium ">{" "}Blog{" "}</a>
            </li>
            <li class="nav-item py-1 px-2 mx-3 nav-btn">
              <a href="#" class="nav-link text-dark fw-medium ">{" "}Services{" "}</a>
            </li>
            <li class="nav-item py-1 px-2 mx-3" id="nav-last-btn">
              <a href="#" class="nav-link text-light fw-bold ">{" "}Contact{" "}</a>
            </li>
          </ul>
        </div>

        <button
          class="btn navbar-toggler"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvas"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;