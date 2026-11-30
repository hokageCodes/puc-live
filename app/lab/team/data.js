import { getImageUrl } from '../../../lib/getImageUrl';

const API = (process.env.NEXT_PUBLIC_BACKEND_URL || 'https://puc-backend.vercel.app').replace(/\/$/, '');
const ORDER = ['senior partner', 'managing partner', 'partner'];

// Same people and order as the current homepage: Senior, Managing, then Partners.
export async function getLeaders() {
  const res = await fetch(`${API}/api/public/staff`, { next: { revalidate: 300 } });
  if (!res.ok) return [];
  const staff = await res.json();
  const rank = (m) => ORDER.indexOf((m.position || '').trim().toLowerCase());
  return staff
    .filter((m) => rank(m) >= 0)
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, 5)
    .map((m) => ({
      id: m._id,
      name: `${m.firstName} ${m.lastName}`,
      role: m.position.trim(),
      photo: m.profilePhoto ? getImageUrl(m.profilePhoto) : null,
    }));
}
