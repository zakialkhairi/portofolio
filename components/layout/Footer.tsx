export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-left">
          © {new Date().getFullYear()} Muhammad Zaki Al Khairi. All rights reserved.
        </div>
        <div className="footer-links">
          <a
            href="https://github.com/zakialkhairi"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/zakialkhairi/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:zakialkhairi16@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  );
}