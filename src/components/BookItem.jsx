function BookItem({ book, onToggleStatus, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex justify-between items-center">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">{book.title}</h3>
        <p className="text-sm text-gray-500">{book.author}</p>
        <span
          className={`inline-block mt-2 px-2 py-1 text-xs rounded-full ${
            book.status === 'okundu'
              ? 'bg-green-100 text-green-700'
              : 'bg-yellow-100 text-yellow-700'
          }`}
        >
          {book.status === 'okundu' ? 'Okundu' : 'Okunacak'}
        </span>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onToggleStatus(book.id)}
          className="px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-200"
        >
          Durumu Değiştir
        </button>
        <button
          onClick={() => onDelete(book.id)}
          className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200"
        >
          Sil
        </button>
      </div>
    </div>
  )
}

export default BookItem
