import "./Services.css";

const services = [
  {
    icon: "🎨",
    title: "Website Design",
    text: "Beautiful, modern designs that match your brand and attract visitors.",
  },
  {
    icon: "💻",
    title: "Website Development",
    text: "Fast and secure websites built with clean and modern code.",
  },
  {
    icon: "📝",
    title: "WordPress Development",
    text: "Easy-to-manage WordPress websites with custom themes and plugins.",
  },
  {
    icon: "🛒",
    title: "E-commerce Websites",
    text: "Online stores that make it simple for customers to buy from you.",
  },
  {
    icon: "✏️",
    title: "UI/UX Design",
    text: "User-friendly layouts that give your visitors a smooth experience.",
  },
  {
    icon: "🔍",
    title: "SEO Services",
    text: "Help your website rank higher and be found on search engines.",
  },
  {
    icon: "🛠️",
    title: "Website Maintenance",
    text: "Regular updates, backups and support to keep your site running well.",
  },
  {
    icon: "⚙️",
    title: "Custom Web Solutions",
    text: "Tailor-made web applications built around your business needs.",
  },
];

function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="services-head">
          <span className="section-label">Our Services</span>
          <h2>What We Offer</h2>
          <p>
            Everything you need to build, launch and grow your business online,
            all in one place.
          </p>
        </div>

        <div className="services-grid">
          {services.map((item) => (
            <div className="service-card" key={item.title}>
              <div className="service-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;