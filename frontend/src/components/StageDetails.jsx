import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Clock, Building2 } from 'lucide-react';

export default function StageDetails({ stage, onClose, onEdit, onDelete }) {
  return (
    <AnimatePresence>
      {stage && (
        <div className="fixed inset-0 z-40 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-slate-900/25 backdrop-blur-[2px]"
            onClick={onClose}
          />

          <motion.aside
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="slim-scroll relative z-10 flex h-full w-full max-w-md flex-col overflow-y-auto bg-white shadow-2xl sm:rounded-l-3xl"
          >
            <div className="flex items-start justify-between p-6 pb-3">
              <div>
                <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-200/70">
                  {stage.domaine}
                </span>
                <h2 className="mt-3 text-[22px] font-semibold leading-tight tracking-tight text-slate-900">
                  {stage.titre}
                </h2>
                <p className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-slate-500">
                  <Building2 size={14} strokeWidth={2.2} /> {stage.entreprise}
                </p>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                aria-label="Fermer"
              >
                <X size={19} strokeWidth={2.2} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 px-6">
              <div className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-3.5">
                <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                  <Clock size={12} strokeWidth={2.2} /> Durée
                </p>
                <p className="mt-1 text-[13px] font-semibold text-slate-900">{stage.duree}</p>
              </div>
              <div className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-3.5">
                <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                  <MapPin size={12} strokeWidth={2.2} /> Ville
                </p>
                <p className="mt-1 text-[13px] font-semibold text-slate-900">{stage.ville}</p>
              </div>
            </div>

            <div className="px-6 py-5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                Description
              </h3>
              <p className="mt-2 whitespace-pre-line text-[13.5px] leading-relaxed text-slate-600">
                {stage.description}
              </p>
            </div>

            <div className="mt-auto flex gap-2.5 border-t border-slate-100 p-6">
              <button
                onClick={() => onEdit(stage)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-[13px] font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                Modifier
              </button>
              <button
                onClick={() => onDelete(stage)}
                className="flex-1 rounded-xl bg-rose-600 px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-rose-700"
              >
                Supprimer
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}