import Link from 'next/link'

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
        <span className="text-white font-bold">S</span>
      </div>
      <span className="text-xl font-bold tracking-tight text-gray-900">MyApp</span>
    </Link>
  )
}