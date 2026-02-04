import "../styles/research.css";

export default function Research() {
  return (
    <section className="research" id="research">
      <div className="research-header">
        <h2>Research Interests</h2>
        <p>
          Exploring the frontiers of wireless communication and network
          architecture to build the backbone of the digital future.
        </p>
      </div>

      <div className="research-grid">
        <div className="research-card">
          <span className="icon">📡</span>
          <h3>5G & 6G Networks</h3>
          <p>
            Ultra-reliable low latency communication (URLLC) and massive
            machine-type communications (mMTC) for future cellular standards.
          </p>
        </div>

        <div className="research-card">
          <span className="icon">🧠</span>
          <h3>Named Data Networking</h3>
          <p>
            Information-centric networking architectures shifting from
            host-centric to content-centric communication models.
          </p>
        </div>

        <div className="research-card">
          <span className="icon">📶</span>
          <h3>Internet of Things (IoT)</h3>
          <p>
            Scalable protocols for massive IoT deployment, energy harvesting
            networks, and cross-layer optimization.
          </p>
        </div>

        <div className="research-card">
          <span className="icon">⚙️</span>
          <h3>Edge Computing</h3>
          <p>
            Distributed computing paradigms bringing computation and data
            storage closer to the location where it is needed.
          </p>
        </div>

        <div className="research-card">
          <span className="icon">🛡️</span>
          <h3>Network Security</h3>
          <p>
            Lightweight cryptography and intrusion detection systems for
            resource-constrained wireless sensor networks.
          </p>
        </div>

        <div className="research-card">
          <span className="icon">🗄️</span>
          <h3>Software Defined Networking</h3>
          <p>
            Decoupling the control plane from the data plane to enable
            programmable and agile network management.
          </p>
        </div>
      </div>
    </section>
  );
}
