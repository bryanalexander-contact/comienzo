import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Dental — ArtSite | Clínica Dental en Santiago",
  description:
    "Clínica dental especializada en ortodoncia, implantes y estética. Servicio de calidad en Santiago Centro.",
  keywords: "dentista, ortodoncia, implantes dentales, estética dental, Santiago",
  openGraph: {
    title: "Dental — ArtSite",
    description: "Clínica dental especializada en ortodoncia, implantes y estética.",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        {/* Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="http://artsite.local" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Merriweather:wght@400;700&display=swap"
          rel="stylesheet"
        />

        {/* Chatling Script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.chtlConfig = { chatbotId: "4716286419" }`,
          }}
        />
        <script
          async
          data-id="4716286419"
          id="chtl-script"
          type="text/javascript"
          src="https://chatling.ai/js/embed.js"
        />

        {/* Manifest and Favicon */}
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#2d5a7b" />
      </head>
      <body>
        {children}

        {/* Service Worker Registration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                  navigator.serviceWorker.register('/sw.js')
                    .then(reg => console.log('SW registered'))
                    .catch(err => console.log('SW registration failed'));
                });
              }
            `,
          }}
        />
      </body>
    </html>
  )
}
