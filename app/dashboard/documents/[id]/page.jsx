'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Editor from '@/app/components/Editor'

const Page = () => {
  const { id } = useParams()

  const [doc, setDoc] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getDoc = async () => {
      const res = await fetch(`/api/documents?id=${id}`)
      const data = await res.json()

      setDoc(data)
      setLoading(false)
    }

    if (id) {
      getDoc()
    }
  }, [id])

  if (loading) return <div>Loading...</div>

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold px-10">{doc?.title}</h1>
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm min-h-125">
          <div className="px-8 py-6">
            <Editor />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Page
