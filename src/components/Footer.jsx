import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-wrapper">

        {/* LEFT */}
        <div className="footer-left">
          <h3>Dr. Bharat Jyoti Ranjan Sahu</h3>
          <p>
            Associate Professor, Department of Computer Engineering
          </p>
          <span>© 2026 Alex Sterling. All rights reserved.</span>
        </div>

        {/* RIGHT */}
        <div className="footer-right">
          <a href="#" target="_blank" rel="noreferrer">
            Google Scholar
          </a>
          <a href="#" target="_blank" rel="noreferrer">
            ResearchGate
          </a>
          <a href="#" target="_blank" rel="noreferrer">
            IEEE Xplore
          </a>
          <a href="#" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>

      </div>
    </footer>
  );
}
