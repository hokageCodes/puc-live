import { getImageUrl } from '../../lib/getImageUrl';

const API = (process.env.NEXT_PUBLIC_BACKEND_URL || 'https://puc-backend.vercel.app').replace(/\/$/, '');
const ORDER = ['senior partner', 'managing partner', 'partner'];

// Senior Partner, Managing Partner, then Partners. Returns [] if the API is unavailable.
export async function fetchLeaders(options = {}) {
  try {
    const res = await fetch(`${API}/api/public/staff`, { signal: AbortSignal.timeout(10000), ...options });
    if (!res.ok) return [];
    const staff = await res.json();
    if (!Array.isArray(staff)) return [];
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
  } catch (error) {
    console.error('Could not load the leadership team:', error.message);
    return [];
  }
}
