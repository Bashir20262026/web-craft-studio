import "./Portfolio.css";

const projects = [
  {
    icon: "🏢",
    category: "Business",
    title: "Corporate Website",
    text: "A professional company website that builds trust with clients.",
    tags: ["Responsive", "Fast", "SEO"],
    color: "c1",
  },
  {
    icon: "🛒",
    category: "E-commerce",
    title: "Online Store",
    text: "A complete online shop with products, cart and easy checkout.",
    tags: ["Store", "Secure", "Responsive"],
    color: "c2",
  },
  {
    icon: "🍽️",
    category: "Restaurant",
    title: "Restaurant Website",
    text: "A tasty website with menu, offers and table booking.",
    tags: ["Menu", "Booking", "Fast"],
    color: "c3",
  },
  {
    icon: "🏠",
    category: "Real Estate",
    title: "Property Portal",
    text: "A listing website where visitors can search and view properties.",
    tags: ["Listings", "Search", "Responsive"],
    color: "c4",
  },
  {
    icon: "🎓",
    category: "Education",
    title: "Learning Platform",
    text: "An easy-to-use website for courses, lessons and students.",
    tags: ["Courses", "Clean", "Fast"],
    color: "c5",
  },
  {
    icon: "👤",
    category: "Personal",
    title: "Portfolio Website",
    text: "A stylish personal website to show your skills and work.",
    tags: ["Creative", "Modern", "SEO"],
    color: "c6",
  },
];

function Portfolio() {
  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <div className="portfolio-head">
          <span className="section-label">Our Portfolio</span>
          <h2>Our Recent Work</h2>
          <p>
            A look at some of the websites we have designed and built for our
            clients.
          </p>
        </div>

        <div className="portfolio-grid">
          {projects.map((item) => (
            <div className="project-card" key={item.title}>
              <div className={"project-icon " + item.color}>{item.icon}</div>
              <span className="project-category">{item.category}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className="project-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;