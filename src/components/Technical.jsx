import "../styles/technical.css";

export default function Technical() {
  return (
    <section className="technical" id="technical">
      <div className="technical-header">
        <h2>Technical Expertise</h2>
        <p>
          A comprehensive toolkit of technologies and methodologies I utilize
          in my research and teaching.
        </p>
      </div>

      <div className="technical-grid">
        {/* Core Competencies */}
        <div className="tech-card">
          <h3>Core Competencies</h3>
          <div className="tags">
            <span>Wireless Networks</span>
            <span>IoT Protocols</span>
            <span>5G/6G Architecture</span>
            <span>Named Data Networking</span>
            <span>Network Security</span>
            <span>Edge Computing</span>
          </div>
        </div>

        {/* Simulation & Tools */}
        <div className="tech-card">
          <h3>Simulation & Tools</h3>
          <div className="tags">
            <span>NS-3</span>
            <span>MATLAB</span>
            <span>OMNeT++</span>
            <span>Mininet</span>
            <span>Wireshark</span>
            <span>GNS3</span>
          </div>
        </div>

        {/* Programming */}
        <div className="tech-card">
          <h3>Programming</h3>
          <div className="tags">
            <span>C++</span>
            <span>Python</span>
            <span>Go</span>
            <span>LaTeX</span>
            <span>Shell Scripting</span>
          </div>
        </div>

        {/* Platforms */}
        <div className="tech-card">
          <h3>Platforms</h3>
          <div className="tags">
            <span>Linux (Ubuntu/CentOS)</span>
            <span>Docker</span>
            <span>Kubernetes</span>
            <span>Raspberry Pi</span>
            <span>Arduino</span>
          </div>
        </div>
      </div>
    </section>
  );
}
