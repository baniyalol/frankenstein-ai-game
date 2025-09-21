import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#3B82F6" />
        <meta name="description" content="Build-A-Bot Workshop - An educational game teaching AI literacy to Years 7-10" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Frankenstein AI - Build-A-Bot Workshop" />
        <meta property="og:description" content="Learn AI by building, breaking, and fixing your own bots!" />
        <meta property="og:image" content="/demo_assets/preview.png" />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="Frankenstein AI - Build-A-Bot Workshop" />
        <meta property="twitter:description" content="Learn AI by building, breaking, and fixing your own bots!" />
        <meta property="twitter:image" content="/demo_assets/preview.png" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}


