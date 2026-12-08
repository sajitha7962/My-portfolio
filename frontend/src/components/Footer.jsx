import { Code2, Github, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Sajitha M · Built with React, Express &amp; Node.js.</p>
        <div className="footer-links">
          <a
            href="https://github.com/sajitha7962"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com/in/sajitha1812/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="https://leetcode.com/u/SajithaEngineer/"
            target="_blank"
            rel="noreferrer"
            aria-label="LeetCode"
          >
            <Code2 size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
