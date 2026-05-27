import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PlagiarismMini – Simple Plagiarism Checker for Educators',
  description: 'Lightweight plagiarism detection for individual teachers, tutors, and small schools. Check student submissions against web sources and each other.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ec006118-01f2-4e83-9d77-82d30cf990fe"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
