import "./WhyChooseUs.css";

const reasons = [
  {
    icon: "✨",
    title: "Creative Design",
    text: "Fresh and modern designs made to make your brand stand out.",
  },
  {
    icon: "⚡",
    title: "Fast & Secure",
    text: "Quick loading websites built with clean code and good security.",
  },
  {
    icon: "📱",
    title: "Fully Responsive",
    text: "Your website looks perfect on mobile, tablet and desktop.",
  },
  {
    icon: "📈",
    title: "SEO Friendly",
    text: "Built to help search engines find and rank your website.",
  },
  {
    icon: "💰",
    title: "Affordable Pricing",
    text: "Clear and fair prices with no hidden charges.",
  },
  {
    icon: "🤝",
    title: "Friendly Support",
    text: "We stay with you after launch and answer your questions.",
  },
];

function WhyChooseUs() {
  return (
    <section id="why" className="why">
      <div className="container">
        <div className="why-head">
          <span className="section-label">Why Choose Us</span>
          <h2>Why Clients Trust Us</h2>
          <p>
            We focus on quality, speed and honest work, so you get a website you
            can be proud of.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((item) => (
            <div className="why-card" key={item.title}>
              <div className="why-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;