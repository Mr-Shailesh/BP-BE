const express = require("express");
const {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
  searchBooks,
} = require("../controllers/bookController");

const router = express.Router();

// Create a new book
router.post("/", createBook);

// Get all books
router.get("/", getAllBooks);

// Search books
router.get("/search", searchBooks);

// Get a single book by ID
router.get("/:id", getBookById);

// Update a book
router.put("/:id", updateBook);

// Delete a book
router.delete("/:id", deleteBook);

module.exports = router;
