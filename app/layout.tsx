import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GDPR Cookie Compliance Checker — Scan for Cookie Violations',
  description: 'Crawl websites to detect non-compliant cookie usage and generate GDPR compliance reports. Built for EU-facing businesses, agencies, and compliance officers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="438e3730-f81c-4577-bd66-5c8c0500abaa"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
