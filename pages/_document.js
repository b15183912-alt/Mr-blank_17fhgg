import { Html, Head, Main, NextScript } from 'next/document'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="theme-color" content="#0076ff" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Fast Refresh" />
        <link rel="manifest" href={`${basePath}/manifest.webmanifest`} />
        <link rel="icon" type="image/png" sizes="192x192" href={`${basePath}/icon-192.png`} />
        <link rel="apple-touch-icon" sizes="192x192" href={`${basePath}/icon-192.png`} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
