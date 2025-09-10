import React from "react";
import "../styles/pricing.css";

const Pricing = () => {
  const plans = [
    { title: "Free", price: "$0", features: ["Basic Tasks", "1 Project"] },
    { title: "Pro", price: "$9/mo", features: ["Unlimited Projects", "Team Access"] },
    { title: "Enterprise", price: "$29/mo", features: ["Advanced Reports", "Priority Support"] },
  ];

  return (
    <section id="pricing" className="pricing">
      <h2>Pricing Plans</h2>
      <div className="pricing-cards">
        {plans.map((plan, i) => (
          <div key={i} className="pricing-card">
            <h3>{plan.title}</h3>
            <h4>{plan.price}</h4>
            <ul>
              {plan.features.map((f, j) => <li key={j}>{f}</li>)}
            </ul>
            <button>Choose Plan</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
