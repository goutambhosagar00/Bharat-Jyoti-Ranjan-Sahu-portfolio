import "../styles/hero.css";
import profile from "../assets/profile.jpg";

export default function Hero() {
  return (
    <section className="hero">
      {/* LEFT */}
      <div className="hero-left">
        <span className="badge">● Open for Research Collaboration</span>

        <h1>
          Dr. Bharat Jyoti Ranjan Sahu <span>Ph.D.</span>
        </h1>

        <h3>
          Associate Professor & Researcher
          <br />
          <strong>Computer Engineering & Wireless Networks</strong>
        </h3>

        <p>
          Advancing the future of connectivity through rigorous research in
          5G/6G protocols, IoT ecosystems, and intelligent network architectures.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">View Publications →</button>
          <button className="secondary-btn">Contact / Collaborate ✉</button>
        </div>

        <div className="hero-stats">
          <div>
            <h2>15+</h2>
            <span>Years Exp.</span>
          </div>
          <div>
            <h2>40+</h2>
            <span>Publications</span>
          </div>
          <div>
            <h2>1.2k</h2>
            <span>Citations</span>
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="hero-right">
        <img src={profile} alt="profile" />
        {/* <div className="floating-card">
          <strong>LATEST PAPER</strong>
          <p>Performance Analysis of NOMA...</p>
        </div> */}
      </div>
    </section>
  );
}
