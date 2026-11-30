// Area names, links and photos exactly as on the live homepage.
import {
  HiOutlineLibrary,
  HiOutlineLightningBolt,
  HiOutlineScale,
  HiOutlineStatusOnline,
  HiOutlineTrendingUp,
  HiOutlineTruck,
} from 'react-icons/hi';

export const AREAS = [
  { id: 'adr-and-advocacy', title: 'ADR & Advocacy', image: '/assets/img/adr.webp' },
  { id: 'transportation-law', title: 'Transport Law', image: '/assets/img/road.webp' },
  { id: 'banking-and-finance', title: 'Banking and Finance', image: '/assets/img/banking.webp' },
  { id: 'capital-market', title: 'Capital Markets', image: '/assets/img/expertise/Capital.webp' },
  { id: 'communication-law', title: 'Communications Law', image: '/assets/img/expertise/Communications.webp' },
  { id: 'energy-environment', title: 'Energy and Environmental Law', image: '/assets/img/expertise/energy.webp' },
];

export const ICONS = [HiOutlineScale, HiOutlineTruck, HiOutlineLibrary, HiOutlineTrendingUp, HiOutlineStatusOnline, HiOutlineLightningBolt];
export const href = (area) => `/expertise#${area.id}`;
