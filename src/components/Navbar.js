import { Link } from "react-router-dom";
import { FaLinkedin, FaFacebook, FaInstagram, FaEnvelope } from "react-icons/fa";

function Navbar() {
  return (
    <>
      {/* TOP INFO BAR */}
      <div
        className="d-flex justify-content-center align-items-center text-white px-3"
        style={{
          height: "50px",
          background: "linear-gradient(90deg, #1e3c72, #2a5298)", // blue gradient
          fontSize: "0.9rem",
          gap: "2rem",
        }}
      >
        {/* Emails */}
        <div className="d-flex gap-3 align-items-center">
          <a
            href="mailto:info@bentechhub.co.za"
            className="d-flex align-items-center gap-1 text-white text-decoration-none"
            style={{ transition: "color 0.3s" }}
          >
            <FaEnvelope /> info
          </a>
          <a
            href="mailto:support@bentechhub.co.za"
            className="d-flex align-items-center gap-1 text-white text-decoration-none"
            style={{ transition: "color 0.3s" }}
          >
            <FaEnvelope /> support
          </a>
          <a
            href="mailto:admin@bentechhub.co.za"
            className="d-flex align-items-center gap-1 text-white text-decoration-none"
            style={{ transition: "color 0.3s" }}
          >
            <FaEnvelope /> admin
          </a>
        </div>

        {/* Social Icons */}
        <div className="d-flex gap-3 align-items-center">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white"
            style={{ fontSize: "1.1rem", transition: "color 0.3s" }}
          >
            <FaLinkedin />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white"
            style={{ fontSize: "1.1rem", transition: "color 0.3s" }}
          >
            <FaFacebook />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white"
            style={{ fontSize: "1.1rem", transition: "color 0.3s" }}
          >
            <FaInstagram />
          </a>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold text-dark" to="/">BenTechHub</Link>
          <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="nav">
            <ul className="navbar-nav ms-auto">
              {["Home", "Services", "Academy", "Talent", "About"].map((page) => (
                <li key={page} className="nav-item">
                  <Link className="nav-link text-dark" to={`/${page === "Home" ? "" : page.toLowerCase()}`}>
                    {page}
                  </Link>
                </li>
              ))}
              <li className="nav-item">
                <Link className="btn btn-info text-dark ms-3" to="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;