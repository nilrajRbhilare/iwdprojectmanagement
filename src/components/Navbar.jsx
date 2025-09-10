import React from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">IWD-PEOPLEDESK</div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><a href="#features">Features</a></li>
        <li><a href="#pricing">Pricing</a></li>
      </ul>
      <div className="login-signup">
        <Link to="/login" className="login-btn">Login/SignUp</Link>
      </div>
    </nav>
  );
};

export default Navbar;
