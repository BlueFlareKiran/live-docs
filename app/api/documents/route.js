import { db } from '@/lib/db'
import { documents } from '@/lib/schema'
import { eq } from 'drizzle-orm'

export async function POST(req) {
  const id = crypto.randomUUID()
  const title = 'Untitled'
  const userId = 'Test-user'

  await db.insert(documents).values({
    id,
    title,
    userId,
  })

  return Response.json({
    id,
    title,
  })
}

export async function GET(req) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')

  // 🔹 Get single document
  if (id) {
    const result = await db.select().from(documents).where(eq(documents.id, id))

    if (!result.length) {
      return Response.json({ error: 'Document not found' }, { status: 404 })
    }

    return Response.json({
      id: result[0].id,
      title: result[0].title,
    })
  }

  // 🔹 Get all documents
  const docs = await db.select().from(documents)

  return Response.json(docs)
}
