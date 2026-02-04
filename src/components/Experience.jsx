import "../styles/experience.css";

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="experience-wrapper">

        {/* LEFT */}
        <div className="experience-left">
          <h2>Experience &<br />Appointments</h2>

          <p>
            A timeline of my academic and research journey, contributing to
            institutions of excellence.
          </p>

          <a href="#" className="download-cv">
            Download Full CV →
          </a>
        </div>

        {/* RIGHT */}
        <div className="experience-right">
          <div className="timeline">

            {/* ITEM 1 */}
            <div className="timeline-item">
              <span className="dot"></span>

              <div className="content">
                <h3>Associate Professor</h3>
                <span className="place">
                  🏛 Department of Computer Engineering, Tech University
                </span>
                <p>
                  Leading the Wireless Networks Research Lab. Teaching graduate
                  courses in Advanced Computer Networks and Wireless
                  Communication.
                </p>
              </div>

              <span className="time">2019 – Present</span>
            </div>

            {/* ITEM 2 */}
            <div className="timeline-item">
              <span className="dot"></span>

              <div className="content">
                <h3>Assistant Professor</h3>
                <span className="place">
                  🏛 Institute of Technology & Science
                </span>
                <p>
                  Conducted research on 4G/LTE performance optimization.
                  Supervised 10+ M.Tech theses.
                </p>
              </div>

              <span className="time">2014 – 2019</span>
            </div>

            {/* ITEM 3 */}
            <div className="timeline-item">
              <span className="dot"></span>

              <div className="content">
                <h3>Post-Doctoral Researcher</h3>
                <span className="place">🏛 KAIST, South Korea</span>
                <p>
                  Focus: Energy-efficient MAC protocols for IoT. Published
                  3 SCI papers during the tenure.
                </p>
              </div>

              <span className="time">2012 – 2014</span>
            </div>

            {/* ITEM 4 */}
            <div className="timeline-item">
              <span className="dot"></span>

              <div className="content">
                <h3>Research Assistant</h3>
                <span className="place">🏛 National Research Lab</span>
                <p>
                  Assisted in the development of secure routing protocols for
                  ad-hoc networks.
                </p>
              </div>

              <span className="time">2008 – 2012</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
