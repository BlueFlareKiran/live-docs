'use client'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'

const Header = () => {
  const { id } = useParams()
  const [doc, setDoc] = useState(null)

  useEffect(() => {
    if (!id) return

    const breadCrumb = async () => {
      const res = await fetch(`/api/documents?id=${id}`)
      const data = await res.json()
      setDoc(data)
    }

    breadCrumb()
  }, [id])

  return (
    <div className="h-14 bg-linear-to-r text-center from-slate-800 to-slate-600 text-white py-3 px-2 m-2 rounded   ">
      <span className="opacity-70">Documents</span>
      <span className="mx-2">{'>'}</span>
      <span className="font-semibold">{doc?.title}</span>{' '}
    </div>
  )
}

export default Header
