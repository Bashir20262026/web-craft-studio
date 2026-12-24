import "./About.css";
import aboutImg from "../assets/web-craft-studio-about.webp";

const points = [
  "Modern & Clean Design",
  "Fast Performance",
  "Mobile Friendly",
  "On-Time Delivery",
];

function About() {
  return (
    <section id="about" className="about">
      <div className="container about-inner">
        <div className="about-visual">
          <img
            src={aboutImg}
            alt="Web Craft Studio workspace"
            className="about-img"
          />
          <span className="about-badge">Trusted by Clients</span>
        </div>

        <div className="about-text">
          <span className="section-label">About Us</span>
          <h2>We Turn Ideas Into Powerful Websites</h2>
          <p>
            Web Craft Studio is a web design and development agency. We help
            businesses build a strong online presence with websites that look
            great and work perfectly on every device.
          </p>
          <p>
            Our team combines creative design with clean code, so your website
            is not only beautiful but also fast, secure and ready to grow with
            your business.
          </p>

          <ul className="about-points">
            {points.map((point) => (
              <li key={point}>
                <span>✓</span> {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
