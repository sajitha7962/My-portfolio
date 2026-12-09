import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Medal, Sparkles, Trophy, ZoomIn } from 'lucide-react';
import api from '../services/api.js';
import SmartImage from './SmartImage.jsx';
import LightboxGallery, { ExpandPosterHint } from './LightboxGallery.jsx';

const FALLBACK_ACHIEVEMENTS = [
  {
    id: 'terrasow-ipl-2026',
    projectGroup: 'TerraSow',
    event: 'Innovative Product League (IPL) 2026',
    award: 'WINNER',
    badge: 'IPL26-0472 · WINNER',
    prize: 'Winning Team Selection',
    team: 'Team ID: IPL26-0472',
    description:
      'Selected as a winning team at the Innovative Product League (IPL) 2026 (ID: IPL26-0472) for TerraSow, recognizing six months of CSIR-mentored autonomous robotics and precision seed-sowing engineering.',
    image: '/images/achievements/ipl-winner.jpg',
    caption: 'Innovative Product League 2026 — Winning Team (IPL26-0472) for TerraSow',
    isTerraSow: true,
    actionHint: 'Click to expand poster ↗',
  },
  {
    id: 'terrasow-best-project',
    projectGroup: 'TerraSow',
    event: 'TerraSow – Smart Seeding System',
    award: 'BEST PROJECT AWARD',
    badge: 'BEST PROJECT AWARD',
    prize: 'Best Project Recognition',
    team: 'TerraSow',
    description: 'Recognized with the Best Project Award for the TerraSow – Smart Seeding System project.',
    image: '/images/achievements/terrasow-best-project.jpg',
    caption: 'Best Project Award — TerraSow Smart Seeding System',
    isTerraSow: true,
    actionHint: 'Click to expand award ↗',
  },
  {
    id: 'terrasow-pec-hacks',
    projectGroup: 'TerraSow',
    event: 'PEC HACKS 4.0',
    award: '2ND RUNNER-UP',
    badge: '₹50,000 PRIZE · 2ND RUNNER-UP',
    prize: '₹50,000',
    team: 'Team Scar Face',
    description:
      'Awarded 2nd Runner-Up at PEC HACKS 4.0 with a ₹50,000 cash prize for TerraSow, engineered by Team Scar Face.',
    image: '/images/achievements/pec-hacks.jpg',
    caption: 'PEC HACKS 4.0 — 2nd Runner-Up (₹50,000 Prize) for TerraSow',
    isTerraSow: true,
    actionHint: 'Click to expand photo ↗',
  },
  {
    id: 'code-insomnia-reloaded',
    projectGroup: 'Other Achievements',
    event: 'Code Insomnia Reloaded',
    award: '1ST PRIZE',
    badge: '1ST PRIZE · ₹4,000',
    prize: '₹4,000',
    team: '',
    description:
      'Selected among the Top 31 teams from more than 1,200 second-year students and won 1st Prize (₹4,000).',
    image: '/images/achievements/code-insomnia.jpg',
    caption: 'Code Insomnia Reloaded — 1st Prize (₹4,000)',
    isTerraSow: false,
    actionHint: 'Click to expand photo ↗',
  },
  {
    id: 'sih-internal-hackathon',
    projectGroup: 'Other Achievements',
    event: 'SMART INDIA HACKATHON (SIH)',
    subtitle: 'College-Level Selection Representing SECE — TerraSow',
    award: 'WINNER',
    badge: 'WINNER',
    storyLabel: 'THE STORY BEHIND THE WIN',
    prize: '',
    team: '',
    description:
      'Selected at the Smart India Hackathon (SIH) College-Level Round to represent Sri Eshwar College of Engineering with TerraSow, our solar-powered multi-crop precision seed-sowing autonomous rover.',
    image: '/images/achievements/sih.jpg',
    caption: 'SMART INDIA HACKATHON (SIH) — College-Level Selection Representing SECE — TerraSow',
    isTerraSow: false,
    actionHint: 'Click to expand photo ↗',
  },
  {
    id: 'indux-5',
    projectGroup: 'Other Achievements',
    event: 'INDUX 5.0',
    award: 'ROUND 3 QUALIFIER',
    badge: 'ROUND 3 QUALIFIER',
    prize: 'Shortlisted',
    team: '',
    description: 'Qualified for the third round through shortlisting in INDUX 5.0.',
    image: '/images/achievements/indux.jpg',
    caption: 'INDUX 5.0 — Qualified for Round 3',
    isTerraSow: false,
    actionHint: 'Click to expand certificate ↗',
  },
];

export default function Achievements() {
  const [achievements, setAchievements] = useState(FALLBACK_ACHIEVEMENTS);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    let active = true;
    api
      .get('/achievements')
      .then((res) => {
        if (active && Array.isArray(res.data?.data) && res.data.data.length > 0) {
          setAchievements(res.data.data);
        }
      })
      .catch(() => {
        // Keep fallback achievements
      });
    return () => {
      active = false;
    };
  }, []);

  const terraSowAwards = achievements.filter((a) => a.isTerraSow);
  const otherAwards = achievements.filter((a) => !a.isTerraSow);

  return (
    <section id="achievements" className="relative py-24 md:py-28">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#DB2777] font-semibold">
            04 / Award Exhibition
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">
            Achievements &amp; <span className="text-gradient-plum">Awards</span>
          </h2>
        </motion.div>

        {/* TERRASOW — THREE RECOGNITIONS */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="mt-12 rounded-3xl bg-[#190D24]/80 border border-[#DB2777]/45 p-6 sm:p-8 shadow-[0_24px_60px_rgba(10,6,18,0.75)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#493451]">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-btn text-white text-xs font-mono font-semibold">
                <Trophy className="w-3.5 h-3.5" />
                TERRASOW — THREE RECOGNITIONS
              </div>
              <h3 className="mt-3 text-xl sm:text-2xl font-extrabold text-white">
                TerraSow – Smart Seeding System
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#C4B5FD]">
                One unified autonomous precision agriculture project recognized across three major
                competitions.
              </p>
            </div>
            <span className="self-start sm:self-center px-3.5 py-1.5 rounded-xl bg-[#30143A] border border-[#493451] text-xs font-mono text-[#C4B5FD]">
              Team ID: IPL26-0472
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {terraSowAwards.map((item) => {
              const globalIndex = achievements.findIndex((a) => a.id === item.id);
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(globalIndex)}
                  whileHover={{ y: -6 }}
                  className="group text-left glass-card rounded-2xl overflow-hidden hover:border-[#DB2777] transition-all flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0612]">
                    <SmartImage
                      src={item.image}
                      alt={item.caption || item.event}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      fallbackTitle={item.event}
                      fallbackSubtitle={item.image}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#190D24] via-transparent to-transparent opacity-75" />

                    {/* Animated Winner / Award Badge */}
                    <motion.span
                      whileHover={{ scale: 1.05 }}
                      className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-btn text-white text-[11px] font-mono font-bold shadow-[0_6px_18px_rgba(219,39,119,0.45)]"
                    >
                      <Sparkles className="w-3 h-3" />
                      {item.badge}
                    </motion.span>

                    <span className="absolute bottom-3 right-3 p-2 rounded-lg bg-[#0A0612]/80 border border-[#493451] text-white group-hover:border-[#DB2777]">
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#DB2777] font-semibold">
                        {item.award}
                      </span>
                      <h4 className="mt-1 text-lg font-bold text-white leading-snug">
                        {item.event}
                      </h4>
                      {item.subtitle && (
                        <p className="mt-1 text-xs font-medium text-white/90">
                          {item.subtitle}
                        </p>
                      )}
                      {item.storyLabel && (
                        <p className="mt-3 text-[11px] font-mono uppercase tracking-widest text-[#DB2777] font-semibold">
                          {item.storyLabel}
                        </p>
                      )}
                      <p className="mt-2 text-xs sm:text-sm text-[#C4B5FD] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#493451] flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-white font-semibold">
                        {item.prize || item.team}
                      </span>
                      <ExpandPosterHint label={item.actionHint || 'Click to expand poster ↗'} />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* OTHER ACHIEVEMENTS */}
        <div className="mt-12">
          <div className="flex items-center gap-3 mb-6">
            <Medal className="w-5 h-5 text-[#DB2777]" />
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Hackathon &amp; Technical Recognitions
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherAwards.map((item, idx) => {
              const globalIndex = achievements.findIndex((a) => a.id === item.id);
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(globalIndex)}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="group text-left glass-card rounded-2xl overflow-hidden hover:border-[#DB2777] transition-all flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0612]">
                    <SmartImage
                      src={item.image}
                      alt={item.caption || item.event}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      fallbackTitle={item.event}
                      fallbackSubtitle={item.image}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#190D24] via-transparent to-transparent opacity-75" />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#30143A]/95 border border-[#DB2777]/60 text-white text-[11px] font-mono font-bold">
                      <Award className="w-3 h-3 text-[#DB2777]" />
                      {item.badge}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#DB2777] font-semibold">
                        {item.award}
                      </span>
                      <h4 className="mt-1 text-lg font-bold text-white leading-snug">
                        {item.event}
                      </h4>
                      {item.subtitle && (
                        <p className="mt-1 text-xs font-medium text-white/90">
                          {item.subtitle}
                        </p>
                      )}
                      {item.storyLabel && (
                        <p className="mt-3 text-[11px] font-mono uppercase tracking-widest text-[#DB2777] font-semibold">
                          {item.storyLabel}
                        </p>
                      )}
                      <p className="mt-2 text-xs sm:text-sm text-[#C4B5FD] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#493451] flex items-center justify-between">
                      <span className="text-xs font-mono text-white font-semibold">
                        {item.prize}
                      </span>
                      <ExpandPosterHint label="Click to expand ↗" />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full-Screen Lightbox Gallery */}
      <LightboxGallery
        items={achievements}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
