import "./Testimonials.css";

const reviews = [
  {
    initials: "AK",
    name: "Ali Khan",
    role: "Business Owner",
    text: "Web Craft Studio built our website on time and it looks amazing. Our customers love it.",
  },
  {
    initials: "SA",
    name: "Sara Ahmed",
    role: "Online Store Owner",
    text: "Very professional team. They understood exactly what we needed and delivered more than we expected.",
  },
  {
    initials: "UR",
    name: "Usman Raza",
    role: "Startup Founder",
    text: "Fast, friendly and creative. Our new website helped us get more clients in the first month.",
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="testimonials-head">
          <span className="section-label">Testimonials</span>
          <h2>What Our Clients Say</h2>
          <p>
            Do not just take our word for it. Here is what some of our clients
            think about working with us.
          </p>
        </div>

        <div className="testimonials-grid">
          {reviews.map((item) => (
            <div className="review-card" key={item.name}>
              <div className="stars">★★★★★</div>
              <p className="review-text">"{item.text}"</p>

              <div className="review-person">
                <div className="avatar">{item.initials}</div>
                <div>
                 <h3>{item.name}</h3>
                  <span>{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
