import { ArrowUpRight, Code2, Github, Linkedin } from 'lucide-react';

const PROFILES = [
  {
    name: 'GitHub',
    handle: '@sajitha7962',
    description: 'Source code, full-stack builds, and machine learning experiments.',
    url: 'https://github.com/sajitha7962',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    handle: 'in/sajitha1812',
    description: 'Academic milestones, hackathon updates, and professional network.',
    url: 'https://linkedin.com/in/sajitha1812/',
    icon: Linkedin,
  },
  {
    name: 'LeetCode',
    handle: 'u/SajithaEngineer',
    description: 'Data Structures & Algorithms practice and problem-solving track.',
    url: 'https://leetcode.com/u/SajithaEngineer/',
    icon: Code2,
  },
];

export default function CodingProfiles() {
  return (
    <section id="profiles" className="section reveal">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Coding Profiles</span>
          <h2 className="section-title">Where I build &amp; practice</h2>
          <p className="section-subtitle">
            Explore my repositories, professional profile, and algorithmic problem-solving activity.
          </p>
        </div>

        <div className="profiles-grid">
          {PROFILES.map((profile) => {
            const Icon = profile.icon;
            return (
              <a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noreferrer"
                className="glass-card profile-card"
              >
                <div>
                  <div className="profile-card-top" style={{ marginBottom: 16 }}>
                    <div className="profile-platform-icon" aria-hidden="true">
                      <Icon size={22} />
                    </div>
                    <ArrowUpRight size={18} color="var(--text-muted)" />
                  </div>
                  <h3 className="profile-platform-name">{profile.name}</h3>
                  <p className="profile-handle" style={{ marginBottom: 10 }}>
                    {profile.handle}
                  </p>
                  <p className="about-card-text">{profile.description}</p>
                </div>

                <span className="profile-visit-text">
                  Visit {profile.name}
                  <ArrowUpRight size={15} />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
