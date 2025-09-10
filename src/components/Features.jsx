import React from "react";
import "../styles/features.css";

const Features = () => {
  const features = [
    { title: "Task Management", desc: "Organize and track tasks efficiently." },
    { title: "Calendar", desc: "Plan schedules and deadlines." },
    { title: "Reports", desc: "Generate insights for better decisions." },
  ];

  return (
    <section id="features" className="features">
      <h2>Features</h2>
      <div className="feature-cards">
        {features.map((f, i) => (
          <div key={i} className="feature-card">
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
