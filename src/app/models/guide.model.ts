import { Localized } from './i18n.model';

export interface GuideMeta {
  route: string;       // used in the URL: /guides/:route
  title: Localized;
  description: Localized;
  date: string;        // ISO, e.g. '2026-07-30'
  tags?: Localized<string[]>;
  fileName: string;    // Spanish in guides/, English in guides/en/
}
