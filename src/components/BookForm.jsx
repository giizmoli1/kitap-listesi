import { useState } from 'react'

function BookForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!title.trim() || !author.trim()) return

    onAdd({
      id: Date.now(),
      title: title.trim(),
      author: author.trim(),
      status: 'okunacak',
    })

    setTitle('')
    setAuthor('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-lg shadow p-4 flex flex-col sm:flex-row gap-3"
    >
      <input
        type="text"
        placeholder="Kitap adı"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 border border-gray-300 rounded px-3 py-2 outline-none focus:border-purple-500"
      />
      <input
        type="text"
        placeholder="Yazar"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        className="flex-1 border border-gray-300 rounded px-3 py-2 outline-none focus:border-purple-500"
      />
      <button
        type="submit"
        className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
      >
        Ekle
      </button>
    </form>
  )
}

export default BookForm
