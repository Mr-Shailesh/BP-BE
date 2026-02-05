const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide a book title"],
      trim: true,
      minlength: [2, "Title must be at least 2 characters long"],
      maxlength: [200, "Title must not exceed 200 characters"],
    },
    author: {
      type: String,
      required: [true, "Please provide an author name"],
      trim: true,
      minlength: [2, "Author name must be at least 2 characters long"],
      maxlength: [100, "Author name must not exceed 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Please provide a description"],
      minlength: [10, "Description must be at least 10 characters long"],
    },
    publishDate: {
      type: Date,
      required: [true, "Please provide a publish date"],
    },
    publisherName: {
      type: String,
      required: [true, "Please provide a publisher name"],
      trim: true,
      minlength: [2, "Publisher name must be at least 2 characters long"],
      maxlength: [100, "Publisher name must not exceed 100 characters"],
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Book", bookSchema);
