import {
  HiOutlineBriefcase,
  HiOutlineClipboardList,
  HiOutlineHome,
  HiOutlineMail,
  HiOutlineNewspaper,
  HiOutlineOfficeBuilding,
  HiOutlineUserGroup,
  HiOutlineUsers,
} from 'react-icons/hi';
import { FaInstagram, FaLinkedinIn } from 'react-icons/fa';

// All wording and addresses are copied from the current site.
export const NAME = 'Paul Usoro & Co';
export const LOGO = '/assets/img/puc-logo.webp';
export const TAGLINE = 'A leading full-service law firm, providing top-notch legal services to both local and international clients.';

export const PAGES = [
  { href: '/', label: 'Home', icon: HiOutlineHome },
  { href: '/firm', label: 'The Firm', icon: HiOutlineOfficeBuilding },
  { href: '/expertise', label: 'Expertise', icon: HiOutlineBriefcase },
  { href: '/people', label: 'People', icon: HiOutlineUsers },
  { href: '/careers', label: 'Careers', icon: HiOutlineUserGroup },
  { href: '/news', label: 'News', icon: HiOutlineNewspaper },
  { href: '/contact', label: 'Contact', icon: HiOutlineMail },
];

export const RESOURCES = [
  { href: '/news', label: 'News' },
  { href: '/job-openings', label: 'Job Offers', icon: HiOutlineClipboardList },
];

export const SOCIAL = [
  { href: 'https://linkedin.com/company/paul-usoro-&-co', label: 'LinkedIn', icon: FaLinkedinIn },
  { href: 'https://instagram.com/paulusoroandco?igsh=MTJrcGswZNn2cHB2bg==', label: 'Instagram', icon: FaInstagram },
];

export const OFFICES = [
  { city: 'Lagos', image: '/assets/img/Lagos.webp', phone: '234 (01) 2714842-5', address: 'PUC Tower, Plot 999C, 7th floor, Danmole Street, P O Box 71605, Victoria Island, Lagos, Nigeria.' },
  { city: 'Abuja', image: '/assets/img/abuja.webp', phone: '+234 (09) 623 2182', address: 'Abia House Central Business District, Abuja, Nigeria.' },
  { city: 'Uyo', image: '/assets/img/uyo.webp', phone: '+234 85 203690', address: '1st Floor, Left Wing, APICO House, Abak Road, P. O. Box 2212, Uyo, Akwa Ibom State, Nigeria.' },
];
