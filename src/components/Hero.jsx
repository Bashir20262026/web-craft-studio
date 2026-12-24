import "./Hero.css";
import heroImg from "../assets/home-optimized-50kb.webp";

const stats = [
  { number: "150+", label: "Projects Completed" },
  { number: "100+", label: "Happy Clients" },
  { number: "5+", label: "Years Experience" },
];

const heroStyle = {
  backgroundImage:
    "linear-gradient(90deg, rgba(15,23,42,0.96) 0%, rgba(15,23,42,0.88) 40%, rgba(15,23,42,0.35) 75%, rgba(15,23,42,0.1) 100%), url(" +
    heroImg +
    ")",
  backgroundSize: "cover",
  backgroundPosition: "center right",
  padding: "130px 0 140px",
};

function Hero() {
  return (
    <section id="home" className="hero" style={heroStyle}>
      <div
        className="container hero-inner"
        style={{ gridTemplateColumns: "1fr" }}
      >
        <div className="hero-text" style={{ maxWidth: "620px" }}>
          <span className="hero-badge">Web Design & Development Agency</span>
   <h1>
  Professional Web Design Agency for
  <span> Growing Businesses</span>
</h1>
          <p>
            Web Craft Studio builds fast, modern and beautiful websites that
            turn visitors into customers. From design to launch, we take care
            of everything.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">
              Get a Free Quote
            </a>
            <a href="#portfolio" className="btn btn-outline">
              View Our Work
            </a>
          </div>

          <div className="hero-stats">
            {stats.map((item) => (
              <div key={item.label}>
               <p className="hero-stat-number">{item.number}</p>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
