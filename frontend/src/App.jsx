import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, RotateCcw, Plus, Inbox } from 'lucide-react';
import Header from './components/Header';
import StageCard from './components/StageCard';
import StageDetails from './components/StageDetails';
import StageForm from './components/StageForm';
import { getStages, createStage, updateStage, deleteStage } from './services/stageService';

export default function App() {
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(null);

  const reload = async () => {
    try {
      setError(null);
      setLoading(true);
      setStages(await getStages());
    } catch (e) {
      setError(e.message || 'Serveur indisponible');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { reload(); }, []);

  const cities = useMemo(() => [...new Set(stages.map((s) => s.ville))].sort(), [stages]);

  const visible = useMemo(() => stages.filter((s) => {
    const matchTitle = s.titre.toLowerCase().includes(search.trim().toLowerCase());
    const matchCity = !city || s.ville === city;
    return matchTitle && matchCity;
  }), [stages, search, city]);

  const resetFilters = () => { setSearch(''); setCity(''); };

  const handleSubmit = async (data) => {
    try {
      if (form.initial) await updateStage(form.initial.id, data);
      else await createStage(data);
      setForm(null);
      setSelected(null);
      await reload();
    } catch (e) { alert(e.message); }
  };

  const handleDelete = async (stage) => {
    if (!confirm(`Supprimer « ${stage.titre} » ?`)) return;
    try {
      await deleteStage(stage.id);
      setSelected(null);
      await reload();
    } catch (e) { alert(e.message); }
  };

  return (
    <div className="relative min-h-screen bg-[#f7f8fc]">
      <div className="ambient" />
      <div className="relative z-10">
        <Header />

        <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-8"
          >
            <h2 className="text-[28px] font-semibold leading-tight tracking-tight text-slate-900 sm:text-[34px]">
              Explorez les <span className="text-indigo-600">meilleures offres</span>
            </h2>
            <p className="mt-2 text-[13px] text-slate-500">
              {loading
                ? 'Chargement…'
                : `${visible.length} offre${visible.length > 1 ? 's' : ''} disponible${visible.length > 1 ? 's' : ''}`}
            </p>
          </motion.div>

          {/* Toolbar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="flex flex-col gap-2.5 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-[0_1px_2px_rgba(16,24,40,.04)] sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search size={16} strokeWidth={2.2} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher un titre…"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-9 pr-3 text-[13px] text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-[13px] text-slate-700 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            >
              <option value="">Toutes les villes</option>
              {cities.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>

            <button
              onClick={resetFilters}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              <RotateCcw size={14} strokeWidth={2.2} /> Réinitialiser
            </button>

            <button
              onClick={() => setForm({ initial: null })}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_6px_16px_-4px_rgba(79,70,229,.5)] transition hover:bg-indigo-700"
            >
              <Plus size={15} strokeWidth={2.4} /> Ajouter
            </button>
          </motion.div>

          {/* Error */}
          {error && (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] text-rose-700">
              {error} — vérifiez que le backend tourne sur le port 3000.
            </div>
          )}

          {/* Skeleton */}
          {loading && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="animate-pulse rounded-2xl border border-slate-200/80 bg-white p-5">
                  <div className="h-5 w-20 rounded-full bg-slate-100" />
                  <div className="mt-4 h-4 w-3/4 rounded bg-slate-100" />
                  <div className="mt-2 h-4 w-1/2 rounded bg-slate-100" />
                  <div className="mt-5 h-9 w-full rounded-xl bg-slate-100" />
                </div>
              ))}
            </div>
          )}

          {/* Grid */}
          {!loading && !error && (
            <AnimatePresence mode="popLayout">
              {visible.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/70 py-16 text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                    <Inbox size={26} strokeWidth={2} />
                  </div>
                  <p className="mt-4 text-[14px] font-semibold text-slate-700">Aucune offre ne correspond</p>
                  <p className="mt-1 text-[13px] text-slate-500">Essayez de modifier vos filtres.</p>
                </motion.div>
              ) : (
                <motion.div key="grid" layout className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <AnimatePresence>
                    {visible.map((stage, i) => (
                      <StageCard key={stage.id} stage={stage} onSelect={setSelected} index={i} />
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </main>

        <StageDetails
          stage={selected}
          onClose={() => setSelected(null)}
          onEdit={(s) => setForm({ initial: s })}
          onDelete={handleDelete}
        />

        <AnimatePresence>
          {form && (
            <StageForm
              initial={form.initial}
              onSubmit={handleSubmit}
              onCancel={() => setForm(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}