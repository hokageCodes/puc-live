// "Good morning" / "Good afternoon" / "Good evening", by the visitor's own clock.
export const partOfDay = (date = new Date()) => {
  const h = date.getHours();
  if (h < 5) return 'night';
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
};
export const greeting = (date = new Date()) => {
  const p = partOfDay(date);
  return p === 'night' ? 'Good evening' : `Good ${p}`;
};
export const longDate = (date = new Date()) => date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
