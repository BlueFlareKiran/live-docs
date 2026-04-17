'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useRouter } from 'next/navigation'

const Sidebar = () => {
  const [documents, setDocuments] = useState([])
  const pathname = usePathname()
  const router = useRouter()

  const handleClick = async () => {
    const res = await fetch('/api/documents', {
      method: 'POST',
    })

    const data = await res.json()
    setDocuments((prev) => [...documents, data])
    router.push(`/dashboard/documents/${data.id}`)

    console.log(data)
  }

  useEffect(() => {
    const fetchDocuments = async () => {
      const res = await fetch('/api/documents', {
        method: 'GET',
      })
      const data = await res.json()
      setDocuments(data)
    }

    fetchDocuments()
  }, [])

  return (
    <div className="flex flex-col gap-3 p-2 m-2">
      <button
        onClick={handleClick}
        className="bg-linear-to-r from-violet-600 to-fuchsia-600 rounded p-2 m-2 shadow-md  text-white"
      >
        + New Document
      </button>
      <ul className="flex flex-col gap-2 p-2 m-2">
        {documents.map((doc) => {
          const isActive = pathname.includes(doc.id)

          return (
            <Link
              href={`/dashboard/documents/${doc.id}`}
              key={doc.id}
              className={`p-2 m-2 rounded ${
                isActive
                  ? 'bg-mist-700 text-white shadow-md'
                  : 'bg-gray-50 shadow-md hover:bg-gray-200'
              }`}
            >
              <li>{doc.title}</li>
            </Link>
          )
        })}
      </ul>
    </div>
  )
}

export default Sidebar
