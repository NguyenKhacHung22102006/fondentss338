import React, { useState, useEffect } from "react";
import axios from "axios";
import type { Book } from "./BookManager";

interface BookFormProps {
  editBook: Book | null;
  onClose: () => void;
  onSaved: () => void;
}

const BookForm: React.FC<BookFormProps> = ({ editBook, onClose, onSaved }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState<number>(2025);
  const [category, setCategory] = useState("Science");

  useEffect(() => {
    if (editBook) {
      setTitle(editBook.title);
      setAuthor(editBook.author);
      setYear(editBook.year);
      setCategory(editBook.category);
    } else {
      setTitle("");
      setAuthor("");
      setYear(2025);
      setCategory("Science");
    }
  }, [editBook]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const bookData = { title, author, year, category };

    try {
      if (editBook) {
        await axios.put(`http://localhost:8080/books/${editBook.id}`, bookData);
      } else {
        await axios.post("http://localhost:8080/books", bookData);
      }
      onSaved();
      onClose();
    } catch (error) {
      console.error("Lỗi khi lưu:", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96">
        <h2 className="text-xl font-semibold mb-4">
          {editBook ? "Sửa sách" : "Thêm sách"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="Tên sách"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            required
          />
          <input
            type="text"
            placeholder="Tác giả"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            required
          />
          <input
            type="number"
            placeholder="Năm xuất bản"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="w-full border px-3 py-2 rounded"
            required
          />
          <input
            type="text"
            placeholder="Thể loại"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border px-3 py-2 rounded"
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              {editBook ? "Lưu" : "Thêm"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookForm;
