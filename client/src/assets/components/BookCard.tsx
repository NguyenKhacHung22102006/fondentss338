import React from "react";
import type { Book } from "./BookManager";

interface BookCardProps {
  book: Book;
  onDelete: (id: number) => void;
  onEdit: (book: Book) => void;
}

export const BookCard: React.FC<BookCardProps> = ({ book, onDelete, onEdit }) => {
  return (
    <div className="border rounded-lg shadow p-4 bg-white">
      <h2 className="text-lg font-semibold">{book.title}</h2>
      <p>Tác giả: {book.author}</p>
      <p>Năm: {book.year}</p>
      <p>Thể loại: {book.category}</p>

      <div className="mt-3 flex gap-2">
        <button
          onClick={() => onEdit(book)}
          className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
        >
          Sửa
        </button>
        <button
          onClick={() => onDelete(book.id)}
          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Xóa
        </button>
      </div>
    </div>
  );
};
