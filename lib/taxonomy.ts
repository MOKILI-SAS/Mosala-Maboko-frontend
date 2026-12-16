export const CANONICAL_STATUS_META: Record<
  string,
  { label: string; color: string; bg: string }
> = {
  pending: { label: 'En attente', color: '#6b7280', bg: '#f3f4f6' },
  in_progress: { label: 'En cours', color: '#f97316', bg: '#fff2e8' },
  completed: { label: 'Terminé', color: '#127a42', bg: '#e2f3e9' },
  cancelled: { label: 'Annulé', color: '#b42318', bg: '#fef2f2' },
}

export function normalizeMissionStatus(status: string): string {
  const s = (status || '').toLowerCase().trim()
  if (s === 'in_progress' || s === 'completed' || s === 'cancelled') return s
  return 'pending'
}

export const CANONICAL_CATEGORIES = [
  { id: 1, slug: 'electricite', name: 'Électricité', color: '#f97316' },
  { id: 3, slug: 'carrelage_et_sol', name: 'Carrelage', color: '#8b5cf6' },
  { id: 2, slug: 'plomberie_et_cuisine', name: 'Plomberie & Cuisine', color: '#1f3d87' },
  { id: 5, slug: 'froid_et_climatisation', name: 'Froid & Climatisation', color: '#06b6d4' },
  { id: 6, slug: 'fixation_et_poses', name: "Fixations d'objets", color: '#f59e0b' },
  { id: 7, slug: 'montage_et_demontage', name: 'Montage – Démontage de meubles', color: '#ec4899' },
  { id: 4, slug: 'peinture_et_decoration', name: 'Peinture, décoration & ébénisterie', color: '#127a42' },
  { id: 8, slug: 'cleaning', name: 'Cleaning', color: '#6b7280' },
] as const

export const KINSHASA_COMMUNES = [
  'Bandalungwa', 'Barumbu', 'Bumbu', 'Gombe', 'Kalamu', 'Kasa-Vubu',
  'Kimbanseke', 'Kinshasa', 'Kintambo', 'Kisenso', 'Lemba', 'Limete',
  'Lingwala', 'Makala', 'Maluku', 'Masina', 'Matete', 'Mont-Ngafula',
  'Ndjili', 'Ngaba', 'Ngaliema', 'Ngiri-Ngiri', 'Nsele', 'Selembao',
] as const
