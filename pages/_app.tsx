import type { AppProps } from 'next/app';
import Head from 'next/head';
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { LanguageProvider } from '@/lib/LanguageContext';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/components.css';
import '@/styles/layout.css';
import '@/styles/home.css';
import '@/styles/mocks.css';
import '@/styles/pages.css';

// Self-hosted at build time; latin-ext carries the Turkish glyphs (ğ, ş, İ).
const fontSans = Inter_Tight({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});
const fontSerif = Instrument_Serif({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  style: 'italic',
  display: 'swap',
});
const fontMono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <LanguageProvider>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#04070d" />
      </Head>
      <style jsx global>{`
        :root {
          --font-display: ${fontSans.style.fontFamily}, system-ui, -apple-system, 'Segoe UI', sans-serif;
          --font-body: ${fontSans.style.fontFamily}, system-ui, -apple-system, 'Segoe UI', sans-serif;
          --font-serif: ${fontSerif.style.fontFamily}, 'Iowan Old Style', 'Times New Roman', serif;
          --font-mono: ${fontMono.style.fontFamily}, ui-monospace, 'Cascadia Mono', Consolas, monospace;
        }
      `}</style>
      <Component {...pageProps} />
    </LanguageProvider>
  );
}
