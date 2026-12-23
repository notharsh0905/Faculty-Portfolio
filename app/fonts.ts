import localFont from 'next/font/local';

/**
 * Self-hosted authentic Fontsource variable fonts (SIL OFL 1.1).
 * Preloads ONLY critical above-the-fold roman faces (Newsreader & Hanken Grotesk).
 * Italic and JetBrains Mono faces load on demand without competing with LCP.
 */
export const newsreader = localFont({
  src: '../public/fonts/newsreader-opsz-normal.woff2',
  weight: '200 800',
  style: 'normal',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Times New Roman',
  variable: '--font-newsreader',
});

export const newsreaderItalic = localFont({
  src: '../public/fonts/newsreader-opsz-italic.woff2',
  weight: '200 800',
  style: 'italic',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  variable: '--font-newsreader-italic',
});

export const hankenGrotesk = localFont({
  src: '../public/fonts/hanken-grotesk-normal.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Arial',
  variable: '--font-hanken-grotesk',
});

export const hankenGroteskItalic = localFont({
  src: '../public/fonts/hanken-grotesk-italic.woff2',
  weight: '100 900',
  style: 'italic',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  variable: '--font-hanken-grotesk-italic',
});

export const jetbrainsMono = localFont({
  src: '../public/fonts/jetbrains-mono-normal.woff2',
  weight: '100 800',
  style: 'normal',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  variable: '--font-jetbrains-mono',
});

export const fontVariablesClass = [
  newsreader.variable,
  newsreaderItalic.variable,
  hankenGrotesk.variable,
  hankenGroteskItalic.variable,
  jetbrainsMono.variable,
].join(' ');
