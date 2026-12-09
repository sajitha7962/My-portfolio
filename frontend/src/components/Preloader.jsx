import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeout = setTimeout(() => setVisible(false), prefersReduced ? 100 : 650);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0612]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-plum-rose p-[2px] shadow-[0_0_32px_rgba(219,39,119,0.4)]">
              <div className="w-full h-full rounded-[14px] bg-[#0A0612] flex items-center justify-center font-mono font-bold text-lg text-white">
                S.
              </div>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.25em] text-[#C4B5FD]">
              <span>SAJITHA.M</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
