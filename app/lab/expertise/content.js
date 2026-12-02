// First paragraph of each area, unchanged, with the same anchor ids the menu links to.
import data from '../../../data/expertise';
import { practiceId } from '../../../data/practiceId';

export const AREAS = Object.entries(data).map(([key, v], i) => ({
  id: practiceId(key),
  n: String(i + 1).padStart(2, '0'),
  title: v.title,
  image: v.image,
  text: Array.isArray(v.description) ? v.description[0] : v.description,
}));
