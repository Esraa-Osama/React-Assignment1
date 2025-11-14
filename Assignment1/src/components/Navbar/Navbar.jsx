import { useEffect } from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  useEffect(() => {
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", function () {
      if (window.scrollY > 0) {
        navbar.classList.add("small-navbar");
      } else {
        navbar.classList.remove("small-navbar");
      }
    });
  }, []);

  return (
    <nav className="navbar navbar-expand-lg text-white position-fixed top-0 start-0 end-0 z-1">
      <div className="container">
        <NavLink className="navbar-brand fs-2 fw-bold" to={""}>
          START FRAMEWORK
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNavDropdown"
        >
          <ul className="navbar-nav column-gap-3">
            <li className="nav-item">
              <NavLink
                className="nav-link fs-6 fw-bold"
                aria-current="page"
                to={"/about"}
              >
                ABOUT
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fs-6 fw-bold" to={"/portfolio"}>
                PORTFOLIO
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fs-6 fw-bold" to={"/contact"}>
                CONTACT
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
