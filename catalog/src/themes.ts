export const THEMES = ['hwio', 'hwio-dark', 'er3o', 'er3o-dark'] as const;
export type CatalogTheme = (typeof THEMES)[number];
export const isDark = (t: string) => t.endsWith('-dark');
