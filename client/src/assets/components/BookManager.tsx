import React, { useEffect, useState } from "react";
import axios from "axios";
import BookForm from "./BookForm";
import { BookCard } from "./BookCard";
import Loading from "./Loading";

export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  category: string;
}

const BookManager: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("Tất cả");
  const [sortOrder, setSortOrder] = useState("asc");
  const [showForm, setShowForm] = useState(false);
  const [editBook, setEditBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(false);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleteTitle, setDeleteTitle] = useState<string>("");

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const res = await axios.get<Book[]>("http://localhost:8080/books");
      setBooks(res.data);
      setTimeout(() => setLoading(false), 800);
    } catch (error) {
      console.error("Lỗi khi tải dữ liệu:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleConfirmDelete = async () => {
    if (deleteId !== null) {
      setLoading(true);
      try {
        await axios.delete(`http://localhost:8080/books/${deleteId}`);
        fetchBooks();
      } catch (error) {
        console.error("Lỗi khi xóa:", error);
        setLoading(false);
      } finally {
        setConfirmOpen(false);
        setDeleteId(null);
        setDeleteTitle("");
      }
    }
  };

  // Filter + Search
  let filtered = books.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  if (filterCategory !== "Tất cả") {
    filtered = filtered.filter((b) => b.category === filterCategory);
  }

  // Sort
  filtered.sort((a, b) =>
    sortOrder === "asc"
      ? a.title.localeCompare(b.title)
      : b.title.localeCompare(a.title)
  );

  return (
    <div className="max-w-3xl mx-auto relative">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        📚 Book Manager
      </h1>

      {loading && (
        <div className="absolute inset-0 bg-white/70 flex items-center justify-center z-10">
          <Loading />
        </div>
      )}

      {/* Confirm delete modal */}
      {confirmOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-96">
            <h2 className="text-lg font-semibold mb-4">Xác nhận</h2>
            <p className="mb-6">
              Bạn có chắc chắn muốn xóa sách{" "}
              <span className="font-bold text-red-600">{deleteTitle}</span>?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setConfirmOpen(false);
                  setDeleteId(null);
                  setDeleteTitle("");
                }}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Hủy
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => {
            setEditBook(null);
            setShowForm(true);
          }}
          className="px-3 py-1 bg-blue-500 text-white rounded"
        >
          ADD BOOK
        </button>
        <input
          type="text"
          placeholder="Tìm theo tên sách"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-2 py-1 rounded w-full"
        />
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          <option>Tất cả</option>
          <option>Science</option>
          <option>Fiction</option>
          <option>History</option>
        </select>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          <option value="asc">Name A → Z</option>
          <option value="desc">Name Z → A</option>
        </select>
        <button
          onClick={() => {
            setSearch("");
            setFilterCategory("Tất cả");
            setSortOrder("asc");
          }}
          className="border px-3 py-1 rounded bg-gray-100"
        >
          CLEAR
        </button>
      </div>

      {/* List */}
      <div className="grid grid-cols-2 gap-4">
        {filtered.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onDelete={(id) => {
              setDeleteId(id);
              setDeleteTitle(book.title);
              setConfirmOpen(true);
            }}
            onEdit={(b) => {
              setEditBook(b);
              setShowForm(true);
            }}
          />
        ))}
      </div>

      {/* Form */}
      {showForm && (
        <BookForm
          editBook={editBook}
          onClose={() => setShowForm(false)}
          onSaved={fetchBooks}
        />
      )}
    </div>
  );
};

export default BookManager;
