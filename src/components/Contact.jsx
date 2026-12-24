
import { useState } from "react";
import "./Contact.css";

const WHATSAPP_NUMBER = "923239014889";

const info = [
  { icon: "📞", title: "Call Us", text: "0323 9014889" },
  { icon: "📍", title: "Our Location", text: "Multan, Punjab, Pakistan" },
  { icon: "🕒", title: "Working Hours", text: "Mon - Sat: 9:00 AM - 6:00 PM" },
];

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const text =
      "Hello Web Craft Studio,\n\n" +
      "Name: " + form.name + "\n" +
      "Phone: " + (form.phone || "-") + "\n" +
      "Service: " + (form.service || "-") + "\n\n" +
      "Message: " + form.message;

    const url =
      "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);

    window.open(url, "_blank");
    setSent(true);
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-head">
          <span className="section-label">Contact Us</span>
          <h2>Let's Build Your Website</h2>
          <p>
            Tell us about your project and we will get back to you with a free
            quote.
          </p>
        </div>

        <div className="contact-inner">
          <div className="contact-info">
            {info.map((item) => (
              <div className="info-card" key={item.title}>
                <div className="info-icon">{item.icon}</div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="contact-form-box">
            {sent ? (
              <div className="thank-you">
                <h3>Almost Done!</h3>
                <p>
                  WhatsApp has opened with your message. Please press Send in
                  WhatsApp so we can receive it.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <input
                    type="text"
                    name="name"
                    aria-label="Your Name"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <input
                    type="tel"
                    name="phone"
                    aria-label="Phone Number"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={handleChange}
                  />
                  <select
                    name="service"
                    aria-label="Select a Service"
                    value={form.service}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                      Select a Service
                    </option>
                    <option>Website Design</option>
                    <option>Website Development</option>
                    <option>WordPress Development</option>
                    <option>E-commerce Website</option>
                    <option>UI/UX Design</option>
                    <option>SEO Services</option>
                    <option>Other</option>
                  </select>
                </div>

                <textarea
                  rows="5"
                  name="message"
                  aria-label="Project Message"
                  placeholder="Tell us about your project"
                  value={form.message}
                  onChange={handleChange}
                  required
                ></textarea>

                <button type="submit" className="btn btn-primary">
                  Send on WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
