import BookItem from './BookItem'

function BookList({ books, onToggleStatus, onDelete }) {
  if (books.length === 0) {
    return (
      <p className="text-center text-gray-400 mt-8">
        Henüz kitap eklenmedi. Yukarıdan bir tane ekle!
      </p>
    )
  }

  return (
    <div className="flex flex-col gap-3 mt-6">
      {books.map((book) => (
        <BookItem
          key={book.id}
          book={book}
          onToggleStatus={onToggleStatus}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default BookList
