import { stages as mockStages } from '../data/stages'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'
const delay = (ms = 500) => new Promise((r) => setTimeout(r, ms))

// ---- Version simulée ----
let mock = [...mockStages]
const mockApi = {
  async getStages() { await delay(); return [...mock] },
  async getStageById(id) {
    await delay()
    const s = mock.find((x) => x.id === Number(id))
    if (!s) throw new Error('Stage introuvable')
    return s
  },
  async createStage(data) { await delay(); const s = { ...data, id: Date.now() }; mock.push(s); return s },
  async updateStage(id, data) {
    await delay()
    mock = mock.map((x) => (x.id === Number(id) ? { ...x, ...data } : x))
    return mock.find((x) => x.id === Number(id))
  },
  async deleteStage(id) { await delay(); mock = mock.filter((x) => x.id !== Number(id)); return { deleted: true } }
}

// ---- Version HTTP (API NestJS) ----
async function request(path, options = {}) {
  let res
  try {
    res = await fetch(`${API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options
    })
  } catch {
    throw new Error('Serveur indisponible. Vérifiez que le backend est démarré.')
  }
  if (res.status === 404) throw new Error('Stage introuvable (404).')
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    const msg = Array.isArray(body.message) ? body.message.join(', ') : body.message
    throw new Error(msg || `Erreur HTTP ${res.status}`)
  }
  return res.json()
}

const httpApi = {
  getStages: () => request('/stages'),
  getStageById: (id) => request(`/stages/${id}`),
  createStage: (data) => request('/stages', { method: 'POST', body: JSON.stringify(data) }),
  updateStage: (id, data) => request(`/stages/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteStage: (id) => request(`/stages/${id}`, { method: 'DELETE' })
}

const api = USE_MOCK ? mockApi : httpApi
export const { getStages, getStageById, createStage, updateStage, deleteStage } = api
