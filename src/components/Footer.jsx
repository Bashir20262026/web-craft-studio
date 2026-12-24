
import "./Footer.css";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Pricing", href: "#pricing" },
  { name: "Contact", href: "#contact" },
];

const serviceLinks = [
  "Website Design",
  "Website Development",
  "WordPress Development",
  "E-commerce Websites",
  "SEO Services",
];

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <a href="#home" className="logo">
            Web<span>Craft</span> Studio
          </a>
          <p className="footer-about">
            We design and build fast, modern and beautiful websites that help
            your business grow online.
          </p>
        </div>

        <div className="footer-col">
          <p className="footer-heading">Quick Links</p>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href}>{link.name}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <p className="footer-heading">Services</p>
          <ul>
            {serviceLinks.map((name) => (
              <li key={name}>
                <a href="#services">{name}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <p className="footer-heading">Contact</p>
          <ul>
            <li>0323 9014889</li>
            <li>Multan, Punjab, Pakistan</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© 2026 Web Craft Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
