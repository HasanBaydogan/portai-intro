import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="tr">
      <Head>
        <link rel="icon" type="image/png" sizes="64x64" href="/favicon-64.png" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="color-scheme" content="dark" />
        <meta property="og:site_name" content="AI PORT" />
        <meta property="og:type" content="website" />
      </Head>
      <body>
        {/* Marks JS as available before first paint, so scroll-reveal can hide content safely. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
