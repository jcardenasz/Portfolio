import { Translation } from '../../../i18n/translations';

/** Site sections, shared by the navbar and the footer. */
export const NAV_LINKS: readonly { path: string; key: Exclude<keyof Translation['nav'], 'homeLabel'> }[] = [
  { path: '/', key: 'home' },
  { path: '/about', key: 'about' },
  { path: '/projects', key: 'projects' },
  { path: '/contact', key: 'contact' },
  { path: '/guides', key: 'guides' },
];
