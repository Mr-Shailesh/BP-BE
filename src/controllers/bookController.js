const Book = require("../models/Book");

// Create a new book
const createBook = async (req, res, next) => {
  try {
    const { title, author, description, publishDate, publisherName } = req.body;

    if (!title || !author || !description || !publishDate || !publisherName) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide all required fields: title, author, description, publishDate, publisherName",
      });
    }

    const book = await Book.create({
      title,
      author,
      description,
      publishDate,
      publisherName,
    });

    res.status(201).json({
      success: true,
      message: "Book created successfully",
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

// Get all books
const getAllBooks = async (req, res, next) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Books retrieved successfully",
      count: books.length,
      data: books,
    });
  } catch (error) {
    next(error);
  }
};

// Get a single book by ID
const getBookById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Book retrieved successfully",
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

// Update a book
const updateBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, author, description, publishDate, publisherName } = req.body;

    // Check if book exists
    let book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    // Update fields if provided
    if (title) book.title = title;
    if (author) book.author = author;
    if (description) book.description = description;
    if (publishDate) book.publishDate = publishDate;
    if (publisherName) book.publisherName = publisherName;

    book.updatedAt = Date.now();
    book = await book.save();

    res.status(200).json({
      success: true,
      message: "Book updated successfully",
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

// Delete a book
const deleteBook = async (req, res, next) => {
  try {
    const { id } = req.params;

    const book = await Book.findByIdAndDelete(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Book deleted successfully",
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

// Search books by title or author
const searchBooks = async (req, res, next) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        success: false,
        message: "Please provide a search query",
      });
    }

    const books = await Book.find({
      $or: [
        { title: { $regex: query, $options: "i" } },
        { author: { $regex: query, $options: "i" } },
      ],
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Search results retrieved successfully",
      count: books.length,
      data: books,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
  searchBooks,
};
