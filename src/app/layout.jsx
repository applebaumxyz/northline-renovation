import '@/styles/tailwind.css'

export const metadata = {
  title: {
    template: '%s - Northline Renovation',
    default: 'Northline Renovation - Modern home renovations in Westchester',
  },
}

export default function Layout({ children }) {
  return (
    <html lang="en" className="h-full bg-neutral-950 text-base antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  )
}
