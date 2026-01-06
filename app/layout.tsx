import type { Metadata } from 'next'
import './globals.scss'

export const metadata: Metadata = {
  title: 'Joobseek.me - Пошук роботи',
  description: 'Пошук роботи в Україні',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uk">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&display=swap" rel="stylesheet" />
      </head>
      <body className="body">
        <div className="wrapper">
          {children}
        </div>
      </body>
    </html>
  )
}

