import './globals.css'
import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
})

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['300', '400', '500', '600'],
})

export const metadata: Metadata = {
  title: "Joseph's House | Premium Ugandan Robusta",
  description:
    'Origin-led luxury coffee presentation from Kabulasoke, Gomba District, Uganda.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        className={`${sans.variable} ${serif.variable} bg-[#0b0908] font-sans text-white antialiased`}
      >
        {children}
      </body>
    </html>
  )
}