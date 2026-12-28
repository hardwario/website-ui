/**
 * Attributes for a site's <html> element. The runtime bootstraps (theme, font gate, consent)
 * read these instead of being templated per site, which keeps their CSP hashes stable.
 *   <html {...hwioHtmlAttrs({ lang, consentVersion, themes: { light: 'hwio', dark: 'hwio-dark' }, font: { family: 'Inter', sample, sampleExt } })}>
 */
export interface HWioHtmlOptions {
  lang: string;
  consentVersion: string;
  themes: { light: string; dark?: string };
  /** Pin data-theme on <html> (single-theme sites such as enerooo, or a fixed catalog page). */
  pinTheme?: boolean;
  font?: { family: string; sample?: string; sampleExt?: string } | null;
  /** Share the light/dark choice across a domain's sites through a first-party cookie (e.g. '.hardwario.com'). */
  themeCookieDomain?: string;
  class?: string;
}

export function hwioHtmlAttrs(o: HWioHtmlOptions): Record<string, string> {
  const attrs: Record<string, string> = {
    lang: o.lang,
    class: [o.font ? 'fonts-loading' : '', o.class ?? ''].filter(Boolean).join(' '),
    'data-hwio-consent-version': o.consentVersion,
    'data-hwio-theme-light': o.themes.light,
  };
  if (o.themes.dark) attrs['data-hwio-theme-dark'] = o.themes.dark;
  if (o.themeCookieDomain) attrs['data-hwio-theme-cookie-domain'] = o.themeCookieDomain;
  if (o.pinTheme || !o.themes.dark) attrs['data-theme'] = o.themes.light;
  if (o.font) {
    attrs['data-hwio-font-family'] = o.font.family;
    if (o.font.sample) attrs['data-hwio-font-sample'] = o.font.sample;
    if (o.font.sampleExt) attrs['data-hwio-font-sample-ext'] = o.font.sampleExt;
  }
  return attrs;
}

/**
 * The dark-theme rules of an isometric scene that brings its own -dark-theme.svg. The two files are the same drawing
 * in other colours, so walking both in step gives each part's swaps, as rules scoped to the part's id. A site renders
 * them beside HWioIsoScene, for a scene whose objects change colour (HWioIsoScene swaps the plate and the links itself):
 *   <HWioIsoScene svg={light} label={label} /><style is:inline set:html={hwioIsoDarkCss(light, dark)} />
 */
export function hwioIsoDarkCss(light: string, dark: string): string {
  const token = /<g id="([^"]+)" class="[^"]*"|\b(fill|stroke)="([^"]+)"/g;
  const from = [...light.matchAll(token)];
  const to = [...dark.matchAll(token)];
  if (from.length !== to.length) throw new Error('hwioIsoDarkCss: the light and the dark file differ in structure');
  const rules = new Map<string, string>();
  let part = '';
  from.forEach((match, i) => {
    if (match[1]) {
      part = match[1];
      return;
    }
    const [attr, before, after] = [match[2], match[3], to[i][3]];
    if (before !== after) rules.set(`[data-theme$='-dark'] #${part} [${attr}='${before}']`, `${attr}: ${after};`);
  });
  return [...rules].map(([selector, declaration]) => `${selector} { ${declaration} }`).join('\n');
}

/** The words of HWioNotFound, also for the title and description of the page around it. */
const NOT_FOUND = {
  en: { title: 'Page not found', text: 'The page you are looking for doesn’t exist or has been moved.', home: 'Go to homepage', sites: 'Looking for one of our other websites?' },
  cs: { title: 'Stránka nenalezena', text: 'Stránka, kterou hledáte, neexistuje nebo byla přesunuta.', home: 'Přejít na úvodní stránku', sites: 'Hledáte některý z našich dalších webů?' },
  sk: { title: 'Stránka nenájdená', text: 'Stránka, ktorú hľadáte, neexistuje alebo bola presunutá.', home: 'Prejsť na úvodnú stránku', sites: 'Hľadáte niektorý z našich ďalších webov?' },
  de: { title: 'Seite nicht gefunden', text: 'Die Seite, die Sie suchen, existiert nicht oder wurde verschoben.', home: 'Zur Startseite', sites: 'Suchen Sie eine unserer anderen Websites?' },
  pl: { title: 'Nie znaleziono strony', text: 'Ta strona nie istnieje lub została przeniesiona.', home: 'Przejdź na stronę główną', sites: 'A może szukają Państwo którejś z naszych pozostałych stron?' },
};
export type HWioNotFoundCopy = (typeof NOT_FOUND)['en'];
export function hwioNotFoundCopy(locale: string): HWioNotFoundCopy {
  return NOT_FOUND[locale as keyof typeof NOT_FOUND] ?? NOT_FOUND.en;
}
