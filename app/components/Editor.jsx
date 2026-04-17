import { useCreateBlockNote } from '@blocknote/react'
import { BlockNoteView } from '@blocknote/shadcn'

const Editor = () => {
  const editor = useCreateBlockNote()
  return (
    <div>
      <BlockNoteView editor={editor} />
    </div>
  )
}

export default Editor
