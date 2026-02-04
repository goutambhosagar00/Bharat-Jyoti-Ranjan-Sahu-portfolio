import "../styles/about.css";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-wrapper">

        {/* LEFT CONTENT */}
        <div className="about-left">
          <span className="section-badge">ABOUT ME</span>

          <h2>
            Bridging theoretical foundations
            <br />
            with practical network
            <br />
            innovations.
          </h2>

          <p>
            I am an Associate Professor in the Department of Computer
            Engineering at Tech University, specializing in next-generation
            wireless communication systems.
          </p>

          <p>
            With a Ph.D. focused on Named Data Networking (NDN) and 5G
            architectures, my research aims to solve critical scalability and
            latency challenges in the IoT era. Over the past decade, I have
            collaborated with industry leaders and academic institutions
            globally to define standards for future networks.
          </p>

          <p>
            My philosophy combines rigorous mathematical modeling with
            real-world testbed implementation, ensuring that theoretical
            advancements translate into tangible technology.
          </p>
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-right">
          <h3>Academic Highlights</h3>

          <ul className="highlights">
            <li>
              <span className="icon">🎓</span>
              <div>
                <strong>Post-Doctoral Research</strong>
                <p>
                  Korea Advanced Institute of Science and Technology (KAIST),
                  South Korea
                </p>
              </div>
            </li>

            <li>
              <span className="icon">📘</span>
              <div>
                <strong>40+ SCI/Scopus Publications</strong>
                <p>
                  Published in top-tier IEEE Transactions and Elsevier journals.
                </p>
              </div>
            </li>

            <li>
              <span className="icon">👥</span>
              <div>
                <strong>Research Supervision</strong>
                <p>
                  Mentored 5 Ph.D. scholars and 20+ Master's thesis students.
                </p>
              </div>
            </li>

            <li>
              <span className="icon">🌍</span>
              <div>
                <strong>Global Collaboration</strong>
                <p>
                  Active joint research with labs in USA, Germany, and
                  Singapore.
                </p>
              </div>
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
}
