import { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

const empty = { titre: '', entreprise: '', ville: '', domaine: '', duree: '', description: '' };

export default function StageForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial ?? empty);
  const [busy, setBusy] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try { await onSubmit(form); } finally { setBusy(false); }
  };

  const field = 'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm" onClick={onCancel}
      />
      <motion.form
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        onSubmit={submit}
        className="relative z-10 w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900">
              {initial ? 'Modifier l’offre' : 'Ajouter une offre'}
            </h2>
            <p className="mt-1 text-sm text-slate-500">Renseignez les informations du stage.</p>
          </div>
          <button type="button" onClick={onCancel} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <input name="titre" value={form.titre} onChange={change} required placeholder="Titre" className={`${field} sm:col-span-2`} />
          <input name="entreprise" value={form.entreprise} onChange={change} required placeholder="Entreprise" className={field} />
          <input name="ville" value={form.ville} onChange={change} required placeholder="Ville" className={field} />
          <input name="domaine" value={form.domaine} onChange={change} required placeholder="Domaine" className={field} />
          <input name="duree" value={form.duree} onChange={change} required placeholder="Durée" className={field} />
          <textarea name="description" value={form.description} onChange={change} required rows={3} placeholder="Description" className={`${field} sm:col-span-2`} />
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={onCancel} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Annuler
          </button>
          <button disabled={busy} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/30 transition hover:bg-indigo-700 disabled:opacity-60">
            {busy ? 'Enregistrement…' : 'Enregistrer'}
          </button>
        </div>
      </motion.form>
    </div>
  );
}