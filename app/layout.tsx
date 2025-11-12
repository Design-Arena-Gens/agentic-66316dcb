import './globals.css'
import type { Metadata } from 'next'
import { clsx } from 'clsx'

export const metadata: Metadata = {
  title: 'LuxeSocial Agent ? Luxury Travel Content Generator',
  description: 'Generate high-converting luxury travel social media content for every platform.',
  metadataBase: new URL('https://agentic-66316dcb.vercel.app')
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={clsx('min-h-screen antialiased')}> 
        <div className="container-max py-10">
          {children}
        </div>
      </body>
    </html>
  )
}
