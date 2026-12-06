import React from 'react';

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg border-bottom sticky-top"
      style={{ backgroundColor: '#FFF', height: '68px' }}
    >
      <div className="container d-flex align-items-center justify-content-between">
        {/* Brand Logo */}
        <a className="navbar-brand m-0 p-0" href="/">
          <img
            src="media/logo.svg"
            style={{ width: '130px' }}
            alt="Zerodha Logo"
          />
        </a>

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
              <a className="nav-link text-muted" href="/signup">
                Signup
              </a>
            </li>
            <li className="nav-item mx-3">
              <a className="nav-link text-muted" href="/about">
                About
              </a>
            </li>
            <li className="nav-item mx-3">
              <a className="nav-link text-muted" href="/product">
                Products
              </a>
            </li>
            <li className="nav-item mx-3">
              <a className="nav-link text-muted" href="/pricing">
                Pricing
              </a>
            </li>
            <li className="nav-item mx-3">
              <a className="nav-link text-muted" href="/support">
                Support
              </a>
            </li>
            <li className="nav-item ms-3">
              <a className="nav-link text-dark" href="#menu" aria-label="Menu">
                <i className="fa-solid fa-bars fs-5"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
