import React from "react";
import "../styles/hero.css";

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1>Build. Manage. Succeed.</h1>
        <p>Your all-in-one project management platform.</p>
        <button className="cta-btn">Get Started</button>
      </div>
      <div className="hero-illustration">
        {/* <img src="https://via.placeholder.com/400x250" alt="illustration" /> */}
      </div>
    </section>
  );
};

export default Hero;
