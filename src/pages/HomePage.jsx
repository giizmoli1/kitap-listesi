import { useState, useEffect } from 'react'
import BookForm from '../components/BookForm'
import BookList from '../components/BookList'

const STORAGE_KEY = 'kitap-listesi'

function HomePage() {
  const [books, setBooks] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books))
  }, [books])

  function handleAdd(newBook) {
    setBooks((prev) => [...prev, newBook])
  }

  function handleToggleStatus(id) {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id
          ? { ...book, status: book.status === 'okundu' ? 'okunacak' : 'okundu' }
          : book
      )
    )
  }

  function handleDelete(id) {
    setBooks((prev) => prev.filter((book) => book.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-purple-700 text-center mb-8">
          📚 Okuduğum Kitaplar
        </h1>

        <BookForm onAdd={handleAdd} />
        <BookList
          books={books}
          onToggleStatus={handleToggleStatus}
          onDelete={handleDelete}
        />
      </div>
    </div>
  )
}

export default HomePage
