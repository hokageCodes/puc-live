// Small helpers shared by every layout of the diary's main screen.
export const toDayKey = (value) => {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const fromKey = (key) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
};
export const addDays = (key, n) => {
  const d = fromKey(key);
  d.setDate(d.getDate() + n);
  return toDayKey(d);
};
export const todayKey = () => toDayKey(new Date());
export const longDate = (key) => fromKey(key).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
export const dayWord = (key) => {
  const t = todayKey();
  if (key === t) return 'Today';
  if (key === addDays(t, 1)) return 'Tomorrow';
  if (key === addDays(t, -1)) return 'Yesterday';
  return '';
};
export const diaryBase = (pathname) => (pathname?.startsWith('/hub') ? '/hub/diary' : '/diary');
export const STATUS_LABEL = { scheduled: 'Scheduled', held: 'Held', adjourned: 'Adjourned', closed: 'Closed' };
export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
// The time is typed freely ("10:00", "9:30am", "2 PM"), so read it as minutes into the day. No time sorts last.
export const timeToMinutes = (text) => {
  const m = String(text || '').trim().match(/^(\d{1,2})(?::(\d{2}))?\s*([ap])?\.?m?\.?$/i);
  if (!m) return Infinity;
  let h = Number(m[1]);
  const min = Number(m[2] || 0);
  if (m[3]) h = (h % 12) + (m[3].toLowerCase() === 'p' ? 12 : 0);
  return h < 24 && min < 60 ? h * 60 + min : Infinity;
};
export const byTime = (a, b) => timeToMinutes(a.appearanceTime) - timeToMinutes(b.appearanceTime);
