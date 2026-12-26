export type Lang = 'en' | 'es';

/** A value that exists once per supported language. */
export type Localized<T = string> = Readonly<Record<Lang, T>>;
