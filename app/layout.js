import './globals.css'
import { Providers } from './providers'

export const metadata = {
  title: 'Kavya Labs · AI for Bharat',
  description: 'Kavya Labs is a Bengaluru-based AI startup building agentic products for India and the world.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
