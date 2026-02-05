const express = require("express");
const multer = require("multer");
const {
  uploadImages,
  getUploadedImages,
  deleteImage,
} = require("../controllers/uploadController");

const router = express.Router();

// Configure multer for in-memory storage (for Cloudinary upload)
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedMimes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed (jpeg, png, gif, webp)"), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB per file
  },
});

// Upload multiple images to Cloudinary
router.post("/", upload.array("images", 10), uploadImages);

// Get all uploaded images from Cloudinary
router.get("/", getUploadedImages);

// Delete an image from Cloudinary
router.delete("/:publicId", deleteImage);

module.exports = router;
