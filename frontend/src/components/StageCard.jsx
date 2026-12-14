import { motion } from 'framer-motion';
import { MapPin, Building2, Clock } from 'lucide-react';

const palette = {
  Web:     'bg-indigo-50 text-indigo-700 ring-indigo-200/70',
  Backend: 'bg-sky-50 text-sky-700 ring-sky-200/70',
  Data:    'bg-emerald-50 text-emerald-700 ring-emerald-200/70',
  DevOps:  'bg-amber-50 text-amber-700 ring-amber-200/70',
  Mobile:  'bg-fuchsia-50 text-fuchsia-700 ring-fuchsia-200/70',
  Design:  'bg-rose-50 text-rose-700 ring-rose-200/70',
};

export default function StageCard({ stage, onSelect, index = 0 }) {
  const badge = palette[stage.domaine] ?? 'bg-slate-50 text-slate-700 ring-slate-200/70';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.32, delay: index * 0.04, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      onClick={() => onSelect(stage)}
      className="group relative cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,.04)] transition-all duration-300 hover:border-indigo-200/80 hover:shadow-[0_12px_28px_-12px_rgba(79,70,229,.28)]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${badge}`}>
          {stage.domaine}
        </span>
        <span className="flex items-center gap-1 text-[11px] font-medium text-slate-400">
          <Clock size={12} strokeWidth={2.2} /> {stage.duree}
        </span>
      </div>

      <h3 className="mt-3.5 line-clamp-2 text-[15px] font-semibold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-indigo-700">
        {stage.titre}
      </h3>

      <div className="mt-2 space-y-1">
        <p className="flex items-center gap-1.5 text-[13px] text-slate-500">
          <Building2 size={14} strokeWidth={2.2} className="text-slate-400" /> {stage.entreprise}
        </p>
        <p className="flex items-center gap-1.5 text-[13px] text-slate-500">
          <MapPin size={14} strokeWidth={2.2} className="text-slate-400" /> {stage.ville}
        </p>
      </div>

      <button
        onClick={(e) => { e.stopPropagation(); onSelect(stage); }}
        className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-indigo-600"
      >
        Voir les détails
      </button>
    </motion.article>
  );
}