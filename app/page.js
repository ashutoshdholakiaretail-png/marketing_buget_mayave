import Link from 'next/link'

export default function Home() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Marketing Dashboard</h1>
      <Link href="/budget">
        <button style={{ marginTop: 20, padding: 10 }}>
          Go to Budget Table
        </button>
      </Link>
    </div>
  )
}
