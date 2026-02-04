import "../styles/education.css";

export default function Education() {
  return (
    <section className="education" id="education">
      <div className="education-wrapper">

        {/* LEFT */}
        <div className="education-left">
          <h2>Education</h2>
          <p>
            My academic foundation was built at world-renowned institutions,
            focusing on the core principles of telecommunications and computer
            systems.
          </p>
        </div>

        {/* RIGHT */}
        <div className="education-right">

          {/* ITEM 1 */}
          <div className="edu-item">
            <div className="edu-icon">🎓</div>

            <div className="edu-content">
              <h3>Ph.D. in Computer Engineering</h3>
              <h4>Korea Advanced Institute of Science and Technology (KAIST)</h4>

              <div className="edu-meta">
                <span>📍 Daejeon, South Korea</span>
                <span className="edu-line"></span>
                <span>
                  Thesis: Scalable Routing Protocols for Named Data Networking
                  in IoT Environments
                </span>
              </div>
            </div>

            <span className="edu-time">2008 – 2012</span>
          </div>

          {/* ITEM 2 */}
          <div className="edu-item">
            <div className="edu-icon">🎓</div>

            <div className="edu-content">
              <h3>M.S. in Wireless Communications</h3>
              <h4>Seoul National University</h4>

              <div className="edu-meta">
                <span>📍 Seoul, South Korea</span>
                <span className="edu-line"></span>
                <span>
                  Thesis: Performance Analysis of MIMO Systems
                </span>
              </div>
            </div>

            <span className="edu-time">2006 – 2008</span>
          </div>

          {/* ITEM 3 */}
          <div className="edu-item">
            <div className="edu-icon">🎓</div>

            <div className="edu-content">
              <h3>B.S. in Electronics Engineering</h3>
              <h4>Tech Institute of Engineering</h4>

              <div className="edu-meta">
                <span>📍 City, Country</span>
                <span className="edu-line"></span>
                <span>Gold Medalist | GPA: 3.9 / 4.0</span>
              </div>
            </div>

            <span className="edu-time">2002 – 2006</span>
          </div>

        </div>
      </div>
    </section>
  );
}
