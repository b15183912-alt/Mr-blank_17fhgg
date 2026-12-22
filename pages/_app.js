import { useEffect } from 'react'
import Head from 'next/head'
import '../global.css'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export default function MyApp({ Component, pageProps }) {
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      'serviceWorker' in navigator &&
      !window.Capacitor?.isNativePlatform?.()
    ) {
      navigator.serviceWorker.register(`${basePath}/sw.js`).catch(() => {})
    }
  }, [])

  return (
    <>
      <Head>
        <title>Fast Refresh Demo</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}
