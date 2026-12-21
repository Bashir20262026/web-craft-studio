
import "./Pricing.css";

const plans = [
  {
    name: "Basic",
    price: "$19",
    note: "Perfect for small businesses",
    features: [
      "Up to 3 pages",
      "Mobile responsive design",
      "Contact information",
      "Basic SEO setup",
      "7 days support",
    ],
    popular: false,
  },
  {
    name: "Standard",
    price: "$29",
    note: "For growing businesses",
    features: [
      "Up to 5 pages",
      "Modern custom design",
      "Contact form",
      "Google Maps integration",
      "15 days support",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "$45",
    note: "For professional websites",
    features: [
      "Up to 7 pages",
      "Premium website design",
      "Contact form and WhatsApp",
      "Basic SEO setup",
      "30 days support",
    ],
    popular: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <div className="pricing-head">
          <span className="section-label">Pricing Plans</span>
          <h2>Choose Your Plan</h2>
          <p>
            Affordable website packages for businesses.
            Choose the plan that fits your needs.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <div
              className={plan.popular ? "plan-card popular" : "plan-card"}
              key={plan.name}
            >
              {plan.popular && (
                <span className="plan-badge">Most Popular</span>
              )}

              <h3>{plan.name}</h3>
              <p className="plan-note">{plan.note}</p>
              <div className="plan-price">{plan.price}</div>

              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <span>✓</span> {feature}
                  </li>
                ))}
              </ul>

              <a href="#contact" className="plan-btn">
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
