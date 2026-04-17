'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'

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
      <h1 className="text-xl font-bold">{doc?.title}</h1>
    </div>
  )
}

export default Page
