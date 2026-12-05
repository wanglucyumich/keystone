import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>Page not found</h1>
      <p>The page you’re looking for doesn’t exist or has moved.</p>
      <Link href="/">Back to Keystone</Link>
    </main>
  )
}
