import "../styles/contact.css";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-wrapper">

        {/* LEFT CONTENT */}
        <div className="contact-left">
          <span className="contact-badge">GET IN TOUCH</span>

          <h2>
            Let's Collaborate on
            <br />
            Future Technologies
          </h2>

          <p>
            I am always open to discussing new research opportunities,
            industrial collaborations, and speaking engagements. Whether you
            are a student, a fellow researcher, or an industry partner, feel
            free to reach out.
          </p>

          <div className="contact-info">
            <div className="info-item">
              <span className="icon">✉️</span>
              <div>
                <small>Email for Academic Inquiries</small>
                <strong>alex.sterling@tech-univ.edu</strong>
              </div>
            </div>

            <div className="info-item">
              <span className="icon">📍</span>
              <div>
                <small>Office Location</small>
                <strong>
                  Room 402, Engineering Building, Tech University
                </strong>
              </div>
            </div>
          </div>

          <div className="socials">
            <a href="#">in</a>
            <a href="#">𝕏</a>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="contact-form">
          <h3>Send a Message</h3>

          <form>
            <div className="form-row">
              <div>
                <label>Name</label>
                <input type="text" placeholder="John Doe" />
              </div>

              <div>
                <label>Email</label>
                <input type="email" placeholder="john@example.com" />
              </div>
            </div>

            <div>
              <label>Subject</label>
              <select>
                <option>Research Collaboration</option>
                <option>Speaking Engagement</option>
                <option>Student Inquiry</option>
                <option>Industry Partnership</option>
              </select>
            </div>

            <div>
              <label>Message</label>
              <textarea
                rows="5"
                placeholder="Briefly describe your inquiry..."
              ></textarea>
            </div>

            <button type="submit">Send Message</button>
          </form>
        </div>

      </div>
    </section>
  );
}
