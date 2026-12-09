import { ArrowUp, Code2, Github, Linkedin, Mail } from 'lucide-react';

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0612] border-t border-[#493451]/70 py-12">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[#493451]/60">
          <div>
            <p className="font-mono font-bold text-lg text-white">
              SAJITHA<span className="text-[#DB2777]">.M</span>
            </p>
            <p className="mt-1.5 text-sm text-[#C4B5FD] max-w-md">
              Sajitha M. — Building practical software solutions, full-stack applications, and
              intelligent systems.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className="text-xs sm:text-sm text-[#C4B5FD] hover:text-[#DB2777] transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/sajitha7962"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl bg-[#190D24] border border-[#493451] text-[#C4B5FD] hover:text-white hover:border-[#DB2777] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/sajitha1812/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl bg-[#190D24] border border-[#493451] text-[#C4B5FD] hover:text-white hover:border-[#DB2777] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://leetcode.com/u/SajithaEngineer/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="p-2.5 rounded-xl bg-[#190D24] border border-[#493451] text-[#C4B5FD] hover:text-white hover:border-[#DB2777] transition-colors"
            >
              <Code2 className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              aria-label="Contact Email"
              className="p-2.5 rounded-xl bg-[#190D24] border border-[#493451] text-[#C4B5FD] hover:text-white hover:border-[#DB2777] transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#C4B5FD]/80">
          <p>&copy; {year} Sajitha M. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-[#C4B5FD] hover:text-[#DB2777] transition-colors cursor-pointer"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
