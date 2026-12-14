import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3.5 sm:px-6">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-[0_6px_16px_-4px_rgba(79,70,229,.5)]"
        >
          <GraduationCap size={20} strokeWidth={2.3} />
        </motion.div>

        <div className="leading-tight">
          <h1 className="text-[17px] font-semibold tracking-tight text-slate-900">
            Smart<span className="text-indigo-600">Stage</span>
          </h1>
          <p className="text-[11px] font-medium tracking-wide text-slate-400">
            Stages · Alternance · Premier emploi
          </p>
        </div>
      </div>
    </header>
  );
}