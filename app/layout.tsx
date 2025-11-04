import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "McDonald's AI Assistant",
  description: 'AI-powered ordering and customer service assistant for McDonald\'s',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
