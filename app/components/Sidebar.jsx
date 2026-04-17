'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

const Sidebar = () => {
  const handleClick = async () => {
    const res = await fetch('/api/documents', {
      method: 'POST',
    })

    const data = await res.json()
    console.log(data)
  }

  const [documents, setDocuments] = useState([])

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
        {documents.map((doc) => (
          <Link
            href={`/dashboard/documents/${doc.id}`}
            key={doc.id}
            className="p-2 m-2 shadow-md bg-mist-700 text-white rounded cursor-pointer"
          >
            <li>{doc.title}</li>
          </Link>
        ))}
      </ul>
    </div>
  )
}

export default Sidebar
