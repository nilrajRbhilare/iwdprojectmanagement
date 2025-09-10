import React from "react";
import "../styles/testimonials.css";

const Testimonials = () => {
  const testimonials = [
    { name: "Alice", text: "This tool boosted our team productivity!" },
    { name: "Bob", text: "The reports feature is a game changer." },
    { name: "Charlie", text: "Scheduling tasks has never been easier." },
  ];

  return (
    <section id="testimonials" className="testimonials">
      <h2>What Our Users Say</h2>
      <div className="testimonial-cards">
        {testimonials.map((t, i) => (
          <div key={i} className="testimonial-card">
            <p>"{t.text}"</p>
            <h4>- {t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
