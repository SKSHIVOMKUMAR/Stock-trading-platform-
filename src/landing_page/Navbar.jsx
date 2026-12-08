import React from 'react';
import {Link} from "react-router-dom";
function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg border-bottom sticky-top"
      style={{ backgroundColor: '#FFF', height: '68px' }}
    >
      <div className="container d-flex align-items-center justify-content-between">
        {/* Brand Logo */}
        <Link className="navbar-brand m-0 p-0" to="/home">
          <img
            src="media/logo.svg"
            style={{ width: '130px' }}
            alt="Zerodha Logo"
          />
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 d-flex align-items-center">
            <li className="nav-item mx-3">
              <Link className="nav-link text-muted" to="/signup">
                Signup
              </Link>
            </li>
            <li className="nav-item mx-3">
              <Link className="nav-link text-muted" to="/about">
                About
              </Link>
            </li>
            <li className="nav-item mx-3">
              <Link className="nav-link text-muted" to="/products">
                Products
              </Link>
            </li>
            <li className="nav-item mx-3">
              <Link className="nav-link text-muted" to="/pricing">
                Pricing
              </Link>
            </li>
            <li className="nav-item mx-3">
              <Link className="nav-link text-muted" to="/support">
                Support
              </Link>
            </li>
            <li className="nav-item ms-3">
              <Link className="nav-link text-dark" href="#menu" aria-label="Menu">
                <i className="fa-solid fa-bars fs-5"></i>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
