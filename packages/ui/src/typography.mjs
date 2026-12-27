// No-break spaces in the built pages, so no line ends where it reads badly: after a one-letter word in Czech, Slovak
// and Polish ("v Liberci"), between a number and its unit ("24 V", "20 %") and inside a grouped number ("7 000").
// It works on the HTML of the build, so copy, articles and content files are written with plain spaces.

const ONE_LETTER = { cs: 'aikosuvzAIKOSUVZ', sk: 'aikosuvzAIKOSUVZ', pl: 'aiouwzAIOUWZ' };
const UNITS = [
  '%', '‰', '°C', '°F', 'K', 'nm', 'µm', 'μm', 'mm', 'cm', 'dm', 'm', 'km', 'm²', 'm³', 'cm²', 'mm²', 'ha', 'l', 'ml',
  'µA', 'μA', 'mA', 'A', 'mAh', 'Ah', 'mV', 'V', 'kV', 'VA', 'mW', 'W', 'kW', 'MW', 'Wh', 'kWh', 'MWh', 'GWh', 'Wp', 'kWp',
  'Ω', 'kΩ', 'MΩ', 'pF', 'nF', 'µF', 'μF', 'F', 'Hz', 'kHz', 'MHz', 'GHz', 'dB', 'dBm', 'dBi', 'B', 'kB', 'MB', 'GB', 'TB',
  'bit/s', 'kbit/s', 'Mbit/s', 'Gbit/s', 'kbps', 'Mbps', 'ms', 's', 'min', 'h', 'mg', 'g', 'kg', 't', 'N', 'kN', 'Nm', 'Pa', 'hPa',
  'kPa', 'MPa', 'bar', 'mbar', 'lx', 'ppm', 'ppb', 'Bq', 'rpm', 'Kč', 'CZK', 'EUR', 'USD', 'PLN', '€', 'zł',
];
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
const NUMBER_UNIT = new RegExp(`(?<=\\d)[ \\t\\r\\n]+(?=(?:${[...UNITS].sort((a, b) => b.length - a.length).map(escape).join('|')})(?![\\p{L}\\p{N}]))`, 'gu');
const THOUSANDS = /(?<=(?<![\d.,])\d{1,3}(?:[ \u00a0]\d{3})*) (?=\d{3}(?!\d))/g;
// The quoted branches keep a ">" inside an attribute (class="[&>li]:mt-2") from ending the tag.
const TOKEN = /<!--[\s\S]*?-->|<(script|style|pre|code|kbd|samp|textarea|title|select|svg|math|noscript)\b(?:[^>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/\1\s*>|<(?:[^>"']|"[^"]*"|'[^']*')*>/gi;
const INLINE = /^<(?:a|abbr|b|cite|code|em|i|mark|small|span|strong|sub|sup|time)\b/i;

/**
 * @param {string} html a whole page, or a fragment with `lang` given
 * @param {string} [lang] language of the text; default: the page's <html lang>
 */
export function hwioNoBreakSpaces(html, lang) {
  const code = (lang ?? /<html\b[^>]*?\blang=["']?([a-zA-Z]{2})/i.exec(html)?.[1] ?? '').slice(0, 2).toLowerCase();
  const letters = ONE_LETTER[code];
  const word = letters && new RegExp(`(?<=(?:^|[\\s(\\[„“”"'‚–/])[${letters}])[ \\t\\r\\n]+(?=\\S)`, 'g');
  const last = letters && new RegExp(`(?<=(?:^|[\\s(\\[„“”"'‚–/])[${letters}])[ \\t\\r\\n]+$`);
  const text = (value, next) => {
    if (!/[ \t\r\n]/.test(value)) return value;
    let out = value.replace(NUMBER_UNIT, '\u00a0').replace(THOUSANDS, '\u00a0');
    if (word) {
      out = out.replace(word, '\u00a0');
      if (INLINE.test(next)) out = out.replace(last, '\u00a0');
    }
    return out;
  };
  let out = '';
  let from = 0;
  for (const token of html.matchAll(TOKEN)) {
    out += text(html.slice(from, token.index), token[0]) + token[0];
    from = token.index + token[0].length;
  }
  return out + text(html.slice(from), '');
}
